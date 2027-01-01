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

function redirectLegacyDemoMiddleware() {
  const redirect = (req, res, next) => {
    if (req.url && (req.url === "/demo" || req.url.startsWith("/demo/"))) {
      const target = req.url.replace(/^\/demo\/?/, "/") || "/";
      res.writeHead(301, { Location: target });
      res.end();
      return;
    }
    next();
  };
  return {
    name: "redirect-legacy-demo",
    configureServer(server) {
      server.middlewares.use(redirect);
    },
    configurePreviewServer(server) {
      server.middlewares.use(redirect);
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [redirectLegacyDemoMiddleware()],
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
