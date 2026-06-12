# Vertical Evidence Packet Schema Validator

## Status

Planned P2 repo. This directory currently contains the public project boundary,
governance files, and product definition. The CLI is not implemented yet.

Do not install this as a released tool until `package.json`, `bin/`, `src/`, and
tests are added.

Proposed public repo:

```text
agenticsrclab/vertical-evidence-packet-schema-validator
```

Proposed package:

```text
@agenticsrclab/vertical-evidence-packet-schema-validator
vertical-evidence-packet-schema-validator
```

## Purpose

Validate generic vertical intelligence packet schemas and examples.

## Value Proposition

Vertical intelligence products need portable evidence packets with stable target
IDs, bounded confidence, evidence references, source summaries, and explicit
limitations.

This future validator will check packet structure and evidence hygiene without
adopting TradeOS scoring, source weighting, or private data.

## Default Packet Fields

- `schema_version`
- `target_type`
- `target_id`
- `verdict`
- `confidence`
- `good`
- `bad`
- `ugly`
- `evidence_refs`
- `source_summary`
- `limitations`

## First Milestone

Build a TypeScript package and CLI:

```bash
vertical-packet-validator validate examples/packet.json
```

Expected output:

```text
vertical-packet-validation-report.json
vertical-packet-validation-report.md
```

## Planned Install

After implementation and package publication:

```bash
npm install -g @agenticsrclab/vertical-evidence-packet-schema-validator
vertical-packet-validator validate examples/packet.json
```

## Non-Goals

- It does not score intelligence quality.
- It does not require a specific vertical domain.
- It does not expose private source data.
