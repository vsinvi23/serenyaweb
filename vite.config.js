import { defineConfig } from "vite";
import { resolve } from "path";

const pages = [
  "index",
  "about",
  "contact",
  "certaxis-clm",
  "xybersec",
  "dms",
  "markx",
  "services",
  "pentesting-security-assessment",
  "pqc-migration-services",
  "ai-workflow-services",
  "training-and-consultancy",
  "insights",
  "article",
];

export default defineConfig({
  base: "/",
  server: {
    host: "::",
    port: 8080,
  },
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        pages.map((p) => [p, resolve(__dirname, `${p}.html`)])
      ),
    },
  },
});
