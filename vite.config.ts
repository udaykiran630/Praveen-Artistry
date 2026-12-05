import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import type { Plugin } from "vite";
import fs from "node:fs";
import path from "node:path";

const isVercel = Boolean(process.env["VERCEL"]);
const preset = isVercel ? "vercel" : process.env["NITRO_PRESET"];

function cleanDistForStaticHost(): Plugin {
  return {
    name: "clean-dist-static-host",
    closeBundle() {
      if (isVercel) return;
      const distServer = path.resolve("dist/server");
      if (fs.existsSync(distServer)) {
        fs.rmSync(distServer, { recursive: true, force: true });
      }
      // Ensure dist/index.html exists as fallback if _shell.html was emitted
      const indexHtml = path.resolve("dist/index.html");
      const shellHtml = path.resolve("dist/_shell.html");
      if (!fs.existsSync(indexHtml) && fs.existsSync(shellHtml)) {
        fs.copyFileSync(shellHtml, indexHtml);
      }
    },
  };
}

export default defineConfig({
  plugins: [cleanDistForStaticHost()],
  nitro: {
    ...(preset ? { preset } : {}),
    ...(!isVercel
      ? {
          output: {
            dir: ".output",
            publicDir: "dist",
            serverDir: ".output/server",
          },
        }
      : {}),
  },
  tanstackStart: {
    ...(!isVercel
      ? {
          prerender: {
            enabled: true,
            autoStaticPathsDiscovery: true,
            crawlLinks: true,
          },
        }
      : {}),
    server: { entry: "server" },
  },
});
