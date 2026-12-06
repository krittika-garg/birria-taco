"""
db_connect's CRUD helpers against a real MongoDB.

Moved from data/tests so the unit suites never need a database.
"""
from uuid import uuid4

import pytest

import data.db_connect as dbc


@pytest.fixture
def test_collection(mongo, monkeypatch):
    monkeypatch.setattr(dbc, "client", mongo)

    database = "birria_taco_test"
    collection = f"test_{uuid4().hex}"
    try:
        yield database, collection
    finally:
        mongo[database].drop_collection(collection)


def test_create_and_read_one(test_collection):
    database, collection = test_collection
    document = {"name": "test_player", "score": 10}

    result = dbc.create(collection, document, db=database)
    saved = dbc.read_one(
        collection,
        {"_id": result.inserted_id},
        db=database,
    )

    assert saved is not None
    assert saved["name"] == "test_player"
    assert saved["score"] == 10
    assert saved["_id"] == str(result.inserted_id)


def test_read_filters_by_owner(test_collection):
    database, collection = test_collection
    for username in ('bob', 'alice'):
        dbc.create(collection, {'user': username, 'name': username},
                   db=database)

    saved = dbc.read(collection, db=database, no_id=False,
                     filt={'user': 'bob'})
    assert len(saved) == 1
    assert saved[0]['user'] == 'bob'
    assert isinstance(saved[0]['_id'], str)
    assert len(dbc.read(collection, db=database)) == 2
    assert dbc.read(collection, db=database, filt={'user': 'nobody'}) == []
