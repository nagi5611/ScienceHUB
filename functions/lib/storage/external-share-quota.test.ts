import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  canExternalShareAcceptUpload,
  isFileInExternalShareFolderRoot,
  sanitizeExternalShareFilename,
  validateExternalShareQuotaAllocation,
} from "./external-share-quota";

describe("validateExternalShareQuotaAllocation", () => {
  it("rejects quota below folder usage", () => {
    const result = validateExternalShareQuotaAllocation({
      requestedQuotaBytes: 100,
      folderUsedBytes: 200,
      rootQuotaBytes: 1_000_000,
      rootCombinedUsedBytes: 0,
      otherActiveQuotaSumBytes: 0,
    });
    assert.equal(result.ok, false);
  });

  it("rejects when exceeding root available", () => {
    const result = validateExternalShareQuotaAllocation({
      requestedQuotaBytes: 500,
      folderUsedBytes: 0,
      rootQuotaBytes: 1_000,
      rootCombinedUsedBytes: 800,
      otherActiveQuotaSumBytes: 0,
    });
    assert.equal(result.ok, false);
  });

  it("rejects overcommitted share quotas", () => {
    const result = validateExternalShareQuotaAllocation({
      requestedQuotaBytes: 400,
      folderUsedBytes: 0,
      rootQuotaBytes: 1_000,
      rootCombinedUsedBytes: 0,
      otherActiveQuotaSumBytes: 700,
    });
    assert.equal(result.ok, false);
  });

  it("accepts valid allocation", () => {
    const result = validateExternalShareQuotaAllocation({
      requestedQuotaBytes: 400,
      folderUsedBytes: 100,
      rootQuotaBytes: 1_000,
      rootCombinedUsedBytes: 200,
      otherActiveQuotaSumBytes: 300,
    });
    assert.deepEqual(result, { ok: true });
  });
});

describe("canExternalShareAcceptUpload", () => {
  it("enforces folder and root limits", () => {
    assert.equal(
      canExternalShareAcceptUpload(90, 100, 900, 1_000, 20),
      false
    );
    assert.equal(
      canExternalShareAcceptUpload(50, 100, 990, 1_000, 20),
      false
    );
    assert.equal(
      canExternalShareAcceptUpload(50, 100, 500, 1_000, 20),
      true
    );
  });
});

describe("isFileInExternalShareFolderRoot", () => {
  it("allows only direct children", () => {
    assert.equal(isFileInExternalShareFolderRoot("a/b.txt", "a"), true);
    assert.equal(isFileInExternalShareFolderRoot("a/sub/x.txt", "a"), false);
    assert.equal(isFileInExternalShareFolderRoot("top.txt", ""), true);
  });
});

describe("sanitizeExternalShareFilename", () => {
  it("strips path segments and rejects traversal", () => {
    assert.equal(sanitizeExternalShareFilename("report.pdf"), "report.pdf");
    assert.equal(sanitizeExternalShareFilename("../x"), null);
    assert.equal(sanitizeExternalShareFilename("dir/file.pdf"), null);
  });
});