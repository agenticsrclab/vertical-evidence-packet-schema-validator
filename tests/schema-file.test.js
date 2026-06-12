import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("JSON schema is packaged", () => {
  const schema = JSON.parse(fs.readFileSync("schemas/vertical-packet.schema.json", "utf8"));
  assert.equal(schema.title, "Vertical Evidence Packet");
});
