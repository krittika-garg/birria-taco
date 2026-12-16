import pytest

from server import caches


@pytest.fixture(autouse=True)
def fresh_caches():
    """Start and leave every test with empty RAM caches."""
    caches.clear_all()
    yield
    caches.clear_all()
