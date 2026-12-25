import { execFile } from "node:child_process";
import { resolve } from "node:path";
import { promisify } from "node:util";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import rsc from "@vitejs/plugin-rsc";
import { nitro } from "nitro/vite";
import { defaultClientConditions, defaultServerConditions, defineConfig } from "vite-plus";
import { pagesDir, prerender } from "./scripts/prerender.ts";

export default defineConfig(({ mode }) => ({
  oxc: { jsx: { runtime: "automatic" } },
  plugins: [
    ...(mode === "test"
      ? []
      : [
          {
            name: "markdown-content",
            configureServer(server: import("vite-plus").ViteDevServer) {
              let pending = Promise.resolve();
              server.watcher.on("all", (event, file) => {
                const relative = file.slice(server.config.root.length + 1);
                if (
                  !["change", "add", "unlink"].includes(event) ||
                  !file.startsWith(server.config.root + "/") ||
                  !(relative.startsWith("content/") || relative.startsWith("fixtures/reading/")) ||
                  !(file.endsWith(".md") || file.endsWith("/meta.json"))
                )
                  return;
                pending = pending
                  .then(async () => {
                    await promisify(execFile)(
                      process.execPath,
                      [
                        "--import",
                        "tsx",
                        "scripts/generate-content-index.ts",
                        "--incremental",
                        file,
                      ],
                      { cwd: server.config.root },
                    );
                    server.ws.send({ type: "full-reload" });
                  })
                  .catch((error: unknown) => server.config.logger.error(String(error)));
              });
            },
          },
          tailwindcss(),
          tanstackStart({ srcDirectory: "start", rsc: { enabled: true } }),
          rsc(),
          nitro({
            compressPublicAssets: true,
            serverAssets: [{ baseName: "pages", dir: pagesDir }],
            handlers: [
              {
                route: "/**",
                handler: resolve(import.meta.dirname, "start/static-middleware.ts"),
                middleware: true,
                env: "prod",
              },
            ],
            hooks: { "vite:compile:before": prerender },
          }),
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
        "markdown-components.tsx",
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
