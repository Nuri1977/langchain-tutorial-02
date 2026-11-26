import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

// Reads the agent's local sandbox folder. With a remote sandbox (LangSmithSandbox),
// expose the same JSON shape from langgraph.json's http.app using sandbox.ls and downloadFiles.
const SANDBOX_DIR = path.resolve(process.cwd(), "../../packages/agent/.sandbox");

async function readTree(dir: string, prefix = ""): Promise<{ path: string; content: string }[]> {
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  const files: { path: string; content: string }[] = [];
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    const rel = `${prefix}/${entry.name}`;
    if (entry.isDirectory()) {
      files.push(...(await readTree(full, rel)));
    } else if (entry.isFile()) {
      const content = await fs.readFile(full, "utf8").catch(() => "(binary file)");
      files.push({ path: rel, content });
    }
  }
  return files;
}

export async function GET() {
  return NextResponse.json({ files: await readTree(SANDBOX_DIR) });
}
