import { AIMessage } from "@langchain/core/messages";
import * as ls from "langsmith/vitest";
import { expect } from "vitest";

import { agent } from "../src/agent";

// Extract every tool name the coordinator called during one run (the trajectory).
function toolNames(messages: unknown[]): string[] {
  return messages.flatMap((m) =>
    AIMessage.isInstance(m) ? (m.tool_calls ?? []).map((t) => t.name) : [],
  );
}

ls.describe("deep-agents-series-evals", () => {
  ls.test(
    "calls get_current_time for a time question",
    {
      inputs: { question: "What time is it in Oslo?" },
      referenceOutputs: { expectedTool: "get_current_time" },
    },
    async ({ inputs, referenceOutputs }) => {
      const result = await agent.invoke({
        messages: [{ role: "user", content: inputs.question }],
      });
      const tools = toolNames(result.messages);
      const last = result.messages.at(-1);
      const answer = typeof last?.content === "string" ? last.content : "";

      ls.logOutputs({ tools, answer });
      const called = tools.includes(referenceOutputs!.expectedTool);
      ls.logFeedback({ key: "called_expected_tool", score: called ? 1 : 0 });
      expect(tools).toContain(referenceOutputs!.expectedTool);
    },
  );

  ls.test(
    "delegates docs research to a subagent",
    {
      inputs: {
        question:
          "Ask the researcher subagent which middleware adds write_todos in Deep Agents, then answer in one sentence.",
      },
      referenceOutputs: { expectedTool: "task" },
    },
    async ({ inputs, referenceOutputs }) => {
      const result = await agent.invoke({
        messages: [{ role: "user", content: inputs.question }],
      });
      const tools = toolNames(result.messages);
      const last = result.messages.at(-1);
      const answer = typeof last?.content === "string" ? last.content : "";

      ls.logOutputs({ tools, answer });
      const delegated = tools.includes(referenceOutputs!.expectedTool);
      ls.logFeedback({ key: "delegated_to_subagent", score: delegated ? 1 : 0 });
      expect(tools).toContain(referenceOutputs!.expectedTool);
    },
  );
});

