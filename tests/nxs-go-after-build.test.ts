import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { line, read, section, skill } from "./skill-text.ts";

const tiers: string = read("references/risk-tiers.md");
const stages: string = read("references/stages.md");
const prompts: string = read("references/prompts.md");
const skillText: string = read("SKILL.md");

test("#18 AC1: a check for after the build is Medium, so auto continues without asking", (): void => {
    const row: string = line(section(tiers, "Medium"), "only after the build");
    assert.match(row, /Do not ask the lead/);
    assert.match(row, /continue/);
    assert.match(tiers, /needs the built code, and the build does not wait on its result/);
});

test("#18 AC1: record approval accepts a clarification that is a check for after the build", (): void => {
    const row: string = line(section(tiers, "High"), "Approve the decision record");
    assert.match(row, /or was a check for after the build, listed as a follow-up/);
});

test("#18 AC1: the stage agent says which questions are checks for after the build", (): void => {
    assert.match(prompts, /^- whether it is a check a person can do only after the build\.$/m);
});

test("#18 AC1: the clarifications rows and SKILL.md agree with the tier table", (): void => {
    const rows: string[] = stages.split("\n").filter((row: string): boolean => row.startsWith("| Clarifications |"));
    assert.equal(rows.length, 2);
    for (const row of rows) {
        assert.match(row, /check possible only after the build is Medium/);
    }
    assert.match(line(skillText.split("\n"), "**Checks after the build.**"), /`auto`[^.]*follow-up[^.]*\. In `semi`, ask/);
});

test("#18 AC2: the final report lists each check as a follow-up that says what to check", (): void => {
    const report: string = skillText.slice(skillText.indexOf("End with this layout:"));
    assert.match(report, /^## Follow-ups\n<[^>]*after the build[^>]*what to check[^>]*>$/m);
    assert.match(line(section(tiers, "Medium"), "only after the build"), /final report[^|]*follow-up[^|]*what to check/);
});

test("#18 AC2: the ledger keeps the follow-ups, so a restarted run still reports them", (): void => {
    assert.match(section(skillText, "State").join("\n"), /^- Follow-ups:.*what to check/m);
});

test("#18 AC3: something a person must do before implementation is still Critical", (): void => {
    line(section(tiers, "Critical"), "needs a person, a real sign-in or a team agreement before implementation");
    assert.match(line(section(tiers, "Medium"), "only after the build"), /needs a person before implementation[^|]*Critical/);
});

test("#18 AC4: the skill has an eval for a check that is possible only after the build", (): void => {
    const dir: string = "evals/check-after-build";
    assert.ok(existsSync(join(skill, dir, "case.yaml")));
    assert.match(read(`${dir}/prompt.md`), /tags: \[nxs-go\]/);
    assert.ok(readdirSync(join(skill, dir, "graders")).length > 0);
});
