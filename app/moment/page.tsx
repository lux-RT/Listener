import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { MessageForm } from "@/components/moment/message-form";
import { MomentCloud } from "@/components/moment/moment-cloud";
import { listMessages, listMoments } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "时间胶囊",
  description: "保存那些尚未消失的时刻，也留下一句话给未来。",
};

export default async function MomentPage() {
  const [moments, messages] = await Promise.all([listMoments(), listMessages()]);

  return (
    <PageShell eyebrow="A CAPSULE FOR NOW" title="时间胶囊" intro="有些时刻很轻。如果不把它留下，它就会像回声一样慢慢消失。">
      <MomentCloud moments={moments.data} />
      <MessageForm demo={messages.demo || moments.demo} initialMessages={messages.data} />
    </PageShell>
  );
}
