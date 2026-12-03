"""Recent restaurant rankings from the users you follow."""

from flask import g
from flask_restx import Namespace, Resource

import data.db_connect as dbc
from server.rankings import RANKINGS_COLLECT
from security.jwt_auth import login_required
from server.follows import following_usernames

ns = Namespace('feed', path='/')

FEED_EP = '/feed'
FEED_LIMIT = 20


def get_followed_rankings(following):
    """Collect ranking entries from followed users."""
    rankings = dbc.read(
        RANKINGS_COLLECT,
        no_id=False,
        filt={'_id': {'$in': following}},
    )
    entries = []
    for ranking in rankings:
        for entry in ranking['ordered']:
            entries.append({**entry, 'user': ranking['_id']})
    return entries


@ns.route(FEED_EP)
class FriendsFeed(Resource):
    method_decorators = [login_required]

    def get(self):
        """Return the latest restaurant rankings from users you follow."""
        following = following_usernames(g.current_user)
        if not following:
            return {'feed': []}
        return {'feed': []}
