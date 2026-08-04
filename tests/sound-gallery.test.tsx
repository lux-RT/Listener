import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { SoundGallery } from "@/components/sound/sound-gallery";

const tracks = [
  { id: "rain", title: "雨落玻璃", english: "RAIN", place: "窗边", duration: "00:10", source: "/rain.ogg", creditUrl: "#" },
  { id: "forest", title: "林间呼吸", english: "FOREST", place: "林地", duration: "02:03", source: "/forest.ogg", creditUrl: "#" },
];

describe("SoundGallery", () => {
  beforeEach(() => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => undefined);
  });

  it("moves the active state to the latest sound chosen", async () => {
    render(<SoundGallery tracks={tracks} />);

    fireEvent.click(screen.getByRole("button", { name: "播放 雨落玻璃" }));
    expect(await screen.findByRole("button", { name: "暂停 雨落玻璃" })).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(screen.getByRole("button", { name: "播放 林间呼吸" }));
    expect(await screen.findByRole("button", { name: "暂停 林间呼吸" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "播放 雨落玻璃" })).toHaveAttribute("aria-pressed", "false");
  });
});
