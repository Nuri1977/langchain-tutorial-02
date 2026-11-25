"use client";

import { AIMessage } from "@langchain/core/messages";
import { useMessages, useToolCalls, type AnyStream, type SubagentDiscoverySnapshot } from "@langchain/react";
import { BotIcon } from "lucide-react";

import { MessageResponse } from "@/components/ai-elements/message";
import { Badge } from "@/components/ui/badge";

// A badge style for each lifecycle status of a subagent.
const VARIANTS = { running: "outline", complete: "secondary", error: "destructive" } as const;

// One card per subagent, in place of its task tool card. The snapshot says who the subagent is and
// how it is doing; the selector hooks subscribe to its own messages and tool calls, live.
export function SubagentCard({ stream, subagent }: { stream: AnyStream; subagent: SubagentDiscoverySnapshot }) {
  const messages = useMessages(stream, subagent);
  const toolCalls = useToolCalls(stream, subagent);
  // While it works, its latest message. When it is done, what it handed back.
  const last = messages.filter(AIMessage.isInstance).at(-1);
  const text = last?.text || (typeof subagent.output === "string" ? subagent.output : "");

  return (
    <div className="rounded-lg border p-3 text-sm">
      <div className="flex items-center gap-2">
        <BotIcon className="size-4" />
        <span className="font-medium capitalize">{subagent.name}</span>
        <span className="text-xs text-muted-foreground">
          {toolCalls.length} tool call{toolCalls.length === 1 ? "" : "s"}
        </span>
        <Badge variant={VARIANTS[subagent.status]} className="ml-auto">
          {subagent.status}
        </Badge>
      </div>
      {subagent.taskInput && <p className="mt-2 text-xs text-muted-foreground">{subagent.taskInput}</p>}
      {text && (
        <div className="mt-2 max-h-48 overflow-y-auto">
          <MessageResponse>{text}</MessageResponse>
        </div>
      )}
    </div>
  );
}
