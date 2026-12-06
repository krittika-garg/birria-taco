"""
Accounts: register, log in, refresh tokens and log out.
"""
from http import HTTPStatus

from flask import current_app, g, request, session
from flask_restx import Namespace, Resource, fields

import security.auth as auth
import security.refresh_tokens as refresh
from security.jwt_auth import login_required
from security.tokens import ACCESS_TOKEN_MINUTES, create_access_token
from server.docs import AUTH_UNAVAILABLE, UNAUTHORIZED

ns = Namespace('accounts', path='/')

MESSAGE = 'Message'
REGISTER_EP = '/register'
LOGIN_EP = '/login'
REFRESH_EP = '/refresh'
LOGOUT_EP = '/logout'
LOGOUT_ALL_EP = '/logout/all'

# These only document the request bodies in Swagger; the handlers validate.
CREDENTIALS = ns.model('Credentials', {
    'username': fields.String(required=True),
    'password': fields.String(required=True),
})
REFRESH_BODY = ns.model('RefreshBody', {
    'refresh_token': fields.String(required=True),
})
LOGOUT_BODY = ns.model('LogoutBody', {
    'refresh_token': fields.String(),
})
TOKENS = ('Logged in, as {access_token, refresh_token, token_type, '
          'expires_in}')


def _token_response(username, secret):
    return {
        'access_token': create_access_token(username, secret),
        'refresh_token': refresh.issue_refresh_token(username),
        'token_type': 'Bearer',
        'expires_in': ACCESS_TOKEN_MINUTES * 60,
    }


def _refresh_token():
    data = request.get_json(silent=True)
    token = data.get('refresh_token') if isinstance(data, dict) else None
    return token if isinstance(token, str) and token else None


def _credentials():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return None
    username, password = data.get('username'), data.get('password')
    if not (isinstance(username, str) and isinstance(password, str)
            and username and password):
        return None
    return username, password


@ns.route(REGISTER_EP)
class Register(Resource):
    @ns.expect(CREDENTIALS)
    @ns.doc(security=[])
    @ns.response(201, 'Registered. ' + TOKENS)
    @ns.response(400, 'username or password missing, or the username '
                 f'is not {auth.USERNAME_RULES}')
    @ns.response(409, 'username taken')
    @ns.response(503, AUTH_UNAVAILABLE)
    def post(self):
        """
        Create an account from JSON {username, password} and log it in;
        returns the same tokens as /login.
        """
        creds = _credentials()
        if not creds:
            return {MESSAGE: 'username and password required'}, \
                HTTPStatus.BAD_REQUEST
        # Only for new accounts; existing usernames can still log in.
        if not auth.valid_username(creds[0]):
            return {MESSAGE: f'username must be {auth.USERNAME_RULES}'}, \
                HTTPStatus.BAD_REQUEST
        # Checked first so a config problem doesn't leave an account
        # that was created but never logged in.
        secret = current_app.config.get('JWT_SECRET_KEY')
        if not secret:
            return {MESSAGE: 'Authentication unavailable'}, \
                HTTPStatus.SERVICE_UNAVAILABLE
        if not auth.register(*creds):
            return {MESSAGE: 'username taken'}, HTTPStatus.CONFLICT
        session.clear()
        return {MESSAGE: 'registered', **_token_response(creds[0], secret)}, \
            HTTPStatus.CREATED


@ns.route(LOGIN_EP)
class Login(Resource):
    @ns.expect(CREDENTIALS)
    @ns.doc(security=[])
    @ns.response(200, TOKENS)
    @ns.response(401, 'invalid credentials')
    @ns.response(503, AUTH_UNAVAILABLE)
    def post(self):
        """
        Log in with JSON {username, password}; returns access and refresh
        tokens.
        """
        creds = _credentials()
        if not creds or not auth.login(*creds):
            return {MESSAGE: 'invalid credentials'}, HTTPStatus.UNAUTHORIZED
        secret = current_app.config.get('JWT_SECRET_KEY')
        if not secret:
            return {MESSAGE: 'Authentication unavailable'}, \
                HTTPStatus.SERVICE_UNAVAILABLE
        session.clear()
        return _token_response(creds[0], secret)


@ns.route(REFRESH_EP)
class Refresh(Resource):
    @ns.expect(REFRESH_BODY)
    @ns.doc(security=[])
    @ns.response(200, 'New tokens; the old refresh token stops working. '
                 + TOKENS)
    @ns.response(401, 'Invalid, expired or already used refresh token')
    @ns.response(503, AUTH_UNAVAILABLE)
    def post(self):
        """
        Swap JSON {refresh_token} for new access and refresh tokens.
        The old refresh token stops working.
        """
        # Checked first so a config problem doesn't use up the token.
        secret = current_app.config.get('JWT_SECRET_KEY')
        if not secret:
            return {MESSAGE: 'Authentication unavailable'}, \
                HTTPStatus.SERVICE_UNAVAILABLE
        token = _refresh_token()
        username = refresh.redeem_refresh_token(token) if token else None
        if not username:
            return {MESSAGE: 'Invalid or expired refresh token'}, \
                HTTPStatus.UNAUTHORIZED
        return _token_response(username, secret)


@ns.route(LOGOUT_EP)
class Logout(Resource):
    @ns.expect(LOGOUT_BODY)
    @ns.doc(security=[])
    @ns.response(200, 'Logged out')
    def post(self):
        """
        Log out; JSON {refresh_token} revokes that token.
        """
        token = _refresh_token()
        if token:
            refresh.revoke_refresh_token(token)
        session.clear()
        return {MESSAGE: 'logged out'}


@ns.route(LOGOUT_ALL_EP)
class LogoutAll(Resource):
    method_decorators = [login_required]

    @ns.response(200, 'Logged out everywhere, as {Message, sessions_ended}')
    @ns.response(401, UNAUTHORIZED)
    @ns.response(503, AUTH_UNAVAILABLE)
    def post(self):
        """
        Log out on every device by revoking all of your refresh tokens.
        """
        ended = refresh.revoke_all_refresh_tokens(g.current_user)
        session.clear()
        return {MESSAGE: 'logged out everywhere', 'sessions_ended': ended}
