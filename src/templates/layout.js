const { DOMAIN, BUSINESS, NAV_DROPDOWNS } = require('../data/site');

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function toWebp(assetPath) {
  if (!assetPath) return '';
  return assetPath.replace(/\.(png|jpe?g)$/i, '.webp');
}

function renderPicture({
  src,
  alt,
  width,
  height,
  className = '',
  loading = 'lazy',
  fetchpriority = ''
}) {
  const webp = toWebp(src);
  const priorityAttr = fetchpriority ? ` fetchpriority="${fetchpriority}"` : '';
  const loadingAttr = loading ? ` loading="${loading}"` : '';
  return `<picture>
    <source srcset="${webp}" type="image/webp" />
    <img src="${src}" alt="${escapeHtml(alt)}" width="${width}" height="${height}"${loadingAttr}${priorityAttr} class="${className}" />
  </picture>`;
}

function getBaseOrgSchema(description) {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'Manufacturer'],
    '@id': `${DOMAIN}/#organization`,
    name: BUSINESS.name,
    legalName: BUSINESS.legalName,
    alternateName: [
      'MA Garments Manufacturing Co.',
      'MA Garments Sion',
      'MA Garments Mumbai',
      'MA Garments Track Pants Manufacturer'
    ],
    description:
      description ||
      'Direct track pants, sports pants, and sports shorts manufacturing factory in Sion, Mumbai supplying wholesalers, retailers, and bulk buyers across India.',
    url: DOMAIN,
    foundingDate: BUSINESS.establishedYear,
    telephone: BUSINESS.phoneCall,
    email: BUSINESS.email,
    priceRange: '₹₹',
    image: BUSINESS.ogImage,
    logo: BUSINESS.logoUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.locality,
      addressRegion: BUSINESS.address.region,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: BUSINESS.address.countryCode
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS.geo.latitude,
      longitude: BUSINESS.geo.longitude
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '11:00',
        closes: '20:00'
      }
    ],
    areaServed: [
      { '@type': 'State', name: 'Maharashtra' },
      { '@type': 'Country', name: 'India' }
    ]
  };
}

function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${DOMAIN}/#website`,
    url: `${DOMAIN}/`,
    name: 'MA Garments',
    publisher: { '@id': `${DOMAIN}/#organization` }
  };
}

function getBreadcrumbSchema(items) {
  if (!Array.isArray(items) || items.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${DOMAIN}${item.url}`
    }))
  };
}

function renderHead({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  ogAlt = 'MA Garments Track Pants Manufacturing Unit and Workshop in Sion Mumbai',
  breadcrumbs = [],
  extraSchemas = []
}) {
  const canonicalUrl = `${DOMAIN}${canonicalPath}`;
  const schemas = [getBaseOrgSchema(description), getWebSiteSchema()];
  const bcSchema = getBreadcrumbSchema(breadcrumbs);
  if (bcSchema) schemas.push(bcSchema);
  for (const s of extraSchemas) {
    if (s) schemas.push(s);
  }

  const schemaScripts = schemas
    .map((s) => `  <script type="application/ld+json">\n${JSON.stringify(s, null, 2)}\n  </script>`)
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href="${canonicalUrl}" />

  <!-- OpenGraph Metadata -->
  <meta property="og:type" content="${ogType}" />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:site_name" content="MA Garments" />
  <meta property="og:image" content="${BUSINESS.ogImage}" />
  <meta property="og:image:width" content="${BUSINESS.ogImageWidth}" />
  <meta property="og:image:height" content="${BUSINESS.ogImageHeight}" />
  <meta property="og:image:alt" content="${escapeHtml(ogAlt)}" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${BUSINESS.ogImage}" />

  <!-- Favicons & Mobile Icons -->
  <link rel="icon" href="favicon.ico" sizes="any" />
  <link rel="icon" type="image/png" href="icon.png" />
  <link rel="apple-touch-icon" href="apple-touch-icon.png" />

  <!-- Google Fonts: Inter -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />

  <!-- Main Stylesheet -->
  <link rel="stylesheet" href="css/style.css" />
  <link rel="stylesheet" href="css/responsive.css" />

  <!-- JSON-LD Structured Data Schema -->
${schemaScripts}
</head>`;
}

function renderTopNotice() {
  return `  <!-- Top Wholesale B2B Notice -->
  <div class="top-notice-banner bg-slate-900 text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
    <div class="notice-content max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
      <div class="flex items-center gap-2 text-center sm:text-left">
        <span class="inline-flex items-center gap-1.5 bg-amber-500/20 text-amber-300 font-semibold px-2 py-0.5 rounded text-[11px] border border-amber-500/30">
          <svg class="w-3 h-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>
          B2B WHOLESALE &amp; CUSTOM MANUFACTURING
        </span>
        <span class="text-slate-300 hidden md:inline">
          Sizes M, L, XL, XXL • Min. Standard Order: 100 Pcs • Sion, Mumbai
        </span>
        <span class="text-slate-300 md:hidden">
          Sizes M–XXL • Sion, Mumbai
        </span>
      </div>

      <div class="notice-contacts flex items-center gap-4 text-[11px] sm:text-xs">
        <div class="hidden lg:flex items-center gap-1 text-slate-400">
          <svg class="w-3 h-3 text-slate-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
          <span>Sion, Mumbai 400017</span>
        </div>

        <a href="tel:${BUSINESS.phoneCall}" class="flex items-center gap-1.5 hover:text-white transition-colors" title="Call Factory Direct">
          <svg class="w-3 h-3 text-blue-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          <span>${BUSINESS.phoneDisplay}</span>
        </a>

        <a href="https://wa.me/${BUSINESS.whatsappNumber}?text=Hello%20MA%20Garments%2C%20I%20am%20interested%20in%20track%20pants%20%2F%20sports%20pants%20for%20wholesale%20or%20custom%20bulk%20order." target="_blank" rel="noopener noreferrer" class="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors font-medium" title="WhatsApp Factory Direct">
          <svg class="w-3 h-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
          <span>WhatsApp Enquiry</span>
        </a>
      </div>
    </div>
  </div>`;
}

function renderDropdownItems(items) {
  return items
    .map(
      (item) => `              <a href="${item.href}" class="block px-3.5 py-2 rounded-lg hover:bg-slate-50 transition-colors group/item">
                <span class="block text-xs font-semibold text-slate-900 group-hover/item:text-blue-700">${escapeHtml(item.label)}</span>
                <span class="block text-[11px] text-slate-500">${escapeHtml(item.desc)}</span>
              </a>`
    )
    .join('\n');
}

function renderHeader(activeNav = '/') {
  const linkClass = (pathKey) =>
    activeNav === pathKey
      ? 'text-sm font-semibold transition-colors py-1 relative text-blue-700'
      : 'text-sm font-medium transition-colors py-1 relative text-slate-600 hover:text-slate-900';

  return `  <!-- Main Sticky Navbar -->
  <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 sm:h-20 gap-4">
        <!-- Logo / Factory Name -->
        <a href="/" class="flex items-center gap-2.5 sm:gap-3 group min-w-0 shrink-0">
          <div class="brand-logo-wrap relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white border border-slate-200 shadow-2xs overflow-hidden flex items-center justify-center p-1 group-hover:border-blue-500 group-hover:shadow-xs transition-all shrink-0">
            ${renderPicture({
              src: 'images/logo.png',
              alt: 'MA Garments Logo',
              width: 48,
              height: 48,
              loading: '',
              className: 'object-contain w-full h-full'
            })}
          </div>
          <div class="flex flex-col min-w-0">
            <span class="brand-title text-lg sm:text-xl font-bold tracking-tight text-slate-900 leading-tight">
              MA GARMENTS
            </span>
            <span class="brand-subtitle text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-slate-500 truncate">
              Garment Manufacturer • Sion, Mumbai
            </span>
          </div>
        </a>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center gap-5 lg:gap-6" aria-label="Main Navigation">
          <a href="/" data-nav-href="/" class="${linkClass('/')}">Home</a>

          <!-- Products Dropdown -->
          <div class="relative" data-nav-dropdown>
            <div class="flex items-center gap-1">
              <a href="/products" data-nav-href="/products" class="${linkClass('/products')}">Products</a>
              <button type="button" data-nav-trigger aria-expanded="false" aria-label="Toggle Products menu" class="p-1 text-slate-400 hover:text-slate-700 cursor-pointer">
                <svg class="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </button>
            </div>
            <div data-nav-panel class="hidden absolute left-0 top-full pt-2 w-72 z-50">
              <div class="bg-white rounded-xl border border-slate-200 shadow-xl p-2 space-y-0.5">
${renderDropdownItems(NAV_DROPDOWNS.products)}
              </div>
            </div>
          </div>

          <!-- Manufacturing Dropdown -->
          <div class="relative" data-nav-dropdown>
            <div class="flex items-center gap-1">
              <a href="/custom-garment-manufacturer" data-nav-href="/custom-garment-manufacturer" class="${linkClass('/custom-garment-manufacturer')}">Manufacturing</a>
              <button type="button" data-nav-trigger aria-expanded="false" aria-label="Toggle Manufacturing menu" class="p-1 text-slate-400 hover:text-slate-700 cursor-pointer">
                <svg class="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </button>
            </div>
            <div data-nav-panel class="hidden absolute left-0 top-full pt-2 w-72 z-50">
              <div class="bg-white rounded-xl border border-slate-200 shadow-xl p-2 space-y-0.5">
${renderDropdownItems(NAV_DROPDOWNS.manufacturing)}
              </div>
            </div>
          </div>

          <!-- Locations Dropdown -->
          <div class="relative" data-nav-dropdown>
            <div class="flex items-center gap-1">
              <a href="/locations" data-nav-href="/locations" class="${linkClass('/locations')}">Locations</a>
              <button type="button" data-nav-trigger aria-expanded="false" aria-label="Toggle Locations menu" class="p-1 text-slate-400 hover:text-slate-700 cursor-pointer">
                <svg class="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </button>
            </div>
            <div data-nav-panel class="hidden absolute right-0 top-full pt-2 w-80 z-50">
              <div class="bg-white rounded-xl border border-slate-200 shadow-xl p-2 space-y-0.5 max-h-[75vh] overflow-y-auto">
${renderDropdownItems(NAV_DROPDOWNS.locations)}
              </div>
            </div>
          </div>

          <!-- Resources Dropdown -->
          <div class="relative" data-nav-dropdown>
            <div class="flex items-center gap-1">
              <a href="/resources" data-nav-href="/resources" class="${linkClass('/resources')}">Resources</a>
              <button type="button" data-nav-trigger aria-expanded="false" aria-label="Toggle Resources menu" class="p-1 text-slate-400 hover:text-slate-700 cursor-pointer">
                <svg class="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </button>
            </div>
            <div data-nav-panel class="hidden absolute right-0 top-full pt-2 w-72 z-50">
              <div class="bg-white rounded-xl border border-slate-200 shadow-xl p-2 space-y-0.5">
${renderDropdownItems(NAV_DROPDOWNS.resources)}
              </div>
            </div>
          </div>

          <a href="/about" data-nav-href="/about" class="${linkClass('/about')}">About</a>
          <a href="/contact" data-nav-href="/contact" class="${linkClass('/contact')}">Contact</a>
        </nav>

        <!-- Right Quick Action / Call CTA -->
        <div class="hidden lg:flex items-center gap-3 shrink-0">
          <a href="tel:${BUSINESS.phoneCall}" class="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 hover:text-blue-700 rounded-lg hover:bg-slate-50 transition-colors">
            <svg class="w-4 h-4 text-blue-600" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            <span>${BUSINESS.phoneDisplay}</span>
          </a>

          <a href="/contact" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold shadow-xs hover:shadow transition-all">
            <span>Bulk Quote</span>
            <svg class="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
        </div>

        <!-- Mobile Menu Trigger -->
        <button id="mobile-menu-btn" type="button" class="md:hidden p-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors" aria-label="Toggle navigation menu" aria-expanded="false">
          <svg id="mobile-menu-icon" class="w-6 h-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Dropdown -->
    <div id="mobile-menu" class="hidden md:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 space-y-3">
      <nav class="flex flex-col space-y-1" aria-label="Mobile Navigation">
        <a href="/" data-nav-href="/" class="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors">Home</a>
        <a href="/products" data-nav-href="/products" class="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors">Products</a>
        <a href="/track-pants-manufacturer" data-nav-href="/track-pants-manufacturer" class="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors">Track Pants &amp; Sports Pants</a>
        <a href="/custom-garment-manufacturer" data-nav-href="/custom-garment-manufacturer" class="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors">Custom &amp; Bulk Manufacturing</a>
        <a href="/locations" data-nav-href="/locations" class="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors">Locations Served</a>
        <a href="/resources" data-nav-href="/resources" class="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors">Resources &amp; FAQ</a>
        <a href="/about" data-nav-href="/about" class="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors">About Factory</a>
        <a href="/contact" data-nav-href="/contact" class="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors">Contact &amp; Enquiry</a>
      </nav>

      <div class="mobile-menu-actions pt-3 border-t border-slate-100 flex flex-col gap-2">
        <a href="tel:${BUSINESS.phoneCall}" class="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors">
          <svg class="w-4 h-4 text-blue-600" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          <span>Call: ${BUSINESS.phoneDisplay}</span>
        </a>
        <a href="/contact" class="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold shadow-xs transition-colors">
          <span>Request Wholesale / Bulk Quote</span>
          <svg class="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </div>
    </div>
  </header>`;
}

function renderBreadcrumbs(items) {
  if (!Array.isArray(items) || items.length < 2) return '';
  const parts = items.map((item, idx) => {
    const isLast = idx === items.length - 1;
    if (isLast) {
      return `<li aria-current="page" class="text-slate-900 font-semibold truncate">${escapeHtml(item.name)}</li>`;
    }
    return `<li><a href="${item.url}" class="text-slate-500 hover:text-blue-700 transition-colors">${escapeHtml(item.name)}</a></li><li aria-hidden="true" class="text-slate-300">/</li>`;
  });

  return `  <nav aria-label="Breadcrumb" class="bg-white border-b border-slate-200/80">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
      <ol class="flex flex-wrap items-center gap-2 text-xs">
        ${parts.join('\n        ')}
      </ol>
    </div>
  </nav>`;
}

function renderFooter() {
  return `  <!-- B2B Footer -->
  <footer class="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="sr-only">Factory Summary &amp; Quick Navigation</h2>
      <div class="footer-badges-grid grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 border-b border-slate-800 text-sm">
        <div class="flex items-start gap-3">
          <div class="p-2.5 rounded-lg bg-blue-950/80 border border-blue-800/40 text-blue-400 shrink-0">
            <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>
          </div>
          <div>
            <h3 class="font-semibold text-white mb-0.5">Sion, Mumbai Manufacturing Unit</h3>
            <p class="text-slate-400 text-xs">In-house cutting master, flatlock &amp; overlock stitching lines, steam finishing.</p>
          </div>
        </div>

        <div class="flex items-start gap-3">
          <div class="p-2.5 rounded-lg bg-blue-950/80 border border-blue-800/40 text-blue-400 shrink-0">
            <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>
          </div>
          <div>
            <h3 class="font-semibold text-white mb-0.5">200–300 Pcs Daily Capacity</h3>
            <p class="text-slate-400 text-xs">Consistent M, L, XL, XXL grading, verified GSM fabrics &amp; bulk order production.</p>
          </div>
        </div>

        <div class="flex items-start gap-3">
          <div class="p-2.5 rounded-lg bg-blue-950/80 border border-blue-800/40 text-blue-400 shrink-0">
            <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
          </div>
          <div>
            <h3 class="font-semibold text-white mb-0.5">Maharashtra &amp; Pan-India Transport</h3>
            <p class="text-slate-400 text-xs">Bulk parcel dispatch coordinated for Mumbai, Maharashtra, Gujarat &amp; Pan-India.</p>
          </div>
        </div>
      </div>

      <div class="footer-links-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12">
        <div class="footer-factory-info lg:col-span-2 space-y-4">
          <div class="flex items-center gap-3">
            <div class="relative w-11 h-11 rounded-xl bg-white p-1 flex items-center justify-center overflow-hidden shrink-0 shadow-xs">
              ${renderPicture({
                src: 'images/logo.png',
                alt: 'MA Garments Logo',
                width: 44,
                height: 44,
                className: 'object-contain w-full h-full'
              })}
            </div>
            <span class="text-xl font-bold tracking-tight text-white">MA GARMENTS</span>
          </div>

          <p class="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
            Established in 1986 in Sion, Mumbai — garment manufacturing unit specialising in men's track pants, sports pants, joggers, and bulk sports shorts enquiries for wholesalers, retailers, and sportswear brands across India.
          </p>

          <div class="pt-2">
            <span class="inline-block bg-slate-900 border border-slate-800 text-amber-300 text-xs px-3 py-1.5 rounded-md font-medium">
              Wholesale &amp; Bulk Orders • Sizes: M, L, XL, XXL • Min. Standard Order: 100 Pcs
            </span>
          </div>
        </div>

        <div>
          <h3 class="text-sm font-semibold uppercase tracking-wider text-white mb-4">Products</h3>
          <ul class="space-y-2 text-xs sm:text-sm">
            <li><a href="/products" class="hover:text-white transition-colors text-slate-400 hover:underline">Full Product Catalogue</a></li>
            <li><a href="/track-pants-manufacturer" class="hover:text-white transition-colors text-slate-400 hover:underline">Track Pants Manufacturer</a></li>
            <li><a href="/sports-pants-manufacturer" class="hover:text-white transition-colors text-slate-400 hover:underline">Sports Pants Manufacturer</a></li>
            <li><a href="/sports-shorts-manufacturer" class="hover:text-white transition-colors text-slate-400 hover:underline">Sports Shorts Manufacturer</a></li>
            <li><a href="/mens-track-pants" class="hover:text-white transition-colors text-slate-400 hover:underline">Men's Track Pants</a></li>
            <li><a href="/wholesale-track-pants" class="hover:text-white transition-colors text-slate-400 hover:underline">Wholesale Track Pants</a></li>
            <li><a href="/joggers-manufacturer" class="hover:text-white transition-colors text-slate-400 hover:underline">Joggers Manufacturer</a></li>
          </ul>
        </div>

        <div>
          <h3 class="text-sm font-semibold uppercase tracking-wider text-white mb-4">Manufacturing &amp; Guides</h3>
          <ul class="space-y-2 text-xs sm:text-sm">
            <li><a href="/custom-garment-manufacturer" class="hover:text-white transition-colors text-slate-400 hover:underline">Custom Garment Manufacturing</a></li>
            <li><a href="/bulk-garment-manufacturer" class="hover:text-white transition-colors text-slate-400 hover:underline">Bulk Garment Manufacturing</a></li>
            <li><a href="/garment-manufacturer-mumbai" class="hover:text-white transition-colors text-slate-400 hover:underline">Mumbai Garment Manufacturer</a></li>
            <li><a href="/wholesale-sportswear" class="hover:text-white transition-colors text-slate-400 hover:underline">Wholesale Sportswear</a></li>
            <li><a href="/garment-manufacturing-process" class="hover:text-white transition-colors text-slate-400 hover:underline">Manufacturing Process</a></li>
            <li><a href="/quality-control" class="hover:text-white transition-colors text-slate-400 hover:underline">Quality Control</a></li>
            <li><a href="/locations" class="hover:text-white transition-colors text-slate-400 hover:underline">Locations We Serve</a></li>
            <li><a href="/garment-manufacturing-faq" class="hover:text-white transition-colors text-slate-400 hover:underline">Manufacturing FAQ</a></li>
          </ul>
        </div>

        <div>
          <h3 class="text-sm font-semibold uppercase tracking-wider text-white mb-4">Factory &amp; Contact</h3>
          <ul class="space-y-3 text-xs sm:text-sm text-slate-400">
            <li class="flex items-start gap-2">
              <svg class="w-4 h-4 text-blue-400 shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
              <span>${BUSINESS.address.full}</span>
            </li>
            <li class="flex items-center gap-2">
              <svg class="w-4 h-4 text-blue-400 shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <a href="tel:${BUSINESS.phoneCall}" class="hover:text-white transition-colors">${BUSINESS.phoneDisplay}</a>
            </li>
            <li class="flex items-center gap-2">
              <svg class="w-4 h-4 text-emerald-400 shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
              <a href="https://wa.me/${BUSINESS.whatsappNumber}" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors text-emerald-400">${BUSINESS.phoneDisplay} (WhatsApp)</a>
            </li>
            <li class="flex items-center gap-2">
              <svg class="w-4 h-4 text-blue-400 shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              <a href="mailto:${BUSINESS.email}" class="hover:text-white transition-colors truncate">${BUSINESS.email}</a>
            </li>
            <li class="flex items-center gap-2">
              <svg class="w-4 h-4 text-slate-500 shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span class="text-xs">${BUSINESS.hoursShort}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p>© 2026 MA Garments Manufacturing Co., Sion, Mumbai. All rights reserved.</p>
        <p class="flex items-center gap-4">
          <a href="/about" class="hover:text-slate-300 transition-colors">About Factory</a>
          <span>•</span>
          <a href="/resources" class="hover:text-slate-300 transition-colors">Buyer Resources</a>
          <span>•</span>
          <a href="/contact" class="hover:text-slate-300 transition-colors">Bulk Enquiry</a>
        </p>
      </div>
    </div>
  </footer>`;
}

function renderWhatsAppFloating() {
  return `  <!-- Floating WhatsApp Quick Enquiry Button -->
  <div class="floating-whatsapp-wrap fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
    <div id="wa-tooltip" class="hidden sm:flex items-center gap-2 bg-white text-slate-800 text-xs font-medium py-2 px-3 rounded-lg shadow-xl border border-slate-200 animate-fade-in">
      <span>Wholesale / Bulk Enquiry? Chat with our factory</span>
      <button id="wa-tooltip-close" type="button" class="text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer" aria-label="Close message">
        <svg class="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
      </button>
    </div>

    <a href="https://wa.me/${BUSINESS.whatsappNumber}?text=Hello%20MA%20Garments!%20I%20am%20interested%20in%20your%20wholesale%20%26%20custom%20garment%20manufacturing.%20Please%20share%20details." target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp for wholesale inquiry" class="relative flex items-center justify-center w-14 h-14 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 group">
      <svg class="w-7 h-7" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
      <span class="absolute -top-1 -right-1 flex h-3.5 w-3.5">
        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span class="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400 border-2 border-white"></span>
      </span>
    </a>
  </div>`;
}

function renderStaticProductCards(productsList, { priorityCount = 2 } = {}) {
  return productsList
    .map((product, idx) => {
      const defaultColor = product.colors[0];
      const initialImg = (defaultColor && defaultColor.images && defaultColor.images.full) || product.image;
      const webpImg = toWebp(initialImg);
      const sizes = (product.sizes || BUSINESS.sizes).join(', ');
      const moqParts = (product.moq || '100 Pieces').split(' ');
      const moqDisplay = `${moqParts[0] || '100'} ${moqParts[1] || 'Pieces'}`;
      const waMsg = `Hello MA Garments! I am interested in wholesale pricing for your "${product.name}" in ${defaultColor.name} (${product.fabric}, MOQ: ${product.moq}). Please share catalog & bulk quotation.`;
      const waUrl = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(waMsg)}`;
      const lazyAttr = idx < priorityCount ? '' : ' loading="lazy"';

      const swatches = product.colors
        .map((c, cIdx) => {
          const isSelected = cIdx === 0;
          return `<button type="button" class="color-swatch-btn w-5 h-5 rounded-full border transition-all ${
            isSelected
              ? 'border-blue-600 ring-2 ring-blue-500/40 scale-110'
              : 'border-slate-300 hover:scale-105 opacity-80 hover:opacity-100'
          }" style="background-color: ${c.hex};" data-color-idx="${cIdx}" title="${escapeHtml(c.name)} (Click to switch preview)" aria-label="Select ${escapeHtml(c.name)}"></button>`;
        })
        .join('');

      return `        <div class="product-card bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-2xs hover:shadow-lg hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group" data-product-id="${product.id}">
          <div>
            <div class="card-image-wrap relative aspect-square w-full bg-slate-100 overflow-hidden cursor-pointer" data-action="open-details">
              <img src="${webpImg}" data-fallback="${initialImg}" onerror="if(this.dataset.fallback && this.src !== this.dataset.fallback){this.onerror=null;this.src=this.dataset.fallback;}" alt="${escapeHtml(product.name)} - ${escapeHtml(defaultColor.name)} - Wholesale Track Pants Manufacturer Mumbai" width="1268" height="1240" class="card-img w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"${lazyAttr} />
              <div class="card-badge-top absolute top-3 left-3 flex flex-col gap-1.5 items-start pointer-events-none">
                <span class="bg-slate-900/90 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-1 rounded-md tracking-wide uppercase shadow-xs">${escapeHtml(product.category)}</span>
                <span class="bg-blue-600/95 backdrop-blur-xs text-white text-[11px] font-semibold px-2 py-0.5 rounded shadow-xs">${product.gsm} GSM</span>
              </div>
              <div class="absolute bottom-3 left-3 pointer-events-none">
                <span class="card-color-badge bg-slate-950/80 backdrop-blur-xs text-white text-[10px] font-medium px-2 py-1 rounded-md shadow-xs flex items-center gap-1.5">
                  <span class="card-color-dot w-2 h-2 rounded-full border border-white/40" style="background-color: ${defaultColor.hex}"></span>
                  <span class="card-color-name">${escapeHtml(defaultColor.name)}</span>
                </span>
              </div>
              <div class="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                <span class="bg-white/95 text-slate-900 text-xs font-bold px-3.5 py-2 rounded-lg shadow-md pointer-events-auto">View 4 Detail Views &amp; Specs</span>
              </div>
            </div>

            <div class="card-content p-5 space-y-3">
              <div>
                <h3 class="card-title text-base sm:text-lg font-bold text-slate-900 leading-snug group-hover:text-blue-700 transition-colors cursor-pointer" data-action="open-details">${escapeHtml(product.name)}</h3>
                <p class="card-fabric text-xs font-medium text-slate-500 mt-1">${escapeHtml(product.fabric)}</p>
              </div>
              <div class="space-y-1.5 pt-1">
                <div class="flex items-center justify-between text-[11px]">
                  <span class="font-semibold text-slate-400 uppercase tracking-wider">Colors (${product.colors.length}):</span>
                  <span class="card-color-text text-slate-600 font-medium truncate max-w-[140px]">${escapeHtml(defaultColor.name)}</span>
                </div>
                <div class="card-swatches-wrap flex items-center gap-1.5">
                  ${swatches}
                  <span class="text-[10px] text-slate-400 font-medium ml-1">(4 views each)</span>
                </div>
              </div>
              <div class="pt-2 border-t border-slate-100 space-y-1.5">
                <div class="flex items-center justify-between text-xs text-slate-600">
                  <span class="font-medium text-slate-500">Sizes:</span>
                  <span class="font-semibold text-slate-800">${escapeHtml(sizes)}</span>
                </div>
                <div class="flex items-center justify-between text-xs bg-slate-50 p-2 rounded-md border border-slate-100">
                  <span class="text-slate-500 font-medium">Wholesale MOQ:</span>
                  <span class="font-bold text-blue-800">${escapeHtml(moqDisplay)}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="card-actions-grid p-5 pt-0 grid grid-cols-2 gap-2">
            <button type="button" class="w-full py-2.5 px-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg transition-colors text-center cursor-pointer" data-action="open-details">
              <span class="hidden sm:inline">View Specs &amp; Gallery</span>
              <span class="sm:hidden">Specs &amp; Views</span>
            </button>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="card-wa-btn w-full py-2.5 px-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1 text-center">
              <svg class="w-3.5 h-3.5 shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
              <span>Inquiry</span>
            </a>
          </div>
        </div>`;
    })
    .join('\n');
}

function renderProductModals() {
  return `  <!-- PRODUCT QUICK VIEW MODAL -->
  <div id="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-product-name" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-3 sm:p-6 overflow-y-auto animate-fade-in">
    <div class="relative bg-white rounded-2xl max-w-4xl w-full my-6 sm:my-8 shadow-2xl border border-slate-200 overflow-hidden" onclick="event.stopPropagation()">
      <button id="modal-close-btn" type="button" class="absolute top-3.5 right-3.5 z-20 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors shadow-xs cursor-pointer" aria-label="Close modal">
        <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
      </button>

      <div class="grid grid-cols-1 md:grid-cols-12 max-h-[88vh] overflow-y-auto">
        <div class="md:col-span-6 bg-slate-50/90 p-5 sm:p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-200 space-y-4">
          <div class="bg-white p-3 rounded-xl border border-slate-200/90 shadow-2xs">
            <div class="flex items-center justify-between text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
              <span class="flex items-center gap-1.5 text-slate-800">
                <svg class="w-3.5 h-3.5 text-blue-600" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
                <span>Color Shade Gallery (<span id="modal-selected-color-name">Royal Blue</span>)</span>
              </span>
              <span class="text-slate-400">Select to Zoom</span>
            </div>

            <div id="modal-main-img-wrap" class="relative aspect-square w-full rounded-2xl overflow-hidden bg-white shadow-xs border border-slate-200 group cursor-zoom-in">
              <img id="modal-main-img" src="images/products/4way/royal-blue/4way-royal-blue-full.webp" alt="Track Pants Detail View" width="1268" height="1240" class="w-full h-full object-cover transition-all duration-300" />
              <div class="absolute top-3 left-3 flex flex-col gap-1 items-start pointer-events-none">
                <span id="modal-img-badge-count" class="bg-slate-900/90 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-1 rounded shadow-xs tracking-wide uppercase">1/4 • Full View</span>
                <span id="modal-img-badge-color" class="bg-blue-600/90 backdrop-blur-xs text-white text-[10px] font-semibold px-2 py-0.5 rounded shadow-xs">Royal Blue</span>
              </div>
              <button id="modal-zoom-btn" type="button" class="absolute top-3 right-3 p-2 rounded-lg bg-white/90 hover:bg-white text-slate-800 shadow-md opacity-80 group-hover:opacity-100 transition-opacity cursor-pointer" aria-label="View larger image" title="Click to view full size">
                <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/></svg>
              </button>
              <button id="modal-prev-btn" type="button" class="absolute left-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-md opacity-80 group-hover:opacity-100 transition-all hover:scale-110 active:scale-95 cursor-pointer" aria-label="Previous detail view">
                <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
              </button>
              <button id="modal-next-btn" type="button" class="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-md opacity-80 group-hover:opacity-100 transition-all hover:scale-110 active:scale-95 cursor-pointer" aria-label="Next detail view">
                <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              </button>
              <div class="absolute bottom-2.5 right-2.5 bg-slate-950/75 backdrop-blur-xs text-white text-[10px] font-medium px-2 py-1 rounded flex items-center gap-1 pointer-events-none">
                <span>Click image to zoom</span>
              </div>
            </div>

            <div id="modal-detail-thumbs" class="grid grid-cols-4 gap-2 pt-3"></div>
          </div>

          <div class="bg-white p-3.5 rounded-xl border border-slate-200/80 space-y-2.5 text-xs text-slate-600 shadow-2xs">
            <div class="flex items-start gap-2">
              <svg class="w-4 h-4 text-blue-700 shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
              <div>
                <span class="font-semibold text-slate-800 block">Standard Factory Packaging</span>
                <span id="modal-packaging-info" class="text-slate-500"></span>
              </div>
            </div>
            <div class="flex items-start gap-2 pt-2 border-t border-slate-100">
              <svg class="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
              <div>
                <span class="font-semibold text-slate-800 block">Dispatch &amp; Transport</span>
                <span id="modal-moq-info" class="text-slate-500">MOQ: 100 Pieces • Dispatch from Sion, Mumbai.</span>
              </div>
            </div>
          </div>
        </div>

        <div class="md:col-span-6 p-5 sm:p-7 space-y-5">
          <div>
            <div class="flex items-center gap-2 mb-2">
              <span id="modal-product-category" class="bg-blue-50 text-blue-700 border border-blue-200 text-[11px] font-bold px-2.5 py-0.5 rounded uppercase">4-Way Lycra</span>
              <span id="modal-product-gsm" class="bg-slate-100 text-slate-700 text-[11px] font-semibold px-2.5 py-0.5 rounded">220 GSM</span>
            </div>
            <h2 id="modal-product-name" class="text-xl sm:text-2xl font-bold text-slate-900">4-Way Athletic Track Pants</h2>
            <p id="modal-product-fabric" class="text-xs font-semibold text-slate-500 mt-1"></p>
          </div>

          <p id="modal-product-description" class="text-xs sm:text-sm text-slate-600 leading-relaxed"></p>

          <div class="space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-xs font-semibold text-slate-700 uppercase tracking-wider">Available Wholesale Colors (<span id="modal-color-count">6 shades</span>)</span>
              <span id="modal-right-active-color" class="text-xs font-semibold text-blue-700">Active: Royal Blue</span>
            </div>
            <div id="modal-color-swatches" class="flex flex-wrap gap-2"></div>
            <p class="text-[11px] text-slate-400">Select any color on the left or switch views to explore all 4 detail angles.</p>
          </div>

          <div class="space-y-1.5">
            <span class="text-xs font-semibold text-slate-700 uppercase tracking-wider block">Standard Size Assortment</span>
            <div id="modal-sizes-container" class="flex flex-wrap gap-1.5">
              <span class="px-3 py-1 text-xs font-semibold bg-white border border-slate-300 rounded text-slate-800 shadow-2xs">M</span>
              <span class="px-3 py-1 text-xs font-semibold bg-white border border-slate-300 rounded text-slate-800 shadow-2xs">L</span>
              <span class="px-3 py-1 text-xs font-semibold bg-white border border-slate-300 rounded text-slate-800 shadow-2xs">XL</span>
              <span class="px-3 py-1 text-xs font-semibold bg-white border border-slate-300 rounded text-slate-800 shadow-2xs">XXL</span>
            </div>
            <p class="text-[11px] text-slate-400">*Custom ratio (M:L:XL:XXL) available on bulk enquiry.</p>
          </div>

          <div class="border border-slate-200 rounded-xl overflow-hidden text-xs">
            <div class="bg-slate-100 px-3.5 py-2 font-bold text-slate-800 border-b border-slate-200">Factory Stitch &amp; Component Specs</div>
            <div class="divide-y divide-slate-100">
              <div class="grid grid-cols-3 p-2.5"><span class="text-slate-500 font-medium">Composition</span><span id="modal-spec-composition" class="col-span-2 text-slate-800 font-medium"></span></div>
              <div class="grid grid-cols-3 p-2.5"><span class="text-slate-500 font-medium">Waistband</span><span id="modal-spec-waistband" class="col-span-2 text-slate-800 font-medium"></span></div>
              <div class="grid grid-cols-3 p-2.5"><span class="text-slate-500 font-medium">Pockets</span><span id="modal-spec-pockets" class="col-span-2 text-slate-800 font-medium"></span></div>
              <div class="grid grid-cols-3 p-2.5"><span class="text-slate-500 font-medium">Stitching</span><span id="modal-spec-stitching" class="col-span-2 text-slate-800 font-medium"></span></div>
              <div class="grid grid-cols-3 p-2.5"><span class="text-slate-500 font-medium">Ankle Hem</span><span id="modal-spec-ankle" class="col-span-2 text-slate-800 font-medium"></span></div>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row gap-2.5 pt-2">
            <a id="modal-wa-quote-btn" href="#" target="_blank" rel="noopener noreferrer" class="flex-1 py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm rounded-lg flex items-center justify-center gap-2 shadow-sm transition-colors text-center">
              <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
              <span>Get Wholesale Rate on WhatsApp</span>
            </a>
            <a id="modal-bulk-enquiry-btn" href="/contact" class="flex-1 py-3 px-4 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs sm:text-sm rounded-lg flex items-center justify-center gap-2 shadow-sm transition-colors text-center">
              <span>Request Bulk Quotation</span>
              <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Fullscreen Zoom Lightbox Modal -->
  <div id="lightbox-modal" role="dialog" aria-modal="true" aria-label="Expanded product image viewer" class="hidden fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/95 backdrop-blur-md p-4 animate-fade-in">
    <div class="relative max-w-4xl w-full flex flex-col items-center gap-4" onclick="event.stopPropagation()">
      <div class="w-full flex items-center justify-between text-white border-b border-slate-800 pb-3">
        <div>
          <h3 id="lightbox-product-name" class="text-sm sm:text-base font-bold text-white">4-Way Athletic Track Pants</h3>
          <p class="text-xs text-slate-300 flex items-center gap-2 mt-0.5">
            <span id="lightbox-color-dot" class="w-2.5 h-2.5 rounded-full inline-block border border-white/30" style="background-color: #1D4ED8;"></span>
            <span>Color: <strong id="lightbox-color-name">Royal Blue</strong> • View <span id="lightbox-view-idx">1</span> of 4: <strong id="lightbox-view-label">Full Pant View</strong></span>
          </p>
        </div>
        <button id="lightbox-close-btn" type="button" class="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer" aria-label="Close larger view">
          <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>

      <div class="relative w-full max-h-[65vh] aspect-square max-w-[550px] mx-auto rounded-xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl flex items-center justify-center">
        <img id="lightbox-main-img" src="images/products/4way/royal-blue/4way-royal-blue-full.webp" alt="Detail View" width="1268" height="1240" class="w-full h-full object-contain" />
        <button id="lightbox-prev-btn" type="button" class="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white shadow-lg border border-slate-700 transition-all hover:scale-110 active:scale-95 cursor-pointer" aria-label="Previous image">
          <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <button id="lightbox-next-btn" type="button" class="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white shadow-lg border border-slate-700 transition-all hover:scale-110 active:scale-95 cursor-pointer" aria-label="Next image">
          <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>

      <div id="lightbox-thumbs" class="flex items-center gap-3"></div>
    </div>
  </div>`;
}

function renderCTASection({
  badge = 'Direct Manufacturer • Authentic Factory Rates',
  heading = 'Discuss Wholesale or Custom Garment Manufacturing From Mumbai',
  subtext = 'Whether you need regular wholesale cartons in sizes M, L, XL, XXL or requirement-based bulk orders for your store or business, share your requirements directly with our Sion production desk.',
  productParam = '',
  topicParam = '',
  cityParam = ''
} = {}) {
  const queryParts = [];
  if (productParam) queryParts.push(`product=${encodeURIComponent(productParam)}`);
  if (cityParam) queryParts.push(`city=${encodeURIComponent(cityParam)}`);
  if (topicParam) queryParts.push(`topic=${encodeURIComponent(topicParam)}`);
  const contactUrl = queryParts.length ? `/contact?${queryParts.join('&')}` : '/contact';
  const waMsg = `Hello MA Garments! I would like to discuss wholesale or custom garment manufacturing${topicParam ? ` (${topicParam})` : ''}. Please share details.`;

  return `    <section class="py-16 bg-slate-900 text-white relative overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="max-w-3xl mx-auto text-center space-y-6">
          <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 text-xs font-semibold">
            <span>${escapeHtml(badge)}</span>
          </div>
          <h2 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">${escapeHtml(heading)}</h2>
          <p class="text-slate-300 text-sm sm:text-base leading-relaxed">${escapeHtml(subtext)}</p>
          <div class="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a href="${contactUrl}" class="w-full sm:w-auto px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-lg shadow-md transition-all flex items-center justify-center gap-2">
              <span>Request Bulk / Custom Quote</span>
              <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
            <a href="https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(waMsg)}" target="_blank" rel="noopener noreferrer" class="w-full sm:w-auto px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm rounded-lg shadow-md transition-all flex items-center justify-center gap-2">
              <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
              <span>WhatsApp Factory Team</span>
            </a>
            <a href="tel:${BUSINESS.phoneCall}" class="w-full sm:w-auto px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm rounded-lg border border-slate-700 transition-all flex items-center justify-center gap-2">
              <span>Call: ${BUSINESS.phoneDisplay}</span>
            </a>
          </div>
          <div class="pt-4 text-xs text-slate-400 flex items-center justify-center gap-4 flex-wrap">
            <span>Sizes: M, L, XL, XXL</span>
            <span>•</span>
            <span>Manufactured in Sion, Mumbai</span>
            <span>•</span>
            <span>Standard MOQ: 100 Pcs (Custom orders quoted on enquiry)</span>
          </div>
        </div>
      </div>
    </section>`;
}

function renderFaqSection(faqs, title = 'Frequently Asked Questions') {
  if (!Array.isArray(faqs) || faqs.length === 0) return '';
  const items = faqs
    .map(
      (f) => `        <details class="group bg-white rounded-xl border border-slate-200 p-5 open:border-blue-300 open:shadow-xs transition-all">
          <summary class="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-sm sm:text-base text-slate-900">
            <span>${escapeHtml(f.q)}</span>
            <span class="text-blue-700 text-lg leading-none shrink-0 group-open:rotate-45 transition-transform">+</span>
          </summary>
          <p class="text-slate-600 text-xs sm:text-sm leading-relaxed mt-3 pt-3 border-t border-slate-100">${escapeHtml(f.a)}</p>
        </details>`
    )
    .join('\n');

  return `    <section class="py-14 bg-slate-50 border-t border-slate-200">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div class="text-center space-y-2">
          <span class="text-xs font-bold uppercase tracking-widest text-blue-700 block">B2B Buyer Answers</span>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">${escapeHtml(title)}</h2>
        </div>
        <div class="space-y-3">
${items}
        </div>
      </div>
    </section>`;
}

function buildFaqSchema(faqs) {
  if (!Array.isArray(faqs) || faqs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a
      }
    }))
  };
}

function wrapPage({
  title,
  description,
  canonicalPath,
  activeNav = '/',
  breadcrumbs = [],
  extraSchemas = [],
  mainContent = '',
  includeModals = false,
  includeProductsScript = false,
  includeContactScript = false
}) {
  const head = renderHead({
    title,
    description,
    canonicalPath,
    breadcrumbs,
    extraSchemas
  });

  const scripts = ['  <script src="js/products-data.js"></script>', '  <script src="js/main.js"></script>'];
  if (includeProductsScript) scripts.push('  <script src="js/products.js"></script>');
  if (includeContactScript) scripts.push('  <script src="js/contact.js"></script>');

  return `${head}

<body class="min-h-screen flex flex-col font-sans bg-slate-50 text-slate-900 antialiased selection:bg-blue-600 selection:text-white">
${renderTopNotice()}
${renderHeader(activeNav)}
${renderBreadcrumbs(breadcrumbs)}
  <main class="flex-1">
${mainContent}
  </main>
${renderFooter()}
${renderWhatsAppFloating()}
${includeModals ? renderProductModals() : ''}
${scripts.join('\n')}
</body>
</html>
`;
}

module.exports = {
  escapeHtml,
  toWebp,
  renderPicture,
  renderStaticProductCards,
  renderCTASection,
  renderFaqSection,
  buildFaqSchema,
  wrapPage
};
