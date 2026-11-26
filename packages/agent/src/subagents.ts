import type { AsyncSubAgent, SubAgent } from "deepagents";

import { subagentGuards } from "./guards";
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
  middleware: subagentGuards,
};

// A critic with no tools of its own: it can only read the draft and think.
export const critic: SubAgent = {
  name: "critic",
  description: "Reviews a draft answer for wrong facts, gaps and unclear wording. Give it the question and the draft.",
  systemPrompt: `You review a draft answer to a question.
List at most three problems: wrong facts, missing points, or unclear wording.
If the draft is good, say so in one sentence.`,
  tools: [],
  middleware: subagentGuards,
};

// An async subagent: the researcher graph from langgraph.json, on its own thread. start_async_task
// returns at once; when the research is done, the Agent Server wakes the main agent with the result.
export const backgroundResearch: AsyncSubAgent = {
  name: "background-researcher",
  description: "Researches a LangChain question in the background, in depth, while the chat goes on. Use it when the user asks for background research.",
  graphId: "researcher",
};
