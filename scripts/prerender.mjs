// Runs after `vite build` (see the "build" script in package.json).
//
// 1. Builds the React app for Node (server-side rendering).
// 2. Renders every page to real HTML, with its own title, description,
//    canonical address, social tags and structured data (JSON-LD).
// 3. Writes dist/<page>.html for each page, plus dist/sitemap.xml.
//
// Search engines and social-media scrapers therefore get the full content
// without needing to run JavaScript. The browser then loads the same React
// app on top of that HTML, so the site behaves exactly as before.

import react from "@vitejs/plugin-react";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distDirectory = join(root, "dist");
const serverDirectory = join(root, ".runtime", "ssr");
const templatePath = join(distDirectory, "index.html");

if (!existsSync(templatePath)) {
  throw new Error("dist/index.html not found. Run `vite build` first.");
}

const template = readFileSync(templatePath, "utf8");

for (const marker of ["<!--seo-head-->", "<!--app-html-->"]) {
  if (!template.includes(marker)) {
    throw new Error(`index.html is missing the ${marker} placeholder.`);
  }
}

await build({
  root,
  configFile: false,
  plugins: [react()],
  logLevel: "warn",
  build: {
    ssr: "src/entry-server.jsx",
    outDir: serverDirectory,
    emptyOutDir: true,
    rollupOptions: { output: { entryFileNames: "entry-server.mjs" } },
  },
});

const { buildHead, canonicalFor, renderApp, seoPaths } = await import(
  pathToFileURL(join(serverDirectory, "entry-server.mjs")).href
);

const fillTemplate = (path, appHtml) =>
  template
    .replace("<!--seo-head-->", () => buildHead(path))
    .replace("<!--app-html-->", () => appHtml);

// The empty shell is used by index.php for addresses that do not exist.
writeFileSync(join(distDirectory, "app-shell.html"), fillTemplate("/404", ""));

for (const path of seoPaths) {
  const html = fillTemplate(path, renderApp(path));
  // "/" -> index.html, "/websites" -> websites.html
  const fileName = path === "/" ? "index.html" : `${path.slice(1)}.html`;

  writeFileSync(join(distDirectory, fileName), html);
  console.log(`prerendered ${path.padEnd(18)} -> dist/${fileName}`);
}

const lastModified = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${seoPaths
  .map((path) => `  <url><loc>${canonicalFor(path)}</loc><lastmod>${lastModified}</lastmod></url>`)
  .join("\n")}
</urlset>
`;

writeFileSync(join(distDirectory, "sitemap.xml"), sitemap);
console.log(`wrote dist/sitemap.xml (${seoPaths.length} pages)`);

rmSync(serverDirectory, { recursive: true, force: true });
