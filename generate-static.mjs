/**
 * Generate Static Files (robots.txt, sitemap.xml)
 *
 * Reads from site.config.js and generates files in public/
 * Note: index.html URL replacement is handled by Vite plugin (see vite.config.js)
 *
 * Run: node generate-static.mjs
 */

import fs from "fs";
import { SITE_URL, SITE_NAME } from "./site.config.js";

const today = new Date().toISOString().split("T")[0];

// Generate robots.txt
const robotsTxt = `# robots.txt for ${SITE_NAME}
# ${SITE_URL}

# Allow all search engines to crawl the site
User-agent: *
Allow: /

# Sitemap location
Sitemap: ${SITE_URL}/sitemap.xml
`;

// Generate sitemap.xml
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;

// Write static files
fs.mkdirSync("./public", { recursive: true });
fs.writeFileSync("./public/robots.txt", robotsTxt);
fs.writeFileSync("./public/sitemap.xml", sitemapXml);

console.log(`✅ Generated static files for ${SITE_URL}`);
console.log(`   - public/robots.txt`);
console.log(`   - public/sitemap.xml`);
console.log(`   - index.html URL replaced by Vite at build time`);
