---
stack: Primary Technology Stack
version: 1.0.0
last_updated: 2026-12-26
---

# Technology Stack

Greenfield: no code yet. Entries below are decided. Anything under "Open" is not.

## Application

- **Language**: Go

## External systems

- **Raiden backend API**: source of the next ticket. Go Lambda in [sameera/raiden](https://github.com/sameera/raiden), `backend/`
- **Nexus pipeline**: the stages Nightwolf orchestrates. `nexus` CLI and Claude Code components from [sameera/nexus](https://github.com/sameera/nexus)
- **GitHub**: Nexus epics, stories and decision records are GitHub issues; builds land as pull requests

## Open

- **Runtime**: local daemon, one-shot CLI, or cloud workers
- **Raiden authentication**: how a non-browser client signs in. See [standards](standards/standards.md#raiden-backend-api-is-the-ticket-source)
- **State storage**, **test framework**, **CI/CD**
