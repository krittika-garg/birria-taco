#!/bin/bash
# CI for the React Native app in mobile/ (Crumb). Used by CI's mobile job;
# also runs locally with `make mobile`.
#
#   scripts/mobile_ci.sh detect   print manager=npm|pnpm|yarn and
#                                 lockfile=... (for $GITHUB_OUTPUT)
#   scripts/mobile_ci.sh install  install with that lockfile, frozen
#   scripts/mobile_ci.sh check    run the lint, typecheck, test and build
#                                 scripts that package.json defines
#
# MOBILE_DIR overrides the folder (default mobile).
set -euo pipefail

MOBILE_DIR=${MOBILE_DIR:-mobile}
CHECKS=(lint typecheck test build)

notice() {
    if [ -n "${GITHUB_ACTIONS:-}" ]; then
        echo "::notice::$*"
    else
        echo "notice: $*"
    fi
}

# The package manager whose lockfile the folder has. With none, npm
# (with a warning, since installs then aren't reproducible).
detect() {
    if [ -f "$MOBILE_DIR/pnpm-lock.yaml" ]; then
        echo "manager=pnpm"; echo "lockfile=$MOBILE_DIR/pnpm-lock.yaml"
    elif [ -f "$MOBILE_DIR/yarn.lock" ]; then
        echo "manager=yarn"; echo "lockfile=$MOBILE_DIR/yarn.lock"
    elif [ -f "$MOBILE_DIR/package-lock.json" ]; then
        echo "manager=npm"; echo "lockfile=$MOBILE_DIR/package-lock.json"
    else
        echo "manager=npm"; echo "lockfile="
    fi
}

manager() {
    detect | sed -n 's/^manager=//p'
}

install() {
    local pm
    pm=$(manager)
    cd "$MOBILE_DIR"
    case "$pm" in
        pnpm)
            corepack enable
            pnpm install --frozen-lockfile ;;
        yarn)
            corepack enable
            # Yarn 2+ (with .yarnrc.yml) and Yarn 1 spell "frozen" apart.
            if [ -f .yarnrc.yml ]; then
                yarn install --immutable
            else
                yarn install --frozen-lockfile
            fi ;;
        npm)
            if [ -f package-lock.json ]; then
                npm ci
            else
                notice "mobile/ has no lockfile; using npm install. Commit one so installs are reproducible."
                npm install
            fi ;;
    esac
}

# Whether package.json defines script $1.
has_script() {
    python3 - "$MOBILE_DIR/package.json" "$1" <<'PY'
import json
import sys

with open(sys.argv[1], encoding='utf-8') as package:
    scripts = json.load(package).get('scripts') or {}
sys.exit(0 if sys.argv[2] in scripts else 1)
PY
}

check() {
    local pm ran=0
    pm=$(manager)
    for script in "${CHECKS[@]}"; do
        if has_script "$script"; then
            echo "== $pm run $script"
            (cd "$MOBILE_DIR" && "$pm" run "$script")
            ran=$((ran + 1))
        else
            notice "mobile/package.json has no \"$script\" script; skipping it."
        fi
    done
    echo "Ran $ran of ${#CHECKS[@]} mobile checks."
}

case "${1:-}" in
    detect) detect ;;
    install) install ;;
    check) check ;;
    *) echo "usage: $0 detect|install|check" >&2; exit 2 ;;
esac
