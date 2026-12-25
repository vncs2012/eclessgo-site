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
    // Copies of the repository created by coding tools.
    ".claude/**",
    // CommonJS test harness and its compiled output (tests/r29a).
    "tests/r29a/.build/**",
    "tests/**/*.cjs",
  ]),
]);

export default eslintConfig;
