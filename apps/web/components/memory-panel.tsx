"use client";

import { useEffect, useState } from "react";
import { BrainIcon } from "lucide-react";
import type { Client } from "@langchain/langgraph-sdk";

import { MessageResponse } from "@/components/ai-elements/message";
import { Button } from "@/components/ui/button";

// The agent's long-term memory, read straight from the Store under the signed-in user's namespace.
const KEY = "/AGENTS.md";

// A first memory file, written by the app. After that, the agent keeps it up to date.
const STARTER = "# Memory\n\n## About the user\n\n- Nothing yet.\n";

export function MemoryPanel({
  client,
  userId,
  refreshKey,
}: {
  client: Client;
  userId: string;
  refreshKey: unknown;
}) {
  const namespace = ["memories", userId];
  // undefined while loading, null when there is no memory file yet.
  const [memory, setMemory] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    client.store
      .getItem(["memories", userId], KEY)
      .then((item) => setMemory(item ? String(item.value.content) : null))
      .catch(() => setMemory(null));
  }, [client, userId, refreshKey]);

  async function startMemory() {
    const now = new Date().toISOString();
    await client.store.putItem(namespace, KEY, { content: STARTER, mimeType: "text/markdown", created_at: now, modified_at: now });
    setMemory(STARTER);
  }

  return (
    <section className="flex flex-col gap-2 text-sm">
      <h2 className="flex items-center gap-2 font-medium">
        <BrainIcon className="size-4" /> Memory
      </h2>
      {memory === null && (
        <Button size="sm" variant="outline" onClick={startMemory}>
          Start a memory file
        </Button>
      )}
      {memory && (
        <div className="rounded-md bg-muted/50 p-3">
          <MessageResponse>{memory}</MessageResponse>
        </div>
      )}
    </section>
  );
}
