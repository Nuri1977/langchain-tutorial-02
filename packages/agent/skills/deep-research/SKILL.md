---
name: deep-research
description: Run a structured multi-step research workflow that plans, delegates to the researcher, writes /workspace/final_report.md with citations, and gets a critic review.
---

# Deep Research Report Workflow

When the user asks for a deep research report, follow these four steps in order:

1. **Plan:** Call `write_todos` with four short items: plan, research, write report, and critique. Mark each item as you go.
2. **Research:** Delegate focused LangChain docs questions to the `researcher` subagent using `task`. Do not flood the main context with raw search results.
3. **Draft:** Write a concise, well-structured Markdown report to `/workspace/final_report.md` with headings, bullet points, and source links from the researcher.
4. **Critique:** Ask the `critic` subagent to review the report, apply any quick fixes with `edit_file`, mark all to-dos completed, and summarize the finished report for the user.

