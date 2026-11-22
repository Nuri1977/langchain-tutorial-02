# Changelog

One entry per episode tag, newest first. Upgrade commits between stages get their own entry.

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
