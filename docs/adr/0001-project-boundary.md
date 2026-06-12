# ADR-0001: Project Boundary

Date: 2026-06-12

Status: Proposed

## Context

Vertical intelligence products need portable evidence packet contracts: stable
target identifiers, confidence bounds, evidence references, source summaries,
and explicit limitations. TradeOS uses these ideas for crypto intelligence, but
the pattern applies across domains.

## Decision

Build `vertical-evidence-packet-schema-validator` as a free TypeScript package
and CLI that validates generic vertical evidence packet schemas and examples.

The project validates structure and evidence hygiene. It does not score
intelligence quality, expose private source data, or require a specific
vertical.

## Public Interfaces

- CLI: `vertical-packet-validator validate <packet.json>`
- JSON schema package
- Synthetic valid and invalid packet fixtures

## Boundaries

Allowed:

- local JSON validation;
- generic schema evolution;
- synthetic fixtures;
- source summary and limitations checks.

Not allowed:

- private source payload examples;
- domain-specific professional advice certification;
- quality scoring;
- paid endpoint execution.

## Consequences

The validator gives vertical builders a reusable packet contract without
requiring adoption of TradeOS internals.
