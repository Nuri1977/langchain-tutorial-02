"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Client } from "@langchain/langgraph-sdk";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ThreadSummary = { id: string; title: string };

// A thread's title is its first message. Content is a string or a list of content blocks.
function titleOf(values: unknown) {
  const content = (values as { messages?: { content?: unknown }[] })?.messages?.[0]?.content;
  if (typeof content === "string") return content;
  if (Array.isArray(content)) return content.find((b) => b?.type === "text")?.text ?? "Untitled";
  return "Untitled";
}

// The 20 most recent threads on the Agent Server, newest first. Each one is a link
// to /chat?thread=<id>, so a thread survives a reload and can be bookmarked.
export function ThreadList({
  client,
  activeId,
  refreshKey,
}: {
  client: Client;
  activeId: string | null;
  refreshKey: unknown;
}) {
  const [threads, setThreads] = useState<ThreadSummary[]>([]);

  useEffect(() => {
    // The search result has no messages, so read each thread's state for its title.
    async function load() {
      const found = await client.threads.search({ limit: 20, sortBy: "updated_at", sortOrder: "desc" });
      const states = await Promise.all(found.map((t) => client.threads.getState(t.thread_id)));
      setThreads(found.map((t, i) => ({ id: t.thread_id, title: titleOf(states[i].values) })));
    }
    load().catch(() => setThreads([]));
  }, [client, refreshKey]);

  return (
    <nav className="fixed inset-y-0 left-0 flex w-64 flex-col gap-1 overflow-y-auto border-r p-3 text-sm">
      <Button asChild variant="outline" size="sm" className="mb-2">
        <Link href="/chat">New chat</Link>
      </Button>
      {threads.map((t) => (
        <Link
          key={t.id}
          href={`/chat?thread=${t.id}`}
          className={cn(
            "truncate rounded-md px-2 py-1.5 hover:bg-muted",
            t.id === activeId && "bg-muted font-medium",
          )}
        >
          {t.title}
        </Link>
      ))}
    </nav>
  );
}
