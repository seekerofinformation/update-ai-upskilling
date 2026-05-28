"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";

type UiMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  createdAt: string;
};

type ChatApiResponse = {
  mode: string;
  answer: string;
  citations: string[];
  reasoning: string;
};

const demoQuestions = [
  {
    id: "escalation",
    label: "Run Escalation Test",
    question: "P1 critical OAuth credential breach in production"
  },
  {
    id: "critical",
    label: "Run Critical Test",
    question: "How many high-priority incidents were handled and what is critical now?"
  },
  {
    id: "advisory",
    label: "Run Advisory Test",
    question: "Please summarize medium priority incident trend for triage"
  }
];

const STORAGE_KEY = "ai_onboarding_chat_history";
const defaultAssistantMessage: UiMessage = {
  id: "welcome",
  role: "assistant",
  text: "Ask about incidents, policies, or mixed analytics. I will route through agent modules.",
  createdAt: new Date().toISOString()
};

function createMessage(role: UiMessage["role"], text: string): UiMessage {
  return {
    id: `${role}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    role,
    text,
    createdAt: new Date().toISOString()
  };
}

export default function Page() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [webhookLoading, setWebhookLoading] = useState(false);
  const [webhookStatus, setWebhookStatus] = useState<string>("");
  const [messages, setMessages] = useState<UiMessage[]>([defaultAssistantMessage]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return;
    }
    try {
      const parsed = JSON.parse(saved) as UiMessage[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        setMessages(parsed);
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  const summaryStats = useMemo(() => {
    const userMessages = messages.filter((message) => message.role === "user").length;
    const assistantMessages = messages.filter((message) => message.role === "assistant").length;
    return {
      userMessages,
      assistantMessages,
      total: messages.length
    };
  }, [messages]);

  function clearHistory() {
    setMessages([defaultAssistantMessage]);
    localStorage.removeItem(STORAGE_KEY);
    setWebhookStatus("");
  }

  async function sendQuestion(rawQuestion: string) {
    const trimmed = rawQuestion.trim();
    if (!trimmed) {
      return;
    }

    setLoading(true);
    setMessages((prev) => [...prev, createMessage("user", trimmed)]);
    setQuestion("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ question: trimmed })
      });

      if (!response.ok) {
        throw new Error("Chat API error");
      }

      const payload = (await response.json()) as ChatApiResponse;
      const assistantText = [
        `Mode: ${payload.mode}`,
        `Answer: ${payload.answer}`,
        `Citations: ${payload.citations.join(", ") || "none"}`,
        `Reasoning loop: ${payload.reasoning}`
      ].join("\n\n");

      setMessages((prev) => [...prev, createMessage("assistant", assistantText)]);
    } catch {
      setMessages((prev) => [
        ...prev,
        createMessage("assistant", "Request failed. Please verify server logs and retry.")
      ]);
    } finally {
      setLoading(false);
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await sendQuestion(question);
  }

  async function sendLatestToWebhook() {
    const latestUser = [...messages].reverse().find((message) => message.role === "user");
    const latestAssistant = [...messages].reverse().find((message) => message.role === "assistant");
    if (!latestUser || !latestAssistant) {
      setWebhookStatus("No completed exchange to send yet.");
      return;
    }

    setWebhookLoading(true);
    setWebhookStatus("");

    try {
      const response = await fetch("/api/webhook-forward", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          question: latestUser.text,
          answer: latestAssistant.text,
          messageCount: messages.length
        })
      });
      const payload = (await response.json()) as { status?: string; error?: string };

      if (!response.ok) {
        throw new Error(payload.error ?? "Webhook forward failed");
      }
      setWebhookStatus(payload.status ?? "Sent to n8n webhook.");
    } catch (error) {
      const text = error instanceof Error ? error.message : "Webhook forward failed";
      setWebhookStatus(text);
    } finally {
      setWebhookLoading(false);
    }
  }

  return (
    <main className="container">
      <header className="hero">
        <div>
          <h1>Incident Intelligence Chatbot</h1>
          <p>Week 2 PoC UI with agent routing, persistent history, and n8n webhook export.</p>
        </div>
        <div className="heroActions">
          <Link className="ghostButton" href="/demo">
            Open Demo Screen
          </Link>
          <button className="dangerButton" type="button" onClick={clearHistory}>
            Clear History
          </button>
        </div>
      </header>

      <section className="statsGrid">
        <div className="card stat">
          <strong>{summaryStats.total}</strong>
          <span>Total Messages</span>
        </div>
        <div className="card stat">
          <strong>{summaryStats.userMessages}</strong>
          <span>User Questions</span>
        </div>
        <div className="card stat">
          <strong>{summaryStats.assistantMessages}</strong>
          <span>Assistant Responses</span>
        </div>
      </section>

      <section className="card">
        <div className="messages">
          {messages.map((message) => (
            <div key={message.id} className={`msg ${message.role === "user" ? "user" : "assistant"}`}>
              <div className="msgMeta">
                <strong>{message.role === "user" ? "You" : "Assistant"}</strong>
                <small suppressHydrationWarning>{new Date(message.createdAt).toLocaleTimeString()}</small>
              </div>
              {message.text}
            </div>
          ))}
        </div>
        <form onSubmit={onSubmit}>
          <textarea
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Example: How many high-priority incidents happened and what are common root causes?"
          />
          <button type="submit" disabled={loading}>
            {loading ? "Processing..." : "Send"}
          </button>
        </form>
        <div className="presetRow">
          {demoQuestions.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className="ghostButton"
              disabled={loading}
              onClick={() => {
                void sendQuestion(preset.question);
              }}
            >
              {preset.label}
            </button>
          ))}
        </div>
        <div className="actionsRow">
          <button type="button" onClick={sendLatestToWebhook} disabled={webhookLoading}>
            {webhookLoading ? "Sending to n8n..." : "Send to n8n webhook"}
          </button>
          {webhookStatus ? <span className="statusText">{webhookStatus}</span> : null}
        </div>
      </section>
    </main>
  );
}
