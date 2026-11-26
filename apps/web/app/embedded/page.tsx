"use client";

import { useState } from "react";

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

type ChatTurn = { role: "user" | "assistant"; text: string };

// Runs the Deep Agent inside Next.js via POST /api/agent — no separate Agent Server needed.
export default function EmbeddedPage() {
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [loading, setLoading] = useState(false);

  async function send(prompt: string) {
    setTurns((prev) => [...prev, { role: "user", text: prompt }, { role: "assistant", text: "" }]);
    setLoading(true);
    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      while (reader) {
        const { value, done } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setTurns((prev) => {
          const next = [...prev];
          const last = next[next.length - 1];
          next[next.length - 1] = { ...last, text: last.text + chunk };
          return next;
        });
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto flex h-dvh w-full max-w-3xl flex-col gap-4 p-4">
      <header className="text-sm font-medium">
        Embedded Agent <span className="text-muted-foreground">(Next.js only — no Agent Server)</span>
      </header>
      <Conversation className="flex-1">
        <ConversationContent>
          {turns.map((turn, i) => (
            <Message key={i} from={turn.role}>
              <MessageContent>
                {turn.role === "assistant" ? <MessageResponse>{turn.text}</MessageResponse> : turn.text}
              </MessageContent>
            </Message>
          ))}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>
      <PromptInput onSubmit={({ text }) => void send(text)}>
        <PromptInputBody>
          <PromptInputTextarea placeholder="Ask the embedded Next.js agent..." />
        </PromptInputBody>
        <PromptInputFooter>
          <div />
          <PromptInputSubmit status={loading ? "streaming" : "ready"} />
        </PromptInputFooter>
      </PromptInput>
    </main>
  );
}

