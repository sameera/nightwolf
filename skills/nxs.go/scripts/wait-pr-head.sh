#!/usr/bin/env bash
# Wait until GitHub reports the local HEAD as the pull request's head.
#
# Usage: wait-pr-head.sh <pr-number> [timeout-seconds]
#
# After a push, GitHub can take a while to show the new head. A test run or an
# analyze started before then is refused or judges the wrong commit.
# Exit 0 when the heads match, 1 on timeout, 2 on a usage or gh error.

set -u

if [ "$#" -lt 1 ]; then
    echo "usage: wait-pr-head.sh <pr-number> [timeout-seconds]" >&2
    exit 2
fi

pr="$1"
timeout="${2:-180}"

local_head="$(git rev-parse HEAD)" || exit 2
waited=0

while :; do
    pr_head="$(gh pr view "$pr" --json headRefOid --jq .headRefOid 2>/dev/null)" || {
        echo "wait-pr-head: gh could not read pull request $pr" >&2
        exit 2
    }
    if [ "$pr_head" = "$local_head" ]; then
        echo "match: pull request $pr head is $local_head"
        exit 0
    fi
    if [ "$waited" -ge "$timeout" ]; then
        echo "timeout after ${waited}s: local $local_head, pull request $pr_head"
        exit 1
    fi
    sleep 5
    waited=$((waited + 5))
done
