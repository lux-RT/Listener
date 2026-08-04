import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";

type PortalPreviewProps = {
  href: string;
  index: string;
  english: string;
  title: string;
  description: string;
  reversed?: boolean;
};

export function PortalPreview({ href, index, english, title, description, reversed = false }: PortalPreviewProps) {
  return (
    <section className={`portal-preview ${reversed ? "is-reversed" : ""}`}>
      <Reveal className="portal-copy">
        <p className="section-index">{index} / {english}</p>
        <h2>{title}</h2>
        <p>{description}</p>
        <Link className="portal-link" href={href}>进入这一页 <span aria-hidden="true">↗</span></Link>
      </Reveal>
      <Reveal className="portal-visual" delay={0.12}>
        <div aria-hidden="true" className="portal-core"><i /><i /><i /></div>
        <span>{english}</span>
      </Reveal>
    </section>
  );
}
