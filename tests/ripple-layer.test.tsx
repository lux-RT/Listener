import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AmbientProvider } from "@/components/ambient/ambient-provider";
import { RippleLayer } from "@/components/ambient/ripple-layer";

describe("RippleLayer", () => {
  it("places a visual ripple where the visitor presses", async () => {
    render(
      <AmbientProvider>
        <RippleLayer />
      </AmbientProvider>,
    );

    fireEvent.pointerDown(window, { clientX: 120, clientY: 90 });

    expect(await screen.findByTestId("pointer-ripple")).toHaveStyle({
      left: "120px",
      top: "90px",
    });
  });
});
