import { agent, MODEL_ID } from "./agent";

if (!process.env.GOOGLE_API_KEY) {
  console.error("GOOGLE_API_KEY is not set. Copy .env.example to .env at the repo root and add your Gemini key.");
  process.exit(1);
}

const question =
  process.argv.slice(2).join(" ") ||
  "What time is it in Oslo and in Tokyo right now? Then list the tools you have.";

console.log(`model: ${MODEL_ID}\nuser:  ${question}\n`);

const result = await agent.invoke({
  messages: [{ role: "user", content: question }],
});

for (const message of result.messages) {
  const type = message.getType();
  if (type === "tool") console.log(`tool:  ${message.name} -> ${message.text}`);
}

console.log(`\nagent: ${result.messages.at(-1)?.text}`);
