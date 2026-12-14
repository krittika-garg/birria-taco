import runpy
import sys
from datetime import date
from unittest.mock import call, patch

import pytest

import places.load_venues as lv
from places.load import read_neighborhoods
from server.meetup import _place_key

# A 10 x 10 square with a 2 x 2 hole, and a separate 1 x 1 square.
SQUARE = [[0, 0], [10, 0], [10, 10], [0, 10], [0, 0]]
HOLE = [[4, 4], [6, 4], [6, 6], [4, 6], [4, 4]]
ISLAND = [[20, 0], [21, 0], [21, 1], [20, 1], [20, 0]]
FEATURES = [{
    'properties': {'name': 'Squareville', 'borough': 'Queens',
                   'code': 'QN0001', 'residential': True},
    'geometry': {'type': 'MultiPolygon',
                 'coordinates': [[SQUARE, HOLE], [ISLAND]]},
}]


def row(camis='1', dba='TACO SPOT', day='2025-01-02', lat='5',
        lon='1', **fields):
    return {'camis': camis, 'dba': dba, 'boro': 'Queens', 'building': '1',
            'street': 'MAIN STREET', 'zipcode': '11354',
            'cuisine_description': 'Tex-Mex', 'latitude': lat,
            'longitude': lon, 'inspection_date': day, **fields}


@pytest.mark.parametrize('name', [
    "Joe's Pizza", '  BIRRIA   Corner ', 'Café\tTacos', 'STRASSE ß',
    'x'])
def test_name_key_matches_place_key(name):
    assert lv.name_key(name) == _place_key({'name': name})[0]
    assert lv.name_key(name) == ' '.join(name.split()).casefold()


def test_display_name_uses_capwords():
    assert lv.display_name("JOE'S PIZZA") == "Joe's Pizza"
    # str.title would capitalize after the apostrophe.
    assert "JOE'S PIZZA".title() == "Joe'S Pizza"
    assert lv.display_name('  THAI   BASIL ') == 'Thai Basil'


@pytest.mark.parametrize('day, expected', [
    (date(2026, 12, 13), date(2023, 12, 13)),
    (date(2024, 2, 29), date(2021, 2, 28)),
])
def test_years_before(day, expected):
    assert lv.years_before(day, 3) == expected


@pytest.mark.parametrize('text, expected', [
    ('2025-06-11T00:00:00.000', date(2025, 6, 11)),
    ('2025-06-11', date(2025, 6, 11)),
    ('', None), (None, None), ('soon', None),
])
def test_inspection_day(text, expected):
    assert lv.inspection_day(text) == expected


@pytest.mark.parametrize('lat, lon, expected', [
    ('40.7', '-74', {'type': 'Point', 'coordinates': [-74.0, 40.7]}),
    ('0', '-74', None), ('40.7', '0', None), ('0.0', '0.0', None),
    ('', '', None), (None, None, None), ('91', '-74', None),
    ('nan', '-74', None),
])
def test_row_point(lat, lon, expected):
    assert lv.row_point({'latitude': lat, 'longitude': lon}) == expected


def test_row_point_without_columns():
    assert lv.row_point({}) is None


def test_latest_rows_dedupes_by_camis_keeping_latest():
    rows = [row('2', 'NEWER', '2025-03-01'), row('1', day='2024-01-01'),
            row('2', 'OLDER', '2024-03-01'),
            row('2', 'NEWEST BUT UNMAPPED', '2025-09-01', lat='0')]
    kept = lv.latest_rows(rows)
    assert [(r['camis'], r['dba']) for r in kept] == [
        ('1', 'TACO SPOT'), ('2', 'NEWER')]


def test_latest_rows_drops_unusable_rows():
    rows = [row(camis=''), row(camis=None), row(day=''), row(day=None),
            row(lat=''), row(lon='0'), row('9')]
    assert [r['camis'] for r in lv.latest_rows(rows)] == ['9']


def test_latest_rows_cutoff():
    rows = [row('1', day='2023-12-12'), row('2', day='2023-12-13'),
            row('3', day='2020-01-01'), row('3', day='2024-05-05')]
    kept = lv.latest_rows(rows, cutoff=date(2023, 12, 13))
    assert [r['camis'] for r in kept] == ['2', '3']


@pytest.mark.parametrize('x, y, inside', [
    (1, 1, True), (5, 5, False), (11, 5, False), (5, -1, False),
    (20.5, 0.5, True), (3.9, 5, True),
])
def test_in_multipolygon(x, y, inside):
    coordinates = FEATURES[0]['geometry']['coordinates']
    assert lv.in_multipolygon(x, y, coordinates) is inside


def test_in_ring_edges():
    assert lv.in_ring(5, 5, SQUARE)
    assert not lv.in_ring(-1, 5, SQUARE)


def test_neighborhood_at():
    index = lv.neighborhood_index(FEATURES)
    expected = {'name': 'Squareville', 'borough': 'Queens',
                'code': 'QN0001'}
    assert lv.neighborhood_at(index, 1, 1) == expected
    assert lv.neighborhood_at(index, 20.5, 0.5) == expected
    # Inside the bounding box but in the hole, and outside the box.
    assert lv.neighborhood_at(index, 5, 5) is None
    assert lv.neighborhood_at(index, 15, 5) is None
    # Callers get their own copy.
    lv.neighborhood_at(index, 1, 1)['code'] = 'changed'
    assert lv.neighborhood_at(index, 1, 1)['code'] == 'QN0001'


@pytest.mark.parametrize('fields, expected', [
    ({}, '1 Main Street, Queens, NY 11354'),
    ({'building': '', 'zipcode': ''}, 'Main Street, Queens, NY'),
    ({'building': None, 'street': None, 'boro': None, 'zipcode': None},
     'NY'),
    ({'street': 'EAST   20 STREET', 'boro': ' '},
     '1 East 20 Street, NY 11354'),
])
def test_address(fields, expected):
    assert lv.address(row(**fields)) == expected


def test_venue_doc():
    doc = lv.venue_doc(row(' 7 ', "JOE'S  TACOS", '2025-01-02T00:00:00'),
                       lv.neighborhood_index(FEATURES))
    assert doc == {
        '_id': 'dohmh-7',
        'name': "Joe's Tacos",
        'name_key': "joe's tacos",
        'location': {'type': 'Point', 'coordinates': [1.0, 5.0]},
        'neighborhood': {'name': 'Squareville', 'borough': 'Queens',
                         'code': 'QN0001'},
        'cuisine': 'Mexican',
        'address': '1 Main Street, Queens, NY 11354',
        'last_inspection': '2025-01-02',
        'source': {'dataset': '43nn-pn8j', 'camis': '7'},
    }


def test_venue_doc_outside_every_neighborhood():
    doc = lv.venue_doc(row(lat='50', lon='50', cuisine_description='Other'),
                       lv.neighborhood_index(FEATURES))
    assert doc['neighborhood'] is None and doc['cuisine'] is None


def test_build_venues_from_the_fixture():
    venues = lv.build_venues(lv.read_csv(lv.FIXTURE_CSV),
                             read_neighborhoods()[lv.NYC_ID])
    by_id = {v['_id']: v for v in venues}
    # Duplicate CAMIS rows collapse; unmapped and undated rows go.
    assert len(venues) == 9
    assert sorted(by_id) == [f'dohmh-9000000{i}' for i in range(1, 10)]
    assert by_id['dohmh-90000001']['last_inspection'] == '2025-06-11'
    joes = by_id['dohmh-90000002']
    assert (joes['name'], joes['neighborhood']['code']) == (
        "Joe's Pizza", 'MN0203')
    # Two branches with one name in one neighborhood: the known
    # limitation is that they share a place key.
    spots = [by_id['dohmh-90000004'], by_id['dohmh-90000005']]
    assert len({_place_key(v) for v in spots}) == 1
    assert by_id['dohmh-90000009']['neighborhood'] is None
    assert [v['cuisine'] for v in venues] == [
        'Mexican', 'Pizza', 'Thai', 'Mexican', 'Mexican', 'Vietnamese',
        'Bakery', 'Cafe', 'American']


def test_build_venues_with_cutoff():
    rows = [row('1', day='2020-01-01'), row('2', day='2025-01-01')]
    venues = lv.build_venues(rows, FEATURES, cutoff=date(2023, 1, 1))
    assert [v['_id'] for v in venues] == ['dohmh-2']


@patch('data.db_connect.upsert_many', autospec=True)
@patch('data.db_connect.create_index', autospec=True)
def test_save_venues(create_index, upsert_many):
    venues = lv.build_venues([row('1'), row('2')], FEATURES)
    result = lv.save_venues(venues, db='testDB')
    assert result is upsert_many.return_value
    assert create_index.call_args_list == [
        call('venues', [('location', '2dsphere')], db='testDB'),
        call('venues', [('source.camis', 1)], unique=True, db='testDB'),
        call('venues', [('neighborhood.code', 1)], db='testDB'),
        call('venues', [('name_key', 1)], db='testDB'),
    ]
    (collection, pairs), kwargs = upsert_many.call_args
    assert (collection, kwargs) == ('venues', {'db': 'testDB'})
    assert [filters for filters, _ in pairs] == [
        {'_id': 'dohmh-1'}, {'_id': 'dohmh-2'}]
    assert all('_id' not in fields and fields['name'] == 'Taco Spot'
               for _, fields in pairs)


def test_main_loads_the_given_csv(monkeypatch, capsys):
    saved = []
    monkeypatch.setattr(lv, 'save_venues', saved.append)
    lv.main([lv.FIXTURE_CSV])
    assert len(saved[0]) == 9
    assert capsys.readouterr().out == 'Imported 9 venues.\n'


def test_main_skips_a_missing_csv(monkeypatch, capsys, tmp_path):
    missing = str(tmp_path / 'venues.csv')
    monkeypatch.setattr(lv, 'VENUES_CSV', missing)
    monkeypatch.setattr(lv, 'save_venues', pytest.fail)
    lv.main()
    out = capsys.readouterr().out
    assert out.startswith(f'{missing} not found, so no venues were loaded')
    assert 'python places/fetch_dohmh.py' in out


def test_runs_as_a_script(monkeypatch, capsys, tmp_path):
    missing = str(tmp_path / 'none.csv')
    monkeypatch.setattr(sys, 'argv', ['load_venues.py', missing])
    runpy.run_path(lv.__file__, run_name='__main__')
    assert 'no venues were loaded' in capsys.readouterr().out
