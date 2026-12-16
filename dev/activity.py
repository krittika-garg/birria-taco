"""Simulated arrivals in the disposable sandbox only."""
from base64 import b64encode
from functools import cache
from pathlib import Path
from time import time

from flask import g

from security.jwt_auth import login_required


def register_activity(app, feed, saved, venues):
    portraits = {
        p.stem: 'data:image/jpeg;base64,' + b64encode(p.read_bytes()).decode()
        for p in Path(__file__).with_name('portraits').glob('*.jpg')
    }

    @cache
    def arrival_times():
        # Simulate delivery times, preserving actual feed keys for navigation.
        start = int(time() * 1000)
        rankings = {}
        for item in feed:
            rid = item['restaurant_id']
            place = venues[saved[rid]]
            user = item['user']
            rankings[user, place['source']['camis']] = dict(
                restaurantId=rid, name=place['name'], user=user,
                rankedAt=item['ranked_at'], bucket=item['bucket'])

        def event(minutes, user, camis=None, like=False):
            kind = 'rank' if camis else 'follow'
            row = dict(id=user + ':' + (camis or 'follow'), user=user,
                       kind='like' if like else kind, read=minutes > 30,
                       time=start - minutes * 60000)
            if camis:
                row['ranking'] = rankings['dani' if like else user, camis]
            return row

        return dict(incoming=[
            event(3, 'sihan', '50001546', like=True),
            event(18, 'ren'),
            event(57, 'jonah', '40366132'),
            event(1440, 'maya', '50109190'),
            event(1710, 'ren', '50155808'),
            event(3680, 'jonah'),
            event(5570, 'sihan', '50070905'),
        ], next=event(-0.5, 'maya', '50125881', like=True),
           portraits=portraits)

    @app.get('/dev/activity')
    @login_required
    def demo_activity():
        data = arrival_times() if g.current_user == 'dani' else {
            'incoming': [], 'portraits': {}}
        return data, {'Cache-Control': 'private, no-store'}
