"""
A small in-memory TTL cache, for data that is read often and rarely
changes. No dependencies beyond the standard library.
"""
from collections import OrderedDict
from copy import deepcopy
from threading import Lock
from time import monotonic


class TTLCache:
    """
    Values by string key, each kept for its own time to live. With
    max_size, the least recently used entry is dropped to make room.

    Callers always get copies, so changing a result can't corrupt the
    cache. clock returns seconds; tests pass a fake one.
    """
    def __init__(self, max_size=None, clock=monotonic):
        self._max_size = max_size
        self._clock = clock
        self._entries = OrderedDict()  # key: (expires_at, value)
        self._lock = Lock()
        self._hits = 0
        self._misses = 0

    def get_or_load(self, key, loader, ttl):
        """
        Return (value, hit): the cached value for key, or else loader()'s
        result, cached for ttl seconds. None and empty results are never
        cached, so data loaded later shows up on the next call.
        """
        with self._lock:
            entry = self._entries.get(key)
            if entry is not None and self._clock() < entry[0]:
                self._entries.move_to_end(key)
                self._hits += 1
            else:
                self._entries.pop(key, None)
                self._misses += 1
                entry = None
        if entry is not None:
            # Stored values are never changed, so copy without the lock.
            return deepcopy(entry[1]), True

        # Not under the lock: a slow load must not block other requests.
        # Two threads missing together both load, which is harmless.
        value = loader()
        if value:
            stored = deepcopy(value)
            with self._lock:
                self._entries[key] = (self._clock() + ttl, stored)
                self._entries.move_to_end(key)
                if (self._max_size is not None
                        and len(self._entries) > self._max_size):
                    self._entries.popitem(last=False)
        return value, False

    def invalidate(self, key_or_prefix):
        """
        Drop one key or, given a prefix ending in ':' (e.g. 'venue:'),
        every key that starts with it.
        """
        with self._lock:
            if key_or_prefix.endswith(':'):
                for key in [k for k in self._entries
                            if k.startswith(key_or_prefix)]:
                    del self._entries[key]
            else:
                self._entries.pop(key_or_prefix, None)

    def clear(self):
        """Drop every entry and reset the counts."""
        with self._lock:
            self._entries.clear()
            self._hits = self._misses = 0

    def stats(self):
        """
        {'hits', 'misses', 'size'}. size can include expired entries,
        which are dropped when next asked for.
        """
        with self._lock:
            return {'hits': self._hits, 'misses': self._misses,
                    'size': len(self._entries)}
