## 2026-12-27 — Preflight form for a run with no issue
- **Choice:** `preflight.sh --new`.
- **Why:** An empty or missing issue number still fails with usage, so a lost variable cannot silently skip the issue checks.
- **Refuted alternative:** Make the issue number optional.

## 2026-12-27 — Autonomous rule for a brand-new feature
- **Choice:** A High-tier row: `auto` files under a new feature only when a cited source calls for it.
- **Why:** The tables rated it High but listed no precondition, and story #4 says it needs a source or the lead's answer.
- **Refuted alternative:** Rate a brand-new feature Critical, so `auto` always asks.

## 2026-12-27 — How a restart finds the filed epic
- **Choice:** The run's ledger stays under `new-<slug>/` and is matched on the description; the approved epic title is written before approval, to search by when no number was recorded.
- **Why:** A restart has only the description, and the filed epic body does not carry it.
- **Refuted alternative:** Rename the ledger to `epic-<N>/`, or write the description onto the epic issue.
