import { runReasoningLoop } from "../agents/simpleAgent.js";
import { groundedLookup } from "../labs/grounding.js";
import { answerWithRag } from "../labs/ragChatbot.js";

type IncidentRecord = {
  ticketId: string;
  createdDate: string;
  category: string;
  priority: string;
  assignedTeam: string;
  resolutionTimeHours: number;
  status: string;
  rootCause: string;
};

export type ChatMode = "fact" | "data" | "mixed";

export type ChatResponse = {
  mode: ChatMode;
  answer: string;
  citations: string[];
  reasoning: string;
};

const incidentRecords: IncidentRecord[] = [
  {
    ticketId: "INC-1001",
    createdDate: "2026-05-01",
    category: "Authentication",
    priority: "P1",
    assignedTeam: "IdentityOps",
    resolutionTimeHours: 3,
    status: "Resolved",
    rootCause: "Expired OAuth token not rotated"
  },
  {
    ticketId: "INC-1002",
    createdDate: "2026-05-02",
    category: "Payments",
    priority: "P2",
    assignedTeam: "PaymentsOps",
    resolutionTimeHours: 7,
    status: "Resolved",
    rootCause: "Retry policy misconfiguration"
  },
  {
    ticketId: "INC-1003",
    createdDate: "2026-05-03",
    category: "Network",
    priority: "P1",
    assignedTeam: "PlatformOps",
    resolutionTimeHours: 5,
    status: "Resolved",
    rootCause: "Load balancer health check drift"
  },
  {
    ticketId: "INC-1006",
    createdDate: "2026-05-06",
    category: "CASB",
    priority: "P1",
    assignedTeam: "SecurityOps",
    resolutionTimeHours: 4,
    status: "Resolved",
    rootCause: "Threat enrichment endpoint timeout"
  }
];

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

function answerStructuredQuestion(question: string): string {
  const lowered = question.toLowerCase();
  if (lowered.includes("high-priority") || lowered.includes("p1")) {
    const p1Count = incidentRecords.filter((record) => record.priority === "P1").length;
    return `There are ${p1Count} high-priority (P1) incidents in the sample dataset.`;
  }

  if (lowered.includes("average") && lowered.includes("resolution")) {
    const total = incidentRecords.reduce((sum, record) => sum + record.resolutionTimeHours, 0);
    const avg = total / incidentRecords.length;
    return `Average resolution time is ${avg.toFixed(1)} hours.`;
  }

  return "Structured data query is recognized, but this metric is not implemented yet.";
}

export function askAgent(question: string): ChatResponse {
  const mode = detectMode(question);

  if (mode === "data") {
    return {
      mode,
      answer: answerStructuredQuestion(question),
      citations: ["csv:incidents"],
      reasoning: runReasoningLoop(`search knowledge and data: ${question}`)
    };
  }

  if (mode === "mixed") {
    const dataAnswer = answerStructuredQuestion(question);
    const ragAnswer = answerWithRag(question);
    return {
      mode,
      answer: `${dataAnswer}\n\n${ragAnswer}`,
      citations: ["csv:incidents", "kb:rag-corpus"],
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
