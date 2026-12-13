include common.mk

# Our directories
API_DIR = server
DB_DIR = data
SEC_DIR = security
STATES_DIR = states
PLACES_DIR = places
E2E_DIR = integration
REQ_DIR = .

# Every package imports the others from the repo root.
export PYTHONPATH := $(CURDIR)$(if $(PYTHONPATH),:$(PYTHONPATH))

FORCE:

# Packages with unit tests, and the coverage floor each must keep
# (empty means no floor). CI runs `make unit_<package>`, so change floors
# only here; CI's unit matrix lists the same packages.
# data has no floor while the unused data/manus template code is there.
UNIT_PKGS = server data security states places scripts
COV_MIN_server = 95
COV_MIN_data =
COV_MIN_security = 85
COV_MIN_states = 90
COV_MIN_places = 90
COV_MIN_scripts = 90

# The same checks CI runs. ci-fast needs no database; ci also runs the
# end-to-end tests, which need MongoDB (make mongo).
ci-fast: lint_all unit api_spec
ci: ci-fast
	REQUIRE_MONGO=1 $(MAKE) --no-print-directory e2e_tests
	$(MAKE) --no-print-directory smoke

# CI's mobile job, if the React Native app (mobile/) exists. Needs Node 22.
mobile: FORCE
	@if [ -f mobile/package.json ]; then \
		scripts/mobile_ci.sh install && scripts/mobile_ci.sh check; \
	else echo "No mobile/package.json yet; nothing to check."; fi

# Boot the app under gunicorn against local MongoDB and hit live routes.
smoke: FORCE
	scripts/run_smoke.sh

# Export the OpenAPI spec and validate it (CI's api-contract job).
API_SPEC = openapi.json
api_spec: FORCE
	python scripts/export_openapi.py $(API_SPEC)
	openapi-spec-validator $(API_SPEC)

# CI's security job: known-vulnerable dependencies, risky code (medium
# severity and up, tests excluded), and secrets in the whole git history.
# gitleaks runs if installed (https://github.com/gitleaks/gitleaks).
security: FORCE
	pip-audit -r requirements.txt -r requirements-dev.txt
	bandit -q -r $(UNIT_PKGS) -x '*/tests/*' --severity-level medium
	@if command -v gitleaks >/dev/null; then \
		gitleaks git --config .gitleaks.toml --redact --no-banner .; \
	else echo "gitleaks not installed; skipping the secret scan"; fi

# Optional git hooks (.pre-commit-config.yaml): flake8, gitleaks and
# whitespace checks on each commit. Nobody has to install them.
hooks: FORCE
	pip install pre-commit
	pre-commit install

# flake8 over every package and its tests.
lint_all: FORCE
	@set -e; for d in $(UNIT_PKGS) $(E2E_DIR); do \
		echo "== lint $$d"; $(MAKE) -C $$d --no-print-directory lint; done

# Unit tests only, each package held to its coverage floor.
unit: $(addprefix unit_,$(UNIT_PKGS))

unit_%: FORCE
	$(MAKE) -C $* --no-print-directory pytests COV_MIN=$(COV_MIN_$*)

all_tests: FORCE
	cd $(API_DIR); make tests
	cd $(DB_DIR); make tests
	cd $(SEC_DIR); make tests
	cd $(STATES_DIR); make tests
	cd $(PLACES_DIR); make tests
	cd $(E2E_DIR); make tests

# End-to-end tests only; they need MongoDB running (make mongo).
e2e_tests: FORCE
	cd $(E2E_DIR); make tests

dev_env: FORCE
	pip install -r $(REQ_DIR)/requirements-dev.txt

docs: FORCE
	cd $(API_DIR); make docs

mongo: FORCE
	docker start birria-mongo 2>/dev/null || docker run -d --name birria-mongo -p 27017:27017 -v birria-mongo-data:/data/db mongo:7

# Venues load places/raw_data/venues.csv, and are skipped (with a note)
# until places/fetch_dohmh.py has created it. Never touches the network.
seed: FORCE
	PYTHONPATH=$$(pwd) python states/load.py states/raw_data/states.csv && PYTHONPATH=$$(pwd) python places/load.py
	PYTHONPATH=$$(pwd) python places/load_venues.py
