// The models the chat can pick from: four small, fast Gemini models that all run on a
// free-tier Google key. Any LangChain "provider:model-name" string works here.
export const MODELS = [
  { id: "google:gemini-3.6-flash", label: "Gemini 3.6 Flash" },
  { id: "google:gemini-3.5-flash", label: "Gemini 3.5 Flash" },
  { id: "google:gemini-3.5-flash-lite", label: "Gemini 3.5 Flash-Lite" },
  { id: "google:gemini-3-flash-preview", label: "Gemini 3 Flash Preview" },
] as const;
