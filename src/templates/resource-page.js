const { DOMAIN } = require('../data/site');
const {
  escapeHtml,
  renderPicture,
  renderStaticProductCards,
  renderCTASection,
  renderFaqSection,
  buildFaqSchema,
  wrapPage
} = require('./layout');

function renderDynamicFabricMatrix(allProducts) {
  const rows = allProducts
    .map((p) => {
      const specs = p.specifications || {};
      const colorNames = (p.colors || []).map((c) => c.name).join(', ');
      return `            <tr class="border-b border-slate-200 hover:bg-slate-50/80 transition-colors">
              <td class="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">${escapeHtml(p.name)}</td>
              <td class="py-3.5 px-4 text-slate-700">${escapeHtml(specs.fabricComposition || p.fabric || '—')}</td>
              <td class="py-3.5 px-4 font-semibold text-blue-800 whitespace-nowrap">${p.gsm ? `${escapeHtml(String(p.gsm))} GSM` : '—'}</td>
              <td class="py-3.5 px-4 text-slate-700">${escapeHtml(specs.ankleFinish || p.fit || '—')}</td>
              <td class="py-3.5 px-4 text-slate-700">${escapeHtml(specs.pockets || '—')}</td>
              <td class="py-3.5 px-4 text-slate-700">${(p.colors || []).length} Shades (${escapeHtml(colorNames)})</td>
            </tr>`;
    })
    .join('\n');

  return `    <!-- Verified Catalogue Matrix -->
    <section class="py-12 bg-white border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div class="max-w-3xl space-y-1.5">
          <span class="text-xs font-bold uppercase tracking-widest text-blue-700 block">Verified Sion Factory Specifications</span>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Side-by-Side Comparison of Manufactured Track Pant Fabrics</h2>
          <p class="text-xs sm:text-sm text-slate-600">All specifications below match our live manufacturing catalogue in sizes <strong>M, L, XL, and XXL</strong>. Sports shorts are also open for bulk specification enquiries.</p>
        </div>
        <div class="overflow-x-auto rounded-2xl border border-slate-200 shadow-2xs bg-white">
          <table class="w-full text-left text-xs sm:text-sm border-collapse min-w-[780px]">
            <thead class="bg-slate-100 text-slate-800 uppercase text-[11px] font-bold tracking-wider border-b border-slate-200">
              <tr>
                <th class="py-3.5 px-4">Manufactured Line</th>
                <th class="py-3.5 px-4">Fabric Blend</th>
                <th class="py-3.5 px-4">Weight</th>
                <th class="py-3.5 px-4">Bottom &amp; Fit</th>
                <th class="py-3.5 px-4">Pocket Construction</th>
                <th class="py-3.5 px-4">Verified Colorways</th>
              </tr>
            </thead>
            <tbody>
${rows}
            </tbody>
          </table>
        </div>
      </div>
    </section>`;
}

function renderArticleSections(sections) {
  return (sections || [])
    .map((sec) => {
      const paragraphsHtml = (sec.paragraphs || [])
        .map((p) => `<p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${escapeHtml(p)}</p>`)
        .join('\n          ');

      const bulletsHtml =
        sec.bullets && sec.bullets.length
          ? `<ul class="space-y-2.5 pt-1 text-xs sm:text-sm text-slate-700 list-disc pl-5">
            ${sec.bullets
              .map((b) =>
                typeof b === 'string'
                  ? `<li>${escapeHtml(b)}</li>`
                  : `<li><strong class="text-slate-900">${escapeHtml(b.lead)}:</strong> ${escapeHtml(b.text)}</li>`
              )
              .join('\n            ')}
          </ul>`
          : '';

      const checklistHtml =
        sec.checklist && sec.checklist.length
          ? `<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            ${sec.checklist
              .map(
                (item) => `<div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <h3 class="text-xs sm:text-sm font-bold text-slate-900">${escapeHtml(item.title)}</h3>
              <p class="text-xs text-slate-600 leading-relaxed">${escapeHtml(item.detail)}</p>
            </div>`
              )
              .join('\n            ')}
          </div>`
          : '';

      return `        <article class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-4">
          <h2 class="text-xl sm:text-2xl font-bold text-slate-900">${escapeHtml(sec.heading)}</h2>
          ${paragraphsHtml}
          ${bulletsHtml}
          ${checklistHtml}
        </article>`;
    })
    .join('\n');
}

function buildArticleSchema(articleDef, todayIso) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: articleDef.h1,
    description: articleDef.description,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${DOMAIN}${articleDef.slug}`
    },
    image: `${DOMAIN}/${articleDef.heroImage}`,
    author: { '@id': `${DOMAIN}/#organization` },
    publisher: { '@id': `${DOMAIN}/#organization` },
    datePublished: articleDef.datePublished || todayIso,
    dateModified: articleDef.dateModified || todayIso
  };
}

function renderResourcePage(articleDef, allProducts, buildDate) {
  const matchedProducts = (articleDef.productIds || [])
    .map((id) => allProducts.find((p) => p.id === id))
    .filter(Boolean);

  const hasProducts = matchedProducts.length > 0;
  const contactHref = `/contact?product=${encodeURIComponent(
    articleDef.contactProduct || 'All Track Pants Styles / General Inquiry'
  )}&topic=${encodeURIComponent(articleDef.topic || articleDef.breadcrumbName)}`;

  const comparisonBlock = articleDef.includeDynamicMatrix ? renderDynamicFabricMatrix(allProducts) : '';

  const productsBlock = hasProducts
    ? `    <!-- Featured Verified Products -->
    <section class="py-12 bg-white border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span class="text-xs font-bold uppercase tracking-widest text-blue-700 block mb-1">Explore Live Styles</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Verified Track Pants &amp; Joggers Referenced in This Guide</h2>
          </div>
          <a href="/products" class="text-xs sm:text-sm font-semibold text-blue-700 hover:underline shrink-0">View Full Catalogue →</a>
        </div>
        <div class="grid grid-cols-2 lg:grid-cols-${Math.min(matchedProducts.length, 4)} gap-3 sm:gap-6">
${renderStaticProductCards(matchedProducts, { priorityCount: 2 })}
        </div>
      </div>
    </section>`
    : '';

  const relatedHtml = (articleDef.relatedLinks || [])
    .map(
      (link) =>
        `          <a href="${link.href}" class="px-4 py-2.5 rounded-lg bg-white border border-slate-200 hover:border-blue-400 hover:text-blue-700 text-xs sm:text-sm font-semibold text-slate-800 transition-colors">${escapeHtml(
          link.label
        )} →</a>`
    )
    .join('\n');

  const mainContent = `    <!-- Article Header -->
    <section class="py-12 lg:py-16 bg-gradient-to-b from-slate-100/70 to-white border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div class="lg:col-span-7 space-y-5">
            <div class="flex flex-wrap items-center gap-2 text-xs">
              <a href="/resources" class="text-blue-700 font-semibold hover:underline">Resources &amp; Guides</a>
              <span class="text-slate-400">/</span>
              <span class="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 font-semibold">${escapeHtml(
                articleDef.badge
              )}</span>
            </div>
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">${escapeHtml(
              articleDef.h1
            )}</h1>
            <p class="text-slate-600 text-base sm:text-lg leading-relaxed">${escapeHtml(articleDef.intro)}</p>
            <div class="flex flex-wrap gap-2.5 text-xs font-semibold text-slate-700 pt-1">
              <span class="px-3 py-1.5 rounded-md bg-slate-100 border border-slate-200">B2B Wholesale Guide</span>
              <span class="px-3 py-1.5 rounded-md bg-slate-100 border border-slate-200">Manufactured in Sion, Mumbai</span>
              <span class="px-3 py-1.5 rounded-md bg-slate-100 border border-slate-200">Sizes: M, L, XL, XXL</span>
            </div>
            <div class="flex flex-col sm:flex-row gap-3 pt-1">
              <a href="${contactHref}" class="px-6 py-3.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm rounded-lg shadow-sm transition-all text-center">Discuss Bulk Requirements</a>
              <a href="/products" class="px-6 py-3.5 bg-white border border-slate-300 hover:border-slate-400 text-slate-800 font-semibold text-sm rounded-lg transition-all text-center">Inspect Product Catalogue</a>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="relative rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-white">
              ${renderPicture({
                src: articleDef.heroImage,
                alt: articleDef.heroAlt,
                width: articleDef.heroWidth || 1264,
                height: articleDef.heroHeight || 848,
                loading: '',
                fetchpriority: 'high',
                className: 'w-full h-[280px] sm:h-[340px] object-cover'
              })}
            </div>
          </div>
        </div>
      </div>
    </section>

${comparisonBlock}

    <!-- Guide Body Sections -->
    <section class="py-12 lg:py-14 bg-slate-50 border-b border-slate-200">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
${renderArticleSections(articleDef.sections)}

        <!-- Related Links -->
        <div class="pt-4 space-y-3">
          <h2 class="text-sm font-bold uppercase tracking-wider text-slate-500">Continue Exploring MA Garments Resources</h2>
          <div class="flex flex-wrap gap-2.5">
${relatedHtml}
          </div>
        </div>
      </div>
    </section>

${productsBlock}

${renderFaqSection(articleDef.faqs, 'Common Buyer Questions')}
${renderCTASection({
  badge: 'Direct Factory Desk • Sion, Mumbai',
  heading: 'Have Specific Fabric, Size Ratio or Bulk Track Pant Questions?',
  subtext:
    'Contact our Sion, Mumbai manufacturing unit directly to discuss track pants, sports pants, joggers, or bulk sports shorts enquiries.',
  productParam: articleDef.contactProduct || '',
  topicParam: articleDef.topic || articleDef.breadcrumbName
})}`;

  return wrapPage({
    title: articleDef.title,
    description: articleDef.description,
    canonicalPath: articleDef.slug,
    activeNav: '/resources',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Resources', url: '/resources' },
      { name: articleDef.breadcrumbName, url: articleDef.slug }
    ],
    extraSchemas: [buildArticleSchema(articleDef, buildDate), buildFaqSchema(articleDef.faqs)],
    mainContent,
    includeModals: hasProducts,
    includeProductsScript: hasProducts
  });
}

module.exports = { renderResourcePage };
