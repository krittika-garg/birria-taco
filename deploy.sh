#!/bin/bash
# Deploys to PythonAnywhere: SSHes in and runs this checkout's rebuild.sh
# there, which checks out REF, installs packages and reloads the site.
# Used by the Deploy workflow, and by hand from a laptop.
#
# Env:
#   PA_USER          PythonAnywhere username (required)
#   PA_SSH_KEY       private key text, or PA_SSH_KEY_FILE, a key file path;
#                    preferred over the password when set
#   PA_PASSWORD      account password, used through sshpass when no key
#   PA_KNOWN_HOSTS   known_hosts line(s) for the SSH host; without it the
#                    host key is accepted unchecked, as before
#   PA_SSH_HOST      default ssh.pythonanywhere.com
#                    (EU accounts: ssh.eu.pythonanywhere.com)
#   PA_DOMAIN        default $PA_USER.pythonanywhere.com
#   PROJ_DIR         project folder under ~ (default birria-taco)
#   VENV             virtualenv name (default birria-taco)
#   REF              branch, tag or commit to deploy (default main)
#   APP_VERSION      version /health should report (default: the commit)
set -euo pipefail

: "${PA_USER:?Set PA_USER to the PythonAnywhere username}"
PROJ_DIR=${PROJ_DIR:-birria-taco}
VENV=${VENV:-birria-taco}
PA_DOMAIN=${PA_DOMAIN:-$PA_USER.pythonanywhere.com}
PA_SSH_HOST=${PA_SSH_HOST:-ssh.pythonanywhere.com}
REF=${REF:-main}
APP_VERSION=${APP_VERSION:-}

# These end up in a shell and git commands on the server: allow only
# plain names, not starting with "-" (which git would read as an option).
for name in PA_USER PROJ_DIR VENV PA_DOMAIN PA_SSH_HOST REF APP_VERSION; do
    if [[ ! ${!name} =~ ^([A-Za-z0-9._/][A-Za-z0-9._/-]*)?$ ]]; then
        echo "deploy.sh: $name has characters that aren't allowed" >&2
        exit 2
    fi
done

workdir=$(mktemp -d)
trap 'rm -rf "$workdir"' EXIT

ssh_opts=(-o ServerAliveInterval=30)
if [ -n "${PA_KNOWN_HOSTS:-}" ]; then
    printf '%s\n' "$PA_KNOWN_HOSTS" > "$workdir/known_hosts"
    ssh_opts+=(-o StrictHostKeyChecking=yes
               -o UserKnownHostsFile="$workdir/known_hosts")
else
    ssh_opts+=(-o StrictHostKeyChecking=no)
fi

ssh_cmd=(ssh)
if [ -n "${PA_SSH_KEY:-}" ]; then
    (umask 077; printf '%s\n' "$PA_SSH_KEY" > "$workdir/key")
    PA_SSH_KEY_FILE="$workdir/key"
fi
if [ -n "${PA_SSH_KEY_FILE:-}" ]; then
    auth="SSH key"
    ssh_opts+=(-i "$PA_SSH_KEY_FILE" -o IdentitiesOnly=yes
               -o BatchMode=yes)
elif [ -n "${PA_PASSWORD:-}" ]; then
    auth="password"
    # -e reads the password from SSHPASS, so it stays out of the
    # process list.
    export SSHPASS=$PA_PASSWORD
    ssh_cmd=(sshpass -e ssh)
else
    echo "deploy.sh: set PA_SSH_KEY, PA_SSH_KEY_FILE or PA_PASSWORD" >&2
    exit 2
fi

echo "Deploying $REF to $PA_DOMAIN (auth: $auth)"
# A login shell on the server (so ~/.bashrc's API_TOKEN is set) reads the
# settings, then this checkout's rebuild.sh, from stdin.
{
    printf 'cd ~/%s || exit 1\n' "$PROJ_DIR"
    printf 'export PA_USER=%q VENV=%q PA_DOMAIN=%q REF=%q APP_VERSION=%q\n' \
        "$PA_USER" "$VENV" "$PA_DOMAIN" "$REF" "$APP_VERSION"
    cat "$(dirname "$0")/rebuild.sh"
} | "${ssh_cmd[@]}" "${ssh_opts[@]}" "$PA_USER@$PA_SSH_HOST" 'bash -l -s'
