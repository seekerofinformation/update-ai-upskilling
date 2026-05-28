import type { GroundedAnswer } from "../types.js";

const knowledgeBase: Record<string, string> = {
  architecture:
    "Modern AI platforms include model orchestration, prompt management, tool execution, memory, observability, and governance.",
  reasoning_loop:
    "A reasoning loop usually follows plan -> act -> observe -> refine.",
  embeddings:
    "Embeddings map text into vectors so semantically similar chunks are close in vector space."
};

export function groundedLookup(question: string): GroundedAnswer {
  const lowered = question.toLowerCase();
  const matches = Object.entries(knowledgeBase).filter(
    ([key, value]) => lowered.includes(key) || value.toLowerCase().includes(lowered)
  );

  if (matches.length === 0) {
    return {
      answer: "No grounded context found. Expand the KB or rephrase the question.",
      citations: []
    };
  }

  return {
    answer: matches.map(([, value]) => value).join(" "),
    citations: matches.map(([key]) => `kb:${key}`)
  };
}
