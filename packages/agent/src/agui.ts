import { randomUUID } from "node:crypto";
import { LangGraphAgent } from "@ag-ui/langgraph";

// Connect any AG-UI client to our Agent Server (or a Managed Deep Agent deployment)
// using the open Agent User Interaction protocol instead of LangGraph-specific hooks.
const deploymentUrl = process.env.AGENT_SERVER_URL ?? "http://localhost:2024";
const token = process.env.DEMO_TOKEN ?? "demo-alice";

const agui = new LangGraphAgent({
  deploymentUrl,
  graphId: "agent",
  propertyHeaders: { Authorization: `Bearer ${token}` },
  emitRawEvents: false,
});

// Stream standardized AG-UI lifecycle, tool-call and text delta events.
await new Promise<void>((resolve, reject) => {
  agui
    .run({
      threadId: randomUUID(),
      runId: randomUUID(),
      state: {},
      messages: [{ id: randomUUID(), role: "user", content: "What time is it in Oslo?" }],
      tools: [],
      context: [],
      forwardedProps: {},
    })
    .subscribe({
      next: (event) => {
        if (event.type === "TEXT_MESSAGE_CONTENT") process.stdout.write(event.delta);
        else if (event.type === "TOOL_CALL_START") console.log(`[AG-UI] TOOL_CALL_START: ${event.toolCallName}`);
        else if (event.type === "TEXT_MESSAGE_END") console.log("\n[AG-UI] TEXT_MESSAGE_END");
        else if (["RUN_STARTED", "TOOL_CALL_END", "TEXT_MESSAGE_START", "RUN_FINISHED"].includes(event.type)) {
          console.log(`[AG-UI] ${event.type}`);
        }
      },
      error: reject,
      complete: () => {
        console.log("\n[AG-UI] stream complete");
        resolve();
      },
    });
});

