import Link from "next/link";
import { SoundMark } from "@/components/ambient/sound-mark";
import { ScrollScene } from "@/components/motion/scroll-scene";
import { PortalPreview } from "@/components/home/portal-preview";
import { homeCopy } from "@/lib/content";

export default function HomePage() {
  return (
    <main id="main-content">
      <ScrollScene className="hero">
        <div aria-hidden="true" className="hero-orbit hero-orbit-one" />
        <div aria-hidden="true" className="hero-orbit hero-orbit-two" />
        <div className="hero-content" data-scroll-layer>
          <p className="eyebrow">{homeCopy.eyebrow}</p>
          <div className="hero-mark-wrap">
            <SoundMark active />
          </div>
          <h1>{homeCopy.title}</h1>
          <p className="hero-description">{homeCopy.description}</p>
          <Link className="quiet-link" href="/sound">
            <span>开始聆听</span>
            <span aria-hidden="true">↘</span>
          </Link>
        </div>
        <p className="scroll-cue"><span />向下，靠近声音</p>
      </ScrollScene>
      <div className="home-portals">
        <PortalPreview href="/about" index="01" english="THE LISTENER" title="关于一个，愿意停下来的人。" description="感受、停顿、收集。不是为了给世界下定义，只是为了更靠近它。" />
        <PortalPreview reversed href="/sound" index="02" english="SOUND ARCHIVE" title="把远处的声音，带回此刻。" description="雨、森林、岸边与夜色。四段声音标本，等待你主动按下播放。" />
        <PortalPreview href="/moment" index="03" english="TIME CAPSULE" title="留一句话，给未来的自己。" description="看见被保存的片段，也可以匿名留下此刻。未配置数据库时，空间会诚实地保持在预览模式。" />
      </div>
    </main>
  );
}
