export type PromptTemplate = {
  role: "system" | "user";
  objective: string;
  constraints: string[];
  outputFormat: string;
};

export type GroundedAnswer = {
  answer: string;
  citations: string[];
};

export type EmbeddedChunk = {
  id: string;
  text: string;
  vector: number[];
};

export type AgentToolName = "calculate" | "search_knowledge";

export type AgentToolCall = {
  tool: AgentToolName;
  input: string;
};
