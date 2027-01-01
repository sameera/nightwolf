# Agent prompts

Templates that worked. Adapt the wording; keep the parts marked as load-bearing. A subagent knows only what its prompt says, so each one states the goal, the fences and the report format.

Contents: [Guard rails](#guard-rails-for-every-prompt) · [Interactive stage](#interactive-stage-epic-or-decision-record) · [Finishing a filing](#finishing-an-interrupted-filing) · [Resuming with answers](#resuming-a-stage-agent-with-answers) · [Sourced answers](#getting-sourced-answers-to-clarifications) · [Reviewer loop](#independent-reviewer-loop) · [Fix agent](#fix-agent) · [Design check](#design-check) · [Distillation review](#distillation-pr-review) · [Posting agent](#an-agent-that-posts-for-you)

## Guard rails for every prompt

Include the ones that apply. Each exists because an agent once did the opposite.

- Work only in `<path>`. Do not touch the main checkout or switch its branch.
- Do not push, merge, close, label or comment unless this prompt says so.
- Do not amend or rebase pushed commits. Do not force-push. If a push is rejected, merge and push.
- Do not edit the epic, a story or the decision record.
- Do not write any line that starts with an item ID followed by `accepted:`, `waived:` or `approved:`. Those are machine-read answer lines.
- Make no paid model calls. Ask for no credentials.
- Stop only processes you started.
- Return any new or wider permission at once: which permission and why.
- Report what you did, what you did not check, and test results exactly as they came out.

## Interactive stage (epic or decision record)

Load-bearing parts: the agent returns gates instead of answering them, writes nothing to GitHub before approval, and states reversibility.

```text
Run <stage command and argument> in <checkout path>.

You cannot ask the lead. I am the orchestrator and I carry gates to them. When the
stage reaches an approval gate or a question for the user: stop, write nothing to
GitHub, and return to me. Return every open question together. For each one give:
- the question and its options, in plain words,
- your recommended answer with a one-line reason,
- whether any option changes scope or what the user sees,
- whether the choice is hard to reverse (stored data, GitHub writes, permissions),
- whether it is a check a person can do only after the build.

Do not answer clarifications yourself. File nothing, close nothing and change no
label until I send you an explicit approval. Do not approve the record; I do that.

Settled already, do not reopen: <what the issue text or the lead has decided>.
Raise a clarification only for <the one topic that would justify it>, because <why>.
Design artifact: <path, or "none">. If there is one, the record must carry what it
shows as guarantees: layout, placement, and parity with <sibling view>.

For every change to epic or story wording, give the exact current text and the
exact new text, so I can apply and verify it mechanically.

I will resume you with answers. Keep your analysis; do not start over.
```

To promote a stub, the stage command and argument are `/nxs.epic <stub-number>`.
Do not use `--from`, which loads an epic that is already planned. Add this to the
prompt:

```text
When the stage ends, say how it ended: one epic filed (its number and its stories),
split (every new issue, and whether #<stub-number> was closed), not approved, or
not fully filed (what was filed, what was not, and the planning folder).
```

For an epic planned from a description, the stage command and argument are written like this. The markers keep the lead's words apart from yours:

```text
Run /nxs.epic in <checkout path>. Its argument is the text between the markers,
word for word. Do not reword, summarise, expand or correct it. The markers are
not part of it.
<description>
<the lead's description>
</description>
```

The rest of the prompt above follows unchanged. "File nothing" covers every
issue: epic, story, stub and feature. Add this to it:

```text
Return the drafted epic title with the approval gate. When the stage ends, say how
it ended: one epic filed (its number and its stories), split (every issue filed),
underspecified (the discovery command), or stopped (what was filed, if anything).
```

### Finishing an interrupted filing

Use it only for a run started from a description, never for a stub promotion. Use it when the epic issue exists and its planning folder is still there. Do not run `/nxs.epic <description>` or `/nxs.epic --resume` in this state. The stage resumes only a draft with no `link`, so it would skip this folder and plan a second epic.

```text
Finish an interrupted filing in <checkout path>. Epic #<N> is already filed from the
planning folder <folder>. Never create a second epic issue.

Read the /nxs.epic command file. Do not run its Phases 0 to 5 and plan nothing.
1. If <folder>/epic.md has no `link`, add `link: "#<N>"` to its frontmatter. Copy the
   `issues_repo:` line from epic.filing.md too, when it has one. Do this before
   anything else: Phase 6 rebuilds epic.filing.md from epic.md.
2. Set RUN_DIR and DRAFT_DIR to <folder>. Recover the asset state from assets.json as
   Phase 0 describes. Run `nexus feature-issue features` and the feature issue lookup
   from "Resolve the feature" with the draft's `feature_path`. Ask no feature question.
3. List the sub-issues of #<N> and compare their titles with the draft's stories. The
   story filer knows what it filed only from .nxs-created.json, and it deletes that file
   after a complete batch. Without the file it files every story again.
   - Every story exists and .nxs-created.json is gone: the batch completed. Skip
     Phase 6 steps 3 and 4.
   - No story exists, or .nxs-created.json lists every one that does: run steps 3 and 4,
     with `--keep-manifest` on `nexus create-story`. It reuses the listed stories and
     finishes their dependencies and references.
   - Anything else: stop and tell me.
4. Run the rest of Phase 6, then Phase 7. Step 1 reuses #<N>.

Approved already: the stories <ticked stories>, and a deferral stub for <asked-for
stories left out, or "none">. The draft no longer holds the left-out stories, so take
their titles from here. File no second stub when epic.md has `deferral_link`.
If anything would file more than this, stop and tell me. Report the epic, its stories,
the stub and anything still not filed.
```

## Resuming a stage agent with answers

```text
Answers, numbered as you listed them:
1. <answer> — source: <citation>
2. <answer> — source: <citation>

Gate answers: at the filing checkpoint choose "approve as drafted". Do not approve
the record. If anything else in the record changes in substance, or you meet a gate
I have not answered, stop before filing and tell me.
```

Pre-answer only gates you have rated and logged. For any other gate, the agent stops.

## Getting sourced answers to clarifications

Use a product-minded agent when a clarification changes scope or what the user sees, to find out whether a source settles it.

```text
Here are <n> open product questions on epic <ref>, each with its options.
For each one give:
- the answer you would choose,
- a one-to-two sentence product reason grounded in a cited source
  (a file, a commit, an issue, a concept page),
- whether the answer follows confidently from that source, or needs the lead.
Say "needs the lead" whenever the context gives no basis. Do not guess.
Read-only. Report in under 300 words.
```

Take "needs the lead" at face value. An answer with no citation is not a cited source. A small, reversible choice with a default still follows its row in `risk-tiers.md`.

## Independent reviewer loop

Use it on a record draft, on a fix, on any agent's change.

```text
Review <artifact> against <what it must satisfy>. Judge independently and strictly.
Find non-trivial issues only. Return a numbered list; each item has a severity
(blocking / should-fix), the exact location, the evidence (file:line or quoted
text), and a concrete proposed fix. If there are none, say "No non-trivial issues."
Check these specifically: <two or three falsifiable questions>.
If the PR body or a decision stub claims something, verify it in the code.
Do not soften a finding to get a pass. Change nothing, post nothing. Under 400 words.
```

Loop: reviewer → fixer ("verify each finding against the code cited before fixing it") → the **same** reviewer resumed ("confirm each finding is resolved, and look for new defects the edits introduced") → repeat until clean. Resume the same reviewer rather than starting a fresh one: a fresh review returns a different set of findings each time and never converges.

## Fix agent

```text
Fix <item ID>: <the finding's text, location and required fix, quoted from the verdict>.
Scope: this item only. Other open items exist (<list>); do not fix them.
First confirm the PR head still has the defect: the verdict may be stale.
Test first: add or update a test that pins the fixed behaviour.
Work only in <path>, on branch <branch>. Run focused tests, then the declared test
command. Commit once with a message that names the item. Do not push.
You are done when the item is fixed and the fix adds no new issue or technical debt.
Report: the commit, the tests run with their results, and anything you did not check.
```

Check the diff yourself before pushing. If two fix agents share a checkout, name in each prompt the files the other owns.

## Design check

```text
Compare the build on branch <branch> with the design artifact at <path>.
Read the artifact, then the markup and styles of <pages or components>. Do not run
the app. Report each mismatch as a numbered finding: what the artifact shows, what
the build has, the file and line, and whether it is cosmetic (spacing, colour,
labels) or structural (layout, placement, missing or extra element, a view that
differs from <sibling view>). If you cannot tell from static reading, say so for
that element. Change nothing. Under 400 words.
```

## Distillation PR review

```text
Review distillation PR <ref>. It was written unattended, so this review is its only
check. Compare each changed concept page with (1) the decision record <ref> and
(2) the merged diff of PR <ref>. For each page: does it assert only what the record
decided and the code does? Is anything the record declared missing or placed on a
different page? The distill run named these judgment calls: <list>. Give a verdict
on each: sound, or a problem with the reason.
Return numbered findings with severity (blocking / should-fix), page and line.
If there are none, say "No blocking issues." Change nothing, post nothing.
```

## An agent that posts for you

When you delegate a GitHub post, give the exact text and a hard fence.

```text
Post exactly this as a comment on PR <ref>:
<text ending with ℹ️ nxs.go posted this on behalf of <login>; for an answer line, the line, a blank
line, then [Waived on behalf of <login>] or [Accepted on behalf of <login>]>
Do nothing else: no code changes, no merges, no other comments, no edits to the text.
Report the comment URL and the text as posted.
```
