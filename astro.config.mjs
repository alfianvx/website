// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import keystatic from "@keystatic/astro";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

import netlify from "@astrojs/netlify";

// Single source of truth for the production origin — feeds canonical URLs,
// og:url, the sitemap, robots.txt and JSON-LD. When the final domain is
// known, change it here (or set the SITE_URL env var in the deploy).
const site = process.env.SITE_URL ?? "https://www.gusjabungaf.dev";

// https://astro.build/config
export default defineConfig({
  site,

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    react(),
    sitemap(),
    // Keystatic's admin UI (local file storage) only needs to run in dev.
    // Static builds set SKIP_KEYSTATIC so no server routes are injected —
    // the site stays a plain static build with no adapter.
    ...(process.env.SKIP_KEYSTATIC ? [] : [keystatic()]),
  ],

  // Type system (netra.sh-inspired), all via Google Fonts — Astro downloads
  // the files at build time and self-hosts them, with subsets split so
  // browsers only fetch what the page needs.
  fonts: [
    {
      // Body copy.
      provider: fontProviders.google(),
      name: "Inter",
      cssVariable: "--font-inter",
      weights: ["100 900"],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["ui-sans-serif", "system-ui", "sans-serif"],
    },
    {
      // Display headings.
      provider: fontProviders.google(),
      name: "Bricolage Grotesque",
      cssVariable: "--font-bricolage",
      weights: ["200 800"],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["ui-sans-serif", "system-ui", "sans-serif"],
    },
    {
      // Labels, dates and other metadata.
      provider: fontProviders.google(),
      name: "IBM Plex Mono",
      cssVariable: "--font-plex-mono",
      weights: ["400", "500"],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["ui-monospace", "SFMono-Regular", "monospace"],
    },
  ],

  adapter: netlify(),
});