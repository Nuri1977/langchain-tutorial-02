import {
  modelCallLimitMiddleware,
  modelFallbackMiddleware,
  toolCallLimitMiddleware,
  modelRetryMiddleware,
  toolRetryMiddleware,
} from "langchain";

// Hard caps on model calls: per run (one message and its answer) and per thread.
// At the limit the run ends with a short message, instead of looping on.
export const modelCallLimit = modelCallLimitMiddleware({ runLimit: 15, threadLimit: 100, exitBehavior: "end" });

// One docs search adds about 11,000 tokens. Deep research (ep-25) needs several per run: at most
// eight, then the run ends with a short message. ("continue" blocks the call but goes on.)
export const docsSearchLimit = toolCallLimitMiddleware({
  toolName: "docs_search_docs_by_lang_chain",
  runLimit: 8,
  exitBehavior: "end",
});

// The docs tools go over the network and fail now and then: try a failed call twice more.
export const docsToolRetry = toolRetryMiddleware({
  tools: ["docs_search_docs_by_lang_chain", "docs_query_docs_filesystem_docs_by_lang_chain"],
  maxRetries: 2,
});

// When the model still fails after its retries ("high demand"), try these models, in order.
export const modelFallback = modelFallbackMiddleware("google:gemini-3.1-flash-lite", "google:gemini-2.5-flash-lite");

// Subagents get none of the main agent's middleware: give them the same fallback and retries.
export const subagentGuards = [modelFallback, modelRetryMiddleware({ maxRetries: 2, onFailure: "error" })];
