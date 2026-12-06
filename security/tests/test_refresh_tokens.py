import re

import pytest

from security.refresh_tokens import (
    generate_refresh_token,
    hash_refresh_token,
)

from datetime import datetime, timedelta, timezone
from unittest.mock import patch


import security.refresh_tokens as refresh


def test_generated_tokens_are_distinct_and_url_safe():
    first = generate_refresh_token()
    second = generate_refresh_token()
    assert first != second
    assert re.fullmatch(r'[A-Za-z0-9_-]{43}', first)
    assert re.fullmatch(r'[A-Za-z0-9_-]{43}', second)


def test_hash_is_repeatable_and_not_the_original_token():
    token = generate_refresh_token()
    hashed = hash_refresh_token(token)
    assert hashed == hash_refresh_token(token)
    assert hashed != token
    assert re.fullmatch(r'[0-9a-f]{64}', hashed)


def test_different_tokens_have_different_hashes():
    assert hash_refresh_token('first') != hash_refresh_token('second')


@pytest.mark.parametrize('token', ['', None, 42, True, [], {}])
def test_hash_rejects_invalid_input(token):
    with pytest.raises(ValueError):
        hash_refresh_token(token)


@patch('security.refresh_tokens.dbc.create_index')
@patch('security.refresh_tokens.dbc.pop_one', return_value=None)
@patch('security.refresh_tokens.dbc.delete')
@patch('security.refresh_tokens.dbc.create')
def test_token_calls_do_not_create_indexes(create, delete, pop_one,
                                           create_index):
    token = refresh.issue_refresh_token('bob')
    refresh.redeem_refresh_token(token)
    refresh.revoke_refresh_token(token)
    create_index.assert_not_called()


@patch('security.refresh_tokens.dbc.create')
def test_issue_refresh_token(create):
    before = datetime.now(timezone.utc)
    token = refresh.issue_refresh_token('bob')
    after = datetime.now(timezone.utc)

    collection, stored = create.call_args.args
    assert collection == refresh.COLLECTION
    assert stored['username'] == 'bob'
    assert stored['token_hash'] == refresh.hash_refresh_token(token)
    assert stored['token_hash'] != token
    lifetime = timedelta(days=refresh.REFRESH_TOKEN_DAYS)
    assert before + lifetime <= stored['expires_at'] <= after + lifetime


@pytest.mark.parametrize('username', ['', None, 42, True])
@patch('security.refresh_tokens.dbc')
def test_issue_rejects_invalid_username(dbc, username):
    with pytest.raises(ValueError, match='username'):
        refresh.issue_refresh_token(username)
    assert not dbc.mock_calls


@pytest.mark.parametrize('token', ['', None, 42, {'$ne': None}])
@patch('security.refresh_tokens.dbc')
def test_redeem_and_revoke_reject_invalid_input(dbc, token):
    with pytest.raises(ValueError):
        refresh.redeem_refresh_token(token)
    with pytest.raises(ValueError):
        refresh.revoke_refresh_token(token)
    assert not dbc.mock_calls


@pytest.mark.parametrize('username', ['', None, 42, {'$ne': None}])
@patch('security.refresh_tokens.dbc')
def test_revoke_all_rejects_invalid_username(dbc, username):
    with pytest.raises(ValueError, match='username'):
        refresh.revoke_all_refresh_tokens(username)
    assert not dbc.mock_calls
