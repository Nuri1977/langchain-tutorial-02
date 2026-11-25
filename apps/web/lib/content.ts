import type { Message } from "@langchain/langgraph-sdk";
import type { FileUIPart } from "ai";

// The chat input gives us the text, plus each attached file as a data URL. A model wants content
// blocks: the text, then an image or file block per attachment, with base64 data and a MIME type.
export function toContent(text: string, files: FileUIPart[]): Message["content"] {
  if (!files.length) return text;
  const blocks = [
    { type: "text", text },
    ...files.map((file) => ({
      type: file.mediaType.startsWith("image/") ? "image" : "file",
      // The data block shape @langchain/google 0.2.17 converts. The newer { data, mimeType } shape
      // from the docs reached Gemini unconverted and was rejected (25 Nov 2026).
      source_type: "base64",
      data: file.url.slice(file.url.indexOf(",") + 1),
      mime_type: file.mediaType,
    })),
  ];
  // The SDK's message type lists only text and image_url blocks; data blocks work all the same.
  return blocks as unknown as Message["content"];
}
