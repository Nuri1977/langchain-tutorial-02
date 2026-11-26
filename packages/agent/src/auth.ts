import { Auth, HTTPException } from "@langchain/langgraph-sdk/auth";

// Demo bearer tokens for local multi-user testing.
// In production, verify a signed JWT from your identity provider (Auth0, Clerk, Supabase).
const USERS: Record<string, { identity: string; display_name: string }> = {
  "demo-alice": { identity: "alice", display_name: "Alice" },
  "demo-bob": { identity: "bob", display_name: "Bob" },
};

export const auth = new Auth()
  .authenticate(async (request: Request) => {
    const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
    const user = token ? USERS[token] : undefined;
    if (!user) throw new HTTPException(401, { message: "Sign in with a valid token." });
    return { ...user, permissions: [] };
  })
  // Tag every new thread (including ones created implicitly by create_run) with its owner.
  .on(["threads:create", "threads:create_run"], ({ value, user }) => {
    value.metadata = { ...value.metadata, owner: user.identity };
    return { owner: user.identity };
  })
  .on(["threads:read", "threads:update", "threads:delete", "threads:search"], ({ user }) => ({
    owner: user.identity,
  }))
  // Scope Store reads and writes so users can only touch their own memory namespace.
  .on("store", ({ value, user }) => {
    const ns = "namespace" in value ? value.namespace : undefined;
    if (ns && ns[0] === "memories" && ns[1] !== user.identity) {
      throw new HTTPException(403, { message: "Forbidden store namespace." });
    }
    return true;
  });

