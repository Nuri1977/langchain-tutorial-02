import { dynamicSystemPromptMiddleware } from "langchain";

import { PERSONAS } from "./prompts";

// Appends the persona picked in the chat (sent as config.configurable.persona)
// to the system prompt, right before each model call.
export const personaPrompt = dynamicSystemPromptMiddleware((_state, runtime) => {
  const persona = runtime.configurable?.persona === "teacher" ? "teacher" : "concise";
  return `\n\n${PERSONAS[persona]}`;
});
