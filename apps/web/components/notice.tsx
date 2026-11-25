import { getNotificationMetadata, type BaseMessage } from "@langchain/core/messages";
import { BellIcon } from "lucide-react";

// The fixed first line of every task notification (deepagents 1.17.0).
const NOTE = "An async subagent task you started has an update.";

// A background task's update arrives as a human message with notification metadata. One that arrives
// while a run is streaming reached the browser without that metadata, so we also check its text.
export function isTaskNotification(message: BaseMessage) {
  return getNotificationMetadata(message)?.source === "async_subagent" || message.text.startsWith(NOTE);
}

// It is not from the user, so show it as a small notice instead of a chat bubble. The agent name and
// status come from the metadata, or else from the <agent-name> and <status> tags in its text.
export function Notice({ message }: { message: BaseMessage }) {
  const event = getNotificationMetadata(message)?.data as { agent_name?: string; status?: string } | undefined;
  const name = event?.agent_name ?? message.text.match(/<agent-name>(.*?)<\/agent-name>/)?.[1];
  const status = event?.status ?? message.text.match(/<status>(.*?)<\/status>/)?.[1];
  return (
    <p className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
      <BellIcon className="size-3.5" />
      Background task {name ?? ""}: {status ?? "update"}
    </p>
  );
}
