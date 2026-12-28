// @ts-check
import { defineConfig } from "astro/config";

/**
 * Static builds keep strict trailing slashes. In dev, accept page URLs with or
 * without the slash so preview links like /dev/components/programs-section/hero/2
 * open directly instead of hitting the dev server's 404.
 */
const devPreviewUrls = {
  name: "dev-preview-urls",
  hooks: {
    /** @param {{ command: string, updateConfig: (config: any) => void }} options */
    "astro:config:setup": ({ command, updateConfig }) => {
      if (command === "dev") updateConfig({ trailingSlash: "ignore" });
    },
  },
};

export default defineConfig({
  integrations: [devPreviewUrls],
  output: "static",
  compressHTML: false,
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  redirects: {
    "/program-bergulir/": "/arsip-program/",
  },
  // Allow sharing local previews through quick tunnels (Cloudflare / opentunnel).
  // Without allowedHosts, Vite blocks any host other than localhost (HTTP 403).
  // host: true also binds IPv4 — tunnels forward to 127.0.0.1, but the default
  // localhost binding is IPv6-only ([::1]).
  server: {
    host: true,
    allowedHosts: [".trycloudflare.com", ".opentunnel.xyz"],
  },
});
