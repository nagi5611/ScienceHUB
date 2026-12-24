import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  formatPairingCode,
  generatePairingCode,
  normalizePairingCode,
} from "../functions/lib/compute/tokens";

describe("compute pairing codes", () => {
  it("normalizes XXXX-XXXX", () => {
    assert.equal(normalizePairingCode("abcd-efgh"), "ABCDEFGH");
  });

  it("rejects invalid length", () => {
    assert.equal(normalizePairingCode("ABC"), null);
  });

  it("formats for display", () => {
    assert.equal(formatPairingCode("ABCDEFGH"), "ABCD-EFGH");
  });

  it("generates 8 chars", () => {
    assert.equal(generatePairingCode().length, 8);
  });
});