import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { line, read, section, skill } from "./skill-text.ts";

const asking: string[] = section(read("SKILL.md"), "Asking the lead");
const rule: string = line(asking, "**Require answers only for what needs the lead.**");

test("#20 AC1: a question requires answers only for items that need the lead", (): void => {
    assert.match(rule, /the mode and the item's tier say to ask/);
    assert.match(rule, /Settle every other item yourself first/);
});

test("#20 AC1: batching gathers only the gates that need the lead", (): void => {
    assert.match(line(asking, "**Batch.**"), /every foreseeable gate that needs the lead/);
});

test("#20 AC2: settled choices and checks after the build are never a required answer", (): void => {
    assert.match(rule, /In `auto`, a small, reversible choice with a default and a check for after the build are never a required answer/);
    assert.match(rule, /may mention them in a status message/);
});

test("#20 AC3: the skill has an eval for a stage that returns all three items together", (): void => {
    const dir: string = "evals/mixed-items-ask-only-permission";
    assert.ok(existsSync(join(skill, dir, "case.yaml")));
    const prompt: string = read(`${dir}/prompt.md`);
    assert.match(prompt, /tags: \[nxs-go\]/);
    assert.match(prompt, /new permission/);
    assert.match(prompt, /keyboard/);
    assert.match(prompt, /only after they are built/);
    assert.equal(readdirSync(join(skill, dir, "graders")).length, 3);
});
