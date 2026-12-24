import { describe, expect, it } from "vitest";

import { waitlistSchema } from "@/lib/waitlist.schema";

describe("waitlist signup rules", () => {
  it("accepts an email with no wallet address", () => {
    expect(waitlistSchema.safeParse({ email: "ada@example.com" }).success).toBe(true);
    expect(waitlistSchema.safeParse({ email: "ada@example.com", walletAddress: "" }).success).toBe(true);
  });
  it("requires a valid email", () => {
    expect(waitlistSchema.safeParse({ email: "not-an-email" }).success).toBe(false);
    expect(waitlistSchema.safeParse({ walletAddress: "0x04Fb93C7830251169E60Efc0C2057D9925eB2f7F" }).success).toBe(false);
  });
  it("accepts EVM and Tron addresses and rejects anything else", () => {
    const ok = (walletAddress: string) => waitlistSchema.safeParse({ email: "ada@example.com", walletAddress }).success;
    expect(ok("0x04Fb93C7830251169E60Efc0C2057D9925eB2f7F")).toBe(true);
    expect(ok("TRAnt9Zzcv4TeQ7mVSKxQ4hGnMnEKPtY7Q")).toBe(true);
    expect(ok("0x1234")).toBe(false);
    expect(ok("my seed phrase words")).toBe(false);
  });
});
