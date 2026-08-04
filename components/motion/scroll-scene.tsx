"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ScrollScene({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cleanup: () => void = () => {};

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([gsapModule, triggerModule]) => {
      const gsap = gsapModule.gsap;
      const ScrollTrigger = triggerModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-scroll-layer]").forEach((element, index) => {
          gsap.fromTo(element, { yPercent: 4 + index * 2 }, {
            yPercent: -(4 + index * 2),
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1.2 },
          });
        });
      }, root);
      cleanup = () => context.revert();
    });

    return () => cleanup();
  }, []);

  return <div className={className} ref={root}>{children}</div>;
}
