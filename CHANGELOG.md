# Changelog

One entry per episode tag, newest first. Upgrade commits between stages get their own entry.

## ep-26-managed-deep-agents (2026-11-26)

- `packages/agent/src/agui.ts` (`pnpm agent:agui`): streams standardized AG-UI events (`RUN_STARTED`, `TOOL_CALL_*`, `TEXT_MESSAGE_CONTENT`, `RUN_FINISHED`) from our authenticated Agent Server via `@ag-ui/langgraph` 0.0.47.
- Covers Managed Deep Agents (`managed-deepagents` 0.10.5, `defineDeepAgent`, `mda init/dev/deploy`, schedules and BYOC) vs. self-hosted `createDeepAgent`.

## ep-25-capstone-research (2026-11-26)

- `packages/agent/skills/deep-research/SKILL.md`: end-to-end research skill orchestrating planning (`write_todos`), subagent research (`researcher`), report writing (`/workspace/final_report.md`), and critique (`critic`).
- `apps/web/components/file-panel.tsx`: one-click **Export** button to download `/workspace/final_report.md` (or any agent file).
- `packages/agent/src/guards.ts`: docs search limit raised from 2 to 8 per run, so one research run can finish its report.
- `packages/agent/src/models.ts`: `SUMMARIZE_AT` 10,000 → 40,000, so a multi-step run keeps its plan.
- `packages/agent/src/guards.ts`, `subagents.ts`: `subagentGuards` (model fallback + retries) for the researcher and critic.
- `packages/agent/src/agent.ts`: `modelRetryMiddleware` with `onFailure: "error"`: the default ("continue") turned a quota error into a chat message, so the fallback never ran.

## ep-24-nextjs-only (2026-11-26)

- `apps/web/app/api/agent/route.ts`: streams `agent.stream(..., { streamMode: "messages" })` directly from a Next.js Route Handler with no separate Agent Server.
- `apps/web/app/embedded/page.tsx`: standalone chat UI reading the streamed response from `/api/agent`.
- `apps/web/next.config.ts`: `serverExternalPackages` for `deepagents` and LangChain packages on the Node.js server runtime.

## ep-23-deploy (2026-11-26)

- `apps/web/lib/config.ts`: `AGENT_API_URL` from `NEXT_PUBLIC_API_URL` (defaulting to `http://localhost:2024`), used by `/chat` and `/sandbox`.
- `apps/web/vercel.json`: Vercel pnpm monorepo build configuration.
- Release tag `v1.0.0`.

## ep-22-auth (2026-11-26)

- `packages/agent/src/auth.ts` + `langgraph.json` `auth.path`: custom `Auth` handler verifying Bearer tokens, tagging new threads with `owner`, filtering thread read/search/update/delete/runs to that owner, and enforcing per-user Store namespaces.
- `packages/agent/src/memory.ts`: dynamic `StoreBackend` namespace `["memories", authUser.identity]` from `config.configurable.langgraph_auth_user`.
- `apps/web/app/chat/page.tsx` + `memory-panel.tsx`: User switcher (Alice / Bob) passing `Authorization: Bearer ...` via `useStream` `defaultHeaders` and reading per-user memory.

## ep-21-tracing-evals (2026-11-26)

- `packages/agent/vitest.config.ts` and `packages/agent/evals/agent.eval.ts`: trajectory evaluations with Vitest 3.2.4 and `langsmith/vitest` (`ls.describe`, `ls.test`, `ls.logOutputs`, `ls.logFeedback`).
- `apps/web/components/trace-link.tsx`: header link from `/chat` to the LangSmith traces dashboard.
- `.env.example`: `LANGSMITH_ENDPOINT` (with EU note) and `LANGSMITH_PROJECT`.

## ep-20-cost-guards (2026-11-25)

- `packages/agent/src/guards.ts`: model call limit, docs search limit, docs tool retry, model fallback.

## ep-19-multimodal (2026-11-25)

- Attachments in the chat (`attachments.tsx`, `lib/content.ts`): images and PDFs as data blocks; thumbnails in the user bubble.
- The file panel draws `.svg` files the agent writes.

## ep-18-async-subagents (2026-11-25)

- `packages/agent/src/background-researcher.ts`: a second graph (`researcher`), used as an async subagent.
- `apps/web/components/notice.tsx`, `apps/web/hooks/use-wake-ups.ts`: task notifications as notices; reload the chat after the agent wakes up.

## ep-17-interpreters (2026-11-25)

- `@langchain/quickjs` 0.6.7: `packages/agent/src/interpreter.ts`, an `eval` tool with `get_current_time` as `tools.getCurrentTime()` and `task()` for subagents.

## ep-16-sandbox-ide (2026-11-26)

- `packages/agent/src/sandbox.ts`: a second graph (`coder`) backed by `LocalShellBackend` (local demo folder, `inheritEnv: false`, `virtualMode: true`), giving the agent the `execute` tool alongside the file tools.
- `apps/web/app/api/sandbox/route.ts`: reads files from the sandbox folder so the UI can display them in real time.
- `apps/web/app/sandbox/page.tsx`: three-panel IDE (file tree, code viewer, and streaming chat with live `execute` tool cards).

## ep-15-subagent-cards (2026-11-25)

- `apps/web/components/subagent-card.tsx`: a live card per subagent (`stream.subagents`, `useMessages`, `useToolCalls`).

## ep-14-subagents (2026-11-25)

- `packages/agent/src/subagents.ts`: a `researcher` (docs tools only) and a `critic` (no tools).

## ep-13-context-engineering (2026-11-25)

- `packages/agent/src/context.ts`: the built-in summarization replaced by one that triggers at 10,000 tokens.
- `apps/web/components/token-meter.tsx`: input tokens of the last model call.

## ep-12-skills (2026-11-25)

- `packages/agent/skills/meeting-planner/`: a first skill, with a reference file.
- `/skills/` routed to a `FilesystemBackend` (`virtualMode`); `skills: ["/skills/"]`.

## ep-11-memory (2026-11-25)

- `packages/agent/src/memory.ts`: `CompositeBackend`, `/memories/` in the Store; `memory: ["/memories/AGENTS.md"]`.
- `apps/web/components/memory-panel.tsx`: the memory file, read from and started in the Store.

## ep-10-permissions (2026-11-25)

- `packages/agent/src/permissions.ts`: file-tool rules: writes only under `/workspace/`, `/workspace/final/` read-only.

## ep-09-virtual-filesystem (2026-11-23)

- `apps/web/components/file-panel.tsx`: the agent's files (`stream.values.files`), with a Markdown viewer.

## ep-08-plan-panel (2026-11-23)

- `todoListMiddleware()`: the agent gets `write_todos` and a `todos` state key.
- `apps/web/components/plan-panel.tsx`: the live plan, from `stream.values.todos`.

## ep-07-human-in-the-loop (2026-11-23)

- `packages/agent/src/send-email.ts`: a demo `send_email` tool that sends nothing.
- `interruptOn: { send_email: true }`: the run pauses before the tool runs.
- `apps/web/components/approval-card.tsx`: Approve (or edit the body) and Reject, resumed with `stream.respond({ decisions })`.

## ep-06-threads (2026-11-23)

- `/chat?thread=<id>`: the thread ID lives in the URL (`threadId` + `onThreadId`), so a reload reopens the conversation.
- `apps/web/components/thread-list.tsx`: "New chat" and the 20 most recent threads (`stream.client.threads.search`).
- `apps/web/app/chat/loading.tsx`: Suspense boundary for `useSearchParams` (Cache Components).
- The stop button cancels the run with `stream.stop()`.

## ep-05-tools-mcp (2026-11-23)

- `packages/agent/src/mcp.ts`: tools from the LangChain docs MCP server through `MCPAdapter` (`@langchain/mcp-adapters` 2.0.3), minus `docs_submit_feedback`.
- `apps/web/components/tool-card.tsx` and the AI Elements `Tool` component: a live card per tool call in the chat.

## ep-04-system-prompt (2026-11-23)

- `packages/agent/src/prompts.ts`: the agent's system prompt and two personas.
- `packages/agent/src/persona.ts`: `dynamicSystemPromptMiddleware` appends the persona from `config.configurable.persona`.
- `apps/web/app/chat/page.tsx`: a "Persona" select (Concise, Teacher) next to the model picker.

## ep-03-models (2026-11-23)

- `packages/agent/src/models.ts`: the four models the chat can pick (Gemini Flash-Lite models, the ones a free-tier Google key can run), exported as `@repo/agent/models`.
- `packages/agent/src/model-picker.ts`: middleware that swaps the model per run. The browser sends a model ID (`config.configurable.model`); the server accepts only IDs from `MODELS` and builds each model once with `initChatModel`.
- `packages/agent/src/agent.ts`: `middleware: [modelRetryMiddleware({ maxRetries: 2 }), modelPicker]`.
- `apps/web/app/chat/page.tsx`: a "Model" select above the conversation, sent with every `submit`.
- `.env.example`: `AGENT_MODEL=google:gemini-3.5-flash-lite`.

## ep-02-streaming-chat (2026-11-23)

- The series is now called "LangChain Deep Agents in TypeScript" (app title, README, package name `langchain-tutorial-02`).
- `apps/web/app/chat/page.tsx`: a `/chat` page that streams the agent through `useStream` from `@langchain/react` 1.3.0 (`apiUrl: "http://localhost:2024"`, `assistantId: "agent"`) and renders it with AI Elements (`Conversation`, `Message`, `MessageResponse`, `PromptInput`).
- `useStream<typeof agent>` with `import type { agent } from "@repo/agent"`: the web app depends on the agent package for types only, so no agent code ships to the browser.
- AI Elements 1.9.1 components added as source under `components/ai-elements/` (plus the shadcn primitives they use). They bring `ai` (types only), `streamdown` and `use-stick-to-bottom`.
- Errors from the run (for example a busy model) show under the conversation.

## ep-01-hello-agent-v2 (2026-11-22)

Addendum to ep-01, so the code never names a provider or model (the original `ep-01-hello-agent` tag is unchanged).

- `agent.ts` passes `process.env.AGENT_MODEL` (`"provider:model-name"`) to `createDeepAgent` instead of a `ChatGoogle` instance; it throws a clear error when the variable is missing.
- `hello.ts` no longer prints the model or checks a provider-specific key.
- `.env.example`: `AGENT_MODEL` plus key slots for several providers.

## ep-01-hello-agent (2026-11-22)

- `packages/agent`: `createDeepAgent` on Gemini (`ChatGoogle` from `@langchain/google`, model `gemini-4-hydrogen`) with one Zod tool, `get_current_time`.
- `pnpm agent:hello` runs one question with `tsx`; `pnpm agent:dev` runs `langgraphjs dev` from `packages/agent/langgraph.json`.
- `.env.example`: `GOOGLE_API_KEY` replaces `ANTHROPIC_API_KEY` for ep-01.
- Pins: `@langchain/core` 1.5.0 (was planned as 1.4.2) and `@langchain/google` 0.2.17 in place of `@langchain/anthropic`. `esbuild` allowed under `allowBuilds`.

## ep-00-scaffold (2026-11-20)

- pnpm workspace with `apps/web` (Next.js) and `packages/agent` (empty until ep-01).
- `apps/web` created with `create-next-app@16.4.6`: TypeScript, Tailwind CSS 4, ESLint, App Router, Turbopack. Cache Components is enabled (`cacheComponents: true`) because that is what `--yes` produces.
- shadcn/ui initialized with the Radix base and Nova preset; `button`, `card` and `badge` components added.
- Home page shows the episode roadmap from `apps/web/lib/episodes.ts`.
- Exact version pins (`savePrefix: ""`), committed `pnpm-lock.yaml`, `.nvmrc` (Node 22), `.env.example`, CI workflow.
