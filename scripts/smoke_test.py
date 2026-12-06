"""
Smoke-test a running server over HTTP.

Waits (with backoff) for /health to return 200, and optionally to report
an expected version, then GETs a handful of read-only routes and fails on
any non-2xx. CI runs it against gunicorn; the deploy workflow runs it
against the live site.

Usage:
  python scripts/smoke_test.py BASE_URL [--expect-version SHA]
                                        [--timeout SECONDS]
  python scripts/smoke_test.py BASE_URL --current-version
"""
import argparse
import json
import sys
import time
import urllib.error
import urllib.request
from urllib.parse import urlparse

HEALTH_PATH = '/health'
# Read-only routes that need no login and no particular data.
READ_ONLY_PATHS = ('/states', '/neighborhoods', '/endpoints',
                   '/swagger.json')
REQUEST_TIMEOUT = 10
MAX_DELAY = 15
USER_AGENT = 'birria-taco-smoke-test'


class SmokeError(Exception):
    """The server never became healthy."""


def fetch(url, timeout=REQUEST_TIMEOUT):
    """
    GET url; return (status, body text). status is None when no HTTP
    response came back at all (connection refused, DNS, timeout).
    """
    if urlparse(url).scheme not in ('http', 'https'):
        raise ValueError(f'only http(s) URLs are allowed: {url}')
    request = urllib.request.Request(url, headers={'User-Agent': USER_AGENT})
    try:
        # The scheme is checked above, so B310's file:// risk can't apply.
        with urllib.request.urlopen(  # nosec B310
                request, timeout=timeout) as response:
            body = response.read().decode('utf-8', 'replace')
            return response.status, body
    except urllib.error.HTTPError as err:
        return err.code, err.read().decode('utf-8', 'replace')
    except (urllib.error.URLError, OSError) as err:
        return None, str(err)


def health(base_url):
    """Return (status, parsed /health body or None)."""
    status, body = fetch(base_url.rstrip('/') + HEALTH_PATH)
    try:
        payload = json.loads(body)
    except ValueError:
        payload = None
    return status, payload if isinstance(payload, dict) else None


def current_version(base_url):
    """The version /health reports right now, or None."""
    _, payload = health(base_url)
    return payload.get('version') if payload else None


def wait_for_health(base_url, expect_version=None, timeout=120,
                    sleep=time.sleep, clock=time.monotonic):
    """
    Poll /health until it returns 200 (and expect_version, if given),
    doubling the wait between tries up to MAX_DELAY seconds. Returns the
    health payload; raises SmokeError after timeout seconds.
    """
    deadline = clock() + timeout
    delay, attempt = 1, 0
    while True:
        attempt += 1
        status, payload = health(base_url)
        version = payload.get('version') if payload else None
        if status == 200 and expect_version in (None, version):
            print(f'healthy after {attempt} tries: {payload}')
            return payload
        print(f'try {attempt}: /health -> {status}, {payload}')
        remaining = deadline - clock()
        if remaining <= 0:
            wanted = f' reporting version {expect_version}' \
                if expect_version else ''
            raise SmokeError(
                f'{base_url}{HEALTH_PATH} was not healthy{wanted} within '
                f'{timeout}s (last: {status}, {payload})')
        sleep(min(delay, remaining))
        delay = min(delay * 2, MAX_DELAY)


def check_routes(base_url, paths=READ_ONLY_PATHS):
    """GET each path; return a list of failure messages."""
    failures = []
    for path in paths:
        status, body = fetch(base_url.rstrip('/') + path)
        ok = status is not None and 200 <= status < 300
        print(f"{'ok  ' if ok else 'FAIL'} GET {path} -> {status}")
        if not ok:
            failures.append(f'GET {path} -> {status}: {body[:200]}')
    return failures


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[1])
    parser.add_argument('base_url')
    parser.add_argument('--expect-version',
                        help='wait until /health reports this version')
    parser.add_argument('--timeout', type=float, default=120,
                        help='seconds to wait for /health (default 120)')
    parser.add_argument('--current-version', action='store_true',
                        help='print the running version and exit')
    args = parser.parse_args(argv)

    if args.current_version:
        print(current_version(args.base_url) or '')
        return 0
    try:
        wait_for_health(args.base_url, args.expect_version, args.timeout)
    except SmokeError as err:
        print(f'FAIL {err}')
        return 1
    failures = check_routes(args.base_url)
    if failures:
        print('Smoke test failed:\n  ' + '\n  '.join(failures))
        return 1
    print('Smoke test passed.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
