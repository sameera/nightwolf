# Stages

What each stage is, how to run it, and how to know it finished. When this file and the installed stage text disagree, the installed text wins: read the command file and `nexus <verb>` usage.

Contents: [Kinds of stage](#kinds-of-stage) · [1 Epic](#1-nxsepic) · [2 Decision record](#2-nxsdecision-record) · [3 Implement](#3-nexus-implement) · [4 Receipt](#4-the-receipt) · [5 Design check](#5-design-check) · [6 Merge](#6-merge) · [7 Close](#7-nexus-close) · [8 Distill](#8-nexus-distill) · [9 Distillation PR](#9-distillation-pr) · [Routing elsewhere](#routing-elsewhere)

## Kinds of stage

| Stage | Kind | Asks? |
|---|---|---|
| `/nxs.epic`, `/nxs.decision-record`, `/nxs.hld` | Interactive, model | Yes, at named gates. No unattended form |
| `nexus implement`, `nexus distill` | Headless command | Never. Stops with exit 1 and a reason |
| `/nxs.analyze` | Model, runs inside implement | No approval gate |
| `nexus close` | Plain command, no model | Never. Prints `STOP / reason / remedy` |

The `nexus epic`, `nexus decision-record` and `nexus analyze` verbs open an interactive terminal session. Do not launch those; dispatch the slash command inside an agent instead.

## 1. `/nxs.epic`

**When:** the issue is a stub or a plain issue, not yet a planned epic with stories, or the run started from a description. `/nxs.epic <stub-number>` promotes a stub; `/nxs.epic --from #<n>` starts from a plain issue; `/nxs.epic <description>` starts from the lead's description.

**A stub:** the unplanned label decides, not the epic label. See "A stub" in `SKILL.md`. The argument is the issue number alone. No later stage starts while the issue carries the label. See "After promoting a stub" in `SKILL.md` for what follows the promotion. A split, a refused approval or a partial filing ends the run.

**How:** a subagent runs the stage with the gate-carrying prompt (`prompts.md`). Give it the issue text and any design artifact path.

**From a description:** the stage's argument is the lead's description, word for word, without the run settings. Do not reword, summarise, expand or correct it. The subagent returns every question to you. Rate each one by the same mode and risk rules as for an epic planned from an issue. The description is the source that decides which stories were asked for.

**No issue before approval:** approval is yours or the lead's to give, by the tier tables. Until it is given, nothing is filed: no epic, story, stub or feature issue. An epic that names a new or wider permission needs the lead's approval of that permission first. This holds while you wait for the lead and when the run stops. An unattended run that needs the lead stops with the question and the draft, and files nothing.

**Gates and where they sit:**

| Gate | Tier |
|---|---|
| Resume or new | Low |
| Sharpness: the goals cannot be stated | Stop the pipeline; the stage refers to `/nxs.discover`. Tell the lead |
| Right-size | Medium when the stage recommends; High otherwise |
| Feature placement | Medium for an existing feature; High for a new one |
| Clarifications | Low, High or Critical, by what the options change. One that adds or widens a permission is Critical. A small, reversible one with no cited source and a default in the stated scope or a design artifact is Medium. A check possible only after the build is Medium |
| Approval digest | Medium. Tick what the issue, stub or description names; untick unsourced model additions |
| A new or wider permission | Critical. Ask as soon as you know of it. File no issue for the epic until the lead approves it |

**A description that does not end in one epic:** a split files stubs, and an underspecified intent files nothing and names `/nxs.discover`. Both end the run. See "After planning a description" in `SKILL.md`.

**Done when:** the epic and one issue per story are filed, and the epic carries `needs-design` (complexity M and above) or goes straight to implementation (size S skips the record).

## 2. `/nxs.decision-record`

**When:** the epic carries `needs-design`.

**How:** one long-lived subagent runs the stage and returns its gates. Resume that same agent with your answers; the architect's analysis lives only in it. While it works, read the epic, the product context and the concept pages the epic lists, so your answers have sources.

**Design artifact:** if one was found at preflight, tell the stage agent the record must carry it as guarantees: layout, placement, and parity with any sibling view. Analyze then checks those like any other guarantee. Past clean receipts have covered builds that did not match their mock, because nothing the mock showed was written down.

**Gates:**

| Gate | Tier |
|---|---|
| Clarifications | Low when every option stays in the epic's text; High when scope or user-visible behaviour changes; Critical for spend, credentials, a new or wider permission, or a principle with no source. A small, reversible one with no cited source and a default in the stated scope or a design artifact is Medium. A check possible only after the build is Medium |
| Pending wording changes (blockers) | Medium when they write down a settled decision; High when they reverse something written; ask when one adds scope no story states |
| Filing checkpoint | Low once no blocker is open |
| Approval | High, with preconditions |
| A new or wider permission | Critical. Ask as soon as you know of it. The lead approves the record, not you |

**Wording changes:** apply through the stage's apply tool using the architect's exact strings, then re-run the record so the digest covers the amended text, then confirm the amendment check returns nothing. Clear blockers before approval even though the stage allows approving with them open. Never rewrite a pending change as a guarantee to make the check pass: it leaves the stories and the record saying different things.

**Review before approval:** dispatch an independent reviewer on the draft (`prompts.md`). Loop reviewer → fixer → same reviewer until clean.

**Approval:** `gh issue close <record> --reason completed --comment "Approved. ℹ️ nxs.go posted this on behalf of <login>"`. Verify with `nexus record-digest --issue <record>`: it must print `"approved":true`. Put a short approval brief in your status message: the decisions, anything that changes what the user sees, the sources.

**Done when:** the record sub-issue is closed as completed and the digest reads approved.

**Never** revise an approved record on your own. If the record turns out wrong before the build, tell the lead and name `/nxs.decision-record --revise <epic>`.

## 3. `nexus implement`

**Where:** the invoking checkout. The command switches it to `nxs/epic-<N>` and leaves it there. The main checkout is fine when its tree is clean, nothing else uses it, and you run one epic at a time. When anything else touches it (another session, a bot, the lead's own work), use a dedicated worktree cut from the current remote base, with dependencies installed. Return the checkout to the base branch afterwards.

**Launch,** in the background:

```bash
scripts/run-logged.sh <log-file> nexus implement <epic>
```

**Preflight refusals to expect:** an unapproved record, a dirty tree, no test command, `.nexus/tmp/` not ignored, a failing suite at the base commit.

**What it does:** one fresh session per story, one commit per story ending `Closes #<story>`, a draft PR on the first push, then test run → analyze → fix rounds (critical and high only) → scoped re-analyze → PR marked ready.

**Watch:** wait for the background notice; do not poll. Then read the log's last line (`exit=<code>`), and skim the whole log for story-level notes and flaky-test notices, not only its tail.

**Done when:** `exit=0` and the line `implement: PR #<n> is ready for review.` Medium items stay open by design; the command still exits 0.

**On a stop:** `failures.md`. A re-run of the same command resumes: built stories are skipped. A story that stopped is rebuilt from scratch unless you restore its rejected ref first.

**Rules while it runs:** one implement run per checkout and per epic. Do not merge or pull the base branch into the run branch. Do not revise the record. Leave uncommitted files in the run checkout alone.

## 4. The receipt

A PR comment headed `## Blocked · critical N · high N · medium N · low N · checks by hand N` or `## Clear to merge · …`. Read it with `nexus pr-verdict --pr <N> --repo <owner/repo>` and check that its head equals the PR head. Handling is in `receipt.md`.

## 5. Design check

Only when preflight found a design artifact. Before merge, dispatch an independent agent to compare the build's markup and styles with the artifact (`prompts.md`). Do not run the app. Treat a mismatch as a finding: a small one goes to a fix agent, a structural one goes to the lead.

With no artifact, write "not checked against a design" under "Found".

## 6. Merge

Preconditions are in the High table. Then:

```bash
nexus merge-precheck --pr <N> --repo <owner/repo>      # must print "result":"clean"
gh pr merge <N> --merge --match-head-commit <sha>
```

Afterwards confirm the PR is merged and the stories are closed, and bring the checkout's base branch up to date.

Never merge a PR that has no analyze verdict: close refuses it afterwards and no waiver clears that.

## 7. `nexus close`

```bash
nexus close --pr <N>        # or --epic <N>
```

Foreground; it takes under a minute. It needs every sub-issue closed (stories and record), the PR merged, a current verdict, and a checkout that holds the merge commit.

**Done when:** it prints `EPIC CLOSED` and its `NEXT —` lines. It creates the distill branch and worktree and pushes that branch.

## 8. `nexus distill`

```bash
scripts/run-logged.sh <log-file> nexus distill --pr <N>
```

Background. It runs the unattended distill in the worktree close prepared.

**Done when:** `exit=0` and a line `distillation pull request: <url>`.

Its final message names the judgment calls it made alone (page splits, new pages, changes moved to neighbour pages). Copy every one into your report.

A second distill refuses while a distillation PR is open. A push rejected because the branch diverged is fixed with a merge and a plain push, never a force-push.

## 9. Distillation PR

An unattended distill has no checkpoint: review of this PR is its only approval. So before merging, dispatch an independent agent to check the pages against the decision record and the merged diff, and to check each named judgment call (`prompts.md`).

When it finds nothing blocking, the validator passes, the repo is single-owner and the stop point includes it:

```bash
gh pr merge <distill-pr> --merge
nexus distill cleanup <epic>
```

Otherwise leave the PR open and say what the reviewer found.

Do not leave a distillation PR open without telling the lead: it blocks the next epic's distill.

## Routing elsewhere

| Situation | Stage |
|---|---|
| A small change already landed | `/nxs.fix` |
| A design change already merged without a record | `/nxs.intake` |
| Goals cannot be stated | `/nxs.discover` |

These are outside this skill. Name the stage and stop.
