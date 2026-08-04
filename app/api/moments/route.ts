import { NextResponse } from "next/server";
import { createMoment, listMoments, PersistenceUnavailableError } from "@/lib/data";
import { momentInputSchema } from "@/lib/validation";

export async function GET() {
  try {
    return NextResponse.json(await listMoments());
  } catch {
    return NextResponse.json({ error: { code: "READ_FAILED", message: "暂时无法读取时刻。" } }, { status: 500 });
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: { code: "INVALID_JSON", message: "请求内容不是有效 JSON。" } }, { status: 400 });
  }

  const parsed = momentInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: { code: "INVALID_INPUT", message: "请检查时刻内容。", fields: parsed.error.flatten().fieldErrors } }, { status: 400 });
  }

  try {
    return NextResponse.json(await createMoment(parsed.data), { status: 201 });
  } catch (error) {
    if (error instanceof PersistenceUnavailableError) {
      return NextResponse.json({ error: { code: "PERSISTENCE_UNAVAILABLE", message: "时刻写入需要配置 Supabase。" } }, { status: 503 });
    }
    return NextResponse.json({ error: { code: "WRITE_FAILED", message: "时刻没有保存成功。" } }, { status: 500 });
  }
}
