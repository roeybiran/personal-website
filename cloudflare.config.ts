import { defineConfig } from "cf/config";

// Assets-only Worker: `cf build` and `cf deploy` run `astro build` and upload its static
// output with these settings.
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
