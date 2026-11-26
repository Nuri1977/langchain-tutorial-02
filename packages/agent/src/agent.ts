import { createDeepAgent } from "deepagents";
import { modelRetryMiddleware, todoListMiddleware, tool } from "langchain";
import * as z from "zod";

import { summarization } from "./context";
import { docsSearchLimit, docsToolRetry, modelCallLimit, modelFallback } from "./guards";
import { interpreter } from "./interpreter";
import { mcpTools } from "./mcp";
import { backend } from "./memory";
import { modelPicker } from "./model-picker";
import { permissions } from "./permissions";
import { personaPrompt } from "./persona";
import { SYSTEM_PROMPT } from "./prompts";
import { sendEmail } from "./send-email";
import { backgroundResearch, critic, researcher } from "./subagents";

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
  tools: [getCurrentTime, sendEmail, ...mcpTools],
  // Pause before these tools run, until a human approves, edits or rejects the call.
  interruptOn: { send_email: true },
  // Path rules for the file tools: where the agent may write, and what stays read-only.
  permissions,
  middleware: [
    // Cost guards and fault tolerance. The order matters: the first middleware wraps all the others,
    // so the fallback only kicks in after the retries below it have failed.
    modelCallLimit,
    docsSearchLimit,
    docsToolRetry,
    modelFallback,
    // Busy models fail now and then ("high demand"): retry twice, with backoff, before giving up.
    // "error" re-raises the last failure, so the fallback above can switch models.
    modelRetryMiddleware({ maxRetries: 2, onFailure: "error" }),
    modelPicker,
    personaPrompt,
    // Planning is opt-in since deepagents 1.12.0: this adds write_todos and a todos state key.
    todoListMiddleware(),
    // Replaces the built-in summarization: same name, earlier trigger.
    summarization,
    // Code instead of one tool call per model turn: loops, parallel calls, fan-out to subagents.
    interpreter,
  ],
  systemPrompt: SYSTEM_PROMPT,
  backend,
  // Long-term memory: read into the system prompt when a thread starts, updated with edit_file.
  memory: ["/memories/AGENTS.md"],
  // Skills: only their names and descriptions go into the prompt; the agent reads a SKILL.md when a task needs it.
  skills: ["/skills/"],
  // Specialists the agent can hand work to with the task tool. Each one runs in a fresh context.
  subagents: [researcher, critic, backgroundResearch],
});
