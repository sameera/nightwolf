## 2026-12-27 — Preflight reports whether the issue is a stub
- **Choice:** `preflight.sh` resolves the unplanned label and prints `stub=yes|no|unknown`.
- **Why:** A repository can rename the label, so the run should not match `needs-refinement` by eye.
- **Refuted alternative:** State the rule only in the skill text and let the orchestrator read the label list.

## 2026-12-27 — An unreadable label gives `stub=unknown`
- **Choice:** When the label or the issue's labels cannot be read, preflight says `unknown` and the run stops unless it can read them itself.
- **Why:** Reporting `no` could start a later stage on a stub.
- **Refuted alternative:** Fall back to the default name `needs-refinement`.

## 2026-12-27 — A half-filed promotion is recorded in the ledger
- **Choice:** The run writes "promotion not fully filed" to the ledger, and a later run starts no stage until every story exists.
- **Why:** `/nxs.epic` removes the unplanned label before it files the stories, so preflight alone would report `stub=no`.
- **Refuted alternative:** Rely on the label only and tell the lead not to restart early.

## 2026-12-27 — The remedy for a partial filing keeps the story ledger
- **Choice:** The lead repeats `nexus create-story` on the planning folder with `--keep-manifest`.
- **Why:** The command deletes `.nxs-created.json` after a complete run, so one more repeat without the flag would file every story again.
- **Refuted alternative:** Repeat the command with no flag, exactly as `/nxs.epic` runs it.
