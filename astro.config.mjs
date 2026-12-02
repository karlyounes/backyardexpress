// @ts-check
import { defineConfig } from "astro/config";

// When the final domain is known, set `site` (e.g. "https://www.backyard-ultra.fr")
// so canonical URLs and social previews use absolute links.
// If the site is served from a sub-folder (e.g. GitHub Pages project site),
// also set `base` (e.g. "/backyard") — every internal link already respects it.
export default defineConfig({
  site: "https://backyardexpress.ch",
  base: "/",
  trailingSlash: "ignore",
  build: { format: "directory" },
});
