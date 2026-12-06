"""Recent restaurant rankings from the users you follow."""

from datetime import timezone

from flask import g
from flask_restx import Namespace, Resource

import data.db_connect as dbc
from security.jwt_auth import login_required
from server.docs import AUTH_UNAVAILABLE, UNAUTHORIZED
from server.follows import following_usernames
from server.rankings import RANKINGS_COLLECT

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
@ns.response(401, UNAUTHORIZED)
@ns.response(503, AUTH_UNAVAILABLE)
class FriendsFeed(Resource):
    method_decorators = [login_required]

    @ns.response(200, f'Up to {FEED_LIMIT} entries, newest first, each '
                 'with user, as {feed: [...]}')
    def get(self):
        """Return the latest restaurant rankings from users you follow."""
        following = following_usernames(g.current_user)
        if not following:
            return {'feed': []}

        entries = get_followed_rankings(following)
        entries.sort(key=lambda entry: entry['ranked_at'], reverse=True)
        entries = entries[:FEED_LIMIT]

        for entry in entries:
            entry['ranked_at'] = entry['ranked_at'].replace(
                tzinfo=timezone.utc).isoformat()

        return {'feed': entries}
