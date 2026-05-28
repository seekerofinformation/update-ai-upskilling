import { z } from "zod";
import type { PromptTemplate } from "../types.js";

const promptTemplateSchema = z.object({
  role: z.enum(["system", "user"]),
  objective: z.string().min(10),
  constraints: z.array(z.string()).min(1),
  outputFormat: z.string().min(3)
});

export function validatePromptTemplate(template: PromptTemplate): PromptTemplate {
  return promptTemplateSchema.parse(template);
}

export function renderPrompt(template: PromptTemplate, userInput: string): string {
  const safeTemplate = validatePromptTemplate(template);
  return [
    `[ROLE] ${safeTemplate.role}`,
    `[OBJECTIVE] ${safeTemplate.objective}`,
    `[CONSTRAINTS] ${safeTemplate.constraints.join("; ")}`,
    `[FORMAT] ${safeTemplate.outputFormat}`,
    `[USER_INPUT] ${userInput}`
  ].join("\n");
}
