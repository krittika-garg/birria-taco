from unittest.mock import patch

import pymongo.errors as pme
from werkzeug.security import check_password_hash, generate_password_hash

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


@patch('security.auth.dbc.update')
@patch('security.auth.dbc.read_one')
def test_change_password(read_one, update):
    read_one.return_value = {auth.PASSWORD_HASH: generate_password_hash('pw')}
    assert auth.change_password('bob', 'pw', 'new-pw')
    collection, filt, changes = update.call_args.args
    assert collection == auth.USERS
    assert filt == {auth.USERNAME: 'bob'}
    assert check_password_hash(changes[auth.PASSWORD_HASH], 'new-pw')


@patch('security.auth.dbc.update')
@patch('security.auth.dbc.read_one')
def test_change_password_wrong_current(read_one, update):
    read_one.return_value = {auth.PASSWORD_HASH: generate_password_hash('pw')}
    assert not auth.change_password('bob', 'wrong', 'new-pw')
    update.assert_not_called()
