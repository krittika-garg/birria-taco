"""After npm run build in mobile, run python -m dev.e2e from the root."""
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
    tap('Semma')
    tap('Venue details')
    expect(page.get_by_text('Gunpowder Dosa')).to_be_visible()
    expect(page.get_by_text('$21.00')).to_be_visible()
    page.goto(base + '/following')
    tap('See place & taste match')
    expect(page.get_by_text('Taste similarity')).to_be_visible()
    expect(page.get_by_text('Predicted from friends')).to_be_visible()
    page.goto(base + '/groups')
    tap('Your group')
    expect(page.get_by_text('5 members · 1 voted')).to_be_visible()
    page.goto(base + '/search')
    page.get_by_label('Find the place').fill('Tacombi')
    page.locator('.matches').get_by_text('Tacombi').click()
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
    with sandbox() as (app, password), serve_app(app) as server, \
            sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(channel='chrome')
        page = browser.new_page(viewport={'width': 390, 'height': 844},
                                is_mobile=True, has_touch=True)
        page.set_default_timeout(6000)
        journey(page, f'http://127.0.0.1:{server.server_port}/scooch/live',
                password)
        browser.close()
        server.shutdown()
