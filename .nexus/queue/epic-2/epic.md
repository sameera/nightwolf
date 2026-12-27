---
feature: "Pipeline Orchestration"
feature_path: docs/features/pipeline-orchestration
feature_issue: "#1"
epic: "Start an nxs.go run from a description"
slug: nxs-go-narrative-start
created: 2026-12-27
type: enhancement
complexity: S
complexity_drivers: [three small stories, changes one existing skill, reuses the existing epic stage and gate rules]
concepts: []
link: "#2"
---

# Epic: Start an nxs.go run from a description

## Description

Today `nxs.go` starts from a GitHub issue. A lead who has only an idea must run `/nxs.epic` by hand, answer its questions, note the new issue number, and then start `nxs.go` with it.

With this epic, the lead gives `nxs.go` a description in plain text. The run has a subagent turn the description into a planned epic with `/nxs.epic`, and answers that stage's questions under the same rules as every other stage. It then uses the new epic's issue number for the rest of the pipeline.

One command then covers the whole path from idea to merged distillation. The lead is still asked for every decision the chosen mode keeps for them.

## Success Metrics

- A lead goes from a description to the run's stop point with one `nxs.go` command and no separate `/nxs.epic` run.
- Every run started from an issue number behaves as it did before this epic.

## Personas

Per `docs/product/context.md`.

## Smallest Usable Version

Accept a description in place of an issue number; Plan the epic from the description; Continue the run with the new epic

## User Stories

### Story #3: Accept a description in place of an issue number

**As an** engineering lead, **I want** to start `nxs.go` with a plain-text description, **so that** I can begin a run before any issue exists.

## Acceptance Criteria

- [ ] AC1: **Given** a description that names no issue to deliver, **when** the lead invokes `nxs.go` with it, **then** the run accepts it as the work to plan and does not ask for an issue number.
- [ ] AC2: **Given** an issue number, or a sentence that asks to deliver an existing issue such as "take #12 to distillation", **when** the lead invokes `nxs.go`, **then** the run uses that issue and plans no new epic from the sentence.
- [ ] AC3: **Given** a description together with a mode, a stop point or the lead's own rules, **when** the run starts, **then** they apply as they do for an issue number and are not treated as part of the description.
- [ ] AC4: **Given** a description and a checkout that `nxs.go` does not support, **when** the run starts, **then** it stops with the reason before any planning begins.

## Notes

The checks before the first stage expect an issue number today. They need a form that works before the issue exists.

### Story #4: Plan the epic from the description

**As an** engineering lead, **I want** the run to have a subagent plan the epic and to handle its questions, **so that** I am asked only for the decisions my mode keeps for me.

## Acceptance Criteria

- [ ] AC1: **Given** a run started from a description, **when** planning begins, **then** a subagent runs `/nxs.epic` on the lead's description, word for word, and returns every question to the run.
- [ ] AC2: **Given** a question from the epic stage, **when** the run handles it, **then** it decides or asks the lead by the same mode and risk rules it applies to an epic planned from an issue.
- [ ] AC3: **Given** the epic approval, **when** the run chooses which stories to file, **then** the lead's description is the source that decides which stories were asked for.
- [ ] AC4: **Given** the epic has not been approved under those rules, **when** the run waits or stops, **then** no issue has been filed.

## Notes

In semi-autonomous mode the feature and the story set go to the lead. In autonomous mode a brand-new feature still needs a source or the lead's answer.

### Story #5: Continue the run with the new epic

**As an** engineering lead, **I want** the run to carry on with the epic it just filed, **so that** I do not have to start a second command.

## Acceptance Criteria

- [ ] AC1: **Given** the epic and its stories are filed, **when** planning ends, **then** the run continues to the next stage with that epic's issue number, without a new command from the lead.
- [ ] AC2: **Given** the epic is filed, **when** the run reports its progress or its result, **then** it names the epic's issue number and the decisions it made while planning.
- [ ] AC3: **Given** a run that was interrupted after filing the epic, **when** the lead starts it again with the same description, **then** it continues with the filed epic and files no second one.
- [ ] AC4: **Given** planning does not end in one planned epic, **when** the run stops, **then** it names the filed issues if the description was split into several epics, or the discovery step to run next if the description was too unclear to plan.

## Assumptions

- One run delivers one epic. A description that splits into several is not delivered in sequence by the same run.
- The existing risk rules cover every question the epic stage raises, so no new rule tier is needed.

## Out of Scope

- Changing how `/nxs.epic` works.
- Starting a run from a finished discovery or from an attached design plan.

## Open Questions

## Implementation Sequence

| Issue | blocked_by |
|---|---|
| #3 | none |
| #4 | #3 |
| #5 | #4 |
