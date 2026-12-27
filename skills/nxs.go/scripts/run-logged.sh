#!/usr/bin/env bash
# Run a long command with all output in a log file, record the true exit code
# as the log's last line, and exit with that code.
#
# Usage: run-logged.sh <log-file> <command> [args...]
#
# A background task notice reports the status of the last command in a chain,
# so "cmd; echo done" always reads as exit 0. This wrapper keeps the real code
# in two places: the log's "exit=<code>" line and its own exit status.

set -u

if [ "$#" -lt 2 ]; then
    echo "usage: run-logged.sh <log-file> <command> [args...]" >&2
    exit 2
fi

log="$1"
shift

mkdir -p "$(dirname "$log")"

{
    echo "started=$(date -u +%Y-%m-%dT%H:%M:%SZ)"
    echo "cwd=$(pwd)"
    echo "command=$*"
} > "$log"

"$@" >> "$log" 2>&1
code=$?

{
    echo "finished=$(date -u +%Y-%m-%dT%H:%M:%SZ)"
    echo "exit=$code"
} >> "$log"

exit "$code"
