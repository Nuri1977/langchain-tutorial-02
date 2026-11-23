"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

// What the agent wants to do. The interrupt's value is { actionRequests, reviewConfigs }.
type ActionRequest = { name: string; args: Record<string, unknown> };
export type HITLRequest = { actionRequests: ActionRequest[] };
export type Decision =
  | { type: "approve" }
  | { type: "reject"; message: string }
  | { type: "edit"; editedAction: ActionRequest };

// Shows one pending tool call and sends back one decision: approve, edit the body, or reject.
export function ApprovalCard({
  action,
  onDecide,
}: {
  action: ActionRequest;
  onDecide: (decision: Decision) => void;
}) {
  const [body, setBody] = useState(String(action.args.body ?? ""));

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-amber-500/50 bg-amber-500/5 p-4 text-sm">
      <p className="font-medium">
        The agent wants to run <code>{action.name}</code>
      </p>
      <pre className="overflow-x-auto rounded-md bg-muted p-2 text-xs">
        {JSON.stringify({ ...action.args, body: undefined }, null, 2)}
      </pre>
      <Textarea value={body} onChange={(e) => setBody(e.target.value)} rows={5} />
      <div className="flex gap-2">
        <Button
          onClick={() =>
            onDecide(
              body === action.args.body
                ? { type: "approve" }
                : { type: "edit", editedAction: { name: action.name, args: { ...action.args, body } } },
            )
          }
        >
          Approve
        </Button>
        <Button
          variant="outline"
          onClick={() => onDecide({ type: "reject", message: "The user rejected this email. Do not send it." })}
        >
          Reject
        </Button>
      </div>
    </div>
  );
}
