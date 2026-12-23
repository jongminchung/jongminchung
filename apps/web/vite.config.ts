import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import rsc from "@vitejs/plugin-rsc";
import { fumadocsMdx } from "fumadocs-mdx/vite";
import { nitro } from "nitro/vite";
import { defaultClientConditions, defaultServerConditions, defineConfig } from "vite-plus";

export default defineConfig(({ mode }) => ({
  oxc: { jsx: { runtime: "automatic" } },
  plugins: [
    fumadocsMdx({ index: { target: "default" } }),
    ...(mode === "test"
      ? []
      : [
          tailwindcss(),
          tanstackStart({ srcDirectory: "start", rsc: { enabled: true } }),
          rsc(),
          nitro({ compressPublicAssets: true }),
          react(),
        ]),
  ],
  resolve: { conditions: ["source", ...defaultClientConditions] },
  ssr: {
    external: ["@vercel/og"],
    noExternal: ["@jongminchung/ui"],
    resolve: { conditions: ["source", ...defaultServerConditions] },
  },
  server: { host: "0.0.0.0", allowedHosts: [".jamie.localhost"] },
  test: {
    include: ["**/*.test.{ts,tsx}"],
    exclude: [
      "**/node_modules/**",
      "**/.next/**",
      "**/.output/**",
      "**/.tmp-*/**",
      "**/.wxt/**",
      "tests/**",
      "**/*.e2e.test.*",
    ],
    testTimeout: 60000,
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov"],
      reportsDirectory: "../../coverage/web",
      exclude: [
        "**/*.test.*",
        "**/*.e2e.test.*",
        "**/*.d.ts",
        "**/fixtures/**",
        "**/__fixtures__/**",
        ".source/**",
        "app/**",
        "components/**",
        "content/**",
        "scripts/**",
        "source.config.ts",
        "mdx-components.tsx",
        "../../packages/**",
        "lib/content-repository.ts",
        "lib/fumadocs-source.ts",
        "lib/tech/search-server.ts",
        "**/generated/**",
      ],
      thresholds: { perFile: true, lines: 20, functions: 0 },
    },
  },
}));
