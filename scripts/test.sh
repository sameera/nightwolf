#!/usr/bin/env bash
# Run every test in this repo. Nexus calls this as the declared test command.
#
# Usage: scripts/test.sh
#
# When NEXUS_TEST_REPORT names a file, a JUnit report is written there too.

set -eu

cd "$(dirname "$0")/.."

args=(--test --test-reporter=spec --test-reporter-destination=stdout)
if [ -n "${NEXUS_TEST_REPORT:-}" ]; then
    args+=(--test-reporter=junit --test-reporter-destination="$NEXUS_TEST_REPORT")
fi

node "${args[@]}" "tests/**/*.test.ts"
