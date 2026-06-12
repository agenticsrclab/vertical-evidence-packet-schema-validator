# Vertical Evidence Packet Schema Validator

## Status

Local release candidate implemented and E2E tested.

The package has not been published from this local workspace yet. Use the local
source commands below until the public package exists.

Public repo target:

```text
agenticsrclab/vertical-evidence-packet-schema-validator
```

Package target:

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

The validator checks packet structure and evidence hygiene without adopting
TradeOS scoring, source weighting, or private data.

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

## Quickstart

Run the built-in valid packet fixture:

```bash
node ./bin/vertical-packet-validator.js validate ./examples/packet.valid.json --json
```

Expected output:

```text
vertical-packet-validation-report.json
vertical-packet-validation-report.md
```

## Install

From local source:

```bash
cd /Users/dtle/phoenix/non-profit-opensource/vertical-evidence-packet-schema-validator
npm test
node ./bin/vertical-packet-validator.js validate ./examples/packet.valid.json --json
```

After npm publication:

```bash
npm install -g @agenticsrclab/vertical-evidence-packet-schema-validator
vertical-packet-validator validate examples/packet.json
```

## Current CLI

```bash
vertical-packet-validator validate <packet.json> [--json] [--out <reports-dir>]
```

The release-candidate CLI validates packet fields, verdicts, confidence bounds, evidence
references, source summaries, limitations, and private payload patterns.

## Non-Goals

- It does not score intelligence quality.
- It does not require a specific vertical domain.
- It does not expose private source data.
