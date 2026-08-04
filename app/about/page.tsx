import type { Metadata } from "next";
import { ListenerProfile } from "@/components/about/listener-profile";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "关于倾听者",
  description: "关于一个倾听者，以及他如何靠近世界。",
};

export default function AboutPage() {
  return (
    <PageShell eyebrow="ABOUT THE LISTENER" title="一个倾听者" intro="不急于解释世界。先靠近它，感受它，然后把那些容易消失的部分留下。">
      <ListenerProfile />
    </PageShell>
  );
}
