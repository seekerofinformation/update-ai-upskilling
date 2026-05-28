import type { EmbeddedChunk } from "../types.js";

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function buildVocabulary(texts: string[]): string[] {
  return Array.from(new Set(texts.flatMap((t) => tokenize(t))));
}

function embedWithVocabulary(text: string, vocabulary: string[]): number[] {
  const tokenCounts = new Map<string, number>();
  for (const token of tokenize(text)) {
    tokenCounts.set(token, (tokenCounts.get(token) ?? 0) + 1);
  }
  return vocabulary.map((token) => tokenCounts.get(token) ?? 0);
}

export function embedTexts(chunks: { id: string; text: string }[]): EmbeddedChunk[] {
  const vocabulary = buildVocabulary(chunks.map((chunk) => chunk.text));
  return chunks.map((chunk) => {
    const vector = embedWithVocabulary(chunk.text, vocabulary);
    return { id: chunk.id, text: chunk.text, vector };
  });
}

export function cosineSimilarity(a: number[], b: number[]): number {
  const dot = a.reduce((sum, value, idx) => sum + value * (b[idx] ?? 0), 0);
  const magA = Math.sqrt(a.reduce((sum, value) => sum + value * value, 0));
  const magB = Math.sqrt(b.reduce((sum, value) => sum + value * value, 0));
  if (magA === 0 || magB === 0) {
    return 0;
  }
  return dot / (magA * magB);
}

export function nearestNeighbor(
  query: string,
  embeddedChunks: EmbeddedChunk[]
): EmbeddedChunk | undefined {
  if (embeddedChunks.length === 0) {
    return undefined;
  }
  const vocabulary = buildVocabulary(embeddedChunks.map((chunk) => chunk.text));
  const queryVector = embedWithVocabulary(query, vocabulary);
  return embeddedChunks
    .map((chunk) => ({
      chunk,
      score: cosineSimilarity(queryVector, chunk.vector)
    }))
    .sort((a, b) => b.score - a.score)[0]?.chunk;
}
