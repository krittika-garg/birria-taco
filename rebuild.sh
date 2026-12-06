#!/bin/bash
# Runs on PythonAnywhere, in the project folder: checks out exactly REF,
# installs packages, records the version for /health, and reloads the
# web app. Needs API_TOKEN set in ~/.bashrc (for pa_reload_webapp.py).
#
# deploy.sh streams this file over SSH, so a deploy always runs the
# rebuild steps of the commit being deployed. It also works run by hand
# on PythonAnywhere: `PA_USER=me VENV=birria-taco ./rebuild.sh`.
#
# Env:
#   PA_USER      PythonAnywhere username (required)
#   VENV         virtualenv name under ~/.virtualenvs (default birria-taco)
#   PA_DOMAIN    web app domain (default $PA_USER.pythonanywhere.com)
#   REF          branch, tag or commit SHA to deploy (default main)
#   APP_VERSION  version /health reports (default: the commit checked out)
set -euo pipefail

: "${PA_USER:?Set PA_USER to the PythonAnywhere username}"
VENV=${VENV:-birria-taco}
PA_DOMAIN=${PA_DOMAIN:-$PA_USER.pythonanywhere.com}
REF=${REF:-main}

git fetch --prune --tags origin
# A branch name means its latest commit on origin (like the old
# `git pull origin main`); anything else is a tag or commit SHA.
if git rev-parse --verify --quiet "refs/remotes/origin/$REF" >/dev/null; then
    git checkout --quiet -B "$REF" "origin/$REF"
else
    git checkout --quiet --detach "$(git rev-parse --verify "$REF^{commit}")"
fi
commit=$(git rev-parse HEAD)
echo "Checked out $REF at $commit"

# shellcheck source=/dev/null
source "$HOME/.virtualenvs/$VENV/bin/activate"
pip install --upgrade -r requirements.txt

# The WSGI app can't see this shell's environment, so server/health.py
# reads the version from this file at startup.
echo "${APP_VERSION:-$commit}" > APP_VERSION

pa_reload_webapp.py "$PA_DOMAIN"
echo "Rebuilt $PA_DOMAIN at ${APP_VERSION:-$commit}"
