"""
Shared Swagger response descriptions, so every module documents the
same situations the same way. Documentation only: nothing here changes
what a handler does.
"""

# security.jwt_auth.login_required returns these for every protected route.
UNAUTHORIZED = 'Missing, invalid or expired access token'
AUTH_UNAVAILABLE = 'The server has no JWT_SECRET_KEY configured'
