# Handling the analyze receipt

The receipt is a PR comment headed `## Blocked · …` or `## Clear to merge · critical N · high N · medium N · low N · checks by hand N`.

Items carry IDs that persist across runs:

- `DV<n>`: a departure from the decision record.
- `F<n>`: a finding.
- `DS<n>`: a proposal to defer scope.

Counts cover open items only. Unconfirmed items ("checks by hand") never block.

## Read it properly

- Read it from the PR: `nexus pr-verdict --pr <N> --repo <owner/repo>`. Confirm the verdict's head equals the PR head. Do not rely on a log tail or an agent's summary.
- Any push after the verdict makes it stale. Merge and close both refuse a stale verdict.
- A fresh analyze on the same head can return a different verdict. Never treat a verdict from the session that built the code as final; if this run hand-built anything, a fresh analyze judges it.
- The lead's own stop rule may be stricter than the tool's. "Clear to merge" with mediums open is not clean under this skill's merge bar.

## Blocked: critical and high items

Sort each open item:

1. **A real defect with a contained fix.** Implement's own fix rounds handle these. If the run already stopped, use a fix agent, push, and re-check.
2. **Looks stale** (the work exists at the head). Re-run analyze in full. Do not answer a stale item.
3. **A departure that cannot or should not be fixed.** Evaluate it before anything else:
    - Read the commits and diff, the decision stubs, the record's decisions and risks, the concept page, and the epic text.
    - Does the epic's own text require what the code does?
    - Did the record miss it, or decide against it?
    - How narrow is the departure, what stays strict, what is given up?
    - Did this run cause it? If so, it is Critical: ask.
4. **An escalation** ("for the lead to decide or to revise the record"). Look once for a code fix that keeps every guarantee. If there is none, it is the lead's choice: prepare the options, the cost of each, your recommendation and the drafted answer line.

## Answer lines

One per line, in a PR comment, with a reason. The lead's own answers look like this:

```text
DV2 — accepted: <reason>
F1 — waived: <reason>
DS1 — approved
```

A comment you post yourself carries the mark on a separate line below the answer, worded for the act:

```text
F1 — waived: <reason>

[Waived on behalf of <login>]
```

```text
DV2 — accepted: <reason>

[Accepted on behalf of <login>]
```

Rules of the format:

- Nothing but the reason goes on the answer line. The verdict copies the reason forward into the close record and the concept pages; the mark must not travel with it. The parser reads the comment one line at a time and skips any line that is not an answer, so the mark line stays on the PR.
- Text after the verb with no colon in front of it breaks the line: `DS1 — approved [anything]` answers nothing.
- One act per comment. Do not mix a waiver and an acceptance under one mark line.
- `waived` applies to critical and high findings only. A medium finding takes no answer line.
- A wrong ID or a misspelt verb applies nothing and costs another round. Check both.
- Post with the head unchanged, then run `/nxs.analyze --pr <N> --resolve` in an agent. The verdict stays Blocked until that runs.

**When you may post one yourself** (`auto` mode; `semi` asks, with the line drafted):

| Case | Preconditions |
|---|---|
| `F<n> — waived:` | The finding is already fixed in another PR that is merged and analyzed clean. The reason names that PR |
| `DV<n> — accepted:` | The epic's own text demands what the code does. Nothing marks the item as superseding a record decision. The reason says what is given up and gives any new invariant wording |

Everything else: draft the line, park it under "Blocked on me", and carry on with whatever does not depend on it. That includes acceptances for reasons only the lead holds (a design that changed, a planned deprecation, "low impact").

Never answer an item on another author's PR, and never propose revising the record as a way to clear a departure after the build exists.

## Clear, with medium findings

Implement never fixes mediums. Under this skill's merge bar none is left silent.

`auto` mode triages:

1. For each medium, decide whether it is real and whether the fix is small and contained. A finding that rests on an outside fact (how another service behaves) needs a cited source before you call it real or not.
2. **Small and real:** a fix agent on the epic branch, an independent reviewer to confirm the fix, push.
3. **The rest:** one follow-up issue listing each item with its location, the fix and a done-when. Not a sub-issue of the epic. Then a plain note on the PR naming the issue, with the mark. No answer line.
4. **Re-check after any push:** wait for the PR head (`scripts/wait-pr-head.sh`), then re-run `nexus implement <epic>`. It skips built stories, runs the tests and a scoped analyze of what changed. If it reports nothing to do, run `nexus test-run --pr <N>` and then `/nxs.analyze --pr <N> --resolve` in an agent.
5. List every medium and what you did with it under "Choices I made".

`semi` mode asks which to fix and which to defer, in one question, with your triage as the recommendation.

## Lows and unconfirmed items

Leave lows open and list them under "Found". List unconfirmed items for the lead with what would confirm them. If confirming one needs a paid run or a real sign-in, do not run it.

## Before merge

The receipt is not the last check. Run the design check when an artifact was named (`stages.md`), then `nexus merge-precheck`.
