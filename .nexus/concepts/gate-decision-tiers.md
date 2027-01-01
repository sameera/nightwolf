---
title: "Gate Decision Tiers"
aliases: [risk tiers, autonomous mode, semi-autonomous mode, cited source, gate rating, small reversible choice, check after the build, follow-up]
touches: [description-started-run, stub-promotion, posting-mark, permission-approval]
last_updated_by: "#16"
status: active
verification: verified
---

# Gate Decision Tiers

An orchestrated run rates every decision as low, medium, high or critical risk. The rating and the run's mode decide whether the run answers or asks the lead. The lead's own description counts as a source the run can cite.

## How It Works

Both modes decide low-risk questions and ask about critical ones. Semi-autonomous mode asks about medium and high risk. Autonomous mode decides medium risk and logs the reason. It decides high risk only when the preconditions for that decision hold.

A cited source is text the run can point to, such as an issue, the lead's description, a design artifact or an earlier decision. A guess that seems reasonable is not a source.

A small, reversible choice needs only an ordinary code change to undo. It is medium risk when the epic's stated scope or a design artifact gives a default. A choice affecting stored data, permissions, spending or another person's work does not qualify.

A check possible only after the build is also medium risk. Autonomous mode continues and lists it as a follow-up in the final report.

Choosing which stories to file is medium risk. In a run started from a description, the description decides which stories were asked for. The run leaves out stories that the model added without a source.

Filing under an existing feature is medium risk. Filing under a brand-new feature is high risk.

## Key Invariants

1. Critical decisions go to the lead in both modes.
2. Autonomous mode files an epic under a brand-new feature only when a cited source calls for that feature. Otherwise it asks.
3. ~~A question that changes scope or what the user sees is answered without the lead only in autonomous mode and only from a cited source.~~ A question that changes scope or what the user sees is answered without the lead only in autonomous mode, and only from a cited source or, for a small, reversible choice, from a default in the epic's stated scope or a design artifact. The run logs and reports each default it takes.
4. An epic planned from a description is rated by the same rules as one planned from an issue.
5. The run never reports a check for after the build as passed.
6. A question to the lead requires answers only for items the mode and tier say to ask.

## Integration Points

- [description-started-run](description-started-run.md) — Sends each question from the epic stage for rating, and supplies the description as a source.
- [stub-promotion](stub-promotion.md) — Sends each question from a promotion for rating before the run or the lead answers it.
- [posting-mark](posting-mark.md) — Shows which approvals and answers the run posted itself under these tiers.
- [permission-approval](permission-approval.md) — Covers new or wider permissions, which are critical at every stage.

## Decision Log

### 2026-12-27 — #2 — A brand-new feature needs a cited source
Filing under a brand-new feature was already rated high risk, but no precondition was listed for it. Autonomous mode now needs a cited source that calls for the feature, or the lead's answer. Refuted alternative: rate a brand-new feature critical, so that autonomous mode always asks.

### 2026-12-27 — #8 — Reciprocal link from stub-promotion
A stub promotion raises the same epic-stage questions, and the existing tiers rate them. No tier was added.

### 2027-01-01 — #13 — Reciprocal link from posting-mark
The run posts some approvals and answers itself under these tiers, and the mark identifies them. No tier changed.

### 2027-01-01 — #16 — A small choice with a default no longer waits for the lead
An autonomous run sat idle for about 8 hours with three questions, and two of them did not need the lead. One was a small page choice. The other was a test that is possible only after the build. Both kinds are now medium risk, so autonomous mode decides and reports them, and semi-autonomous mode still asks. Refuted alternatives: keep the small choice high risk and list its default as a precondition, or rate the check low, which would also stop semi-autonomous mode from asking.

The lead accepted the new wording of invariant 3. Given up: the lead no longer answers every question about scope or what the user sees that has no cited source.

The run may approve a decision record whose clarifications were settled by such a default or listed as follow-ups. Without this, the run would take the default and then stop at record approval. Refuted alternative: leave that precondition unchanged.

A follow-up is a line in the final report and in the run's ledger, so a restart keeps it. Refuted alternative: file an issue for each check.

The limit on what a question may require follows the mode and the tier, because semi-autonomous mode still asks its medium-risk items. Refuted alternative: apply the limit only to autonomous mode and to permissions.
