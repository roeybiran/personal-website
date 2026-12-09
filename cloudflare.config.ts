import { defineConfig } from "cf/config";

// Assets-only Worker: `astro build` writes the static site to ./dist, and
// `cf deploy ./dist` uploads it with these settings.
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
	},
});
