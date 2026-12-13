import csv
import io
import json
import runpy
import sys
import urllib.parse
import urllib.request
from contextlib import contextmanager
from datetime import date

import pytest

import places.fetch_dohmh as fetch
import places.load_venues as lv


def api_row(camis, day, dba='TACO SPOT', lat='40.758', **extra):
    """A row as Socrata's JSON API returns it."""
    return {'camis': camis, 'dba': dba, 'boro': 'Manhattan',
            'building': '1501', 'street': 'BROADWAY', 'zipcode': '10036',
            'cuisine_description': 'Tex-Mex', 'latitude': lat,
            'longitude': '-73.9855', 'inspection_date': f'{day}T00:00:00.000',
            'violation_code': '10F', **extra}


class FakeApi:
    """Serves pages in order and remembers what was asked."""
    def __init__(self, *pages):
        self.pages = list(pages)
        self.calls = []

    @contextmanager
    def __call__(self, url, timeout):
        self.calls.append((url, timeout))
        yield io.BytesIO(json.dumps(self.pages.pop(0)).encode())


def query(url):
    assert url.startswith(fetch.SOURCE_URL + '?')
    return {k: v[0] for k, v in urllib.parse.parse_qs(
        urllib.parse.urlsplit(url).query).items()}


def test_page_url():
    assert query(fetch.page_url(date(2023, 12, 13), 100)) == {
        '$select': ','.join(lv.COLUMNS),
        '$where': "inspection_date >= '2023-12-13'",
        '$order': ':id',
        '$limit': str(fetch.PAGE_SIZE),
        '$offset': '100',
    }
    assert fetch.SOURCE_URL == (
        'https://data.cityofnewyork.us/resource/43nn-pn8j.json')


@pytest.mark.parametrize('pages', [
    ([1, 2], [3]),
    ([1, 2], [3, 4], []),
])
def test_fetch_rows_pages_until_a_short_page(monkeypatch, pages):
    monkeypatch.setattr(fetch, 'PAGE_SIZE', 2)
    api = FakeApi(*pages)
    rows = fetch.fetch_rows(date(2023, 12, 13), opener=api)
    assert rows == [n for page in pages for n in page]
    assert [query(url)['$offset'] for url, _ in api.calls] == [
        str(2 * i) for i in range(len(pages))]
    assert {timeout for _, timeout in api.calls} == {120}


def test_trim():
    trimmed = fetch.trim({**api_row('1', '2025-01-02', dba=' TACOS '),
                          'zipcode': 10036, 'building': None})
    assert trimmed == {
        'camis': '1', 'dba': 'TACOS', 'boro': 'Manhattan', 'building': '',
        'street': 'BROADWAY', 'zipcode': '10036',
        'cuisine_description': 'Tex-Mex', 'latitude': '40.758',
        'longitude': '-73.9855', 'inspection_date': '2025-01-02'}


def test_trim_missing_columns():
    assert fetch.trim({}) == {col: '' for col in lv.COLUMNS}


def test_write_csv_makes_the_directory(tmp_path):
    out = tmp_path / 'new' / 'venues.csv'
    fetch.write_csv([fetch.trim(api_row('1', '2025-01-02'))], str(out))
    text = out.read_text()
    assert text.splitlines()[0] == ','.join(lv.COLUMNS)
    assert '\r' not in text
    assert lv.read_csv(str(out))[0]['inspection_date'] == '2025-01-02'


def test_main_keeps_each_restaurants_latest_recent_row(tmp_path, capsys):
    out = tmp_path / 'venues.csv'
    api = FakeApi([
        api_row('2', '2025-05-01', dba='NEWER NAME'),
        api_row('1', '2024-01-01'),
        api_row('2', '2024-05-01', dba='OLD NAME'),
        api_row('3', '2025-01-01', lat='0'),
    ])
    fetch.main([str(out)], today=date(2026, 12, 13), opener=api)
    assert query(api.calls[0][0])['$where'] == (
        "inspection_date >= '2023-12-13'")
    with open(out, newline='') as f:
        rows = list(csv.DictReader(f))
    assert [(r['camis'], r['dba'], r['inspection_date']) for r in rows] == [
        ('1', 'TACO SPOT', '2024-01-01'), ('2', 'NEWER NAME', '2025-05-01')]
    message = capsys.readouterr().out
    assert message.startswith(
        f'Saved 2 restaurants inspected since 2023-12-13 to {out} (')
    assert f'({out.stat().st_size} bytes)' in message
    # What fetch writes, load_venues reads.
    assert len(lv.build_venues(lv.read_csv(str(out)), [])) == 2


def test_main_defaults(monkeypatch, tmp_path, capsys):
    out = tmp_path / 'venues.csv'
    monkeypatch.setattr(fetch, 'VENUES_CSV', str(out))
    today = date.today().isoformat()
    fetch.main(opener=FakeApi([api_row('1', today)]))
    assert lv.read_csv(str(out))[0]['inspection_date'] == today


def test_runs_as_a_script(monkeypatch, tmp_path, capsys):
    out = tmp_path / 'venues.csv'
    api = FakeApi([api_row('1', date.today().isoformat())])
    monkeypatch.setattr(urllib.request, 'urlopen', api)
    monkeypatch.setattr(sys, 'argv', ['fetch_dohmh.py', str(out)])
    runpy.run_path(fetch.__file__, run_name='__main__')
    assert len(api.calls) == 1
    assert 'Saved 1 restaurants' in capsys.readouterr().out
