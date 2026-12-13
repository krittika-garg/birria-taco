#!/usr/bin/env python3
"""
Download NYC's DOHMH Restaurant Inspection Results (NYC Open Data,
Socrata dataset 43nn-pn8j) and save a trimmed copy for load_venues.py.

The dataset has one row per violation. This asks only for inspections
in the last MAX_AGE_YEARS years and only the columns load_venues.py
uses, then keeps each restaurant's (CAMIS's) latest row with usable
coordinates. Restaurants not yet inspected carry a 1900-01-01 date, so
the date filter drops them too.

Only rerun this to refresh the data; it is the one step that needs the
network: python places/fetch_dohmh.py [output.csv]
"""

import csv
import json
import os
import sys
import urllib.parse
import urllib.request
from datetime import date

from places.load_venues import (
    COLUMNS, DATASET, MAX_AGE_YEARS, VENUES_CSV, latest_rows, years_before)

SOURCE_URL = f'https://data.cityofnewyork.us/resource/{DATASET}.json'
PAGE_SIZE = 50000


def page_url(cutoff, offset):
    """The Socrata query for one page of inspections since cutoff."""
    return SOURCE_URL + '?' + urllib.parse.urlencode({
        '$select': ','.join(COLUMNS),
        '$where': f"inspection_date >= '{cutoff.isoformat()}'",
        # :id is unique, so pages neither overlap nor skip rows.
        '$order': ':id',
        '$limit': PAGE_SIZE,
        '$offset': offset,
    })


def fetch_rows(cutoff, opener=urllib.request.urlopen):
    """Every row since cutoff, a page at a time."""
    rows, offset = [], 0
    while True:
        # page_url always builds an https:// URL on SOURCE_URL, never
        # from user input.
        url = page_url(cutoff, offset)
        with opener(url, timeout=120) as response:
            page = json.load(response)
        rows.extend(page)
        if len(page) < PAGE_SIZE:
            return rows
        offset += PAGE_SIZE


def trim(row):
    """Keep COLUMNS as stripped text, and only the date of the date."""
    trimmed = {col: str(row.get(col) or '').strip() for col in COLUMNS}
    trimmed['inspection_date'] = trimmed['inspection_date'][:10]
    return trimmed


def write_csv(rows, file_path):
    os.makedirs(os.path.dirname(os.path.abspath(file_path)), exist_ok=True)
    with open(file_path, 'w', newline='') as out:
        writer = csv.DictWriter(out, fieldnames=COLUMNS,
                                lineterminator='\n')
        writer.writeheader()
        writer.writerows(rows)


def main(argv=(), today=None, opener=urllib.request.urlopen):
    out_file = argv[0] if argv else VENUES_CSV
    cutoff = years_before(today or date.today(), MAX_AGE_YEARS)
    rows = latest_rows([trim(r) for r in fetch_rows(cutoff, opener)],
                       cutoff)
    write_csv(rows, out_file)
    print(f'Saved {len(rows)} restaurants inspected since {cutoff} to '
          f'{out_file} ({os.path.getsize(out_file)} bytes)')


if __name__ == '__main__':
    main(sys.argv[1:])
