import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { repoRoot } from "./helpers.ts";

const skill: string = join(repoRoot, "skills/nxs.go");

function read(path: string): string {
    return readFileSync(join(skill, path), "utf8");
}

/** The lines of one "## " section, without its heading. */
function section(text: string, heading: string): string[] {
    const lines: string[] = text.split("\n");
    const start: number = lines.indexOf(`## ${heading}`);
    assert.notEqual(start, -1, `no section "${heading}"`);
    const end: number = lines.findIndex((line: string, i: number): boolean => i > start && line.startsWith("## "));
    return lines.slice(start + 1, end === -1 ? undefined : end);
}

/** The one line that contains the given text. */
function line(lines: string[], needle: string): string {
    const found: string[] = lines.filter((candidate: string): boolean => candidate.includes(needle));
    assert.equal(found.length, 1, `expected one line with "${needle}", found ${found.length}`);
    return found[0];
}

const tiers: string = read("references/risk-tiers.md");
const stages: string = read("references/stages.md");
const skillText: string = read("SKILL.md");

test("#17 AC1: a small reversible choice with a default is Medium, so auto takes the default", (): void => {
    const row: string = line(section(tiers, "Medium"), "small, reversible clarification");
    assert.match(row, /no cited source/);
    assert.match(row, /stated scope or a design artifact gives a default/);
    assert.match(row, /Take the default/);
});

test("#17 AC1: record approval accepts a clarification settled by its default", (): void => {
    const row: string = line(section(tiers, "High"), "Approve the decision record");
    assert.match(row, /settled from a cited source, or was a small, reversible choice settled by its default/);
});

test("#17 AC2: the settled choice goes in the log and the final report", (): void => {
    const row: string = line(section(tiers, "Medium"), "small, reversible clarification");
    assert.match(row, /log and in the final report/);
});

test("#17 AC3: with no default, or a choice that is not small and reversible, the run asks", (): void => {
    const row: string = line(section(tiers, "High"), "changes scope or what the user sees");
    assert.match(row, /With no source, ask, unless it is a small, reversible choice with a default/);
    assert.match(tiers, /needs only an ordinary code change/);
    assert.match(tiers, /stored data, permissions, spending or another person's work is not/);
});

test("#17 AC4: a semi run still asks, because it asks about Medium decisions", (): void => {
    assert.match(skillText, /^\| Medium \| Decide, log with the reason \| Ask \|$/m);
    assert.match(line(skillText.split("\n"), "**Scope and design questions.**"), /`semi`, ask/);
});

test("#17: the unlisted-decisions rule, the clarifications rows and SKILL.md agree with the tier table", (): void => {
    assert.match(section(tiers, "Unlisted decisions").join("\n"), /small, reversible choice with a default[^.]*Medium/);
    const rows: string[] = stages.split("\n").filter((row: string): boolean => row.startsWith("| Clarifications |"));
    assert.equal(rows.length, 2);
    for (const row of rows) {
        assert.match(row, /small, reversible one[^|]*default[^|]*Medium/);
    }
    assert.match(line(skillText.split("\n"), "**Scope and design questions.**"), /small, reversible choice[^|]*default/);
});

test("#17 AC5: the skill has an eval for a small reversible choice with a default", (): void => {
    const dir: string = "evals/clarification-small-reversible-default";
    assert.ok(existsSync(join(skill, dir, "case.yaml")));
    assert.match(read(`${dir}/prompt.md`), /tags: \[nxs-go\]/);
});
