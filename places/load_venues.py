#!/usr/bin/env python3
"""
Load the shared restaurant catalog into the venues collection (places
is taken by the place hierarchy).

The source is NYC's DOHMH Restaurant Inspection Results (NYC Open Data,
Socrata dataset 43nn-pn8j). places/fetch_dohmh.py downloads it and saves
raw_data/venues.csv, one row per restaurant (CAMIS), keeping only the
columns in COLUMNS. This module turns those rows into venue documents,
tags each with the NYC neighborhood whose boundary contains it (the same
boundaries places/load.py loads) and upserts them by a stable _id, so a
reload updates venues in place and restaurants keep their venue_id.

Nothing here touches the network: make seed and the tests load CSVs.

Known limitation: restaurants are matched across users by name and
neighborhood (server.meetup._place_key), and name_key uses the same
normalization, so two venues with the same name in one neighborhood
(two branches of a chain) still count as one place there.
"""

import csv
import os
import sys
from datetime import date
from string import capwords

import data.db_connect as dbc
from places.load import geo_point, read_neighborhoods
from server.cuisines import normalize_cuisine
from server.neighborhoods import collapse_whitespace

VENUES_COLLECT = 'venues'
DATASET = '43nn-pn8j'
NYC_ID = 'us-ny-new-york-city'
ID_PREFIX = 'dohmh-'
MAX_AGE_YEARS = 3

# The columns fetch_dohmh.py keeps, in CSV order.
COLUMNS = ('camis', 'dba', 'boro', 'building', 'street', 'zipcode',
           'cuisine_description', 'latitude', 'longitude',
           'inspection_date')

HERE = os.path.dirname(os.path.abspath(__file__))
VENUES_CSV = os.path.join(HERE, 'raw_data', 'venues.csv')
# A small hand-made sample, for the unit and end-to-end tests.
FIXTURE_CSV = os.path.join(HERE, 'tests', 'venues_fixture.csv')


def name_key(name):
    """
    The name restaurants are matched by: whitespace collapsed and case
    folded, exactly as server.meetup._place_key does it.
    """
    return collapse_whitespace(name).casefold()


def display_name(dba):
    """
    Title-case an all-caps DOHMH name. string.capwords keeps the letter
    after an apostrophe lowercase: "JOE'S PIZZA" -> "Joe's Pizza".
    """
    return capwords(dba)


def years_before(day, years):
    """The same calendar day years earlier; Feb 29 becomes Feb 28."""
    try:
        return day.replace(year=day.year - years)
    except ValueError:
        return day.replace(year=day.year - years, day=28)


def inspection_day(text):
    """The date from a DOHMH inspection_date, or None if it has none."""
    try:
        return date.fromisoformat((text or '')[:10])
    except ValueError:
        return None


def row_point(row):
    """
    Return the row's GeoJSON point, or None when its latitude or
    longitude is missing, 0 (DOHMH's "not geocoded") or out of range.
    """
    try:
        lat, lon = float(row['latitude']), float(row['longitude'])
        if lat == 0 or lon == 0:
            return None
        return geo_point(lat, lon)
    except (KeyError, TypeError, ValueError):
        return None


def latest_rows(rows, cutoff=None):
    """
    Keep one row per CAMIS, its latest inspection, from rows with a
    usable location. With cutoff, drop restaurants whose latest
    inspection is before it. Returns the rows sorted by CAMIS.
    """
    latest = {}
    for row in rows:
        camis = (row.get('camis') or '').strip()
        day = inspection_day(row.get('inspection_date'))
        if not camis or day is None or row_point(row) is None:
            continue
        kept = latest.get(camis)
        if kept is None or day > kept[0]:
            latest[camis] = (day, row)
    return [row for camis, (day, row) in sorted(latest.items())
            if cutoff is None or day >= cutoff]


def _bbox(coordinates):
    """(min lon, min lat, max lon, max lat) of MultiPolygon coordinates."""
    points = [p for polygon in coordinates for p in polygon[0]]
    return (min(x for x, _ in points), min(y for _, y in points),
            max(x for x, _ in points), max(y for _, y in points))


def in_ring(x, y, ring):
    """Ray casting: is (x, y) inside the closed ring?"""
    inside = False
    for (x0, y0), (x1, y1) in zip(ring, ring[1:]):
        if (y0 > y) != (y1 > y) and x < x0 + (y - y0) * (x1 - x0) / (y1 - y0):
            inside = not inside
    return inside


def in_multipolygon(x, y, coordinates):
    """Is (x, y) inside a polygon's outer ring and none of its holes?"""
    return any(in_ring(x, y, polygon[0])
               and not any(in_ring(x, y, hole) for hole in polygon[1:])
               for polygon in coordinates)


def neighborhood_index(features):
    """
    Prepare GeoJSON neighborhood features for neighborhood_at:
    [(bbox, coordinates, {name, borough, code})].
    """
    index = []
    for feature in features:
        coordinates = feature['geometry']['coordinates']
        props = {key: feature['properties'][key]
                 for key in ('name', 'borough', 'code')}
        index.append((_bbox(coordinates), coordinates, props))
    return index


def neighborhood_at(index, lon, lat):
    """
    The {name, borough, code} of the neighborhood containing lon, lat,
    or None. Treats degrees as flat, like MongoDB's $geoIntersects would
    within a few cm, so a point right on a boundary may differ.
    """
    for (x0, y0, x1, y1), coordinates, props in index:
        if x0 <= lon <= x1 and y0 <= lat <= y1 and in_multipolygon(
                lon, lat, coordinates):
            return dict(props)
    return None


def address(row):
    """A readable address: "150 East 14 Street, Manhattan, NY 10003"."""
    street = capwords(f"{row.get('building') or ''} "
                      f"{row.get('street') or ''}")
    boro = (row.get('boro') or '').strip()
    state = collapse_whitespace(f"NY {row.get('zipcode') or ''}")
    return ', '.join(part for part in (street, boro, state) if part)


def venue_doc(row, index):
    """Build the venue document for one CSV row with a usable point."""
    camis = row['camis'].strip()
    name = display_name(row['dba'])
    location = row_point(row)
    lon, lat = location['coordinates']
    return {
        '_id': ID_PREFIX + camis,
        'name': name,
        'name_key': name_key(name),
        'location': location,
        'neighborhood': neighborhood_at(index, lon, lat),
        'cuisine': normalize_cuisine(row.get('cuisine_description')),
        'address': address(row),
        'last_inspection': inspection_day(
            row['inspection_date']).isoformat(),
        'source': {'dataset': DATASET, 'camis': camis},
    }


def build_venues(rows, features, cutoff=None):
    """Venue documents for the restaurants in rows (see latest_rows)."""
    index = neighborhood_index(features)
    return [venue_doc(row, index) for row in latest_rows(rows, cutoff)]


def read_csv(file_path):
    with open(file_path, mode='r', newline='') as csvfile:
        return list(csv.DictReader(csvfile))


def save_venues(venues, db=dbc.SE_DB):
    """Make sure the indexes exist, then upsert venues by _id."""
    dbc.create_index(VENUES_COLLECT, [('location', '2dsphere')], db=db)
    dbc.create_index(VENUES_COLLECT, [('source.camis', 1)], unique=True,
                     db=db)
    dbc.create_index(VENUES_COLLECT, [('neighborhood.code', 1)], db=db)
    dbc.create_index(VENUES_COLLECT, [('name_key', 1)], db=db)
    return dbc.upsert_many(VENUES_COLLECT, [
        ({dbc.MONGO_ID: venue[dbc.MONGO_ID]},
         {k: v for k, v in venue.items() if k != dbc.MONGO_ID})
        for venue in venues], db=db)


def main(argv=()):
    """Load argv[0], default VENUES_CSV; skip if that file is missing."""
    path = argv[0] if argv else VENUES_CSV
    if not os.path.exists(path):
        print(f'{path} not found, so no venues were loaded. Create it '
              'with: python places/fetch_dohmh.py')
        return
    venues = build_venues(read_csv(path), read_neighborhoods()[NYC_ID])
    save_venues(venues)
    print(f'Imported {len(venues)} venues.')


if __name__ == '__main__':
    main(sys.argv[1:])
