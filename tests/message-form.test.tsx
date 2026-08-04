import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MessageForm } from "@/components/moment/message-form";

afterEach(() => vi.restoreAllMocks());

describe("MessageForm", () => {
  it("adds a successfully submitted message to the visible archive", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(JSON.stringify({
      data: { id: "new-message", name: "旅人", content: "风从这里经过。", createdAt: "2026-08-04T02:00:00.000Z" },
      demo: true,
    }), { status: 201, headers: { "Content-Type": "application/json" } }));

    render(<MessageForm demo initialMessages={[]} />);
    fireEvent.change(screen.getByLabelText("你的称呼（可选）"), { target: { value: "旅人" } });
    fireEvent.change(screen.getByLabelText("留下此刻"), { target: { value: "风从这里经过。" } });
    fireEvent.click(screen.getByRole("button", { name: "封存这一刻" }));

    expect(await screen.findByText("风从这里经过。")).toBeVisible();
    expect(screen.getByText("已放入预览中的时间胶囊，不会永久保存。", { exact: false })).toBeVisible();
  });
});
