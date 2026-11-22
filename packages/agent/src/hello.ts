import { agent } from "./agent";

const question =
  process.argv.slice(2).join(" ") ||
  "What time is it in Oslo and in Tokyo right now? Then list the tools you have.";

console.log(`user:  ${question}\n`);

const result = await agent.invoke({
  messages: [{ role: "user", content: question }],
});

for (const message of result.messages) {
  const type = message.getType();
  if (type === "tool") console.log(`tool:  ${message.name} -> ${message.text}`);
}

console.log(`\nagent: ${result.messages.at(-1)?.text}`);
