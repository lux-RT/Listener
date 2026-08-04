"use client";

import { useEffect, useRef, useState } from "react";

type Ripple = { id: number; x: number; y: number };

export function RippleLayer() {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const idRef = useRef(0);
  const timers = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());

  useEffect(() => {
    const activeTimers = timers.current;
    const addRipple = (event: PointerEvent) => {
      const id = ++idRef.current;
      setRipples((current) => [...current.slice(-3), { id, x: event.clientX, y: event.clientY }]);
      const timer = setTimeout(() => {
        setRipples((current) => current.filter((ripple) => ripple.id !== id));
        activeTimers.delete(timer);
      }, 900);
      activeTimers.add(timer);
    };

    window.addEventListener("pointerdown", addRipple, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", addRipple);
      activeTimers.forEach(clearTimeout);
      activeTimers.clear();
    };
  }, []);

  return (
    <div aria-hidden="true" className="ripple-layer">
      {ripples.map((ripple) => (
        <span
          className="pointer-ripple"
          data-testid="pointer-ripple"
          key={ripple.id}
          style={{ left: ripple.x, top: ripple.y }}
        />
      ))}
    </div>
  );
}
