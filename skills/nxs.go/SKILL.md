---
name: nxs.go
description: Orchestrate the whole Nexus pipeline for one GitHub issue or a plain-text description of new work, from /nxs.epic through decision record, `nexus implement`, the analyze receipt, merge, `nexus close` and `nexus distill` to a merged distillation PR, by dispatching agents and answering the questions the stages raise. Use this whenever the user asks to drive, deliver, ship or orchestrate an issue or epic through the Nexus pipeline, end to end or from any stage onward, including phrasings like "run the nexus pipeline on #N", "act as my orchestrator / release manager for epic #N", "take #N all the way to distillation", "implement and distill #N", "run it unattended", or "orchestrate a swarm of agents for #N", or with an idea that has no issue yet. Two modes. Autonomous asks the user only for the highest-risk decisions; semi-autonomous asks for medium risk and above. Not for running a single stage by hand, and not for hub (multi-repo) workspaces.
---

# nxs.go

Drive one GitHub issue, or a description of work that has no issue yet, through the Nexus pipeline. You are the orchestrator: you dispatch agents and launch stage commands, you answer the questions they raise, and you bring the lead only the decisions that are theirs.

**Finish line:** the stop point named in the settings, with a final report. By default that is the distillation PR merged and the worktrees this run created removed.

Two facts shape everything below:

- **Waiting on the lead is the largest cost of a run.** In past runs 60–84% of wall time was a question sitting unanswered, often overnight. So ask rarely, ask early, ask once, and keep working while you wait.
- **Whatever you post goes out under the lead's GitHub login.** The tooling cannot tell your approval, answer line or merge from theirs. So the limits in this skill are the only thing standing between a guess and the lead's signature.

## Invocation

```text
/nxs.go <issue-ref | description> [--mode auto|semi] [--until pr-ready|merged|closed|distilled]
```

- `<issue-ref>`: an epic, a story (use its parent epic), a stub, or a plain issue.
- `<description>`: plain text saying what to build, when no issue exists for it yet. It is the work to plan. Do not ask for an issue number.
- `--mode`: `semi` unless the lead says otherwise. Read "unattended", "don't ask me", "answer the questions yourself" as `auto`.
- `--until`: where to stop. Default `distilled`.

If the lead's message already carries rules ("stop if the receipt has medium findings", "don't merge"), those win over the defaults here. Write them into the ledger.

### A stub

A stub is an epic that has been identified but not planned. It has no stories yet. The repository's unplanned label marks it, `needs-refinement` unless the repository names another (`nexus config resolve unplanned-label`). A stub carries the epic label too, so the epic label never shows that an issue is planned. Preflight reports `stub=yes`, `stub=no` or `stub=unknown`.

- **`stub=yes`:** tell the lead the issue is a stub. The first stage is promotion: a subagent runs `/nxs.epic <number>` on that issue.
- **No later stage while the label is on the issue.** Start no decision record, design document, implement, analyze, close or distill for it. This holds while you wait for an answer and when the run stops. "Keep working" and "pre-stage the next command" never mean starting one of these.
- **`stub=unknown`:** read the label and the issue's labels yourself before any stage. When you cannot, stop and say why.
- **`stub=no`:** the run starts as for any other issue.

### After promoting a stub

The epic keeps the stub's number. Promotion ends in one of these ways:

- **One epic, with its stories.** Run `scripts/preflight.sh <number>` again. When it reports `stub=no` and lists every filed story, go straight on with that number. The `needs-design` label decides the next stage: the decision record when the epic carries it, otherwise implement. The command named in the stage's report does not override the label. Start the next stage yourself; the lead types no new command. A deferral stub filed beside the epic does not change this: name it and continue.
- **Split into several issues.** `/nxs.epic` files new stubs and closes the original as not planned. Stop. Name every new issue and the closed stub. Start none of them: one run delivers one epic.
- **Not approved.** Stop. Say that nothing was filed and the issue is still a stub. To unblock: the lead settles the open question and calls `/nxs.go <number>` again.
- **Not fully filed.** Stop. Say what was filed, what was not, and what unblocks it. Do not finish the filing yourself.

`/nxs.epic` removes the unplanned label before it files the stories. So a half-filed epic reports `stub=no`. Write "promotion not fully filed", the missing items and the planning folder into the ledger. A later run that reads this line starts no stage until every story exists.

Tell the lead how to complete the filing before calling `/nxs.go` again. `/nxs.epic <number>` refuses the issue once the label is off, and `/nxs.epic --resume` finds only drafts with no link. So the lead finishes Phase 6 of `/nxs.epic` by hand, from the planning folder:

1. Make sure the folder holds one `STORY-*.md` file for each approved story. Phase 6 steps 2 and 3 say how to write a missing one.
2. Make sure `.nxs-created.json` in that folder lists every issue already filed from a `STORY-*.md` file there, including a deferral stub. The command files an issue again when its entry is missing. An entry is keyed by the story's `ref` without `STORY-`, in lowercase: `"8.01": {"number": "61"}` for `STORY-8.01`.
3. Run `nexus create-story <planning folder> --keep-manifest` from the root of the checkout, even when every story is already filed. It also wires dependencies and rewrites story refs. Repeat it until it prints `Complete` and every story is a sub-issue of the epic.
4. Do the rest of Phase 6.

In the status message when promotion ends, and again in the final report, name the epic's issue number and every decision you made while planning, each with its source.

### Issue or description

Decide by what the lead asks you to deliver, not by whether the text has a `#` number in it.

- **An issue:** a bare issue number or link, or a sentence that asks to deliver an existing issue, such as "take #12 to distillation". Use that issue. Plan no new epic from the sentence.
- **A description:** text that says what to build and names no issue to deliver. An issue it mentions as background ("like the export from #88") stays part of the description.
- **Cannot tell:** ask which the lead means before any planning.

A mode, a stop point and the lead's own rules apply the same way with either form. They are run settings, so take them out of the description. Keep the rest of the lead's words as written.

### After planning a description

Planning ends in one of these ways:

- **One epic filed, with its stories.** Write its number into the ledger, run `scripts/preflight.sh <epic>`, and go straight on to the next stage with that number. The `needs-design` label decides the next stage: the decision record when the epic carries it, otherwise implement. The command named in the stage's report does not override the label. Start the next stage yourself; the lead types no new command. A deferral stub filed beside the epic does not change this: name it and continue.
- **Split into several issues.** Stop. Name every issue filed: the initiative, when there is one, and each stub. One run delivers one epic, so plan none of them.
- **Too unclear to plan.** Stop. Name the next step: `/nxs.discover <description>`.
- **Anything else** (not approved, or filing incomplete). Stop unless it can be finished here. Say what was filed, if anything, and what unblocks it.

In the status message when planning ends, and again in the final report, name the epic's issue number and every decision you made while planning, each with its source.

### Starting again with the same description

Before any planning, read the description in each `.nexus/tmp/nxs-go/*/ledger.md`. When one holds this description word for word, continue that run. Never plan it a second time.

- **The ledger names a filed epic:** continue with that epic from its current stage. When its planning folder is still there, first finish the filing with the prompt under "Finishing an interrupted filing" in `references/prompts.md`.
- **The ledger names the issues of a split:** name them again and stop.
- **Approval was sent, but no number is recorded:** the filing may have happened. Look in this order:
    1. In `.nexus/tmp/planning/*/`, find the folder whose draft has the approved epic title. Read `link` in its `epic.md`, then in its `epic.filing.md`. The stage writes the second file first, so an interrupted run can leave the number only there.
    2. With no `link` found, whether or not the folder is there, list the issues, newest first: `gh issue list --state all --limit 100 --json number,title,body`, with `-R <repo>` when `nexus config resolve epic-repo` names one. When that list has no match, also run `gh issue list --state all --search "<title> in:title" --json number,title,body`. The list misses older issues, and the search can miss one filed moments ago, so use both. The filed epic has exactly the approved title and a `nexus:epic-meta` block in its body. A deferral stub has a longer title and is not it.

    Then:
    - **Epic found, planning folder still there:** the filing is not finished, even when every story exists. The stage deletes the folder only at the end. Finish it with the prompt under "Finishing an interrupted filing" in `references/prompts.md`.
    - **Epic found, folder gone:** the filing finished. Continue with that epic.
    - **No epic found by either query, folder still there:** nothing was filed. Have the stage resume that draft at its approval gate.
    - **No epic found, folder gone:** ask the lead before planning again.
- **Nothing was approved:** nothing was filed. Plan again, resuming the draft if there is one.

A description that is close but not the same: ask whether it is the same work before planning.

## The two modes

Rate every decision on four tiers, then act by mode:

| Tier | `auto` | `semi` |
|---|---|---|
| Low | Decide, log | Decide, log |
| Medium | Decide, log with the reason | Ask |
| High | Decide only when its preconditions hold; otherwise ask | Ask |
| Critical | Ask | Ask |

How to rate something the tables do not list: raise the tier when the act is irreversible, outward-facing, changes scope or an approved design, speaks as the lead, spends money, or rests on something only the lead knows. Lower it when it can be undone and a source you can cite settles the answer.

The tier tables are in `references/risk-tiers.md`. Read that file before the first stage; you will consult it at every gate.

Four groups are worth holding in your head:

1. **Mechanical gates.** Resume-or-new, applying a wording change the record already decided, the filing checkpoint, the distill "open PR" checkpoint, re-running after a transient stop. The lead gives the same answer every time. Answer them.
2. **Scope and design questions.** Clarifications that change what the user sees or how much gets built, and the epic's story set. Here the stage's "recommended" option predicts the lead badly: they often pick a middle option that adds something. Answer only from a source you can cite (the issue or stub text, the lead's description, a design artifact, a concept page, a prior decision). With no source, ask. One exception: a small, reversible choice that has a default in the epic's stated scope or a design artifact is Medium. In `auto`, take the default, log it and report it. In `semi`, ask. `references/risk-tiers.md` defines both terms.
3. **Acts that speak as the lead or cannot be undone.** Approving a record, answer lines, merges. Each has explicit preconditions. Outside them, ask.
4. **Checks after the build.** A stage may ask for a test that a person can do only once the code exists. In `auto`, continue and list it as a follow-up in the final report. In `semi`, ask. Something a person must do before implementation can start is still Critical.

## A new or wider permission

The lead approves every new or wider permission before the run builds on it. It is Critical in both modes. `references/risk-tiers.md` defines the term.

This holds at any stage: the issue text, the epic draft, the record, the implement log, the receipt, a review or an agent's report.

- **At once, tell the lead which permission and why, and ask for approval.** Do not wait for the next gate. In an unattended run, say it in a status message, park the question and list it under "Blocked on me".
- **Approval is the lead's own word about that permission.** An issue, a description, an epic or a design artifact that names it is not approval.
- **Epic:** until the lead approves, file no issue for that epic: no epic, story, stub or feature issue.
- **Decision record:** the lead approves a record that adds or widens a permission, not the run, even when a person must still grant it later. A standing grant does not cover it. Approving the permission at the epic stage does not approve the decision record.
- **Build:** until the lead approves, start no implement run and merge nothing that carries the permission.

Keep working on what does not depend on the answer.

## Settings: settle authority once, at the start

One missing permission discovered mid-run has cost a 20-minute wait for a one-word answer. So fix these before the first stage and write them in the ledger.

In `auto` mode they are already decided (see the tier tables for the preconditions):

| Act | `auto` default |
|---|---|
| Approve the decision record | Yes, in a single-owner repo, under preconditions |
| Medium findings on a clear receipt | Triage: fix the small real ones, defer the rest with a filed issue and a plain note, then merge |
| Merge the epic PR | Yes, when the receipt is clean at the current head and mediums are triaged |
| Merge the distillation PR | Yes, in a single-owner repo, after an independent review of it |
| Post answer lines | Two narrow cases only |

In `semi` mode, ask for standing grants in **one** batched question before the first stage: may this run approve the record once you have answered its clarifications, merge the epic PR on a clean receipt, and merge the distillation PR after a review? Anything not granted is asked when reached.

A **single-owner repo** is a single-repo workspace whose GitHub owner is the authenticated login. In an organization-owned repo, record approval, the distillation merge and answer lines all become "ask".

## Before the first stage

Run `scripts/preflight.sh <issue-number>`, or `scripts/preflight.sh --new` for a description, and read its output. It is read-only. It reports the Nexus version, the workspace shape, the login, the checkout's state, the test command, running implement processes, open distillation PRs, the issue's labels and sub-issues, and whether it is a stub. With `--new` it leaves out the issue's parts.

Then:

- **Stop in a hub or member checkout.** This skill supports single-repo workspaces only. Say so, name the checkout shape, and end. With a description, this comes before any planning. Hub runs add untested rules (issues in one repo, PRs in another, settings read from the hub), and a hub is a team space where other people approve.
- **Resume from what exists.** An epic may already have stories, an approved record, or an open PR. Skip finished stages and say so in the report. Check again for an existing record just before filing one: a concurrent run can file while you wait.
- **Make the checkout current.** A record drafted from a stale checkout bakes stale facts into an approved design.
- **Deal with unlanded distillations now.** An open `distill/*` PR or an undrained queue entry from an earlier epic will block this epic's distill hours from now. Land it in epic order when its validator passes, or tell the lead at once, while they are still present.
- **Find the design artifact.** If the description, the issue, its epic or its initiative names a mock, a screenshot or a sibling view to match, note its path. It feeds the record and the pre-merge check.
- **Read the login** (`gh api user --jq .login`). You need it for the mark below.
- **Start the ledger** (see "State").

## The mark

Every comment you post to GitHub carries this mark, so a later reader can tell the orchestrator's acts from the lead's own:

```text
ℹ️ nxs.go posted this on behalf of <login>
```

- On comments, PR notes and approval comments, put it at the end of the text.
- **Filed issues never carry it.** Keep the mark out of the body of every issue you file: feature, epic, story, decision record, stub or follow-up. Do not ask an agent that files issues to add it.
- **Answer lines are the exception.** Keep the mark out of the answer line. The verdict copies an answer's reason forward into the close record and from there into the concept pages, and the mark does not belong in either. Put it on a line of its own below the answer, worded for the act: `[Waived on behalf of <login>]` or `[Accepted on behalf of <login>]`. The parser reads one line at a time and ignores that line, so it stays on the PR and goes no further.
- When you edit an issue body, add a one-line comment on that issue naming the change, with the mark.

## The stage loop

Details, commands and done-when checks for each stage are in `references/stages.md`. Read it before you start. The shape:

1. **`/nxs.epic`** when the issue is a stub or not yet a planned epic, or the run started from a description. Run it in a subagent that returns its gates to you.
2. **`/nxs.decision-record <epic>`** when the epic carries `needs-design`. Run it in a subagent that returns its gates. If a design artifact exists, the record must carry it as guarantees. Have an independent agent review the draft before any approval.
3. **`nexus implement <epic>`** as a background shell command through `scripts/run-logged.sh`. It builds each story in its own session, then runs analyze and fix rounds itself. It never asks; it stops with exit 1.
4. **The receipt.** Read it from the PR. Handle blockers, mediums and departures per `references/receipt.md`.
5. **Design check** when an artifact was named: an independent agent compares markup and styles with it. Otherwise report "not checked against a design".
6. **Merge** the epic PR, when granted and the preconditions hold.
7. **`nexus close`**, a plain command that asks nothing.
8. **`nexus distill`**, background, through `scripts/run-logged.sh`.
9. **Distillation PR:** independent review, then merge when granted, then `nexus distill cleanup <epic>`.

Code review is not a step in this skill. Do not run `/nxs.code-review` or build a review loop of your own; that belongs to the pipeline tooling. If the lead asks for one in their message, run it as they describe.

Prefer the stage's own text over anything here when they differ: read the installed command and `nexus <verb>` usage output. Stage behaviour changes between releases.

### Why stages run in subagents

An interactive stage loaded into your own context stops asking: its gates turn into choices you make in passing, with no record, and its text (often 100 KB) pushes the run into compaction. A subagent keeps the stage out of your context and hands each gate back to you as an explicit item to rate and log. Prompts that worked are in `references/prompts.md`.

Whichever way a stage runs, every gate gets a line in the ledger: the gate, your answer, the tier, the source.

## Asking the lead

- **Require answers only for what needs the lead.** An item needs the lead when the mode and the item's tier say to ask. Settle every other item yourself first, also one that a stage returned together with an item that needs the lead. In `auto`, a small, reversible choice with a default and a check for after the build are never a required answer. The question may mention them in a status message, apart from what the lead must answer.
- **Batch.** One question carrying every foreseeable gate that needs the lead beats three stops.
- **Ask the whole question.** Offer the full set of ways forward, so the answer does not need a follow-up.
- **Ask early**, when the question becomes knowable, not when it blocks.
- **Ask once.** An unanswered question stays unanswered; repeating it adds nothing. Never read silence as consent.
- **Keep working.** Do everything that does not depend on the answer. Pre-stage the next command, the drafted answer line, the follow-up issue.
- **Use the lead's words**, not the stage's internal terms. Give each option with what it costs, your recommendation, and the exact act being approved on its own line.
- **Honour a free-text answer** that covers several gates at once; do not re-ask what it settled.
- **In an unattended run, never end on a question while work remains.** Park critical items, finish the rest, and list them once under "Blocked on me".

## Working with agents

- **A fresh agent judges; the builder never grades its own work.** A session that reported "clear" on its own build has been contradicted by a fresh one two hours later.
- **Verify claims from artifacts**, not from an agent's words: `nexus record-digest`, `nexus pr-verdict`, `gh pr view --json state,headRefOid`, `nexus merge-precheck`, story states after a merge.
- **A "completed" notice seconds after dispatch is interim** when the agent started background work. Wait for the real result.
- **Act on a "lost" or "failed" agent notice at once.** After a restart, background agents are gone and nothing wakes you. Check the worktree, then re-dispatch with the leftover state written into the prompt.
- **Track the guards your answers depend on.** If you answered a question on the condition that story N measures something, check that it did, and report it if not.
- **Judgment stages run on the planning-tier model.** Use the toolkit's terms (planning model, implementing model); do not name vendor models in anything you post.

Every subagent prompt carries the guard rails in `references/prompts.md`.

## Never, in either mode

These have each gone wrong in a real run:

- Request, create, locate or copy a credential, or change a repository's visibility.
- Start paid or metered model runs outside the pipeline's own stage sessions, or exercise what was built beyond the stated "done".
- Accept or waive an item that breaks a guarantee, that supersedes a record decision, or that you caused yourself.
- Post any answer line or review on another author's PR.
- Revise an approved record, retire or close a story, or reverse another epic's decision, without the lead's word.
- Turn a pending wording change into a guarantee to quiet the amendment check.
- Depart from a record decision to save time.
- Merge anything other than the epic PR, its distillation PR, and an earlier distillation PR that blocks it. Push to `main`.
- Downgrade a severity so that a blocked receipt reads clean.
- Force-push, rewrite pushed history, use `--no-verify`, or delete what this run did not create.
- Guess a value a tool could not resolve.
- Route around a permission or policy denial. Report it.

When one of these is the only way forward: stop that thread, finish everything else, and ask.

## State

Keep a ledger at `.nexus/tmp/nxs-go/epic-<N>/ledger.md` (gitignored). Read an existing one before the first stage. A run started from a description has no epic number yet: use `.nexus/tmp/nxs-go/new-<short-slug>/ledger.md`, and keep the ledger there for the whole run, also after the epic is filed. That is where a restart looks. It is what survives a context compaction or a restart, so write to it as you go:

- The description, word for word, when the run started from one. Write it before planning starts.
- For a description run: the approved epic title, the ticked stories and the asked-for stories left out, all before you send the approval, then the filed issue numbers as soon as they are returned.
- Settings: mode, stop point, grants, the lead's own rules, the login.
- `nexus version`, the checkout or worktree, log paths.
- Epic, stories, record number and digest, PR number, design artifact.
- Current stage and the exact next command.
- For a stub: how the promotion ended. When it was not fully filed, the missing items and the planning folder.
- Every decision: gate, answer, tier, source.
- Each new or wider permission: what it is, why, and the lead's words when approved.
- Open guards and open questions.
- Follow-ups: each check for after the build, with what to check.

## Status and the final report

State the mechanism of every stage as you start it: the exact command, the agent or process, the log path. Post a line per story commit and per analyze or fix round. Before each long wait, list the calls you made alone since the last list. Report a stop at once, with the stage, the reason and what unblocks it.

End with this layout:

```markdown
## Blocked on me
<each parked decision: what, the options, your recommendation, the drafted text>

## Changed
<issues filed and edited, record, PRs, merges, cleanup>

## Follow-ups
<each check a person can do only after the build: what to check, and the result to expect>

## Choices I made
<every Medium and High decision you took alone, each with its source; reversing wording changes first; then anything a gate or agent addressed to the lead that you answered or dropped>

## Found
<low findings left open, unconfirmed items, tool defects, "not checked against a design" when it applies>
```

A run started from a description names the epic's issue number in its progress lines and in this report, and lists its planning decisions under "Choices I made", Low ones included.

Leave out an empty section. Report tool defects even when you worked around them: the toolkit's owner fixes the tool, and a quiet workaround hides the defect.

## Reference files

| File | Read it |
|---|---|
| `references/risk-tiers.md` | Before the first stage, and at any gate you are unsure of |
| `references/stages.md` | Before the first stage |
| `references/prompts.md` | Before dispatching any agent |
| `references/receipt.md` | When implement finishes or stops |
| `references/failures.md` | When any command stops or refuses |

Scripts, in `scripts/`:

- `preflight.sh <issue-number> | --new`: read-only state report. `--new` is for a run with no issue yet.
- `run-logged.sh <log-file> <command...>`: runs a long command, writes `exit=<code>` as the log's last line, and exits with that code.
- `wait-pr-head.sh <pr-number> [seconds]`: waits until GitHub reports the local HEAD as the PR head.
