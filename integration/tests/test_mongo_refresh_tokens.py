"""
Refresh-token storage against a real MongoDB: single use, expiry,
revocation and concurrent redemption.

Moved from security/tests so the unit suites never need a database.
"""
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
from uuid import uuid4

import pytest

import security.refresh_tokens as refresh


@pytest.fixture
def live_tokens(mongo, monkeypatch):
    """Point the module at a throwaway database on a real Mongo."""
    database = f'test_{uuid4().hex}'
    monkeypatch.setattr(refresh.dbc, 'client', mongo)
    monkeypatch.setattr(refresh, 'DB', database)
    try:
        yield mongo[database][refresh.COLLECTION]
    finally:
        mongo.drop_database(database)


def test_redeem_works_only_once(live_tokens):
    token = refresh.issue_refresh_token('bob')
    assert refresh.redeem_refresh_token(token) == 'bob'
    assert refresh.redeem_refresh_token(token) is None


def test_redeem_unknown_token(live_tokens):
    assert refresh.redeem_refresh_token('never-issued') is None


def test_redeem_rejects_expired_token(live_tokens):
    token = refresh.issue_refresh_token('bob')
    live_tokens.update_one(
        {'token_hash': refresh.hash_refresh_token(token)},
        {'$set': {'expires_at': datetime.now(timezone.utc)
                  - timedelta(seconds=1)}},
    )
    assert refresh.redeem_refresh_token(token) is None


def test_concurrent_redeems_have_one_winner(live_tokens):
    token = refresh.issue_refresh_token('bob')
    with ThreadPoolExecutor(max_workers=8) as pool:
        results = list(pool.map(refresh.redeem_refresh_token, [token] * 8))
    assert results.count('bob') == 1
    assert results.count(None) == 7


def test_revoke_stops_redemption(live_tokens):
    token = refresh.issue_refresh_token('bob')
    refresh.revoke_refresh_token(token)
    assert refresh.redeem_refresh_token(token) is None
    refresh.revoke_refresh_token(token)


def test_revoke_all_only_touches_that_user(live_tokens):
    bob_phone = refresh.issue_refresh_token('bob')
    bob_laptop = refresh.issue_refresh_token('bob')
    alice = refresh.issue_refresh_token('alice')

    assert refresh.revoke_all_refresh_tokens('bob') == 2
    assert refresh.redeem_refresh_token(bob_phone) is None
    assert refresh.redeem_refresh_token(bob_laptop) is None
    assert refresh.redeem_refresh_token(alice) == 'alice'
    assert refresh.revoke_all_refresh_tokens('bob') == 0
