"""
Every endpoint must be documented for Swagger (a course requirement).

These tests read the generated OpenAPI spec and, for each operation,
the handler's source, and fail with a list of offenders when a route:

- has no summary or description (the method's docstring),
- documents no success response of its own, or not the 2xx it returns,
- can return 400/401/403/404/409 without documenting that response,
- reads a JSON body without documenting its model (@ns.expect),
- reads a query parameter without documenting it (@ns.param/@ns.doc),
- requires login without the Bearer security requirement.

To fix an offender, add @ns.doc / @ns.response / @ns.expect / @ns.param
to the handler; see any module in server/ for examples.
"""
import ast
import inspect
import re
import sys
import textwrap
from functools import lru_cache
from http import HTTPStatus

import pytest

from scripts.export_openapi import build_schema
from security.jwt_auth import login_required
from server.endpoints import api

COURSE_MIN_ENDPOINTS = 12
DOCUMENTED_ERRORS = {400, 401, 403, 404, 409}
HTTP_METHODS = ('get', 'post', 'put', 'patch', 'delete')
# Flask-RESTX adds this when a handler documents no response at all.
AUTO_RESPONSE = {'200': {'description': 'Success'}}
FLASK_PATH_PARAM = re.compile(r'<(?:[^<>:]+:)?([^<>]+)>')
LOGIN_WRAPPER = login_required(lambda: None).__code__.co_qualname


@lru_cache(maxsize=None)
def schema():
    return build_schema()


def swagger_path(ns, url):
    """The spec's path for a route registered on ns at url."""
    prefix = (ns.path or '').rstrip('/')
    return FLASK_PATH_PARAM.sub(r'{\1}', prefix + url)


@lru_cache(maxsize=None)
def handlers():
    """
    Map (swagger path, method) to (resource class, handler function).
    """
    found = {}
    for ns in api.namespaces:
        for resource in ns.resources:
            for url in resource.urls:
                for method in HTTP_METHODS:
                    fn = getattr(resource.resource, method, None)
                    if fn is not None:
                        found[(swagger_path(ns, url), method)] = (
                            resource.resource, fn)
    return found


def operations():
    """Every (path, method, operation) in the spec."""
    for path, item in sorted(schema()['paths'].items()):
        for method in HTTP_METHODS:
            if method in item:
                yield path, method, item[method]


def _method_node(cls, name):
    tree = ast.parse(textwrap.dedent(inspect.getsource(cls)))
    for node in ast.walk(tree):
        if isinstance(node, ast.FunctionDef) and node.name == name:
            return node
    raise LookupError(f'{cls.__name__}.{name} not found')  # pragma: no cover


def _status_value(node):
    """An HTTP status code from an HTTPStatus.X or int node, else None."""
    if (isinstance(node, ast.Attribute)
            and isinstance(node.value, ast.Name)
            and node.value.id == 'HTTPStatus'):
        return HTTPStatus[node.attr].value
    if (isinstance(node, ast.Constant) and isinstance(node.value, int)
            and 100 <= node.value < 600):
        return node.value
    return None


def returned_codes(cls, name):
    """Status codes a handler's own return statements can produce."""
    codes = set()
    for node in ast.walk(_method_node(cls, name)):
        if isinstance(node, ast.Return) and node.value is not None:
            if isinstance(node.value, ast.Tuple):
                code = _status_value(node.value.elts[-1])
                codes.add(code if code else 200)
            else:
                codes.add(200)
    return codes


def _is_request_args(node):
    return (isinstance(node, ast.Attribute) and node.attr == 'args'
            and isinstance(node.value, ast.Name)
            and node.value.id == 'request')


def _query_arg(node):
    """
    The literal query parameter name node reads, for
    request.args.get('x'), request.args['x'] and 'x' in request.args.
    """
    if (isinstance(node, ast.Call) and isinstance(node.func, ast.Attribute)
            and node.func.attr in ('get', 'getlist')
            and _is_request_args(node.func.value) and node.args):
        key = node.args[0]
    elif isinstance(node, ast.Subscript) and _is_request_args(node.value):
        key = node.slice
    elif (isinstance(node, ast.Compare) and len(node.comparators) == 1
          and isinstance(node.ops[0], ast.In)
          and _is_request_args(node.comparators[0])):
        key = node.left
    else:
        return None
    if isinstance(key, ast.Constant) and isinstance(key.value, str):
        return key.value
    return None


def _request_uses(fn, seen=None):
    """
    Names this function reads from flask.request, following calls to
    other plain functions it uses (helpers such as parse_lat_lon), so a
    helper reading request.args counts for the handler calling it.
    """
    seen = set() if seen is None else seen
    fn = inspect.unwrap(fn)
    if fn in seen or not inspect.isfunction(fn):
        return {'json': False, 'args': set()}
    seen.add(fn)
    uses = {'json': False, 'args': set()}
    tree = ast.parse(textwrap.dedent(inspect.getsource(fn)))
    for node in ast.walk(tree):
        if isinstance(node, ast.Attribute) and isinstance(
                node.value, ast.Name) and node.value.id == 'request':
            if node.attr in ('get_json', 'json'):
                uses['json'] = True
        name = _query_arg(node)
        if name:
            uses['args'].add(name)
        if isinstance(node, ast.Call) and isinstance(node.func, ast.Name):
            helper = fn.__globals__.get(node.func.id)
            if inspect.isfunction(helper):
                inner = _request_uses(helper, seen)
                uses['json'] |= inner['json']
                uses['args'] |= inner['args']
    return uses


def needs_login(cls, fn):
    decorators = list(getattr(cls, 'method_decorators', []) or [])
    if login_required in decorators:
        return True
    # functools.wraps copies the name, but not the code object's.
    while fn is not None:
        code = getattr(fn, '__code__', None)
        if code is not None and code.co_qualname == LOGIN_WRAPPER:
            return True
        fn = getattr(fn, '__wrapped__', None)
    return False


def _documented_codes(op):
    return {int(code) for code in op.get('responses', {})}


def problems(path, method, op):
    """Everything missing from one operation's docs, as messages."""
    found = []
    if not (op.get('summary') or op.get('description')):
        found.append('no summary/description (add a docstring)')

    cls, fn = handlers()[(path, method)]
    returns = returned_codes(cls, method)
    documented = _documented_codes(op)
    login = needs_login(cls, fn)
    if login:
        returns.add(HTTPStatus.UNAUTHORIZED.value)

    if op.get('responses') == AUTO_RESPONSE:
        found.append('no documented success response (@ns.response)')
    for code in sorted(c for c in returns if 200 <= c < 300):
        if code not in documented:
            found.append(f'returns {code} but does not document it')
    for code in sorted(returns & DOCUMENTED_ERRORS - documented):
        found.append(f'can return {code} but does not document it')

    uses = _request_uses(fn)
    params = op.get('parameters', [])
    if uses['json'] and not any(
            p.get('in') == 'body' and p.get('schema') for p in params):
        found.append('reads a JSON body with no model (@ns.expect)')
    query = {p['name'] for p in params if p.get('in') == 'query'}
    for name in sorted(uses['args'] - query):
        found.append(f'reads query parameter {name!r} without documenting '
                     'it (@ns.param)')

    if login:
        security = op.get('security', schema().get('security', []))
        if not any('Bearer' in req for req in security):
            found.append('requires login but has no Bearer security')
    return found


def offenders():
    report = {}
    for path, method, op in operations():
        found = problems(path, method, op)
        if found:
            report[f'{method.upper()} {path}'] = found
    return report


def _format(report):
    lines = [f'{len(report)} operation(s) are not fully documented:']
    for operation, found in sorted(report.items()):
        lines.append(f'  {operation}')
        lines.extend(f'    - {problem}' for problem in found)
    return '\n'.join(lines)


def test_spec_renders():
    spec = schema()
    assert spec['swagger'] == '2.0'
    assert spec['paths']


def test_at_least_course_minimum_endpoints():
    count = sum(1 for _ in operations())
    assert count >= COURSE_MIN_ENDPOINTS, \
        f'only {count} endpoints; the course requires ' \
        f'{COURSE_MIN_ENDPOINTS}'


def test_every_operation_has_a_handler():
    missing = [f'{m.upper()} {p}' for p, m, _ in operations()
               if (p, m) not in handlers()]
    assert not missing, f'no handler found for: {missing}'


def test_every_endpoint_is_documented():
    report = offenders()
    assert not report, _format(report)


# The checks above must catch what they claim to; these prove it on a
# throwaway resource class instead of trusting a green run.

class _Example:
    method_decorators = [login_required]

    def post(self):
        """Doc."""
        if request.get_json():  # noqa: F821 (parsed, never run)
            return {}, HTTPStatus.CREATED
        if request.args.get('q'):  # noqa: F821
            return {}, 409
        if 'page' in request.args:  # noqa: F821
            return request.args['page']  # noqa: F821
        return {}, HTTPStatus.NOT_FOUND


def test_returned_codes_reads_status_tuples():
    assert returned_codes(_Example, 'post') == {200, 201, 404, 409}


def test_request_uses_finds_json_and_query_args():
    uses = _request_uses(_Example.post)
    assert uses == {'json': True, 'args': {'q', 'page'}}


def test_request_uses_follows_helpers():
    from server.states import NearestState

    assert _request_uses(NearestState.get)['args'] == {'lat', 'lon'}


def test_needs_login_from_method_decorators():
    assert needs_login(_Example, _Example.post)


def test_needs_login_from_decorated_method():
    class Plain:
        @login_required
        def get(self):
            """Doc."""

    assert needs_login(Plain, Plain.get)
    assert not needs_login(object, lambda: None)


@pytest.mark.parametrize('op, expected', [
    ({'responses': AUTO_RESPONSE},
     ['no summary/description (add a docstring)',
      'no documented success response (@ns.response)',
      'returns 201 but does not document it',
      'can return 401 but does not document it',
      'can return 404 but does not document it',
      'can return 409 but does not document it',
      'reads a JSON body with no model (@ns.expect)',
      "reads query parameter 'page' without documenting it (@ns.param)",
      "reads query parameter 'q' without documenting it (@ns.param)"]),
    ({'summary': 'Doc.', 'security': [],
      'responses': {'200': {}, '201': {}, '401': {}, '404': {}, '409': {}},
      'parameters': [{'in': 'body', 'schema': {'$ref': '#/x'}},
                     {'in': 'query', 'name': 'q'},
                     {'in': 'query', 'name': 'page'}]},
     ['requires login but has no Bearer security']),
])
def test_problems_on_example(monkeypatch, op, expected):
    monkeypatch.setattr(
        sys.modules[__name__], 'handlers',
        lambda: {('/x', 'post'): (_Example, _Example.post)})
    assert problems('/x', 'post', op) == expected


def test_format_lists_each_offender():
    text = _format({'GET /a': ['no summary/description (add a docstring)']})
    assert 'GET /a' in text and '- no summary' in text
