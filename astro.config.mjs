import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import inlineScriptCsp from "./scripts/inline-script-csp.mjs";
import { satteri } from "@astrojs/markdown-satteri";
import { articleFaqPlugin } from "./src/lib/articleFaqPlugin.mjs";
import { articleTablePlugin } from "./src/lib/articleTablePlugin.mjs";

export default defineConfig({
  site: "https://knittoolsapp.com",
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "connect-src 'self' https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://www.googletagmanager.com https://cloudflareinsights.com",
        "img-src 'self' data: https://*.google-analytics.com https://www.googletagmanager.com",
        "frame-src 'none'",
        "object-src 'none'",
      ],
      scriptDirective: {
        resources: [
          "'self'",
          "https://www.googletagmanager.com",
          "https://static.cloudflareinsights.com",
        ],
      },
      styleDirective: { resources: ["'self'", "'unsafe-inline'"] },
    },
  },
  output: "static",
  trailingSlash: "always",
  build: {
    assets: "_assets",
    inlineStylesheets: "auto",
  },
  vite: {
    build: {
      // Only the homepage uses this sheet. Keep shared styles cacheable.
      assetsInlineLimit(file, content) {
        if (file.endsWith(".css") && content.includes("body.home")) return true;
      },
    },
  },
  markdown: {
    // Astron oletuskäsittelijä Sätteri; artikkelien FAQ-osio avautuviksi
    // kysymyksiksi (src/lib/articleFaqPlugin.mjs) ja taulukot korteiksi
    // tilapillereineen (src/lib/articleTablePlugin.mjs)
    processor: satteri({ hastPlugins: [articleFaqPlugin, articleTablePlugin] }),
    // Artikkeleissa on vain text-koodilohkoja, joten korostusta ei tarvita.
    // Shikin inline-tyylit eivät myöskään sovi CSP:n kanssa.
    syntaxHighlight: false,
  },
  integrations: [sitemap(), inlineScriptCsp()],
});
