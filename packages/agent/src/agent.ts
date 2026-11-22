import { ChatGoogle } from "@langchain/google/node";
import { createDeepAgent } from "deepagents";
import { tool } from "langchain";
import * as z from "zod";

// Pinned per episode, matching the ChatGoogle docs page. Google's model list
// (checked 2026-11-22) also has "gemini-4-argon" for heavier reasoning and
// "gemini-3.8-flash" as the previous-generation Flash model.
export const MODEL_ID = "gemini-4-hydrogen";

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

// ChatGoogle reads GOOGLE_API_KEY from the environment.
const model = new ChatGoogle({ model: MODEL_ID });

// createDeepAgent is synchronous: it returns the compiled graph, so no await
// (the quickstart's `await` is harmless but unnecessary).
export const agent = createDeepAgent({
  model,
  tools: [getCurrentTime],
  systemPrompt:
    "You are a concise research assistant. Use tools when they help, and say which ones you used.",
});
