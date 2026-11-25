import { useEffect } from "react";
import type { Client } from "@langchain/langgraph-sdk";

// An async subagent wakes the agent with a run the browser did not start, so useStream does not
// see it. While the chat is idle, look for a running run on this thread every few seconds; wait for
// it to finish, then call onWake, which reloads the thread.
export function useWakeUps(client: Client, threadId: string | null, isLoading: boolean, onWake: () => void) {
  useEffect(() => {
    if (!threadId || isLoading) return;
    let waiting = false;
    const timer = setInterval(async () => {
      if (waiting) return;
      waiting = true;
      try {
        const [run] = await client.runs.list(threadId, { status: "running", limit: 1 });
        if (!run) return;
        await client.runs.join(threadId, run.run_id);
        onWake();
      } catch {
        // The server was busy or restarting: try again on the next tick.
      } finally {
        waiting = false;
      }
    }, 3000);
    return () => clearInterval(timer);
  }, [client, threadId, isLoading, onWake]);
}
