import { CheckCircle2Icon, CircleIcon, LoaderIcon } from "lucide-react";

import { cn } from "@/lib/utils";

// One entry of the agent's to-do list, as written by the write_todos tool.
type Todo = { content: string; status: "pending" | "in_progress" | "completed" };

const ICONS = {
  pending: <CircleIcon className="size-4 text-muted-foreground" />,
  in_progress: <LoaderIcon className="size-4 animate-spin text-blue-600" />,
  completed: <CheckCircle2Icon className="size-4 text-green-600" />,
};

// The agent's plan, live: it updates every time the agent calls write_todos.
export function PlanPanel({ todos }: { todos: Todo[] }) {
  const done = todos.filter((t) => t.status === "completed").length;

  return (
    <section className="flex flex-col gap-2 text-sm">
      <h2 className="font-medium">
        Plan <span className="text-muted-foreground">{done}/{todos.length}</span>
      </h2>
      <ul className="flex flex-col gap-2">
        {todos.map((todo, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="mt-0.5">{ICONS[todo.status]}</span>
            <span className={cn(todo.status === "completed" && "text-muted-foreground line-through")}>
              {todo.content}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
