# CI/CD

Every pull request and every push to `main` runs **CI**
([`.github/workflows/main.yml`](../.github/workflows/main.yml)). Every
green commit on `main` is then deployed to PythonAnywhere by **Deploy**
([`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml)), once
deploys are switched on.

The pipeline enforces three course requirements automatically: deployment
through CI/CD, unit tests for every endpoint and function (with coverage
floors), and Swagger documentation for every endpoint.

```mermaid
flowchart LR
    trigger([PR or push to main]) --> lint & unit & integration & api[api-contract] & security & smoke & detect[detect-mobile]
    unit --> coverage
    detect --> mobile
    lint & coverage & integration & api & security & smoke & mobile --> ok{{ci-ok}}
    ok -- "push to main, green" --> deploy[Deploy: production]
    deploy --> verify[Check live /health and routes]
    verify -- fails --> rollback[Redeploy previous SHA]
```

## What each job checks

| Job | What it checks | Why |
|---|---|---|
| **lint** | flake8 over every package and its tests; [actionlint](https://github.com/rhysd/actionlint) (with shellcheck) over the workflows | Style errors and broken workflow files fail fast, before anything else. |
| **unit** | Each package's tests on Python 3.13 and 3.14, **without a database**, each held to its coverage floor (`COV_MIN_*` in the [makefile](../makefile)). Uploads `coverage.json` per package. | Unit tests must be fast and self-contained. A unit test that reaches for MongoDB fails here instead of passing by accident. |
| **coverage** | Combines the unit jobs' reports into one table in the run summary. | One place to see coverage for every package. |
| **integration** | The end-to-end tests in `integration/` against a real MongoDB 7.0, with `REQUIRE_MONGO=1`. | Catches queries and indexes that only a real database checks. Without a database these tests fail instead of skipping. |
| **api-contract** | Exports the OpenAPI spec, validates it with `openapi-spec-validator`, and runs [`server/tests/test_api_docs.py`](../server/tests/test_api_docs.py). On PRs, lists added, removed and changed endpoints in the run summary. | Every route must be documented for Swagger: summary, success and error responses, request models, query parameters and Bearer security, and at least 12 endpoints. The spec is uploaded as the `openapi` artifact. |
| **security** | gitleaks over the full git history, pip-audit on both requirements files, and bandit (medium severity and up) on the packages. | Keeps secrets, known-vulnerable dependencies and risky code out of `main`. |
| **smoke** | Seeds MongoDB, boots the real app under gunicorn, waits for `/health` to report the commit being tested, then calls `/states`, `/neighborhoods`, `/endpoints` and `/swagger.json`. | Catches startup and wiring errors that unit tests can't see. |
| **detect-mobile / mobile** | When `mobile/package.json` exists: Node 22, a frozen install from its lockfile (npm, pnpm or yarn), then its `lint`, `typecheck`, `test` and `build` scripts, skipping any it doesn't define. Skipped until the app exists. | Checks the Crumb React Native app with the same gate. |
| **ci-ok** | Passes only if every job above passed (`mobile` may be skipped). | The **one** status check branch protection requires, so adding a job never means changing settings. |

Every workflow has read-only `contents` permissions, a timeout on every
job, and pip caching keyed on `requirements*.txt`. CI cancels a run when
a newer push to the same branch or PR starts. Deploys are never
cancelled.

## Run it locally

From the repo root, with the virtualenv active (`make dev_env` installs
everything):

| Command | Runs | Needs |
|---|---|---|
| `make ci-fast` | lint, unit tests with coverage floors, OpenAPI export and validation | nothing else |
| `make ci` | `ci-fast`, then the integration tests (`REQUIRE_MONGO=1`) and the smoke test | MongoDB running (`make mongo` or `mongod`) |
| `make unit_server` (or `_data`, `_security`, ...) | one package's unit tests at its floor | |
| `make e2e_tests` | integration tests only (skips if there's no MongoDB) | MongoDB |
| `make smoke` | gunicorn and live route checks (`make seed` first for real data) | MongoDB |
| `make api_spec` | writes and validates `openapi.json` | |
| `make security` | pip-audit, bandit, and gitleaks if installed | network for pip-audit |
| `make mobile` | the mobile checks, if `mobile/` exists | Node 22 |

### Optional pre-commit hooks

`make hooks` installs [pre-commit](https://pre-commit.com) hooks from
[`.pre-commit-config.yaml`](../.pre-commit-config.yaml): flake8, gitleaks,
trailing whitespace, end-of-file newline, YAML syntax, and a 1 MB limit
on added files. They're optional and CI checks the same things anyway.
Skip them for one commit with `git commit --no-verify`, or remove them
with `pre-commit uninstall`.

### Dependency updates

Dependabot ([`.github/dependabot.yml`](../.github/dependabot.yml)) opens
weekly PRs for Python packages and GitHub Actions, at most 3 open of each.
CI checks them like any other PR.

## Deploys

### How a deploy works

1. CI finishes green for a push to `main`.
2. Deploy checks out **the exact commit CI tested** and records the
   version `/health` reports now (the rollback target).
3. [`deploy.sh`](../deploy.sh) SSHes into PythonAnywhere and runs that
   commit's [`rebuild.sh`](../rebuild.sh), which:
   - fetches and checks out exactly that commit,
   - installs `requirements.txt`,
   - writes the SHA to an `APP_VERSION` file in the project folder,
   - and reloads the web app.

   `server/health.py` reads `APP_VERSION` at startup. A file is used
   because the WSGI process doesn't see variables set during a deploy.
4. It polls `https://<domain>/health` with backoff for about 2 minutes
   until it reports the new SHA, then runs the same read-only checks as
   the smoke job.
5. If step 3 or 4 fails, it **redeploys the previous SHA**, checks that,
   and fails the run with a summary of what happened.

Deploys run one at a time and are never cancelled midway. If several
commits land quickly, GitHub may skip the queued deploys in between, and
the newest one still deploys.

Deploy never runs for pull requests or forks. It only runs after a
successful CI run of a push to this repository's `main`, or when someone
with write access starts it by hand.

### Turn deploys on (repository owner)

Until the `DEPLOY_ENABLED` variable is `true`, Deploy only writes
"Deploy skipped: set DEPLOY_ENABLED and the production secrets" to its
summary and succeeds, so `main` stays green.

**On PythonAnywhere** (paid account, for SSH):

1. Clone the repo to `~/birria-taco` and create the virtualenv
   `~/.virtualenvs/birria-taco` (other names work; see the variables
   below).
2. Configure the web app: its WSGI file imports
   `server.endpoints:create_app()` and sets `JWT_SECRET_KEY`,
   `SECRET_KEY`, and `CLOUD_MONGO=1` with `MONGO_URI` for Atlas.
3. Put an API token in `~/.bashrc` (`export API_TOKEN=...`; Account →
   API token). `pa_reload_webapp.py` needs it.
4. For key auth (recommended), make a key pair just for deploys:
   `ssh-keygen -t ed25519 -f pa_deploy -N ""`, then append `pa_deploy.pub`
   to `~/.ssh/authorized_keys` on PythonAnywhere.

**On GitHub**, in this order:

1. **Settings → Environments → New environment** named `production`.
   - *Deployment branches and tags*: **Selected branches and tags**, add
     `main`. Only `main` can then use the production secrets.
   - Optional: *Required reviewers*, if each deploy should wait for
     someone's approval.
2. In the `production` environment, add these **environment secrets**:

   | Secret | Required | Value |
   |---|---|---|
   | `PA_USER` | yes | PythonAnywhere username |
   | `PA_SSH_KEY` | one of these two | the **private** key (`pa_deploy` file contents). Preferred, and used when both are set. |
   | `PA_PASSWORD` | one of these two | the account password, used through `sshpass` |
   | `PA_KNOWN_HOSTS` | recommended | output of `ssh-keyscan ssh.pythonanywhere.com` (EU: `ssh.eu.pythonanywhere.com`). Without it the host key isn't checked. |
   | `PA_DOMAIN` | no | web app domain, if not `<PA_USER>.pythonanywhere.com` |

3. Optional **variables** (environment or repository) if the defaults
   don't fit: `PA_SSH_HOST` (default `ssh.pythonanywhere.com`),
   `PA_PROJ_DIR` (default `birria-taco`), `PA_VENV` (default
   `birria-taco`).
4. Last, **Settings → Secrets and variables → Actions → Variables →
   New repository variable**: `DEPLOY_ENABLED` = `true`. This must be a
   *repository* variable, not an environment one, because the workflow
   decides whether to deploy before it enters the environment.

The same from the command line, for someone with admin rights:

```bash
gh api -X PUT repos/krittika-garg/birria-taco/environments/production
gh secret set PA_USER --env production --body "<username>"
gh secret set PA_SSH_KEY --env production < pa_deploy
ssh-keyscan ssh.pythonanywhere.com | gh secret set PA_KNOWN_HOSTS --env production
gh variable set DEPLOY_ENABLED --body true
```

(Set the environment's deployment-branch rule in the web UI; it's
clearer there.)

To pause deploys, set `DEPLOY_ENABLED` to anything else.

### Roll back or deploy by hand

- **From GitHub:** Actions → **Deploy** → **Run workflow**, and enter the
  commit SHA to deploy in `ref` (empty means `main`). Every Deploy
  summary shows the previously running SHA. Or:
  `gh workflow run deploy.yml -f ref=<sha>`.
  This runs the same live checks, and rolls back again if they fail.
- **From a laptop**, without GitHub:
  `PA_USER=<user> PA_PASSWORD=<password> REF=<sha> ./deploy.sh` (or
  `PA_SSH_KEY_FILE=~/.ssh/pa_deploy` instead of the password). Then check
  `https://<domain>/health` shows that SHA.
- **On PythonAnywhere**, in a Bash console:
  `cd ~/birria-taco && PA_USER=<user> REF=<sha> ./rebuild.sh`.

`REF` can be a commit SHA, a tag or a branch. A branch deploys its latest
commit on GitHub.

## Reading a failure

Open the failed run, then the red job. Each job's summary page (scroll
down from the job list) has its tables.

| Red job | Look at | Usually |
|---|---|---|
| **ci-ok** | its log names the jobs that didn't pass | Open those. ci-ok only reports. |
| **lint** | the flake8 `file:line:col` lines, or actionlint's annotations | Fix the line. `make lint_all` reproduces it. |
| **unit** | `FAILED` lines; `Required test coverage of N% not reached` | A failing test, or coverage dropped below the floor: add tests rather than lowering `COV_MIN`. A test that touched MongoDB belongs in `integration/`. |
| **integration** | the failing `test_e2e_*` or `test_mongo_*` | Reproduce with `make mongo && make e2e_tests`. |
| **api-contract** | the list under `operation(s) are not fully documented` | Add the named `@ns.response`, `@ns.param`, `@ns.expect` or docstring. See any module in `server/` for examples. |
| **security** | gitleaks: a redacted finding with file and commit. pip-audit: the package and fixed version. bandit: the issue ID and line. | Secret: **revoke it first**, then remove it, and tell the repo owner; history rewrites are their call. pip-audit: bump to the fixed version. bandit: fix it, or add `# nosec BXXX` with the reason if it's a false positive. |
| **smoke** | `try N: /health -> ...` lines, then the server log printed below | A startup error (import, config) is in the gunicorn log. A non-2xx route names the path. |
| **mobile** | the failing `npm run <script>` output | Run the same script in `mobile/`. |
| **Deploy** | the run summary table: deploy, live checks, rollback | Rollback succeeded: the old version is live, so fix forward. Rollback failed: the site may be down, so deploy a known-good SHA by hand (above). |

## Branch protection (repository owner)

These settings make `ci-ok` mandatory before anything reaches `main`. Only
an admin can change them.

**Click path:** Settings → Branches → **Add branch protection rule**
(or edit the one for `main`):

1. Branch name pattern: `main`
2. Check **Require a pull request before merging**. Optionally set
   *Require approvals* to 1.
3. Check **Require status checks to pass before merging**, then:
   - check **Require branches to be up to date before merging**,
   - search for and add **`ci-ok`**. It appears once CI has run at least
     once with this workflow.
4. Leave **Allow force pushes** and **Allow deletions** unchecked.
5. Optional: **Do not allow bypassing the above settings**, so admins
   follow the rules too.
6. **Create** (or **Save changes**).

**Equivalent `gh api` command:**

```bash
gh api -X PUT repos/krittika-garg/birria-taco/branches/main/protection \
  -H "Accept: application/vnd.github+json" --input - <<'EOF'
{
  "required_status_checks": {
    "strict": true,
    "checks": [ { "context": "ci-ok" } ]
  },
  "required_pull_request_reviews": {
    "required_approving_review_count": 1
  },
  "enforce_admins": false,
  "restrictions": null,
  "allow_force_pushes": false,
  "allow_deletions": false
}
EOF
```

`"strict": true` is "require branches to be up to date". Set
`required_approving_review_count` to `0` to require a PR without an
approval, and `enforce_admins` to `true` to apply the rules to admins.
