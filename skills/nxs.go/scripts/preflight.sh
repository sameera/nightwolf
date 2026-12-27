#!/usr/bin/env bash
# Read-only state report, before an orchestrated run starts.
#
# Usage: preflight.sh <issue-number>
#        preflight.sh --new
#
# --new is for a run started from a description, before any issue exists. It
# leaves out the sections about one issue.
#
# Changes nothing: no fetch into branches, no writes to GitHub. It runs
# "git fetch" only to compare the checkout with its remote. Each section
# prints even when an earlier one fails, so read the whole output.

set -u

if [ "$#" -lt 1 ]; then
    echo "usage: preflight.sh <issue-number> | --new" >&2
    exit 2
fi

issue="$1"

section() {
    echo
    echo "== $1"
}

section "nexus version"
nexus version 2>&1 | sed 's/\x1b\[[0-9;]*m//g' | head -n 3

section "workspace shape (this skill supports single-repo only)"
nexus workspace status 2>&1 | sed 's/\x1b\[[0-9;]*m//g' | head -n 12

section "repository and login"
login="$(gh api user --jq .login 2>/dev/null)"
repo="$(gh repo view --json nameWithOwner --jq .nameWithOwner 2>/dev/null)"
owner="${repo%%/*}"
echo "login=$login"
echo "repo=$repo"
if [ -n "$login" ] && [ "$login" = "$owner" ]; then
    echo "single-owner=yes (the repository owner is the authenticated login)"
else
    echo "single-owner=no (record approval, distillation merge and answer lines become: ask)"
fi

section "checkout"
echo "path=$(git rev-parse --show-toplevel 2>/dev/null)"
branch="$(git rev-parse --abbrev-ref HEAD 2>/dev/null)"
echo "branch=$branch"
dirty="$(git status --porcelain 2>/dev/null | wc -l | tr -d ' ')"
echo "uncommitted-files=$dirty"
if git fetch --quiet 2>/dev/null; then
    upstream="$(git rev-parse --abbrev-ref --symbolic-full-name '@{u}' 2>/dev/null)"
    if [ -n "$upstream" ]; then
        echo "upstream=$upstream"
        echo "behind=$(git rev-list --count "HEAD..$upstream" 2>/dev/null)"
        echo "ahead=$(git rev-list --count "$upstream..HEAD" 2>/dev/null)"
    else
        echo "upstream=none"
    fi
else
    echo "fetch failed: could not compare with the remote"
fi

section "implement prerequisites"
test_command="$(nexus config resolve test-command 2>/dev/null | sed 's/\x1b\[[0-9;]*m//g')"
if [ -n "$test_command" ]; then
    echo "test-command=$test_command"
else
    echo "test-command=MISSING (implement will refuse without --test-command)"
fi
if git check-ignore -q .nexus/tmp/ 2>/dev/null; then
    echo ".nexus/tmp/ ignored=yes"
else
    echo ".nexus/tmp/ ignored=NO"
fi

section "running implement or distill processes"
pgrep -af "nexus (implement|distill)" 2>/dev/null || echo "none"

section "open distillation pull requests (land these first, in epic order)"
gh pr list --state open --limit 50 --json number,headRefName,title,createdAt \
    --jq '.[] | select(.headRefName | startswith("distill/")) | "#\(.number)  \(.headRefName)  opened \(.createdAt)  \(.title)"' 2>/dev/null
echo "(end of list)"

section "undrained queue entries"
if [ -d .nexus/queue ]; then
    ls -1 .nexus/queue 2>/dev/null || true
else
    echo "none"
fi

if [ "$issue" = "--new" ]; then
    section "issue"
    echo "none yet (run started from a description)"
    section "worktrees"
    git worktree list 2>/dev/null
    exit 0
fi

section "issue $issue"
gh issue view "$issue" --json number,title,state,labels,author \
    --jq '"#\(.number) [\(.state)] \(.title)\nauthor=\(.author.login)\nlabels=\([.labels[].name] | join(", "))"' 2>&1

# A stub is an epic that is not planned yet. It also carries the epic label, so
# only the repository's unplanned label tells the two apart.
unplanned="$(nexus config resolve unplanned-label 2>/dev/null | sed 's/\x1b\[[0-9;]*m//g')"
stub=unknown
if [ -n "$unplanned" ] &&
    names="$(gh issue view "$issue" --json labels --jq '.labels[].name' 2>/dev/null)"; then
    if printf '%s\n' "$names" | grep -Fxiq -- "$unplanned"; then
        stub=yes
    else
        stub=no
    fi
fi
echo "unplanned-label=${unplanned:-MISSING}"
echo "stub=$stub"

section "sub-issues of $issue"
if [ -n "$repo" ]; then
    if subs="$(gh api "repos/$repo/issues/$issue/sub_issues" \
        --jq '.[] | "#\(.number) [\(.state)] \(.title)  labels=\([.labels[].name] | join(","))"' 2>/dev/null)"; then
        [ -n "$subs" ] && echo "$subs"
    else
        echo "(could not read sub-issues)"
    fi
fi
echo "(end of list)"

section "open pull requests on an epic branch for $issue"
gh pr list --state all --limit 20 --head "nxs/epic-$issue" --json number,state,isDraft,headRefOid,title \
    --jq '.[] | "#\(.number) [\(.state)] draft=\(.isDraft) head=\(.headRefOid[0:10])  \(.title)"' 2>/dev/null
echo "(end of list)"

section "worktrees"
git worktree list 2>/dev/null
