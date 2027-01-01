---
title: "Posting Mark"
aliases: [the mark, posted on behalf of, on behalf of, orchestrator signature, comment signature]
touches: [gate-decision-tiers]
last_updated_by: "#13"
status: active
verification: verified
---

# Posting Mark

The posting mark is a line on a GitHub comment that shows an orchestrated run posted it, not the lead. The run posts through the lead's own login, so the author name alone does not show this. Filed issues never carry the mark.

## How It Works

The mark is one line that names the orchestrator as the poster and the login it posted for. The run puts it at the end of comments, pull request notes and approval comments.

Issue bodies stay free of it. This covers feature, epic, story, decision record, stub and follow-up issues. When the run edits an issue body, it adds a comment that names the change, and that comment carries the mark.

An answer to a review finding or a departure uses a different mark. That mark says that the answer was waived or accepted on behalf of the login. It sits on its own line below the answer, because the answer's reason is copied into the close record and the concept pages.

## Key Invariants

1. The body of an issue the run files never carries the mark.
2. The run never asks an agent that files issues to add the mark.
3. Every comment the run posts carries a mark.
4. An answer line holds only the answer and its reason. Its mark is on a separate line.

## Integration Points

- [gate-decision-tiers](gate-decision-tiers.md) — The tiers decide which approvals and answers the run may post itself. The mark shows that the run posted them.

## Decision Log

### 2027-01-01 — #13 — Filed issues carry no mark
The run used to sign every issue it filed. In an issue body the line is not content. In one epic it landed under an empty "Open Questions" heading and read like an open question, and the next agent had to be told to ignore it. Comments keep the mark, and its wording now names the orchestrator as the poster.
