
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { describe, expect, it, vi, afterEach } from "vitest";
import { jidToE164 } from "./utils.js";

describe("jidToE164 Caching", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "openclaw-perf-"));
  // Use a numeric LID
  const lid = "123456";
  const mappingPath = path.join(tmpDir, `lid-mapping-${lid}_reverse.json`);
  fs.writeFileSync(mappingPath, JSON.stringify("1234567890"));

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("caches LID mapping to avoid redundant file reads", () => {
    const readSpy = vi.spyOn(fs, "readFileSync");

    // First call: should read from file and cache it
    jidToE164(`${lid}@lid`, { authDir: tmpDir });

    // Second call: should return from cache
    jidToE164(`${lid}@lid`, { authDir: tmpDir });

    // With cache, it should be called only once
    expect(readSpy).toHaveBeenCalledTimes(1);
  });
});
