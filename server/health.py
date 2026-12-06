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
# rebuild.sh writes the deployed SHA here (gitignored): PythonAnywhere's
# WSGI process doesn't see variables set during a deploy, but it can
# read a file in the project folder.
VERSION_FILE = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    'APP_VERSION')
OK = 'ok'
UNREACHABLE = 'unreachable'

HEALTH = ns.model('Health', {
    'status': fields.String(
        example=OK, description='Always ok: the app itself is answering'),
    'version': fields.String(
        example='3f9c2e1',
        description=f'Deployed git SHA, from the {VERSION_ENV} variable '
                    f'or file, else {DEV_VERSION}'),
    'db': fields.String(enum=[OK, UNREACHABLE],
                        description='Whether MongoDB answered a ping'),
})


def read_version_file(path=VERSION_FILE):
    """The first line of the version file, or None if there isn't one."""
    try:
        with open(path, encoding='utf-8') as version:
            return version.readline().strip() or None
    except OSError:
        return None


# Read once at startup; a deploy reloads the app, which reads it again.
FILE_VERSION = read_version_file()


def app_version():
    """
    The deployed git SHA: APP_VERSION from the environment, else the
    version file, else 'dev'.
    """
    return os.environ.get(VERSION_ENV) or FILE_VERSION or DEV_VERSION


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
