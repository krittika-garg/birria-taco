"""
Saving places into a real MongoDB, including its 2dsphere indexes.

Moved from places/tests so the unit suites never need a database.
"""
from uuid import uuid4

import pytest

import data.db_connect as dbc
import places.load as load
from places.tests.test_load import CITY_ROWS, STATE_ROWS, _real_places


@pytest.fixture
def test_db(mongo, monkeypatch):
    monkeypatch.setattr(dbc, 'client', mongo)
    database = f'places_test_{uuid4().hex}'
    try:
        yield mongo[database]
    finally:
        mongo.drop_database(database)


def test_save_places_is_idempotent(test_db):
    places = load.build_places(STATE_ROWS, CITY_ROWS)
    load.save_places(places, db=test_db.name)
    load.save_places(places, db=test_db.name)

    collection = test_db[load.PLACES_COLLECT]
    assert collection.count_documents({}) == len(places)
    in_ny = collection.find({'ancestors': 'us-ny'})
    assert [place['_id'] for place in in_ny] == ['us-ny-new-york-city']

    near_nyc = collection.find_one({'type': load.CITY, 'location': {
        '$near': {'$geometry': load.geo_point('40.73', '-73.99')}}})
    assert near_nyc['_id'] == 'us-ny-new-york-city'


def test_save_real_neighborhoods(test_db):
    # Inserting every real boundary checks that MongoDB's 2dsphere index
    # accepts all of them.
    load.save_places(_real_places(), db=test_db.name)

    collection = test_db[load.PLACES_COLLECT]
    times_square = load.geo_point('40.7580', '-73.9855')
    hood = collection.find_one({'type': load.NEIGHBORHOOD, 'boundary': {
        '$geoIntersects': {'$geometry': times_square}}})
    assert hood['name'] == 'Midtown-Times Square'
