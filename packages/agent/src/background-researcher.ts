import { createDeepAgent } from "deepagents";
import { modelRetryMiddleware } from "langchain";

import { mcpTools } from "./mcp";

// A second graph on the same Agent Server (see langgraph.json). The main agent starts it as an
// async subagent: it runs on its own thread, while the chat goes on.
export const backgroundResearcher = createDeepAgent({
  model: process.env.AGENT_MODEL!,
  tools: mcpTools,
  middleware: [modelRetryMiddleware({ maxRetries: 2 })],
  systemPrompt: `You research one question in the LangChain docs, with your docs tools.
Search more than once if it helps. Then return a short report: five bullet points and the links you used.`,
});
