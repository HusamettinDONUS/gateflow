import js from "@eslint/js";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import eslintConfigPrettier from "eslint-config-prettier";
import boundaries from "eslint-plugin-boundaries";
import tseslint from "typescript-eslint";

const scopedNextConfigs = [...nextCoreWebVitals, ...nextTypescript].map(
  (config) => ({
    ...config,
    files: config.files ?? ["apps/web/**/*.{js,jsx,ts,tsx,mjs}"],
  }),
);

const scopedPackageTsConfigs = tseslint.configs.recommended.map((config) => ({
  ...config,
  files: ["packages/**/*.ts"],
}));

const eslintConfig = [
  {
    ignores: [
      "**/node_modules/**",
      "**/.next/**",
      "**/.turbo/**",
      "**/dist/**",
      "**/out/**",
      "**/coverage/**",
      "apps/web/next-env.d.ts",
    ],
  },
  {
    ...js.configs.recommended,
    files: ["*.mjs", "apps/web/*.mjs"],
  },
  ...scopedNextConfigs,
  {
    files: ["apps/web/**/*.{js,jsx,ts,tsx,mjs}"],
    settings: {
      next: {
        rootDir: "apps/web/",
      },
    },
  },
  ...scopedPackageTsConfigs,
  {
    files: ["apps/web/src/**/*.{ts,tsx}", "packages/*/src/**/*.ts"],
    plugins: {
      boundaries,
    },
    settings: {
      "boundaries/root-path": import.meta.dirname,
      "boundaries/elements": [
        {
          type: "feature",
          pattern: "apps/web/src/features/*",
          capture: ["featureName"],
        },
        {
          type: "ui",
          pattern: "apps/web/src/components/**",
        },
        {
          type: "server",
          pattern: "apps/web/src/server/**",
        },
        {
          type: "domain",
          pattern: "packages/domain/src/**",
        },
        {
          type: "contracts",
          pattern: "packages/contracts/src/**",
        },
      ],
      "import/resolver": {
        typescript: {
          alwaysTryTypes: true,
          project: [
            "apps/web/tsconfig.json",
            "packages/contracts/tsconfig.json",
            "packages/domain/tsconfig.json",
          ],
        },
      },
    },
    rules: {
      "boundaries/dependencies": [
        "error",
        {
          default: "allow",
          policies: [
            {
              from: { element: { type: "feature" } },
              disallow: { to: { element: { type: "feature" } } },
              message:
                "Cross-feature imports are not allowed between features.",
            },
            {
              from: { element: { type: "feature" } },
              allow: {
                to: {
                  element: {
                    type: "feature",
                    captured: {
                      featureName: "{{ from.element.captured.featureName }}",
                    },
                  },
                },
              },
            },
            {
              from: { element: { type: ["ui", "feature"] } },
              disallow: { to: { element: { type: "server" } } },
              message:
                "UI components and features cannot import from src/server/**.",
            },
            {
              from: { element: { type: "ui" } },
              disallow: { to: { element: { type: "feature" } } },
              message: "Shared UI components cannot import feature modules.",
            },
            {
              from: { element: { type: "domain" } },
              disallow: {
                to: {
                  element: {
                    type: ["contracts", "ui", "feature", "server"],
                  },
                },
              },
              message:
                "packages/domain must remain pure and framework-independent.",
            },
          ],
        },
      ],
    },
  },
  eslintConfigPrettier,
];

export default eslintConfig;
