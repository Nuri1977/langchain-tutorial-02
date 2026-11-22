import { createDeepAgent } from "deepagents";
import { tool } from "langchain";
import * as z from "zod";

// The model comes from .env as "provider:model-name", so this file works with any
// LangChain chat model. Install the provider's package and put its API key in .env too.
const model = process.env.AGENT_MODEL;
if (!model) {
  throw new Error('AGENT_MODEL is not set. Add it to .env, for example AGENT_MODEL="provider:model-name".');
}

const getCurrentTime = tool(
  ({ timeZone }) => {
    try {
      return new Date().toLocaleString("en-GB", {
        timeZone,
        dateStyle: "full",
        timeStyle: "long",
      });
    } catch {
      return `Unknown time zone "${timeZone}". Use an IANA name such as Europe/Oslo.`;
    }
  },
  {
    name: "get_current_time",
    description: "Get the current date and time in a given IANA time zone.",
    schema: z.object({
      timeZone: z.string().describe("IANA time zone, for example Europe/Oslo"),
    }),
  },
);

// createDeepAgent is synchronous: it returns the compiled graph, so no await.
export const agent = createDeepAgent({
  model,
  tools: [getCurrentTime],
  systemPrompt:
    "You are a concise research assistant. Use tools when they help, and say which ones you used.",
});
