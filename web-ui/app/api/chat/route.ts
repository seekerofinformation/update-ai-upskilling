import { NextRequest, NextResponse } from "next/server";
import { askAgent } from "../../../lib/chatService";

export async function POST(req: NextRequest): Promise<NextResponse> {
  const body = (await req.json()) as { question?: string };
  const question = body.question?.trim();

  if (!question) {
    return NextResponse.json({ error: "Question is required" }, { status: 400 });
  }

  const result = await askAgent(question);
  return NextResponse.json(result);
}
