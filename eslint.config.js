import globals from "globals";
import pluginJs from "@eslint/js";
import tseslint from "typescript-eslint";


/** @type {import('eslint').Linter.Config[]} */
export default [
  {ignores: ["dist/", ".wrangler/", "src/assets/vendor/"]},
  {files: ["**/*.{js,mjs,cjs,ts}", "bin/*"]},
  {languageOptions: { globals: globals.browser }},
  {
    files: ["bin/*", "utils/**", "*.{js,cjs}"],
    languageOptions: { globals: globals.node },
  },
  {files: ["*.cjs"], languageOptions: { sourceType: "commonjs" }},
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  {files: ["*.cjs"], rules: { "@typescript-eslint/no-require-imports": "off" }},
];
