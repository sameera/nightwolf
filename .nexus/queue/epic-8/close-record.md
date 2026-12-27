---
title: "Close Record: Promote a stub before an nxs.go run continues"
epic: "#8"
feature: "Pipeline Orchestration"
date: 2026-12-27
nexus_version: 1.54.1
analyze: ran 2026-12-27 @ 176852a16196a6de052c4e749c9077d618a7dfc8
range:
  - repo: sameera/nightwolf
    pr: 11
    base: a204fc4414616908d08fcd95e1dab041e855db76
    head: 35bc4e868bfc346fc279bcc24e3e64f8dcb8602c
story_ranges:
  - story: "#9"
    ranges:
      - { repo: sameera/nightwolf, pr: 11, base: a204fc4414616908d08fcd95e1dab041e855db76, head: 35bc4e868bfc346fc279bcc24e3e64f8dcb8602c }
  - story: "#10"
    ranges:
      - { repo: sameera/nightwolf, pr: 11, base: a204fc4414616908d08fcd95e1dab041e855db76, head: 35bc4e868bfc346fc279bcc24e3e64f8dcb8602c }
landed_check:
  - story: "#9"
    result: unchanged
    prs:
      - { repo: sameera/nightwolf, pr: 11, result: unchanged }
  - story: "#10"
    result: unchanged
    prs:
      - { repo: sameera/nightwolf, pr: 11, result: unchanged }
---

# Close Record: Promote a stub before an nxs.go run continues

## Key Decisions

- **preflight.sh resolves the unplanned label and prints stub=yes, no or unknown** (a decision stub the verdict on sameera/nightwolf#11 confirmed). **Why:** A repository can rename the label, so the run should not match needs-refinement by eye. **Refuted alternative:** State the rule only in the skill text and let the orchestrator read the label list.
- **When the label or the issue's labels cannot be read, preflight says unknown and the run stops unless it can read them itself** (a decision stub the verdict on sameera/nightwolf#11 confirmed). **Why:** Reporting no could start a later stage on a stub. **Refuted alternative:** Fall back to the default name needs-refinement.
- **A promotion not fully filed is recorded in the ledger, and a later run starts no stage until every story exists** (a decision stub the verdict on sameera/nightwolf#11 confirmed). **Why:** /nxs.epic removes the unplanned label before it files the stories, so preflight alone would report stub=no. **Refuted alternative:** Rely on the label only and tell the lead not to restart early.
- **The lead completes a partial filing by repeating nexus create-story on the planning folder with --keep-manifest** (a decision stub the verdict on sameera/nightwolf#11 confirmed). **Why:** The command deletes .nxs-created.json after a complete run, so one more repeat without the flag would file every story again. **Refuted alternative:** Repeat the command with no flag, exactly as /nxs.epic runs it.

## Deviation Rationale

none

## Waived Stories

none

## Deferred Scope

none
