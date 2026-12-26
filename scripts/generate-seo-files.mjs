import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "dist");

const siteUrl = (process.env.VITE_SITE_URL ?? "https://www.jdglobalgreen.com").replace(
  /\/$/,
  "",
);

const routes = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/services", changefreq: "monthly", priority: "0.8" },
  { path: "/projects", changefreq: "monthly", priority: "0.8" },
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  { path: "/contact", changefreq: "monthly", priority: "0.7" },
];

const lastmod = new Date().toISOString().slice(0, 10);

const urlEntries = routes
  .map(
    ({ path: routePath, changefreq, priority }) => `  <url>
    <loc>${siteUrl}${routePath === "/" ? "/" : routePath}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
  )
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

const llms = `# JD Global Green Energy Private Limited

> JD Global Green Energy Private Limited is a renewable energy company based in Kothariya, Rajkot, Gujarat. It works on solar EPC, independent power generation, plant operation and maintenance, battery storage, and wind-solar hybrid projects.

## Company

- Legal name: JD GLOBAL GREEN ENERGY PRIVATE LIMITED
- Website: ${siteUrl}
- Email: info@jdglobalgreen.com
- Phone: +91 9662311964
- Office: +91 9687070881
- Address: Plot No. 246, 247 and 248, RS No. 211/P1 and P2, Galaxy Industrial Area, Near Railway Crossing, Kothariya, Rajkot, Gujarat 360022, India
- CIN: U95210GJ2026PTC187174
- GSTIN: 24AAHCJ7387H1Z6

## Pages

- [Home](${siteUrl}/): Company overview and solar, wind, hybrid, and storage services.
- [Services](${siteUrl}/services): Solar EPC, IPP, O&M, BESS, and wind-solar hybrid services.
- [Projects](${siteUrl}/projects): Solar O&M references, with the company name and site location from each work record.
- [About](${siteUrl}/about): Company profile, director, and statutory registrations.
- [Contact](${siteUrl}/contact): Quote requests and contact details.

## Optional

- [Sitemap](${siteUrl}/sitemap.xml)
- [Robots](${siteUrl}/robots.txt)
`;

const publicDir = path.join(root, "public");
fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemap, "utf8");
fs.writeFileSync(path.join(publicDir, "robots.txt"), robots, "utf8");
fs.writeFileSync(path.join(publicDir, "llms.txt"), llms, "utf8");

if (fs.existsSync(outDir)) {
  fs.writeFileSync(path.join(outDir, "sitemap.xml"), sitemap, "utf8");
  fs.writeFileSync(path.join(outDir, "robots.txt"), robots, "utf8");
  fs.writeFileSync(path.join(outDir, "llms.txt"), llms, "utf8");
}

console.log(`Generated sitemap.xml, robots.txt, and llms.txt for ${siteUrl}`);
