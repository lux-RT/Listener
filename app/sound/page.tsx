import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { SoundGallery } from "@/components/sound/sound-gallery";
import { soundTracks } from "@/lib/content";

export const metadata: Metadata = {
  title: "环境声音",
  description: "雨、森林、岸边与夜色。四段可以停留的环境声音。",
};

export default function SoundPage() {
  return (
    <PageShell eyebrow="ENVIRONMENTAL ARCHIVE" title="声音标本" intro="戴上耳机。让一段来自别处的声音，暂时改变此刻的空间。">
      <SoundGallery tracks={soundTracks} />
    </PageShell>
  );
}
