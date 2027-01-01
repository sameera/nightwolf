import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import type { TestContext } from "node:test";
import { fakePath, makeGitRepo, makeTempDir, repoRoot, run } from "./helpers.ts";
import type { RunResult } from "./helpers.ts";

const script: string = join(repoRoot, "skills/nxs.go/scripts/preflight.sh");

const fakeNexus: string = `
case "$*" in
    "config resolve test-command") printf '%s' "\${TEST_COMMAND:-}" ;;
    "config resolve unplanned-label") printf '%s' "\${UNPLANNED_LABEL:-}" ;;
esac`;

// Answers with what gh prints after applying --jq.
const fakeGh: string = `
case "$*" in
    "api user "*) echo "\${LOGIN:-octo}" ;;
    "repo view "*) echo "octo/demo" ;;
    "issue view "*"--json labels "*) [ -z "\${LABELS_FAIL:-}" ] || exit 1; printf '%s\\n' "\${LABELS:-}" ;;
esac`;

interface PreflightOptions {
    args?: string[];
    env?: Record<string, string>;
    gh?: string;
    gitignore?: string;
}

function preflight(t: TestContext, options: PreflightOptions = {}): RunResult {
    const dir: string = makeTempDir(t);
    const path: string = fakePath(dir, { nexus: fakeNexus, gh: options.gh ?? fakeGh });
    const repo: string = makeGitRepo(dir);
    if (options.gitignore !== undefined) {
        writeFileSync(join(repo, ".gitignore"), options.gitignore);
    }
    return run("bash", [script, ...(options.args ?? ["5"])], {
        cwd: repo,
        env: { ...options.env, PATH: path },
    });
}

test("preflight without an argument is a usage error", (t: TestContext): void => {
    const result: RunResult = preflight(t, { args: [] });
    assert.equal(result.code, 2);
    assert.match(result.stderr, /^usage:/);
});

test("preflight --new leaves out the sections about one issue", (t: TestContext): void => {
    const result: RunResult = preflight(t, { args: ["--new"] });
    assert.equal(result.code, 0, result.stderr);
    assert.match(result.stdout, /none yet \(run started from a description\)/);
    assert.match(result.stdout, /^== worktrees$/m);
    assert.doesNotMatch(result.stdout, /^stub=|sub-issues of/m);
});

test("preflight reports a declared and a missing test command", (t: TestContext): void => {
    const declared: RunResult = preflight(t, { env: { TEST_COMMAND: "bash scripts/test.sh" } });
    assert.match(declared.stdout, /^test-command=bash scripts\/test\.sh$/m);
    const missing: RunResult = preflight(t);
    assert.match(missing.stdout, /^test-command=MISSING/m);
});

test("preflight tells a stub from a planned epic by the unplanned label", (t: TestContext): void => {
    const env: Record<string, string> = { UNPLANNED_LABEL: "needs-plan" };
    const stub: RunResult = preflight(t, { env: { ...env, LABELS: "epic\nNeeds-Plan" } });
    assert.match(stub.stdout, /^stub=yes$/m);
    const planned: RunResult = preflight(t, { env: { ...env, LABELS: "epic\nneeds-plan-later" } });
    assert.match(planned.stdout, /^stub=no$/m);
});

test("preflight reports stub=unknown when the label or the issue cannot be read", (t: TestContext): void => {
    const noLabel: RunResult = preflight(t, { env: { LABELS: "epic" } });
    assert.match(noLabel.stdout, /^unplanned-label=MISSING$/m);
    assert.match(noLabel.stdout, /^stub=unknown$/m);
    const noIssue: RunResult = preflight(t, { env: { UNPLANNED_LABEL: "needs-plan", LABELS_FAIL: "1" } });
    assert.match(noIssue.stdout, /^stub=unknown$/m);
});

test("preflight reports whether the login owns the repository", (t: TestContext): void => {
    assert.match(preflight(t).stdout, /^single-owner=yes/m);
    assert.match(preflight(t, { env: { LOGIN: "guest" } }).stdout, /^single-owner=no/m);
});

test("preflight reports uncommitted files and whether .nexus/tmp/ is ignored", (t: TestContext): void => {
    const plain: RunResult = preflight(t);
    assert.match(plain.stdout, /^uncommitted-files=0$/m);
    assert.match(plain.stdout, /^\.nexus\/tmp\/ ignored=NO$/m);
    const ignored: RunResult = preflight(t, { gitignore: ".nexus/tmp/\n" });
    assert.match(ignored.stdout, /^uncommitted-files=1$/m);
    assert.match(ignored.stdout, /^\.nexus\/tmp\/ ignored=yes$/m);
});

test("preflight prints every section when gh fails", (t: TestContext): void => {
    const result: RunResult = preflight(t, { gh: "exit 1" });
    assert.equal(result.code, 0, result.stderr);
    assert.match(result.stdout, /^single-owner=no/m);
    assert.match(result.stdout, /^== sub-issues of 5$/m);
    assert.match(result.stdout, /^== worktrees$/m);
});
