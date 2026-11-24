# Changelog

One entry per episode tag, newest first. Upgrade commits between stages get their own entry.

## ep-00-scaffold-v2 (2026-11-24)

- Series name "LangChain Deep Agents in TypeScript" on the home page, browser title and README; root package name `langchain-tutorial-02`.
- Roadmap stages: "Start here", Beginner, Intermediate, Advanced, "Production".

## ep-00-scaffold (2026-11-20)

- pnpm workspace with `apps/web` (Next.js) and `packages/agent` (empty until ep-01).
- `apps/web` created with `create-next-app@16.4.6`: TypeScript, Tailwind CSS 4, ESLint, App Router, Turbopack. Cache Components is enabled (`cacheComponents: true`) because that is what `--yes` produces.
- shadcn/ui initialized with the Radix base and Nova preset; `button`, `card` and `badge` components added.
- Home page shows the episode roadmap from `apps/web/lib/episodes.ts`.
- Exact version pins (`savePrefix: ""`), committed `pnpm-lock.yaml`, `.nvmrc` (Node 22), `.env.example`, CI workflow.
