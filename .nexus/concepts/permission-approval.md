---
title: "Permission Approval"
aliases: [new permission, wider permission, widen access, permission gate, new access]
touches: [gate-decision-tiers]
last_updated_by: "#16"
status: active
verification: verified
---

# Permission Approval

The lead approves every new or wider permission before an orchestrated run builds on it. The run asks as soon as it learns of the permission, at any stage and in both modes. Text that names a permission does not approve it.

## How It Works

A new or wider permission is access that the work gives to a person, app, token, service or role that did not have it before. More access on an existing grant counts. Read-only access counts. Access that a person must still grant later also counts.

The run can learn of a permission from an issue, an epic draft, a decision record, a build log, a review or an agent's report. It tells the lead at once which permission and why, and asks for approval. An unattended run parks the question and keeps working on what does not depend on the answer.

The run's ledger records each permission, the reason for it and the lead's words of approval.

Autonomous mode also leaves a decision record to the lead when the record touches billing, credentials, security or accounts.

## Key Invariants

1. The run never approves a new or wider permission itself, in either mode.
2. Only the lead's own word about the permission approves it. An issue, description, epic or design artifact that names it does not.
3. Until the lead approves the permission, the run files no issue for an epic that names it.
4. The lead approves a decision record that adds or widens a permission. Neither a standing grant nor approval of the permission at the epic stage covers the record.
5. Until the lead approves the permission, the run starts no implementation and merges nothing that carries it.

## Integration Points

- [gate-decision-tiers](gate-decision-tiers.md) — Supplies the critical rating, which sends the permission to the lead in both modes.

## Decision Log

### 2027-01-01 — #16 — A permission goes to the lead at every stage
An autonomous run filed an epic that named a new permission without asking, and then held the decision record because of the same permission. One critical rating now covers every stage. Refuted alternative: add a precondition to record approval only, which misses the other stages.

Naming a permission is not approving it. That run filed an epic that named the permission without asking. Refuted alternative: treat the lead's description as approval when it asks for the access.
