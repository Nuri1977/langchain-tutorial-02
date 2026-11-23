import { tool } from "langchain";
import * as z from "zod";

// A demo email tool: it never sends anything, it only reports what it would send.
// The agent must ask before using it (interruptOn in agent.ts).
export const sendEmail = tool(
  ({ to, subject, body }) => {
    console.log(`email (demo, not sent) to ${to}: ${subject}\n${body}`);
    return `Email to ${to} with subject "${subject}" was handed to the outbox (demo: nothing was sent).`;
  },
  {
    name: "send_email",
    description: "Send an email. Use only when the user asks you to send one.",
    schema: z.object({
      to: z.string().describe("Recipient email address"),
      subject: z.string(),
      body: z.string(),
    }),
  },
);
