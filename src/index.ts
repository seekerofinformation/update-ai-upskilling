import { runReasoningLoop } from "./agents/simpleAgent.js";
import { nearestNeighbor, embedTexts } from "./labs/embeddings.js";
import { groundedLookup } from "./labs/grounding.js";
import { validatePromptTemplate, renderPrompt } from "./labs/promptDesign.js";
import { answerWithRag } from "./labs/ragChatbot.js";

function runDemo(): void {
  const prompt = validatePromptTemplate({
    role: "system",
    objective: "Help an engineer complete AI onboarding tasks.",
    constraints: ["Be concise", "Cite grounded context"],
    outputFormat: "Markdown checklist"
  });

  console.log("=== Prompt Design ===");
  console.log(renderPrompt(prompt, "Prepare my week-1 onboarding plan."));

  console.log("\n=== Grounding ===");
  console.log(groundedLookup("Explain architecture").answer);

  console.log("\n=== Embeddings ===");
  const chunks = embedTexts([
    { id: "1", text: "agents can call tools" },
    { id: "2", text: "embeddings improve retrieval quality" }
  ]);
  console.log(nearestNeighbor("retrieval with vectors", chunks)?.text ?? "No match");

  console.log("\n=== RAG Chatbot ===");
  console.log(answerWithRag("How do embeddings help in rag?"));

  console.log("\n=== Simple Agent ===");
  console.log(runReasoningLoop("calculate 12 * 4"));
}

runDemo();
