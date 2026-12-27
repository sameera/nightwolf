---
title: "Description-Started Run"
aliases: [description run, start from a description, run without an issue, idea to distillation]
touches: [run-restart, gate-decision-tiers]
last_updated_by: "#2"
status: active
verification: verified
---

# Description-Started Run

An orchestrated pipeline run can start from a plain-text description when no issue exists yet. The run plans one epic from the lead's words and then delivers that epic to the run's stop point. The lead does not start a second command.

## How It Works

The run decides by what the lead asks it to deliver. A request to deliver an existing issue uses that issue. Text that says what to build is a description, even when it mentions an issue as background. When the run cannot tell, it asks before planning.

The mode, the stop point and the lead's own rules are run settings. The run takes them out of the description and keeps the other words as written.

A read-only state check comes before planning. It has a separate form for a run with no issue. A hub or member checkout ends the run there.

A subagent then runs the epic stage on the description and returns every question to the run.

One filed epic sends the run on to the next stage with the new issue number. A split into several issues stops the run, which names each one. A description too unclear to plan stops the run, which names discovery as the next step.

## Key Invariants

1. The epic stage receives the lead's description word for word, without the run settings.
2. No epic, story, stub or feature issue is filed before the epic is approved.
3. One run delivers one epic. It never delivers the parts of a split in sequence.
4. A missing issue number never selects the form of the state check for a run with no issue. The caller must ask for that form.
5. Progress messages and the final report name the filed epic and the decisions made while planning.

## Integration Points

- [run-restart](run-restart.md) — A repeated description is checked against earlier runs before any planning starts.
- [gate-decision-tiers](gate-decision-tiers.md) — Every question the epic stage returns is rated here, and the rating decides whether the run or the lead answers.

## Decision Log

### 2026-12-27 — #2 — A run with no issue asks for its own state check
The state check has an explicit form for a run with no issue. A lost issue number therefore cannot silently skip the checks on that issue. Refuted alternative: make the issue number optional, which would treat a lost number as a run with no issue.
