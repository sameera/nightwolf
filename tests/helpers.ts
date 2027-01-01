import { spawnSync } from "node:child_process";
import type { SpawnSyncReturns } from "node:child_process";
import { chmodSync, mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, dirname, join } from "node:path";
import type { TestContext } from "node:test";
import { fileURLToPath } from "node:url";

export const repoRoot: string = dirname(dirname(fileURLToPath(import.meta.url)));

export interface RunResult {
    code: number | null;
    stdout: string;
    stderr: string;
}

export interface RunOptions {
    cwd?: string;
    env?: Record<string, string>;
}

/** A temporary folder that is removed when the test ends. */
export function makeTempDir(t: TestContext): string {
    const dir: string = realpathSync(mkdtempSync(join(tmpdir(), "nightwolf-test-")));
    t.after((): void => rmSync(dir, { recursive: true, force: true }));
    return dir;
}

/** The caller's environment without GIT_* variables, which could point git at another repository. */
function cleanEnv(): NodeJS.ProcessEnv {
    return Object.fromEntries(
        Object.entries(process.env).filter(([key]): boolean => !key.startsWith("GIT_")),
    );
}

export function run(command: string, args: string[], options: RunOptions = {}): RunResult {
    const result: SpawnSyncReturns<string> = spawnSync(command, args, {
        cwd: options.cwd,
        env: { ...cleanEnv(), ...options.env },
        encoding: "utf8",
        timeout: 30_000,
    });
    if (result.error) {
        throw result.error;
    }
    return { code: result.status, stdout: result.stdout, stderr: result.stderr };
}

/** Write fake executables, given as bash bodies, and return a PATH that finds them first. */
export function fakePath(dir: string, commands: Record<string, string>): string {
    const bin: string = join(dir, "bin");
    mkdirSync(bin, { recursive: true });
    for (const [name, body] of Object.entries(commands)) {
        const file: string = join(bin, name);
        writeFileSync(file, `#!/usr/bin/env bash\n${body}\n`);
        chmodSync(file, 0o755);
    }
    return `${bin}${delimiter}${process.env.PATH ?? ""}`;
}

/** Create a git repository with one empty commit and return its path. */
export function makeGitRepo(dir: string): string {
    const repo: string = join(dir, "repo");
    mkdirSync(repo);
    const commands: string[][] = [
        ["init", "--quiet", "--initial-branch=main"],
        [
            "-c", "user.name=Test", "-c", "user.email=test@example.com", "-c", "commit.gpgsign=false",
            "commit", "--quiet", "--allow-empty", "-m", "initial",
        ],
    ];
    for (const args of commands) {
        const result: RunResult = run("git", args, { cwd: repo });
        if (result.code !== 0) {
            throw new Error(`git ${args.join(" ")} failed: ${result.stderr}`);
        }
    }
    return repo;
}
