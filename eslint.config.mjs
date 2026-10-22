import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: ["**/dist", "**/out-tsc", "**/.angular", "**/coverage"],
  },
  {
    files: ["**/*.{ts,tsx,cts,mts,js,jsx,cjs,mjs}"],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    rules: {},
  },
);
