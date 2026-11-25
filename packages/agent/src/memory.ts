import { CompositeBackend, StateBackend, StoreBackend } from "deepagents";

// Where the agent's files go. Paths under /memories/ are routed to the Store, which outlives
// every thread; all other paths stay in the thread's state, as before.
export const backend = new CompositeBackend(new StateBackend(), {
  // One agent, one namespace: every thread reads and writes the same memory files.
  "/memories/": new StoreBackend({ namespace: ["memories"] }),
});
