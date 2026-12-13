from datetime import datetime, timedelta, timezone
from unittest.mock import MagicMock

import pymongo.errors as pme
import pytest
from bson import ObjectId

import data.db_connect as dbc
import server.rankings as rk
from server.endpoints import app
from server.restaurants import RESTAURANTS_COLLECT

from security.tokens import create_access_token

TEST_JWT_SECRET = 'test-only-secret-key-at-least-32-characters'


@pytest.fixture(autouse=True)
def jwt_config(monkeypatch):
    monkeypatch.setitem(app.config, 'JWT_SECRET_KEY', TEST_JWT_SECRET)


@pytest.fixture
def client():
    client = app.test_client()
    token = create_access_token('bob', TEST_JWT_SECRET)
    client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
    return client


@pytest.fixture
def db(monkeypatch):
    """
    Swap db_connect for an in-memory store of {collection: [docs]} that
    matches filters on plain equality. update_raw is a MagicMock so tests
    can check the $push sent to rankings.
    """
    store = {}

    def find(collection, filt):
        return [doc for doc in store.get(collection, [])
                if all(doc.get(k) == v for k, v in filt.items())]

    def read_one(collection, filt):
        docs = find(collection, filt)
        return {**docs[0], '_id': str(docs[0]['_id'])} if docs else None

    def create(collection, doc):
        doc.setdefault('_id', ObjectId())
        store.setdefault(collection, []).append(dict(doc))
        return MagicMock(inserted_id=doc['_id'])

    def update(collection, filt, fields):
        docs = find(collection, filt)
        for doc in docs:
            doc.update(fields)
        return MagicMock(matched_count=len(docs))

    def delete(collection, filt):
        docs = find(collection, filt)
        for doc in docs:
            store[collection].remove(doc)
        return len(docs)

    monkeypatch.setattr(dbc, 'connect_db', lambda: None)
    monkeypatch.setattr(dbc, 'read_one', read_one)
    monkeypatch.setattr(dbc, 'create', create)
    monkeypatch.setattr(dbc, 'update', update)
    monkeypatch.setattr(dbc, 'delete', delete)
    monkeypatch.setattr(dbc, 'update_raw', MagicMock())
    monkeypatch.setattr(dbc, 'create_index', MagicMock())
    return store


def add_restaurant(db, name, user='bob'):
    """Save a restaurant for user and return its string id."""
    obj_id = ObjectId()
    db.setdefault(RESTAURANTS_COLLECT, []).append(
        {'_id': obj_id, 'name': name, 'user': user})
    return str(obj_id)


def set_ranking(db, entries, user='bob'):
    """entries is a list of (restaurant_id, bucket), best first."""
    db[rk.RANKINGS_COLLECT] = [{'_id': user, 'version': 1, 'ordered': [
        {'restaurant_id': resid, 'bucket': bucket}
        for resid, bucket in entries]}]


def pushed(db, version=1):
    """Return (entry, position) from the single $push into rankings."""
    dbc.update_raw.assert_called_once()
    collection, filt, update_doc = dbc.update_raw.call_args.args
    assert (collection, filt) == (
        rk.RANKINGS_COLLECT, {'_id': 'bob', 'version': version})
    push = update_doc['$push']['ordered']
    return push['$each'][0], push['$position']


@pytest.mark.parametrize('n', range(9))
def test_narrow_finds_every_slot_in_log_steps(n):
    # Answer as if the new place belongs at target; it must land there.
    for target in range(n + 1):
        lo, hi, asked = 0, n, 0
        while lo < hi:
            mid = (lo + hi) // 2
            answer = rk.BETTER if target <= mid else rk.WORSE
            lo, hi = rk.narrow(lo, hi, answer)
            asked += 1
        assert lo == target
        assert asked <= n.bit_length()


def test_narrow_same_inserts_above_mid():
    assert rk.narrow(0, 4, rk.SAME) == (2, 2)


def test_bucket_bounds():
    ordered = [{'bucket': b} for b in ('liked', 'liked', 'fine', 'disliked')]
    assert rk.bucket_bounds(ordered, 'liked') == (0, 2)
    assert rk.bucket_bounds(ordered, 'fine') == (2, 3)
    assert rk.bucket_bounds(ordered, 'disliked') == (3, 4)
    assert rk.bucket_bounds(ordered[:2], 'fine') == (2, 2)


def entries(*buckets):
    """Ordered entries named r0, r1, ... in the given buckets."""
    return [{'restaurant_id': f'r{i}', 'bucket': bucket}
            for i, bucket in enumerate(buckets)]


@pytest.mark.parametrize('buckets, expected', [
    ((), {}),
    (('liked',), {'r0': 8.3}),  # 8.35 is stored as 8.3499...
    (('liked', 'liked'), {'r0': 9.2, 'r1': 7.5}),
    (('liked',) * 4, {'r0': 9.6, 'r1': 8.8, 'r2': 7.9, 'r3': 7.1}),
    (('liked', 'fine', 'disliked'), {'r0': 8.3, 'r1': 5.0, 'r2': 1.6}),
    (('fine', 'fine'), {'r0': 5.8, 'r1': 4.2}),
])
def test_personal_scores(buckets, expected):
    assert rk.personal_scores(entries(*buckets)) == expected


@pytest.mark.parametrize('bucket', rk.BUCKETS)
@pytest.mark.parametrize('n', [1, 2, 7, 33])
def test_personal_scores_stay_in_band_best_first(bucket, n):
    low, high = rk.BANDS[bucket]
    ordered = entries(*[bucket] * n)
    scores = [rk.personal_scores(ordered)[e['restaurant_id']]
              for e in ordered]
    assert all(low <= s <= high for s in scores)
    assert scores == sorted(scores, reverse=True)


def test_personal_scores_bucket_beats_position():
    # The worst liked place still outscores the best fine place.
    scores = rk.personal_scores(entries(*['liked'] * 33, 'fine'))
    assert scores['r32'] > scores['r33']


def test_get_rankings_login_required():
    assert app.test_client().get(rk.RANKINGS_EP).status_code == 401


def test_get_rankings_empty(client, db):
    resp = client.get(rk.RANKINGS_EP)
    assert resp.status_code == 200
    assert resp.get_json() == {'rankings': []}


def test_get_rankings_returns_scored_list(client, db):
    ranked_at = datetime(2026, 11, 11, 5, 0)  # Mongo returns naive UTC
    ordered = [{**e, 'ranked_at': ranked_at}
               for e in entries('liked', 'liked', 'disliked')]
    db[rk.RANKINGS_COLLECT] = [
        {'_id': 'bob', 'version': 3, 'ordered': ordered},
        {'_id': 'alice', 'version': 1, 'ordered': [
            {'restaurant_id': 'x', 'bucket': 'liked',
             'ranked_at': ranked_at}]},
    ]
    resp = client.get(rk.RANKINGS_EP)
    assert resp.status_code == 200
    stamp = '2026-11-11T05:00:00+00:00'
    assert resp.get_json() == {'rankings': [
        {'restaurant_id': 'r0', 'bucket': 'liked', 'ranked_at': stamp,
         'score': 9.2},
        {'restaurant_id': 'r1', 'bucket': 'liked', 'ranked_at': stamp,
         'score': 7.5},
        {'restaurant_id': 'r2', 'bucket': 'disliked', 'ranked_at': stamp,
         'score': 1.6},
    ]}


@pytest.mark.parametrize('url', [
    rk.RANK_SESSIONS_EP, rk.RANK_SESSIONS_EP + f'/{ObjectId()}/answer'])
def test_login_required(url):
    assert app.test_client().post(url, json={}).status_code == 401


@pytest.mark.parametrize('payload', [
    None, [], {}, {'bucket': 'great'}, {'bucket': ['liked']}])
def test_start_rejects_bad_bucket(client, db, payload):
    response = client.post(rk.RANK_SESSIONS_EP, json=payload)
    assert response.status_code == 400


@pytest.mark.parametrize('resid', [None, 'not-an-id', str(ObjectId())])
def test_start_unknown_restaurant(client, db, resid):
    response = client.post(rk.RANK_SESSIONS_EP, json={
        'restaurant_id': resid, 'bucket': 'liked'})
    assert response.status_code == 404


def test_start_someone_elses_restaurant(client, db):
    theirs = add_restaurant(db, 'Tacos', user='alice')
    response = client.post(rk.RANK_SESSIONS_EP, json={
        'restaurant_id': theirs, 'bucket': 'liked'})
    assert response.status_code == 404


def test_start_already_ranked(client, db):
    tacos = add_restaurant(db, 'Tacos')
    set_ranking(db, [(tacos, 'liked')])
    response = client.post(rk.RANK_SESSIONS_EP, json={
        'restaurant_id': tacos, 'bucket': 'fine'})
    assert response.status_code == 409


def test_start_empty_bucket_saves_right_away(client, db):
    liked = add_restaurant(db, 'Liked')
    tacos = add_restaurant(db, 'Tacos')
    set_ranking(db, [(liked, 'liked')])
    response = client.post(rk.RANK_SESSIONS_EP, json={
        'restaurant_id': tacos, 'bucket': 'fine'})
    assert response.status_code == 201
    assert response.get_json() == {'done': True, 'position': 1}
    entry, position = pushed(db)
    assert (entry['restaurant_id'], entry['bucket'], position) == (
        tacos, 'fine', 1)
    assert rk.RANK_SESSIONS_COLLECT not in db


def test_full_ranking_flow(client, db):
    a, b, c = (add_restaurant(db, name) for name in 'ABC')
    new = add_restaurant(db, 'New')
    set_ranking(db, [(a, 'liked'), (b, 'liked'), (c, 'liked')])

    response = client.post(rk.RANK_SESSIONS_EP, json={
        'restaurant_id': new, 'bucket': 'liked'})
    assert response.status_code == 201
    body = response.get_json()
    assert body['done'] is False
    assert body['compare']['_id'] == b
    answer_url = rk.RANK_SESSIONS_EP + f"/{body['session_id']}/answer"

    body = client.post(answer_url, json={'answer': 'worse'}).get_json()
    assert body['compare']['_id'] == c

    body = client.post(answer_url, json={'answer': 'better'}).get_json()
    assert body == {'done': True, 'position': 2}
    entry, position = pushed(db)
    assert (entry['restaurant_id'], position) == (new, 2)
    assert [(c['winner_id'], c['loser_id'])
            for c in db[rk.COMPARISONS_COLLECT]] == [(b, new), (new, c)]
    assert db[rk.RANK_SESSIONS_COLLECT] == []
    # The session is gone once saved.
    assert client.post(
        answer_url, json={'answer': 'better'}).status_code == 404


def test_same_answer_records_a_tie(client, db):
    a, b = add_restaurant(db, 'A'), add_restaurant(db, 'B')
    new = add_restaurant(db, 'New')
    set_ranking(db, [(a, 'liked'), (b, 'liked')])
    session_id = client.post(rk.RANK_SESSIONS_EP, json={
        'restaurant_id': new, 'bucket': 'liked'}).get_json()['session_id']
    body = client.post(rk.RANK_SESSIONS_EP + f'/{session_id}/answer',
                       json={'answer': 'same'}).get_json()
    assert body == {'done': True, 'position': 1}
    assert [(c['winner_id'], c['loser_id'], c['tie'])
            for c in db[rk.COMPARISONS_COLLECT]] == [(new, b, True)]


def test_better_and_worse_are_not_ties(client, db):
    a, b, c = (add_restaurant(db, name) for name in 'ABC')
    new = add_restaurant(db, 'New')
    set_ranking(db, [(a, 'liked'), (b, 'liked'), (c, 'liked')])
    session_id = client.post(rk.RANK_SESSIONS_EP, json={
        'restaurant_id': new, 'bucket': 'liked'}).get_json()['session_id']
    url = rk.RANK_SESSIONS_EP + f'/{session_id}/answer'
    client.post(url, json={'answer': 'worse'})
    client.post(url, json={'answer': 'better'})
    ties = [doc['tie'] for doc in db[rk.COMPARISONS_COLLECT]]
    assert ties == [False, False]


def test_old_two_item_pairs_still_save(db):
    a, new = add_restaurant(db, 'A'), add_restaurant(db, 'New')
    assert rk._save('bob', new, 'liked', 0, [[new, a]], 0) == {
        'done': True, 'position': 0}
    [doc] = db[rk.COMPARISONS_COLLECT]
    assert (doc['winner_id'], doc['loser_id']) == (new, a)
    assert doc['tie'] is False


@pytest.mark.parametrize('payload', [None, {}, {'answer': 'meh'}])
def test_answer_rejects_bad_answer(client, db, payload):
    url = rk.RANK_SESSIONS_EP + f'/{ObjectId()}/answer'
    assert client.post(url, json=payload).status_code == 400


def start_session(client, db):
    a = add_restaurant(db, 'A')
    new = add_restaurant(db, 'New')
    set_ranking(db, [(a, 'liked')])
    return client.post(rk.RANK_SESSIONS_EP, json={
        'restaurant_id': new, 'bucket': 'liked'}).get_json()['session_id']


@pytest.mark.parametrize('session_id', ['not-an-id', str(ObjectId())])
def test_answer_unknown_session(client, db, session_id):
    url = rk.RANK_SESSIONS_EP + f'/{session_id}/answer'
    assert client.post(url, json={'answer': 'better'}).status_code == 404


def test_answer_someone_elses_session(client, db):
    session_id = start_session(client, db)
    db[rk.RANK_SESSIONS_COLLECT][0]['user'] = 'alice'
    url = rk.RANK_SESSIONS_EP + f'/{session_id}/answer'
    assert client.post(url, json={'answer': 'better'}).status_code == 404


def test_answer_expired_session(client, db):
    session_id = start_session(client, db)
    # Mongo returns naive UTC datetimes.
    db[rk.RANK_SESSIONS_COLLECT][0]['expires_at'] = (
        datetime.now(timezone.utc).replace(tzinfo=None)
        - timedelta(minutes=1))
    url = rk.RANK_SESSIONS_EP + f'/{session_id}/answer'
    assert client.post(url, json={'answer': 'better'}).status_code == 404
    dbc.update_raw.assert_not_called()


def test_first_place_saves_at_version_zero(client, db):
    tacos = add_restaurant(db, 'Tacos')
    response = client.post(rk.RANK_SESSIONS_EP, json={
        'restaurant_id': tacos, 'bucket': 'liked'})
    assert response.status_code == 201
    pushed(db, version=0)


def test_answer_after_another_tab_saved(client, db):
    # Two tabs rank against version 1; the other tab saves first.
    session_id = start_session(client, db)
    db[rk.RANKINGS_COLLECT][0]['version'] = 2
    url = rk.RANK_SESSIONS_EP + f'/{session_id}/answer'
    response = client.post(url, json={'answer': 'better'})
    assert response.status_code == 409
    dbc.update_raw.assert_not_called()
    assert db[rk.RANK_SESSIONS_COLLECT] == []


def apply_pull_and_inc(db):
    """Make update_raw apply forget_restaurant's $pull and $inc to db."""
    def update_raw(collection, filt, update_doc):
        for doc in db.get(collection, []):
            if all(doc.get(k) == v for k, v in filt.items()):
                gone = update_doc['$pull']['ordered']['restaurant_id']
                doc['ordered'] = [e for e in doc['ordered']
                                  if e['restaurant_id'] != gone]
                doc['version'] += update_doc['$inc']['version']
    dbc.update_raw.side_effect = update_raw


def test_deleted_restaurant_leaves_rankings(client, db):
    a, b = add_restaurant(db, 'A'), add_restaurant(db, 'B')
    set_ranking(db, [(a, 'liked'), (b, 'fine')])
    for entry in db[rk.RANKINGS_COLLECT][0]['ordered']:
        entry['ranked_at'] = datetime(2026, 11, 1)
    apply_pull_and_inc(db)

    assert client.delete(f'/restaurants/{a}').status_code == 200
    rankings = client.get(rk.RANKINGS_EP).get_json()['rankings']
    assert [r['restaurant_id'] for r in rankings] == [b]
    assert db[rk.RANKINGS_COLLECT][0]['version'] == 2


@pytest.mark.parametrize('delete_new', [True, False])
def test_delete_cancels_open_session(client, db, delete_new):
    # Deleting the place being ranked, or one it is compared against,
    # both leave the session's positions stale.
    session_id = start_session(client, db)
    new = db[rk.RANK_SESSIONS_COLLECT][0]['restaurant_id']
    a = db[rk.RANKINGS_COLLECT][0]['ordered'][0]['restaurant_id']
    apply_pull_and_inc(db)

    gone = new if delete_new else a
    assert client.delete(f'/restaurants/{gone}').status_code == 200
    dbc.update_raw.reset_mock()
    url = rk.RANK_SESSIONS_EP + f'/{session_id}/answer'
    response = client.post(url, json={'answer': 'better'})
    assert response.status_code == 409
    dbc.update_raw.assert_not_called()


def test_save_loses_race_with_another_tab(client, db):
    # The version matched when read but changed before the write landed.
    session_id = start_session(client, db)
    dbc.update_raw.side_effect = pme.DuplicateKeyError('')
    url = rk.RANK_SESSIONS_EP + f'/{session_id}/answer'
    response = client.post(url, json={'answer': 'better'})
    assert response.status_code == 409
    assert rk.COMPARISONS_COLLECT not in db
    assert db[rk.RANK_SESSIONS_COLLECT] == []


def test_empty_bucket_save_loses_race(client, db):
    dbc.update_raw.side_effect = pme.DuplicateKeyError('')
    response = client.post(rk.RANK_SESSIONS_EP, json={
        'restaurant_id': add_restaurant(db, 'Tacos'), 'bucket': 'liked'})
    assert response.status_code == 409


def test_start_session_does_not_request_indexes(client, db):
    start_session(client, db)
    dbc.create_index.assert_not_called()
