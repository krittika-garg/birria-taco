"""
Health check for uptime monitors, CI's smoke test and deploys.

GET /health answers even when MongoDB is down, with 503 instead of 200,
so a monitor can tell "app up, database down" from "app down".
"""
import os
from http import HTTPStatus

from flask_restx import Namespace, Resource, fields

import data.db_connect as dbc

ns = Namespace('health', path='/', description='Service health')

HEALTH_EP = '/health'
VERSION_ENV = 'APP_VERSION'
DEV_VERSION = 'dev'
OK = 'ok'
UNREACHABLE = 'unreachable'

HEALTH = ns.model('Health', {
    'status': fields.String(
        example=OK, description='Always ok: the app itself is answering'),
    'version': fields.String(
        example='3f9c2e1',
        description=f'Deployed git SHA, from {VERSION_ENV}, or '
                    f'{DEV_VERSION}'),
    'db': fields.String(enum=[OK, UNREACHABLE],
                        description='Whether MongoDB answered a ping'),
})


def app_version():
    """The deployed git SHA, or 'dev' when none was set."""
    return os.environ.get(VERSION_ENV) or DEV_VERSION


@ns.route(HEALTH_EP)
class Health(Resource):
    @ns.doc(security=[])
    @ns.response(200, 'The app and its database are up', HEALTH)
    @ns.response(503, 'The app is up but the database is unreachable',
                 HEALTH)
    def get(self):
        """
        Report whether the app and its database are up, and which
        version is running. Checks MongoDB with a ping that times out
        after a couple of seconds.
        """
        db_up = dbc.ping()
        body = {'status': OK, 'version': app_version(),
                'db': OK if db_up else UNREACHABLE}
        if not db_up:
            return body, HTTPStatus.SERVICE_UNAVAILABLE
        return body, HTTPStatus.OK
