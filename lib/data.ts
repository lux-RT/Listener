import { getServerSupabase } from "@/lib/supabase/server";
import type { MessageInput, MomentInput } from "@/lib/validation";

export type VisitorMessage = {
  id: string;
  name: string | null;
  content: string;
  createdAt: string;
};

export type Moment = {
  id: string;
  title: string;
  content: string;
  capturedAt: string;
};

export type DataResult<T> = { data: T; demo: boolean };

const demoMessages: VisitorMessage[] = [
  { id: "demo-message-1", name: "一位路过的人", content: "今晚的风，很像一段没有写完的句子。", createdAt: "2026-07-28T14:20:00.000Z" },
  { id: "demo-message-2", name: null, content: "谢谢你为沉默留下一个位置。", createdAt: "2026-06-19T08:12:00.000Z" },
  { id: "demo-message-3", name: "N.", content: "耳机摘下以后，雨还在继续。", createdAt: "2026-05-03T19:41:00.000Z" },
];

const demoMoments: Moment[] = [
  { id: "demo-moment-1", title: "凌晨的第一班车", content: "车厢里只有空调的低鸣。城市还没有完全醒来。", capturedAt: "2026-07-17T21:10:00.000Z" },
  { id: "demo-moment-2", title: "雨停之后", content: "窗台留着水痕，远处有人关上了一扇门。", capturedAt: "2026-06-24T12:32:00.000Z" },
  { id: "demo-moment-3", title: "海岸线", content: "浪退下去的时候，细小的石头在彼此交谈。", capturedAt: "2026-04-08T09:05:00.000Z" },
];

export class PersistenceUnavailableError extends Error {}

export async function listMessages(): Promise<DataResult<VisitorMessage[]>> {
  const supabase = getServerSupabase();
  if (!supabase) return { data: demoMessages, demo: true };

  const { data, error } = await supabase
    .from("visitor_messages")
    .select("id,name,content,created_at")
    .eq("approved", true)
    .order("created_at", { ascending: false })
    .limit(24);
  if (error) throw error;

  return {
    data: data.map((row) => ({ id: row.id, name: row.name, content: row.content, createdAt: row.created_at })),
    demo: false,
  };
}

export async function createMessage(input: MessageInput): Promise<DataResult<VisitorMessage>> {
  const supabase = getServerSupabase();
  if (!supabase) {
    return {
      data: { id: crypto.randomUUID(), name: input.name || null, content: input.content.trim(), createdAt: new Date().toISOString() },
      demo: true,
    };
  }

  const { data, error } = await supabase
    .from("visitor_messages")
    .insert({ name: input.name || null, content: input.content })
    .select("id,name,content,created_at")
    .single();
  if (error) throw error;

  return { data: { id: data.id, name: data.name, content: data.content, createdAt: data.created_at }, demo: false };
}

export async function listMoments(): Promise<DataResult<Moment[]>> {
  const supabase = getServerSupabase();
  if (!supabase) return { data: demoMoments, demo: true };

  const { data, error } = await supabase
    .from("moments")
    .select("id,title,content,captured_at")
    .eq("is_public", true)
    .order("captured_at", { ascending: false })
    .limit(18);
  if (error) throw error;

  return {
    data: data.map((row) => ({ id: row.id, title: row.title, content: row.content, capturedAt: row.captured_at })),
    demo: false,
  };
}

export async function createMoment(input: MomentInput): Promise<DataResult<Moment>> {
  const supabase = getServerSupabase();
  if (!supabase) throw new PersistenceUnavailableError("Moment persistence requires Supabase configuration");

  const { data, error } = await supabase
    .from("moments")
    .insert({ title: input.title, content: input.content, captured_at: input.capturedAt })
    .select("id,title,content,captured_at")
    .single();
  if (error) throw error;
  return { data: { id: data.id, title: data.title, content: data.content, capturedAt: data.captured_at }, demo: false };
}
