import type { SubAgent } from "deepagents";

import { mcpTools } from "./mcp";

// A researcher with only the docs tools. It does the heavy searching in its own context
// and hands back a short summary, so the main agent's context stays small.
export const researcher: SubAgent = {
  name: "researcher",
  description: "Researches a LangChain or Deep Agents question in the official docs. Give it one clear question.",
  systemPrompt: `You research one question in the LangChain docs, with your docs tools.
Return only a short summary: at most five sentences, then the links you used.
Never include raw search results.`,
  tools: mcpTools,
};

// A critic with no tools of its own: it can only read the draft and think.
export const critic: SubAgent = {
  name: "critic",
  description: "Reviews a draft answer for wrong facts, gaps and unclear wording. Give it the question and the draft.",
  systemPrompt: `You review a draft answer to a question.
List at most three problems: wrong facts, missing points, or unclear wording.
If the draft is good, say so in one sentence.`,
  tools: [],
};
