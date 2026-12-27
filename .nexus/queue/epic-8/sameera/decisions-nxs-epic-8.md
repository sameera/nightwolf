## 2026-12-27 — Preflight reports whether the issue is a stub
- **Choice:** `preflight.sh` resolves the unplanned label and prints `stub=yes|no|unknown`.
- **Why:** A repository can rename the label, so the run should not match `needs-refinement` by eye.
- **Refuted alternative:** State the rule only in the skill text and let the orchestrator read the label list.

## 2026-12-27 — An unreadable label gives `stub=unknown`
- **Choice:** When the label or the issue's labels cannot be read, preflight says `unknown` and the run stops unless it can read them itself.
- **Why:** Reporting `no` could start a later stage on a stub.
- **Refuted alternative:** Fall back to the default name `needs-refinement`.
