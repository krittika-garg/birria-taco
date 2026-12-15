"""
This is the file that creates our flask app and wires up each feature.
Each feature lives in its own module with its own Namespace; add new
features there and register them below, instead of growing this file.
The endpoint called `endpoints` will return all available endpoints.
"""
import os

from flask import Flask
from flask_restx import Resource, Api
from flask_cors import CORS

from server import (accounts, badges, caches, feed, follows, groups, health,
                    meetup, neighborhoods, notes, rankings, restaurants,
                    similarity, states, taste, venues, votes, wrapped)

app = Flask(__name__)
# Set SECRET_KEY in prod; the random fallback resets sessions on restart.
app.secret_key = os.environ.get('SECRET_KEY') or os.urandom(32)
app.config.update(SESSION_COOKIE_HTTPONLY=True, SESSION_COOKIE_SAMESITE='Lax')
app.config['JWT_SECRET_KEY'] = os.environ.get('JWT_SECRET_KEY')
CORS(app)
api = Api(app, security='Bearer', authorizations={
    'Bearer': {'type': 'apiKey', 'in': 'header', 'name': 'Authorization'},
})

for feature in (accounts, badges, caches, feed, follows, groups, health,
                meetup, neighborhoods, notes, rankings, restaurants,
                similarity, states, taste, venues, votes, wrapped):
    api.add_namespace(feature.ns)

ENDPOINT_EP = '/endpoints'
ENDPOINT_RESP = 'Available endpoints'
HELLO_EP = '/hello'
HELLO_RESP = 'hello'


@api.route(HELLO_EP)
class HelloWorld(Resource):
    """
    The purpose of the HelloWorld class is to have a simple test to see if the
    app is working at all.
    """
    @api.response(200, 'Always {hello: world}')
    def get(self):
        """
        A trivial endpoint to see if the server is running.
        """
        return {HELLO_RESP: 'world'}


@api.route(ENDPOINT_EP)
class Endpoints(Resource):
    """
    This class will serve as live, fetchable documentation of what endpoints
    are available in the system.
    """
    @api.response(200, 'Every URL rule, sorted, as '
                  '{"Available endpoints": [...]}')
    def get(self):
        """
        The `get()` method will return a sorted list of available endpoints.
        """
        endpoints = sorted(rule.rule for rule in api.app.url_map.iter_rules())
        return {"Available endpoints": endpoints}


def create_app():
    """Initialize database indexes before serving requests."""
    from data.db_connect import initialize_indexes

    initialize_indexes()
    return app
