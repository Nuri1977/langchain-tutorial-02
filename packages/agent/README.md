# @repo/agent

The deep agent graph. It is served by `langgraphjs dev` (from ep-01) and, in ep-24, imported by Next.js Route Handlers. The web app only imports its type.

- `src/agent.ts` exports `agent`, built with `createDeepAgent` on Gemini (`ChatGoogle` from `@langchain/google`).
- `src/hello.ts` runs one question through the agent from the terminal.
- `langgraph.json` registers the graph as `agent` for the local Agent Server.

```bash
pnpm --filter @repo/agent hello              # one-off run with tsx
pnpm --filter @repo/agent hello "your question"
pnpm agent:dev                               # langgraphjs dev on :2024 + Studio
```

Both read `GOOGLE_API_KEY` from the `.env` file at the repo root.
