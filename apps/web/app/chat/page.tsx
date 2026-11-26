"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useStream } from "@langchain/react";
import { AIMessage, HumanMessage } from "@langchain/core/messages";
import type { agent } from "@repo/agent";
import { MODELS } from "@repo/agent/models";

import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputBody,
  PromptInputFooter,
  PromptInputHeader,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/components/ai-elements/prompt-input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ApprovalCard, type HITLRequest } from "@/components/approval-card";
import { AttachButton, AttachmentChips } from "@/components/attachments";
import { FilePanel, type FileData } from "@/components/file-panel";
import { MemoryPanel } from "@/components/memory-panel";
import { isTaskNotification, Notice } from "@/components/notice";
import { PlanPanel } from "@/components/plan-panel";
import { SubagentCard } from "@/components/subagent-card";
import { ThreadList } from "@/components/thread-list";
import { TokenMeter } from "@/components/token-meter";
import { ToolCard } from "@/components/tool-card";
import { TraceLink } from "@/components/trace-link";
import { UserContent } from "@/components/user-content";
import { useWakeUps } from "@/hooks/use-wake-ups";
import { AGENT_API_URL } from "@/lib/config";
import { toContent } from "@/lib/content";

function Chat({
  user,
  onUserChange,
  onWake,
}: {
  user: string;
  onUserChange: (next: string) => void;
  onWake: () => void;
}) {
  // Talks to the local Agent Server (pnpm agent:dev) and the graph named "agent" in langgraph.json.
  // The thread lives in the URL (/chat?thread=<id>), so a reload reopens the same conversation.
  const router = useRouter();
  const threadId = useSearchParams().get("thread");
  // Memoize defaultHeaders: useStream compares it by reference and recreates its client if the object changes.
  const defaultHeaders = useMemo(() => ({ Authorization: `Bearer demo-${user}` }), [user]);
  const stream = useStream<typeof agent>({
    apiUrl: AGENT_API_URL,
    assistantId: "agent",
    defaultHeaders,
    threadId,
    onThreadId: (id) => router.replace(`/chat?thread=${id}`),
  });
  // When the agent wakes up on its own and finishes, remount: the new useStream loads the thread again.
  useWakeUps(stream.client, threadId, stream.isLoading, onWake);
  // The agent's virtual filesystem. The files key is not in the inferred state type, so we name its shape.
  const files = (stream.values as { files?: Record<string, FileData> }).files ?? {};
  // The model for the next run, one of MODELS. The agent checks it against the same list.
  const [model, setModel] = useState<string>(MODELS[0].id);
  // The persona the agent appends to its system prompt for the next run.
  const [persona, setPersona] = useState("concise");
  // The subagents of this run, by the ID of the task tool call that started each one.
  const subagents = new Map([...stream.subagents.values()].map((s) => [s.id, s]));

  return (
    <main className="mx-auto flex h-dvh w-full max-w-3xl flex-col gap-4 p-4">
      <ThreadList client={stream.client} activeId={threadId} refreshKey={stream.isLoading} />
      {/* The right column: what the agent is working on. */}
      <aside className="fixed inset-y-0 right-0 flex w-80 flex-col gap-6 overflow-y-auto border-l p-4">
        <MemoryPanel client={stream.client} userId={user} refreshKey={stream.isLoading} />
        <TokenMeter messages={stream.messages} />
        {stream.values.todos?.length ? <PlanPanel todos={stream.values.todos} /> : null}
        {Object.keys(files).length ? <FilePanel files={files} /> : null}
      </aside>
      <header className="flex items-center justify-end gap-2 text-sm text-muted-foreground">
        <TraceLink />
        User
        <Select
          value={user}
          onValueChange={(next) => {
            router.replace("/chat");
            onUserChange(next);
          }}
        >
          <SelectTrigger className="w-24">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="alice">Alice</SelectItem>
            <SelectItem value="bob">Bob</SelectItem>
          </SelectContent>
        </Select>
        Persona
        <Select value={persona} onValueChange={setPersona}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="concise">Concise</SelectItem>
            <SelectItem value="teacher">Teacher</SelectItem>
          </SelectContent>
        </Select>
        Model
        <Select value={model} onValueChange={setModel}>
          <SelectTrigger className="w-52">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {MODELS.map((m) => (
              <SelectItem key={m.id} value={m.id}>
                {m.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </header>

      <Conversation className="flex-1">
        <ConversationContent>
          {stream.messages.map((message, i) => {
            if (HumanMessage.isInstance(message)) {
              if (isTaskNotification(message)) {
                return <Notice key={message.id ?? i} message={message} />;
              }
              return (
                <Message key={message.id ?? i} from="user">
                  <MessageContent>
                    <UserContent message={message} />
                  </MessageContent>
                </Message>
              );
            }
            if (AIMessage.isInstance(message)) {
              // The tool calls this message asked for, with live status and output.
              const calls = stream.toolCalls.filter((call) =>
                message.tool_calls?.some((t) => t.id === call.callId),
              );
              return (
                <div key={message.id ?? i} className="flex flex-col gap-2">
                  {calls.map((call) => {
                    // A task call that started a subagent gets a live subagent card instead.
                    const subagent = subagents.get(call.callId);
                    return subagent ? (
                      <SubagentCard key={call.callId} stream={stream} subagent={subagent} />
                    ) : (
                      <ToolCard key={call.callId} call={call} />
                    );
                  })}
                  {message.text && (
                    <Message from="assistant">
                      <MessageContent>
                        <MessageResponse>{message.text}</MessageResponse>
                      </MessageContent>
                    </Message>
                  )}
                </div>
              );
            }
            return null;
          })}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>

      {/* The run paused on a tool in interruptOn: show the call, resume with the decision. */}
      {stream.interrupt && (
        <ApprovalCard
          action={(stream.interrupt.value as HITLRequest).actionRequests[0]}
          onDecide={(decision) => stream.respond({ decisions: [decision] })}
        />
      )}

      {stream.error != null && (
        <p className="text-sm text-destructive">
          {stream.error instanceof Error ? stream.error.message : String(stream.error)}
        </p>
      )}

      <PromptInput
        onSubmit={({ text, files }) =>
          stream.submit(
            { messages: [{ type: "human", content: toContent(text, files) }] },
            { config: { configurable: { model, persona } } },
          )
        }
      >
        <PromptInputHeader>
          <AttachmentChips />
        </PromptInputHeader>
        <PromptInputBody>
          <PromptInputTextarea placeholder="Ask the agent something..." />
        </PromptInputBody>
        <PromptInputFooter>
          <AttachButton />
          <PromptInputSubmit
            status={stream.isLoading ? "streaming" : "ready"}
            onStop={() => stream.stop()}
          />
        </PromptInputFooter>
      </PromptInput>
    </main>
  );
}

// The page remounts the chat after a background task woke the agent, so the chat shows what that
// run added. A new key means a new Chat, and a new useStream that loads the thread from the server.
export default function ChatPage() {
  const [user, setUser] = useState("alice");
  const [mount, setMount] = useState(0);
  return <Chat key={`${user}-${mount}`} user={user} onUserChange={setUser} onWake={() => setMount((m) => m + 1)} />;
}
