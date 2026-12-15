import copy
from datetime import datetime, timedelta, timezone
from unittest.mock import MagicMock

import pymongo.errors as pme
import pytest
from bson import ObjectId

import data.db_connect as dbc
import server.votes as vt
from server.endpoints import ENDPOINT_EP, app
from server.groups import GROUP_NOT_FOUND, GROUPS_COLLECT
from server.restaurants import RESTAURANTS_COLLECT
from server.venues import VENUE_NOT_FOUND, VENUES_COLLECT

from security.tokens import create_access_token

TEST_JWT_SECRET = 'test-only-secret-key-at-least-32-characters'
# Usernames are free-form; one with Mongo-special characters on purpose.
ODD_USER = 'a.b$c'


@pytest.fixture(autouse=True)
def jwt_config(monkeypatch):
    monkeypatch.setitem(app.config, 'JWT_SECRET_KEY', TEST_JWT_SECRET)


def client_for(user):
    client = app.test_client()
    token = create_access_token(user, TEST_JWT_SECRET)
    client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
    return client


def matches(doc, filt):
    """Mongo-ish match: list fields contain the value, plus $in."""
    for k, v in filt.items():
        got = doc.get(k)
        if isinstance(v, dict) and '$in' in v:
            if got not in v['$in']:
                return False
        elif isinstance(got, list):
            if v not in got:
                return False
        elif got != v:
            return False
    return True


@pytest.fixture
def db(monkeypatch):
    """In-memory groups, restaurants, venues and meals collections."""
    colls = {GROUPS_COLLECT: [], RESTAURANTS_COLLECT: [],
             VENUES_COLLECT: [], vt.MEALS_COLLECT: []}

    def with_str_id(doc):
        return {**copy.deepcopy(doc), '_id': str(doc['_id'])}

    def read_one(collection, filt):
        found = [d for d in colls[collection] if matches(d, filt)]
        return with_str_id(found[0]) if found else None

    def read(collection, no_id=True, filt=None, projection=None):
        assert collection in (RESTAURANTS_COLLECT, VENUES_COLLECT)
        assert not no_id
        return [with_str_id(d) for d in colls[collection]
                if matches(d, filt or {})]

    def update_raw(collection, filt, update_doc):
        assert collection == GROUPS_COLLECT
        assert set(filt) == {'_id'}
        for doc in colls[collection]:
            if not matches(doc, filt):
                continue
            if '$pull' in update_doc:
                user = update_doc['$pull']['votes']['user']
                doc['votes'] = [v for v in doc.get('votes', [])
                                if v['user'] != user]
            if '$push' in update_doc:
                doc.setdefault('votes', []).append(
                    update_doc['$push']['votes'])

    def create(collection, doc):
        assert collection == vt.MEALS_COLLECT
        # Stands in for the unique index on meals.group_id.
        if any(m['group_id'] == doc['group_id'] for m in colls[collection]):
            raise pme.DuplicateKeyError('duplicate group_id')
        doc['_id'] = ObjectId()
        colls[collection].append(copy.deepcopy(doc))
        return MagicMock(inserted_id=doc['_id'])

    monkeypatch.setattr(dbc, 'read_one', read_one)
    monkeypatch.setattr(dbc, 'read', read)
    monkeypatch.setattr(dbc, 'update_raw', update_raw)
    monkeypatch.setattr(dbc, 'create', create)
    return colls


def add_group(db, members, votes=(), expired=False):
    """Insert a group doc and return its id as a string."""
    # Mongo returns naive UTC datetimes.
    now = datetime.now(timezone.utc).replace(tzinfo=None)
    doc = {
        '_id': ObjectId(),
        'host': members[0],
        'members': list(members),
        'expires_at': now + timedelta(minutes=-1 if expired else 60),
        'votes': [{'user': u, 'restaurant_id': r} for u, r in votes],
    }
    db[GROUPS_COLLECT].append(doc)
    return str(doc['_id'])


def add_restaurant(db, user, name, **extra):
    """Insert a saved restaurant and return its id as a string."""
    doc = {'_id': ObjectId(), 'user': user, 'name': name, **extra}
    db[RESTAURANTS_COLLECT].append(doc)
    return str(doc['_id'])


def group_votes(db):
    return db[GROUPS_COLLECT][0]['votes']


def vote_url(group_id):
    return f'/groups/{group_id}/vote'


def votes_url(group_id):
    return f'/groups/{group_id}/votes'


# --- PUT /groups/<id>/vote -------------------------------------------

def test_vote_for_own_restaurant(db):
    resid = add_restaurant(db, 'bob', 'Birria Spot')
    group_id = add_group(db, ['bob'])
    response = client_for('bob').put(vote_url(group_id),
                                     json={'restaurant_id': resid})
    assert response.status_code == 200
    assert response.get_json() == {'vote': {'restaurant_id': resid,
                                            'venue_id': None}}
    assert group_votes(db) == [{'user': 'bob', 'restaurant_id': resid}]


def test_vote_for_another_members_restaurant(db):
    resid = add_restaurant(db, ODD_USER, 'Taco Place')
    group_id = add_group(db, ['bob', ODD_USER])
    response = client_for('bob').put(vote_url(group_id),
                                     json={'restaurant_id': resid})
    assert response.status_code == 200


def test_vote_again_replaces_vote(db):
    first = add_restaurant(db, 'bob', 'A')
    second = add_restaurant(db, 'bob', 'B')
    group_id = add_group(db, ['bob', 'alice'], votes=[('alice', first)])
    bob = client_for('bob')
    bob.put(vote_url(group_id), json={'restaurant_id': first})
    bob.put(vote_url(group_id), json={'restaurant_id': second})
    assert group_votes(db) == [
        {'user': 'alice', 'restaurant_id': first},
        {'user': 'bob', 'restaurant_id': second}]


@pytest.mark.parametrize('owner', ['carol', None])
def test_vote_rejects_restaurant_outside_group(db, owner):
    resid = (add_restaurant(db, owner, 'Elsewhere') if owner
             else str(ObjectId()))
    group_id = add_group(db, ['bob'])
    response = client_for('bob').put(vote_url(group_id),
                                     json={'restaurant_id': resid})
    assert response.status_code == 404
    assert response.get_json() == {vt.MESSAGE: vt.RESTAURANT_NOT_IN_GROUP}
    assert group_votes(db) == []


@pytest.mark.parametrize('body', [
    {}, {'restaurant_id': ''}, {'restaurant_id': 5},
    {'restaurant_id': None}, ['abc'],
])
def test_vote_bad_body(db, body):
    group_id = add_group(db, ['bob'])
    response = client_for('bob').put(vote_url(group_id), json=body)
    assert response.status_code == 400
    assert group_votes(db) == []


def test_vote_bad_restaurant_id(db):
    group_id = add_group(db, ['bob'])
    response = client_for('bob').put(vote_url(group_id),
                                     json={'restaurant_id': 'not-an-id'})
    assert response.status_code == 404
    assert group_votes(db) == []


@pytest.mark.parametrize('user, expired', [('alice', False), ('bob', True)])
def test_vote_hidden_from_non_members_and_when_expired(db, user, expired):
    resid = add_restaurant(db, 'bob', 'A')
    group_id = add_group(db, ['bob'], expired=expired)
    response = client_for(user).put(vote_url(group_id),
                                    json={'restaurant_id': resid})
    assert response.status_code == 404
    assert response.get_json() == {vt.MESSAGE: GROUP_NOT_FOUND}
    assert group_votes(db) == []


# --- GET /groups/<id>/votes ------------------------------------------

def test_tally_most_votes_first(db):
    a = add_restaurant(db, 'bob', 'Alpha')
    b = add_restaurant(db, 'alice', 'Beta')
    group_id = add_group(db, ['bob', 'alice', 'dan'], votes=[
        ('bob', a), ('alice', b), ('dan', b)])
    response = client_for('bob').get(votes_url(group_id))
    assert response.status_code == 200
    assert response.get_json() == {
        'tally': [{'restaurant_id': b, 'venue_id': None, 'name': 'Beta',
                   'votes': 2},
                  {'restaurant_id': a, 'venue_id': None, 'name': 'Alpha',
                   'votes': 1}],
        'catalog_tally': [], 'my_vote': a, 'my_vote_venue_id': None,
        'voted': 3, 'members': 3, 'decision': None}


def test_tally_ties_sorted_by_name(db):
    z = add_restaurant(db, 'bob', 'Zeta')
    a = add_restaurant(db, 'bob', 'Alpha')
    group_id = add_group(db, ['bob', 'alice'], votes=[
        ('bob', z), ('alice', a)])
    tally = client_for('bob').get(votes_url(group_id)).get_json()['tally']
    assert [t['name'] for t in tally] == ['Alpha', 'Zeta']


def test_tally_empty(db):
    group_id = add_group(db, ['bob', 'alice'])
    assert client_for('alice').get(votes_url(group_id)).get_json() == {
        'tally': [], 'catalog_tally': [], 'my_vote': None,
        'my_vote_venue_id': None, 'voted': 0, 'members': 2,
        'decision': None}


def test_tally_ignores_people_who_left(db):
    a = add_restaurant(db, 'bob', 'Alpha')
    group_id = add_group(db, ['bob'], votes=[('bob', a), ('carol', a)])
    body = client_for('bob').get(votes_url(group_id)).get_json()
    assert body['tally'][0]['votes'] == 1
    assert body['voted'] == 1


def test_tally_uses_latest_vote_per_user(db):
    # Two interleaved PUTs could leave two entries; the last one wins.
    a = add_restaurant(db, 'bob', 'Alpha')
    b = add_restaurant(db, 'bob', 'Beta')
    group_id = add_group(db, ['bob'], votes=[('bob', a), ('bob', b)])
    body = client_for('bob').get(votes_url(group_id)).get_json()
    assert body['tally'] == [{'restaurant_id': b, 'venue_id': None,
                              'name': 'Beta', 'votes': 1}]
    assert body['my_vote'] == b


def test_tally_drops_deleted_restaurants(db):
    a = add_restaurant(db, 'bob', 'Alpha')
    gone = str(ObjectId())
    group_id = add_group(db, ['bob', 'alice'], votes=[
        ('bob', gone), ('alice', a)])
    body = client_for('bob').get(votes_url(group_id)).get_json()
    assert [t['restaurant_id'] for t in body['tally']] == [a]
    assert body['my_vote'] is None
    assert body['voted'] == 1


def test_tally_without_votes_field(db):
    group_id = add_group(db, ['bob'])
    del db[GROUPS_COLLECT][0]['votes']
    body = client_for('bob').get(votes_url(group_id)).get_json()
    assert body['tally'] == []


def test_tally_hides_who_voted(db):
    a = add_restaurant(db, 'bob', 'Alpha')
    group_id = add_group(db, ['bob', ODD_USER], votes=[(ODD_USER, a)])
    text = client_for('bob').get(votes_url(group_id)).get_data(as_text=True)
    assert ODD_USER not in text


@pytest.mark.parametrize('user, expired', [('alice', False), ('bob', True)])
def test_tally_hidden_from_non_members_and_when_expired(db, user, expired):
    group_id = add_group(db, ['bob'], expired=expired)
    response = client_for(user).get(votes_url(group_id))
    assert response.status_code == 404
    assert response.get_json() == {vt.MESSAGE: GROUP_NOT_FOUND}


def test_tally_bad_group_id(db):
    assert client_for('bob').get(votes_url('not-an-id')).status_code == 404


# --- tallying by place ---------------------------------------------

def entry(user, name, saved_at=0, code='MN17', **extra):
    """A saved entry as dbc.read returns it, saved_at seconds in."""
    start = datetime(2026, 1, 1, tzinfo=timezone.utc)
    oid = ObjectId.from_datetime(start + timedelta(seconds=saved_at))
    # from_datetime zeroes the rest; make ids unique per call.
    oid = ObjectId(str(oid)[:8] + str(ObjectId())[8:])
    return {'_id': str(oid), 'user': user, 'name': name,
            'neighborhood': {'code': code}, **extra}


def test_place_tally_merges_entries_of_the_same_place():
    linked = entry('amy', 'Joe\'s Pizza', venue_id='dohmh-1')
    unlinked = entry('bob', "  joe's   PIZZA ")
    other = entry('bob', 'Thai Basil')
    elsewhere = entry('amy', "Joe's Pizza", code='BK09')
    options = vt.place_tally(
        {'amy': linked['_id'], 'bob': unlinked['_id'],
         'cy': other['_id'], 'dee': elsewhere['_id'], 'eve': 'gone'},
        [linked, unlinked, other, elsewhere], host='bob')
    assert [(o['restaurant']['_id'], o['votes']) for o in options] == [
        (linked['_id'], 2), (elsewhere['_id'], 1), (other['_id'], 1)]
    assert options[0]['voted'] == {linked['_id'], unlinked['_id']}


def test_same_place_is_not_a_tie():
    linked = entry('amy', 'Pizza', venue_id='dohmh-1')
    unlinked = entry('bob', 'pizza')
    options = vt.place_tally({'amy': linked['_id'], 'bob': unlinked['_id']},
                             [linked, unlinked], host='bob')
    assert vt.vote_winner(options) == (linked, None)


@pytest.mark.parametrize('pick', [0, 1, 2])
def test_representative_prefers_linked_then_host_then_earliest(pick):
    early = entry('amy', 'Pizza', saved_at=1)
    hosts = entry('bob', 'Pizza', saved_at=5)
    linked = entry('cy', 'Pizza', saved_at=9, venue_id='dohmh-1')
    entries = [[early, hosts, linked], [early, hosts], [early]][pick]
    expected = [linked, hosts, early][pick]
    assert vt.representative(list(reversed(entries)), 'bob') == expected


def test_representative_earliest_saved_when_host_has_none():
    late = entry('amy', 'Pizza', saved_at=50)
    early = entry('cy', 'Pizza', saved_at=10)
    assert vt.representative([late, early], 'bob') == early


def test_vote_winner():
    a, b, c = (entry('bob', name) for name in 'ABC')
    restaurants = [a, b, c]

    def winner(votes):
        return vt.vote_winner(vt.place_tally(votes, restaurants, 'bob'))

    assert winner({}) == (None, vt.NO_VOTES)
    assert winner({'x': a['_id']}) == (a, None)
    assert winner({'x': a['_id'], 'y': b['_id'], 'z': b['_id']}) == (b, None)
    assert winner({'x': a['_id'], 'y': b['_id']}) == (None, vt.TIED)
    assert winner({'v': a['_id'], 'w': a['_id'], 'x': b['_id'],
                   'y': b['_id'], 'z': c['_id']}) == (None, vt.TIED)


def test_tally_merges_entries_of_one_place(db):
    linked = add_restaurant(db, 'alice', "Joe's Pizza", venue_id='dohmh-1',
                            neighborhood={'code': 'MN17'})
    unlinked = add_restaurant(db, 'bob', "JOE'S PIZZA",
                              neighborhood={'code': 'MN17'})
    group_id = add_group(db, ['bob', 'alice'], votes=[
        ('bob', unlinked), ('alice', linked)])
    body = client_for('bob').get(votes_url(group_id)).get_json()
    assert body['tally'] == [{'restaurant_id': linked,
                              'venue_id': 'dohmh-1',
                              'name': "Joe's Pizza", 'votes': 2}]
    # bob voted for his own entry; my_vote is the option's id.
    assert body['my_vote'] == linked and body['voted'] == 2


def test_tally_drops_entries_of_people_who_left(db):
    gone = add_restaurant(db, 'carol', 'Alpha')
    group_id = add_group(db, ['bob'], votes=[('bob', gone)])
    body = client_for('bob').get(votes_url(group_id)).get_json()
    assert body['tally'] == [] and body['my_vote'] is None


# --- POST /groups/<id>/decide ----------------------------------------

def decide_url(group_id):
    return f'/groups/{group_id}/decide'


def test_host_decides_on_the_vote_leader(db):
    a = add_restaurant(db, 'alice', '  Birria   Corner ', cuisine='tacos',
                       neighborhood={'code': 'BK73', 'name': 'x'})
    b = add_restaurant(db, 'bob', 'Pho Place', cuisine='pho')
    group_id = add_group(db, ['bob', 'alice', 'carol'], votes=[
        ('bob', a), ('alice', a), ('carol', b)])
    response = client_for('bob').post(decide_url(group_id))
    assert response.status_code == 201
    meal = response.get_json()['meal']
    assert meal['restaurant_id'] == a
    assert meal['name'] == '  Birria   Corner '
    assert meal['cuisine'] == 'Mexican'
    assert meal['members'] == ['bob', 'alice', 'carol']
    assert meal['decided_by'] == 'bob'
    assert datetime.fromisoformat(meal['decided_at']).tzinfo is not None

    stored = db[vt.MEALS_COLLECT]
    assert len(stored) == 1 and stored[0]['group_id'] == group_id
    assert meal['meal_id'] == str(stored[0]['_id'])
    assert stored[0]['place_key'] == {'name': 'birria corner',
                                      'code': 'BK73'}
    # A meal keeps no votes or locations.
    assert set(stored[0]) == {
        '_id', 'group_id', 'members', 'restaurant_id', 'venue_id', 'name',
        'place_key', 'cuisine', 'decided_by', 'decided_at'}


def test_new_meal_keeps_millisecond_precision():
    group = {'_id': 'g', 'members': ['bob']}
    restaurant = {'_id': ObjectId(), 'name': 'A'}
    now = datetime(2026, 12, 13, 19, 57, 30, 298821, tzinfo=timezone.utc)
    meal = vt.new_meal(group, restaurant, 'bob', now)
    assert meal['decided_at'] == now.replace(microsecond=298000)


def test_host_can_pick_a_place_nobody_voted_for(db):
    a = add_restaurant(db, 'bob', 'Alpha')
    b = add_restaurant(db, 'alice', 'Beta', cuisine='martian')
    group_id = add_group(db, ['bob', 'alice'], votes=[('alice', a)])
    response = client_for('bob').post(decide_url(group_id),
                                      json={'restaurant_id': b})
    assert response.status_code == 201
    meal = response.get_json()['meal']
    assert meal['restaurant_id'] == b and meal['cuisine'] is None


@pytest.mark.parametrize('votes, message', [
    ((), vt.NO_VOTES),
    ((('bob', 'A'), ('alice', 'B')), vt.TIED),
])
def test_decide_without_a_clear_leader(db, votes, message):
    ids = {name: add_restaurant(db, 'bob', name) for name in 'AB'}
    group_id = add_group(db, ['bob', 'alice'],
                         votes=[(user, ids[name]) for user, name in votes])
    response = client_for('bob').post(decide_url(group_id), json={})
    assert response.status_code == 409
    assert response.get_json() == {vt.MESSAGE: message}
    assert db[vt.MEALS_COLLECT] == []


def test_only_the_host_decides(db):
    a = add_restaurant(db, 'bob', 'Alpha')
    group_id = add_group(db, ['bob', 'alice'], votes=[('alice', a)])
    response = client_for('alice').post(decide_url(group_id))
    assert response.status_code == 403
    assert response.get_json() == {vt.MESSAGE: vt.NOT_HOST}
    assert db[vt.MEALS_COLLECT] == []


@pytest.mark.parametrize('user, expired', [('carol', False), ('bob', True)])
def test_decide_hidden_from_non_members_and_when_expired(db, user, expired):
    a = add_restaurant(db, 'bob', 'Alpha')
    group_id = add_group(db, ['bob'], votes=[('bob', a)], expired=expired)
    response = client_for(user).post(decide_url(group_id))
    assert response.status_code == 404
    assert response.get_json() == {vt.MESSAGE: GROUP_NOT_FOUND}


@pytest.mark.parametrize('body', [{'restaurant_id': ''},
                                  {'restaurant_id': 5}])
def test_decide_bad_body(db, body):
    group_id = add_group(db, ['bob'])
    response = client_for('bob').post(decide_url(group_id), json=body)
    assert response.status_code == 400


@pytest.mark.parametrize('owner', ['carol', None])
def test_decide_rejects_restaurant_outside_group(db, owner):
    resid = (add_restaurant(db, owner, 'Elsewhere') if owner
             else 'not-an-id')
    group_id = add_group(db, ['bob'])
    response = client_for('bob').post(decide_url(group_id),
                                      json={'restaurant_id': resid})
    assert response.status_code == 404
    assert response.get_json() == {vt.MESSAGE: vt.RESTAURANT_NOT_IN_GROUP}


def test_decide_when_the_only_vote_was_deleted(db):
    # A vote for a deleted entry doesn't count, so there is no leader.
    gone = str(ObjectId())
    group_id = add_group(db, ['bob'], votes=[('bob', gone)])
    response = client_for('bob').post(decide_url(group_id))
    assert response.status_code == 409
    assert response.get_json() == {vt.MESSAGE: vt.NO_VOTES}


def test_decide_merges_votes_and_keeps_the_representative(db):
    hosts = add_restaurant(db, 'bob', 'pizza place',
                           neighborhood={'code': 'MN17'})
    linked = add_restaurant(db, 'alice', 'Pizza Place', venue_id='dohmh-7',
                            neighborhood={'code': 'MN17'}, cuisine='Pizza')
    other = add_restaurant(db, 'carol', 'Thai Basil')
    # 2 votes for one place (two entries) against 1: not a tie.
    group_id = add_group(db, ['bob', 'alice', 'carol'], votes=[
        ('bob', hosts), ('alice', linked), ('carol', other)])
    response = client_for('bob').post(decide_url(group_id))
    assert response.status_code == 201
    meal = response.get_json()['meal']
    assert meal['restaurant_id'] == linked
    assert db[vt.MEALS_COLLECT][0]['place_key'] == {'name': 'pizza place',
                                                    'code': 'MN17'}


def test_decide_once_then_votes_close(db):
    a = add_restaurant(db, 'bob', 'Alpha')
    b = add_restaurant(db, 'bob', 'Beta')
    group_id = add_group(db, ['bob', 'alice'], votes=[('bob', a)])
    bob, alice = client_for('bob'), client_for('alice')
    meal = bob.post(decide_url(group_id)).get_json()['meal']

    again = bob.post(decide_url(group_id), json={'restaurant_id': b})
    assert again.status_code == 409
    assert again.get_json() == {vt.MESSAGE: vt.ALREADY_DECIDED}
    assert len(db[vt.MEALS_COLLECT]) == 1

    late = alice.put(vote_url(group_id), json={'restaurant_id': b})
    assert late.status_code == 409
    assert late.get_json() == {vt.MESSAGE: vt.ALREADY_DECIDED}

    body = alice.get(votes_url(group_id)).get_json()
    assert body['decision'] == meal
    assert body['tally'] == [{'restaurant_id': a, 'venue_id': None,
                              'name': 'Alpha', 'votes': 1}]


def test_late_vote_for_an_outside_restaurant_is_still_404(db):
    a = add_restaurant(db, 'bob', 'Alpha')
    group_id = add_group(db, ['bob'], votes=[('bob', a)])
    client_for('bob').post(decide_url(group_id))
    response = client_for('bob').put(vote_url(group_id),
                                     json={'restaurant_id': str(ObjectId())})
    assert response.status_code == 404


# --- votes for catalog venues ----------------------------------------

def add_venue(db, venue_id, name, code='MN17', cuisine='Caribbean'):
    db[VENUES_COLLECT].append({
        '_id': venue_id, 'name': name, 'cuisine': cuisine,
        'neighborhood': {'code': code}})
    return venue_id


def catalog_vote(user, venue_id):
    """A venue vote as the group doc stores it."""
    return {'user': user, 'restaurant_id': None, 'venue_id': venue_id}


def test_vote_for_a_catalog_venue(db):
    jerk = add_venue(db, 'dohmh-1', 'Jerk Spot')
    group_id = add_group(db, ['bob', 'alice'])
    bob, alice = client_for('bob'), client_for('alice')
    response = bob.put(vote_url(group_id), json={'venue_id': jerk})
    assert response.status_code == 200
    assert response.get_json() == {'vote': {'restaurant_id': None,
                                            'venue_id': jerk}}
    assert group_votes(db) == [catalog_vote('bob', jerk)]
    # No entry in anyone's list.
    assert db[RESTAURANTS_COLLECT] == []

    body = bob.get(votes_url(group_id)).get_json()
    assert body['tally'] == [] and body['my_vote'] is None
    assert body['catalog_tally'] == [
        {'venue_id': jerk, 'name': 'Jerk Spot', 'votes': 1}]
    assert body['my_vote_venue_id'] == jerk and body['voted'] == 1
    assert alice.get(votes_url(group_id)).get_json()[
        'my_vote_venue_id'] is None


@pytest.mark.parametrize('body', [
    {'venue_id': ''}, {'venue_id': 5}, {'venue_id': None},
    {'venue_id': 'dohmh-1', 'restaurant_id': 'x'},
    {'venue_id': {'$ne': None}},
])
def test_vote_needs_exactly_one_id(db, body):
    add_venue(db, 'dohmh-1', 'Jerk Spot')
    group_id = add_group(db, ['bob'])
    response = client_for('bob').put(vote_url(group_id), json=body)
    assert response.status_code == 400
    assert group_votes(db) == []


def test_unknown_venue_is_404(db):
    group_id = add_group(db, ['bob'])
    bob = client_for('bob')
    for response in (
            bob.put(vote_url(group_id), json={'venue_id': 'dohmh-0'}),
            bob.post(decide_url(group_id), json={'venue_id': 'dohmh-0'})):
        assert response.status_code == 404
        assert response.get_json() == {vt.MESSAGE: VENUE_NOT_FOUND}
    assert group_votes(db) == [] and db[vt.MEALS_COLLECT] == []


def test_changing_a_vote_between_kinds_replaces_it(db):
    jerk = add_venue(db, 'dohmh-1', 'Jerk Spot')
    saved = add_restaurant(db, 'alice', 'Pho Place')
    group_id = add_group(db, ['bob', 'alice'])
    bob = client_for('bob')
    bob.put(vote_url(group_id), json={'restaurant_id': saved})
    bob.put(vote_url(group_id), json={'venue_id': jerk})
    assert group_votes(db) == [catalog_vote('bob', jerk)]
    bob.put(vote_url(group_id), json={'restaurant_id': saved})
    assert group_votes(db) == [{'user': 'bob', 'restaurant_id': saved}]


@pytest.mark.parametrize('extra', [
    {'name': ' jerk  SPOT', 'neighborhood': {'code': 'MN17'}},
    # Linked before the catalog renamed it.
    {'name': 'Old Name', 'neighborhood': {'code': 'MN17'},
     'venue_id': 'dohmh-1'},
])
def test_venue_vote_merges_with_a_members_entry(db, extra):
    jerk = add_venue(db, 'dohmh-1', 'Jerk Spot')
    group_id = add_group(db, ['bob', 'alice'])
    bob, alice = client_for('bob'), client_for('alice')
    bob.put(vote_url(group_id), json={'venue_id': jerk})
    # alice saves the place afterwards and votes for her entry.
    entry_id = add_restaurant(db, 'alice', **extra)
    alice.put(vote_url(group_id), json={'restaurant_id': entry_id})

    body = bob.get(votes_url(group_id)).get_json()
    assert [(t['restaurant_id'], t['votes']) for t in body['tally']] == [
        (entry_id, 2)]
    assert body['catalog_tally'] == [] and body['voted'] == 2
    assert body['my_vote'] == entry_id and body['my_vote_venue_id'] is None
    # From now on a vote for the venue is a vote for the entry.
    response = bob.put(vote_url(group_id), json={'venue_id': jerk})
    assert response.get_json()['vote'] == {'restaurant_id': entry_id,
                                           'venue_id': None}


def test_branches_that_are_one_place_are_one_option():
    a, b, elsewhere = ({'_id': _id, 'name': 'Jerk Spot',
                        'neighborhood': {'code': code}}
                       for _id, code in (('v1', 'MN17'), ('v2', 'MN17'),
                                         ('v3', 'BK09')))
    options = vt.place_tally({'x': 'v2', 'y': 'v1', 'z': 'v3', 'w': 'gone'},
                             [], 'bob', [b, elsewhere, a])
    assert [(o['venue']['_id'], o['votes']) for o in options] == [
        ('v1', 2), ('v3', 1)]
    assert options[0]['restaurant'] is None
    assert vt.vote_winner(options) == (None, vt.CATALOG_LEADS)


def test_votes_from_before_catalog_votes_still_count(db):
    # And a venue vote looks like a dropped one to the code from then.
    saved = add_restaurant(db, 'bob', 'Alpha')
    group_id = add_group(db, ['bob'], votes=[('bob', saved)])
    db[vt.MEALS_COLLECT].append({
        '_id': ObjectId(), 'group_id': group_id, 'restaurant_id': saved,
        'name': 'Alpha', 'cuisine': None, 'members': ['bob'],
        'decided_by': 'bob', 'decided_at': datetime(2026, 12, 1)})
    body = client_for('bob').get(votes_url(group_id)).get_json()
    assert body['my_vote'] == saved
    assert body['decision']['venue_id'] is None


def test_decide_on_a_catalog_leader_needs_its_venue_id(db):
    jerk = add_venue(db, 'dohmh-1', 'Jerk Spot', cuisine='Caribbean')
    saved = add_restaurant(db, 'bob', 'Alpha')
    group_id = add_group(db, ['bob', 'alice', 'carol'],
                         votes=[('bob', saved)])
    db[GROUPS_COLLECT][0]['votes'] += [catalog_vote('alice', jerk),
                                       catalog_vote('carol', jerk)]
    bob = client_for('bob')
    response = bob.post(decide_url(group_id))
    assert response.status_code == 409
    assert response.get_json() == {vt.MESSAGE: vt.CATALOG_LEADS}

    response = bob.post(decide_url(group_id), json={'venue_id': jerk})
    assert response.status_code == 201
    meal = response.get_json()['meal']
    assert (meal['restaurant_id'], meal['venue_id']) == (None, jerk)
    assert (meal['name'], meal['cuisine']) == ('Jerk Spot', 'Caribbean')
    [stored] = db[vt.MEALS_COLLECT]
    assert stored['place_key'] == {'name': 'jerk spot', 'code': 'MN17'}
    assert bob.get(votes_url(group_id)).get_json()['decision'] == meal


def test_decide_by_venue_id_on_a_saved_place_keeps_the_entry(db):
    jerk = add_venue(db, 'dohmh-1', 'Jerk Spot')
    linked = add_restaurant(db, 'alice', 'Jerk Spot', venue_id=jerk,
                            neighborhood={'code': 'MN17'})
    group_id = add_group(db, ['bob', 'alice'])
    meal = client_for('bob').post(
        decide_url(group_id), json={'venue_id': jerk}).get_json()['meal']
    assert (meal['restaurant_id'], meal['venue_id']) == (linked, jerk)


def test_decide_tie_between_a_saved_and_a_catalog_place(db):
    jerk = add_venue(db, 'dohmh-1', 'Jerk Spot')
    saved = add_restaurant(db, 'bob', 'Alpha')
    group_id = add_group(db, ['bob', 'alice'], votes=[('bob', saved)])
    db[GROUPS_COLLECT][0]['votes'].append(catalog_vote('alice', jerk))
    bob = client_for('bob')
    response = bob.post(decide_url(group_id), json={})
    assert response.status_code == 409
    assert response.get_json() == {vt.MESSAGE: vt.TIED}
    both = bob.post(decide_url(group_id),
                    json={'restaurant_id': saved, 'venue_id': jerk})
    assert both.status_code == 400
    assert both.get_json() == {vt.MESSAGE: vt.ONE_CHOICE}


# --- shared ----------------------------------------------------------

@pytest.mark.parametrize('method, url', [
    ('put', vote_url(ObjectId())),
    ('get', votes_url(ObjectId())),
    ('post', decide_url(ObjectId())),
])
def test_login_required(method, url):
    assert getattr(app.test_client(), method)(url).status_code == 401


def test_routes_listed_in_endpoints():
    listed = app.test_client().get(ENDPOINT_EP).get_json()[
        'Available endpoints']
    assert vt.VOTE_EP in listed
    assert vt.VOTES_EP in listed
    assert vt.DECIDE_EP in listed
