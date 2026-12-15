from threading import Thread

import pytest

from server.cache import TTLCache

TTL = 60


class Clock:
    """A clock that only moves when told to."""
    def __init__(self):
        self.now = 1000.0

    def __call__(self):
        return self.now


class Loader:
    """Counts its calls; returns value."""
    def __init__(self, value='value'):
        self.value = value
        self.calls = 0

    def __call__(self):
        self.calls += 1
        return self.value


@pytest.fixture
def clock():
    return Clock()


@pytest.fixture
def cache(clock):
    return TTLCache(clock=clock)


def is_cached(cache, key):
    """Whether key is a hit. A miss loads None, which isn't kept."""
    return cache.get_or_load(key, lambda: None, TTL)[1]


def fill(cache, *keys):
    for key in keys:
        cache.get_or_load(key, Loader(key), TTL)


def test_miss_then_hit(cache):
    load = Loader()
    assert cache.get_or_load('k', load, TTL) == ('value', False)
    assert cache.get_or_load('k', load, TTL) == ('value', True)
    assert load.calls == 1
    assert cache.stats() == {'hits': 1, 'misses': 1, 'size': 1}


def test_expires_after_ttl(cache, clock):
    load = Loader()
    cache.get_or_load('k', load, TTL)
    clock.now += TTL - 1
    assert cache.get_or_load('k', load, TTL)[1] is True
    # A hit doesn't extend the time to live.
    clock.now += 1
    load.value = 'new'
    assert cache.get_or_load('k', load, TTL) == ('new', False)
    assert load.calls == 2


def test_each_entry_has_its_own_ttl(cache, clock):
    cache.get_or_load('short', Loader(), 10)
    cache.get_or_load('long', Loader(), 100)
    clock.now += 50
    assert not is_cached(cache, 'short')
    assert is_cached(cache, 'long')


def test_ttl_starts_when_the_load_finishes(cache, clock):
    def slow():
        clock.now += 30
        return 'value'

    cache.get_or_load('k', slow, TTL)
    clock.now += TTL - 1
    assert is_cached(cache, 'k')


def test_evicts_least_recently_used(clock):
    cache = TTLCache(max_size=2, clock=clock)
    fill(cache, 'a', 'b')
    assert is_cached(cache, 'a')  # b is now the least recently used
    fill(cache, 'c')
    assert cache.stats()['size'] == 2
    assert is_cached(cache, 'a')
    assert is_cached(cache, 'c')
    assert not is_cached(cache, 'b')


def test_invalidate_exact_key(cache):
    fill(cache, 'venue:1', 'venue:10')
    cache.invalidate('venue:1')
    assert not is_cached(cache, 'venue:1')
    assert is_cached(cache, 'venue:10')
    cache.invalidate('missing')  # no error


def test_invalidate_prefix(cache):
    fill(cache, 'venue:1', 'venue:2', 'states')
    cache.invalidate('venue:')
    assert not is_cached(cache, 'venue:1')
    assert not is_cached(cache, 'venue:2')
    assert is_cached(cache, 'states')


def test_clear_drops_entries_and_counts(cache):
    fill(cache, 'a', 'a')
    cache.clear()
    assert cache.stats() == {'hits': 0, 'misses': 0, 'size': 0}
    assert not is_cached(cache, 'a')


def test_callers_get_isolated_copies(cache):
    def load():
        return [{'name': 'NY', 'at': [1, 2]}]

    # Neither the first (loaded) result nor a later (cached) one is
    # shared with the cache, at any depth.
    for _ in range(3):
        value, _ = cache.get_or_load('k', load, TTL)
        assert value == load()
        value[0].pop('name')
        value[0]['at'].append(3)
        value.append('junk')


@pytest.mark.parametrize('nothing', [None, [], {}])
def test_empty_results_are_not_cached(cache, nothing):
    load = Loader(nothing)
    assert cache.get_or_load('k', load, TTL) == (nothing, False)
    load.value = ['loaded later']
    assert cache.get_or_load('k', load, TTL) == (['loaded later'], False)
    assert cache.stats() == {'hits': 0, 'misses': 2, 'size': 1}


def test_a_failed_load_is_not_cached(cache):
    def fail():
        raise RuntimeError('database down')

    with pytest.raises(RuntimeError):
        cache.get_or_load('k', fail, TTL)
    assert cache.get_or_load('k', Loader(), TTL) == ('value', False)


def test_threads_share_it_safely():
    cache = TTLCache(max_size=5)
    errors = []

    def work():
        try:
            for i in range(500):
                key = str(i % 10)
                assert cache.get_or_load(key, lambda: key, TTL)[0] == key
        except Exception as error:  # pragma: no cover
            errors.append(error)

    threads = [Thread(target=work) for _ in range(8)]
    for thread in threads:
        thread.start()
    for thread in threads:
        thread.join()
    stats = cache.stats()
    assert not errors
    assert stats['hits'] + stats['misses'] == 8 * 500
    assert stats['size'] <= 5


def test_a_slow_load_does_not_block_other_keys(cache):
    fill(cache, 'other')

    def slow():
        # Would deadlock if the lock were held while loading.
        assert is_cached(cache, 'other')
        return 'value'

    assert cache.get_or_load('k', slow, TTL) == ('value', False)
