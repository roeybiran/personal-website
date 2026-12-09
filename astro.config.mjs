// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://www.roeybiran.com",
  compressHTML: true,
  vite: {
    css: {
      transformer: "lightningcss",
    },
  },
});