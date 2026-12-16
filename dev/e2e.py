"""After npm run build in mobile, run python -m dev.e2e from the root."""
import json
import re
from pathlib import Path
from threading import Thread
from unittest.mock import patch

from playwright.sync_api import expect, sync_playwright

from dev.activity import CAPTIONS, sample_captions
from dev.seed import check_local, sandbox
from mobile.e2e_scooch import serve_app


def check_activity(app, client, password, saved, scripts):
    response = client.get('/dev/activity')
    assert response.cache_control.no_store
    demo = response.json
    assert demo == client.get('/dev/activity').json
    people = demo['portraits']
    assert set(people) == {'dani', 'sihan', 'maya', 'ren', 'jonah'}
    assert len(set(people.values())) == len(people)
    for photo in people.values():
        assert photo.startswith('data:image/jpeg;base64,/9j/')
        assert len(photo) < 16384 and photo not in scripts
    other = app.test_client()
    token = other.post('/login', json={
        'username': 'maya', 'password': password}).json['access_token']
    other.environ_base['HTTP_AUTHORIZATION'] = 'Bearer ' + token
    assert other.get('/dev/activity').json == {'incoming': [], 'portraits': {}}
    feed = client.get('/feed').json['feed'] + other.get('/feed').json['feed']
    events = [demo['next'], *demo['incoming']]
    assert len({e['id'] for e in events}) == len(events) == 9
    assert all(a['time'] > b['time'] for a, b in zip(events, events[1:]))
    assert [e['read'] for e in events] == [False] * 4 + [True] * 5
    for e in events:
        assert e['user'] in people and e['user'] != 'dani'
        if e['kind'] == 'follow':
            assert 'ranking' not in e
            continue
        if e['kind'] == 'comment':
            messages = {m['id']: m for m in e['comments']}
            target = messages[e['commentId']]
            assert target['author'] == e['user'] and target['at'] == e['time']
            for row in messages.values():
                assert row['author'] in people and row['text'] not in scripts
                assert not row['parent'] or row['parent'] in messages
        rank = e['ranking']
        assert rank['user'] == ('dani' if e['kind'] in ('like', 'comment') else e['user'])
        assert rank['restaurantId'] in saved
        assert dict(user=rank['user'], restaurant_id=rank['restaurantId'],
                    bucket=rank['bucket'], ranked_at=rank['rankedAt']) in feed


def journey(page, base, password):
    def tap(label):
        page.get_by_text(label, exact=True).first.click()

    page.goto(base + '/login')
    tap('Sign in with username')
    page.get_by_label('Username').fill('dani')
    page.get_by_label('Password', exact=True).fill(password)
    tap('Log in')
    page.wait_for_url(base + '/feed')
    dock = page.get_by_role('navigation', name='Main')
    expect(page.get_by_role('link', name='Comments', exact=True)).to_have_count(0)
    expect(page.get_by_role('link', name='Saved', exact=True)).to_have_count(0)
    page.get_by_role('link', name='Following', exact=True).click()
    # Opening an archived feed item from Activity keeps its identity and Back destination.
    expect(page).to_have_url(base + '/feed?following=1')
    bookmark = page.get_by_role('button', name='Save post for').first
    place = bookmark.get_attribute('aria-label').removeprefix('Save post for ')
    for count in range(1, 4):
        # Saving reveals a receipt. Center the next control clear of the dock.
        bookmark.evaluate("button => button.scrollIntoView({block: 'center', behavior: 'instant'})")
        bookmark.click()
        expect(page.get_by_role('button', name='Remove saved post for')).to_have_count(count)
    dock.get_by_role('link', name='You').click()
    page.get_by_role('link', name=re.compile('^Saved posts')).click()
    expect(dock.get_by_role('link', name='You')).to_have_attribute('aria-current', 'page')
    # The third post is below the lazy-load boundary in compact viewports.
    rows = page.locator('[data-feed-row]')
    expect(rows).to_have_count(3)
    rows.last.scroll_into_view_if_needed()
    expect(page.get_by_role('article')).to_have_count(3)
    page.reload()
    query = page.get_by_label('Search saved activity')
    query.fill(place)
    expect(page.get_by_role('article')).to_have_count(1)
    expect(page.get_by_role('article')).to_contain_text(place)
    page.get_by_role('article').get_by_role('link', name=re.compile('^@')).click()
    page.get_by_label('Back', exact=True).first.click()
    expect(query).to_have_value(place)
    expect(page.get_by_role('article')).to_have_count(1)
    page.get_by_role('link', name='Back to You').click()
    expect(page).to_have_url(base + '/me')
    dock.get_by_role('link', name='Feed').click()
    page.get_by_role('link', name='Activity', exact=True).click()
    page.get_by_role('link', name=place).first.click()
    expect(page.get_by_role('article').first).to_contain_text(place)
    expect(page.get_by_role('link', name='For you', exact=True)).to_be_visible()
    page.get_by_role('link', name='Back to activity').click()
    expect(page).to_have_url(base + '/activity')
    dock.get_by_role('link', name='Feed').click()
    page.get_by_role('link', name='Following', exact=True).click()
    page.get_by_role('link', name='Find friends').first.click()
    tap('Followers')
    page.get_by_label('Back', exact=True).first.click()
    expect(page).to_have_url(base + '/feed?following=1')
    page.get_by_role('link', name='You', exact=True).click()
    page.get_by_role('link', name='Semma').click()
    expect(page.get_by_text('Gunpowder Dosa')).to_be_visible()
    page.get_by_label('Back', exact=True).first.click()
    expect(page).to_have_url(base + '/me')
    page.get_by_role('link', name='Lists', exact=True).click()
    # A device-only collection must round-trip without moving the real ranking.
    page.get_by_role('tab', name='Custom').click()
    tap('New list')
    editor = page.get_by_role('dialog')
    editor.get_by_label('List name').fill('Dinner shortlist')
    editor.get_by_role('checkbox', name='Semma').check()
    editor.get_by_label('List note').fill('Friday dinner')
    page.keyboard.press('Escape')
    tap('Keep editing')
    expect(page.locator('dialog[aria-labelledby=list-question]')).to_be_hidden()
    expect(editor.get_by_label('List note')).to_have_value('Friday dinner')
    expect(editor.get_by_role('checkbox', name='Semma')).to_be_checked()
    editor.get_by_role('button', name='Save').click()
    expect(page.get_by_role('heading', name='Dinner shortlist')).to_be_visible()
    page.reload()
    expect(page.get_by_role('link', name='Plan a meal at Semma')).to_be_visible()
    tap('Edit list')
    tap('Delete list')
    tap('Confirm deletion')
    expect(page.get_by_text('Dinner shortlist')).to_have_count(0)
    page.get_by_role('tab', name='Visited').click()
    # Keep map rendering local and verify the list can recover from a tile failure.
    tiles = 'https://tiles.openfreemap.org/**'
    page.route(tiles, lambda r: r.fulfill(json={'version': 8, 'sources': {}, 'layers': []}))
    page.route(tiles, lambda r: r.abort(), times=1)
    page.get_by_label('Show map').click()
    expect(page.get_by_text('Map unavailable')).to_be_visible()
    tap('Try again')
    page.get_by_label('Next place').click()
    page.get_by_label('Previous place').click()
    expect(page.get_by_label('Open Semma')).to_be_visible()
    page.get_by_label('Show list').click()
    tap('Semma')
    saved = page.url
    expect(page.get_by_text('Gunpowder Dosa')).to_be_visible()
    expect(page.get_by_text('$21.00')).to_be_visible()
    tap('Plan a meal')
    expect(page.get_by_label('Where', exact=True)).to_have_value('Semma')
    page.get_by_role('dialog').get_by_label('Close').click()
    expect(page).to_have_url(saved)
    expect(page.get_by_text('Gunpowder Dosa')).to_be_visible()
    page.goto(base + '/following')
    post = page.get_by_role('article').first
    expect(post.get_by_text('5 shared places')).to_be_visible()
    expect(post.get_by_text('Predicted score')).to_be_visible()
    post.get_by_role('link', name='Plan a meal at').click()
    page.get_by_role('dialog').get_by_label('Close').click()
    expect(post.get_by_text('5 shared places')).to_be_visible()
    expect(post.get_by_text('Predicted score')).to_be_visible()
    page.goto(base + '/groups')
    page.get_by_role('link', name='With maya', exact=False).click()
    expect(page.get_by_text('Vote on a place')).to_be_visible()
    expect(page.get_by_label('1 vote', exact=True)).to_have_count(1)
    expect(page.get_by_label('Invite link')).to_have_count(1)
    tap('Explore restaurants')
    actions = page.locator('.meal-vote-tools').first.get_by_role('button')
    expect(actions).to_have_count(2)
    # Measure both controls in the same frame during the incoming transition.
    shortlist, vote = actions.evaluate_all(
        'buttons => buttons.map(b => b.getBoundingClientRect().toJSON())')
    assert abs(shortlist['y'] - vote['y']) <= 2, (shortlist, vote)
    assert min(shortlist['width'], vote['width']) >= 120, (shortlist, vote)
    assert min(shortlist['height'], vote['height']) >= 44, (shortlist, vote)
    actions.first.click()
    expect(actions.first).to_have_text('Shortlisted')
    page.get_by_label('Back to meal').click()
    expect(page.get_by_label('Review my shortlist, 1 place')).to_be_visible()
    expect(page.get_by_label('1 vote', exact=True)).to_have_count(1)
    page.goto(base + '/search')
    page.get_by_label('Find the place').fill('Tacombi')
    page.get_by_label('Show map').click()
    expect(page.get_by_label('Open Tacombi')).to_be_visible()
    page.get_by_role('link', name='Search', exact=True).click()
    expect(page.get_by_label('Find the place')).to_have_value('Tacombi')
    tap('Tacombi')
    expect(page.get_by_text('Al Pastor Tacos')).to_be_visible()
    page.get_by_label('Save to Want to try').click()
    tap('Add private note')
    page.get_by_label('Private notes').fill('Grab a window seat')
    tap('Save note')
    # Wait for the saved row, since the draft field already contains this text.
    saved_note = page.get_by_role('button', name='Edit private note')
    expect(saved_note).to_contain_text('Grab a window seat')
    page.reload()
    expect(saved_note).to_contain_text('Grab a window seat')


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
    assert '/dev/activity' not in scripts and 'scooch.dev.activity' not in scripts
    for menu in photos.values():
        for name, (url, source, *size) in menu.items():
            if name != "cover":
                assert len(size) == 2 and min(size) > 0
            assert url.startswith('https://') and source.startswith('https://')
            assert url not in scripts
    with sandbox() as (app, password), serve_app(app) as server, \
            sync_playwright() as pw:
        client = app.test_client()
        assert client.get('/dev/photos').status_code == 401
        assert client.get('/dev/activity').status_code == 401
        token = client.post('/login', json={
            'username': 'dani', 'password': password}).json['access_token']
        client.environ_base['HTTP_AUTHORIZATION'] = 'Bearer ' + token
        data = client.get('/dev/photos').json
        check_activity(app, client, password, data['saved'], scripts)
        captions = dict(sample_captions(client.get('/feed').json['feed'],
                                        data['saved']))
        assert len(captions) == len(CAPTIONS)
        for key, venue in data['venues'].items():
            assert venue.get('caption') == captions.get(key)
            if key in captions:
                assert captions[key]['text'] not in scripts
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
