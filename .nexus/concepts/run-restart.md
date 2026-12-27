---
title: "Run Restart"
aliases: [restart, resume a run, run ledger, interrupted filing, duplicate epic]
touches: [description-started-run, stub-promotion]
last_updated_by: "#8"
status: active
verification: verified
---

# Run Restart

A lead can restart an interrupted description-started run by giving the same description again. The run finds its earlier ledger, continues with the epic it already filed, and files no second one.

## How It Works

The ledger is the run's local record of its settings, decisions and current stage. Every run reads an existing ledger before its first stage. A run started from a description also compares its description with the one in each ledger before planning. An exact match continues that run. For a close match, the run asks whether it is the same work.

In a description-started run, a ledger that names a filed epic continues from that epic's current stage. If its planning draft still exists, the run finishes the filing first. A ledger that names a split lists those issues again and stops.

An interruption can fall between approval and recording the epic number. The run then looks for the approved title in the planning drafts, and after that in the repository's issues.

In a description-started run, a planning draft that still exists beside a filed epic means the filing is unfinished. The run finishes that filing and does not plan again. A draft with no filed epic returns to its approval gate. When neither exists after approval was sent, the run asks the lead.

## Key Invariants

1. In a description-started run, the ledger holds the description word for word before planning starts.
2. In a description-started run, the ledger holds the approved epic title and the story choices before the approval is sent.
3. The ledger keeps its place for the whole run, also after the epic is filed.
4. Finishing an interrupted filing never creates a second epic issue.
5. The search for a filed epic uses both the recent issue list and a title search before it concludes that none exists.
6. Finishing an interrupted filing files only the approved stories and stub that are still missing. If the run cannot tell what was filed, it stops.

## Integration Points

- [description-started-run](description-started-run.md) — Supplies the description that identifies the run, and takes over again once the filed epic is known.
- [stub-promotion](stub-promotion.md) — Records a partial promotion in the ledger. The procedure that finishes an interrupted filing does not apply to it; the lead completes that filing.

## Decision Log

### 2026-12-27 — #2 — A restart matches the description, then the approved title
A restart has only the description, and the filed epic does not carry it. The ledger therefore stays where the run first wrote it and is matched on the description. The approved title is written down before approval, so the run can search by it when no number was recorded. Refuted alternatives: move the ledger under the epic number once it is known, or write the description onto the epic issue.

### 2026-12-27 — #8 — Reciprocal link from stub-promotion
The ledger now also records a partial stub promotion. The procedure that finishes an interrupted filing stays limited to runs started from a description.
