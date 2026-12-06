from http import HTTPStatus
from unittest.mock import patch

import pytest

import server.health as health
from server.endpoints import app

TEST_CLIENT = app.test_client()


@pytest.fixture(autouse=True)
def no_version(monkeypatch):
    monkeypatch.delenv(health.VERSION_ENV, raising=False)


@patch('data.db_connect.ping', return_value=True, autospec=True)
def test_health_ok(mock_ping):
    resp = TEST_CLIENT.get(health.HEALTH_EP)
    assert resp.status_code == HTTPStatus.OK
    assert resp.get_json() == {'status': 'ok', 'version': 'dev', 'db': 'ok'}
    mock_ping.assert_called_once_with()


@patch('data.db_connect.ping', return_value=False, autospec=True)
def test_health_db_down_is_503_but_still_answers(mock_ping):
    resp = TEST_CLIENT.get(health.HEALTH_EP)
    assert resp.status_code == HTTPStatus.SERVICE_UNAVAILABLE
    assert resp.get_json() == {
        'status': 'ok', 'version': 'dev', 'db': 'unreachable'}


@patch('data.db_connect.ping', return_value=True, autospec=True)
def test_health_reports_app_version(mock_ping, monkeypatch):
    monkeypatch.setenv(health.VERSION_ENV, 'abc1234')
    assert TEST_CLIENT.get(health.HEALTH_EP).get_json()['version'] == \
        'abc1234'


@patch('data.db_connect.ping', return_value=True, autospec=True)
def test_health_needs_no_login(mock_ping):
    # No Authorization header, and no JWT secret needed.
    with patch.dict(app.config, {'JWT_SECRET_KEY': None}):
        assert TEST_CLIENT.get(health.HEALTH_EP).status_code == 200


def test_app_version_default(monkeypatch):
    assert health.app_version() == 'dev'
    monkeypatch.setenv(health.VERSION_ENV, '')
    assert health.app_version() == 'dev'
