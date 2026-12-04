"""
Minimal username/password auth backed by the `users` collection.
"""
import re

import pymongo.errors as pme
from werkzeug.security import check_password_hash, generate_password_hash

import data.db_connect as dbc

USERS = 'users'
USERNAME = 'username'
PASSWORD_HASH = 'password_hash'

# Usernames go in URLs such as /users/<username>/follow, so keep them to
# characters that need no escaping. The string converter can't match a /.
USERNAME_RULES = '3-30 letters, digits, underscores or hyphens'
_USERNAME_RE = re.compile(r'[A-Za-z0-9_-]{3,30}')


def valid_username(username) -> bool:
    return isinstance(username, str) and bool(
        _USERNAME_RE.fullmatch(username))


def register(username: str, password: str) -> bool:
    """
    Returns False if the username is already taken.
    """
    try:
        dbc.create(USERS, {USERNAME: username,
                           PASSWORD_HASH: generate_password_hash(password)})
    except pme.DuplicateKeyError:
        return False
    return True


def login(username: str, password: str) -> bool:
    """
    Same result for unknown user and wrong password, on purpose.
    """
    user = dbc.read_one(USERS, {USERNAME: username})
    return bool(user) and check_password_hash(user[PASSWORD_HASH], password)
