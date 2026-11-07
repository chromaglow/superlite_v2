import { defineConfig } from "astro/config";
import icon from "astro-icon";
import { remarkReadingTime } from "./remark-reading-time.mjs";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://ezrashively.com",
  output: "static",

  // Old share links (pre-June 2026 domain move) pointed here.
  redirects: {
    "/trip-graphic": "https://trip.ezrashively.com/trip-graphic/",
  },

  integrations: [icon()],

  markdown: {
    remarkPlugins: [remarkReadingTime],
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
