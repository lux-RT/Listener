import { describe, expect, it } from "vitest";
import { messageInputSchema } from "@/lib/validation";

describe("messageInputSchema", () => {
  it("accepts a message without a display name", () => {
    expect(messageInputSchema.safeParse({ name: "", content: "此刻听见雨" }).success).toBe(true);
  });

  it("rejects empty and overlong visitor fields", () => {
    expect(messageInputSchema.safeParse({ content: "" }).success).toBe(false);
    expect(messageInputSchema.safeParse({ name: "听众".repeat(21), content: "有效内容" }).success).toBe(false);
    expect(messageInputSchema.safeParse({ content: "声".repeat(501) }).success).toBe(false);
  });
});
