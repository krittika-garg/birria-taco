"""
Write the API's OpenAPI (Swagger 2.0) spec to a file.

Builds the app with create_app(), as the server does, but without a
database: index creation is skipped, and generating the spec doesn't
touch MongoDB.

Usage: python scripts/export_openapi.py OUT.json
"""
import argparse
import json
import sys
from unittest.mock import patch

HTTP_METHODS = ('get', 'put', 'post', 'delete', 'options', 'head', 'patch')


class SchemaError(RuntimeError):
    """Flask-RESTX could not render the spec."""


def build_app():
    """Return (app, api) from the real app factory, skipping DB setup."""
    with patch('data.db_connect.initialize_indexes'):
        from server.endpoints import api, create_app
        return create_app(), api


def build_schema():
    """Return the Swagger spec as a dict."""
    app, api = build_app()
    with app.test_request_context():
        schema = api.__schema__
    # Flask-RESTX swallows rendering errors and returns {'error': ...}.
    if 'error' in schema or 'paths' not in schema:
        raise SchemaError(f'Flask-RESTX could not render the spec: {schema}')
    return schema


def operations(schema):
    """
    {'METHOD /path': operation} for every operation in a spec. Path items
    can also hold shared 'parameters', which aren't operations.
    """
    return {f'{method.upper()} {path}': op
            for path, item in schema.get('paths', {}).items()
            for method, op in item.items() if method in HTTP_METHODS}


def to_json(schema):
    """Stable, diff-friendly JSON text for a spec."""
    return json.dumps(schema, indent=2, sort_keys=True) + '\n'


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[1])
    parser.add_argument('out', help='where to write the JSON spec')
    args = parser.parse_args(argv)
    schema = build_schema()
    with open(args.out, 'w', encoding='utf-8') as out:
        out.write(to_json(schema))
    print(f"Wrote {args.out}: {len(schema['paths'])} paths, "
          f'{len(operations(schema))} operations')
    return 0


if __name__ == '__main__':
    sys.exit(main())
