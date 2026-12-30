// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://www.roeybiran.com",
  integrations: [sitemap()],
  compressHTML: true,
  vite: {
    css: {
      transformer: "lightningcss",
    },
  },
});