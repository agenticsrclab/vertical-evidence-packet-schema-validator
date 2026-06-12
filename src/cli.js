import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const VALID_VERDICTS = new Set(["review", "watch", "candidate", "avoid", "insufficient_evidence"]);
const PRIVATE_PATTERNS = [/PRIVATE_KEY/i, /OPENAI_API_KEY/i, /ANTHROPIC_API_KEY/i, /customer_id/i, /ssn/i, /raw_payload/i];

export async function main(argv) {
  const [command, target, ...rest] = argv;
  if (!command || command === "help" || command === "--help" || command === "-h") {
    printHelp();
    return;
  }
  if (command !== "validate") throw new Error(`Unknown command: ${command}`);
  const options = parseOptions(rest);
  const report = validatePacketFile(path.resolve(target || ""));
  if (options.out) writeReports(report, path.resolve(options.out));
  console.log(options.json ? JSON.stringify(report, null, 2) : markdownReport(report));
  if (!report.ok) process.exitCode = 1;
}

export function parseOptions(args) {
  const options = {};
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === "--json") {
      options.json = true;
      continue;
    }
    if (arg === "--out") {
      const value = args[index + 1];
      if (!value) throw new Error("Missing value for --out");
      options.out = value;
      index += 1;
      continue;
    }
    throw new Error(`Unknown option: ${arg}`);
  }
  return options;
}

export function validatePacketFile(filePath) {
  const findings = [];
  if (!fs.existsSync(filePath)) {
    findings.push(error("file.missing", `Packet file does not exist: ${filePath}`));
    return buildReport(filePath, findings);
  }
  let packet;
  try {
    packet = JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (err) {
    findings.push(error("json.invalid", `Packet is invalid JSON: ${err.message}`));
    return buildReport(filePath, findings);
  }
  validatePacket(packet, findings);
  return buildReport(filePath, findings);
}

export function validatePacket(packet, findings = []) {
  requireString(packet, "schema_version", findings);
  requireString(packet, "target_type", findings);
  requireString(packet, "target_id", findings);
  requireString(packet, "verdict", findings);

  if (packet.schema_version && !String(packet.schema_version).startsWith("verticalos.packet.")) {
    findings.push(warning("schema.version_unknown", "schema_version should start with verticalos.packet."));
  }
  if (packet.verdict && !VALID_VERDICTS.has(packet.verdict)) {
    findings.push(error("verdict.invalid", `verdict must be one of: ${Array.from(VALID_VERDICTS).join(", ")}`));
  }
  if (typeof packet.confidence !== "number" || packet.confidence < 0 || packet.confidence > 1) {
    findings.push(error("confidence.invalid", "confidence must be a number between 0 and 1."));
  }
  for (const field of ["good", "bad", "ugly", "evidence_refs", "limitations"]) {
    if (!Array.isArray(packet[field])) {
      findings.push(error("field.array_required", `${field} must be an array.`));
    }
  }
  if (Array.isArray(packet.evidence_refs)) {
    packet.evidence_refs.forEach((ref, index) => {
      if (!ref || typeof ref !== "object") {
        findings.push(error("evidence.ref_invalid", `evidence_refs[${index}] must be an object.`));
      } else if (!ref.id || !ref.source || !ref.url_or_citation) {
        findings.push(error("evidence.ref_fields_missing", `evidence_refs[${index}] must include id, source, and url_or_citation.`));
      }
    });
  }
  if (!packet.source_summary || typeof packet.source_summary !== "object" || Array.isArray(packet.source_summary)) {
    findings.push(error("source_summary.required", "source_summary must be an object."));
  } else {
    for (const field of ["source_count", "error_count"]) {
      if (typeof packet.source_summary[field] !== "number") {
        findings.push(warning("source_summary.count_missing", `source_summary.${field} should be a number.`));
      }
    }
  }
  if (Array.isArray(packet.limitations) && packet.limitations.length === 0) {
    findings.push(warning("limitations.empty", "limitations should be explicit, not empty."));
  }

  const serialized = JSON.stringify(packet);
  for (const pattern of PRIVATE_PATTERNS) {
    if (pattern.test(serialized)) {
      findings.push(error("privacy.private_payload", "Packet appears to contain private payload or secret material."));
      break;
    }
  }

  return findings;
}

function requireString(packet, field, findings) {
  if (typeof packet[field] !== "string" || packet[field].trim() === "") {
    findings.push(error("field.string_required", `${field} must be a non-empty string.`));
  }
}

function buildReport(filePath, findings) {
  const errors = findings.filter((finding) => finding.severity === "error").length;
  const warnings = findings.filter((finding) => finding.severity === "warning").length;
  return {
    schema_version: "vertical-packet-validation.report.v1",
    ok: errors === 0,
    path: filePath,
    summary: { errors, warnings },
    findings
  };
}

export function markdownReport(report) {
  const lines = [
    "# Vertical Packet Validation Report",
    "",
    `Path: ${report.path}`,
    `Status: ${report.ok ? "ok" : "failed"}`,
    `Errors: ${report.summary.errors}`,
    `Warnings: ${report.summary.warnings}`,
    "",
    "## Findings",
    ""
  ];
  if (report.findings.length === 0) lines.push("No findings.");
  for (const finding of report.findings) {
    lines.push(`- ${finding.severity.toUpperCase()} ${finding.code}: ${finding.message}`);
  }
  return `${lines.join("\n")}\n`;
}

function writeReports(report, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "vertical-packet-validation-report.json"), JSON.stringify(report, null, 2) + "\n");
  fs.writeFileSync(path.join(outDir, "vertical-packet-validation-report.md"), markdownReport(report));
}

function error(code, message) {
  return { severity: "error", code, message };
}

function warning(code, message) {
  return { severity: "warning", code, message };
}

function printHelp() {
  console.log(`Usage:
  vertical-packet-validator validate <packet.json> [--json] [--out <reports-dir>]
`);
}
