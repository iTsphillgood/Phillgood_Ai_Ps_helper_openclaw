import { describe, expect, it } from "vitest";
import { resolveGatewayBindHost, resolveGatewayListenHosts } from "./net.js";

describe("resolveGatewayBindHost", () => {
  it("defaults to loopback (127.0.0.1) when available", async () => {
    const canBind = async (h: string) => h === "127.0.0.1";
    const host = await resolveGatewayBindHost("loopback", undefined, { canBindToHost: canBind });
    expect(host).toBe("127.0.0.1");
  });

  it("falls back to ::1 when 127.0.0.1 is unavailable", async () => {
    const canBind = async (h: string) => h === "::1";
    const host = await resolveGatewayBindHost("loopback", undefined, { canBindToHost: canBind });
    expect(host).toBe("::1");
  });

  it("throws when loopback addresses are unavailable in loopback mode", async () => {
    const canBind = async (_h: string) => false;
    await expect(resolveGatewayBindHost("loopback", undefined, { canBindToHost: canBind })).rejects.toThrow(/Unable to bind to loopback interface/);
  });

  it("falls back to ::1 when 127.0.0.1 is unavailable in auto mode", async () => {
    const canBind = async (h: string) => h === "::1";
    const host = await resolveGatewayBindHost("auto", undefined, { canBindToHost: canBind });
    expect(host).toBe("::1");
  });

  it("falls back to 0.0.0.0 when loopback addresses are unavailable in auto mode", async () => {
    const canBind = async (_h: string) => false;
    const host = await resolveGatewayBindHost("auto", undefined, { canBindToHost: canBind });
    expect(host).toBe("0.0.0.0");
  });
});

describe("resolveGatewayListenHosts", () => {
  it("returns the input host when not loopback", async () => {
    const hosts = await resolveGatewayListenHosts("0.0.0.0", {
      canBindToHost: async () => {
        throw new Error("should not be called");
      },
    });
    expect(hosts).toEqual(["0.0.0.0"]);
  });

  it("adds ::1 when IPv6 loopback is available for 127.0.0.1", async () => {
    const hosts = await resolveGatewayListenHosts("127.0.0.1", {
      canBindToHost: async () => true,
    });
    expect(hosts).toEqual(["127.0.0.1", "::1"]);
  });

  it("adds 127.0.0.1 when IPv4 loopback is available for ::1", async () => {
    const hosts = await resolveGatewayListenHosts("::1", {
      canBindToHost: async () => true,
    });
    expect(hosts).toEqual(["::1", "127.0.0.1"]);
  });

  it("keeps only IPv4 loopback when IPv6 is unavailable", async () => {
    const hosts = await resolveGatewayListenHosts("127.0.0.1", {
      canBindToHost: async () => false,
    });
    expect(hosts).toEqual(["127.0.0.1"]);
  });
});
