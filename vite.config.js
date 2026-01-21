import { defineConfig } from "vite";
import preact from "@preact/preset-vite";
import tailwindcss from "@tailwindcss/vite";
import { SITE_URL } from "./site.config.js";

export default defineConfig({
  plugins: [
    preact(),
    tailwindcss(),
    // Replace SITE_URL_PLACEHOLDER with actual URL from site.config.js during build
    {
      name: "html-transform",
      transformIndexHtml(html) {
        return html.replace(/https:\/\/SITE_URL_PLACEHOLDER/g, SITE_URL);
      },
    },
  ],
});
