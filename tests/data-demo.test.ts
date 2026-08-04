import { afterEach, describe, expect, it } from "vitest";
import { createMessage, listMessages, listMoments } from "@/lib/data";

const originalUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const originalKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

afterEach(() => {
  process.env.NEXT_PUBLIC_SUPABASE_URL = originalUrl;
  process.env.SUPABASE_SERVICE_ROLE_KEY = originalKey;
});

describe("demo data repository", () => {
  it("returns explicit demo results when Supabase is not configured", async () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;

    const messages = await listMessages();
    const moments = await listMoments();
    const created = await createMessage({ name: "旅人", content: "风从这里经过。" });

    expect(messages.demo).toBe(true);
    expect(messages.data.length).toBeGreaterThan(0);
    expect(moments.demo).toBe(true);
    expect(moments.data.length).toBeGreaterThan(0);
    expect(created).toMatchObject({ demo: true, data: { name: "旅人", content: "风从这里经过。" } });
    expect(created.data.id).toBeTruthy();
  });
});
