import type { BaseChatModel } from "@langchain/core/language_models/chat_models";
import { createSummarizationMiddleware } from "deepagents";

import { backend } from "./memory";
import { SUMMARIZE_AT } from "./models";

// Every deep agent already summarizes long conversations: at 85% of the model's context window,
// or at 170,000 tokens when the model has no profile (the newer Flash-Lite models have none yet).
// A middleware with the same name replaces the built-in one. This one starts much earlier,
// so we can watch it work.
const early = createSummarizationMiddleware({
  // Where the full conversation is saved before it is summarized: /conversation_history/.
  backend,
  // Summarize when a model call (system prompt, tool schemas and messages) passes this many tokens...
  trigger: { type: "tokens", value: SUMMARIZE_AT },
  // ...and keep only the last two messages word for word.
  keep: { type: "messages", value: 2 },
});

// The summary is written by the same model, and in deepagents 1.17.0 that call is not tagged,
// so its tokens would stream into the chat like an answer. The "nostream" tag keeps them out;
// the real model call below it gets the untagged model back.
export const summarization: typeof early = {
  ...early,
  wrapModelCall: (request, handler) => {
    const quiet = (request.model as BaseChatModel).withConfig({ tags: ["nostream"] });
    return early.wrapModelCall!({ ...request, model: quiet as unknown as BaseChatModel }, (inner) =>
      handler({ ...inner, model: request.model }),
    );
  },
};
