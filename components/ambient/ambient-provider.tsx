"use client";

import { createContext, useContext, useEffect, useMemo, useRef, type MutableRefObject, type ReactNode } from "react";

type PointerPosition = { x: number; y: number; pixelX: number; pixelY: number };
type AmbientContextValue = { pointer: MutableRefObject<PointerPosition> };

const AmbientContext = createContext<AmbientContextValue | null>(null);

export function AmbientProvider({ children }: { children: ReactNode }) {
  const pointer = useRef<PointerPosition>({ x: 0, y: 0, pixelX: 0, pixelY: 0 });

  useEffect(() => {
    const updatePointer = (event: PointerEvent) => {
      pointer.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -((event.clientY / window.innerHeight) * 2 - 1),
        pixelX: event.clientX,
        pixelY: event.clientY,
      };
    };

    window.addEventListener("pointermove", updatePointer, { passive: true });
    return () => window.removeEventListener("pointermove", updatePointer);
  }, []);

  const value = useMemo(() => ({ pointer }), []);
  return <AmbientContext.Provider value={value}>{children}</AmbientContext.Provider>;
}

export function useAmbientPointer() {
  const context = useContext(AmbientContext);
  if (!context) throw new Error("useAmbientPointer must be used inside AmbientProvider");
  return context.pointer;
}
