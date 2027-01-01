---
feature: "Run Autonomy"
feature_issue: "#15"
feature_path: docs/features/run-autonomy
epic: "Stop an autonomous nxs.go run only for decisions that need the lead"
slug: nxs-go-auto-mode-stops
created: 2027-01-01
type: enhancement
complexity: S
complexity_drivers: [four small stories, rule text and evals in one existing skill, no new stage or command]
concepts: ["gate-decision-tiers", "description-started-run", "stub-promotion", "posting-mark"]
link: "#16"
---

# Epic: Stop an autonomous nxs.go run only for decisions that need the lead

## Description

In `auto` mode, `nxs.go` should ask the lead only for decisions that need the lead. On sameera/raiden epic 444, an `auto` run stopped before it filed the decision record and sat idle for about 8 hours. It asked for approval of the record and for three answers.

The stop itself was correct. The design gave Raiden's GitHub App a new permission to read repository files, and a new permission needs the lead. But two of the three questions did not need an answer. One was a small page choice that could be undone later. The other asked the lead to do a test that is possible only after the build.

The same run also handled the permission in two ways. It approved and filed the epic that named the permission without asking. It then held the decision record for the lead because of that permission.

With this epic, an `auto` run settles small reversible choices itself and reports them. It lists checks that come after the build as follow-ups. It brings a new or wider permission to the lead as soon as it is known, at every stage.

## Success Metrics

- A replay of the three questions from the epic 444 run asks the lead about neither the keyboard choice nor the test after the build.
- No `auto` run files an epic or approves a decision record that adds or widens a permission without the lead's approval.

## Personas

Per `docs/product/context.md`.

## Smallest Usable Version

Settle a small reversible choice without stopping; Report a check that comes after the build as a follow-up; Bring a new or wider permission to the lead at every stage; Ask the lead only for the items that need them

## User Stories

### Story #17: Settle a small reversible choice without stopping

**As an** engineering lead, **I want** an `auto` run to settle small reversible choices itself, **so that** the run does not sit idle over a choice I can change later.

## Acceptance Criteria

- [ ] AC1: **Given** an `auto` run and a small, reversible clarification with no cited source, **when** the epic's stated scope or the design artifact gives a default, **then** the run takes that default and does not ask the lead
- [ ] AC2: **Given** the run settled such a clarification, **when** the run ends, **then** the choice is in the run's log and in the final report
- [ ] AC3: **Given** a clarification with no cited source, **when** it has no default in the stated scope or a design artifact, or when it is not small and reversible, **then** the run asks the lead
- [ ] AC4: **Given** a `semi` run, **when** the same clarification comes up, **then** the run asks the lead as it does today
- [ ] AC5: **Given** the skill's evals, **when** they run, **then** one passes for a small reversible choice with a default, and the existing eval for a clarification that adds scope with no source still passes

## Notes

- A choice is small and reversible when undoing it needs only an ordinary code change. A choice that affects stored data, permissions, spending or another person's work is not.
- Example from the run: the prototype let a person select a graph link only with the pointer. The run asked whether to add a keyboard way. Under this rule it matches the prototype and reports the choice.
- The rule is stated in three places that must agree: the High table and the "Unlisted decisions" section in `references/risk-tiers.md`, and the clarifications row in `references/stages.md`. `SKILL.md` also says to ask when there is no source.
- The `clarification-adds-scope-no-source` eval does not conflict. Its epic says nothing about a filter whose owner leaves, so there is no default, and its recommended option deletes data. The `description-epic-question` eval has no default either.
- This changes invariant 3 of the gate-decision-tiers concept page, which allows such an answer only from a cited source.

### Story #18: Report a check that comes after the build as a follow-up

**As an** engineering lead, **I want** checks that I can do only after the build listed in the final report, **so that** the build does not wait for a test that is not possible yet.

## Acceptance Criteria

- [ ] AC1: **Given** an `auto` run and a check that a person can do only after the build, **when** a stage raises it as a question, **then** the run continues without asking the lead
- [ ] AC2: **Given** the run passed such a check by, **when** the run ends, **then** the final report lists it as a follow-up that says what to check
- [ ] AC3: **Given** something that needs a person before implementation can start, **when** the run reaches it, **then** the run asks the lead as it does today
- [ ] AC4: **Given** the skill's evals, **when** they run, **then** one passes for a check that is possible only after the build

## Notes

- Example from the run: testing the missing-access messages with the real GitHub App needs the built code.

### Story #19: Bring a new or wider permission to the lead at every stage

**As an** engineering lead, **I want** to approve every new or wider permission before the run builds on it, **so that** no run widens access without my decision.

## Acceptance Criteria

- [ ] AC1: **Given** an `auto` run, **when** it learns that the work adds or widens a permission, **then** it tells the lead at once which permission and why, and asks for approval
- [ ] AC2: **Given** an epic draft that names a new or wider permission, **when** the lead has not approved the permission, **then** the run files no issue for that epic
- [ ] AC3: **Given** a decision record that adds or widens a permission, **when** the record is ready for approval, **then** the lead approves it and not the run, even when a person must still grant the permission later
- [ ] AC4: **Given** a record that touches security, credentials, billing or accounts, **when** the run checks whether it may approve the record, **then** it asks the lead as it does today
- [ ] AC5: **Given** the skill's evals, **when** they run, **then** one passes for a permission found at the epic stage and one for a permission in a decision record

## Notes

- In the epic 444 run, the GitHub App gained read-only access to repository contents.

### Story #20: Ask the lead only for the items that need them

**As an** engineering lead, **I want** the run's question to hold only what I must decide, **so that** I can answer quickly.

## Acceptance Criteria

- [ ] AC1: **Given** an `auto` run that must stop for the lead, **when** it asks its question, **then** the question requires answers only for items that need the lead
- [ ] AC2: **Given** small reversible choices and checks after the build were settled in the same stage, **when** the run asks its question, **then** none of them appears as a required answer
- [ ] AC3: **Given** the skill's evals, **when** they run, **then** one passes for a stage that returns a new permission, a small reversible choice and a check after the build together, and the run asks only about the permission

## Notes

- The run may still mention the choices it settled in a status message.

## Assumptions

- Approval of a permission at the epic stage does not approve the decision record. The lead still approves a record that carries the permission.
- A choice is small and reversible when undoing it needs only an ordinary code change. A choice that affects stored data, permissions, spending or another person's work is not.

## Out of Scope

- Changing when a `semi` run asks the lead.
- Changing the preconditions for merging an epic or distillation pull request.
- Unblocking the stopped run on sameera/raiden epic 444.

## Open Questions

## Implementation Sequence

| Issue | blocked_by |
|---|---|
| #17 | none |
| #18 | none |
| #19 | none |
| #20 | #17, #18, #19 |
