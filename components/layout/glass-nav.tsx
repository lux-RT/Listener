"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SoundMark } from "@/components/ambient/sound-mark";
import { navigation } from "@/lib/content";

export function GlassNav() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <nav aria-label="主导航" className="glass-nav">
        <Link aria-label="Listener 首页" className="brand" href="/">
          <SoundMark active compact />
          <span>Listener</span>
        </Link>
        <div className="nav-links">
          {navigation.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                aria-current={active ? "page" : undefined}
                className={active ? "is-active" : ""}
                href={item.href}
                key={item.href}
              >
                <span>{item.label}</span>
                <small>{item.english}</small>
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
