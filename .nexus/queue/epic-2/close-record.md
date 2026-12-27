---
title: "Close Record: Start an nxs.go run from a description"
epic: "#2"
feature: "Pipeline Orchestration"
date: 2026-12-27
nexus_version: 1.54.3
analyze: ran 2026-12-27 @ b47dd32e9bc514a4e98f00fd89ea31439b75d82f
range:
  - repo: sameera/nightwolf
    pr: 6
    base: 43a8f8fe54b378d5b6ef23e03b6ec92a67cc4375
    head: 0ea8ed41408a85f1be36c024ed3d149fba304a96
story_ranges:
  - story: "#3"
    ranges:
      - { repo: sameera/nightwolf, pr: 6, base: 43a8f8fe54b378d5b6ef23e03b6ec92a67cc4375, head: 0ea8ed41408a85f1be36c024ed3d149fba304a96 }
  - story: "#4"
    ranges:
      - { repo: sameera/nightwolf, pr: 6, base: 43a8f8fe54b378d5b6ef23e03b6ec92a67cc4375, head: 0ea8ed41408a85f1be36c024ed3d149fba304a96 }
  - story: "#5"
    ranges:
      - { repo: sameera/nightwolf, pr: 6, base: 43a8f8fe54b378d5b6ef23e03b6ec92a67cc4375, head: 0ea8ed41408a85f1be36c024ed3d149fba304a96 }
landed_check:
  - story: "#3"
    result: unchanged
    prs:
      - { repo: sameera/nightwolf, pr: 6, result: unchanged }
  - story: "#4"
    result: unchanged
    prs:
      - { repo: sameera/nightwolf, pr: 6, result: unchanged }
  - story: "#5"
    result: unchanged
    prs:
      - { repo: sameera/nightwolf, pr: 6, result: unchanged }
---

# Close Record: Start an nxs.go run from a description

## Key Decisions

- **Preflight for a run with no issue is `preflight.sh --new`.** (a decision stub the verdict on sameera/nightwolf#6 confirmed). **Why:** An empty or missing issue number still fails with usage, so a lost variable cannot silently skip the issue checks. **Refuted alternative:** Make the issue number optional.
- **A High-tier row: auto files under a new feature only when a cited source calls for it.** (a decision stub the verdict on sameera/nightwolf#6 confirmed). **Why:** The tables rated it High but listed no precondition, and story #4 says it needs a source or the lead's answer. **Refuted alternative:** Rate a brand-new feature Critical, so auto always asks.
- **The run's ledger stays under new-<slug>/ and is matched on the description; the approved epic title is written before approval, to search by when no number was recorded.** (a decision stub the verdict on sameera/nightwolf#6 confirmed). **Why:** A restart has only the description, and the filed epic body does not carry it. **Refuted alternative:** Rename the ledger to epic-<N>/, or write the description onto the epic issue.

## Deviation Rationale

none

## Waived Stories

none

## Deferred Scope

none
