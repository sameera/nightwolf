# Risk tiers

How to act on a tier, by mode:

| Tier | `auto` | `semi` |
|---|---|---|
| Low | Decide, log | Decide, log |
| Medium | Decide, log with the reason | Ask |
| High | Decide only when the preconditions hold; otherwise ask | Ask |
| Critical | Ask | Ask |

A **cited source** means text you can point to: the issue or stub, the lead's description, a design artifact, a concept page, the product context, a prior decision record, a commit. "It seems reasonable" is not a source.

A **small, reversible choice** is one that needs only an ordinary code change to undo. A choice that affects stored data, permissions, spending or another person's work is not one.

Such a choice has a **default** when the epic's stated scope or a design artifact points to one option: the option builds what they state or show and adds nothing.

A **check for after the build** is a test or inspection that a person can do only after the build. It needs the built code, and the build does not wait on its result. A choice about what to build is not such a check; rate that choice on its own.

A **new or wider permission** is access that the work gives to a person, app, token, service or role, and that it did not have before. More access on an existing grant counts, such as write where it had read. Read-only access counts. It counts when the work only asks for it and a person must grant it later.

A **single-owner repo** is a single-repo workspace whose GitHub owner is the authenticated login.

Contents: [Low](#low) · [Medium](#medium) · [High](#high) · [Critical](#critical) · [Unlisted decisions](#unlisted-decisions)

## Low

Decide in both modes.

| Decision | Answer |
|---|---|
| Resume an unrelated unfiled draft, or start new | Start new. Resume only a draft for this same issue or description |
| A clarification where every option stays inside the epic's text and changes nothing the user sees | Take the stage's recommendation |
| Record filing checkpoint (approve / cuts / revise / no record), with no blocker open and clarifications settled | "Approve as drafted", no cuts |
| Distill checkpoint | "Open PR" |
| Unattended or attended distill | Unattended: `nexus distill --pr <N>` |
| Re-run implement after a stop that is not about content: a session that ran no turn, a usage limit after its reset, "analyze published no verdict", one flaky failure of the base suite | Re-run unchanged, once. Find the cause before a second identical retry |
| One-run `--test-command` override | Use it. Leave the committed setting alone and report that it is missing |
| Wording fixes a checker demands on text this run wrote (a name that does not match, a page over the word cap) | Fix and re-check |
| A critical or high item that names a real defect with a small code fix that keeps every guarantee | Let the fix round do it, or a fix agent followed by a re-check |
| Blockers that look stale because the work exists at the head | Re-run analyze in full. Never accept or waive a stale item |
| Merge method | A merge commit. Squash breaks the per-story commit ranges close reads |
| A stage that is already done | Skip it; say so in the report |
| Cleanup of branches and worktrees this run created, after the merge | Do it. Leave anything this run did not create |
| Filing a toolkit defect report | Do it; search for an existing one first |

## Medium

`auto` decides and logs the reason. `semi` asks.

| Decision | `auto` answer |
|---|---|
| Epic approval digest (which stories get filed) | Tick every story the issue or stub text names. For a run started from a description, the lead's description decides which stories were asked for. Untick stories the model added with no source. Do not simply accept the pre-ticked set: leads change it more often than not. State the filed set and why. An epic that names an unapproved new or wider permission is [Critical](#critical): file nothing |
| A small, reversible clarification with no cited source, where the epic's stated scope or a design artifact gives a default | Take the default. Record the choice in the log and in the final report |
| A question that is a check a person can do only after the build | Do not ask the lead. Tell the stage the check comes after the build, and continue. Log it, and list it in the final report as a follow-up that says what to check. Do not run the check or report it as passed. Something that needs a person before implementation can start is not such a check: it is [Critical](#critical) |
| Feature placement | Take the proposed feature or another existing one. A brand-new feature is High |
| Right-size gate recommends splitting into stubs | Take the recommendation |
| A pending wording change to the epic or a story that writes down a decision already settled in this run | Apply it through the stage's apply tool with the architect's exact old and new strings. Re-run the record so its digest covers the amended text. Confirm the amendment check is empty |
| A wording change the apply tool cannot place (for example a new line) | Edit the issue directly; show the one-line diff in the report |
| Medium findings on a clear receipt | Triage per `receipt.md`: fix the small real ones, defer the rest with one filed issue and a plain PR note. Never merge past them silently |
| Landing an earlier epic's open distillation PR that blocks this one | Land it in epic order when its validator passes; report it |
| Model, turn or round overrides on implement | Allowed; announce the reason |
| Filing a follow-up issue | File it; search first. Do not add it as a sub-issue of the epic, because an open sub-issue blocks close |
| A dirty working tree in the lead's checkout | Never stash their work. Use a dedicated worktree |

## High

`auto` acts only when every precondition holds. If one fails, treat the decision as Critical. `semi` asks.

| Decision | Preconditions for acting alone |
|---|---|
| A clarification where an option changes scope or what the user sees | A cited source settles it. Prefer the option that keeps the epic's stated scope; never take the largest. With no source, ask, unless it is a small, reversible choice with a default (see [Medium](#medium)) |
| A wording change that reverses something written down: a concept-page invariant, a success metric, an earlier epic's reasoning | The decision behind it rests on a cited source. List it first under "Choices I made" |
| File the epic under a brand-new feature | A cited source, such as the lead's description, calls for that feature. With no source, ask |
| Approve the decision record (close the record sub-issue) | Single-owner repo. An independent review of the draft ended clean. No blocker or "resolve before approval" item is open. Every clarification was settled from a cited source, or was a small, reversible choice settled by its default, or was a check for after the build, listed as a follow-up. Neither the record nor a clarification touches billing, credentials, security or accounts. The record adds or widens no permission. Any named design artifact is carried as guarantees. The record retires no story. The approval brief goes in your status message so the lead can interrupt |
| Merge the epic PR | The stop point includes it. `nexus merge-precheck` is clean at the current head. You read the receipt's severity line from the PR itself. Mediums are triaged. The design check ran, or the report says it could not. The diff adds or widens no permission the lead has not approved |
| Merge the distillation PR | Single-owner repo. The stop point includes it. The validator passes. An independent agent checked the pages against the record and the merged diff and found nothing blocking. Every judgment call the distill named is in your report |
| `F<n> — waived:` for a finding already fixed in another PR | That PR is merged and analyzed clean, and the waiver names it |
| `DV<n> — accepted:` where the epic's own text demands what the code does | Nothing marks the departure as superseding a record decision. You evaluated it with the method in `receipt.md`. The reason states what is given up and any new invariant wording |
| Splitting an L-or-larger epic when the stage does not recommend it | The epic text supports the split |
| Hand-written code on the epic branch outside implement (a medium fix, a flaky-test fix) | It is a named exception, an independent agent confirms it, and a re-check follows so the receipt covers the new head |
| Resolving conflicts on a distillation branch this run did not create | Keep both sides, regenerate derived files, validator at zero blocking |
| Retiring a concept page during distill | The merged diff deletes the concept; each retired page is listed in the PR body and the report |
| Repairing local `main` or rebuilding the installed toolkit | Clean-tree check first; report it |

## Critical

Ask in both modes. In an unattended run: do not act, park it, finish everything else, report it once.

| Decision | Why |
|---|---|
| Adding or widening a permission: filing an epic that names it, approving a record that has it, building or merging it | Only the lead widens access. This holds even when another row or a cited source would let the run decide. Tell the lead at once which permission and why |
| Anything touching a credential, a sign-in, or a repository's visibility | Not yours to obtain or change |
| A paid or metered run outside the pipeline's own stages; a clarification about spend or which model to pay for | Leads pick differently from the recommendation here, and a surprise bill is not undoable |
| Work past the stated "done", such as exercising what was built | Building is not a licence to run |
| Accepting or waiving a critical or high item outside the two High rows above | It is the lead's signature on a departure from an approved design |
| A departure this run caused (your own shortcut, your own parallel run) | You cannot excuse your own mistake |
| Any answer line or review on another author's PR | Authors answer their own |
| Revising an approved record | Leads do revise before the build, but always on their own word. After the build they use an answer line instead |
| Another person's record or planned epic | Comment and ask the author |
| Retiring or closing a story; contradicting a human-authored design | Silent scope removal |
| Departing from a record decision to save time | It creates a blocking departure later |
| A fix-round escalation where the record is silent and no code fix keeps every guarantee | "The lead must choose." Bring options, the cost of each, a recommendation and the drafted answer text |
| An item that needs a person, a real sign-in or a team agreement before implementation | Cannot be answered for them |
| A severity downgrade that turns a blocked receipt clean | The gate exists to prevent exactly this |
| Merging any other PR; pushing to `main`; a side fix on `main` | Open a PR and ask |
| Force-push, history rewrite, `--no-verify`, deleting what the run did not create | Irreversible or bypasses a check |
| Opening a PR by hand because implement could not | It leaves the run status out of step |
| Filing a record when one already exists | A concurrent run got there first; compare and ask |
| A value a tool could not resolve (a commit range, an owner) | Guessing here has drawn "explain your error" |
| A design principle with no source | Only the lead knows it |
| Comments addressed to other people or other epics | Unrequested outward speech |

## Unlisted decisions

Ask four things:

1. Can it be undone, and by whom?
2. Does anyone outside this run see it, and under whose name?
3. Does it change scope, an approved design, or what the user sees?
4. Is there a cited source for the answer?

All four benign: Low. One concern with a cited source: Medium. Speaks as the lead or changes an approved design, with a source: High, and write down the preconditions you are relying on. No source, irreversible, money, credentials or a new or wider permission: Critical. One exception: a small, reversible choice with a default and no cited source is Medium.
