import { Reveal } from "@/components/motion/reveal";
import type { Moment } from "@/lib/data";

export function MomentCloud({ moments }: { moments: Moment[] }) {
  return (
    <section aria-labelledby="capsules-heading" className="moment-section">
      <Reveal>
        <p className="section-index">01 / TIME CAPSULES</p>
        <h2 id="capsules-heading">被时间轻轻<br />放下的片段。</h2>
      </Reveal>
      <div className="moment-cloud">
        {moments.map((moment, index) => (
          <Reveal delay={index * 0.06} key={moment.id}>
            <article className="glass-card moment-card">
              <time dateTime={moment.capturedAt}>{new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(moment.capturedAt))}</time>
              <h3>{moment.title}</h3>
              <p>{moment.content}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
