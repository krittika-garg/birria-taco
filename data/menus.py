"""Add one optional menu snapshot per venue. Run with python -m data.menus."""
from data import db_connect as db

COLLECTION = 'venue_menus'
TEXT = {'bsonType': 'string', 'minLength': 1}
SCHEMA = {
    'bsonType': 'object',
    'required': ['_id', 'source_url', 'checked_on', 'items'],
    'additionalProperties': False,
    'properties': {
        '_id': TEXT,  # the existing venue id, including its location
        'source_url': {**TEXT, 'pattern': r'^https://[^/\s]+(/\S*)?$'},
        'checked_on': {**TEXT, 'pattern': r'^\d{4}-\d{2}-\d{2}$'},
        'items': {
            'bsonType': 'array', 'minItems': 1,
            'items': {
                'bsonType': 'object', 'required': ['name', 'section'],
                'additionalProperties': False,
                'properties': {
                    'name': TEXT, 'section': TEXT,
                    'price_cents': {'bsonType': 'int', 'minimum': 0},
                },
            },
        },
    },
}


def migrate():
    """The default unique _id index serves lookups. No backfill or seeds."""
    db.ensure_collection(COLLECTION, SCHEMA)


if __name__ == '__main__':
    migrate()
