"""
Combine per-package coverage reports into one Markdown table.

CI's unit jobs each upload a `coverage.json` (pytest-cov's JSON report)
in an artifact named `coverage-<package>-py<version>`. This reads every
such report under a directory and prints a table, one row per package
and Python version, for `$GITHUB_STEP_SUMMARY`.

Usage: python scripts/coverage_summary.py DIR [--out FILE]
"""
import argparse
import json
import re
import sys
from pathlib import Path

ARTIFACT_RE = re.compile(
    r'^coverage-(?P<package>[\w-]+)-py(?P<python>[\d.]+)$')
HEADER = ('| Package | Python | Statements | Branches | Coverage |\n'
          '|---|---|---:|---:|---:|\n')


def parse_artifact_name(name):
    """Return (package, python) from an artifact directory name, or None."""
    match = ARTIFACT_RE.match(name)
    if not match:
        return None
    return match['package'], match['python']


def read_totals(report_path):
    """Return the totals block of a coverage.py JSON report."""
    with open(report_path, encoding='utf-8') as report:
        return json.load(report)['totals']


def format_row(package, python, totals):
    """One Markdown table row for a package's totals."""
    statements = f"{totals['covered_lines']}/{totals['num_statements']}"
    branches = f"{totals.get('covered_branches', 0)}/" \
        f"{totals.get('num_branches', 0)}"
    percent = f"{totals['percent_covered']:.1f}%"
    return f'| {package} | {python} | {statements} | {branches} | ' \
        f'{percent} |\n'


def collect(directory):
    """
    Find every coverage report under directory; return sorted rows of
    (package, python, totals).
    """
    rows = []
    for report in sorted(Path(directory).glob('*/coverage.json')):
        parsed = parse_artifact_name(report.parent.name)
        if parsed:
            rows.append((*parsed, read_totals(report)))
    return sorted(rows, key=lambda row: (row[0], row[1]))


def build_table(rows):
    """The full Markdown section for rows from collect()."""
    if not rows:
        return '## Unit test coverage\n\nNo coverage reports were found.\n'
    body = ''.join(format_row(*row) for row in rows)
    return f'## Unit test coverage\n\n{HEADER}{body}'


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[1])
    parser.add_argument('directory')
    parser.add_argument('--out', help='append to this file (default stdout)')
    args = parser.parse_args(argv)
    table = build_table(collect(args.directory))
    if args.out:
        with open(args.out, 'a', encoding='utf-8') as out:
            out.write(table)
    else:
        sys.stdout.write(table)
    return 0


if __name__ == '__main__':
    sys.exit(main())
