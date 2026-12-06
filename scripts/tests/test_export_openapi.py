import json
from unittest.mock import patch

import pytest

import scripts.export_openapi as eo


def test_build_app_skips_database_setup():
    with patch('data.db_connect.connect_db') as connect:
        app, api = eo.build_app()
    connect.assert_not_called()
    assert api.app is app


def test_build_schema_is_swagger_with_paths():
    schema = eo.build_schema()
    assert schema['swagger'] == '2.0'
    assert '/states' in schema['paths']


def test_build_schema_raises_when_restx_cannot_render(monkeypatch):
    from server.endpoints import api

    # Api.__schema__ is a cached_property; this is what it caches when
    # Swagger rendering raises.
    monkeypatch.setattr(api, '__schema__', {'error': 'boom'})
    with pytest.raises(eo.SchemaError, match='boom'):
        eo.build_schema()


def test_operations_skips_path_level_parameters():
    schema = {'paths': {'/a/{x}': {
        'parameters': [{'name': 'x'}],
        'get': {'summary': 'A'},
        'delete': {'summary': 'Gone'},
    }}}
    assert sorted(eo.operations(schema)) == ['DELETE /a/{x}', 'GET /a/{x}']


def test_to_json_is_stable():
    assert eo.to_json({'b': 1, 'a': 2}) == '{\n  "a": 2,\n  "b": 1\n}\n'


def test_main_writes_spec(tmp_path, capsys):
    out = tmp_path / 'openapi.json'
    assert eo.main([str(out)]) == 0
    spec = json.loads(out.read_text())
    assert spec['paths']
    assert 'operations' in capsys.readouterr().out
