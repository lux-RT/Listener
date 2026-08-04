import { z } from "zod";

export const messageInputSchema = z.object({
  name: z.string().trim().max(40, "称呼不能超过 40 个字符").optional().transform((value) => value || null),
  content: z.string().trim().min(1, "请留下一点声音").max(500, "内容不能超过 500 个字符"),
});

export const momentInputSchema = z.object({
  title: z.string().trim().min(1, "标题不能为空").max(80, "标题不能超过 80 个字符"),
  content: z.string().trim().min(1, "内容不能为空").max(1000, "内容不能超过 1000 个字符"),
  capturedAt: z.iso.datetime(),
});

export type MessageInput = z.infer<typeof messageInputSchema>;
export type MomentInput = z.infer<typeof momentInputSchema>;
