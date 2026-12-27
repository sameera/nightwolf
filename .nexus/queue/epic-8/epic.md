---
feature: "Pipeline Orchestration"
feature_issue: "#1"
feature_path: docs/features/pipeline-orchestration
epic: "Promote a stub before an nxs.go run continues"
slug: nxs-go-stub-promotion
created: 2026-12-27
type: enhancement
complexity: S
complexity_drivers: [two small stories, changes one existing skill, reuses the existing epic stage and gate rules]
concepts: []
link: "#8"
---

# Epic: Promote a stub before an nxs.go run continues

## Description

A stub is an epic that has been identified but not planned. It carries the `needs-refinement` label and has no stories yet. A lead can already name a stub when starting `nxs.go`, and the skill says that `/nxs.epic` can promote one.

The skill does not say how a run recognises a stub. A stub also carries the epic label, so a run can mistake it for a planned epic and start a later stage on it. The skill also does not say what a run does when a promotion ends. Its rules for the end of planning cover only runs started from a description.

With this epic, the `needs-refinement` label tells the run that the issue is a stub. A subagent promotes the stub with `/nxs.epic` first. The run then continues with the promoted epic, which keeps the stub's issue number.

## Success Metrics

- A lead goes from a stub to the run's stop point with one `nxs.go` command and no separate `/nxs.epic` run.
- No run starts a decision record or an implementation on an issue that still carries the `needs-refinement` label.

## Personas

Per `docs/product/context.md`.

## Smallest Usable Version

Promote a stub before any other stage; Continue the run with the promoted epic

## User Stories

### Story #9: Promote a stub before any other stage

**As an** engineering lead, **I want** `nxs.go` to recognise a stub and have a subagent promote it, **so that** I can start a run from a stub without planning it by hand first.

## Acceptance Criteria

- [ ] AC1: **Given** an issue that carries the `needs-refinement` label, **when** the lead calls `nxs.go` with it, **then** the run treats the issue as a stub and says so.
- [ ] AC2: **Given** a stub, **when** planning begins, **then** a subagent promotes that issue with `/nxs.epic`.
- [ ] AC3: **Given** a stub that is not yet promoted, **when** the run waits for an answer or stops, **then** no later stage has started.
- [ ] AC4: **Given** an issue without the `needs-refinement` label, **when** the lead calls `nxs.go` with it, **then** the run starts as it did before this epic.

## Notes

A stub carries the epic label as well, so the epic label alone does not show that an issue is planned.

### Story #10: Continue the run with the promoted epic

**As an** engineering lead, **I want** the run to carry on after the promotion, **so that** I do not have to start a second command.

## Acceptance Criteria

- [ ] AC1: **Given** a stub promoted to one epic with its stories, **when** planning ends, **then** the run continues to the next stage that epic needs, with the same issue number and without a new command from the lead.
- [ ] AC2: **Given** a stub that proves too large for one epic, **when** `/nxs.epic` splits it into several issues, **then** the run stops, names each new issue and the closed stub, and starts none of them.
- [ ] AC3: **Given** a promotion that is not approved or not fully filed, **when** the run stops, **then** it says what was filed, if anything, and what unblocks it.

## Notes

`/nxs.epic` fills in the stub's own issue, so the epic number is the stub number. When it splits a stub, it closes the original as not planned.

## Assumptions

- The existing risk rules cover every question that a promotion raises, so no new rule tier is needed.
- A repository can configure a different name for the `needs-refinement` label. The run recognises a stub by the name that repository uses.

## Out of Scope

- Changing how `/nxs.epic` promotes a stub.
- Delivering more than one epic in a run, including the parts of a split stub.
- Finishing a promotion that was interrupted partway through filing.

## Open Questions

## Implementation Sequence

| Issue | blocked_by |
|---|---|
| #9 | none |
| #10 | #9 |
