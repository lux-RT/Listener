export type AudioSnapshot = {
  activeId: string | null;
  status: "idle" | "playing";
};

export function createAudioController() {
  let snapshot: AudioSnapshot = { activeId: null, status: "idle" };
  const listeners = new Set<() => void>();

  const emit = () => listeners.forEach((listener) => listener());

  return {
    play(id: string) {
      snapshot = { activeId: id, status: "playing" };
      emit();
    },
    pause() {
      snapshot = { activeId: null, status: "idle" };
      emit();
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSnapshot() {
      return snapshot;
    },
  };
}
