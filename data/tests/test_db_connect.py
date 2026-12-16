from unittest.mock import MagicMock, patch

import time

import pymongo as pm
import pytest
from bson import ObjectId

import data.db_connect as dbc

CLOUD_URI = 'mongodb+srv://user:secret@example.mongodb.net/'


@pytest.fixture
def fresh_connection(monkeypatch):
    """
    Start each test disconnected and with no Mongo settings, so
    connect_db() decides from scratch; monkeypatch restores both after.
    """
    monkeypatch.setattr(dbc, "client", None)
    monkeypatch.delenv("CLOUD_MONGO", raising=False)
    monkeypatch.delenv("MONGO_URI", raising=False)
    monkeypatch.delenv("MONGO_LOCAL_URI", raising=False)


@pytest.fixture
def fake_collection(monkeypatch):
    """
    Swap the real client for a MagicMock and hand back the collection
    object that client[db][collection] returns, for the CRUD helpers.
    """
    client = MagicMock()
    monkeypatch.setattr(dbc, "client", client)
    return client.__getitem__.return_value.__getitem__.return_value


@patch("data.db_connect.pm.MongoClient")
def test_connect_db_local(mock_client, fresh_connection):
    client = dbc.connect_db()
    mock_client.assert_called_once_with(dbc.LOCAL_URI_DEFAULT)
    assert client is mock_client.return_value
    assert dbc.client is client


@patch("data.db_connect.pm.MongoClient")
def test_connect_db_local_uri_override(mock_client, fresh_connection,
                                       monkeypatch, capsys):
    uri = "mongodb://user:hunter2@otherhost:27018/"
    monkeypatch.setenv("MONGO_LOCAL_URI", uri)
    dbc.connect_db()
    mock_client.assert_called_once_with(uri)
    output = capsys.readouterr().out
    assert "otherhost:27018" in output
    assert "hunter2" not in output


@patch("data.db_connect.pm.MongoClient")
def test_connect_db_reuses_client(mock_client, fresh_connection):
    first = dbc.connect_db()
    second = dbc.connect_db()
    assert first is second
    mock_client.assert_called_once()


@patch("data.db_connect.pm.MongoClient")
def test_connect_db_cloud_uses_uri(mock_client, fresh_connection,
                                   monkeypatch):
    monkeypatch.setenv("CLOUD_MONGO", dbc.CLOUD)
    monkeypatch.setenv("MONGO_URI", CLOUD_URI)
    dbc.connect_db()
    mock_client.assert_called_once_with(CLOUD_URI)


def test_connect_db_cloud_without_uri_raises(fresh_connection, monkeypatch):
    monkeypatch.setenv("CLOUD_MONGO", dbc.CLOUD)
    with patch("data.db_connect.pm.MongoClient") as mock_client:
        with pytest.raises(ValueError, match="Mongo in the cloud"):
            dbc.connect_db()
    mock_client.assert_not_called()
    assert dbc.client is None


def test_read_drops_ids_by_default(fake_collection):
    fake_collection.find.return_value = [
        {dbc.MONGO_ID: ObjectId(), "name": "Los Tacos No. 1"}]
    assert dbc.read("restaurants") == [{"name": "Los Tacos No. 1"}]
    fake_collection.find.assert_called_once_with({})


def test_read_keeps_ids_as_strings(fake_collection):
    oid = ObjectId()
    fake_collection.find.return_value = [{dbc.MONGO_ID: oid, "name": "x"}]
    docs = dbc.read("restaurants", no_id=False, filt={"name": "x"})
    assert docs == [{dbc.MONGO_ID: str(oid), "name": "x"}]
    fake_collection.find.assert_called_once_with({"name": "x"})


def test_read_passes_projection_and_drops_id(fake_collection):
    fake_collection.find.return_value = [
        {dbc.MONGO_ID: ObjectId(), "name": "x"}]
    docs = dbc.read("places", filt={"name": "x"},
                    projection={"boundary": 0})
    assert docs == [{"name": "x"}]
    fake_collection.find.assert_called_once_with(
        {"name": "x"}, {"boundary": 0})


def test_read_limit_caps_the_cursor(fake_collection):
    cursor = fake_collection.find.return_value
    cursor.limit.return_value = [{dbc.MONGO_ID: ObjectId(), "name": "x"}]
    assert dbc.read("venues", filt={"name": "x"}, limit=5) == [
        {"name": "x"}]
    fake_collection.find.assert_called_once_with({"name": "x"})
    cursor.limit.assert_called_once_with(5)


def test_read_without_limit_reads_everything(fake_collection):
    cursor = fake_collection.find.return_value
    cursor.__iter__.return_value = iter([])
    assert dbc.read("venues") == []
    cursor.limit.assert_not_called()


def test_read_one_returns_none_when_missing(fake_collection):
    fake_collection.find.return_value = []
    assert dbc.read_one("restaurants", {"name": "nowhere"}) is None


def test_read_dict_keys_by_field(fake_collection):
    fake_collection.find.return_value = [
        {dbc.MONGO_ID: ObjectId(), "Abbrev": "NY"},
        {dbc.MONGO_ID: ObjectId(), "Abbrev": "CA"}]
    assert dbc.read_dict("states", "Abbrev") == {
        "NY": {"Abbrev": "NY"}, "CA": {"Abbrev": "CA"}}


def test_upsert_sets_fields_and_inserts_if_missing(fake_collection):
    dbc.upsert("states", {"Abbrev": "NY"}, {"State": "New York"})
    fake_collection.update_one.assert_called_once_with(
        {"Abbrev": "NY"}, {"$set": {"State": "New York"}}, upsert=True)


def test_upsert_many_sends_one_unordered_bulk_write(fake_collection):
    result = dbc.upsert_many("venues", [
        ({"_id": "a"}, {"name": "A"}), ({"_id": "b"}, {"name": "B"})])
    assert result is fake_collection.bulk_write.return_value
    (ops,), kwargs = fake_collection.bulk_write.call_args
    assert kwargs == {"ordered": False}
    assert ops == [
        pm.UpdateOne({"_id": "a"}, {"$set": {"name": "A"}}, upsert=True),
        pm.UpdateOne({"_id": "b"}, {"$set": {"name": "B"}}, upsert=True)]


def test_upsert_many_with_nothing_to_write(fake_collection):
    assert dbc.upsert_many("venues", []) is None
    fake_collection.bulk_write.assert_not_called()


def test_update_raw_passes_operators_through(fake_collection):
    update_doc = {"$push": {"ordered": "x"}, "$inc": {"version": 1}}
    dbc.update_raw("rankings", {"_id": "bob"}, update_doc, upsert=True)
    fake_collection.update_one.assert_called_once_with(
        {"_id": "bob"}, update_doc, upsert=True)


def test_pop_one_returns_deleted_doc_or_none(fake_collection):
    oid = ObjectId()
    fake_collection.find_one_and_delete.return_value = {dbc.MONGO_ID: oid}
    assert dbc.pop_one("tokens", {"h": "x"}) == {dbc.MONGO_ID: str(oid)}
    fake_collection.find_one_and_delete.assert_called_once_with({"h": "x"})
    fake_collection.find_one_and_delete.return_value = None
    assert dbc.pop_one("tokens", {"h": "y"}) is None


def test_delete_returns_count(fake_collection):
    fake_collection.delete_one.return_value.deleted_count = 1
    assert dbc.delete("restaurants", {"name": "x"}) == 1
    fake_collection.delete_one.assert_called_once_with({"name": "x"})


DECORATED_HELPERS = [
    'create', 'read', 'read_one', 'update', 'update_raw', 'upsert',
    'delete', 'delete_many', 'pop_one', 'create_index', 'drop_index',
    'read_dict', 'fetch_all_as_dict', 'upsert_many',
]


def test_needs_connection_connects_before_call():
    order = []

    @dbc.needs_connection
    def op():
        order.append('op')

    with patch('data.db_connect.connect_db',
               side_effect=lambda: order.append('connect')) as connect:
        op()
    connect.assert_called_once_with()
    assert order == ['connect', 'op']


@patch('data.db_connect.connect_db')
def test_needs_connection_passes_args_and_return(connect):
    inner = MagicMock(return_value='result')
    wrapped = dbc.needs_connection(inner)
    assert wrapped(1, 'two', key='value', db='other') == 'result'
    inner.assert_called_once_with(1, 'two', key='value', db='other')


def test_needs_connection_preserves_metadata():
    def sample():
        """Sample docstring."""

    wrapped = dbc.needs_connection(sample)
    assert wrapped.__name__ == 'sample'
    assert wrapped.__doc__ == 'Sample docstring.'
    assert wrapped.__wrapped__ is sample


@patch('data.db_connect.pm.MongoClient')
def test_helpers_reuse_one_connection(mock_client, fresh_connection):
    dbc.read('restaurants')
    dbc.read('restaurants')
    mock_client.assert_called_once_with(dbc.LOCAL_URI_DEFAULT)


@pytest.mark.parametrize('name', DECORATED_HELPERS)
def test_db_helpers_are_decorated(name):
    assert hasattr(getattr(dbc, name), '__wrapped__'), (
        f'{name} must use @needs_connection')


def test_initialize_indexes(monkeypatch):
    from unittest.mock import Mock, call
    import data.db_connect as dbc

    create_index = Mock()
    drop_index = Mock()
    monkeypatch.setattr(dbc, 'create_index', create_index)
    monkeypatch.setattr(dbc, 'drop_index', drop_index)

    dbc.initialize_indexes()

    # Notes are kept after expires_at now: their old TTL index goes.
    drop_index.assert_called_once_with('notes', 'expires_at_1')

    assert create_index.call_args_list == [
        call('users', [('username', 1)], unique=True),
        call('refresh_tokens', [('token_hash', 1)], unique=True),
        call('refresh_tokens', [('expires_at', 1)], expireAfterSeconds=0),
        call('groups', [('expires_at', 1)], expireAfterSeconds=0),
        call('rank_sessions', [('expires_at', 1)], expireAfterSeconds=0),
        call('restaurants', [('neighborhood.code', 1), ('rating', 1)]),
        call('follows', [('follower', 1), ('followee', 1)], unique=True),
        call('follows', [('followee', 1)]),
        call('meals', [('group_id', 1)], unique=True),
        call('meals', [('members', 1), ('decided_at', -1)]),
        call('comparisons', [('user', 1)]),
        call('comparisons', [('created_at', -1)]),
        call('venues', [('location', '2dsphere')]),
        call('venues', [('source.camis', 1)], unique=True),
        call('venues', [('neighborhood.code', 1)]),
        call('venues', [('name_key', 1)]),
        call('notes', [('location', '2dsphere')]),
        call('notes', [('author', 1), ('created_at', -1)]),
        call('note_finds', [('reader', 1), ('note_id', 1)], unique=True),
        call('rate_limits', [('expires_at', 1)], expireAfterSeconds=0),
        call('user_badges', [('user', 1), ('badge_id', 1)], unique=True),
    ]


@patch("data.db_connect.pm.MongoClient")
def test_ping_true_when_database_answers(mock_client, fresh_connection):
    assert dbc.ping() is True
    mock_client.return_value.admin.command.assert_called_once_with("ping")


@patch("data.db_connect.pm.MongoClient")
def test_ping_false_when_database_unreachable(mock_client, fresh_connection):
    mock_client.return_value.admin.command.side_effect = \
        pm.errors.ServerSelectionTimeoutError("down")
    assert dbc.ping() is False


def test_ping_false_when_cloud_uri_missing(fresh_connection, monkeypatch):
    monkeypatch.setenv("CLOUD_MONGO", dbc.CLOUD)
    assert dbc.ping() is False


def test_ping_gives_up_quickly_on_a_closed_port(fresh_connection,
                                                monkeypatch):
    # Port 9 (discard) refuses connections; without a bounded server
    # selection this would block for the 30 second pymongo default.
    monkeypatch.setenv("MONGO_LOCAL_URI", "mongodb://127.0.0.1:9/")
    started = time.monotonic()
    assert dbc.ping(timeout=0.5) is False
    assert time.monotonic() - started < 5


def test_ensure_collection_fails_closed(fake_collection):
    fake_collection.options.return_value = {}
    with pytest.raises(ValueError):
        dbc.ensure_collection('test', {})
    error = pm.errors.OperationFailure('permission denied', code=13)
    dbc.client[dbc.SE_DB].create_collection.side_effect = error
    with pytest.raises(pm.errors.OperationFailure):
        dbc.ensure_collection('test', {})
