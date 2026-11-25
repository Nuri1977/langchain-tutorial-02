import type { FilesystemPermission } from "deepagents";

// Rules for the built-in file tools: ls, read_file, glob and grep read; write_file and edit_file write.
// The first rule that matches both the operation and the path wins. No match means allowed.
export const permissions: FilesystemPermission[] = [
  // Finished files are read-only. This specific rule must come before the broader allow below.
  { operations: ["write"], paths: ["/workspace/final/**"], mode: "deny" },
  // The workspace is where the agent may write.
  { operations: ["write"], paths: ["/workspace/**"], mode: "allow" },
  // The agent may update its long-term memory.
  { operations: ["write"], paths: ["/memories/**"], mode: "allow" },
  // Everywhere else, no writes.
  { operations: ["write"], paths: ["/**"], mode: "deny" },
];
