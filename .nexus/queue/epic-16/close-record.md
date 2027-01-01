---
title: "Close Record: Stop an autonomous nxs.go run only for decisions that need the lead"
epic: "#16"
feature: "Run Autonomy"
date: 2027-01-01
nexus_version: 2.4.0
analyze: ran 2027-01-01 @ 3a30390954e4c22de8acd503a06dd6c10f92add0
range:
  - repo: sameera/nightwolf
    pr: 21
    base: 5035a150bd1ac89a7e7ca2d188738a6b03409927
    head: 03906d82445d6475e8f1d9418240f061c549fa4c
story_ranges:
  - story: "#17"
    ranges:
      - { repo: sameera/nightwolf, pr: 21, base: 5035a150bd1ac89a7e7ca2d188738a6b03409927, head: 03906d82445d6475e8f1d9418240f061c549fa4c }
  - story: "#18"
    ranges:
      - { repo: sameera/nightwolf, pr: 21, base: 5035a150bd1ac89a7e7ca2d188738a6b03409927, head: 03906d82445d6475e8f1d9418240f061c549fa4c }
  - story: "#19"
    ranges:
      - { repo: sameera/nightwolf, pr: 21, base: 5035a150bd1ac89a7e7ca2d188738a6b03409927, head: 03906d82445d6475e8f1d9418240f061c549fa4c }
  - story: "#20"
    ranges:
      - { repo: sameera/nightwolf, pr: 21, base: 5035a150bd1ac89a7e7ca2d188738a6b03409927, head: 03906d82445d6475e8f1d9418240f061c549fa4c }
landed_check:
  - story: "#17"
    result: unchanged
    prs:
      - { repo: sameera/nightwolf, pr: 21, result: unchanged }
  - story: "#18"
    result: unchanged
    prs:
      - { repo: sameera/nightwolf, pr: 21, result: unchanged }
  - story: "#19"
    result: unchanged
    prs:
      - { repo: sameera/nightwolf, pr: 21, result: unchanged }
  - story: "#20"
    result: unchanged
    prs:
      - { repo: sameera/nightwolf, pr: 21, result: unchanged }
---

# Close Record: Stop an autonomous nxs.go run only for decisions that need the lead

## Key Decisions

- **rate a small, reversible clarification with no cited source and a default as Medium.** (a decision stub the verdict on sameera/nightwolf#21 confirmed). **Why:** Medium already gives the wanted behaviour: `auto` decides, logs and reports it, and `semi` asks. **Refuted alternative:** keep it High and list the default as a precondition for acting alone.
- **the approval precondition now accepts a clarification settled by its default, not only by a cited source.** (a decision stub the verdict on sameera/nightwolf#21 confirmed). **Why:** otherwise the run takes the default and then stops at record approval anyway. **Refuted alternative:** leave the precondition unchanged.
- **rate a question that is a check possible only after the build as Medium.** (a decision stub the verdict on sameera/nightwolf#21 confirmed). **Why:** `auto` then continues and reports it, and `semi` still asks, which the epic leaves unchanged. **Refuted alternative:** rate it Low, which would also stop `semi` from asking.
- **list the check under a "Follow-ups" heading in the final report and in the ledger, and file no issue.** (a decision stub the verdict on sameera/nightwolf#21 confirmed). **Why:** the story asks for a report entry, and the ledger keeps it across a restart. **Refuted alternative:** file a follow-up issue for each check.
- **one Critical row and one SKILL.md section cover a new or wider permission; a `semi` standing grant for record approval does not cover it.** (a decision stub the verdict on sameera/nightwolf#21 confirmed). **Why:** the story says no run widens access without the lead's decision. **Refuted alternative:** make it an extra precondition of the High approval row only, which misses other stages.
- **only the lead's own word about the permission approves it; an issue, description or epic that names it does not.** (a decision stub the verdict on sameera/nightwolf#21 confirmed). **Why:** on epic 444 the run filed an epic that named the permission without asking. **Refuted alternative:** treat the lead's description as approval when it asks for the access.
- **one bullet under "Asking the lead" requires answers only for items that the mode and tier say to ask.** (a decision stub the verdict on sameera/nightwolf#21 confirmed). **Why:** a `semi` run still asks its Medium items, which the epic leaves unchanged. **Refuted alternative:** limit the whole rule to `auto` and to permissions.

## Deviation Rationale

- **Departs from the epic's description (#16), gate-decision-tiers page, invariant 3 — sameera/nightwolf#21 DV1.** In auto mode, the run answers a small, reversible clarification without the lead and without a cited source, by taking the default in the epic's stated scope or a design artifact. **Why:** Story #17 asks for this change and its notes name invariant 3. Given up: the lead no longer answers every unsourced question about scope or what the user sees before the run goes on. New invariant 3: "A question that changes scope or what the user sees is answered without the lead only in autonomous mode, and only from a cited source or, for a small, reversible choice, from a default in the epic's stated scope or a design artifact. The run logs and reports each default it takes." **Accepted by:** @sameera (https://github.com/sameera/nightwolf/pull/21#issuecomment-8286712924)

## Waived Stories

none

## Deferred Scope

none
