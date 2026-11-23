import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // AI Elements components are vendored from the registry (ep-02, ep-05). Their code-block.tsx
    // trips the React Compiler "refs during render" rule; keep them as shipped, so updates stay diffable.
    "components/ai-elements/**",
  ]),
]);

export default eslintConfig;
