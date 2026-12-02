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

function renderLandingPage(pageDef, allProducts) {
  const matchedProducts = (pageDef.productIds || [])
    .map((id) => allProducts.find((p) => p.id === id))
    .filter(Boolean);

  const hasProducts = matchedProducts.length > 0;
  const contactHref = `/contact?product=${encodeURIComponent(
    pageDef.contactProduct || 'All Track Pants Styles / General Inquiry'
  )}&topic=${encodeURIComponent(pageDef.topic || pageDef.breadcrumbName)}`;

  const waText = `Hello MA Garments! I am enquiring regarding ${pageDef.breadcrumbName} (${pageDef.topic}). Please share wholesale details.`;
  const waHref = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(waText)}`;

  const highlightsHtml = (pageDef.highlights || [])
    .map(
      (h) => `          <div class="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 shadow-2xs space-y-2">
            <h3 class="text-sm sm:text-base font-bold text-slate-900">${escapeHtml(h.title)}</h3>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${escapeHtml(h.text)}</p>
          </div>`
    )
    .join('\n');

  const sectionsHtml = (pageDef.sections || [])
    .map(
      (sec) => `        <div class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-3">
          <h2 class="text-xl sm:text-2xl font-bold text-slate-900">${escapeHtml(sec.heading)}</h2>
          ${sec.body
            .map((p) => `<p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${escapeHtml(p)}</p>`)
            .join('\n          ')}
        </div>`
    )
    .join('\n');

  const relatedHtml = (pageDef.relatedLinks || [])
    .map(
      (link) =>
        `          <a href="${link.href}" class="px-4 py-2.5 rounded-lg bg-white border border-slate-200 hover:border-blue-400 hover:text-blue-700 text-xs sm:text-sm font-semibold text-slate-800 transition-colors">${escapeHtml(
          link.label
        )} →</a>`
    )
    .join('\n');

  const productsBlock = hasProducts
    ? `    <!-- Verified Manufactured Styles -->
    <section class="py-14 bg-white border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span class="text-xs font-bold uppercase tracking-widest text-blue-700 block mb-1">Verified MA Garments Catalogue</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Relevant Manufactured Lines (Sizes M, L, XL, XXL)</h2>
            <p class="text-xs sm:text-sm text-slate-600 mt-1">Click color swatches to switch shades or open any card for 4 detail views (Full, Waist, Pocket, Bottom).</p>
          </div>
          <a href="/products" class="text-xs sm:text-sm font-semibold text-blue-700 hover:underline shrink-0">View Full Catalogue →</a>
        </div>
        <div class="grid grid-cols-2 lg:grid-cols-${Math.min(matchedProducts.length, 4)} gap-3 sm:gap-6">
${renderStaticProductCards(matchedProducts, { priorityCount: 2 })}
        </div>
      </div>
    </section>`
    : '';

  const mainContent = `    <!-- Hero -->
    <section class="py-12 lg:py-16 bg-gradient-to-b from-slate-100/70 to-white border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-7 space-y-5">
            <span class="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold">${escapeHtml(
              pageDef.badge
            )}</span>
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">${escapeHtml(
              pageDef.h1
            )}</h1>
            <p class="text-slate-600 text-base sm:text-lg leading-relaxed">${escapeHtml(pageDef.intro)}</p>
            <div class="flex flex-wrap gap-3 text-xs font-semibold text-slate-700 pt-1">
              <span class="px-3 py-1.5 rounded-md bg-slate-100 border border-slate-200">Sizes: M, L, XL, XXL</span>
              <span class="px-3 py-1.5 rounded-md bg-slate-100 border border-slate-200">Factory: Sion, Mumbai</span>
              <span class="px-3 py-1.5 rounded-md bg-slate-100 border border-slate-200">B2B Wholesale &amp; Custom Orders</span>
            </div>
            <div class="flex flex-col sm:flex-row gap-3 pt-2">
              <a href="${contactHref}" class="px-6 py-3.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm rounded-lg shadow-sm transition-all text-center">Request Bulk / Custom Quote</a>
              <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm rounded-lg shadow-sm transition-all text-center">WhatsApp Factory Desk</a>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="relative rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-white">
              ${renderPicture({
                src: pageDef.heroImage,
                alt: pageDef.heroAlt,
                width: pageDef.heroWidth || 1268,
                height: pageDef.heroHeight || 1240,
                loading: '',
                fetchpriority: 'high',
                className: 'w-full h-[320px] sm:h-[380px] object-cover'
              })}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Highlights Grid -->
    <section class="py-14 bg-slate-50 border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div class="max-w-3xl space-y-2">
          <span class="text-xs font-bold uppercase tracking-widest text-blue-700 block">Manufacturing Standards</span>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">${escapeHtml(
            pageDef.highlightsTitle
          )}</h2>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
${highlightsHtml}
        </div>
      </div>
    </section>

${productsBlock}

    <!-- Detailed Information -->
    <section class="py-14 bg-slate-50 border-b border-slate-200">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
${sectionsHtml}

        <!-- Related Internal Links -->
        <div class="pt-4 space-y-3">
          <h2 class="text-sm font-bold uppercase tracking-wider text-slate-500">Related Products &amp; Manufacturing Guides</h2>
          <div class="flex flex-wrap gap-2.5">
${relatedHtml}
          </div>
        </div>
      </div>
    </section>

${renderFaqSection(pageDef.faqs, 'Frequently Asked Questions')}
${renderCTASection({
  productParam: pageDef.contactProduct || '',
  topicParam: pageDef.topic || pageDef.breadcrumbName
})}`;

  return wrapPage({
    title: pageDef.title,
    description: pageDef.description,
    canonicalPath: pageDef.slug,
    activeNav: pageDef.activeNav,
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: pageDef.breadcrumbName, url: pageDef.slug }
    ],
    extraSchemas: [buildFaqSchema(pageDef.faqs)],
    mainContent,
    includeModals: hasProducts,
    includeProductsScript: hasProducts
  });
}

module.exports = { renderLandingPage };
