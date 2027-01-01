import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { repoRoot } from "./helpers.ts";

export const skill: string = join(repoRoot, "skills/nxs.go");

export function read(path: string): string {
    return readFileSync(join(skill, path), "utf8");
}

/** The lines of one "## " section, without its heading. */
export function section(text: string, heading: string): string[] {
    const lines: string[] = text.split("\n");
    const start: number = lines.indexOf(`## ${heading}`);
    assert.notEqual(start, -1, `no section "${heading}"`);
    const end: number = lines.findIndex((line: string, i: number): boolean => i > start && line.startsWith("## "));
    return lines.slice(start + 1, end === -1 ? undefined : end);
}

/** The one line that contains the given text. */
export function line(lines: string[], needle: string): string {
    const found: string[] = lines.filter((candidate: string): boolean => candidate.includes(needle));
    assert.equal(found.length, 1, `expected one line with "${needle}", found ${found.length}`);
    return found[0];
}
