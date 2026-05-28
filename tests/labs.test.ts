import { describe, expect, it } from "vitest";
import { runReasoningLoop } from "../src/agents/simpleAgent.js";
import { embedTexts, nearestNeighbor } from "../src/labs/embeddings.js";
import { validatePromptTemplate } from "../src/labs/promptDesign.js";
import { answerWithRag } from "../src/labs/ragChatbot.js";

describe("Prompt design lab", () => {
  it("validates prompt template schema", () => {
    const result = validatePromptTemplate({
      role: "system",
      objective: "Provide concise AI architecture explanation.",
      constraints: ["Do not hallucinate"],
      outputFormat: "Bullet list"
    });
    expect(result.role).toBe("system");
  });
});

describe("Embeddings and retrieval lab", () => {
  it("finds nearest chunk by semantic overlap", () => {
    const embedded = embedTexts([
      { id: "a", text: "agents and tools orchestration" },
      { id: "b", text: "vector search and embeddings for rag" }
    ]);
    const best = nearestNeighbor("how does vector retrieval work", embedded);
    expect(best?.id).toBe("b");
  });
});

describe("RAG and agent labs", () => {
  it("returns context-grounded RAG answer", () => {
    const response = answerWithRag("what are embeddings");
    expect(response.toLowerCase()).toContain("context");
  });

  it("chooses calculator tool when expression exists", () => {
    const response = runReasoningLoop("please calculate 6 * 7");
    expect(response).toContain("Action: calculate");
    expect(response).toContain("Result: 42");
  });
});
