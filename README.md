# Vertical Evidence Packet Schema Validator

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

## Non-Goals

- It does not score intelligence quality.
- It does not require a specific vertical domain.
- It does not expose private source data.
