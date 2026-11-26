// Where the LangSmith Agent Server lives. Locally this is langgraphjs dev on port 2024;
// in production set NEXT_PUBLIC_API_URL in Vercel to your deployed Agent Server URL.
export const AGENT_API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:2024";

