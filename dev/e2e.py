"""After npm run build in mobile, run python -m dev.e2e from the root."""
import json
from pathlib import Path
from threading import Thread
from unittest.mock import patch

from playwright.sync_api import expect, sync_playwright

from dev.seed import check_local, sandbox
from mobile.e2e_scooch import serve_app


def journey(page, base, password):
    def tap(label):
        page.get_by_text(label, exact=True).first.click()

    page.goto(base + '/login')
    tap('Sign in with username')
    page.get_by_label('Username').fill('dani')
    page.get_by_label('Password').fill(password)
    tap('Log in')
    page.wait_for_url(base + '/feed')
    page.get_by_role('link', name='Lists', exact=True).click()
    tap('Semma')
    tap('Venue details')
    expect(page.get_by_text('Gunpowder Dosa')).to_be_visible()
    expect(page.get_by_text('$21.00')).to_be_visible()
    page.goto(base + '/following')
    post = page.get_by_role('article').first
    match = post.get_by_role('button', name='Taste match')
    match.click()
    expect(post.get_by_text('Similar tastes')).to_be_visible()
    expect(post.get_by_text('Predicted score')).to_be_visible()
    match.click()
    expect(post.get_by_text('Similar tastes')).to_be_hidden()
    page.goto(base + '/groups')
    page.get_by_role('link', name='With maya', exact=False).click()
    expect(page.get_by_text('1 of 5 voted')).to_be_visible()
    expect(page.get_by_label('Invite link')).to_have_count(1)
    page.goto(base + '/search')
    page.get_by_label('Find the place').fill('Tacombi')
    tap('Tacombi')
    expect(page.get_by_text('Al Pastor Tacos')).to_be_visible()
    tap('Save to Want to try')
    page.get_by_label('Private notes').wait_for()
    page.reload()
    expect(page.get_by_label('Private notes')).to_be_visible()


if __name__ == '__main__':
    for key in ('CLOUD_MONGO', 'APP_VERSION', 'MONGO_URI', 'MONGO_LOCAL_URI',
                'DOCKER_HOST', 'DOCKER_CONTEXT', 'APP_ENV'):
        with patch.dict('os.environ', {key: 'production'}):
            try:
                check_local()
            except SystemExit:
                continue
            raise AssertionError(key)
    photos = json.loads(Path(__file__).with_name('photos.json').read_text())
    bundle = Path('mobile/dist/assets')
    scripts = ''.join(p.read_text() for p in bundle.glob('*.js'))
    assert scripts and '/dev/photos' not in scripts
    for menu in photos.values():
        for url, source in menu.values():
            assert url.startswith('https://') and source.startswith('https://')
            assert url not in scripts
    with sandbox() as (app, password), serve_app(app) as server, \
            sync_playwright() as pw:
        client = app.test_client()
        assert client.get('/dev/photos').status_code == 401
        token = client.post('/login', json={
            'username': 'dani', 'password': password}).json['access_token']
        client.environ_base['HTTP_AUTHORIZATION'] = 'Bearer ' + token
        data = client.get('/dev/photos').json
        for key, venue in data['venues'].items():
            assert venue['images'] == photos[key.removeprefix('dohmh-')]
        for event in client.get('/feed').json['feed']:
            assert data['saved'][event['restaurant_id']] in data['venues']
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(channel='chrome')
        page = browser.new_page(viewport={'width': 390, 'height': 844},
                                is_mobile=True, has_touch=True)
        page.set_default_timeout(6000)
        journey(page, f'http://127.0.0.1:{server.server_port}/scooch/live',
                password)
        browser.close()
        server.shutdown()
