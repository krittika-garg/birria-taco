import json

import scripts.openapi_diff as od


def _spec(paths):
    return {'swagger': '2.0', 'paths': paths}


GET_STATES = {'summary': 'All states', 'responses': {'200': {}}}
BASE = _spec({
    '/states': {'get': GET_STATES},
    '/old': {'get': {'summary': 'Old', 'responses': {'200': {}}}},
    '/groups/{id}': {
        'parameters': [{'name': 'id', 'in': 'path'}],
        'get': {'summary': 'One group', 'responses': {'200': {}}},
    },
})
HEAD = _spec({
    '/states': {'get': {**GET_STATES,
                        'responses': {'200': {}, '404': {}}}},
    '/new': {'post': {'summary': 'New', 'responses': {'201': {}}}},
    '/groups/{id}': {
        'get': {'summary': 'One group', 'responses': {'200': {}},
                'parameters': [{'name': 'id', 'in': 'path'}]},
    },
})


def test_diff_finds_added_removed_and_changed():
    added, removed, changed = od.diff(BASE, HEAD)
    assert added == ['POST /new']
    assert removed == ['GET /old']
    assert changed == {'GET /states': ['responses 200 → 200, 404']}


def test_moving_path_params_is_not_a_change():
    _, _, changed = od.diff(BASE, HEAD)
    assert 'GET /groups/{id}' not in changed


def test_changes_reports_other_aspects():
    old = {'summary': 'a', 'responses': {'200': {'description': 'x'}}}
    new = {'summary': 'b', 'responses': {'200': {'description': 'y'}},
           'security': []}
    assert od.changes(old, new) == [
        'summary changed', 'responses changed', 'security changed']


def test_report_lists_sections():
    text = od.report(BASE, HEAD)
    assert '1 added, 1 removed, 1 changed.' in text
    assert '### Added\n- `POST /new`' in text
    assert '### Removed\n- `GET /old`' in text
    assert '- `GET /states`: responses 200 → 200, 404' in text


def test_report_without_changes():
    assert 'No endpoint changes.' in od.report(BASE, BASE)


def test_main_writes_report(tmp_path, capsys):
    base, head = tmp_path / 'base.json', tmp_path / 'head.json'
    base.write_text(json.dumps(BASE))
    head.write_text(json.dumps(HEAD))

    assert od.main([str(base), str(head)]) == 0
    assert '## API changes' in capsys.readouterr().out

    out = tmp_path / 'summary.md'
    od.main([str(base), str(head), '--out', str(out)])
    assert 'POST /new' in out.read_text()
