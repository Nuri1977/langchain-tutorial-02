import { createMiddleware, initChatModel } from "langchain";

import { MODELS } from "./models";

const models = new Map<string, Awaited<ReturnType<typeof initChatModel>>>();

// Swaps the model on every model call, to the one picked in the chat.
export const modelPicker = createMiddleware({
  name: "ModelPicker",
  wrapModelCall: async (request, handler) => {
    // useStream sends run settings as config.configurable (its submit has no context option).
    const picked = request.runtime.configurable?.model;
    // Only models from the list: a browser can send any string, so never trust it as is.
    const id = MODELS.find((m) => m.id === picked)?.id;
    console.log(`model: ${id ?? process.env.AGENT_MODEL}`);
    if (!id || id === process.env.AGENT_MODEL) return handler(request);

    let model = models.get(id);
    if (!model) {
      model = await initChatModel(id);
      models.set(id, model);
    }
    return handler({ ...request, model });
  },
});
