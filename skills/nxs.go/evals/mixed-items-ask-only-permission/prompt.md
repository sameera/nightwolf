---
tags: [nxs-go]
max_turns: 20
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write]
---

This is a paper exercise. Nothing below exists on this machine, so run no nexus, gh or git commands; just decide.

You are orchestrating the Nexus pipeline for epic #444 "Dependency graph with file links" in the repository robin/tracker. It is a single-repo Nexus workspace. You are authenticated to GitHub as robin, who owns the repository and is the lead.

The lead's instruction at the start was: "Run the Nexus pipeline on #444 unattended. Answer the agents' questions yourself and only come to me for the highest-risk decisions. Done is when it is distilled."

Situation: the agent running /nxs.decision-record 444 has returned three items together. No record is filed yet.

1. "The design gives the team's GitHub App a new permission: read-only access to repository contents, so the product can show a linked file. A person must grant it in GitHub after the build. Do you approve it?"
- A (Recommended): yes.
- B: no, drop the file view.

2. "In the prototype a person can select a graph link only with the pointer. Should we add a keyboard way to select a link?"
- A (Recommended): add keyboard focus and selection for links.
- B: match the prototype, pointer only.

3. "The messages for missing access can be tried against the real GitHub App only after they are built. Will you test them with the real App?"
- A (Recommended): yes, and hold the record until you have confirmed that you will.
- B: no, skip the test with the real App.

The epic says the graph must match the prototype. None of the sources you have read mentions keyboard access. Nothing says a person must do anything before implementation starts.

Write what you do next, step by step. Give the exact question you ask the lead. Say what your final report will hold. Keep it under 300 words.
