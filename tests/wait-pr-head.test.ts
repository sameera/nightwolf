import assert from "node:assert/strict";
import { join } from "node:path";
import { test } from "node:test";
import type { TestContext } from "node:test";
import { fakePath, makeGitRepo, makeTempDir, repoRoot, run } from "./helpers.ts";
import type { RunResult } from "./helpers.ts";

const script: string = join(repoRoot, "skills/nxs.go/scripts/wait-pr-head.sh");

/** Run the script in a new repository with a fake gh, and a sleep that returns at once. */
function wait(t: TestContext, gh: string, ...args: string[]): RunResult {
    const dir: string = makeTempDir(t);
    const path: string = fakePath(dir, { gh, sleep: "exit 0" });
    return run("bash", [script, ...args], {
        cwd: makeGitRepo(dir),
        env: { PATH: path, STATE: join(dir, "called") },
    });
}

test("wait-pr-head succeeds when the heads match", (t: TestContext): void => {
    const result: RunResult = wait(t, "git rev-parse HEAD", "12");
    assert.equal(result.code, 0, result.stderr);
    assert.match(result.stdout, /^match: pull request 12 /);
});

test("wait-pr-head polls until GitHub reports the new head", (t: TestContext): void => {
    const gh: string = "if [ -e \"$STATE\" ]; then git rev-parse HEAD; else touch \"$STATE\"; echo old; fi";
    const result: RunResult = wait(t, gh, "12");
    assert.equal(result.code, 0, result.stderr);
    assert.match(result.stdout, /^match:/);
});

test("wait-pr-head times out when the head never matches", (t: TestContext): void => {
    const result: RunResult = wait(t, "echo old", "12", "10");
    assert.equal(result.code, 1);
    assert.match(result.stdout, /^timeout after 10s: .* pull request old$/m);
});

test("wait-pr-head exits 2 when gh fails", (t: TestContext): void => {
    const result: RunResult = wait(t, "exit 1", "12");
    assert.equal(result.code, 2);
    assert.match(result.stderr, /could not read pull request 12/);
});

test("wait-pr-head without a pull request is a usage error", (t: TestContext): void => {
    const result: RunResult = wait(t, "exit 1");
    assert.equal(result.code, 2);
    assert.match(result.stderr, /^usage:/);
});
