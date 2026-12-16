"""
All interaction with MongoDB should be through this file!
We may be required to use a new database at any point.
"""
import os
from functools import wraps

import pymongo as pm

LOCAL = "0"
CLOUD = "1"
LOCAL_URI_DEFAULT = 'mongodb://localhost:27017/'

SE_DB = 'seDB'

client = None

MONGO_ID = '_id'


def connect_db():
    """
    This provides a uniform way to connect to the DB across all uses.
    Returns a mongo client object... maybe we shouldn't?
    Also set global client variable.
    We should probably either return a client OR set a
    client global.
    """
    global client
    if client is None:  # not connected yet!
        print('Setting client because it is None.')
        if os.environ.get('CLOUD_MONGO', LOCAL) == CLOUD:
            uri = os.environ.get('MONGO_URI')
            if not uri:
                raise ValueError('You must set your password '
                                 + 'to use Mongo in the cloud.')
            print('Connecting to Mongo in the cloud.')
            client = pm.MongoClient(uri)
        else:
            uri = os.environ.get('MONGO_LOCAL_URI', LOCAL_URI_DEFAULT)
            # Anything before the last @ is credentials: don't log those.
            print(f"Connecting to Mongo locally at {uri.rsplit('@', 1)[-1]}")
            client = pm.MongoClient(uri)
    return client


PING_TIMEOUT_SECONDS = 2


def ping(timeout=PING_TIMEOUT_SECONDS):
    """
    Return True if the database answers a ping within timeout seconds,
    else False. Never raises, so health checks can report a down
    database instead of failing themselves.
    """
    try:
        connect_db()
        # pymongo.timeout also bounds server selection, which otherwise
        # waits 30 seconds for an unreachable database.
        with pm.timeout(timeout):
            client.admin.command('ping')
        return True
    except (pm.errors.PyMongoError, ValueError):
        return False


def needs_connection(fn):
    """Ensure a database client exists before a DB operation."""
    @wraps(fn)
    def wrapper(*args, **kwargs):
        connect_db()
        return fn(*args, **kwargs)
    return wrapper


def convert_mongo_id(doc: dict):
    if MONGO_ID in doc:
        # Convert mongo ID to a string so it works as JSON
        doc[MONGO_ID] = str(doc[MONGO_ID])


@needs_connection
def create(collection, doc, db=SE_DB):
    """
    Insert a single doc into collection.
    """
    print(f'{db=}')
    return client[db][collection].insert_one(doc)


@needs_connection
def read_one(collection, filt, db=SE_DB):
    """
    Find with a filter and return on the first doc found.
    Return None if not found.
    """
    for doc in client[db][collection].find(filt):
        convert_mongo_id(doc)
        return doc


@needs_connection
def delete(collection: str, filt: dict, db=SE_DB):
    """
    Find with a filter and return on the first doc found.
    """
    del_result = client[db][collection].delete_one(filt)
    return del_result.deleted_count


@needs_connection
def delete_many(collection: str, filt: dict, db=SE_DB):
    """
    Delete every doc matching filt; return how many were deleted.
    """
    return client[db][collection].delete_many(filt).deleted_count


@needs_connection
def pop_one(collection, filt, db=SE_DB):
    """
    Atomically find and delete the first doc matching filt.
    Return the deleted doc, or None if nothing matched.
    """
    doc = client[db][collection].find_one_and_delete(filt)
    if doc:
        convert_mongo_id(doc)
    return doc


@needs_connection
def update(collection, filters, update_dict, db=SE_DB):
    return client[db][collection].update_one(filters, {'$set': update_dict})


@needs_connection
def update_raw(collection, filters, update_doc, db=SE_DB, upsert=False):
    """
    Update one doc with a full update document, for operators beyond
    $set (e.g. {'$push': ..., '$inc': ...}).
    """
    return client[db][collection].update_one(
        filters, update_doc, upsert=upsert)


@needs_connection
def upsert(collection, filters, update_dict, db=SE_DB):
    """
    Update a matching document, or insert it if none exists.
    """
    return client[db][collection].update_one(
        filters,
        {'$set': update_dict},
        upsert=True,
    )


@needs_connection
def upsert_many(collection, pairs, db=SE_DB):
    """
    Upsert many documents in one bulk write, for loaders. pairs is a
    list of (filters, update_dict), each treated as in upsert(). Returns
    the BulkWriteResult, or None when pairs is empty.
    """
    ops = [pm.UpdateOne(filters, {'$set': update_dict}, upsert=True)
           for filters, update_dict in pairs]
    if not ops:
        return None
    return client[db][collection].bulk_write(ops, ordered=False)


@needs_connection
def create_index(collection, keys, db=SE_DB, **kwargs):
    """
    Create an index if it doesn't already exist.
    keys is a list of (field, direction) pairs, as pymongo expects.
    """
    return client[db][collection].create_index(keys, **kwargs)


@needs_connection
def drop_index(collection, name, db=SE_DB):
    """Drop an index by name if it exists."""
    if name in client[db][collection].index_information():
        client[db][collection].drop_index(name)


@needs_connection
def read(collection, db=SE_DB, no_id=True, filt=None,
         projection=None, limit=0) -> list:
    """
    Returns a list from the db, optionally restricted by a filter.
    A projection (e.g. {'boundary': 0}) limits which fields come back.
    A positive limit returns at most that many docs (0 means all).
    """
    coll = client[db][collection]
    cursor = (coll.find(filt or {}, projection) if projection
              else coll.find(filt or {}))
    if limit:
        cursor = cursor.limit(limit)
    ret = []
    for doc in cursor:
        if no_id:
            del doc[MONGO_ID]
        else:
            convert_mongo_id(doc)
        ret.append(doc)
    return ret


@needs_connection
def read_dict(collection, key, db=SE_DB, no_id=True) -> dict:
    recs = read(collection, db=db, no_id=no_id)
    recs_as_dict = {}
    for rec in recs:
        recs_as_dict[rec[key]] = rec
    return recs_as_dict


@needs_connection
def fetch_all_as_dict(key, collection, db=SE_DB):
    ret = {}
    for doc in client[db][collection].find():
        del doc[MONGO_ID]
        ret[doc[key]] = doc
    return ret


def initialize_indexes():
    """Create application indexes during startup."""
    create_index('users', [('username', 1)], unique=True)
    create_index('refresh_tokens', [('token_hash', 1)], unique=True)
    create_index(
        'refresh_tokens', [('expires_at', 1)], expireAfterSeconds=0)
    create_index(
        'groups', [('expires_at', 1)], expireAfterSeconds=0)
    create_index(
        'rank_sessions', [('expires_at', 1)], expireAfterSeconds=0)
    create_index(
        'restaurants', [('neighborhood.code', 1), ('rating', 1)])
    create_index(
        'follows', [('follower', 1), ('followee', 1)], unique=True)
    create_index('follows', [('followee', 1)])
    # One meal per group; the unique index enforces a single decision.
    create_index('meals', [('group_id', 1)], unique=True)
    create_index('meals', [('members', 1), ('decided_at', -1)])
    # Comparisons from "which was better?" answers, for Bradley-Terry.
    create_index('comparisons', [('user', 1)])
    create_index('comparisons', [('created_at', -1)])
    # The shared restaurant catalog (places/load_venues.py).
    create_index('venues', [('location', '2dsphere')])
    create_index('venues', [('source.camis', 1)], unique=True)
    create_index('venues', [('neighborhood.code', 1)])
    create_index('venues', [('name_key', 1)])
    # Location notes: geo lookups and an author's notes. Notes are kept
    # after expires_at now, so drop the TTL index that deleted them.
    create_index('notes', [('location', '2dsphere')])
    drop_index('notes', 'expires_at_1')
    create_index('notes', [('author', 1), ('created_at', -1)])
    create_index('note_finds', [('reader', 1), ('note_id', 1)], unique=True)
    create_index('rate_limits', [('expires_at', 1)], expireAfterSeconds=0)
    # One row per earned badge, so its earned_at stays stable.
    create_index(
        'user_badges', [('user', 1), ('badge_id', 1)], unique=True)


@needs_connection
def ensure_collection(name, schema, db=SE_DB):
    """Install a new validated collection without replacing existing data."""
    database = client[db]
    try:
        database.create_collection(name, check_exists=False,
                                   validator={'$jsonSchema': schema})
    except pm.errors.OperationFailure as error:
        if error.code != 48:  # NamespaceExists
            raise
    if database[name].options().get('validator') != {'$jsonSchema': schema}:
        raise ValueError(f'Unexpected validator for {name}')
