import type { AssembledToolCall } from "@langchain/react";

import {
  Tool,
  ToolContent,
  ToolHeader,
  ToolInput,
  ToolOutput,
} from "@/components/ai-elements/tool";

// useStream's tool-call status, mapped to the states AI Elements knows.
// "incomplete" (no result, and the run has stopped) is not in the docs' list yet.
const STATES = {
  running: "input-available",
  finished: "output-available",
  error: "output-error",
  incomplete: "input-streaming",
} as const;

// One collapsible card per tool call: name, status, input, and the start of the output.
export function ToolCard({ call }: { call: AssembledToolCall }) {
  const output =
    typeof call.output === "string" ? call.output : JSON.stringify(call.output, null, 2);

  return (
    <Tool>
      <ToolHeader type="dynamic-tool" toolName={call.name} state={STATES[call.status]} />
      <ToolContent>
        <ToolInput input={call.input} />
        <ToolOutput output={output?.slice(0, 600)} errorText={call.error} />
      </ToolContent>
    </Tool>
  );
}
