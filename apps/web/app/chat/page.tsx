"use client";

import { useStream } from "@langchain/react";
import { AIMessage, HumanMessage } from "@langchain/core/messages";
import type { agent } from "@repo/agent";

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

export default function ChatPage() {
  // Talks to the local Agent Server (pnpm agent:dev) and the graph named "agent" in langgraph.json.
  const stream = useStream<typeof agent>({
    apiUrl: "http://localhost:2024",
    assistantId: "agent",
  });

  return (
    <main className="mx-auto flex h-dvh w-full max-w-3xl flex-col gap-4 p-4">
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
            if (AIMessage.isInstance(message) && message.text) {
              return (
                <Message key={message.id ?? i} from="assistant">
                  <MessageContent>
                    <MessageResponse>{message.text}</MessageResponse>
                  </MessageContent>
                </Message>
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

      <PromptInput
        onSubmit={({ text }) =>
          stream.submit({ messages: [{ type: "human", content: text }] })
        }
      >
        <PromptInputBody>
          <PromptInputTextarea placeholder="Ask the agent something..." />
        </PromptInputBody>
        <PromptInputFooter>
          <div />
          <PromptInputSubmit status={stream.isLoading ? "streaming" : "ready"} />
        </PromptInputFooter>
      </PromptInput>
    </main>
  );
}
