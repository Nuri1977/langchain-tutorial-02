import type { BaseMessage } from "@langchain/core/messages";
import { FileTextIcon } from "lucide-react";

// What the user sent: the text, a thumbnail per image, and a chip per other file.
export function UserContent({ message }: { message: BaseMessage }) {
  const blocks = Array.isArray(message.content) ? message.content : [];
  return (
    <div className="flex flex-col gap-2">
      {message.text}
      {blocks.map((block, i) => {
        // Data blocks, as lib/content.ts builds them: base64 data and a MIME type.
        const { type, data, mime_type } = block as { type: string; data?: string; mime_type?: string };
        if (type === "image" && data) {
          // eslint-disable-next-line @next/next/no-img-element
          return <img key={i} src={`data:${mime_type};base64,${data}`} alt="" className="max-h-40 w-fit rounded-md" />;
        }
        if (type === "file") {
          return (
            <span key={i} className="flex items-center gap-1 text-xs">
              <FileTextIcon className="size-3.5" /> {mime_type}
            </span>
          );
        }
        return null;
      })}
    </div>
  );
}
