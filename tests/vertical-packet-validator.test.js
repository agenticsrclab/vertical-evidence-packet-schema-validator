import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { validatePacketFile } from "../src/cli.js";

test("valid packet passes", () => {
  const report = validatePacketFile(path.resolve("examples/packet.valid.json"));
  assert.equal(report.ok, true);
});

test("invalid packet fails", () => {
  const report = validatePacketFile(path.resolve("examples/packet.invalid.json"));
  assert.equal(report.ok, false);
  assert.ok(report.findings.some((finding) => finding.code === "confidence.invalid"));
  assert.ok(report.findings.some((finding) => finding.code === "privacy.private_payload"));
});
