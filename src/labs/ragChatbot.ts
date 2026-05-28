import { embedTexts, nearestNeighbor } from "./embeddings.js";

const corpus = [
  {
    id: "c1",
    text: "Prompt design defines role, objective, constraints, and required output format."
  },
  {
    id: "c2",
    text: "Grounding limits responses to trusted sources and includes citations."
  },
  {
    id: "c3",
    text: "Embeddings are vectors used to retrieve semantically similar chunks in RAG."
  }
];

export function answerWithRag(question: string): string {
  const embedded = embedTexts(corpus);
  const best = nearestNeighbor(question, embedded);
  if (!best) {
    return "No relevant context found.";
  }

  return `Based on retrieved context (${best.id}): ${best.text}`;
}
