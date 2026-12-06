import json
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import pytest

import scripts.smoke_test as st


class _Handler(BaseHTTPRequestHandler):
    """Answers from the server's `routes`: {path: (status, body)}."""

    def do_GET(self):  # noqa: N802 (http.server's naming)
        status, body = self.server.routes.get(self.path, (404, 'missing'))
        if not isinstance(body, str):
            body = json.dumps(body)
        data = body.encode()
        self.send_response(status)
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, *args):
        pass


@pytest.fixture
def server():
    httpd = ThreadingHTTPServer(('127.0.0.1', 0), _Handler)
    httpd.routes = {
        '/health': (200, {'status': 'ok', 'version': 'abc', 'db': 'ok'}),
        **{path: (200, {}) for path in st.READ_ONLY_PATHS},
    }
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()
    httpd.url = f'http://127.0.0.1:{httpd.server_address[1]}'
    yield httpd
    httpd.shutdown()
    httpd.server_close()


class FakeClock:
    def __init__(self):
        self.now = 0.0
        self.sleeps = []

    def clock(self):
        return self.now

    def sleep(self, seconds):
        self.sleeps.append(seconds)
        self.now += seconds


def test_fetch_ok_and_http_error(server):
    assert st.fetch(server.url + '/states') == (200, '{}')
    assert st.fetch(server.url + '/nope') == (404, 'missing')


def test_fetch_connection_refused():
    status, body = st.fetch('http://127.0.0.1:9/health', timeout=2)
    assert status is None and body


def test_fetch_rejects_other_schemes():
    with pytest.raises(ValueError):
        st.fetch('file:///etc/passwd')


def test_health_and_current_version(server):
    assert st.health(server.url)[0] == 200
    assert st.current_version(server.url) == 'abc'
    server.routes['/health'] = (500, 'not json')
    assert st.health(server.url) == (500, None)
    assert st.current_version(server.url) is None


def test_wait_for_health_returns_payload(server):
    payload = st.wait_for_health(server.url, expect_version='abc')
    assert payload['db'] == 'ok'


def test_wait_for_health_backs_off_then_gives_up(server):
    server.routes['/health'] = (503, {'version': 'abc', 'db': 'unreachable'})
    fake = FakeClock()
    with pytest.raises(st.SmokeError, match='within 40s'):
        st.wait_for_health(server.url, timeout=40, sleep=fake.sleep,
                           clock=fake.clock)
    assert fake.sleeps == [1, 2, 4, 8, 15, 10]


def test_wait_for_health_waits_for_expected_version(server):
    fake = FakeClock()
    with pytest.raises(st.SmokeError, match='reporting version new'):
        st.wait_for_health(server.url, expect_version='new', timeout=3,
                           sleep=fake.sleep, clock=fake.clock)


def test_check_routes_reports_failures(server):
    assert st.check_routes(server.url) == []
    server.routes['/states'] = (500, 'boom')
    assert st.check_routes(server.url) == ['GET /states -> 500: boom']


def test_main_passes(server, capsys):
    assert st.main([server.url, '--expect-version', 'abc']) == 0
    assert 'Smoke test passed.' in capsys.readouterr().out


def test_main_fails_on_bad_route(server, capsys):
    server.routes['/endpoints'] = (404, 'gone')
    assert st.main([server.url]) == 1
    assert 'GET /endpoints -> 404' in capsys.readouterr().out


def test_main_fails_when_never_healthy(capsys):
    assert st.main(['http://127.0.0.1:9', '--timeout', '0']) == 1
    assert 'was not healthy' in capsys.readouterr().out


def test_main_current_version(server, capsys):
    assert st.main([server.url, '--current-version']) == 0
    assert capsys.readouterr().out.strip() == 'abc'
    server.routes['/health'] = (500, 'down')
    st.main([server.url, '--current-version'])
    assert capsys.readouterr().out == '\n'
