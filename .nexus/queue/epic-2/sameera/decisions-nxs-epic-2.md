## 2026-12-27 — Preflight form for a run with no issue
- **Choice:** `preflight.sh --new`.
- **Why:** An empty or missing issue number still fails with usage, so a lost variable cannot silently skip the issue checks.
- **Refuted alternative:** Make the issue number optional.
