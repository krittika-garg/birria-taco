"""Run the production UI against Flask and a throwaway MongoDB. See README."""
from datetime import datetime, timedelta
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


def visit_post(page):
    def tap(label):
        page.get_by_text(label, exact=True).click()

    expect(page.get_by_text('Preview', exact=True)).to_be_disabled()
    page.get_by_label('Caption').fill('Order the special')
    for picker, label, entry, action in [
        ('Choose companions', 'With whom', '@friend', '@friend'),
        ('Choose dishes', 'Dish name', 'House special', 'Add'),
    ]:
        page.get_by_role('button', name=picker).click()
        modal = page.get_by_role('dialog')
        modal.get_by_label(label).fill(entry)
        modal.get_by_role('button', name=action, exact=True).click()
        expect(modal.get_by_role('button', name=entry, exact=True)).to_have_attribute('aria-pressed', 'true')
        modal.get_by_role('button', name='Done').click()
        expect(modal).to_have_count(0)
    expect(page.locator('input[type=file][capture=environment]')).to_have_count(1)
    upload = page.locator('input[type=file][multiple]')
    upload.set_input_files({'name': 'bad.jpg', 'mimeType': 'image/jpeg',
                            'buffer': b'invalid image'})
    expect(page.get_by_role('alert')).to_be_visible()
    photos = Path(__file__).parent / 'public/scooch'
    upload.set_input_files([photos / 'birria-dip.jpg', photos / 'birria-overhead.jpg'])
    page.get_by_role('button', name='Edit photo 2').click()
    editor = page.get_by_role('dialog', name='Edit photo')
    editor.get_by_label('Photo caption').fill('Mulitas')
    editor.get_by_label('Favorite dish').click()
    editor.get_by_text('Square crop').click()
    editor.get_by_label('Crop position').press('End')
    editor.get_by_text('Make cover').click()
    editor.get_by_text('Done').click()
    page.get_by_role('button', name='Edit photo 1').click()
    editor.get_by_text('Remove photo').click()
    tap('Undo')
    tap('Preview')
    review = page.get_by_role('article')
    expect(review.get_by_text('House special')).to_be_visible()
    expect(review).to_contain_text('Favorite dish Mulitas')
    expect(review.get_by_role('link')).to_have_count(0)
    assert review.get_by_alt_text('Mango Bar photo 1').evaluate(
        'async img => { await img.decode(); return img.naturalWidth === img.naturalHeight; }')
    page.get_by_label('Edit post').click()
    expect(page.get_by_label('Caption')).to_have_value('Order the special')
    tap('Save visit')
    page.wait_for_url('**/album/*')
    recap = page.url
    expect(page.get_by_label('Open photo 1')).to_be_visible()
    tap('Make a card')
    expect(page.get_by_alt_text('Card for Mango Bar')).to_be_visible()
    expect(page.get_by_role('dialog')).not_to_contain_text('Order the special')
    expect(page.get_by_role('link', name='Save image')).to_have_attribute('download', 'scooch.jpg')
    page.get_by_label('Close card').click()
    tap('View meal')
    expect(page.get_by_text('Log this meal')).to_have_count(0)
    tap('View recap')
    expect(page).to_have_url(recap)
    tap('View meal')
    page.locator('.cr-tabbar').get_by_role('link', name='Feed').click()
    expect(page.get_by_alt_text('Mango Bar photo 1')).to_be_visible()
    page.get_by_role('button', name='Comments', exact=True).click()
    sheet = page.get_by_role('dialog', name='Comments')
    body = sheet.get_by_label('Add a comment')
    body.fill('Save room')
    body.press('Enter')
    expect(body).to_have_value('Save room\n')
    page.get_by_role('button', name='Add', exact=True).click()
    sheet.get_by_role('button', name='Edit', exact=True).click()
    sheet.get_by_label('Edit comment').fill('Save room for dessert')
    sheet.get_by_label('Save comment').click()
    sheet.get_by_role('button', name='Reply', exact=True).click()
    sheet.get_by_label('Cancel reply').click()
    sheet.get_by_label('Comment options').click()
    sheet.get_by_role('button', name='Delete', exact=True).click()
    sheet.get_by_role('button', name='Confirm delete').click()
    expect(sheet.get_by_text('Save room for dessert')).to_have_count(0)
    sheet.get_by_role('button', name='Undo').click()
    expect(sheet.get_by_text('Save room for dessert')).to_be_visible()
    page.get_by_label('Close comments').click()
    page.get_by_label('Plan another visit').click()
    expect(page.get_by_label('Where', exact=True)).to_have_value('Mango Bar')
    page.get_by_role('dialog').get_by_label('Close').click()
    page.get_by_label('More options').click()
    page.get_by_label('Edit post').click()
    privacy = page.get_by_role('switch', name='Keep private')
    privacy.click()
    expect(privacy).to_be_checked()
    tap('Save changes')
    page.wait_for_url('**/feed')
    page.goto(recap)
    expect(page.get_by_text('Private visit on this device')).to_be_visible()
    expect(page.get_by_label('Make a card')).to_have_count(0)
    expect(page.get_by_label('Share place Mango Bar')).to_have_count(0)
    page.get_by_role('button', name='Back', exact=True).click()
    tap('Private visits')
    page.get_by_role('button', name='Comments (1)').click()
    expect(sheet.get_by_text('Save room for dessert')).to_be_visible()
    sheet.get_by_label('Comment options').click()
    expect(sheet.get_by_role('button', name='Share', exact=True)).to_have_count(0)
    sheet.get_by_label('Back to comments').click()
    page.get_by_label('Close comments').click()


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

    def register(name, invited=False):
        if invited:
            page.get_by_role('link', name='Sign in to join').click()
        tap('New here? Sign up' if invited else 'Create account')
        page.get_by_label('Username').fill(name)
        page.get_by_label('Password', exact=True).fill(password)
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
               r.request.url.startswith((origin + '/', 'blob:' + origin + '/')) else r.abort())
    page.goto(origin + '/scooch/Welcome')
    welcome = layout(['.sco-wm', '.sco-icon', '.cr-btn'])
    page.goto(origin + '/scooch/Lists')
    lists = layout(['.sc__top', '.ql-search', '.cr-tabbar',
                    '.cr-tabbar__lens', '.pa-seg'])
    page.goto(origin + '/scooch/live')
    current = layout(list(welcome))
    assert current == welcome, (current, welcome)
    tap('Create account')
    page.get_by_label('Back', exact=True).click()
    tap('Sign in with username')
    expect(page.get_by_role('button', name='Log in')).to_be_visible()
    page.get_by_label('Back', exact=True).click()
    register('host')
    expect(page.get_by_text('Welcome, @host')).to_be_visible()
    tap('Take the taste quiz')
    for _ in range(25):
        page.locator('.quiz-option').first.click()
        if page.locator('.quiz-nav .primary:enabled').count():
            break
    tap('See my result')
    tap('Done')
    lists.pop('.pa-seg')
    current = layout([*lists, '.list-switch'])
    # Choose the list first, then search it. Keep full-width targets and
    # assert the 10px header gap and 12px gap between scope and query.
    header = lists['.sc__top']
    switch_y = header['y'] + header['height'] + 10
    lists['.list-switch'] = {**lists['.ql-search'], 'y': switch_y, 'height': 45}
    lists['.ql-search'].update(y=switch_y + 45 + 12, height=44)
    assert current == lists, (current, lists)

    def shot(path, board):
        page.goto(origin + '/scooch/' + path)
        layout([f'[data-screen="{board}"]'])
        page.evaluate('Promise.all([...document.images].map(i => i.decode()))')
        page.evaluate("new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))")
        # Let the glass compositor settle before comparing the two routes.
        previous = None
        for _ in range(8):
            png = page.screenshot(animations='disabled')
            if png == previous:
                return Image.open(BytesIO(png)).convert('RGB')
            previous = png
        raise AssertionError(f'{board} did not settle')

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
    for alias in ['following', 'FeedFollowing']:
        page.goto(origin + '/scooch/live/' + alias)
        page.wait_for_url('**/live/feed?following=1')
        expect(page.get_by_label('Feed views').get_by_text('Following', exact=True)).to_have_attribute('aria-current', 'page')
    page.get_by_label('Feed views').get_by_text('For you', exact=True).tap()
    page.wait_for_url('**/live/feed')
    expect(page.get_by_label('Feed views').get_by_role('link', name='Find friends')).to_be_visible()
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
    page.wait_for_url('**/live/search*')
    page.go_back()
    page.wait_for_url('**/live/feed')
    page.go_back()
    expect(page.get_by_text('Mango salad')).to_be_visible()
    page.get_by_label('Save to Want to try').click()
    tap('Add private note')
    page.get_by_label('Private notes').fill('Window seat')
    tap('Save note')
    expect(page.get_by_text('Window seat')).to_be_visible()
    tap('Log a visit')
    page.get_by_role('dialog', name='Save visit').get_by_role('button', name='Save visit').click()
    tap('Would go back')
    tap('Next')
    tap('Back to my list')
    find('Mango Bar')
    tap('Log a visit')
    page.get_by_role('dialog', name='Save visit').get_by_role('button', name='Save visit').click()
    tap('Would go back')
    tap('Next')
    tap('Too close to call')
    tap('Back to my list')
    tap('Mango Cafe')
    expect(page.get_by_text('Window seat')).to_be_visible()
    page.reload()
    expect(page.get_by_text('Window seat')).to_be_visible()
    find('Mango Cafe')
    expect(page.get_by_text('Window seat')).to_be_visible()
    tap('Search')
    page.get_by_label('Find the place').clear()
    tap('Nearby notes')
    page.get_by_label('Your note').fill('Try lunch')
    tap('Leave note')
    tap('Undo note')
    expect(page.get_by_text('Note removed.')).to_be_visible()

    # A second phone follows the invitation through registration. The
    # fragment preserves the meal details without auto-joining the guest.
    tap('Feed')
    tap('Plan a meal')
    expect(page.get_by_text('Create meal')).to_be_disabled()
    page.get_by_label('Meal name').fill('Mango night')
    soon = datetime.now() + timedelta(minutes=3)
    page.get_by_label('When', exact=True).fill(soon.strftime('%Y-%m-%dT%H:%M'))
    tap('Create meal')
    invite = page.get_by_label('Invite link').input_value()
    assert invite.startswith(origin + '/scooch/live/join/') and '#meal=' in invite
    page.context.grant_permissions(['geolocation'])
    tap('Share my location')
    expect(page.get_by_text('Mango Bar', exact=True)).to_be_visible()
    other = page.context.browser.new_page(viewport={'width': 320, 'height': 700},
                                          is_mobile=True, has_touch=True)
    other.set_default_timeout(8000)
    other.on('pageerror', lambda err: errors.append(str(err)))
    other.goto(invite)
    expect(other.get_by_text('Mango night', exact=True)).to_be_visible()
    other.get_by_role('link', name='Sign in to join').click()
    expect(other.get_by_text('Invitation to Mango night')).to_be_visible()
    other.get_by_label('Back', exact=True).click()
    expect(other).to_have_url(invite)
    other.get_by_role('link', name='Sign in to join').click()
    other.get_by_text('New here? Sign up', exact=True).click()
    other.get_by_label('Username').fill('friend')
    other.get_by_label('Password', exact=True).fill(password)
    other.get_by_text('Sign up', exact=True).click()
    expect(other.get_by_text('Mango night')).to_be_visible()
    other.get_by_role('button', name='Switch account').click()
    other.get_by_role('button', name='Cancel').click()
    expect(other.get_by_text('Joining as @friend')).to_be_visible()
    other.get_by_role('button', name='Switch account').click()
    other.get_by_role('dialog').get_by_role('button', name='Sign out').click()
    expect(other.get_by_text('Invitation to Mango night')).to_be_visible()
    other.get_by_label('Username').fill('friend')
    other.get_by_label('Username').press('Enter')
    secret = other.get_by_label('Password', exact=True)
    expect(secret).to_be_focused()
    secret.fill(password)
    other.get_by_label('Show password').click()
    expect(secret).to_have_attribute('type', 'text')
    secret.press('Enter')
    expect(other).to_have_url(invite)
    other.get_by_role('button', name='Join meal').click()
    other.get_by_text('Mango Bar', exact=True).click()
    expect(other.locator('.vote[aria-pressed=true]')).to_contain_text('Mango Bar')
    page.reload()
    tap('Lock it in')
    expect(page.get_by_role('status')).to_contain_text('Mango Bar')
    other.reload()
    expect(other.get_by_role('status')).to_contain_text('Mango Bar')
    other.close()

    # Advance past dinner, log the visit and check it survives navigation.
    expect(page.get_by_text('Log this meal')).to_have_count(0)
    page.clock.set_fixed_time(soon + timedelta(minutes=1))
    page.reload()
    tap('Log this meal')
    tap('I ate here')
    expect(page.locator('.post-editor').get_by_text('Mango Bar', exact=True)).to_be_visible()
    visit_post(page)
    edit_url = page.get_by_label('Edit post').get_attribute('href')
    tap('Meals')
    tap('Plan a meal')
    page.get_by_label('Meal name').fill('Dinner for two')
    tap('Create meal')
    invite = page.get_by_label('Invite link').input_value()
    tap('You')
    tap('Edit profile')
    profile = page.get_by_role('dialog', name='Edit profile')
    profile.get_by_label('Display name').fill('Mango host')
    profile.get_by_label('Bio').fill('Always save room for dessert.')
    profile.locator('input[type=file]').set_input_files(
        Path(__file__).parent / 'public/scooch/a-dani.jpg')
    expect(profile.get_by_text('Change photo')).to_be_visible()
    profile.get_by_role('button', name='Save', exact=True).click()
    expect(profile).to_be_hidden()
    page.reload()
    expect(page.locator('.connections img')).to_be_visible()
    expect(page.get_by_text('Mango host')).to_be_visible()
    tap('Edit profile')
    profile.get_by_text('Remove photo').click()
    profile.get_by_text('Cancel').click()
    page.get_by_role('button', name='Keep editing').click()
    expect(page.locator('dialog[aria-labelledby=discard-profile]')).to_be_hidden()
    expect(profile.get_by_text('Add photo')).to_be_visible()
    profile.get_by_text('Cancel').click()
    page.get_by_role('button', name='Discard', exact=True).click()
    expect(profile).to_be_hidden()
    expect(page.get_by_role('button', name='Edit profile')).to_be_focused()
    expect(page.locator('.connections img')).to_be_visible()
    tap('Settings')
    tap('Sign out')
    page.get_by_role('dialog').get_by_text('Sign out', exact=True).click()
    page.get_by_text('Create account', exact=True).wait_for()
    page.goto(invite)
    register('guest', invited=True)
    expect(page.get_by_text('Dinner for two')).to_be_visible()
    tap('Join meal')
    tap('Leave group')
    tap('Leave')
    expect(page.get_by_role('button', name='Plan a meal')).to_be_visible()

    page.goto(origin + edit_url)
    expect(page.get_by_text('Post unavailable')).to_be_visible()
    tap('Back to feed')
    expect(page.get_by_text('No rankings yet')).to_be_visible()
    tap('Picks')
    expect(page.get_by_text('Where should we look?')).to_be_visible()
    page.get_by_role('button', name='Back', exact=True).click()
    expect(page.get_by_text('Private visits')).to_have_count(0)
    tap('You')
    expect(page.get_by_role('heading', name='@guest', level=1, exact=True)).to_be_visible()
    expect(page.get_by_text('Mango host')).to_have_count(0)
    expect(page.locator('.connections img')).to_have_count(0)
    expect(page.get_by_text('9 meals with Maya')).to_have_count(0)
    expect(page.get_by_text('Birria-Landia')).to_have_count(0)
    tap('Find friends')
    page.get_by_label('Username to follow').fill('host')
    tap('Follow')
    page.get_by_role('link', name='Plan a meal with @host').wait_for()
    page.route('**/api/feed', lambda r: r.fulfill(
        status=503, json={'Message': 'Offline'}), times=1)
    page.get_by_label('Back', exact=True).first.click()
    tap('Feed')
    expect(page.get_by_role('alert')).to_have_text('Couldn’t load friends’ rankings.')
    tap('Retry')
    expect(page.get_by_role('button', name='Taste match')).to_have_count(0)
    expect(page.get_by_text('Mango Bar')).to_be_visible()
    expect(page.get_by_text('Window seat')).to_have_count(0)

    # A ranking draft must survive reload without being posted.
    comments = page.get_by_label('Comments on Mango Bar').first
    comments.click()
    page.get_by_label('Add a comment').fill('Try the new menu')
    page.reload()
    expect(page.get_by_label('Add a comment')).to_have_value('Try the new menu')
    page.get_by_label('Close comments').click()
    expect(page.get_by_role('dialog', name='Comments')).to_be_hidden()
    page.reload()
    comments.click()
    expect(page.get_by_label('Add a comment')).to_have_value('Try the new menu')
    page.get_by_label('Close comments').click()

    # Filtering must preserve bookmarks and real follow state.
    page.get_by_label('Save post for Mango Bar').first.click()
    page.get_by_label('Ranking options for @host').first.click()
    page.get_by_role('button', name='Hide rankings').click()
    expect(page.get_by_text('Mango Bar')).to_have_count(0)
    page.reload()
    tap('Manage hidden rankings')
    tap('Show')
    page.get_by_label('Back', exact=True).click()
    expect(page.get_by_text('Mango Bar')).to_be_visible()
    tap('You')
    page.get_by_role('link', name='Saved posts').click()
    expect(page.get_by_label('Remove saved post for Mango Bar')).to_be_visible()
    tap('You')
    tap('Settings')
    tap('Privacy')
    tap('Clear ranking activity')
    tap('Clear activity')
    expect(page.get_by_text('Ranking activity cleared.')).to_be_visible()
    tap('You')
    page.get_by_role('link', name='Saved posts').click()
    expect(page.get_by_text('No saved posts yet')).to_be_visible()
    tap('Feed')
    tap('Following')
    comments.click()
    expect(page.get_by_label('Add a comment')).to_have_value('')
    page.get_by_label('Close comments').click()
    tap('You')
    tap('Your taste')
    tap('dairy')
    tap('Feed')
    tap('You')
    tap('Your taste')
    dairy = page.get_by_role('button', name='dairy')
    expect(dairy).to_have_attribute('aria-pressed', 'true')
    page.get_by_label('Discard diet and allergies').click()
    expect(dairy).to_have_attribute('aria-pressed', 'false')
    page.get_by_label('Mexican', exact=True).click()
    page.get_by_role('dialog').get_by_role('button', name='Love', exact=True).click()
    page.get_by_role('button', name='Save cuisines').click()
    page.get_by_text('Saved', exact=True).wait_for()
    tap('vegan')
    page.get_by_role('button', name='Save diet and allergies').click()
    page.get_by_text('Saved', exact=True).nth(1).wait_for()
    page.reload()
    expect(page.get_by_role('button', name='Mexican', exact=True)).to_contain_text('Love')
    expect(page.get_by_text('vegan', exact=True)).to_have_attribute(
        'aria-pressed', 'true')
    tap('You')
    tap('Settings')
    tap('Your year')
    expect(page.get_by_role('heading', name='0 places')).to_be_visible()
    page.get_by_role('link', name='Close').click()
    expect(page).to_have_url(origin + '/scooch/live/settings')
    tap('Sign out on every device')
    page.get_by_role('dialog').get_by_role('button', name='Sign out').click()
    tap('Sign in with username')
    page.get_by_label('Username').fill('host')
    page.get_by_label('Password', exact=True).fill(password)
    tap('Log in')
    page.wait_for_url('**/settings')
    page.get_by_label('Back', exact=True).first.click()
    page.locator('.cr-tabbar').get_by_text('Lists', exact=True).click()
    tap('Mango Cafe')
    page.get_by_label('More options').click()
    tap('Remove from Lists')
    tap('Confirm removal')
    expect(page.get_by_text('Mango Bar')).to_be_visible()
    expect(page.get_by_text('Mango Cafe')).to_have_count(0)
    # The search bookmark persists without opening the venue. The in-list
    # search keeps its query when crossing to the matching list.
    tap('Search')
    page.get_by_label('Find the place').fill('Lemon')
    page.get_by_label('Save Lemon Deli to Want to try').click()
    saved = page.get_by_label('View Lemon Deli in Lists')
    expect(saved).to_be_visible()
    saved.click()
    page.wait_for_url('**/saved/*')
    page.get_by_label('Back', exact=True).first.click()
    expect(page.get_by_label('Find the place')).to_have_value('Lemon')
    tap('Lists')
    page.get_by_label('Search your lists').fill('Lemon')
    expect(page.get_by_text('No matches')).to_be_visible()
    expect(page.get_by_role('tab', name='Visited 0')).to_have_attribute('aria-selected', 'true')
    page.get_by_role('link', name='Show in Want to try').click()
    expect(page.get_by_role('tab', name='Want to try 1')).to_have_attribute('aria-selected', 'true')
    expect(page.get_by_label('Search your lists')).to_have_value('Lemon')
    expect(page.get_by_text('Lemon Deli')).to_be_visible()
    expect(page.get_by_text('Mango Bar')).to_have_count(0)
    page.get_by_label('Search your lists').clear()
    page.get_by_role('tab', name='Visited').click()
    expect(page.get_by_text('Mango Bar')).to_be_visible()
    page.get_by_role('tab', name='Want to try').click()
    page.reload()
    expect(page.get_by_text('Lemon Deli')).to_be_visible()
    tap('Feed')
    tap('Private visits')
    expect(page.get_by_text('Order the special')).to_be_visible()
    page.get_by_label('More options').click()
    page.get_by_label('Delete post').click()
    tap('Delete')
    expect(page.get_by_text('No visits here yet')).to_be_visible()
    page.get_by_label('Back to Feed', exact=True).click()
    expect(page.get_by_text('Private visits')).to_have_count(0)
    page.reload()
    expect(page.get_by_text('Private visits')).to_have_count(0)
    tap('Following')
    expect(page.get_by_text('No rankings yet')).to_be_visible()
    expect(page.get_by_text('Private visits')).to_have_count(0)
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
