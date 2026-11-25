import {
  modelCallLimitMiddleware,
  modelFallbackMiddleware,
  toolCallLimitMiddleware,
  toolRetryMiddleware,
} from "langchain";

// Hard caps on model calls: per run (one message and its answer) and per thread.
// At the limit the run ends with a short message, instead of looping on.
export const modelCallLimit = modelCallLimitMiddleware({ runLimit: 15, threadLimit: 100, exitBehavior: "end" });

// One docs search adds about 11,000 tokens. At most two per run: a third call ends the run with a
// short message. ("continue", the default, blocks the call but lets the model go on.)
export const docsSearchLimit = toolCallLimitMiddleware({
  toolName: "docs_search_docs_by_lang_chain",
  runLimit: 2,
  exitBehavior: "end",
});

// The docs tools go over the network and fail now and then: try a failed call twice more.
export const docsToolRetry = toolRetryMiddleware({
  tools: ["docs_search_docs_by_lang_chain", "docs_query_docs_filesystem_docs_by_lang_chain"],
  maxRetries: 2,
});

// When the model still fails after its retries ("high demand"), try these models, in order.
export const modelFallback = modelFallbackMiddleware("google:gemini-3.1-flash-lite", "google:gemini-2.5-flash-lite");
