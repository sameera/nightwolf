---
title: "Stub Promotion"
aliases: [stub, promote a stub, unplanned label, needs-refinement, unplanned epic, partial promotion]
touches: [gate-decision-tiers, run-restart]
last_updated_by: "#8"
status: active
verification: verified
---

# Stub Promotion

A stub is an epic that has been identified but not planned. An orchestrated run that starts from a stub first promotes it to a planned epic. The run then continues with that epic under the same issue number.

## How It Works

The repository's unplanned label marks a stub. A stub also carries the epic label, so the epic label never shows that an issue is planned. The read-only state check reports whether the issue is a stub, is not a stub, or cannot be classified.

For a stub, the run tells the lead and has a subagent run the epic stage on that issue. An issue without the label starts as any other issue does.

Promotion ends in one of four ways:

- One epic with its stories: the run checks the state again and starts the next stage itself. The needs-design label selects the decision record. Without that label, implementation is next.
- A split: the run stops and names each new issue and the closed stub.
- Not approved: the run stops and says that nothing was filed and the issue is still a stub.
- Not fully filed: the run stops and says what was filed, what is missing and how the lead can complete it.

## Key Invariants

1. No later stage starts while the issue carries the unplanned label, including while the run waits for an answer.
2. The run recognises a stub by the label name the repository configures.
3. When the state check cannot classify the issue, the run reads the labels itself before any stage. If it cannot read them, it stops.
4. When the ledger records a partial promotion, no later stage starts until every story exists. The ledger is local, so a run from another checkout does not see that record and can start a later stage.
5. The run never completes a partial promotion filing itself.
6. The run starts none of the issues that a split creates.

## Integration Points

- [gate-decision-tiers](gate-decision-tiers.md) — Every question the promotion returns is rated here, and the rating decides whether the run or the lead answers.
- [run-restart](run-restart.md) — A partial promotion is recorded in the ledger. The run does not use the restart procedure that finishes an interrupted filing.

## Decision Log

### 2026-12-27 — #8 — The label marks a stub, and the ledger marks a partial promotion
The state check looks up the label name because a repository can rename it. Refuted alternative: state the rule only in the run's instructions and let the run read the label list by eye.

An unreadable label is reported as unknown, because reporting "not a stub" could start a later stage on a stub. Refuted alternative: fall back to the default label name.

The epic stage removes the label before it files the stories, so the label alone would show a partly filed epic as planned. The ledger therefore records a partial promotion. Refuted alternative: rely on the label and tell the lead not to restart early.

The lead completes a partial filing by repeating the story-filing command with the option that keeps its list of filed issues. Without that option, the command deletes the list after a complete run, and one more repeat would file every story again. Refuted alternative: repeat the command without the option, as the epic stage runs it.
