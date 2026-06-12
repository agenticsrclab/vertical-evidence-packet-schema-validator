# Contributing

This repository is part of the Agentic Source Lab non-profit open-source agent
infrastructure portfolio.

## Scope

Accepted contributions should improve generic vertical evidence packet schemas,
JSON schema validation, CLI reporting, source summary checks, limitations
checks, and synthetic fixtures.

The validator should check packet structure and evidence hygiene. It should not
score intelligence quality or require a specific vertical domain.

## Development Expectations

- Keep schema fields generic across verticals.
- Use synthetic fixtures.
- Explain validation failures with actionable messages.
- Avoid embedding private source payloads in examples.

## Pull Request Checklist

- Schema changes include examples and tests.
- Breaking changes are documented.
- No private data is committed.
- README examples remain generic and safe.
