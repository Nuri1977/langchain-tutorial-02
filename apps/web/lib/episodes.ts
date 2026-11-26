export type StageId = "start" | "beginner" | "intermediate" | "advanced" | "production";

export type Stage = {
  id: StageId;
  name: string;
  summary: string;
};

export type Episode = {
  number: number;
  title: string;
  tag: string;
  stage: StageId;
};

// Bump this at the end of every episode, in the same commit as the tag.
export const CURRENT_EPISODE = 23;

export const stages: Stage[] = [
  {
    id: "start",
    name: "Start here",
    summary: "What a harness is, and the workspace every later episode builds on.",
  },
  {
    id: "beginner",
    name: "Beginner",
    summary: "A first deep agent, a streaming chat UI, models, tools, threads and approvals.",
  },
  {
    id: "intermediate",
    name: "Intermediate",
    summary: "Planning, the virtual filesystem, permissions, memory, skills and context.",
  },
  {
    id: "advanced",
    name: "Advanced",
    summary: "Subagents, sandboxes, interpreters, async work, multimodal input and cost guards.",
  },
  {
    id: "production",
    name: "Production",
    summary: "Tracing, evals, auth, deployment and a capstone research agent.",
  },
];

export const episodes: Episode[] = [
  { number: 0, stage: "start", tag: "ep-00-scaffold", title: "Deep Agents vs createAgent vs LangGraph: what a harness actually is" },
  { number: 1, stage: "beginner", tag: "ep-01-hello-agent", title: "Your first deep agent in TypeScript" },
  { number: 2, stage: "beginner", tag: "ep-02-streaming-chat", title: "A streaming chat UI with useStream and AI Elements" },
  { number: 3, stage: "beginner", tag: "ep-03-models", title: "Any model: providers, strings vs instances, harness profiles" },
  { number: 4, stage: "beginner", tag: "ep-04-system-prompt", title: "The blank system prompt: customizing your agent" },
  { number: 5, stage: "beginner", tag: "ep-05-tools-mcp", title: "Tools, web search and MCP as live tool cards" },
  { number: 6, stage: "beginner", tag: "ep-06-threads", title: "Threads that survive a page reload" },
  { number: 7, stage: "beginner", tag: "ep-07-human-in-the-loop", title: "Human-in-the-loop: approve, edit, reject" },
  { number: 8, stage: "intermediate", tag: "ep-08-plan-panel", title: "Planning, made visible: the live todo panel" },
  { number: 9, stage: "intermediate", tag: "ep-09-virtual-filesystem", title: "The virtual filesystem and a file explorer" },
  { number: 10, stage: "intermediate", tag: "ep-10-permissions", title: "Permissions: read-only and protected paths" },
  { number: 11, stage: "intermediate", tag: "ep-11-memory", title: "Long-term memory with AGENTS.md and the Store" },
  { number: 12, stage: "intermediate", tag: "ep-12-skills", title: "Skills: progressive disclosure on demand" },
  { number: 13, stage: "intermediate", tag: "ep-13-context-engineering", title: "Context engineering: summarization, offloading, a token meter" },
  { number: 14, stage: "advanced", tag: "ep-14-subagents", title: "Subagents: a researcher and a critic" },
  { number: 15, stage: "advanced", tag: "ep-15-subagent-cards", title: "Live subagent cards" },
  { number: 16, stage: "advanced", tag: "ep-16-sandbox-ide", title: "Run code safely: sandboxes and an IDE panel" },
  { number: 17, stage: "advanced", tag: "ep-17-interpreters", title: "Interpreters and dynamic subagents: fan-out from code" },
  { number: 18, stage: "advanced", tag: "ep-18-async-subagents", title: "Async subagents: keep chatting while research runs" },
  { number: 19, stage: "advanced", tag: "ep-19-multimodal", title: "Multimodal: images and PDFs in, images out" },
  { number: 20, stage: "advanced", tag: "ep-20-cost-guards", title: "Stop your agent burning money: middleware and fault tolerance" },
  { number: 21, stage: "production", tag: "ep-21-tracing-evals", title: "Trace it and test it: LangSmith + Vitest evals" },
  { number: 22, stage: "production", tag: "ep-22-auth", title: "Multi-user: auth, thread ownership, per-user memory" },
  { number: 23, stage: "production", tag: "ep-23-deploy", title: "Deploy: LangSmith Agent Server + Vercel" },
  { number: 24, stage: "production", tag: "ep-24-nextjs-only", title: "Alternative: run the whole agent inside Next.js" },
  { number: 25, stage: "production", tag: "ep-25-capstone-research", title: "Capstone: deep research to a finished report" },
  { number: 26, stage: "production", tag: "ep-26-managed-deep-agents", title: "Bonus: Managed Deep Agents and AG-UI" },
];

export function formatEpisodeNumber(number: number) {
  return String(number).padStart(2, "0");
}
