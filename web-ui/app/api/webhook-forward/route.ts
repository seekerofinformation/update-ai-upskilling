import { NextRequest, NextResponse } from "next/server";

type ForwardPayload = {
  question?: string;
  answer?: string;
  messageCount?: number;
};

export async function POST(req: NextRequest): Promise<NextResponse> {
  const webhookUrl = process.env.N8N_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      { error: "N8N_WEBHOOK_URL is missing. Add it to web-ui/.env.local." },
      { status: 400 }
    );
  }

  const body = (await req.json()) as ForwardPayload;
  if (!body.question || !body.answer) {
    return NextResponse.json({ error: "Question and answer are required." }, { status: 400 });
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      question: body.question,
      answer: body.answer,
      messageCount: body.messageCount ?? 0,
      sentAt: new Date().toISOString(),
      source: "web-ui"
    })
  });

  if (!response.ok) {
    return NextResponse.json(
      { error: `n8n webhook returned status ${response.status}` },
      { status: 502 }
    );
  }

  return NextResponse.json({ status: "Latest chat exchange sent to n8n successfully." });
}
