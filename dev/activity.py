"""Simulated arrivals in the disposable sandbox only."""
from base64 import b64encode
from functools import cache
from pathlib import Path
from time import time

from flask import g

from security.jwt_auth import login_required


# Fictional friends in the sandbox. Never copy a private restaurant note.
CAPTIONS = {
    ('sihan', 'dohmh-41358592'):
        'I owe Ren an apology about squash on pizza.',
    ('sihan', 'dohmh-50001546'):
        'I thought we could share the ramen. '
        'Maya split the matzoh ball with a chopstick and slid the smaller '
        'half my way. Next time we’re getting two bowls.',
    ('jonah', 'dohmh-40366132'): 'Dad still folds his slice.',
    ('ren', 'dohmh-50155808'):
        'I took the ferry to Red Hook for a walk and left with half a '
        'pound of brisket. Ate most of it on the ride back. Somebody remind '
        'me to bring napkins next time.',
    ('maya', 'dohmh-50109190'): 'Missed my train. Got a cheeseburger.',
    ('sihan', 'dohmh-50070905'): 'I kept a piece of bread for the last of the dip.',
}


def sample_captions(feed, saved):
    for row in feed:
        rid = row['restaurant_id']
        venue = saved[rid]
        text = CAPTIONS.get((row['user'], venue))
        if text:
            yield venue, dict(user=row['user'], restaurantId=rid,
                              rankedAt=row['ranked_at'], bucket=row['bucket'],
                              text=text)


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

        # Simulate a conversation on a real published ranking. The app stores
        # only the signed-in diner's additions, never these diners' words.
        def message(key, minutes, author, text, likes=0, parent=None):
            return dict(id=key, author=author, text=text, likes=likes,
                        at=start - minutes * 60000, parent=parent)

        comments = [
            message('table', 1, 'maya', 'Could we get a table for six?', 2),
            message('order', 7, 'ren', 'That dosa is bigger than the plate.', 4),
            message('chutney', 4, 'sihan', 'The coconut chutney is my favorite.',
                    parent='order'),
            message('share', 5, 'jonah', 'One each, please.', 1, 'order'),
            message('dosa', 6, 'maya', 'I tried to share it once.', 2, 'order'),
            message('dessert', 23, 'jonah', 'Did you save room for dessert?'),
        ]
        comment = dict(id='maya:table', user='maya', kind='comment',
                       time=comments[0]['at'], read=False,
                       ranking=rankings['dani', '50050375'],
                       commentId='table', comments=comments)
        return dict(incoming=[
            comment,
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
