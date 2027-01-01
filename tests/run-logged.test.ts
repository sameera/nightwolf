import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import type { TestContext } from "node:test";
import { makeTempDir, repoRoot, run } from "./helpers.ts";
import type { RunResult } from "./helpers.ts";

const script: string = join(repoRoot, "skills/nxs.go/scripts/run-logged.sh");

test("run-logged keeps a failing exit code in its status and the log's last line", (t: TestContext): void => {
    const log: string = join(makeTempDir(t), "nested/run.log");
    const result: RunResult = run("bash", [script, log, "bash", "-c", "echo out; echo err >&2; exit 7"]);
    const lines: string[] = readFileSync(log, "utf8").trimEnd().split("\n");
    assert.equal(result.code, 7);
    assert.equal(lines.at(-1), "exit=7");
    assert.ok(lines.includes("out"));
    assert.ok(lines.includes("err"));
    assert.equal(result.stdout, "");
});

test("run-logged reports success and keeps arguments with spaces whole", (t: TestContext): void => {
    const log: string = join(makeTempDir(t), "run.log");
    const result: RunResult = run("bash", [script, log, "printf", "<%s>\\n", "a b", "c"]);
    const content: string = readFileSync(log, "utf8");
    assert.equal(result.code, 0);
    assert.match(content, /^<a b>\n<c>$/m);
    assert.match(content, /\nexit=0\n$/);
});

test("run-logged without a command is a usage error", (t: TestContext): void => {
    const result: RunResult = run("bash", [script, join(makeTempDir(t), "run.log")]);
    assert.equal(result.code, 2);
    assert.match(result.stderr, /^usage:/);
});
