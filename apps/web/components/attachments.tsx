"use client";

import { PaperclipIcon, XIcon } from "lucide-react";

import { PromptInputButton, usePromptInputAttachments } from "@/components/ai-elements/prompt-input";

// A paperclip that opens the file picker of the prompt input.
export function AttachButton() {
  const attachments = usePromptInputAttachments();
  return (
    <PromptInputButton onClick={attachments.openFileDialog} aria-label="Attach files">
      <PaperclipIcon className="size-4" />
    </PromptInputButton>
  );
}

// One chip per attached file, with a button to remove it before sending.
export function AttachmentChips() {
  const attachments = usePromptInputAttachments();
  if (!attachments.files.length) return null;
  return (
    <div className="flex w-full flex-wrap gap-2">
      {attachments.files.map((file) => (
        <span key={file.id} className="flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-xs">
          {file.filename}
          <button type="button" onClick={() => attachments.remove(file.id)} aria-label={`Remove ${file.filename}`}>
            <XIcon className="size-3" />
          </button>
        </span>
      ))}
    </div>
  );
}
