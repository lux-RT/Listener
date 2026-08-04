import { describe, expect, it } from "vitest";
import { createAudioController } from "@/lib/audio";

describe("createAudioController", () => {
  it("keeps only the most recently selected track active", () => {
    const controller = createAudioController();

    controller.play("rain");
    expect(controller.getSnapshot()).toEqual({ activeId: "rain", status: "playing" });
    controller.play("ocean");
    expect(controller.getSnapshot()).toEqual({ activeId: "ocean", status: "playing" });
    controller.pause();
    expect(controller.getSnapshot()).toEqual({ activeId: null, status: "idle" });
  });
});
