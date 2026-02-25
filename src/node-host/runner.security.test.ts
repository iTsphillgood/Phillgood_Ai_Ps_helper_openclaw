import { spawn } from "node:child_process";
import { describe, expect, test, vi, beforeEach, afterEach } from "vitest";
import * as execApprovals from "../infra/exec-approvals.js";
import * as execHost from "../infra/exec-host.js";

// Mock child_process
vi.mock("node:child_process", async (importOriginal) => {
  const actual = await importOriginal<typeof import("node:child_process")>();
  return {
    ...actual,
    spawn: vi.fn().mockReturnValue({
      stdout: { on: vi.fn() },
      stderr: { on: vi.fn() },
      on: vi.fn((event, cb) => {
        if (event === "exit") {
          cb(0);
        }
      }),
      kill: vi.fn(),
    }),
    execFile: vi.fn().mockImplementation((cmd, args, cb) => {
      if (typeof args === "function") {
        cb = args;
      }
      cb(null, "test-machine", "");
    }),
  };
});

// Mock GatewayClient
vi.mock("../gateway/client.js", () => {
  return {
    GatewayClient: vi.fn().mockImplementation(() => ({
      request: vi.fn().mockResolvedValue({}),
      start: vi.fn(),
    })),
  };
});

// Mock config
vi.mock("../config/config.js", () => ({
  loadConfig: () => ({
    tools: { exec: { security: "allowlist", ask: "off" } },
  }),
  ensureNodeHostConfig: () => Promise.resolve({ nodeId: "test" }),
  saveNodeHostConfig: () => Promise.resolve(),
}));

// Mock exec-approvals behavior
vi.mock("../infra/exec-approvals.js", async () => {
  const actual = await vi.importActual<typeof import("../infra/exec-approvals.js")>(
    "../infra/exec-approvals.js",
  );
  return {
    ...actual,
    resolveExecApprovals: vi.fn(),
    evaluateExecAllowlist: vi.fn(),
    evaluateShellAllowlist: vi.fn(),
    analyzeArgvCommand: vi.fn(),
    resolveSafeBins: vi.fn().mockReturnValue(new Set()),
    requiresExecApproval: vi.fn().mockReturnValue(false),
    recordAllowlistUse: vi.fn(),
  };
});

// Mock exec-host
vi.mock("../infra/exec-host.js", () => ({
  requestExecHostViaSocket: vi.fn().mockResolvedValue(null),
}));

const mockSkillBins = {
  current: vi.fn().mockResolvedValue(new Set()),
};

import { _handleInvoke } from "./runner.js";

describe("runNodeHost security enforcement", () => {
  let mockClient: any;
  let originalPlatform: string;

  beforeEach(() => {
    vi.clearAllMocks();
    originalPlatform = process.platform;

    mockClient = {
      request: vi.fn().mockResolvedValue({}),
    };

    vi.mocked(execApprovals.resolveExecApprovals).mockReturnValue({
      path: "/tmp/exec-approvals.json",
      socketPath: "/tmp/exec-approvals.sock",
      token: "test-token",
      defaults: { security: "allowlist", ask: "off", askFallback: "deny", autoAllowSkills: false },
      agent: { security: "allowlist", ask: "off", askFallback: "deny", autoAllowSkills: false },
      allowlist: [],
      file: { agents: {} },
    } as any);

    vi.mocked(execApprovals.resolveSafeBins).mockReturnValue(new Set());
  });

  afterEach(() => {
    Object.defineProperty(process, "platform", { value: originalPlatform });
  });

  test("Linux: should block execution when rawCommand is allowed but argv is NOT allowed", async () => {
    Object.defineProperty(process, "platform", { value: "linux" });

    vi.mocked(execApprovals.analyzeArgvCommand).mockReturnValue({
      ok: true,
      segments: [{ raw: "argv-cmd", argv: ["argv-cmd"], resolution: null }],
    } as any);

    vi.mocked(execApprovals.evaluateShellAllowlist).mockReturnValue({
      analysisOk: true,
      allowlistSatisfied: true,
      allowlistMatches: [{ pattern: "raw-allowed" }],
      segments: [],
    } as any);

    vi.mocked(execApprovals.evaluateExecAllowlist).mockReturnValue({
      allowlistSatisfied: false,
      allowlistMatches: [],
    } as any);

    const frame = {
      id: "1",
      nodeId: "test-node",
      command: "system.run",
      paramsJSON: JSON.stringify({
        command: ["argv-cmd"],
        rawCommand: "raw-allowed",
      }),
    };

    await _handleInvoke(frame as any, mockClient, mockSkillBins as any);

    const spawnSpy = vi.mocked(spawn);
    expect(spawnSpy).not.toHaveBeenCalled();

    expect(mockClient.request).toHaveBeenCalledWith(
      "node.event",
      expect.objectContaining({
        event: "exec.denied",
      }),
    );
  });

  test("Darwin: should block execution when rawCommand is allowed but argv is NOT allowed (Fallback)", async () => {
    Object.defineProperty(process, "platform", { value: "darwin" });

    vi.mocked(execApprovals.analyzeArgvCommand).mockReturnValue({
      ok: true,
      segments: [{ raw: "argv-cmd", argv: ["argv-cmd"], resolution: null }],
    } as any);

    vi.mocked(execApprovals.evaluateShellAllowlist).mockReturnValue({
      analysisOk: true,
      allowlistSatisfied: true,
      allowlistMatches: [{ pattern: "raw-allowed" }],
      segments: [],
    } as any);

    vi.mocked(execApprovals.evaluateExecAllowlist).mockReturnValue({
      allowlistSatisfied: false,
      allowlistMatches: [],
    } as any);

    vi.mocked(execHost.requestExecHostViaSocket).mockResolvedValue(null);

    const frame = {
      id: "2",
      nodeId: "test-node",
      command: "system.run",
      paramsJSON: JSON.stringify({
        command: ["argv-cmd"],
        rawCommand: "raw-allowed",
      }),
    };

    await _handleInvoke(frame as any, mockClient, mockSkillBins as any);

    expect(vi.mocked(spawn)).not.toHaveBeenCalled();

    expect(mockClient.request).toHaveBeenCalledWith(
      "node.event",
      expect.objectContaining({
        event: "exec.denied",
      }),
    );
  });

  test("Linux: should execute when argv IS allowed", async () => {
    Object.defineProperty(process, "platform", { value: "linux" });

    vi.mocked(execApprovals.analyzeArgvCommand).mockReturnValue({
      ok: true,
      segments: [{ raw: "argv-allowed", argv: ["argv-allowed"], resolution: null }],
    } as any);

    vi.mocked(execApprovals.evaluateExecAllowlist).mockReturnValue({
      allowlistSatisfied: true,
      allowlistMatches: [{ pattern: "argv-allowed" }],
    } as any);

    const frame = {
      id: "3",
      nodeId: "test-node",
      command: "system.run",
      paramsJSON: JSON.stringify({
        command: ["argv-allowed"],
      }),
    };

    await _handleInvoke(frame as any, mockClient, mockSkillBins as any);

    expect(vi.mocked(spawn)).toHaveBeenCalled();

    expect(mockClient.request).toHaveBeenCalledWith(
      "node.event",
      expect.objectContaining({
        event: "exec.finished",
      }),
    );
  });
});
