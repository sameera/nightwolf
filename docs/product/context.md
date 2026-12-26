---
product: Nightwolf
last_updated: 2026-12-26
---

# Product Context

## Product Overview

Nightwolf is the software factory of the Nexus ecosystem. It picks up the next ticket from Raiden's All Projects sprint board and runs it through the Nexus pipeline: specify, design, implement, distill.

- **Category**: Developer tool, delivery automation
- **Distribution**: Self-hosted per team

## Vision & Strategy

<!-- TODO: vision statement in your words -->

- **Ecosystem roles**: Raiden says what is next. Nexus says how work is done. Nightwolf does the running.
- **Autonomy**: Configurable per project. A project sets which Nexus gates (epic, decision record, merge) Nightwolf may approve and which wait for the lead.
- **First audience**: Any team running Nexus and Raiden.

## Anti-goals

- **No planning board of its own.** Raiden owns sprint and priority. Nightwolf never reorders tickets or picks work outside the sprint.
- **No pipeline of its own.** Nightwolf drives Nexus stages. A change to how a stage works goes into Nexus.
- **No multi-tenant SaaS.** Each team hosts its own.
- **No non-Nexus projects.** Repositories not set up for Nexus are out of scope.

## Personas

### Primary: Engineering lead (Nexus)

Grooms the sprint in Raiden and owns the Nexus gates across several repositories. <!-- Inferred from Raiden and Nexus personas -->

- **Jobs to be done**: Turn a groomed sprint into merged work without starting each stage by hand; decide only at the gates they kept; see what is running, waiting or blocked.
- **Pain points**: Every stage is a separate session someone must start; work sits idle between stages; several projects compete for one person's attention.

### Secondary: Developer

<!-- TODO: verify -->

- **Jobs to be done**: Review Nightwolf's pull requests; take over a blocked ticket with its state intact.
- **Pain points**: Agent pull requests with no visible reasoning; colliding with a ticket Nightwolf already took.

### Secondary: Operator

Hosts Nightwolf for the team; often the lead. <!-- Inferred from self-hosting; TODO: verify -->

- **Jobs to be done**: Install it, supply credentials, cap agent spend.

## Domain Context

- Nexus stages: epic → decision record → implement → analyze → close → distill. Epics, stories and decision records are GitHub issues.
- `nexus implement` already builds an approved epic unattended and opens the pull request. Nightwolf covers the span around it.
- Nexus gates are written for a human lead. Letting Nightwolf approve one is an explicit project choice.
- Raiden has no "next ticket" endpoint, and its terminal sign-in only saves daily updates (as of 2026-12-26). Nightwolf depends on a Raiden change.

## Industry Benchmarks

| Metric | Benchmark | Note |
| ------ | --------- | ---- |
| Agent pull request merge rate | about 50–87% by agent | [arXiv 2602.19441](https://arxiv.org/html/2602.19441v1). Rankings differ between studies |
| Human pull request merge rate | about 79–85% | Two other studies, different samples <!-- TODO: verify --> |

Neither measures ticket to distilled, so neither is a direct target for the north star.

## Regulatory & Compliance

| Area | Requirement | Applies When |
| ---- | ----------- | ------------ |
| Source code sent to a model provider | Team's own provider terms and policy | Always |
| Credentials (GitHub, Raiden, model provider) | Least privilege; held by the team | Always |
| Change approval (e.g. SOC 2) | Human approval on merge may be mandatory; keep that gate on | Regulated teams <!-- TODO: review needed --> |

## Competitive Landscape

| Competitor | Model | Gap Nightwolf fills |
| ---------- | ----- | ------------------- |
| OpenAI Symphony | Published spec; one agent workspace per open Linear issue | Linear-based; no Nexus stages |
| GitHub Copilot coding agent | Assigned issue → draft pull request; human review gates merge | No epic, decision record or distillation |
| Factory, Warp Factories | Commercial orchestration of coding agents | Not built around Nexus or Raiden <!-- TODO: verify --> |

**Table stakes**: isolated workspace per ticket, pull request output, visible run status, human review before merge. <!-- Inferred -->

## Success Metrics

- **North star**: Share of picked-up tickets that reach merged and distilled with no human help beyond the configured gates.
- **Impact thresholds**: High >20% of users, Medium 5–20%, Low <5%.
- **Effort justified**: High = up to 4 weeks, Medium = up to 2 weeks, Low = <1 week.

## Product Principles

<!-- Inferred from the setup interview; TODO: confirm -->

1. **The project sets the autonomy.** Nightwolf never approves a gate the project kept for a person.
2. **Drive, don't fork.** Fix a stage in Nexus, never around it.
3. **Raiden decides what is next.**
4. **Stop loudly.** A blocked ticket names what it needs and keeps its state.

## Company Scale

- **Stage**: Pre-build, no users.
- **Team size**: <!-- TODO -->
