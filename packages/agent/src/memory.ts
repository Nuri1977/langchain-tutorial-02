import { fileURLToPath } from "node:url";
import { CompositeBackend, FilesystemBackend, StateBackend, StoreBackend } from "deepagents";

// The skills folder of this package, on disk, in the repo.
const skillsDir = fileURLToPath(new URL("../skills", import.meta.url));

// Where the agent's files go. Paths under /memories/ are routed to the Store, which outlives
// every thread; /skills/ is a folder on disk; all other paths stay in the thread's state, as before.
export const backend = new CompositeBackend(new StateBackend(), {
  // One agent, one namespace: every thread reads and writes the same memory files.
  "/memories/": new StoreBackend({ namespace: ["memories"] }),
  // Skills are read from disk. virtualMode keeps every path inside skillsDir.
  "/skills/": new FilesystemBackend({ rootDir: skillsDir, virtualMode: true }),
});
