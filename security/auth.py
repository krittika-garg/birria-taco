"""
Minimal username/password auth backed by the `users` collection.
"""
import pymongo.errors as pme
from werkzeug.security import check_password_hash, generate_password_hash

import data.db_connect as dbc

USERS = 'users'
USERNAME = 'username'
PASSWORD_HASH = 'password_hash'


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


def change_password(username: str, current: str, new: str) -> bool:
    """
    Returns False, changing nothing, if current is not the password.
    """
    if not login(username, current):
        return False
    dbc.update(USERS, {USERNAME: username},
               {PASSWORD_HASH: generate_password_hash(new)})
    return True
