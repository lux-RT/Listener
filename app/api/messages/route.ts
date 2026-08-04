import { NextResponse } from "next/server";
import { createMessage, listMessages } from "@/lib/data";
import { messageInputSchema } from "@/lib/validation";

export async function GET() {
  try {
    return NextResponse.json(await listMessages());
  } catch {
    return NextResponse.json({ error: { code: "READ_FAILED", message: "暂时无法读取留言。" } }, { status: 500 });
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: { code: "INVALID_JSON", message: "请求内容不是有效 JSON。" } }, { status: 400 });
  }

  const parsed = messageInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: { code: "INVALID_INPUT", message: "请检查留言内容。", fields: parsed.error.flatten().fieldErrors } }, { status: 400 });
  }

  try {
    return NextResponse.json(await createMessage(parsed.data), { status: 201 });
  } catch {
    return NextResponse.json({ error: { code: "WRITE_FAILED", message: "留言没有保存成功，请稍后再试。" } }, { status: 500 });
  }
}
