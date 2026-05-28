import { readIncidentMetric } from "./db";

export type ChatMode = "fact" | "data" | "mixed";

export type ChatResponse = {
  mode: ChatMode;
  answer: string;
  citations: string[];
  reasoning: string;
};

type IncidentRecord = {
  priority: string;
  resolutionTimeHours: number;
};

const incidentRecords: IncidentRecord[] = [
  { priority: "P1", resolutionTimeHours: 3 },
  { priority: "P2", resolutionTimeHours: 7 },
  { priority: "P1", resolutionTimeHours: 5 },
  { priority: "P1", resolutionTimeHours: 4 }
];

function runReasoningLoop(input: string): string {
  const lowered = input.toLowerCase();
  const tool = /\d+\s*[\+\-\*\/]\s*\d+/.test(lowered) ? "calculate" : "search_knowledge";
  return [
    "Plan: classify the request and pick an appropriate tool.",
    `Action: ${tool}`,
    "Observation: retrieved or computed result.",
    "Final: composed grounded response."
  ].join("\n");
}

function groundedLookup(question: string): { answer: string; citations: string[] } {
  const lowered = question.toLowerCase();
  if (lowered.includes("policy") || lowered.includes("escalation") || lowered.includes("p1")) {
    return {
      answer:
        "P1 incidents require incident manager engagement within 15 minutes, first status update within 20 minutes, and customer updates every 30 minutes.",
      citations: ["doc:escalation-policy"]
    };
  }

  if (lowered.includes("root cause")) {
    return {
      answer:
        "Typical root causes include token lifecycle issues, load balancer drift, migration locks, and webhook/signature failures.",
      citations: ["doc:postmortem-summaries"]
    };
  }

  return {
    answer: "No grounded context found. Please ask about policy, incidents, or root causes.",
    citations: []
  };
}

function answerWithRag(question: string): string {
  const lowered = question.toLowerCase();
  const corpus = [
    { id: "c1", text: "Prompt design defines role, objective, constraints, and output format." },
    { id: "c2", text: "Grounding keeps answers tied to trusted sources with citations." },
    { id: "c3", text: "Embeddings help retrieve semantically relevant chunks in RAG." }
  ];
  const best = lowered.includes("embedding") || lowered.includes("rag") ? corpus[2] : corpus[1];
  return `Based on retrieved context (${best.id}): ${best.text}`;
}

function detectMode(question: string): ChatMode {
  const lowered = question.toLowerCase();
  const hasDataSignals =
    lowered.includes("how many") ||
    lowered.includes("count") ||
    lowered.includes("average") ||
    lowered.includes("incidents");
  const hasFactSignals =
    lowered.includes("policy") ||
    lowered.includes("what is") ||
    lowered.includes("root cause") ||
    lowered.includes("explain");

  if (hasDataSignals && hasFactSignals) {
    return "mixed";
  }
  if (hasDataSignals) {
    return "data";
  }
  return "fact";
}

async function answerStructuredQuestion(question: string): Promise<{ answer: string; citation: string }> {
  const lowered = question.toLowerCase();
  if (lowered.includes("high-priority") || lowered.includes("p1")) {
    const dbMetric = await readIncidentMetric("p1_count");
    if (dbMetric) {
      return {
        answer: `There are ${dbMetric.value} high-priority (P1) incidents in PostgreSQL.`,
        citation: "postgres:incidents"
      };
    }
    const p1Count = incidentRecords.filter((record) => record.priority === "P1").length;
    return {
      answer: `There are ${p1Count} high-priority (P1) incidents in the sample dataset.`,
      citation: "csv:incidents"
    };
  }

  if (lowered.includes("average") && lowered.includes("resolution")) {
    const dbMetric = await readIncidentMetric("avg_resolution_hours");
    if (dbMetric) {
      return {
        answer: `Average resolution time is ${dbMetric.value.toFixed(1)} hours from PostgreSQL.`,
        citation: "postgres:incidents"
      };
    }
    const total = incidentRecords.reduce((sum, record) => sum + record.resolutionTimeHours, 0);
    const avg = total / incidentRecords.length;
    return {
      answer: `Average resolution time is ${avg.toFixed(1)} hours.`,
      citation: "csv:incidents"
    };
  }

  return {
    answer: "Structured data query is recognized, but this metric is not implemented yet.",
    citation: "none"
  };
}

export async function askAgent(question: string): Promise<ChatResponse> {
  const mode = detectMode(question);

  if (mode === "data") {
    const structured = await answerStructuredQuestion(question);
    return {
      mode,
      answer: structured.answer,
      citations: [structured.citation],
      reasoning: runReasoningLoop(`search knowledge and data: ${question}`)
    };
  }

  if (mode === "mixed") {
    const structured = await answerStructuredQuestion(question);
    const ragAnswer = answerWithRag(question);
    return {
      mode,
      answer: `${structured.answer}\n\n${ragAnswer}`,
      citations: [structured.citation, "kb:rag-corpus"],
      reasoning: runReasoningLoop(question)
    };
  }

  const grounded = groundedLookup(question);
  return {
    mode,
    answer: grounded.answer,
    citations: grounded.citations,
    reasoning: runReasoningLoop(question)
  };
}
