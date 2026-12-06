"""
Summarize how the API changed between two OpenAPI specs, in Markdown.

CI runs this on pull requests with the base branch's spec and the PR's,
and writes the result to the job summary so reviewers see added, removed
and changed endpoints at a glance.

Usage: python scripts/openapi_diff.py BASE.json HEAD.json [--out FILE]
"""
import argparse
import json
import sys

from scripts.export_openapi import operations

# The parts of an operation a reviewer cares about, in report order.
ASPECTS = ('summary', 'description', 'parameters', 'responses', 'security',
           'deprecated')


def load(path):
    with open(path, encoding='utf-8') as spec:
        return json.load(spec)


def with_path_params(schema):
    """
    Operations with their path-level parameters folded in, so moving a
    parameter between levels isn't reported as a change.
    """
    ops = operations(schema)
    for key, op in ops.items():
        path = key.split(' ', 1)[1]
        shared = schema['paths'][path].get('parameters', [])
        if shared:
            ops[key] = {**op, 'parameters':
                        shared + op.get('parameters', [])}
    return ops


def _response_codes(op):
    return sorted(op.get('responses', {}))


def changes(old, new):
    """Human-readable differences between two versions of one operation."""
    found = []
    for aspect in ASPECTS:
        before, after = old.get(aspect), new.get(aspect)
        if before == after:
            continue
        if aspect == 'responses' and \
                _response_codes(old) != _response_codes(new):
            found.append(f"responses {', '.join(_response_codes(old))} → "
                         f"{', '.join(_response_codes(new))}")
        else:
            found.append(f'{aspect} changed')
    return found


def diff(base, head):
    """Return (added, removed, changed) between two specs."""
    old, new = with_path_params(base), with_path_params(head)
    added = sorted(set(new) - set(old))
    removed = sorted(set(old) - set(new))
    changed = {key: changes(old[key], new[key])
               for key in sorted(set(old) & set(new))}
    return added, removed, {k: v for k, v in changed.items() if v}


def report(base, head):
    """The Markdown section for the job summary."""
    added, removed, changed = diff(base, head)
    lines = ['## API changes', '']
    if not (added or removed or changed):
        lines.append('No endpoint changes.')
        return '\n'.join(lines) + '\n'
    lines.append(f'{len(added)} added, {len(removed)} removed, '
                 f'{len(changed)} changed.')
    lines.append('')
    for title, keys in (('Added', added), ('Removed', removed)):
        if keys:
            lines.append(f'### {title}')
            lines.extend(f'- `{key}`' for key in keys)
            lines.append('')
    if changed:
        lines.append('### Changed')
        lines.extend(f"- `{key}`: {'; '.join(what)}"
                     for key, what in changed.items())
        lines.append('')
    return '\n'.join(lines)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[1])
    parser.add_argument('base')
    parser.add_argument('head')
    parser.add_argument('--out', help='append to this file (default stdout)')
    args = parser.parse_args(argv)
    text = report(load(args.base), load(args.head))
    if args.out:
        with open(args.out, 'a', encoding='utf-8') as out:
            out.write(text)
    else:
        sys.stdout.write(text)
    return 0


if __name__ == '__main__':
    sys.exit(main())
