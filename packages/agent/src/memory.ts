import { fileURLToPath } from "node:url";
import { CompositeBackend, FilesystemBackend, StateBackend, StoreBackend } from "deepagents";

// The skills folder of this package, on disk, in the repo.
const skillsDir = fileURLToPath(new URL("../skills", import.meta.url));

// Where the agent's files go. Paths under /memories/ are routed to the Store, scoped to the
// authenticated user; /skills/ is a folder on disk; all other paths stay in the thread's state.
export const backend = new CompositeBackend(new StateBackend(), {
  // Per-user namespace from custom auth (langgraph_auth_user), falling back to "anonymous" in evals.
  "/memories/": new StoreBackend({
    namespace: ({ config }) => {
      const authUser = config?.configurable?.langgraph_auth_user as { identity?: string } | undefined;
      return ["memories", authUser?.identity ?? "anonymous"];
    },
  }),
  // Skills are read from disk. virtualMode keeps every path inside skillsDir.
  "/skills/": new FilesystemBackend({ rootDir: skillsDir, virtualMode: true }),
});
