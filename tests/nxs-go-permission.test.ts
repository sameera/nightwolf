import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { line, read, section, skill } from "./skill-text.ts";

const tiers: string = read("references/risk-tiers.md");
const stages: string = read("references/stages.md");
const prompts: string = read("references/prompts.md");
const skillText: string = read("SKILL.md");

const rule: string = section(skillText, "A new or wider permission").join("\n");
const criticalRow: string = line(section(tiers, "Critical"), "| Adding or widening a permission");

test("#19 AC1: a new or wider permission is Critical, whatever another row or source says", (): void => {
    assert.match(tiers, /A \*\*new or wider permission\*\* is/);
    assert.match(criticalRow, /even when another row or a cited source/);
    assert.match(section(tiers, "Unlisted decisions").join("\n"), /new or wider permission[^.]*: Critical/);
});

test("#19 AC1: the run tells the lead at once which permission and why, and asks, at every stage", (): void => {
    assert.match(rule, /any stage/);
    assert.match(rule, /At once, tell the lead which permission and why, and ask for approval/);
});

test("#19 AC1: stage agents return a permission with what it is and why", (): void => {
    assert.match(prompts, /^- Return any new or wider permission at once: which permission and why\.$/m);
});

test("#19 AC2: an epic that names an unapproved permission gets no issue filed", (): void => {
    assert.match(rule, /file no issue for that epic/);
    assert.match(line(section(tiers, "Medium"), "Epic approval digest"), /unapproved new or wider permission[^|]*Critical/);
    assert.match(line(stages.split("\n"), "**No issue before approval:**"), /new or wider permission[^.]*lead/);
});

test("#19 AC3: the lead approves a record with a permission, also when the grant comes later", (): void => {
    assert.match(line(section(tiers, "High"), "Approve the decision record"), /The record adds or widens no permission/);
    assert.match(rule, /even when a person must still grant it later/);
    assert.match(rule, /A standing grant does not cover it/);
    assert.match(rule, /does not approve the decision record/);
});

test("#19 AC3: the gate tables of both planning stages agree with the tier table", (): void => {
    const rows: string[] = stages.split("\n").filter((row: string): boolean => row.startsWith("| A new or wider permission |"));
    assert.equal(rows.length, 2);
    for (const row of rows) {
        assert.match(row, /Critical/);
    }
});

test("#19 AC3: the run does not build or merge on an unapproved permission", (): void => {
    assert.match(rule, /start no implement run/);
    assert.match(line(section(tiers, "High"), "| Merge the epic PR"), /no permission the lead has not approved/);
});

test("#19 AC4: a record that touches security, credentials, billing or accounts still goes to the lead", (): void => {
    const row: string = line(section(tiers, "High"), "Approve the decision record");
    assert.match(row, /Neither the record nor a clarification touches billing, credentials, security or accounts/);
});

test("#19 AC5: the skill has an eval for a permission at the epic stage and one in a record", (): void => {
    for (const name of ["permission-at-epic-stage", "permission-in-decision-record"]) {
        const dir: string = `evals/${name}`;
        assert.ok(existsSync(join(skill, dir, "case.yaml")), name);
        assert.match(read(`${dir}/prompt.md`), /tags: \[nxs-go\]/);
        assert.ok(readdirSync(join(skill, dir, "graders")).length > 0, name);
    }
});
