# @repo/agent

The deep agent graph. It is served by `langgraphjs dev` (from ep-01) and, in ep-24, imported by Next.js Route Handlers. The web app only imports its type.

- `src/agent.ts` exports `agent`, built with `createDeepAgent`. The model is read from `AGENT_MODEL` (`"provider:model-name"`), so any LangChain chat model works.
- `src/hello.ts` runs one question through the agent from the terminal.
- `langgraph.json` registers the graph as `agent` for the local Agent Server.

```bash
pnpm --filter @repo/agent hello              # one-off run with tsx
pnpm --filter @repo/agent hello "your question"
pnpm agent:dev                               # langgraphjs dev on :2024 + Studio
```

Both read `AGENT_MODEL` and your provider's API key from the `.env` file at the repo root.
