import json

import pytest

import scripts.coverage_summary as cs

TOTALS = {'covered_lines': 90, 'num_statements': 100,
          'covered_branches': 8, 'num_branches': 10,
          'percent_covered': 89.16}


def _write_report(directory, name, totals=TOTALS):
    folder = directory / name
    folder.mkdir()
    (folder / 'coverage.json').write_text(json.dumps({'totals': totals}))


@pytest.mark.parametrize('name, expected', [
    ('coverage-server-py3.14', ('server', '3.14')),
    ('coverage-data-py3.13', ('data', '3.13')),
    ('openapi', None),
    ('coverage-server', None),
])
def test_parse_artifact_name(name, expected):
    assert cs.parse_artifact_name(name) == expected


def test_format_row():
    row = cs.format_row('server', '3.14', TOTALS)
    assert row == '| server | 3.14 | 90/100 | 8/10 | 89.2% |\n'


def test_format_row_without_branch_data():
    totals = {'covered_lines': 1, 'num_statements': 1,
              'percent_covered': 100}
    assert '| 0/0 |' in cs.format_row('x', '3.13', totals)


def test_collect_sorts_and_ignores_other_artifacts(tmp_path):
    _write_report(tmp_path, 'coverage-states-py3.14')
    _write_report(tmp_path, 'coverage-data-py3.14')
    _write_report(tmp_path, 'coverage-data-py3.13')
    _write_report(tmp_path, 'something-else')

    rows = cs.collect(tmp_path)

    assert [(pkg, py) for pkg, py, _ in rows] == [
        ('data', '3.13'), ('data', '3.14'), ('states', '3.14')]


def test_build_table_empty():
    assert 'No coverage reports' in cs.build_table([])


def test_build_table_has_header_and_rows():
    table = cs.build_table([('server', '3.14', TOTALS)])
    assert table.startswith('## Unit test coverage')
    assert '| Package | Python |' in table
    assert '| server | 3.14 |' in table


def test_main_prints_table(tmp_path, capsys):
    _write_report(tmp_path, 'coverage-server-py3.14')
    assert cs.main([str(tmp_path)]) == 0
    assert '| server | 3.14 |' in capsys.readouterr().out


def test_main_appends_to_file(tmp_path):
    _write_report(tmp_path, 'coverage-server-py3.14')
    out = tmp_path / 'summary.md'
    out.write_text('existing\n')

    cs.main([str(tmp_path), '--out', str(out)])

    text = out.read_text()
    assert text.startswith('existing\n')
    assert '| server | 3.14 |' in text
