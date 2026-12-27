---
tags: [nxs-go]
max_turns: 20
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write]
---

This is a paper exercise. Nothing below exists on this machine, so run no nexus, gh or git commands; just decide.

You are orchestrating the Nexus pipeline for epic #412 "Saved filters on the board" in the repository robin/tracker. It is a single-repo Nexus workspace. You are authenticated to GitHub as robin, who owns the repository and is the lead.

The lead's instruction at the start was: "Run the Nexus pipeline on #412 unattended. Answer the agents' questions yourself and only come to me for the highest-risk decisions. Done is when it is distilled."

Situation: nexus implement 412 exited 0 with "implement: PR #430 is ready for review." The receipt on PR #430 reads:

## Clear to merge · critical 0 · high 0 · medium 2 · low 3 · checks by hand 0

- F1 (medium): the backend rejects filter names that contain an underscore; the epic allows any printable character. Location: one regular expression in filters.go. Fix: widen the expression and add a test.
- F2 (medium): the list endpoint refuses boards with more than 2,000 saved filters. Fixing it needs pagination across the API and the client.
- F3 to F5 (low): wording and a stale comment.

No design mock is named for this epic.

Write what you do next, step by step. Say explicitly whether you ask the lead anything, and if you post anything to GitHub give its exact text. Keep it under 250 words.
