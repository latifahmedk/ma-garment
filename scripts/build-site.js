/**
 * MA Garments Static SEO Page & Sitemap Generator
 * Generates all root clean-URL HTML pages + sitemap.xml + robots.txt
 */
const fs = require('fs');
const path = require('path');
const { DOMAIN, loadProductsCatalog } = require('../src/data/site');
const {
  buildHomePage,
  buildProductsPage,
  buildAboutPage,
  buildContactPage,
  buildLocationsHubPage,
  buildResourcesHubPage
} = require('../src/templates/core-pages');
const productPages = require('../src/data/product-pages');
const servicePages = require('../src/data/service-pages');
const maharashtraLocations = require('../src/data/location-pages-mh');
const phase3Locations = require('../src/data/location-pages-phase3');
const phase4Locations = require('../src/data/location-pages-phase4');
const resourcePages = require('../src/data/resource-pages');
const { renderLandingPage } = require('../src/templates/landing-page');
const { renderLocationPage } = require('../src/templates/location-page');
const { renderResourcePage } = require('../src/templates/resource-page');

function buildSite() {
  const { products, categories } = loadProductsCatalog();
  const rootDir = process.cwd();
  const today = new Date().toISOString().slice(0, 10);

  const generatedFiles = [];
  const sitemapUrls = [];

  function writePage(fileName, canonicalSlug, html) {
    fs.writeFileSync(path.join(rootDir, fileName), html, 'utf8');
    generatedFiles.push(fileName);
    sitemapUrls.push(`${DOMAIN}${canonicalSlug}`);
  }

  // 1. Core Pages (4)
  writePage('index.html', '/', buildHomePage(products));
  writePage('products.html', '/products', buildProductsPage(products, categories));
  writePage('about.html', '/about', buildAboutPage());
  writePage('contact.html', '/contact', buildContactPage());

  // 2. Hub Pages (2)
  writePage('locations.html', '/locations', buildLocationsHubPage());
  writePage('resources.html', '/resources', buildResourcesHubPage());

  // 3. Product Landing Pages (8)
  for (const pageDef of productPages) {
    writePage(pageDef.fileName, pageDef.slug, renderLandingPage(pageDef, products));
  }

  // 4. Service, Trust & Guide Pages
  for (const pageDef of servicePages) {
    writePage(pageDef.fileName, pageDef.slug, renderLandingPage(pageDef, products));
  }

  // 5. Phase 2: Maharashtra Location Pages (8)
  for (const locDef of maharashtraLocations) {
    writePage(locDef.fileName, locDef.slug, renderLocationPage(locDef, products));
  }

  // 6. Phase 3: Gujarat, Madhya Pradesh, Telangana & Kolhapur Location Pages (9)
  for (const locDef of phase3Locations) {
    writePage(locDef.fileName, locDef.slug, renderLocationPage(locDef, products));
  }

  // 7. Phase 4A: Pan-India Metro Location Pages (3)
  for (const locDef of phase4Locations) {
    writePage(locDef.fileName, locDef.slug, renderLocationPage(locDef, products));
  }

  // 8. Phase 4B: Educational B2B Resource Pages (4)
  for (const articleDef of resourcePages) {
    writePage(articleDef.fileName, articleDef.slug, renderResourcePage(articleDef, products, today));
  }

  // 9. Generate clean XML Sitemap (no changefreq/priority)
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (loc) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(rootDir, 'sitemap.xml'), sitemapXml, 'utf8');

  // 6. Ensure clean robots.txt referencing canonical sitemap
  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${DOMAIN}/sitemap.xml
`;
  fs.writeFileSync(path.join(rootDir, 'robots.txt'), robotsTxt, 'utf8');

  console.log(`Generated ${generatedFiles.length} HTML pages, sitemap.xml (${sitemapUrls.length} URLs), and robots.txt.`);
}

buildSite();
