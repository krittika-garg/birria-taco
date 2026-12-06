from http import HTTPStatus
from unittest.mock import patch

import pytest

import server.health as health
from server.endpoints import app

TEST_CLIENT = app.test_client()


@pytest.fixture(autouse=True)
def no_version(monkeypatch):
    monkeypatch.delenv(health.VERSION_ENV, raising=False)
    monkeypatch.setattr(health, 'FILE_VERSION', None)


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


def test_app_version_from_file_when_env_unset(monkeypatch):
    monkeypatch.setattr(health, 'FILE_VERSION', 'fromfile')
    assert health.app_version() == 'fromfile'
    monkeypatch.setenv(health.VERSION_ENV, 'fromenv')
    assert health.app_version() == 'fromenv'


def test_read_version_file(tmp_path):
    path = tmp_path / 'APP_VERSION'
    path.write_text('abc1234\nignored\n')
    assert health.read_version_file(str(path)) == 'abc1234'
    path.write_text('\n')
    assert health.read_version_file(str(path)) is None
    assert health.read_version_file(str(tmp_path / 'missing')) is None


def test_version_file_is_in_project_root():
    import os

    root = os.path.dirname(os.path.dirname(health.__file__))
    assert health.VERSION_FILE == os.path.join(root, 'APP_VERSION')
