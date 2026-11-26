import { AIMessageChunk } from "@langchain/core/messages";

// Alternative architecture: run the Deep Agent directly inside a Next.js Route Handler.
// No separate Agent Server process, at the cost of serverless timeouts and no background runs.
export async function POST(request: Request) {
  try {
    process.loadEnvFile("../../.env");
  } catch {
    // On Vercel, environment variables are already injected into process.env.
  }

  const { prompt } = (await request.json()) as { prompt: string };
  const { agent } = await import("@repo/agent");

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      try {
        const events = await agent.stream(
          { messages: [{ role: "user", content: prompt }] },
          { streamMode: "messages" },
        );
        for await (const [chunk, meta] of events) {
          if (meta?.langgraph_node !== "model_request") continue;
          if (AIMessageChunk.isInstance(chunk) && chunk.text) {
            controller.enqueue(encoder.encode(chunk.text));
          }
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        controller.enqueue(encoder.encode(`\n\nError: ${msg}`));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}

