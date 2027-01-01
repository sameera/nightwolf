import assert from "node:assert/strict";
import { existsSync, mkdirSync, readFileSync, readlinkSync, symlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import type { TestContext } from "node:test";
import { makeTempDir, repoRoot, run } from "./helpers.ts";
import type { RunResult } from "./helpers.ts";

const script: string = join(repoRoot, "skills/install.sh");
const skill: string = join(repoRoot, "skills/nxs.go");

function install(dest: string, ...args: string[]): RunResult {
    return run("bash", [script, ...args], { env: { CLAUDE_SKILLS_DIR: dest } });
}

test("install links the skill and creates the destination", (t: TestContext): void => {
    const dest: string = join(makeTempDir(t), "nested/skills");
    const result: RunResult = install(dest);
    assert.equal(result.code, 0, result.stderr);
    assert.equal(readlinkSync(join(dest, "nxs.go")), skill);
    assert.match(result.stdout, /^linked /m);
});

test("install run twice reports the existing link as ok", (t: TestContext): void => {
    const dest: string = makeTempDir(t);
    install(dest);
    const result: RunResult = install(dest);
    assert.equal(result.code, 0, result.stderr);
    assert.match(result.stdout, /^ok /m);
    assert.equal(readlinkSync(join(dest, "nxs.go")), skill);
});

test("install and uninstall leave a real folder alone", (t: TestContext): void => {
    const dest: string = makeTempDir(t);
    const file: string = join(dest, "nxs.go/SKILL.md");
    mkdirSync(join(dest, "nxs.go"));
    writeFileSync(file, "mine");
    for (const args of [[], ["--uninstall"]]) {
        const result: RunResult = install(dest, ...args);
        assert.equal(result.code, 0, result.stderr);
        assert.match(result.stdout, /^skipped /m);
        assert.equal(readFileSync(file, "utf8"), "mine");
    }
});

test("install and uninstall leave a link to another place alone, even a broken one", (t: TestContext): void => {
    const dest: string = makeTempDir(t);
    const other: string = join(dest, "missing");
    symlinkSync(other, join(dest, "nxs.go"));
    for (const args of [[], ["--uninstall"]]) {
        const result: RunResult = install(dest, ...args);
        assert.equal(result.code, 0, result.stderr);
        assert.match(result.stdout, /^skipped /m);
        assert.equal(readlinkSync(join(dest, "nxs.go")), other);
    }
});

test("uninstall removes its own link and keeps the skill", (t: TestContext): void => {
    const dest: string = makeTempDir(t);
    install(dest);
    const result: RunResult = install(dest, "--uninstall");
    assert.equal(result.code, 0, result.stderr);
    assert.match(result.stdout, /^removed /m);
    assert.equal(existsSync(join(dest, "nxs.go")), false);
    assert.equal(existsSync(join(skill, "SKILL.md")), true);
});
