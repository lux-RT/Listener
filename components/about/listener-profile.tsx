import { Reveal } from "@/components/motion/reveal";
import { ScrollScene } from "@/components/motion/scroll-scene";
import { listenerPrinciples } from "@/lib/content";

export function ListenerProfile() {
  return (
    <div className="profile-layout">
      <Reveal className="profile-statement">
        <p>我不是急于表达的人。</p>
        <p>我更愿意先听见房间里的回声，<br />再决定该说什么。</p>
      </Reveal>

      <section aria-labelledby="principles-title" className="principles-section">
        <Reveal>
          <p className="section-index">01 / LISTENING PRINCIPLES</p>
          <h2 id="principles-title">倾听，是一种<br />靠近世界的方式。</h2>
        </Reveal>
        <div className="principle-grid">
          {listenerPrinciples.map((principle, index) => (
            <Reveal delay={index * 0.08} key={principle.index}>
              <article className="glass-card principle-card">
                <span>{principle.index}</span>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <ScrollScene className="senses-section">
        <p className="section-index">02 / WHAT I NOTICE</p>
        <div className="senses-cloud" data-scroll-layer>
          <span>呼吸</span><span>微光</span><span>回声</span><span>停顿</span><span>风</span>
        </div>
        <p className="senses-note">这些词没有结论。它们只是我经过此刻时，留下的坐标。</p>
      </ScrollScene>
    </div>
  );
}
