import js from "@eslint/js";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";

export default [
  { ignores: ["dist"] },
  js.configs.recommended,
  reactHooks.configs.flat.recommended,
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: {
        window: "readonly", document: "readonly", console: "readonly",
        localStorage: "readonly", sessionStorage: "readonly", fetch: "readonly",
        setTimeout: "readonly", clearTimeout: "readonly",
        setInterval: "readonly", clearInterval: "readonly",
        URL: "readonly", URLSearchParams: "readonly", FormData: "readonly",
        alert: "readonly", confirm: "readonly", navigator: "readonly",
        location: "readonly", history: "readonly", matchMedia: "readonly",
        IntersectionObserver: "readonly", ResizeObserver: "readonly",
        requestAnimationFrame: "readonly", cancelAnimationFrame: "readonly",
        Event: "readonly", CustomEvent: "readonly", HTMLElement: "readonly",
        FileReader: "readonly", Blob: "readonly", process: "readonly",
      },
    },
    plugins: {
      "react-refresh": reactRefresh,
    },
    rules: {
      "no-undef": "error",
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
    },
  },
];
