import { AIMessage, type BaseMessage } from "@langchain/core/messages";
import { SUMMARIZE_AT } from "@repo/agent/models";

import { cn } from "@/lib/utils";

// How full the context was on the agent's last model call, from that message's usage metadata.
// Not a state value: the model provider reports it with every answer.
export function TokenMeter({ messages }: { messages: BaseMessage[] }) {
  const last = messages.findLast((m) => AIMessage.isInstance(m) && m.usage_metadata);
  const tokens = last && AIMessage.isInstance(last) ? last.usage_metadata?.input_tokens : undefined;
  if (!tokens) return null;
  const percent = Math.min(100, Math.round((tokens / SUMMARIZE_AT) * 100));

  return (
    <section className="flex flex-col gap-2 text-sm">
      <h2 className="font-medium">Context</h2>
      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <div
          className={cn("h-full rounded-full", tokens >= SUMMARIZE_AT ? "bg-destructive" : "bg-primary")}
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="text-xs text-muted-foreground">
        {tokens.toLocaleString("en-US")} tokens on the last call. Summarizes at {SUMMARIZE_AT.toLocaleString("en-US")}.
      </p>
    </section>
  );
}
