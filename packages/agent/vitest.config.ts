import { defineConfig } from "vitest/config";

// Load the repo's .env (API keys, LANGSMITH_TRACING, LANGSMITH_ENDPOINT) before tests import the agent.
try {
  process.loadEnvFile("../../.env");
} catch {
  // CI or shells that already export the env vars do not need a .env file.
}

export default defineConfig({
  test: {
    include: ["evals/**/*.eval.ts"],
    reporters: ["langsmith/vitest/reporter"],
    testTimeout: 120_000,
  },
});

