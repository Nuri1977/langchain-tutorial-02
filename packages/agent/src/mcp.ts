import { MCPAdapter } from "@langchain/mcp-adapters";

// The LangChain docs MCP server: public, no key. Its tools let the agent search
// docs.langchain.com, so it can answer LangChain questions from the real docs.
const mcp = new MCPAdapter({
  servers: {
    docs: { url: "https://docs.langchain.com/mcp" },
  },
});

// listTools() connects to each server and turns its tools into LangChain tools,
// named "<server>_<tool>". Keep only the read-only ones: submit_feedback would post
// a report to the docs team, and an agent should never do that on its own.
export const mcpTools = (await mcp.listTools()).filter(
  (t) => t.name !== "docs_submit_feedback",
);
