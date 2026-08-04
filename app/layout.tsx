import type { Metadata, Viewport } from "next";
import { GlassNav } from "@/components/layout/glass-nav";
import { SiteFooter } from "@/components/layout/site-footer";
import { AmbientProvider } from "@/components/ambient/ambient-provider";
import { ParticleField } from "@/components/ambient/particle-field";
import { RippleLayer } from "@/components/ambient/ripple-layer";
import { RouteTransition } from "@/components/layout/route-transition";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://listener.space"),
  title: { default: "Listener · 聆听此刻", template: "%s · Listener" },
  description: "一个关于声音、时刻与倾听的安静数字空间。",
  openGraph: {
    title: "Listener · 聆听此刻",
    description: "进入一处安静的数字空间。",
    type: "website",
    locale: "zh_CN",
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#050607",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>
        <a className="skip-link" href="#main-content">跳到主要内容</a>
        <div aria-hidden="true" className="ambient-fallback" />
        <AmbientProvider>
          <ParticleField />
          <RippleLayer />
          <GlassNav />
          <RouteTransition>{children}</RouteTransition>
          <SiteFooter />
        </AmbientProvider>
      </body>
    </html>
  );
}
