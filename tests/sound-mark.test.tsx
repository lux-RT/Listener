import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SoundMark } from "@/components/ambient/sound-mark";

describe("SoundMark", () => {
  it("exposes the Listener mark as seven animated sound bars", () => {
    render(<SoundMark active />);

    const mark = screen.getByLabelText("Listener 动态声波");
    expect(mark).toBeInTheDocument();
    expect(mark.querySelectorAll("span")).toHaveLength(7);
  });
});
