---
standard: Nightwolf Project Standards
category: architecture
applies_to: ["go", "raiden-api", "nexus-cli"]
description: Stack-level decisions made before any code exists
---

# Nightwolf Project Standards

## Overview

Nightwolf has no code yet. These are the decisions already made. Add exemplar paths as the first code lands.

## Decisions

### Go

**Decision**: Nightwolf is written in Go.

**Rationale**: Chosen at setup over TypeScript on Node. Raiden's backend is also Go; the Nexus CLI is TypeScript, so Nightwolf cannot import Nexus libraries.

### Raiden backend API is the ticket source

**Decision**: Nightwolf gets the next ticket from Raiden's backend API. It does not derive it from GitHub Projects.

**Rationale**: Raiden keeps its own sprint and sprint assignment records in its backend. GitHub alone can miss them.

**Constraint**: As of 2026-12-26, Raiden's only terminal sign-in is limited to saving daily updates, and Raiden has no "next ticket" endpoint. Expect a change in Raiden before Nightwolf can read the board.

## Checklist

- [ ] Ticket selection reads Raiden's backend, not GitHub Projects
