import globals from "globals";
import tseslint from "typescript-eslint";
import eslintConfigPrettier from "eslint-config-prettier";

/** @type {import('eslint').Linter.Config[]} */
export default [
    { files: ["**/*.{js,mjs,cjs,ts}"] },
    { languageOptions: { globals: { ...globals.browser, ...globals.node } } },
    ...tseslint.configs.recommended,
    eslintConfigPrettier,
    {
        rules: {
            "space-infix-ops": "error", // enforce spacing around operators
            "no-trailing-spaces": "error", // disallow trailing whitespace at the end of lines
            semi: true, // require semicolons
        },
    },
    {
        extends: [
            "eslint:recommended", // activate eslint core rules
            "plugin:prettier/recommended", // ativate eslint-plugin-prettier
        ],
    },
];
