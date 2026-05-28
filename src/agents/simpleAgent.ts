import { groundedLookup } from "../labs/grounding.js";
import type { AgentToolCall, AgentToolName } from "../types.js";

function selectTool(userInput: string): AgentToolName {
  const lowered = userInput.toLowerCase();
  if (/\d+\s*[\+\-\*\/]\s*\d+/.test(lowered) || lowered.includes("calculate")) {
    return "calculate";
  }
  return "search_knowledge";
}

function parseExpression(input: string): string | undefined {
  const match = input.match(/\d+\s*[\+\-\*\/]\s*\d+/);
  return match?.[0];
}

function runTool(call: AgentToolCall): string {
  if (call.tool === "calculate") {
    const expression = parseExpression(call.input);
    if (!expression) {
      return "Could not find a valid math expression.";
    }
    return `Result: ${Function(`"use strict"; return (${expression});`)()}`;
  }

  const grounded = groundedLookup(call.input);
  if (grounded.citations.length === 0) {
    return grounded.answer;
  }
  return `${grounded.answer} [${grounded.citations.join(", ")}]`;
}

export function runReasoningLoop(userInput: string): string {
  const thought = `Plan: determine whether input needs calculation or knowledge retrieval.`;
  const tool = selectTool(userInput);
  const action: AgentToolCall = { tool, input: userInput };
  const observation = runTool(action);
  return `${thought}\nAction: ${action.tool}\nObservation: ${observation}\nFinal: ${observation}`;
}
