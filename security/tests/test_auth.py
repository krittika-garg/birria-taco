from unittest.mock import patch

import pymongo.errors as pme
import pytest
from werkzeug.security import generate_password_hash

import security.auth as auth


@patch('security.auth.dbc.create')
def test_register(create):
    assert auth.register('bob', 'pw')
    collection, doc = create.call_args.args
    assert collection == auth.USERS
    assert doc[auth.USERNAME] == 'bob'
    assert doc[auth.PASSWORD_HASH] != 'pw'


@patch('security.auth.dbc.create', side_effect=pme.DuplicateKeyError(''))
def test_register_duplicate(create):
    assert not auth.register('bob', 'pw')


@patch('security.auth.dbc.read_one')
def test_login(read_one):
    read_one.return_value = {auth.PASSWORD_HASH: generate_password_hash('pw')}
    assert auth.login('bob', 'pw')
    read_one.assert_called_with(auth.USERS, {auth.USERNAME: 'bob'})
    assert not auth.login('bob', 'wrong')
    read_one.return_value = None
    assert not auth.login('nobody', 'pw')


@pytest.mark.parametrize('username', [
    'bob', 'Bob_Smith-2', 'a' * 30, '___',
])
def test_valid_username(username):
    assert auth.valid_username(username)


@pytest.mark.parametrize('username', [
    'ab', 'a' * 31, 'a/b', 'bob smith', 'bob.smith', 'bob?', 'bob#1',
    'bob%2F', 'jos\u00e9', 'bob\n', '', None, 42, {'$ne': None},
])
def test_invalid_username(username):
    assert not auth.valid_username(username)
