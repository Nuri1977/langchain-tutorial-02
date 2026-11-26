import { fileURLToPath } from "node:url";
import { createDeepAgent, LocalShellBackend } from "deepagents";
import { modelRetryMiddleware } from "langchain";

import { modelPicker } from "./model-picker";

const model = process.env.AGENT_MODEL;
if (!model) {
  throw new Error('AGENT_MODEL is not set. Add it to .env, for example AGENT_MODEL="provider:model-name".');
}

// Local demo folder for the sandbox. In production, swap LocalShellBackend for a real isolated
// sandbox such as LangSmithSandbox, Daytona or Modal — the agent and IDE stay the same.
const sandboxDir = fileURLToPath(new URL("../.sandbox", import.meta.url));

// inheritEnv is false by default: API keys from .env are never passed to shell commands.
const sandbox = new LocalShellBackend({
  rootDir: sandboxDir,
  virtualMode: true,
  timeout: 30,
  env: { PATH: process.env.PATH ?? "" },
});
await sandbox.initialize();

// A sandbox backend adds the execute tool alongside ls, read_file, write_file and edit_file.
export const coder = createDeepAgent({
  model,
  backend: sandbox,
  middleware: [modelRetryMiddleware({ maxRetries: 2 }), modelPicker],
  systemPrompt:
    "You are a TypeScript and Node.js coding assistant working inside a sandbox folder. " +
    "Write small, clean files in the root of the sandbox and run them with the execute tool to verify your output.",
});

