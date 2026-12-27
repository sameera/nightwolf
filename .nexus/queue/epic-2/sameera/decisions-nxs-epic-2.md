## 2026-12-27 — Preflight form for a run with no issue
- **Choice:** `preflight.sh --new`.
- **Why:** An empty or missing issue number still fails with usage, so a lost variable cannot silently skip the issue checks.
- **Refuted alternative:** Make the issue number optional.

## 2026-12-27 — Autonomous rule for a brand-new feature
- **Choice:** A High-tier row: `auto` files under a new feature only when a cited source calls for it.
- **Why:** The tables rated it High but listed no precondition, and story #4 says it needs a source or the lead's answer.
- **Refuted alternative:** Rate a brand-new feature Critical, so `auto` always asks.
