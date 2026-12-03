import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import type { Plugin } from "vite";

/**
 * Fontsource ships every font as .woff2 + .woff. All supported browsers
 * use .woff2, so the .woff copies are dropped to halve the number of
 * files that have to be uploaded to InfinityFree.
 */
function dropWoff(): Plugin {
  return {
    name: "drop-legacy-woff",
    generateBundle(_, bundle) {
      for (const file of Object.keys(bundle)) if (file.endsWith(".woff")) delete bundle[file];
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), dropWoff()],
  // Relative base so the built site works on GitHub Pages, Vercel, Netlify or any static host.
  base: "./",
});
