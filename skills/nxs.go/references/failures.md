# When a command stops

Read the stop text first. It names the stage, what was kept, and often the remedy. Prefer the narrowest retry. Report tool defects even when a workaround exists.

Version-specific rows may be out of date: check `nexus version` and the usage text.

Contents: [Implement](#nexus-implement) · [Record and epic stages](#record-and-epic-stages) · [Close](#nexus-close) · [Distill](#nexus-distill) · [Harness and shell](#harness-and-shell)

## `nexus implement`

| Stop text | Cause | Response | Tier |
|---|---|---|---|
| `stopped at fix (round N): escalation, for the lead to decide or to revise the record` | The code cannot satisfy both the epic and a guarantee, invariant or decision. The most common stop | Look for a code fix that keeps every guarantee. Else prepare options, a recommendation and the drafted answer line, and ask. See `receipt.md` | High or Critical |
| `stopped at fix: round N left the same items open` | A stale verdict, or a fix that does not land | Re-run analyze in full, then one re-run or a fix agent | Low to Medium |
| `stopped at fix: the round cap … was reached` | Rounds exhausted | Report with the open items. Do not loop | Ask |
| `stopped at analyze: analyze published no verdict` | The headless analyze died, sometimes on a usage limit | Wait for the reset, re-run, tell the lead | Low |
| `stopped at test-run: … not the head of pull request` | GitHub had not yet reported the pushed head | `scripts/wait-pr-head.sh <pr>`, then re-run | Low |
| `stopped at test-run` with exit 127 | The test command is not runnable as stored, or a tool is missing from `PATH` | `--test-command` override or fix `PATH`; report | Low |
| `stopped at story #N: the session ended blocked: … fails on the baseline` | A test fails on the base commit, outside the story | A small fix commit for the flaky test, or update the base. Restore the rejected ref before the re-run | High (hand-written code) |
| `stopped at story #N: … missing from this branch` | The run branch was cut from a stale base | Bring the base up to date. Do not pull the base into the run branch | Medium |
| `stopped at story-commit-check: … failed … and passed on a retry` | A new test is flaky or too slow under the full suite | Restore `refs/nexus/rejected/epic-<N>/story-<S>`, fix the test, keep one commit ending `Closes #<S>`, re-run | High (hand-written code) |
| `stopped at story-commit-check`, or `the session ran no turn` | A session failure, or two commits for one story | Re-run once. Find the cause before a second identical retry | Low |
| `stopped at story #N: … before implementation` item | It needs a person or a real sign-in | Ask | Critical |
| `stopped at preflight: no test command …` | The setting is missing | `--test-command` for this run; report the missing setting | Low |
| `stopped at preflight: the working tree has uncommitted changes` | Someone else's work, or this run's leftover | Dedicated worktree; or commit this run's own leftover. Never stash the lead's work | Low |
| `stopped at preflight: … at the base commit` | A flaky or broken base suite | Retry once, then find the cause. Changing the base branch needs the lead | Low, then Critical |
| `stopped at preflight: the decision record … is not approved` | The record is open | Go back to the record stage | Per tier table |
| `stopped at preflight: branch … holds merge commit` | The base was merged into the run branch | If the merge is unpushed, reset the branch to its remote copy with `git reset --keep` | Low |
| `stopped at pull-request: pull request create failed` | An empty branch, or a branch equal to the base | Re-run; restore the rejected commit if the work is there. Do not open the PR by hand | Low; a hand-made PR is Critical |
| `You've hit your … limit` | Usage limit | Wait for the reset, re-run, tell the lead | Low |

After any story stop, the rejected work is kept at `refs/nexus/rejected/epic-<N>/story-<S>`. A plain re-run rebuilds that story from scratch; restore the ref first when the work is good.

## Record and epic stages

| Symptom | Cause | Response | Tier |
|---|---|---|---|
| Filing the record fails because one exists | A concurrent run filed it | Stop, compare the two, ask | Critical |
| The amendment check lists pending changes | Epic or story wording differs from a decision | Apply the exact wording, re-run the record | Per tier table |
| The apply tool cannot place a change | It replaces text; it cannot add a line | Direct issue edit with the diff shown | Medium |
| A concept-change line "cannot be read" | The checker cannot parse the quoted text | Report the defect. If you reword to pass, say exactly what changed | Medium |
| A closure check fails on a story name | Punctuation makes the name not match | Fix the text | Low |
| The reading list rejects a page | Only offered pages are accepted | Use the offer | Low |

## `nexus close`

| Stop text | Cause | Response | Tier |
|---|---|---|---|
| The checkout does not hold the merge commit | The checkout is behind | `git fetch`, update the base branch, re-run | Low |
| `story #S was never reviewed: no verdict on #PR names it` | The PR was merged with no analyze verdict | `/nxs.analyze --pr <N>` in an agent, re-run close | Medium |
| A sub-issue is open | A story did not close, the record was reopened, or a follow-up was added as a sub-issue | Report. Close never closes sub-issues, and neither do you | Ask |
| The verdict is stale | A push after the last analyze | Re-check the head, then re-run | Low |

## `nexus distill`

| Symptom | Cause | Response | Tier |
|---|---|---|---|
| Refuses: a distillation PR is already open | An earlier one has not landed | Review and land it, or report | Per tier table |
| Validator: a page exceeds the word cap, on a page an earlier epic owns | An earlier epic's distillation is open or missing | Land distillations in epic order, then redo this one | Medium |
| Validator: over the cap on a page this run wrote | Too much text | Tighten the wording | Low |
| Push rejected, branch diverged | Close pushed the branch, then distill rebased it | Merge the remote copy, plain push. No force-push | Low |
| `gh pr merge` refuses: conflicts | Another distillation merged first | Keep both sides, regenerate derived files, validator at zero blocking, push, merge | High |
| Record hash mismatch | The record was revised after close | Name `nexus close --recover <epic>` and ask | Critical |
| Refuses: hub or member checkout | Not a single-repo workspace | This skill stops; tell the lead | — |

## Harness and shell

| Symptom | Cause | Response |
|---|---|---|
| A background task notice says "exit code 0" | The notice reports the last command in the chain | Read the log's `exit=` line. `scripts/run-logged.sh` writes it and exits with the real code |
| A failed command looked successful | Its output was piped to `tail` or `grep` | Do not pipe long commands. Redirect to a log and read the log |
| An agent reports "completed" seconds after dispatch | It started background work | Treat it as interim; wait |
| "Background agent … didn't finish before the previous session ended" | A restart killed it | Check its worktree for partial work, then re-dispatch with that state in the prompt. Do it at once |
| A subagent reports test failures under load | Timeouts from parallel suites | Re-run the failing file alone before believing it |
| `<verb> --help` prints an error | Some verbs have no help flag | The usage text is in the error, or in `nexus --help` |
| A permission or policy denial | Policy | Do not route around it. Report it |
| A launcher shell was killed but the command lives | Something killed the parent | Find the process and watch it. Do not launch a second run |
