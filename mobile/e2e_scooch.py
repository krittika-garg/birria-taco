"""Run the production UI against Flask and a throwaway MongoDB. See README."""
import os
import secrets
import subprocess
from io import BytesIO
from pathlib import Path
from threading import Thread

from flask import Flask, send_from_directory
from PIL import Image, ImageChops
from playwright.sync_api import expect, sync_playwright
from werkzeug.middleware.dispatcher import DispatcherMiddleware
from werkzeug.serving import make_server


def serve(port):
    os.environ.update(CLOUD_MONGO='0', JWT_SECRET_KEY=secrets.token_hex(32),
                      MONGO_LOCAL_URI=f'mongodb://127.0.0.1:{port}/')
    from data import db_connect as db
    from server.endpoints import app

    from data import menus
    db.initialize_indexes()
    menus.migrate()
    for i, name in enumerate(['Mango Cafe', 'Mango Bar', 'Lemon Deli']):
        db.create('venues', {
            '_id': f'v{i}', 'name': name, 'name_key': name.lower(),
            'source': {'camis': str(i)}, 'address': 'New York',
            'cuisine': 'Mexican', 'neighborhood': None,
            'location': {'type': 'Point', 'coordinates': [-73.98, 40.7]},
        })

    db.create(menus.COLLECTION, {
        '_id': 'v0', 'source_url': 'https://cafe.test/menu',
        'checked_on': '2026-01-01',
        'items': [{'section': 'Sides', 'name': 'Mango salad'}],
    })
    return serve_app(app)


def serve_app(app):
    dist = Path(__file__).resolve().parent / 'dist'
    web = Flask(__name__, static_folder=None)

    @web.get('/<path:path>')
    def spa(path):
        return send_from_directory(dist, path if (dist / path).is_file()
                                   else 'index.html')

    return make_server('127.0.0.1', 0,
                       DispatcherMiddleware(web, {'/api': app}), threaded=True)


def slide_tab(page, start, end, cancel=False, edge=False, reverse=False):
    """Drive Chrome touch events and check the lens between tab centers."""
    cdp = page.context.new_cdp_session(page)
    bar = page.locator('.cr-tabbar').last
    tabs = bar.locator('.cr-tab')
    # Wait for the incoming page transition before measuring tab centers.
    tabs.nth(start).click(trial=True)
    first, last = (tabs.nth(i).bounding_box() for i in (start, end))
    x = first['x'] + first['width'] / 2
    y = first['y'] + first['height'] / 2
    dx = last['x'] - first['x']
    if edge:
        boundary = x + dx / 2
        direction = 1 if dx > 0 else -1
        x = boundary - direction * 4
        dx = direction * 19
    url = page.url

    def touch(kind, position=None):
        points = [] if position is None else [{'x': position, 'y': y}]
        cdp.send('Input.dispatchTouchEvent',
                 {'type': 'touch' + kind, 'touchPoints': points})

    if edge and start == 0:
        # A tiny wobble across a boundary is still a tap on the pressed tab.
        touch('Start', boundary - 1)
        touch('Move', boundary + 1)
        touch('End')
        expect(page).to_have_url(url)
    touch('Start', x)
    if reverse:
        touch('Move', x + dx * 3)
    if not edge:
        page.wait_for_timeout(550)
    target = x + dx * (1 if edge else .375)
    touch('Move', target)
    page.wait_for_function('''x => {
        const lens = document.querySelector(
            '.cr-tabbar[data-pressed] .cr-tabbar__lens');
        if (!lens) return false;
        const rect = lens.getBoundingClientRect();
        return Math.abs(rect.x + rect.width / 2 - x) < 2;
    }''', arg=target, timeout=1200)
    if not edge:
        touch('Move', x + dx)
    assert page.url == url
    touch('Cancel' if cancel else 'End')
    if cancel:
        expect(bar).not_to_have_attribute('data-pressed', '')
        expect(page).to_have_url(url)
    cdp.detach()


def journey(page, origin):
    errors = []
    page.on('pageerror', lambda err: errors.append(str(err)))
    password = secrets.token_hex(12)

    def tap(text):
        if text in {'Search', 'Lists', 'Meals', 'You', 'Feed',
                    'Find friends', 'Settings'}:
            page.get_by_role('link', name=text, exact=True).first.click()
        elif text == 'Plan a meal':
            page.get_by_role('button', name=text).click()
        else:
            page.get_by_text(text, exact=True).first.click()

    def register(name):
        tap('Create account')
        page.get_by_label('Username').fill(name)
        page.get_by_label('Password').fill(password)
        tap('Sign up')

    def find(name):
        tap('Search')
        page.get_by_label('Find the place').fill('Mango')
        tap(name)

    # Compare layout to the exported boards, independently of sample copy.
    def layout(selectors):
        page.locator(selectors[-1]).first.wait_for()
        page.evaluate('document.fonts.ready')
        page.evaluate('''Promise.all(document.getAnimations()
            .filter(a => isFinite(a.effect.getComputedTiming().endTime))
            .map(a => a.finished.catch(() => {})))''')
        return {s: page.locator(s).first.bounding_box() for s in selectors}

    page.route('**/*', lambda r: r.continue_() if
               r.request.url.startswith(origin + '/') else r.abort())
    page.goto(origin + '/scooch/Welcome')
    welcome = layout(['.sco-wm', '.sco-icon', '.cr-btn'])
    page.goto(origin + '/scooch/Lists')
    lists = layout(['.sc__top', '.ql-search', '.cr-tabbar',
                    '.cr-tabbar__lens', '.pa-seg'])
    page.goto(origin + '/scooch/live')
    current = layout(list(welcome))
    assert current == welcome, (current, welcome)
    register('host')
    for _ in range(25):
        page.locator('.quiz-option').first.click()
        if page.locator('.quiz-nav .primary:enabled').count():
            break
    tap('See my result')
    tap('Done')
    current = layout(list(lists))
    assert current == lists, (current, lists)

    def shot(path, board):
        page.goto(origin + '/scooch/' + path)
        layout([f'[data-screen="{board}"]'])
        page.evaluate('Promise.all([...document.images].map(i => i.decode()))')
        png = page.screenshot(animations='disabled')
        return Image.open(BytesIO(png)).convert('RGB')

    for route, board in [('LogCompare', 'LogCompare'),
                         ('MealInvite', 'MealInvite')]:
        reference = shot(board, board)
        live = shot('live/' + route, board)
        assert reference.size == live.size
        # Chrome's backdrop blur can round a channel by one level.
        diff = ImageChops.difference(reference, live)
        peak = max(hi for _, hi in diff.getextrema())
        assert peak <= 2, (board, peak, diff.getbbox())
    writes = []
    page.on('request', lambda r: writes.append(r.url)
            if '/api/' in r.url and r.method != 'GET' else None)
    page.evaluate("""() => {
        window.flight = new Promise(resolve => {
            const observer = new MutationObserver(() => {
                const avatar = document.querySelector(
                    '[data-screen=RSVPGoing] > img');
                if (!avatar) return;
                observer.disconnect();
                resolve(avatar.getAnimations()[0].effect.getTiming().duration);
            });
            observer.observe(document.body, {subtree: true, childList: true});
        });
    }""")
    page.locator('.qr-in').click()
    page.locator('[data-screen=RSVPGoing]').wait_for()
    assert page.evaluate('''Promise.race([window.flight,
        new Promise(resolve => setTimeout(() => resolve(0), 800))])''') == 560
    page.locator('[data-go=RSVPVoteUnlocked]').first.click()
    vote = page.locator('button[aria-label^=Approve]').first
    vote.click()
    expect(vote).to_have_attribute('aria-pressed', 'true')
    assert not writes, writes
    # Sample comments and votes stay outside the authenticated account.
    page.goto(origin + '/scooch/Main')
    post = page.locator('.activity-post').first
    post.get_by_role('button', name='Comments').click()
    sheet = page.get_by_role('dialog', name='Comments')
    send = sheet.get_by_role('button', name='Post comment')
    expect(send).to_be_disabled()
    sheet.get_by_label('Add a comment').fill('Try the weekend menu')
    send.click()
    expect(sheet.get_by_text('Try the weekend menu')).to_be_visible()
    sheet.get_by_role('button', name='Close').click()
    expect(sheet).to_be_hidden()

    # Legacy links lead to real account states without creating a meal.
    page.goto(origin + '/scooch/live/Plan')
    expect(page.get_by_role('button', name='Plan a meal')).to_be_visible()
    expect(page.get_by_text('Sunday dumplings')).to_have_count(0)
    page.goto(origin + '/scooch/live/following')
    page.wait_for_url('**/live/feed')
    expect(page.get_by_role('link', name='Find friends')).to_be_visible()
    expect(page.get_by_text('Friday birria')).to_have_count(0)
    expect(page.get_by_text('Maya', exact=True)).to_have_count(0)
    assert not writes, writes

    # Land 15 px into the neighboring tab from 4 px inside each edge.
    routes = ['feed', 'groups', 'list', 'me', 'search']
    for start, end in [(0, 1), (1, 2), (2, 3), (3, 4),
                       (4, 3), (3, 2), (2, 1), (1, 0)]:
        slide_tab(page, start, end, edge=True)
        page.wait_for_url('**/live/' + routes[end])
    slide_tab(page, 0, 1, reverse=True)
    page.wait_for_url('**/live/groups')
    page.goto(origin + '/scooch/live/list')
    find('Mango Cafe')
    expect(page.get_by_text('Mango salad')).to_be_visible()
    expect(page.get_by_role('link', name='View menu')).to_have_attribute(
        'href', 'https://cafe.test/menu')
    slide_tab(page, 4, 0)
    page.wait_for_url('**/live/feed')
    slide_tab(page, 0, 4, cancel=True)
    slide_tab(page, 0, 4)
    page.wait_for_url('**/live/search')
    page.go_back()
    page.wait_for_url('**/live/feed')
    page.go_back()
    expect(page.get_by_text('Mango salad')).to_be_visible()
    tap('Save to Want to try')
    page.get_by_label('Private notes').fill('Window seat')
    tap('Mark visited & rank')
    tap('Would go back')
    tap('Next')
    tap('Back to my list')
    find('Mango Bar')
    tap('Been there')
    tap('Would go back')
    tap('Next')
    tap('Too close to call')
    tap('Back to my list')
    tap('Mango Cafe')
    page.get_by_label('Private notes').wait_for()
    page.reload()
    expect(page.get_by_label('Private notes')).to_have_value('Window seat')
    find('Mango Cafe')
    tap('View in Lists')
    expect(page.get_by_label('Private notes')).to_have_value('Window seat')
    tap('Search')
    tap('Nearby notes')
    page.get_by_label('Your note').fill('Try lunch')
    tap('Leave note')
    tap('Undo note')
    expect(page.get_by_text('Note removed.')).to_be_visible()

    # The feed shortcut opens the room directly, just like Meals.
    tap('Feed')
    tap('Plan a meal')
    page.context.grant_permissions(['geolocation'])
    tap('Share my location')
    tap('Mango Bar')
    tap('Lock it in: Mango Bar')
    expect(page.get_by_text('Decided: Mango Bar')).to_be_visible()
    tap('Meals')
    tap('Plan a meal')
    invite = page.get_by_label('Invite link').input_value()
    assert invite.startswith(origin + '/scooch/live/join/')
    tap('You')
    tap('Settings')
    tap('Sign out')
    page.get_by_role('dialog').get_by_text('Sign out', exact=True).click()
    page.get_by_text('Create account', exact=True).wait_for()
    page.goto(invite)
    register('guest')
    tap('Leave group')
    expect(page.get_by_role('button', name='Plan a meal')).to_be_visible()

    tap('You')
    expect(page.get_by_text('9 meals with Maya')).to_have_count(0)
    expect(page.get_by_text('Birria-Landia')).to_have_count(0)
    tap('Find friends')
    page.get_by_label('Username to follow').fill('host')
    tap('Follow')
    page.get_by_text('@host').wait_for()
    page.route('**/api/feed', lambda r: r.fulfill(
        status=503, json={'Message': 'Offline'}), times=1)
    page.get_by_label('Back', exact=True).first.click()
    tap('Feed')
    expect(page.get_by_role('alert')).to_have_text('Offline')
    tap('Retry')
    page.get_by_role('button', name='Taste match').first.click()
    expect(page.get_by_text('Mango Bar')).to_be_visible()
    expect(page.get_by_text('Window seat')).to_have_count(0)
    tap('You')
    tap('Your taste')
    page.get_by_label('Mexican', exact=True).select_option('love')
    tap('Save cuisines')
    page.get_by_text('Saved', exact=True).wait_for()
    tap('vegan')
    tap('Save diet and allergies')
    page.get_by_text('Saved', exact=True).nth(1).wait_for()
    page.reload()
    expect(page.get_by_label('Mexican', exact=True)).to_have_value('love')
    expect(page.get_by_text('vegan', exact=True)).to_have_attribute(
        'aria-pressed', 'true')
    tap('You')
    tap('Settings')
    tap('Your year')
    expect(page.get_by_text('This year you added')).to_be_visible()
    tap('Close')
    tap('Settings')
    tap('Log out on every device')
    page.get_by_role('dialog').get_by_role('button', name='Sign out').click()
    tap('Sign in with username')
    page.get_by_label('Username').fill('host')
    page.get_by_label('Password').fill(password)
    tap('Log in')
    page.wait_for_url('**/settings')
    page.get_by_label('Back', exact=True).first.click()
    page.locator('.cr-tabbar').get_by_text('Lists', exact=True).click()
    tap('Mango Cafe')
    tap('Remove from Lists')
    tap('Confirm removal')
    expect(page.get_by_text('Mango Bar')).to_be_visible()
    expect(page.get_by_text('Mango Cafe')).to_have_count(0)
    # The search bookmark persists without opening the venue. The in-list
    # search includes both visited and unvisited places.
    tap('Search')
    page.get_by_label('Find the place').fill('Lemon')
    page.get_by_label('Save Lemon Deli to Want to try').click()
    expect(page.get_by_label('View Lemon Deli in Lists')).to_be_visible()
    tap('Lists')
    page.get_by_label('Search your lists').fill('Lemon')
    expect(page.get_by_text('Lemon Deli')).to_be_visible()
    expect(page.get_by_text('Mango Bar')).to_have_count(0)
    page.get_by_label('Search your lists').clear()
    page.get_by_role('tab', name='Want to try').click()
    page.reload()
    expect(page.get_by_text('Lemon Deli')).to_be_visible()
    assert not errors, errors


if __name__ == '__main__':
    container = subprocess.check_output([
        'docker', 'run', '--rm', '-d', '-p', '127.0.0.1::27017', 'mongo:7',
    ], text=True).strip()
    try:
        address = subprocess.check_output(
            ['docker', 'port', container, '27017/tcp'], text=True)
        port = int(address.split(':')[-1])
        with serve(port) as server, sync_playwright() as pw:
            Thread(target=server.serve_forever, daemon=True).start()
            browser = pw.chromium.launch(channel='chrome')
            page = browser.new_page(
                viewport={'width': 390, 'height': 844},
                is_mobile=True, has_touch=True,
                geolocation={'latitude': 40.7, 'longitude': -73.98},
            )
            page.set_default_timeout(8000)
            journey(page, f'http://127.0.0.1:{server.server_port}')
            browser.close()
            server.shutdown()
    finally:
        subprocess.run(['docker', 'rm', '-f', container], check=True)
