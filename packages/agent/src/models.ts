// The models the chat can pick from: four Gemini Flash-Lite models, the ones a free-tier
// Google key can run. Any LangChain "provider:model-name" string works here.
export const MODELS = [
  { id: "google:gemini-3.5-flash-lite", label: "Gemini 3.5 Flash-Lite" },
  { id: "google:gemini-3.1-flash-lite", label: "Gemini 3.1 Flash-Lite" },
  { id: "google:gemini-3.1-flash-lite-preview", label: "Gemini 3.1 Flash-Lite Preview" },
  { id: "google:gemini-2.5-flash-lite", label: "Gemini 2.5 Flash-Lite" },
] as const;

// Our summarization trigger, in tokens (see context.ts). The chat's token meter shows it too.
// Ep-13 used 10,000 to watch it work; a multi-step research run needs room to keep its plan.
export const SUMMARIZE_AT = 40_000;
