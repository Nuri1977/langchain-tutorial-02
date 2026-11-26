"use client";

import { useCallback, useEffect, useState } from "react";
import { useStream } from "@langchain/react";
import { AIMessage, HumanMessage } from "@langchain/core/messages";
import { FileCodeIcon, FolderIcon, TerminalIcon } from "lucide-react";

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
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/components/ai-elements/prompt-input";
import { ToolCard } from "@/components/tool-card";
import { AGENT_API_URL } from "@/lib/config";
import { cn } from "@/lib/utils";

type SandboxFile = { path: string; content: string };

// Three-panel IDE for the coding agent: file tree, code viewer, and streaming chat with execute cards.
export default function SandboxPage() {
  const stream = useStream({
    apiUrl: AGENT_API_URL,
    assistantId: "coder",
  });
  const [files, setFiles] = useState<SandboxFile[]>([]);
  const [selected, setSelected] = useState<string | null>(null);

  const loadFiles = useCallback(async () => {
    const res = await fetch("/api/sandbox");
    if (!res.ok) return;
    const data = (await res.json()) as { files: SandboxFile[] };
    setFiles(data.files);
  }, []);

  // Refresh the file tree whenever a run starts or finishes.
  useEffect(() => {
    void loadFiles();
  }, [loadFiles, stream.isLoading, stream.toolCalls.length]);

  const active = files.find((f) => f.path === selected) ?? files[0] ?? null;

  return (
    <div className="grid h-dvh grid-cols-[220px_1fr_420px] divide-x">
      {/* Left: sandbox file tree */}
      <aside className="flex flex-col gap-2 overflow-y-auto p-3 text-sm">
        <div className="flex items-center gap-2 font-medium">
          <FolderIcon className="size-4" />
          Sandbox files
        </div>
        {files.length === 0 ? (
          <p className="text-xs text-muted-foreground">No files yet. Ask the agent to write and run a script.</p>
        ) : (
          <ul className="flex flex-col gap-1">
            {files.map((file) => (
              <li key={file.path}>
                <button
                  onClick={() => setSelected(file.path)}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-md px-2 py-1 text-left font-mono text-xs hover:bg-muted",
                    active?.path === file.path && "bg-muted font-medium",
                  )}
                >
                  <FileCodeIcon className="size-3.5 shrink-0" />
                  {file.path}
                </button>
              </li>
            ))}
          </ul>
        )}
      </aside>

      {/* Middle: code viewer */}
      <section className="flex min-w-0 flex-col bg-muted/20">
        <header className="flex items-center gap-2 border-b px-4 py-2 font-mono text-xs text-muted-foreground">
          <TerminalIcon className="size-3.5" />
          {active ? active.path : "Select a file"}
        </header>
        <pre className="flex-1 overflow-auto p-4 font-mono text-xs leading-relaxed">
          {active ? active.content : "// Files written inside the sandbox appear here."}
        </pre>
      </section>

      {/* Right: coding agent chat */}
      <main className="flex min-h-0 flex-col gap-3 p-3">
        <header className="text-sm font-medium">Sandbox Agent</header>
        <Conversation className="flex-1">
          <ConversationContent>
            {stream.messages.map((message, i) => {
              if (HumanMessage.isInstance(message)) {
                return (
                  <Message key={message.id ?? i} from="user">
                    <MessageContent>{message.text}</MessageContent>
                  </Message>
                );
              }
              if (AIMessage.isInstance(message)) {
                const calls = stream.toolCalls.filter((call) =>
                  message.tool_calls?.some((t) => t.id === call.callId),
                );
                return (
                  <div key={message.id ?? i} className="flex flex-col gap-2">
                    {calls.map((call) => (
                      <ToolCard key={call.callId} call={call} />
                    ))}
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

        {stream.error != null && (
          <p className="text-sm text-destructive">
            {stream.error instanceof Error ? stream.error.message : String(stream.error)}
          </p>
        )}

        <PromptInput onSubmit={({ text }) => stream.submit({ messages: [{ type: "human", content: text }] })}>
          <PromptInputBody>
            <PromptInputTextarea placeholder="Write and run code in the sandbox..." />
          </PromptInputBody>
          <PromptInputFooter>
            <div />
            <PromptInputSubmit
              status={stream.isLoading ? "streaming" : "ready"}
              onStop={() => stream.stop()}
            />
          </PromptInputFooter>
        </PromptInput>
      </main>
    </div>
  );
}

