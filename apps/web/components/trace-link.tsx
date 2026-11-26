import { ExternalLinkIcon } from "lucide-react";

// Opens the LangSmith project so you can inspect every model call, tool call and token count.
const LANGSMITH_URL = process.env.NEXT_PUBLIC_LANGSMITH_URL ?? "https://eu.smith.langchain.com";

export function TraceLink() {
  return (
    <a
      href={LANGSMITH_URL}
      target="_blank"
      rel="noreferrer"
      className="mr-auto inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted"
    >
      LangSmith traces
      <ExternalLinkIcon className="size-3" />
    </a>
  );
}

