const { BUSINESS } = require('../data/site');
const {
  escapeHtml,
  renderPicture,
  renderStaticProductCards,
  renderCTASection,
  renderFaqSection,
  buildFaqSchema,
  wrapPage
} = require('./layout');

function renderLocationPage(loc, allProducts) {
  const matchedProducts = (loc.productIds || [])
    .map((id) => allProducts.find((p) => p.id === id))
    .filter(Boolean);

  const hasProducts = matchedProducts.length > 0;
  const contactHref = `/contact?city=${encodeURIComponent(loc.city)}&topic=${encodeURIComponent(
    `Wholesale & Bulk Enquiry - ${loc.city}`
  )}`;
  const waText = `Hello MA Garments! I am enquiring from ${loc.city} regarding wholesale / bulk track pants & sportswear manufacturing.`;
  const waHref = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(waText)}`;

  const pointsHtml = (loc.localMarketPoints || [])
    .map(
      (pt) => `          <div class="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 shadow-2xs space-y-2">
            <h3 class="text-sm sm:text-base font-bold text-slate-900">${escapeHtml(pt.title)}</h3>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${escapeHtml(pt.text)}</p>
          </div>`
    )
    .join('\n');

  const buyerListHtml = (loc.buyerProfiles || [])
    .map((b) => `            <li class="flex items-start gap-2"><span class="text-blue-700 font-bold">•</span><span>${escapeHtml(b)}</span></li>`)
    .join('\n');

  const neighborHtml = (loc.neighborLinks || [])
    .map(
      (n) =>
        `            <a href="${n.href}" class="px-4 py-2 rounded-lg bg-white border border-slate-200 hover:border-blue-400 hover:text-blue-700 text-xs font-semibold text-slate-800 transition-colors">${escapeHtml(
          n.label
        )} →</a>`
    )
    .join('\n');

  const provenanceBanner = loc.isHomeBase
    ? `<strong>Manufacturing Headquarters:</strong> All cutting, 4-thread overlock stitching, inspection, and packing occur directly at MA Garments' workshop in <strong>Sion, Mumbai</strong>.`
    : `<strong>Manufacturing Location Transparency:</strong> MA Garments manufactures exclusively at our factory in <strong>Sion, Mumbai</strong> (we do not operate factories, branches, or offices in ${escapeHtml(
        loc.city
      )}) and fulfills ${escapeHtml(loc.city)} wholesale &amp; bulk enquiries directly from Mumbai.`;

  const mainContent = `    <!-- Location Hero -->
    <section class="py-12 lg:py-16 bg-gradient-to-b from-slate-100/70 to-white border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-7 space-y-5">
            <span class="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold">${escapeHtml(
              loc.badge
            )}</span>
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">${escapeHtml(
              loc.h1
            )}</h1>
            <p class="text-slate-600 text-base sm:text-lg leading-relaxed">${escapeHtml(loc.intro)}</p>
            <div class="p-4 rounded-xl bg-blue-50/70 border border-blue-200 text-xs sm:text-sm text-slate-800 leading-relaxed">
              ${provenanceBanner}
            </div>
            <div class="flex flex-col sm:flex-row gap-3 pt-1">
              <a href="${contactHref}" class="px-6 py-3.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm rounded-lg shadow-sm transition-all text-center">Enquire From ${escapeHtml(
                loc.city
              )}</a>
              <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm rounded-lg shadow-sm transition-all text-center">WhatsApp Factory Desk</a>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="relative rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-white">
              ${renderPicture({
                src: loc.heroImage,
                alt: loc.heroAlt,
                width: loc.heroWidth || 1268,
                height: loc.heroHeight || 1240,
                loading: '',
                fetchpriority: 'high',
                className: 'w-full h-[320px] sm:h-[380px] object-cover'
              })}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Local Market & Supply Advantages -->
    <section class="py-14 bg-slate-50 border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div class="max-w-3xl space-y-2">
          <span class="text-xs font-bold uppercase tracking-widest text-blue-700 block">Regional Wholesale Context</span>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">${escapeHtml(
            loc.localMarketHeading
          )}</h2>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
${pointsHtml}
        </div>
      </div>
    </section>

    <!-- Verified Products Grid -->
    <section class="py-14 bg-white border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span class="text-xs font-bold uppercase tracking-widest text-blue-700 block mb-1">Products Available For ${escapeHtml(
              loc.city
            )} Orders</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Track Pants, Sports Pants &amp; Joggers (M, L, XL, XXL)</h2>
            <p class="text-xs sm:text-sm text-slate-600 mt-1">Switch colour swatches or open any product for 4 detailed angles and stitch specifications.</p>
          </div>
          <a href="/products" class="text-xs sm:text-sm font-semibold text-blue-700 hover:underline shrink-0">Full Wholesale Catalogue →</a>
        </div>
        <div class="grid grid-cols-2 lg:grid-cols-${Math.min(matchedProducts.length, 4)} gap-3 sm:gap-6">
${renderStaticProductCards(matchedProducts, { priorityCount: 2 })}
        </div>
      </div>
    </section>

    <!-- Buyer Profile, Capabilities & Cross Links -->
    <section class="py-14 bg-slate-50 border-b border-slate-200">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div class="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-4">
          <h2 class="text-xl sm:text-2xl font-bold text-slate-900">${escapeHtml(loc.buyerProfileHeading)}</h2>
          <ul class="space-y-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
${buyerListHtml}
          </ul>
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
            ${escapeHtml(loc.orderLogisticsNote)}
          </p>
        </div>

        <div class="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-4">
          <h2 class="text-lg font-bold text-slate-900">Manufacturing &amp; Product Links</h2>
          <div class="grid grid-cols-1 gap-2 text-xs font-semibold">
            <a href="/track-pants-manufacturer" class="px-3.5 py-2.5 rounded-lg bg-slate-50 hover:bg-blue-50 text-slate-800 hover:text-blue-700 border border-slate-200">Track Pants Manufacturer →</a>
            <a href="/sports-pants-manufacturer" class="px-3.5 py-2.5 rounded-lg bg-slate-50 hover:bg-blue-50 text-slate-800 hover:text-blue-700 border border-slate-200">Sports Pants Manufacturer →</a>
            <a href="/sports-shorts-manufacturer" class="px-3.5 py-2.5 rounded-lg bg-slate-50 hover:bg-blue-50 text-slate-800 hover:text-blue-700 border border-slate-200">Sports Shorts Bulk Enquiries →</a>
            <a href="/custom-garment-manufacturer" class="px-3.5 py-2.5 rounded-lg bg-slate-50 hover:bg-blue-50 text-slate-800 hover:text-blue-700 border border-slate-200">Requirement-Based Manufacturing →</a>
            <a href="/bulk-garment-manufacturer" class="px-3.5 py-2.5 rounded-lg bg-slate-50 hover:bg-blue-50 text-slate-800 hover:text-blue-700 border border-slate-200">Bulk Garment Manufacturing →</a>
          </div>
          <div class="pt-3 border-t border-slate-100 space-y-2">
            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500">Nearby Maharashtra Markets</h3>
            <div class="flex flex-wrap gap-2">
${neighborHtml}
            </div>
          </div>
        </div>
      </div>
    </section>

${renderFaqSection(loc.faqs, `${loc.city} Wholesale Buyer FAQs`)}
${renderCTASection({
  heading: `Start a Wholesale or Bulk Enquiry From ${loc.city}`,
  subtext: `Manufactured at our Sion, Mumbai unit across M, L, XL, and XXL. Share your ${loc.city} shop credentials and style preferences with our team.`,
  cityParam: loc.city,
  topicParam: `Bulk Enquiry from ${loc.city}`
})}`;

  return wrapPage({
    title: loc.title,
    description: loc.description,
    canonicalPath: loc.slug,
    activeNav: '/locations',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Locations', url: '/locations' },
      { name: loc.breadcrumbName, url: loc.slug }
    ],
    extraSchemas: [buildFaqSchema(loc.faqs)],
    mainContent,
    includeModals: hasProducts,
    includeProductsScript: hasProducts
  });
}

module.exports = { renderLocationPage };
