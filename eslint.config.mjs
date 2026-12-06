import globals from "globals"
import js from "@eslint/js"
import astro from "eslint-plugin-astro"
import typescript from "@typescript-eslint/eslint-plugin"
import parser from "@typescript-eslint/parser"

const overrides = {
  "@typescript-eslint/no-unused-vars": [
    "error",
    {
      varsIgnorePattern: "^_",
      argsIgnorePattern: "^_",
      caughtErrors: "none",
      ignoreRestSiblings: true,
    },
  ],
}

const rules = {
  ...js.configs.recommended.rules,
  ...typescript.configs.recommended.rules,
  ...overrides,
}

export default [
  {
    ignores: ["dist/**", "public/**", ".astro/**"],
  },
  {
    files: ["**/*.{js,mjs,cjs,ts}"],
    languageOptions: {
      parser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
      },
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      "@typescript-eslint": typescript,
    },
    rules,
  },
  ...astro.configs.recommended,
  {
    files: ["**/*.astro"],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      "@typescript-eslint": typescript,
    },
    rules,
  },
  {
    // TypeScript checks names itself; no-undef only misreads type references.
    files: ["**/*.ts", "**/*.astro"],
    rules: {
      "no-undef": "off",
    },
  },
]
