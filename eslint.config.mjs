import unicorn from "eslint-plugin-unicorn"
import prettier from "eslint-config-prettier"
import pluginImport from "eslint-plugin-import"
import boundaries from "eslint-plugin-boundaries"
import withNuxt from "./.nuxt/eslint.config.mjs"

export default withNuxt(
  prettier,
  {
    plugins: { unicorn, boundaries, pluginImport },
    languageOptions: {
      parserOptions: {
        ecmaVersion: "latest",
        ecmaFeatures: {
          jsx: false,
          tsx: false
        }
      }
    },
    rules: {
      "import/order": "error",
      "import/no-duplicates": "off",
      "vue/attributes-order": "error",
      "vue/require-default-prop": "off",
      "vue/no-multiple-template-root": "off",
      "unicorn/prevent-abbreviations": "off",
      "@typescript-eslint/unified-signatures": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-empty-object-type": "off",
      "@typescript-eslint/no-unused-expressions": "off",
      "@typescript-eslint/no-unsafe-function-type": "off",
      "@typescript-eslint/consistent-type-imports": "off",
      "@typescript-eslint/no-non-null-asserted-optional-chain": "off",
      "vue/component-name-in-template-casing": ["error", "kebab-case"],
      "unicorn/filename-case": ["error", { case: "kebabCase" }]
    }
  },
  {
    ignores: [".nitro", ".nuxt", ".output", "node_modules", "public", "**/pages/**/*", "tsconfig.json"]
  }
)
