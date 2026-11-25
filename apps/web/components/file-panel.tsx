"use client";

import { useState } from "react";
import { FileTextIcon } from "lucide-react";

import { MessageResponse } from "@/components/ai-elements/message";
import { cn } from "@/lib/utils";

// A file in the agent's virtual filesystem (StateBackend): text content plus timestamps.
// Older checkpoints store content as an array of lines.
export type FileData = { content: string | string[]; modified_at?: string };

function text(file: FileData) {
  return Array.isArray(file.content) ? file.content.join("\n") : file.content;
}

// The files the agent wrote in this thread, from stream.values.files.
export function FilePanel({ files }: { files: Record<string, FileData> }) {
  const paths = Object.keys(files).sort();
  const [selected, setSelected] = useState<string | null>(null);
  const open = selected && files[selected] ? selected : paths[0];

  return (
    <section className="flex min-h-0 flex-col gap-2 text-sm">
      <h2 className="font-medium">Files</h2>
      <ul className="flex flex-col gap-1">
        {paths.map((path) => (
          <li key={path}>
            <button
              onClick={() => setSelected(path)}
              className={cn("flex w-full items-center gap-2 rounded-md px-2 py-1 text-left font-mono text-xs hover:bg-muted", path === open && "bg-muted")}
            >
              <FileTextIcon className="size-3.5 shrink-0" />
              {path}
            </button>
          </li>
        ))}
      </ul>
      {open && (
        <div className="min-h-0 flex-1 overflow-y-auto rounded-md bg-muted/50 p-3">
          {open.endsWith(".svg") ? (
            // An SVG the agent wrote is drawn as an image. Inside <img>, an SVG cannot run scripts.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(text(files[open]))}`} alt={open} className="w-full" />
          ) : (
            <MessageResponse>{text(files[open])}</MessageResponse>
          )}
        </div>
      )}
    </section>
  );
}
