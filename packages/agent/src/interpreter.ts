import { createCodeInterpreterMiddleware } from "@langchain/quickjs";

// An eval tool: the agent writes JavaScript, and QuickJS runs it in WebAssembly, with no files,
// network, shell or clock. Only the results the code returns go back into the agent's context.
export const interpreter = createCodeInterpreterMiddleware({
  // Programmatic tool calling: get_current_time is callable from code as tools.getCurrentTime().
  ptc: ["get_current_time"],
  // Our subagents are callable from code too, with task(). That is on by default; we say it here.
  subagents: true,
});
