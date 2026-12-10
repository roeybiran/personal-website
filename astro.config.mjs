// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://www.roeybiran.com",
  // Astro 7 defaults to "jsx", which drops whitespace between inline elements.
  compressHTML: true,
  vite: {
    css: {
      transformer: "lightningcss",
    },
  },
});