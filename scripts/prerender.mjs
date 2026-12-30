import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "dist");
const templatePath = path.join(outDir, "index.html");

const routes = ["/", "/services", "/projects", "/about", "/contact"];

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

if (!fs.existsSync(templatePath)) {
  console.error("Missing dist/index.html — run the client build first.");
  process.exit(1);
}

// Inline the stylesheet: it is small, and a separate request would hold back the first paint.
const template = fs
  .readFileSync(templatePath, "utf8")
  .replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/, (_, href) => {
    const css = fs.readFileSync(path.join(outDir, href), "utf8");
    return `<style>${css}</style>`;
  });
const serverEntry = path.join(root, "dist-ssr", "entry-server.js");
const { render } = await import(pathToFileURL(serverEntry).href);

for (const route of routes) {
  const rendered = render(route);
  const document = template
    .replace("<!--ssr-outlet-->", rendered.html)
    .replaceAll("__TITLE__", escapeHtml(rendered.title))
    .replaceAll("__DESCRIPTION__", escapeHtml(rendered.description))
    .replaceAll("__KEYWORDS__", escapeHtml(rendered.keywords))
    .replaceAll("__CANONICAL__", escapeHtml(rendered.canonical))
    .replaceAll("__IMAGE__", escapeHtml(rendered.image))
    .replaceAll("__IMAGE_ALT__", escapeHtml(rendered.imageAlt))
    .replace("__WEBPAGE_LD__", rendered.webpageLd);

  const target =
    route === "/"
      ? path.join(outDir, "index.html")
      : path.join(outDir, route.slice(1), "index.html");

  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, document, "utf8");
  console.log(`prerendered ${route} → ${path.relative(root, target)}`);
}

console.log("Prerender complete.");
