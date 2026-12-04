// @ts-check
import { defineConfig } from "astro/config";

// When the final domain is known, set `site` (e.g. "https://backyardexpress.ch")
// so canonical URLs and social previews use absolute links.
// If the site is served from a sub-folder (e.g. GitHub Pages project site),
// also set `base` (e.g. "/backyard") — every internal link already respects it.
export default defineConfig({
  // Free GitHub Pages address for now. Once backyardexpress.ch is bought:
  // site "https://backyardexpress.ch", base "/", and set the domain in Settings → Pages.
  site: "https://karlyounes.github.io",
  base: "/backyardexpress",
  trailingSlash: "ignore",
  build: { format: "directory" },
  // No Markdown code blocks on this site; Shiki's inline styles would clash with the CSP.
  markdown: { syntaxHighlight: false },

  // Content-Security-Policy added to every page: only this site's own files may load.
  // Astro hashes each of its inline scripts/styles automatically.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self'",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'none'",
      ],
    },
  },
});
