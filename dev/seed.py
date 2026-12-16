"""Run a fresh, disposable Scooch demo via python -m dev.seed --local."""
import argparse
from contextlib import contextmanager
import json
import os
from pathlib import Path
import secrets
import subprocess

from dev.menus import CHECKED_ON, MENUS


def docker(*args):
    return subprocess.check_output(['docker', *args], text=True).strip()


def check_local():
    root = Path(__file__).resolve().parents[1]
    if (os.getenv('CLOUD_MONGO', '0') != '0' or
            any(os.getenv(k) for k in ('MONGO_URI', 'MONGO_LOCAL_URI',
                                       'DOCKER_HOST', 'DOCKER_CONTEXT',
                                       'APP_VERSION')) or
            any(os.getenv(k, '').lower().startswith('prod')
                for k in ('APP_ENV', 'ENV', 'FLASK_ENV', 'NODE_ENV')) or
            (root / 'APP_VERSION').exists()
            or not docker('context', 'inspect', '--format',
                          '{{.Endpoints.docker.Host}}').startswith('unix://')):
        raise SystemExit('Use local Docker without deployment or DB config')


@contextmanager
def sandbox():
    check_local()
    from data import db_connect as db, menus
    if db.client is not None:
        raise RuntimeError('Refusing to reuse a database connection')
    container = docker('run', '--rm', '-d', '-p',
                       '127.0.0.1::27017', 'mongo:7')
    try:
        host, port = docker('port', container, '27017/tcp').split(':')
        if host != '127.0.0.1':
            raise RuntimeError('Expected a loopback port')
        os.environ.update(CLOUD_MONGO='0',
                          JWT_SECRET_KEY=secrets.token_hex(32),
                          MONGO_LOCAL_URI=f'mongodb://127.0.0.1:{int(port)}/'
                          '?directConnection=true')
        menus.migrate()
        from server.endpoints import create_app
        app = create_app()
        password = secrets.token_hex(12)
        _populate(app, password)
        yield app, password
    finally:
        docker('rm', '-f', container)


def _populate(app, password):
    from data import db_connect as db, menus
    from dev.activity import register_activity, sample_captions
    from places import load, load_venues as catalog
    from security.jwt_auth import login_required

    areas = load.read_neighborhoods()
    load.save_places(load.build_places(load.read_csv(load.STATES_CSV),
                                       load.read_csv(load.CITIES_CSV), areas))
    rows = [r for r in catalog.read_csv(catalog.VENUES_CSV)
            if r['camis'] in MENUS]
    venues = catalog.build_venues(rows, areas[catalog.NYC_ID])
    catalog.save_venues(venues)
    by_id = {v['source']['camis']: v for v in venues}

    photos = json.loads(Path(__file__).with_name('photos.json').read_text())
    if photos.keys() != MENUS.keys() or by_id.keys() != MENUS.keys():
        raise ValueError('Catalog, photo and menu IDs must match')
    saved = {}
    feed = []
    register_activity(app, feed, saved, {v['_id']: v for v in venues})

    @app.get('/dev/photos')
    @login_required
    def demo_photos():
        venues = db.read_dict('demo_photos', '_id', no_id=False)
        return {'venues': venues, 'saved': saved}

    for camis, (url, items) in MENUS.items():
        if photos[camis].keys() != {'cover', *(item[1] for item in items)}:
            raise ValueError(f'Photo mismatch for {camis}')
        db.create('demo_photos', {'_id': by_id[camis]['_id'],
                                  'images': photos[camis]})
        db.create(menus.COLLECTION, {
            '_id': by_id[camis]['_id'], 'source_url': url,
            'checked_on': CHECKED_ON,
            'items': [dict(zip(('section', 'name', 'price_cents'), item))
                      for item in items],
        })

    def call(client, path, method='POST', **body):
        response = client.open(path, method=method, json=body)
        if not 200 <= response.status_code < 300:
            raise RuntimeError(path, response.status_code, response.json)
        return response.json

    friends = {'dani': 0, 'maya': 6, 'ren': 3, 'jonah': 2, 'sihan': 1}
    ids = list(MENUS)
    for name, offset in friends.items():
        client = app.test_client()
        auth = call(client, '/register', username=name, password=password)
        token = auth['access_token']
        client.environ_base['HTTP_AUTHORIZATION'] = f'Bearer {token}'
        if name == 'dani':
            host = client
            group = call(host, '/groups')['group']
            call(host, '/taste-profile/overrides', 'PUT',
                 overrides={'Indian': 'love'})
        else:
            call(client, '/users/dani/follow')
            call(host, '/users/' + name + '/follow')
            call(client, '/groups/join/' + group['invite_token'])
        # Overlap the host’s rankings so similarity and predictions work.
        for i, key in enumerate((ids[offset:] + ids[:offset])[:8]):
            venue = by_id[key]
            rid = call(client, '/restaurants', name=venue['name'],
                       city='New York',
                       venue_id=venue['_id'], status='visited' if i < 6
                       else 'want_to_try')['restaurant']['_id']
            saved[rid] = venue['_id']
            if i >= 6:
                continue
            step = call(client, '/rank-sessions', restaurant_id=rid,
                        bucket='liked')
            while not step['done']:
                path = '/rank-sessions/' + step['session_id'] + '/answer'
                step = call(client, path, answer='worse')
            if i == 0:
                call(client, '/notes', restaurant_id=rid,
                     text='Try with friends')
        if name == 'maya':
            path = '/groups/' + group['_id']
            call(client, path + '/location', 'PUT', lat=40.73, lon=-74.0)
            call(client, path + '/vote', 'PUT', restaurant_id=rid)

    feed.extend(call(host, '/feed', 'GET')['feed'])
    for venue, caption in sample_captions(feed, saved):
        db.update('demo_photos', {'_id': venue}, {'caption': caption})
    # Dani's published posts as seen by a follower.
    feed.extend(call(client, '/feed', 'GET')['feed'])


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--local', required=True, action='store_true')
    parser.parse_args()
    with sandbox() as (app, password):
        print(f'Local demo login: dani / {password}', flush=True)
        app.run(host='127.0.0.1', port=8000, debug=False, load_dotenv=False)
