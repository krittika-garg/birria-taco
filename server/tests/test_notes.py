import base64
from collections import defaultdict
from datetime import datetime, timedelta, timezone
from math import pi
from types import SimpleNamespace

import pytest
from bson import ObjectId

import data.db_connect as dbc
import server.notes as nt
from security.auth import USERNAME, USERS
from security.tokens import create_access_token
from server.endpoints import app
from server.follows import FOLLOWEE, FOLLOWER, FOLLOWS_COLLECT
from server.restaurants import RESTAURANTS_COLLECT

TEST_JWT_SECRET = 'test-only-secret-key-at-least-32-characters'
NOW = datetime(2026, 12, 13, 15, 30, 20, tzinfo=timezone.utc)
# Where the reader stands. Distinctive digits, so a leak is easy to spot.
HERE = (40.712345, -74.006789)
SECRET_TEXTS = ('40.712345', '-74.006789', '74.006789')
METERS_PER_DEG_LAT = 6371000 * pi / 180
HOOD = {'name': 'Tribeca', 'borough': 'Manhattan', 'code': 'MN24',
        'type': 'neighborhood'}


def north_of_here(meters):
    """A [lon, lat] point meters due north of HERE."""
    return [HERE[1], HERE[0] + meters / METERS_PER_DEG_LAT]


@pytest.fixture(autouse=True)
def jwt_config(monkeypatch):
    monkeypatch.setitem(app.config, 'JWT_SECRET_KEY', TEST_JWT_SECRET)


@pytest.fixture(autouse=True)
def clock(monkeypatch):
    now = {'at': NOW}
    monkeypatch.setattr(nt, '_now', lambda: now['at'])
    return now


def client_for(user):
    client = app.test_client()
    token = create_access_token(user, TEST_JWT_SECRET)
    client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
    return client


def _matches(doc, filt):
    for key, want in (filt or {}).items():
        if isinstance(want, dict) and '$nearSphere' in want:
            continue
        have = doc.get(key)
        if isinstance(want, dict) and '$in' in want:
            ok = have in want['$in']
        elif isinstance(want, dict) and '$gt' in want:
            ok = have is not None and have > want['$gt']
        else:
            ok = have == want
        if not ok:
            return False
    return True


def _out(doc, keep_id=True):
    doc = dict(doc)
    if keep_id:
        doc['_id'] = str(doc['_id'])
    else:
        doc.pop('_id', None)
    return doc


class FakeDb:
    """In-memory stand-in for the dbc helpers notes uses."""

    def __init__(self):
        self.colls = defaultdict(list)
        self.reads = []

    def find(self, collection, filt):
        return [d for d in self.colls[collection] if _matches(d, filt)]

    def read(self, collection, db=None, no_id=True, filt=None,
             projection=None):
        self.reads.append((collection, filt))
        return [_out(d, keep_id=not no_id) for d in self.find(collection,
                                                              filt)]

    def read_one(self, collection, filt, db=None):
        found = self.find(collection, filt)
        return _out(found[0]) if found else None

    def create(self, collection, doc, db=None):
        doc.setdefault('_id', ObjectId())
        self.colls[collection].append(dict(doc))
        return SimpleNamespace(inserted_id=doc['_id'])

    def update_raw(self, collection, filt, update_doc, db=None,
                   upsert=False):
        found = self.find(collection, filt)
        if found:
            doc = found[0]
        elif upsert:
            doc = dict(filt)
            doc.setdefault('_id', ObjectId())
            doc.update(update_doc.get('$setOnInsert', {}))
            self.colls[collection].append(doc)
        else:  # pragma: no cover (notes always upserts)
            return
        for key, step in update_doc.get('$inc', {}).items():
            doc[key] = doc.get(key, 0) + step

    def delete(self, collection, filt, db=None):
        for doc in self.find(collection, filt):
            self.colls[collection].remove(doc)
            return 1
        return 0

    def follow(self, follower, followee):
        self.colls[FOLLOWS_COLLECT].append(
            {'_id': ObjectId(), FOLLOWER: follower, FOLLOWEE: followee})

    def add_note(self, author, coords, text='hi', **extra):
        note = {'_id': ObjectId(), 'author': author, 'text': text,
                'restaurant_id': None, 'place_name': 'A corner',
                'location': {'type': 'Point', 'coordinates': coords},
                'neighborhood': {'name': 'Tribeca', 'code': 'MN24'},
                'created_at': NOW - timedelta(days=1),
                'expires_at': NOW + timedelta(days=89), **extra}
        self.colls[nt.NOTES_COLLECT].append(note)
        return str(note['_id'])


@pytest.fixture(autouse=True)
def photo_dir(monkeypatch, tmp_path):
    monkeypatch.setattr(nt, 'PHOTO_DIR', tmp_path)
    return tmp_path


@pytest.fixture
def fake(monkeypatch):
    db = FakeDb()
    for name in ('alice', 'bob', 'cara'):
        db.colls[USERS].append({'_id': ObjectId(), USERNAME: name})
    for name in ('read', 'read_one', 'create', 'update_raw', 'delete'):
        monkeypatch.setattr(dbc, name, getattr(db, name))
    hood = {'at': HOOD}
    monkeypatch.setattr(nt, 'find_neighborhood',
                        lambda lat, lon: hood['at'])
    db.hood = hood
    return db


def nearby(user, body=None):
    return client_for(user).post(
        nt.NEARBY_EP, json={'lat': HERE[0], 'lon': HERE[1]}
        if body is None else body)


# Writing notes

def test_note_at_a_point(fake):
    response = client_for('alice').post(nt.NOTES_EP, json={
        'text': '  Try the consomme  ', 'lat': 40.72, 'lon': -74.0,
        'place_name': '  Corner   of Canal  '})
    assert response.status_code == 201
    note = response.get_json()['note']
    assert note['text'] == 'Try the consomme'
    assert note['place_name'] == 'Corner of Canal'
    assert note['neighborhood'] == {'name': 'Tribeca', 'code': 'MN24'}
    assert note['restaurant_id'] is None
    assert datetime.fromisoformat(note['created_at']) == NOW
    assert datetime.fromisoformat(note['expires_at']) == NOW + timedelta(
        days=90)
    assert 'location' not in note
    assert (note['lat'], note['lon']) == (40.72, -74.0)
    assert note['photo_url'] is None

    [stored] = fake.colls[nt.NOTES_COLLECT]
    assert str(stored['_id']) == note['id']
    assert stored['author'] == 'alice'
    assert stored['location'] == {'type': 'Point',
                                  'coordinates': [-74.0, 40.72]}
    assert stored['created_at'] == NOW
    assert stored['expires_at'] == NOW + timedelta(days=90)
    assert 'lat' not in stored and 'lon' not in stored


def test_note_outside_any_neighborhood(fake):
    fake.hood['at'] = None
    response = client_for('alice').post(nt.NOTES_EP, json={
        'text': 'x', 'lat': 0, 'lon': 0, 'place_name': 'Null Island'})
    assert response.status_code == 201
    assert response.get_json()['note']['neighborhood'] is None


def test_note_at_my_restaurant_uses_its_location(fake):
    resid = ObjectId()
    fake.colls[RESTAURANTS_COLLECT].append({
        '_id': resid, 'user': 'alice', 'name': 'Los Tacos',
        'location': {'type': 'Point', 'coordinates': [-73.99, 40.75]},
        'neighborhood': {'name': 'Midtown', 'borough': 'Manhattan',
                         'code': 'MN17'}})
    response = client_for('alice').post(nt.NOTES_EP, json={
        'text': 'Get the birria', 'restaurant_id': str(resid)})
    assert response.status_code == 201
    note = response.get_json()['note']
    assert note['place_name'] == 'Los Tacos'
    assert note['restaurant_id'] == str(resid)
    assert note['neighborhood'] == {'name': 'Midtown', 'code': 'MN17'}
    [stored] = fake.colls[nt.NOTES_COLLECT]
    assert stored['location']['coordinates'] == [-73.99, 40.75]


def test_note_at_restaurant_without_neighborhood(fake):
    resid = ObjectId()
    fake.colls[RESTAURANTS_COLLECT].append({
        '_id': resid, 'user': 'alice', 'name': 'Far',
        'location': {'type': 'Point', 'coordinates': [0, 0]},
        'neighborhood': None})
    response = client_for('alice').post(nt.NOTES_EP, json={
        'text': 'x', 'restaurant_id': str(resid)})
    assert response.get_json()['note']['neighborhood'] is None


@pytest.mark.parametrize('owner', ['bob', None])
def test_note_needs_a_restaurant_in_my_list(fake, owner):
    resid = ObjectId()
    if owner:
        fake.colls[RESTAURANTS_COLLECT].append({
            '_id': resid, 'user': owner, 'name': 'Bobs',
            'location': {'type': 'Point', 'coordinates': [0, 0]}})
    response = client_for('alice').post(nt.NOTES_EP, json={
        'text': 'x', 'restaurant_id': str(resid)})
    assert response.status_code == 404
    assert fake.colls[nt.NOTES_COLLECT] == []


def test_note_with_bad_restaurant_id(fake):
    response = client_for('alice').post(nt.NOTES_EP, json={
        'text': 'x', 'restaurant_id': 'nope'})
    assert response.status_code == 404


def test_note_at_restaurant_without_location(fake):
    resid = ObjectId()
    fake.colls[RESTAURANTS_COLLECT].append(
        {'_id': resid, 'user': 'alice', 'name': 'Nowhere'})
    response = client_for('alice').post(nt.NOTES_EP, json={
        'text': 'x', 'restaurant_id': str(resid)})
    assert response.status_code == 400
    assert response.get_json() == {nt.MESSAGE: nt.NO_LOCATION}


POINT = {'lat': 40.7, 'lon': -74.0, 'place_name': 'Here'}


@pytest.mark.parametrize('body, error', [
    (None, nt.JSON_REQUIRED),
    ([1], nt.JSON_REQUIRED),
    ({**POINT}, nt.TEXT_ERROR),
    ({'text': 5, **POINT}, nt.TEXT_ERROR),
    ({'text': '   ', **POINT}, nt.TEXT_ERROR),
    ({'text': 'x' * 281, **POINT}, nt.TEXT_ERROR),
    ({'text': 'x'}, nt.WHERE_ERROR),
    ({'text': 'x', 'restaurant_id': 'a', **POINT}, nt.WHERE_ERROR),
    ({'text': 'x', 'restaurant_id': 'a', 'lat': 1}, nt.WHERE_ERROR),
    ({'text': 'x', 'restaurant_id': 7}, nt.RESTAURANT_ID_ERROR),
    ({'text': 'x', 'place_name': 'p'}, nt.LAT_LON_BODY_NUMERIC_ERROR),
    ({'text': 'x', 'lat': '1', 'lon': 2, 'place_name': 'p'},
     nt.LAT_LON_BODY_NUMERIC_ERROR),
    ({'text': 'x', 'lat': True, 'lon': 2, 'place_name': 'p'},
     nt.LAT_LON_BODY_NUMERIC_ERROR),
    ({'text': 'x', 'lat': 91, 'lon': 2, 'place_name': 'p'},
     'lat must be between -90 and 90; lon must be between -180 and 180'),
    ({'text': 'x', 'lat': 1, 'lon': 2}, nt.PLACE_NAME_ERROR),
    ({'text': 'x', 'lat': 1, 'lon': 2, 'place_name': 3},
     nt.PLACE_NAME_ERROR),
    ({'text': 'x', 'lat': 1, 'lon': 2, 'place_name': '  '},
     nt.PLACE_NAME_ERROR),
    ({'text': 'x', 'lat': 1, 'lon': 2, 'place_name': 'p' * 81},
     nt.PLACE_NAME_ERROR),
])
def test_bad_note_bodies(fake, body, error):
    response = client_for('alice').post(nt.NOTES_EP, json=body)
    assert response.status_code == 400
    assert response.get_json() == {nt.MESSAGE: error}
    assert fake.colls[nt.NOTES_COLLECT] == []


def test_text_limit_is_inclusive():
    body, error = nt.parse_note_body({'text': 'x' * 280, **POINT})
    assert error is None and len(body['text']) == 280


# Deleting notes

def test_delete_my_note_keeps_its_finds(fake):
    note_id = fake.add_note('alice', north_of_here(10))
    fake.colls[nt.FINDS_COLLECT].append(
        {'_id': ObjectId(), 'reader': 'bob', 'note_id': note_id,
         'found_at': NOW})
    response = client_for('alice').delete(f'/notes/{note_id}')
    assert response.status_code == 200
    assert fake.colls[nt.NOTES_COLLECT] == []
    assert len(fake.colls[nt.FINDS_COLLECT]) == 1


def test_cannot_delete_someone_elses_note(fake):
    note_id = fake.add_note('alice', north_of_here(10))
    response = client_for('bob').delete(f'/notes/{note_id}')
    assert response.status_code == 404
    assert response.get_json() == {nt.MESSAGE: nt.NOTE_NOT_FOUND}
    assert len(fake.colls[nt.NOTES_COLLECT]) == 1


@pytest.mark.parametrize('note_id', ['not-an-id', str(ObjectId())])
def test_delete_missing_note(fake, note_id):
    response = client_for('alice').delete(f'/notes/{note_id}')
    assert response.status_code == 404


def test_delete_removes_the_photo(fake, photo_dir):
    note_id = fake.add_note('alice', north_of_here(10), photo=True)
    (photo_dir / f'{note_id}.jpg').write_bytes(JPEG)
    assert client_for('alice').delete(f'/notes/{note_id}').status_code == 200
    assert not (photo_dir / f'{note_id}.jpg').exists()


# Photos

JPEG = b'\xff\xd8\xff\xe0' + b'pixels' + b'\xff\xd9'


def data_url(raw):
    return nt.PHOTO_PREFIX + base64.b64encode(raw).decode()


def post_photo_note(photo):
    return client_for('alice').post(nt.NOTES_EP, json={
        'text': 'x', 'lat': 40.72, 'lon': -74.0, 'place_name': 'Here',
        'photo': photo})


def test_note_with_photo_stores_file_and_signed_link(fake, photo_dir):
    response = post_photo_note(data_url(JPEG))
    assert response.status_code == 201
    note = response.get_json()['note']
    assert (photo_dir / f"{note['id']}.jpg").read_bytes() == JPEG
    [stored] = fake.colls[nt.NOTES_COLLECT]
    assert stored['photo'] is True and 'pixels' not in str(stored)

    # The link works without a login, so an image tag can load it.
    photo = app.test_client().get(note['photo_url'])
    assert photo.status_code == 200
    assert photo.mimetype == 'image/jpeg' and photo.data == JPEG


@pytest.mark.parametrize('photo', [
    7,
    'data:image/png;base64,' + base64.b64encode(JPEG).decode(),
    nt.PHOTO_PREFIX + 'not base64!',
    data_url(b'GIF89a not a jpeg'),
    data_url(b'\xff\xd8\xff truncated'),
    data_url(JPEG[:-2] + b'x' * nt.MAX_PHOTO_BYTES + b'\xff\xd9'),
])
def test_bad_photos(fake, photo_dir, photo):
    response = post_photo_note(photo)
    assert response.status_code == 400
    assert response.get_json() == {nt.MESSAGE: nt.PHOTO_ERROR}
    assert fake.colls[nt.NOTES_COLLECT] == [] and not any(photo_dir.iterdir())


def test_photo_link_must_match_and_be_fresh(fake, clock):
    url = post_photo_note(data_url(JPEG)).get_json()['note']['photo_url']
    other_id = str(ObjectId())
    anon = app.test_client()
    assert anon.get(url[:-1] + ('0' if url[-1] != '0' else '1')
                    ).status_code == 404
    assert anon.get(url.replace(url.split('/')[2], other_id)
                    ).status_code == 404
    assert anon.get(url.split('?')[0]).status_code == 404
    clock['at'] = NOW + timedelta(hours=3)
    assert anon.get(url).status_code == 404


# The archive

def test_list_my_notes_oldest_first_with_expired(fake):
    old = fake.add_note('alice', [-74.0, 40.7], text='old',
                        created_at=NOW - timedelta(days=400),
                        expires_at=NOW - timedelta(days=310))
    new = fake.add_note('alice', [-73.9, 40.8], text='new')
    fake.add_note('bob', [-74.0, 40.7])
    response = client_for('alice').get(nt.NOTES_EP)
    assert response.status_code == 200
    notes = response.get_json()['notes']
    assert [n['id'] for n in notes] == [old, new]
    assert (notes[0]['lat'], notes[0]['lon']) == (40.7, -74.0)
    assert notes[0]['photo_url'] is None


# Finding notes nearby

def test_nearby_without_follows_is_empty(fake):
    fake.add_note('bob', north_of_here(10))
    response = nearby('alice')
    assert response.status_code == 200
    assert response.get_json() == {'notes': []}
    assert all(coll != nt.NOTES_COLLECT for coll, _ in fake.reads)


def test_nearby_shows_followed_notes_nearest_first(fake):
    fake.follow('alice', 'bob')
    fake.follow('alice', 'cara')
    far = fake.add_note('bob', north_of_here(120), text='far')
    near = fake.add_note('cara', north_of_here(10), text='near')
    mid = fake.add_note('bob', north_of_here(60), text='mid')
    fake.add_note('bob', north_of_here(200), text='too far')
    fake.add_note('bob', north_of_here(5), text='expired',
                  expires_at=NOW - timedelta(seconds=1))
    fake.add_note('dave', north_of_here(5), text='not followed')
    fake.add_note('alice', north_of_here(5), text='mine')

    response = nearby('alice')

    assert response.status_code == 200
    notes = response.get_json()['notes']
    assert [n['id'] for n in notes] == [near, mid, far]
    assert [n['distance_m'] for n in notes] == [50, 100, 150]
    assert notes[0] == {
        'id': near, 'author': 'cara', 'text': 'near',
        'place_name': 'A corner',
        'neighborhood': {'name': 'Tribeca', 'code': 'MN24'},
        'distance_m': 50,
        'created_at': (NOW - timedelta(days=1)).isoformat()}

    [(_, filt)] = [r for r in fake.reads if r[0] == nt.NOTES_COLLECT]
    assert sorted(filt['author']['$in']) == ['bob', 'cara']
    assert filt['expires_at'] == {'$gt': NOW}
    assert filt['location']['$nearSphere']['$maxDistance'] == 150


def test_nearby_returns_at_most_five(fake):
    fake.follow('alice', 'bob')
    ids = [fake.add_note('bob', north_of_here(10 * i)) for i in range(7)]
    notes = nearby('alice').get_json()['notes']
    assert [n['id'] for n in notes] == ids[:5]


def test_nearby_records_finds_once_keeping_the_first(fake, clock):
    fake.follow('alice', 'bob')
    note_id = fake.add_note('bob', north_of_here(10))
    nearby('alice')
    clock['at'] = NOW + timedelta(minutes=5)
    nearby('alice')
    finds = fake.colls[nt.FINDS_COLLECT]
    assert [(f['reader'], f['note_id'], f['found_at']) for f in finds] == [
        ('alice', note_id, NOW)]


def test_nearby_never_stores_or_returns_my_coordinates(fake, capsys):
    fake.follow('alice', 'bob')
    fake.add_note('bob', north_of_here(10))
    response = nearby('alice')
    assert response.status_code == 200
    for text in SECRET_TEXTS:
        assert text not in response.get_data(as_text=True)
    stored = repr({name: docs for name, docs in fake.colls.items()
                   if name != nt.NOTES_COLLECT})
    for text in SECRET_TEXTS:
        assert text not in stored
    out = capsys.readouterr()
    for text in SECRET_TEXTS:
        assert text not in out.out + out.err


def test_nearby_logs_no_coordinates(fake, caplog):
    fake.follow('alice', 'bob')
    fake.add_note('bob', north_of_here(10))
    caplog.set_level('DEBUG')
    nearby('alice')                                        # found
    nearby('alice', {'lat': HERE[0], 'lon': 999.006789})   # 400
    for _ in range(nt.MINUTE_LIMIT):
        nearby('alice')                                    # until 429
    assert nearby('alice').status_code == 429
    for text in SECRET_TEXTS + ('999.006789',):
        assert text not in caplog.text


@pytest.mark.parametrize('body', [
    None, {}, {'lat': 'x', 'lon': 1}, {'lat': 1, 'lon': 181},
    {'lat': float('nan'), 'lon': 1}])
def test_nearby_bad_coordinates(fake, body):
    client = client_for('alice')
    if body is None:
        response = client.post(nt.NEARBY_EP, data='not json')
    else:
        response = client.post(nt.NEARBY_EP, json=body)
    assert response.status_code == 400
    assert '181' not in response.get_data(as_text=True)


def test_nearby_bad_body_still_costs_a_lookup(fake):
    nearby('alice', {'lat': 'x'})
    counts = sorted(d['count'] for d in fake.colls[nt.RATE_COLLECT])
    assert counts == [1, 1]


# Rate limits

def test_minute_limit(fake):
    for _ in range(nt.MINUTE_LIMIT):
        assert nearby('alice').status_code == 200
    response = nearby('alice')
    assert response.status_code == 429
    assert response.headers['Retry-After'] == '40'
    assert response.get_json() == {nt.MESSAGE: nt.RATE_LIMITED,
                                   'retry_after': 40}
    # Refused lookups count too, in both windows.
    assert sorted(d['count'] for d in fake.colls[nt.RATE_COLLECT]) == [
        11, 11]
    # Other users have their own limits.
    assert nearby('bob').status_code == 200


def test_minute_limit_resets_next_minute(fake, clock):
    for _ in range(nt.MINUTE_LIMIT + 1):
        nearby('alice')
    clock['at'] = NOW + timedelta(seconds=40)
    assert nearby('alice').status_code == 200


def test_day_limit(fake):
    [_, (day_key, _, end)] = nt.rate_windows('alice', NOW)
    fake.colls[nt.RATE_COLLECT].append(
        {'_id': day_key, 'count': nt.DAY_LIMIT, 'expires_at': end})
    response = nearby('alice')
    assert response.status_code == 429
    wait = int((end - NOW).total_seconds())
    assert response.headers['Retry-After'] == str(wait)


def test_counter_gone_between_increment_and_read(fake, monkeypatch):
    monkeypatch.setattr(dbc, 'read_one', lambda *args, **kw: None)
    assert nt.spend_lookup('alice', NOW) is None


def test_real_clock_is_utc(monkeypatch):
    monkeypatch.undo()
    assert nt._now().tzinfo == timezone.utc


def test_rate_windows():
    assert nt.rate_windows('al:ice', NOW) == [
        ('al:ice:min:202612131530', 10,
         datetime(2026, 12, 13, 15, 31, tzinfo=timezone.utc)),
        ('al:ice:day:20261213', 100,
         datetime(2026, 12, 14, tzinfo=timezone.utc)),
    ]


def test_retry_after_waits_for_every_exceeded_window():
    end = NOW + timedelta(seconds=0.2)
    later = NOW + timedelta(hours=1)
    assert nt.retry_after([(10, 10, end), (100, 100, later)], NOW) is None
    assert nt.retry_after([(11, 10, end), (100, 100, later)], NOW) == 1
    assert nt.retry_after([(11, 10, end), (101, 100, later)], NOW) == 3600


@pytest.mark.parametrize('meters, bucket', [
    (0, 50), (50, 50), (50.1, 100), (100, 100), (149.9, 150), (400, 150)])
def test_distance_bucket(meters, bucket):
    assert nt.distance_bucket(meters) == bucket


def test_nearest_notes_skips_my_own_and_far_ones():
    def note(author, meters):
        return {'_id': f'{author}{meters}', 'author': author, 'text': 't',
                'place_name': 'p', 'created_at': NOW,
                'location': {'coordinates': north_of_here(meters)}}

    found = nt.nearest_notes(
        [note('me', 1), note('bob', 151), note('bob', 20)], *HERE, 'me')
    assert [n['id'] for n in found] == ['bob20']
    assert found[0]['neighborhood'] is None


# Counting notes

def test_count_my_live_notes(fake):
    fake.add_note('alice', north_of_here(1))
    fake.add_note('alice', north_of_here(1))
    fake.add_note('alice', north_of_here(1),
                  expires_at=NOW - timedelta(seconds=1))
    fake.add_note('bob', north_of_here(1))
    response = client_for('alice').get('/users/alice/notes/count')
    assert response.status_code == 200
    assert response.get_json() == {'username': 'alice', 'notes': 2}


def test_followers_can_count(fake):
    fake.follow('bob', 'alice')
    fake.add_note('alice', north_of_here(1))
    response = client_for('bob').get('/users/alice/notes/count')
    assert response.get_json() == {'username': 'alice', 'notes': 1}


@pytest.mark.parametrize('target, follow', [
    ('alice', False),    # exists, not followed (alice follows bob only)
    ('zed', False),      # unknown user
    ('zed', True),       # a follow left behind by a deleted user
])
def test_count_hidden_from_everyone_else(fake, target, follow):
    fake.follow('alice', 'bob')
    fake.follow('bob', 'alice')
    if follow:
        fake.follow('cara', target)
    response = client_for('cara').get(f'/users/{target}/notes/count')
    assert response.status_code == 404
    assert response.get_json() == {nt.MESSAGE: nt.USER_NOT_FOUND}


@pytest.mark.parametrize('method, url', [
    ('post', nt.NOTES_EP), ('post', nt.NEARBY_EP),
    ('delete', f'/notes/{ObjectId()}'), ('get', '/users/a/notes/count')])
def test_routes_require_login(method, url):
    response = getattr(app.test_client(), method)(url, json={})
    assert response.status_code == 401
