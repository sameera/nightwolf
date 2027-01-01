---
title: "Gate Decision Tiers"
aliases: [risk tiers, autonomous mode, semi-autonomous mode, cited source, gate rating]
touches: [description-started-run, stub-promotion, posting-mark]
last_updated_by: "#13"
status: active
verification: verified
---

# Gate Decision Tiers

An orchestrated run rates every decision as low, medium, high or critical risk. The rating and the run's mode decide whether the run answers or asks the lead. The lead's own description counts as a source the run can cite.

## How It Works

Both modes decide low-risk questions and ask about critical ones. Semi-autonomous mode asks about medium and high risk. Autonomous mode decides medium risk and logs the reason. It decides high risk only when the preconditions for that decision hold.

A cited source is text the run can point to, such as an issue, the lead's description, a design artifact or an earlier decision. A guess that seems reasonable is not a source.

Choosing which stories to file is medium risk. In a run started from a description, the description decides which stories were asked for. The run leaves out stories that the model added without a source.

Filing under an existing feature is medium risk. Filing under a brand-new feature is high risk.

## Key Invariants

1. Critical decisions go to the lead in both modes.
2. Autonomous mode files an epic under a brand-new feature only when a cited source calls for that feature. Otherwise it asks.
3. A question that changes scope or what the user sees is answered without the lead only in autonomous mode and only from a cited source.
4. An epic planned from a description is rated by the same rules as one planned from an issue.

## Integration Points

- [description-started-run](description-started-run.md) — Sends each question from the epic stage for rating, and supplies the description as a source.
- [stub-promotion](stub-promotion.md) — Sends each question from a promotion for rating before the run or the lead answers it.
- [posting-mark](posting-mark.md) — Shows which approvals and answers the run posted itself under these tiers.

## Decision Log

### 2026-12-27 — #2 — A brand-new feature needs a cited source
Filing under a brand-new feature was already rated high risk, but no precondition was listed for it. Autonomous mode now needs a cited source that calls for the feature, or the lead's answer. Refuted alternative: rate a brand-new feature critical, so that autonomous mode always asks.

### 2026-12-27 — #8 — Reciprocal link from stub-promotion
A stub promotion raises the same epic-stage questions, and the existing tiers rate them. No tier was added.

### 2027-01-01 — #13 — Reciprocal link from posting-mark
The run posts some approvals and answers itself under these tiers, and the mark identifies them. No tier changed.
