## 2027-01-01 — A small choice with a default is rated Medium
- **Choice:** rate a small, reversible clarification with no cited source and a default as Medium.
- **Why:** Medium already gives the wanted behaviour: `auto` decides, logs and reports it, and `semi` asks.
- **Refuted alternative:** keep it High and list the default as a precondition for acting alone.

## 2027-01-01 — Record approval accepts a default-settled clarification
- **Choice:** the approval precondition now accepts a clarification settled by its default, not only by a cited source.
- **Why:** otherwise the run takes the default and then stops at record approval anyway.
- **Refuted alternative:** leave the precondition unchanged.

## 2027-01-01 — A check for after the build is rated Medium
- **Choice:** rate a question that is a check possible only after the build as Medium.
- **Why:** `auto` then continues and reports it, and `semi` still asks, which the epic leaves unchanged.
- **Refuted alternative:** rate it Low, which would also stop `semi` from asking.

## 2027-01-01 — A follow-up is a report line
- **Choice:** list the check under a "Follow-ups" heading in the final report and in the ledger, and file no issue.
- **Why:** the story asks for a report entry, and the ledger keeps it across a restart.
- **Refuted alternative:** file a follow-up issue for each check.

## 2027-01-01 — A permission is Critical in both modes
- **Choice:** one Critical row and one SKILL.md section cover a new or wider permission; a `semi` standing grant for record approval does not cover it.
- **Why:** the story says no run widens access without the lead's decision.
- **Refuted alternative:** make it an extra precondition of the High approval row only, which misses other stages.

## 2027-01-01 — Naming a permission is not approving it
- **Choice:** only the lead's own word about the permission approves it; an issue, description or epic that names it does not.
- **Why:** on epic 444 the run filed an epic that named the permission without asking.
- **Refuted alternative:** treat the lead's description as approval when it asks for the access.

## 2027-01-01 — "Needs the lead" follows the mode and tier
- **Choice:** one bullet under "Asking the lead" requires answers only for items that the mode and tier say to ask.
- **Why:** a `semi` run still asks its Medium items, which the epic leaves unchanged.
- **Refuted alternative:** limit the whole rule to `auto` and to permissions.
