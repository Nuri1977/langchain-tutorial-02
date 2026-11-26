# LangChain Deep Agents in TypeScript

One Next.js app, built one episode at a time. Each episode walks through a section of the official [Deep Agents docs](https://docs.langchain.com/oss/javascript/deepagents/overview) (JavaScript/TypeScript) and adds the matching feature to a research workspace. Every episode ends with an annotated git tag, so you can check out the exact code from any video.

## Quick start

Requirements: Node.js 22 or later and pnpm 12.

```bash
git clone <this repo>
cd langchain-tutorial-02
pnpm install
pnpm dev
```

Open http://localhost:3000.

To get the code from a specific episode:

```bash
git checkout ep-00-scaffold
pnpm install --frozen-lockfile
```

To see what an episode changed, compare two tags, for example `git diff ep-00-scaffold ep-01-hello-agent`.

## Repo layout

```
apps/web/          Next.js 16.4 App Router UI (shadcn/ui, later AI Elements + @langchain/react)
packages/agent/    the createDeepAgent graph and langgraph.json (from ep-01)
docs/episodes/     per-episode notes: docs pages shown, versions, on-camera callouts
CHANGELOG.md       one entry per episode, plus upgrade notes
```

## Episodes

| # | Title | Tag | Status |
|---|---|---|---|
| 00 | Deep Agents vs createAgent vs LangGraph: what a harness actually is | `ep-00-scaffold` | Done |
| 01 | Your first deep agent in TypeScript | `ep-01-hello-agent` | Done |
| 02 | A streaming chat UI with useStream and AI Elements | `ep-02-streaming-chat` | Done |
| 03 | Any model: providers, strings vs instances, harness profiles | `ep-03-models` | Done |
| 04 | The blank system prompt: customizing your agent | `ep-04-system-prompt` | Done |
| 05 | Tools, web search and MCP as live tool cards | `ep-05-tools-mcp` | Done |
| 06 | Threads that survive a page reload | `ep-06-threads` | Done |
| 07 | Human-in-the-loop: approve, edit, reject | `ep-07-human-in-the-loop` | Done |
| 08 | Planning, made visible: the live todo panel | `ep-08-plan-panel` | Done |
| 09 | The virtual filesystem and a file explorer | `ep-09-virtual-filesystem` | Done |
| 10 | Permissions: read-only and protected paths | `ep-10-permissions` | Done |
| 11 | Long-term memory with AGENTS.md and the Store | `ep-11-memory` | Done |
| 12 | Skills: progressive disclosure on demand | `ep-12-skills` | Done |
| 13 | Context engineering: summarization, offloading, a token meter | `ep-13-context-engineering` | Done |
| 14 | Subagents: a researcher and a critic | `ep-14-subagents` | Done |
| 15 | Live subagent cards | `ep-15-subagent-cards` | Done |
| 16 | Run code safely: sandboxes and an IDE panel | `ep-16-sandbox-ide` | Done |
| 17 | Interpreters and dynamic subagents: fan-out from code | `ep-17-interpreters` | Done |
| 18 | Async subagents: keep chatting while research runs | `ep-18-async-subagents` | Done |
| 19 | Multimodal: images and PDFs in, images out | `ep-19-multimodal` | Done |
| 20 | Stop your agent burning money: middleware and fault tolerance | `ep-20-cost-guards` | Done |
| 21 | Trace it and test it: LangSmith + Vitest evals | `ep-21-tracing-evals` | Done |
| 22 | Multi-user: auth, thread ownership, per-user memory | `ep-22-auth` | Done |
| 23 | Deploy: LangSmith Agent Server + Vercel | `ep-23-deploy` | Done |
| 24 | Alternative: run the whole agent inside Next.js | `ep-24-nextjs-only` | Done |
| 25 | Capstone: deep research to a finished report | `ep-25-capstone-research` | Done |
| 26 | Bonus: Managed Deep Agents and AG-UI | `ep-26-managed-deep-agents` | Done |

## Pinned stack

Every version is pinned exactly (no `^` or `~`) and the lockfile is committed. Versions were checked against the npm registry on 2026-11-20 (Google provider and core 1.5.0 on 2026-11-22).

| Layer | Package | Version | Installed in |
|---|---|---|---|
| Framework | `next`, `react`, `react-dom` | 16.4.6, 19.3.0, 19.3.0 | ep-00 |
| Styling | `tailwindcss`, shadcn/ui CLI (`shadcn`) | 4.3.3, 4.23.0 | ep-00 |
| Harness | `deepagents` | 1.17.0 | ep-01 |
| Agent framework | `langchain`, `@langchain/core` | 1.6.7, 1.5.0 | ep-01 |
| Runtime | `@langchain/langgraph`, `@langchain/langgraph-checkpoint` | 1.7.5, 1.2.3 | ep-01 |
| Model provider | any LangChain chat model, set by `AGENT_MODEL` in `.env` (the series runs a small free-tier model through `@langchain/google` 0.2.17) | provider package | ep-01 |
| Local server | `@langchain/langgraph-cli` | 1.8.1 | ep-01 |
| Validation | `zod` | 4.6.7 | ep-01 |
| Tracing | `langsmith` | 0.13.1 | ep-01 |
| UI hook | `@langchain/react` (brings `@langchain/langgraph-sdk` 1.17.0) | 1.3.0 | ep-02 |
| Components | AI Elements (`ai-elements` CLI) | 1.9.1 | ep-02 |
| MCP | `@langchain/mcp-adapters` | 2.0.3 | ep-05 |

## How this repo handles library updates

- Published tags never move.
- Dependencies are upgraded only between stages, in one grouped commit with its own tag (for example `upgrade-2027-01-deepagents-1.19`), so the change can be diffed.
- If an upgrade changes an episode's code, that episode gets an addendum tag such as `ep-07-human-in-the-loop-v2` and a note in `CHANGELOG.md`.
- CI builds every `ep-*` tag from its own lockfile.
