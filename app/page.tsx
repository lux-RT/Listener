import Link from "next/link";
import { SoundMark } from "@/components/ambient/sound-mark";
import { ScrollScene } from "@/components/motion/scroll-scene";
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
    </main>
  );
}
