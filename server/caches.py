"""
The app's RAM caches for reference data, the X-Cache response header,
and GET /cache/stats.

Freshness: only the loader scripts (states/load.py, places/load.py,
places/load_venues.py) write this data, and they run as separate
processes, so they can't invalidate the copy in a web worker's memory.
The TTLs below bound how stale it can get instead. To serve newly loaded
data at once, restart or reload the web app.
"""
from flask import after_this_request
from flask_restx import Namespace, Resource, fields

from server.cache import TTLCache

ns = Namespace('cache', path='/', description='RAM cache')

CACHE_STATS_EP = '/cache/stats'
X_CACHE = 'X-Cache'
HIT, MISS = 'hit', 'miss'
# For @ns.response(headers=...).
X_CACHE_DOC = {X_CACHE: f'{HIT} if the data came from RAM, else {MISS}'}

REFERENCE_TTL = 60 * 60
VENUE_TTL = 10 * 60
MAX_VENUES = 5000

# Whole collections, one entry each.
reference = TTLCache()
# Single venues by id, bounded because the catalog has about 26,000.
venues = TTLCache(max_size=MAX_VENUES)

CACHES = {'reference': reference, 'venues': venues}


def cached(cache, key, loader, ttl):
    """
    cache.get_or_load's value, reporting hit or miss in the current
    response's X-Cache header.
    """
    value, hit = cache.get_or_load(key, loader, ttl)

    @after_this_request
    def add_header(response):
        response.headers[X_CACHE] = HIT if hit else MISS
        return response

    return value


def clear_all():
    """Empty every cache, for tests."""
    for cache in CACHES.values():
        cache.clear()


COUNTS = ns.model('CacheCounts', {
    'hits': fields.Integer(description='Reads answered from RAM'),
    'misses': fields.Integer(description='Reads that went to MongoDB'),
    'size': fields.Integer(description='Entries held now'),
})
STATS = ns.model('CacheStats', {
    'reference': fields.Nested(
        COUNTS, description='The states and neighborhoods lists'),
    'venues': fields.Nested(
        COUNTS, description=f'Venues by id, at most {MAX_VENUES}'),
})


@ns.route(CACHE_STATS_EP)
class CacheStats(Resource):
    @ns.doc(security=[])
    @ns.response(200, 'Counts for each cache', STATS)
    def get(self):
        """
        Return the RAM caches' hits, misses and sizes since this server
        process started. Each worker process has its own caches, so
        repeated calls can report different workers.
        """
        return {name: cache.stats() for name, cache in CACHES.items()}
