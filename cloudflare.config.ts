import { defineConfig } from "cf/config";

// Assets-only Worker. `npm run deploy` runs `astro build`, then `cf deploy ./dist` uploads
// its static output with these settings. Plain `cf deploy` can't find that output.
export default defineConfig({
	worker: {
		name: "personal-website",
		compatibilityDate: "2026-12-01",
		domains: ["www.roeybiran.com"],
		assets: {
			notFoundHandling: "404-page",
		},
		observability: {
			enabled: true,
		},
		previewUrls: true,
	},
});
