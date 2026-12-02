const { BUSINESS, NAV_DROPDOWNS } = require('../data/site');
const {
  escapeHtml,
  renderPicture,
  renderStaticProductCards,
  renderCTASection,
  renderFaqSection,
  buildFaqSchema,
  wrapPage
} = require('./layout');

function buildHomePage(products) {
  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);

  const homeFaqs = [
    {
      q: 'What products does MA Garments manufacture at its Mumbai factory?',
      a: 'We manufacture men\'s track pants, sports pants, joggers, and handle bulk and custom enquiries for sports shorts from our factory unit in Sion, Mumbai.'
    },
    {
      q: 'What sizes are available for wholesale and custom bulk orders?',
      a: 'All standard manufactured track pants and bottom-wear lines are graded in four core sizes: M, L, XL, and XXL.'
    },
    {
      q: 'Can wholesalers and retailers discuss requirement-based garment specifications?',
      a: 'Yes. Buyers can discuss preferred fabrics, colour choices, cut styles, pocket builds, and size ratios across M, L, XL, and XXL directly with our Sion factory desk based on workshop feasibility.'
    },
    {
      q: 'What is the minimum order quantity (MOQ) at MA Garments?',
      a: 'Our existing website terms list 100 pieces for standard wholesale packs. For requirement-based bulk orders or special size ratios, MOQ and production terms are confirmed upon enquiry.'
    },
    {
      q: 'Does MA Garments supply wholesale buyers outside Mumbai?',
      a: 'Yes. While all cutting, stitching, finishing, and inspection take place in Sion, Mumbai, we supply wholesalers, clothing retailers, and distributors across Maharashtra, Gujarat, neighbouring states, and pan-India transport hubs.'
    }
  ];

  const mainContent = `    <!-- 1. Hero Section -->
    <section class="relative overflow-hidden bg-gradient-to-b from-slate-100/70 via-white to-slate-50/50 border-b border-slate-200/80 pt-10 pb-16 lg:pt-16 lg:pb-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div class="lg:col-span-7 space-y-6">
            <div class="hero-badge inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/80 text-blue-800 text-xs font-semibold shadow-2xs">
              <span class="relative flex h-2 w-2">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              <span>Est. 1986 • Sion, Mumbai Garment Factory • Sizes M, L, XL, XXL • Pan-India Wholesale</span>
            </div>

            <h1 class="hero-title text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Track Pants, Sports Pants &amp; Shorts Manufacturer in Mumbai – <span class="text-blue-700">Bulk &amp; Custom Manufacturing</span>
            </h1>

            <p class="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
              Established in 1986, MA Garments operates a dedicated B2B garment manufacturing unit in <strong>Sion, Mumbai</strong>, supplying wholesalers, clothing retailers, distributors, and sportswear brands across Maharashtra, Gujarat, and India with consistent fitting across <strong>M, L, XL, and XXL</strong>.
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div class="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-700">
                <span class="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] font-bold shrink-0">✓</span>
                <span>In-House Cutting, Stitching &amp; QC in Sion</span>
              </div>
              <div class="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-700">
                <span class="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] font-bold shrink-0">✓</span>
                <span>200–300 Pcs Daily Factory Output</span>
              </div>
              <div class="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-700">
                <span class="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] font-bold shrink-0">✓</span>
                <span>Requirement-Based Bulk Garment Manufacturing</span>
              </div>
              <div class="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-700">
                <span class="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] font-bold shrink-0">✓</span>
                <span>Direct Wholesale &amp; Bulk Supply Across India</span>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a href="/products" class="px-6 py-3.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm rounded-lg shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 text-center">
                <span>Explore Wholesale Catalogue</span>
                <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </a>
              <a href="/contact" class="px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 text-center">
                <span>Request Bulk / Custom Quote</span>
              </a>
              <a href="https://wa.me/${BUSINESS.whatsappNumber}?text=Hello%20MA%20Garments!%20I%20would%20like%20to%20enquire%20about%20wholesale%20%2F%20custom%20track%20pants%20manufacturing." target="_blank" rel="noopener noreferrer" class="px-5 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 text-center">
                <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          <div class="lg:col-span-5 relative">
            <div class="relative rounded-2xl overflow-hidden border border-slate-200/90 shadow-xl bg-slate-900 group">
              ${renderPicture({
                src: 'images/factory/hero-workshop.jpg',
                alt: 'MA Garments Track Pants and Sportswear Stitching Workshop in Sion Mumbai',
                width: 1376,
                height: 768,
                loading: '',
                fetchpriority: 'high',
                className: 'hero-workshop-img w-full h-[260px] sm:h-[380px] lg:h-[460px] object-cover group-hover:scale-102 transition-transform duration-500'
              })}
              <div class="hero-overlay-badge absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 bg-white/95 backdrop-blur-md p-3 sm:p-4 rounded-xl border border-white/60 shadow-lg flex items-center justify-between gap-3">
                <div>
                  <span class="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-blue-700 block">Manufacturing Floor</span>
                  <p class="text-xs sm:text-sm font-bold text-slate-900">Sion Facility, Mumbai</p>
                  <p class="text-[11px] sm:text-xs text-slate-500">Lines: Track Pants, Sports Pants &amp; Bulk Shorts</p>
                </div>
                <div class="text-right shrink-0">
                  <span class="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 sm:px-2.5 py-1 rounded-full border border-emerald-200">
                    <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>Production Active</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Factory Production Metrics -->
    <section class="py-12 bg-white border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="stats-grid-container grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          <div class="stats-card bg-slate-50/70 rounded-xl p-4 sm:p-6 border border-slate-200 hover:border-slate-300 hover:bg-white transition-all shadow-2xs">
            <div class="flex items-baseline gap-1 sm:gap-1.5">
              <span class="stat-number text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">200–300</span>
              <span class="stat-unit text-[10px] sm:text-xs font-semibold text-blue-700 uppercase">Pcs / Day</span>
            </div>
            <div class="stat-title font-semibold text-slate-800 text-xs sm:text-sm mt-1">Daily Production Output</div>
            <p class="stat-desc text-slate-500 text-[11px] sm:text-xs mt-1 leading-relaxed">In-house cutting, stitching, finishing &amp; inspection in Sion</p>
          </div>

          <div class="stats-card bg-slate-50/70 rounded-xl p-4 sm:p-6 border border-slate-200 hover:border-slate-300 hover:bg-white transition-all shadow-2xs">
            <div class="flex items-baseline gap-1 sm:gap-1.5">
              <span class="stat-number text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">15–20</span>
              <span class="stat-unit text-[10px] sm:text-xs font-semibold text-blue-700 uppercase">Tailors</span>
            </div>
            <div class="stat-title font-semibold text-slate-800 text-xs sm:text-sm mt-1">Skilled Workforce</div>
            <p class="stat-desc text-slate-500 text-[11px] sm:text-xs mt-1 leading-relaxed">Pattern masters, overlock operators &amp; quality checkers</p>
          </div>

          <div class="stats-card bg-slate-50/70 rounded-xl p-4 sm:p-6 border border-slate-200 hover:border-slate-300 hover:bg-white transition-all shadow-2xs">
            <div class="flex items-baseline gap-1 sm:gap-1.5">
              <span class="stat-number text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">M–XXL</span>
              <span class="stat-unit text-[10px] sm:text-xs font-semibold text-blue-700 uppercase">4 Sizes</span>
            </div>
            <div class="stat-title font-semibold text-slate-800 text-xs sm:text-sm mt-1">Graded Pattern Stencils</div>
            <p class="stat-desc text-slate-500 text-[11px] sm:text-xs mt-1 leading-relaxed">Standard assortment across M, L, XL, and XXL</p>
          </div>

          <div class="stats-card bg-slate-50/70 rounded-xl p-4 sm:p-6 border border-slate-200 hover:border-slate-300 hover:bg-white transition-all shadow-2xs">
            <div class="flex items-baseline gap-1 sm:gap-1.5">
              <span class="stat-number text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">100</span>
              <span class="stat-unit text-[10px] sm:text-xs font-semibold text-blue-700 uppercase">Pcs MOQ</span>
            </div>
            <div class="stat-title font-semibold text-slate-800 text-xs sm:text-sm mt-1">Standard Wholesale Pack</div>
            <p class="stat-desc text-slate-500 text-[11px] sm:text-xs mt-1 leading-relaxed">Requirement-based specs confirmed per enquiry</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Featured Manufactured Products (Static Fallback + Hydrated) -->
    <section class="py-16 bg-white border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span class="text-xs font-bold uppercase tracking-widest text-blue-700 block mb-1">Manufactured In Sion, Mumbai</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Featured Wholesale Track Pants &amp; Joggers</h2>
            <p class="text-slate-600 text-sm mt-2 max-w-2xl">
              High-demand styles cut and stitched on our factory floor with interactive shade previews across M, L, XL, and XXL.
            </p>
          </div>
          <a href="/products" class="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors shrink-0">
            <span>View Full Catalogue (5 Core Lines)</span>
            <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
        </div>

        <div id="featured-products-grid" class="featured-products-grid grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
${renderStaticProductCards(featuredProducts, { priorityCount: 2 })}
        </div>

        <div class="mt-10 bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div class="space-y-1 text-center sm:text-left">
            <h3 class="text-base sm:text-lg font-bold text-slate-900">Need bulk garment manufacturing or requirement-based sizing?</h3>
            <p class="text-slate-600 text-xs sm:text-sm">Share your reference garment, fabric preference, colour choices, and M–XXL size assortment with our Sion production team.</p>
          </div>
          <a href="/bulk-garment-manufacturer" class="shrink-0 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm rounded-lg shadow-xs transition-colors">Explore Bulk Manufacturing</a>
        </div>
      </div>
    </section>

    <!-- 4. Verified Product Categories & Landing Pages -->
    <section class="py-16 bg-slate-50/70 border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span class="text-xs font-bold uppercase tracking-widest text-blue-700 block mb-1">Core Product Lines &amp; Categories</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Verified Garment Categories Manufactured by MA Garments</h2>
            <p class="text-slate-600 text-sm mt-2 max-w-2xl">Explore dedicated category pages for wholesale track pants, athletic sports pants, joggers, and bulk sports shorts enquiries.</p>
          </div>
          <a href="/track-pants-manufacturer" class="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors shrink-0">
            <span>Track Pants Overview →</span>
          </a>
        </div>

        <div class="category-grid-container grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          <a href="/track-pants-manufacturer" class="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div class="text-xs font-semibold text-blue-700 mb-1">220 GSM • 6 Colors • 4-Way Stretch</div>
              <h3 class="text-base sm:text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-700">4-Way Athletic Track Pants</h3>
              <p class="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">88% Micro Polyester, 12% Spandex NS Lycra with waterproof zipper pockets and ribbed elastic waistband.</p>
            </div>
            <span class="text-xs font-semibold text-blue-700">Explore Track Pants Manufacturing →</span>
          </a>

          <a href="/sports-pants-manufacturer" class="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div class="text-xs font-semibold text-blue-700 mb-1">220 GSM • Camo &amp; Dotted Lycra</div>
              <h3 class="text-base sm:text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-700">Sports Pants &amp; Training Lowers</h3>
              <p class="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">Military Camo NS Lycra and Dyson Fine Dotted Lycra engineered for athletic movement and gym stores.</p>
            </div>
            <span class="text-xs font-semibold text-blue-700">Explore Sports Pants →</span>
          </a>

          <a href="/joggers-manufacturer" class="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div class="text-xs font-semibold text-blue-700 mb-1">200 GSM • 90% Nylon / 10% Spandex</div>
              <h3 class="text-base sm:text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-700">NS Cargo &amp; Cuffed Joggers</h3>
              <p class="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">Lightweight micro-stretch parachute joggers with dual mid-thigh cargo flap pockets and ruched cuffs.</p>
            </div>
            <span class="text-xs font-semibold text-blue-700">Explore Joggers Manufacturer →</span>
          </a>

          <a href="/gym-track-pants" class="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div class="text-xs font-semibold text-blue-700 mb-1">220 GSM • Textured Ribbed Poly-Lycra</div>
              <h3 class="text-base sm:text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-700">Code Common &amp; Gym Track Pants</h3>
              <p class="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">Horizontal ribbed melange weave with D-type scoop pockets, coin zipper compartment, and crest detailing.</p>
            </div>
            <span class="text-xs font-semibold text-blue-700">Explore Gym Track Pants →</span>
          </a>

          <a href="/sports-shorts-manufacturer" class="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div class="text-xs font-semibold text-amber-700 mb-1">Bulk &amp; Custom Orders on Enquiry</div>
              <h3 class="text-base sm:text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-700">Sports Shorts Manufacturing</h3>
              <p class="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">Men's sports shorts manufactured to buyer requirements and custom specs from our Sion workshop in sizes M–XXL.</p>
            </div>
            <span class="text-xs font-semibold text-blue-700">Enquire for Sports Shorts →</span>
          </a>

          <a href="/wholesale-track-pants" class="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div class="text-xs font-semibold text-blue-700 mb-1">Dealers • Retailers • Distributors</div>
              <h3 class="text-base sm:text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-700">Wholesale Bulk Carton Supply</h3>
              <p class="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">12 pcs inner bundles, 120 pcs corrugated master cartons, and assorted M, L, XL, XXL stock packs.</p>
            </div>
            <span class="text-xs font-semibold text-blue-700">Explore Wholesale Supply →</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 5. Bulk Garment Manufacturing & Specification-Based Production -->
    <section class="py-16 bg-white border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div class="lg:col-span-5 space-y-4">
            <span class="text-xs font-bold uppercase tracking-widest text-blue-700 block">Manufacturing Capabilities</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Bulk Garment Manufacturing &amp; Specification-Based Supply</h2>
            <p class="text-slate-600 text-sm leading-relaxed">
              From our dedicated workshop in Sion, Mumbai, MA Garments handles wholesale carton orders alongside bulk production tailored to agreed garment cuts, fabrics, colourways, and M, L, XL, XXL size breakdowns.
            </p>
            <div class="flex flex-wrap gap-2 pt-2">
              <a href="/bulk-garment-manufacturer" class="px-4 py-2 rounded-lg bg-blue-50 text-blue-800 border border-blue-200 text-xs font-semibold hover:bg-blue-100 transition-colors">Bulk Garment Manufacturing</a>
              <a href="/custom-garment-manufacturer" class="px-4 py-2 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 text-xs font-semibold hover:bg-slate-200 transition-colors">Requirement-Based Manufacturing</a>
              <a href="/wholesale-sportswear" class="px-4 py-2 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 text-xs font-semibold hover:bg-slate-200 transition-colors">Wholesale Sportswear</a>
            </div>
          </div>

          <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span class="text-xs font-black text-blue-700">STEP 01</span>
              <h3 class="text-sm font-bold text-slate-900 mt-1">Share Product Requirements</h3>
              <p class="text-xs text-slate-600 mt-1">Buyer shares product requirements, style selection, or a physical/visual reference design.</p>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span class="text-xs font-black text-blue-700">STEP 02</span>
              <h3 class="text-sm font-bold text-slate-900 mt-1">Sizes, Colours &amp; Fabric Specs</h3>
              <p class="text-xs text-slate-600 mt-1">Discuss size mix across M, L, XL, XXL, colour preferences, and fabric options.</p>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span class="text-xs font-black text-blue-700">STEP 03</span>
              <h3 class="text-sm font-bold text-slate-900 mt-1">Pocket, Hem &amp; Construction Review</h3>
              <p class="text-xs text-slate-600 mt-1">Pocket style, waistband elastic, drawstring finish, and cuff vs straight hem details are aligned.</p>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span class="text-xs font-black text-blue-700">STEP 04–06</span>
              <h3 class="text-sm font-bold text-slate-900 mt-1">Feasibility, Confirmation &amp; Production</h3>
              <p class="text-xs text-slate-600 mt-1">Order quantity and production feasibility are evaluated, terms confirmed, and Sion workshop manufacturing begins.</p>
            </div>
          </div>
        </div>

        <!-- Factory Gallery -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-xs">
            ${renderPicture({
              src: 'images/factory/fabric-cutting.jpg',
              alt: 'Precision Fabric Cutting Table at MA Garments Factory Sion Mumbai',
              width: 1264,
              height: 848,
              loading: 'lazy',
              className: 'w-full h-[260px] object-cover'
            })}
            <div class="p-4">
              <h3 class="text-sm font-bold text-slate-900">Master Cutting Table &amp; Size Grading</h3>
              <p class="text-xs text-slate-600 mt-1">Multi-layer fabric spreading and precision cutting for M, L, XL, and XXL consistency.</p>
            </div>
          </div>
          <div class="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-xs">
            ${renderPicture({
              src: 'images/factory/quality-packaging.jpg',
              alt: 'Finishing, Quality Checking and Carton Packaging at MA Garments Sion',
              width: 1264,
              height: 848,
              loading: 'lazy',
              className: 'w-full h-[260px] object-cover'
            })}
            <div class="p-4">
              <h3 class="text-sm font-bold text-slate-900">Quality Check &amp; Wholesale Carton Boxing</h3>
              <p class="text-xs text-slate-600 mt-1">Seam inspection, thread trimming, steam pressing, polybagging, and corrugated carton bundling.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. Locations We Serve Preview -->
    <section class="py-14 bg-slate-50 border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-2xs">
          <div class="space-y-2 max-w-2xl">
            <span class="text-xs font-bold uppercase tracking-widest text-blue-700 block">Mumbai Manufacturing • Pan-India Supply</span>
            <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">Supplying Wholesale Buyers Across Maharashtra, Gujarat &amp; India</h2>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Every garment is manufactured at our Sion, Mumbai facility. From Dadar, Crawford Market, Thane, Navi Mumbai, and Pune to Surat, Ahmedabad, Indore, Bengaluru, and Hyderabad, we coordinate dispatches via Mumbai and Bhiwandi transport carriers.
            </p>
          </div>
          <div class="flex flex-wrap gap-2 shrink-0">
            <a href="/locations" class="px-5 py-3 bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors">View Locations Served Hub →</a>
            <a href="/garment-factory-mumbai" class="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-semibold rounded-lg transition-colors">Mumbai Factory Profile</a>
          </div>
        </div>
      </div>
    </section>

${renderFaqSection(homeFaqs, 'Wholesale & Manufacturing FAQs')}
${renderCTASection({
  heading: 'Ready to Source Track Pants, Sports Pants & Shorts Directly From Mumbai?',
  subtext: 'Connect with our Sion manufacturing desk for wholesale catalogues, custom production enquiries, and sample discussions.'
})}`;

  return wrapPage({
    title: 'Track Pants Manufacturer in Mumbai | MA Garments',
    description:
      'MA Garments manufactures track pants, sports pants & bulk sports shorts on enquiry in Sion, Mumbai for wholesale buyers across India (M–XXL).',
    canonicalPath: '/',
    activeNav: '/',
    breadcrumbs: [{ name: 'Home', url: '/' }],
    extraSchemas: [buildFaqSchema(homeFaqs)],
    mainContent,
    includeModals: true,
    includeProductsScript: true
  });
}

function buildProductsPage(products, categories) {
  const categoryButtons = categories
    .map((cat, idx) => {
      const active = idx === 0;
      const cls = active
        ? 'category-filter-btn px-3.5 py-2 rounded-lg text-xs font-semibold transition-all bg-blue-700 text-white shadow-2xs cursor-pointer'
        : 'category-filter-btn px-3.5 py-2 rounded-lg text-xs font-semibold transition-all bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer';
      return `            <button type="button" class="${cls}" data-category="${escapeHtml(cat)}" aria-pressed="${active}">${escapeHtml(cat)}</button>`;
    })
    .join('\n');

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Wholesale Track Pants Catalogue | MA Garments Mumbai',
    url: `${BUSINESS.domain}/products`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: products.map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: p.name,
        description: p.description,
        image: `${BUSINESS.domain}/${p.image}`
      }))
    }
  };

  const mainContent = `    <section class="py-10 lg:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div class="border-b border-slate-200 pb-8 space-y-4">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold">
            <span>Factory Catalogue • Wholesale &amp; Custom Bulk Enquiries</span>
          </div>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Wholesale Track Pants &amp; Sports Lowers Collection
          </h1>
          <p class="text-slate-600 text-sm sm:text-base max-w-3xl leading-relaxed">
            Every manufactured track pant style shown below is cut, stitched, and quality-checked in our Sion, Mumbai factory in sizes <strong>M, L, XL, and XXL</strong>. Need requirement-based fabric/size bulk orders or sports shorts enquiries? Explore our specialised pages below.
          </p>
          <div class="flex flex-wrap gap-2 pt-1 text-xs">
            <a href="/track-pants-manufacturer" class="px-3 py-1.5 rounded-md bg-white border border-slate-200 hover:border-blue-400 font-semibold text-slate-700 hover:text-blue-700">Track Pants Manufacturer</a>
            <a href="/sports-pants-manufacturer" class="px-3 py-1.5 rounded-md bg-white border border-slate-200 hover:border-blue-400 font-semibold text-slate-700 hover:text-blue-700">Sports Pants Manufacturer</a>
            <a href="/sports-shorts-manufacturer" class="px-3 py-1.5 rounded-md bg-white border border-slate-200 hover:border-blue-400 font-semibold text-slate-700 hover:text-blue-700">Sports Shorts Enquiries</a>
            <a href="/custom-track-pants" class="px-3 py-1.5 rounded-md bg-white border border-slate-200 hover:border-blue-400 font-semibold text-slate-700 hover:text-blue-700">Custom Track Pants</a>
            <a href="/joggers-manufacturer" class="px-3 py-1.5 rounded-md bg-white border border-slate-200 hover:border-blue-400 font-semibold text-slate-700 hover:text-blue-700">Joggers Manufacturer</a>
          </div>
        </div>

        <h2 class="sr-only">Filter &amp; Product Catalogue</h2>
        <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-4">
          <div class="flex flex-col md:flex-row items-center justify-between gap-4">
            <div class="flex items-center gap-2 flex-wrap w-full md:w-auto">
              <span class="text-xs font-semibold text-slate-500 mr-1">Filter Fabric:</span>
${categoryButtons}
            </div>
            <div class="relative w-full md:w-64">
              <svg class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <input type="text" id="product-search-input" placeholder="Search style or fabric..." class="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all text-slate-800 placeholder:text-slate-400" />
            </div>
          </div>
          <div class="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
            <span>Showing <strong id="products-count" class="text-slate-900">5</strong> wholesale styles<span id="selected-category-info"></span></span>
            <span class="hidden sm:inline">Click any color swatch to preview • Click card for 4 detail views &amp; specifications</span>
          </div>
        </div>

        <div id="products-grid" class="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
${renderStaticProductCards(products, { priorityCount: 2 })}
        </div>

        <div id="products-empty-state" class="hidden text-center py-16 bg-white rounded-2xl border border-slate-200 space-y-3">
          <h3 class="text-base font-bold text-slate-800">No Matching Styles Found</h3>
          <p class="text-xs text-slate-500 max-w-sm mx-auto">Try clearing your search or selecting "All Products" to inspect all 5 wholesale styles.</p>
          <button id="reset-filters-btn" type="button" class="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer">Reset Filters</button>
        </div>

        <div class="bg-slate-900 text-white rounded-2xl p-8 sm:p-10 border border-slate-800 space-y-6">
          <div class="max-w-3xl space-y-2">
            <span class="text-xs font-bold uppercase tracking-widest text-amber-400 block">B2B Ordering Guide</span>
            <h2 class="text-xl sm:text-2xl font-bold tracking-tight text-white">Wholesale Cartons &amp; Custom Production Terms</h2>
            <p class="text-slate-300 text-xs sm:text-sm leading-relaxed">
              We manufacture directly in Sion, Mumbai for wholesale traders, retail garment showrooms, and sportswear distributors across India.
            </p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-300">
            <div class="p-4 rounded-xl bg-slate-800/80 border border-slate-700 space-y-1.5">
              <strong class="text-white block text-sm">1. Standard Assortment (M–XXL)</strong>
              <p>Standard wholesale cartons include M, L, XL, and XXL sizes in 12-piece inner bundles and 120-piece master cartons.</p>
            </div>
            <div class="p-4 rounded-xl bg-slate-800/80 border border-slate-700 space-y-1.5">
              <strong class="text-white block text-sm">2. Requirement-Based Specs &amp; Ratios</strong>
              <p>Fabric choices, colour assortment, cut preferences, and M–XXL size breakdowns can be discussed on bulk runs.</p>
            </div>
            <div class="p-4 rounded-xl bg-slate-800/80 border border-slate-700 space-y-1.5">
              <strong class="text-white block text-sm">3. Pan-India Dispatch</strong>
              <p>Direct local pickup/delivery in Mumbai and transport parcel dispatch across Maharashtra, Gujarat, and India.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
${renderCTASection({
  heading: 'Need Wholesale Rates or Custom Sample Pieces?',
  subtext: 'Send your selected styles directly via WhatsApp or submit a bulk quotation request.'
})}`;

  return wrapPage({
    title: 'Wholesale Track Pants Catalogue | MA Garments Mumbai',
    description:
      'Explore men\'s track pants and sports pants manufactured by MA Garments in sizes M, L, XL, XXL. Wholesale & bulk orders from our Sion, Mumbai factory.',
    canonicalPath: '/products',
    activeNav: '/products',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Products', url: '/products' }
    ],
    extraSchemas: [itemListSchema],
    mainContent,
    includeModals: true,
    includeProductsScript: true
  });
}

function buildAboutPage() {
  const mainContent = `    <div class="py-12 lg:py-20 space-y-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div class="max-w-3xl space-y-4">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold">
            <span>Factory Profile &amp; Operational Background • Est. 1986 • Sion, Mumbai</span>
          </div>
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            A Focused Track Pants Manufacturing Factory in Sion, Mumbai
          </h1>
          <p class="text-slate-600 text-base sm:text-lg leading-relaxed">
            Established in 1986, MA Garments supplies wholesale garment dealers, clothing retailers, distributors, and sportswear brands across India directly from our Sion, Mumbai production unit — manufacturing men's track pants, sports pants, joggers, and handling custom bulk sports shorts orders in sizes M, L, XL, and XXL.
          </p>
        </div>

        <div class="about-metrics-grid grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 bg-white p-4 sm:p-8 rounded-2xl border border-slate-200 shadow-xs">
          <div class="space-y-1 border-b sm:border-b-0 sm:border-r border-slate-100 pb-4 sm:pb-0 sm:pr-4">
            <span class="text-xs font-semibold text-slate-500 uppercase">Daily Production Capacity</span>
            <div class="text-2xl sm:text-3xl font-extrabold text-slate-900">200–300 Pcs</div>
            <p class="text-xs text-slate-500">Dedicated in-house cutting &amp; overlock lines</p>
          </div>
          <div class="space-y-1 border-b sm:border-b-0 lg:border-r border-slate-100 pb-4 sm:pb-0 sm:pr-4">
            <span class="text-xs font-semibold text-slate-500 uppercase">Factory Workforce</span>
            <div class="text-2xl sm:text-3xl font-extrabold text-slate-900">15–20 Staff</div>
            <p class="text-xs text-slate-500">Cutting masters, skilled tailors &amp; QC checkers</p>
          </div>
          <div class="space-y-1 border-b sm:border-b-0 sm:border-r border-slate-100 pb-4 sm:pb-0 sm:pr-4">
            <span class="text-xs font-semibold text-slate-500 uppercase">Graded Sizes</span>
            <div class="text-2xl sm:text-3xl font-extrabold text-slate-900">M, L, XL, XXL</div>
            <p class="text-xs text-slate-500">Consistent pattern stencils across every batch</p>
          </div>
          <div class="space-y-1">
            <span class="text-xs font-semibold text-slate-500 uppercase">Factory Location</span>
            <div class="text-2xl sm:text-3xl font-extrabold text-slate-900">Sion, Mumbai</div>
            <p class="text-xs text-slate-500">Single workshop in Mumbai serving pan-India</p>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-6 space-y-5">
            <span class="text-xs font-bold uppercase tracking-widest text-blue-700 block">Our Manufacturing Focus</span>
            <h2 class="text-2xl sm:text-3xl font-bold text-slate-900">Direct B2B Manufacturing Without Middlemen</h2>
            <p class="text-slate-600 text-sm leading-relaxed">
              Rather than spreading resources thin across unrelated garment categories, MA Garments focuses strictly on bottom-wear — track pants, sports pants, joggers, and custom bulk sports shorts orders. That focus keeps our pattern grading tight, stitching tension calibrated for stretch knit fabrics, and pocket zipper quality dependable.
            </p>
            <p class="text-slate-600 text-sm leading-relaxed">
              All production is carried out inside our Sion, Mumbai facility. We operate purely on a B2B model for wholesalers, retailers, distributors, and bulk buyers, with zero retail storefronts competing against our wholesale clients.
            </p>
            <div class="flex flex-wrap gap-2 pt-2">
              <a href="/garment-factory-mumbai" class="px-4 py-2 rounded-lg bg-blue-50 text-blue-800 border border-blue-200 text-xs font-semibold hover:bg-blue-100 transition-colors">Mumbai Factory Overview</a>
              <a href="/garment-manufacturing-process" class="px-4 py-2 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 text-xs font-semibold hover:bg-slate-200 transition-colors">6-Stage Workflow</a>
              <a href="/quality-control" class="px-4 py-2 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 text-xs font-semibold hover:bg-slate-200 transition-colors">Quality Control</a>
            </div>
          </div>

          <div class="lg:col-span-6">
            <div class="relative rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-slate-900">
              ${renderPicture({
                src: 'images/factory/hero-workshop.jpg',
                alt: 'Sewing floor inside MA Garments track pants factory in Sion Mumbai',
                width: 1376,
                height: 768,
                loading: 'lazy',
                className: 'w-full h-[380px] object-cover'
              })}
              <div class="p-4 bg-white/95 border-t border-slate-200 flex items-center justify-between text-xs">
                <span class="font-bold text-slate-900">Sion Manufacturing Facility</span>
                <span class="text-slate-500">Mumbai, Maharashtra</span>
              </div>
            </div>
          </div>
        </div>

        <div class="space-y-8">
          <div class="text-center max-w-2xl mx-auto space-y-2">
            <span class="text-xs font-bold uppercase tracking-widest text-blue-700 block">Step-by-Step Workflow</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900">Our In-House Manufacturing Process</h2>
          </div>

          <div class="workflow-steps-grid grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            <div class="workflow-step-card bg-white rounded-xl p-4 sm:p-6 border border-slate-200 space-y-2">
              <div class="text-2xl sm:text-3xl font-black text-slate-200">01</div>
              <h3 class="text-sm sm:text-base font-bold text-slate-900">Fabric Roll Inspection &amp; GSM Check</h3>
              <p class="text-slate-600 text-[11px] sm:text-sm leading-relaxed">Fabric rolls are checked for colour uniformity, GSM consistency, and stretch recovery prior to spreading.</p>
            </div>
            <div class="workflow-step-card bg-white rounded-xl p-4 sm:p-6 border border-slate-200 space-y-2">
              <div class="text-2xl sm:text-3xl font-black text-slate-200">02</div>
              <h3 class="text-sm sm:text-base font-bold text-slate-900">Master Pattern Grading &amp; Spreading</h3>
              <p class="text-slate-600 text-[11px] sm:text-sm leading-relaxed">Patterns for sizes M, L, XL, and XXL are marked accurately on our cutting table for uniform rise and inseam dimensions.</p>
            </div>
            <div class="workflow-step-card bg-white rounded-xl p-4 sm:p-6 border border-slate-200 space-y-2">
              <div class="text-2xl sm:text-3xl font-black text-slate-200">03</div>
              <h3 class="text-sm sm:text-base font-bold text-slate-900">Precision Electric Cutting</h3>
              <p class="text-slate-600 text-[11px] sm:text-sm leading-relaxed">High-speed industrial cutters trim stacked plies cleanly, followed by bundle numbering to prevent shade mismatch.</p>
            </div>
            <div class="workflow-step-card bg-white rounded-xl p-4 sm:p-6 border border-slate-200 space-y-2">
              <div class="text-2xl sm:text-3xl font-black text-slate-200">04</div>
              <h3 class="text-sm sm:text-base font-bold text-slate-900">4-Thread Overlock &amp; Flatlock Stitching</h3>
              <p class="text-slate-600 text-[11px] sm:text-sm leading-relaxed">Elastic stretch seams stitched cleanly with bar-tacking at high-stress pocket corners and crotch seams.</p>
            </div>
            <div class="workflow-step-card bg-white rounded-xl p-4 sm:p-6 border border-slate-200 space-y-2">
              <div class="text-2xl sm:text-3xl font-black text-slate-200">05</div>
              <h3 class="text-sm sm:text-base font-bold text-slate-900">100% Manual Quality Check</h3>
              <p class="text-slate-600 text-[11px] sm:text-sm leading-relaxed">Every garment is inspected for zipper smoothness, waistband elasticity, pocket symmetry, and thread trimming.</p>
            </div>
            <div class="workflow-step-card bg-white rounded-xl p-4 sm:p-6 border border-slate-200 space-y-2">
              <div class="text-2xl sm:text-3xl font-black text-slate-200">06</div>
              <h3 class="text-sm sm:text-base font-bold text-slate-900">Steam Finishing &amp; Carton Packing</h3>
              <p class="text-slate-600 text-[11px] sm:text-sm leading-relaxed">Pieces are vacuum steam-pressed, individually polybagged, bundled, and boxed into master cartons for dispatch.</p>
            </div>
          </div>
        </div>

        <div class="bg-slate-900 text-white rounded-2xl p-8 sm:p-10 border border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-7 space-y-4">
            <span class="text-xs font-bold uppercase tracking-widest text-blue-300 block">Central Mumbai Advantage</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-white">Sion, Mumbai Manufacturing &amp; Pan-India Transport Connectivity</h2>
            <p class="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Situated near Sion station with fast access to Dadar, Crawford Market, Kurla, and Bhiwandi transport hubs, our Mumbai factory supports timely dispatches across Maharashtra, Gujarat, neighboring states, and commercial centers throughout India.
            </p>
            <div class="flex flex-wrap gap-3 pt-2">
              <a href="/locations" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition-colors">Explore Locations Served</a>
              <a href="/custom-garment-manufacturer" class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold rounded-lg transition-colors">Custom Manufacturing</a>
            </div>
          </div>
          <div class="lg:col-span-5 bg-slate-800/90 rounded-xl p-6 border border-slate-700 space-y-3 text-xs text-slate-300">
            <h3 class="text-base font-bold text-white">Visit Our Factory</h3>
            <p><strong class="text-white block">Address:</strong>${BUSINESS.address.full}</p>
            <p><strong class="text-white block">Hours:</strong>${BUSINESS.hoursDisplay} (By appointment)</p>
            <div class="pt-2 flex gap-2">
              <a href="/contact" class="flex-1 py-2.5 px-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-center">Schedule Visit</a>
              <a href="tel:${BUSINESS.phoneCall}" class="flex-1 py-2.5 px-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg text-center">Call Desk</a>
            </div>
          </div>
        </div>
      </div>
    </div>`;

  return wrapPage({
    title: 'Track Pants Manufacturer in Sion, Mumbai | About MA Garments',
    description:
      'Learn about MA Garments, a track pants, sports pants, and sportswear manufacturer in Sion, Mumbai supplying wholesale & custom bulk buyers across India.',
    canonicalPath: '/about',
    activeNav: '/about',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'About Factory', url: '/about' }
    ],
    mainContent
  });
}

function buildContactPage() {
  const mainContent = `    <section class="py-12 lg:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div class="max-w-3xl space-y-3">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold">
            <span>Direct Factory Desk • Sion, Mumbai</span>
          </div>
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Wholesale Enquiries &amp; Factory Contact
          </h1>
          <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
            Connect directly with MA Garments in Sion, Mumbai for wholesale track pants cartons, requirement-based garment manufacturing (fabric, colours, M–XXL sizes, and designs), or sports shorts bulk enquiries.
          </p>
        </div>

        <h2 class="sr-only">Direct Factory Contact Options</h2>
        <div class="contact-cards-grid grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <a href="tel:${BUSINESS.phoneCall}" class="contact-card p-3 sm:p-5 rounded-xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-sm transition-all flex flex-col justify-between group">
            <div>
              <span class="text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-tight">Call Factory</span>
              <h3 class="text-xs sm:text-base font-bold text-slate-900 mt-1 break-all">${BUSINESS.phoneDisplay}</h3>
            </div>
            <span class="text-[11px] sm:text-xs font-semibold text-blue-700 mt-3 block">Direct Call →</span>
          </a>

          <a href="https://wa.me/${BUSINESS.whatsappNumber}?text=Hello%20MA%20Garments!%20I%20would%20like%20to%20inquire%20about%20wholesale%20%2F%20custom%20garment%20manufacturing." target="_blank" rel="noopener noreferrer" class="contact-card p-3 sm:p-5 rounded-xl bg-white border border-slate-200 hover:border-emerald-400 hover:shadow-sm transition-all flex flex-col justify-between group">
            <div>
              <span class="text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-tight">WhatsApp Quote</span>
              <h3 class="text-xs sm:text-base font-bold text-slate-900 mt-1 break-all">${BUSINESS.phoneDisplay}</h3>
            </div>
            <span class="text-[11px] sm:text-xs font-semibold text-emerald-700 mt-3 block">Chat WhatsApp →</span>
          </a>

          <a href="mailto:${BUSINESS.email}" class="contact-card p-3 sm:p-5 rounded-xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-sm transition-all flex flex-col justify-between group">
            <div>
              <span class="text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-tight">Email RFQ</span>
              <h3 class="text-xs sm:text-base font-bold text-slate-900 mt-1 truncate">${BUSINESS.email}</h3>
            </div>
            <span class="text-[11px] sm:text-xs font-semibold text-blue-700 mt-3 block">Send Email →</span>
          </a>

          <div class="contact-card p-3 sm:p-5 rounded-xl bg-white border border-slate-200 flex flex-col justify-between">
            <div>
              <span class="text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-tight">Factory Location</span>
              <h3 class="text-xs sm:text-base font-bold text-slate-900 mt-1">Sion, Mumbai</h3>
            </div>
            <span class="text-[11px] sm:text-xs text-slate-500 mt-3 block">Maharashtra 400017</span>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div class="lg:col-span-7 contact-form-container">
            <form id="enquiry-form" class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-8 shadow-xs space-y-5">
              <div class="border-b border-slate-100 pb-4">
                <h2 class="text-xl font-bold text-slate-900">Factory Direct Wholesale &amp; Custom Enquiry Form</h2>
                <p class="text-slate-500 text-xs mt-1">Sizes available: M, L, XL, XXL. Share your product or custom manufacturing requirements below.</p>
              </div>

              <div id="enquiry-error-box" class="hidden p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <span id="enquiry-error-text"></span>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="fullName" class="block text-xs font-semibold text-slate-700 mb-1.5">Your Full Name <span class="text-red-500">*</span></label>
                  <input type="text" id="fullName" name="fullName" required placeholder="e.g. Rajesh Shah" class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder:text-slate-400" />
                </div>
                <div>
                  <label for="companyName" class="block text-xs font-semibold text-slate-700 mb-1.5">Business / Shop / Brand Name <span class="text-red-500">*</span></label>
                  <input type="text" id="companyName" name="companyName" required placeholder="e.g. Bharat Apparels / Shah Garments" class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder:text-slate-400" />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="phone" class="block text-xs font-semibold text-slate-700 mb-1.5">Phone / WhatsApp Number <span class="text-red-500">*</span></label>
                  <input type="tel" id="phone" name="phone" required placeholder="e.g. +91 98200 12345" class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder:text-slate-400" />
                </div>
                <div>
                  <label for="email" class="block text-xs font-semibold text-slate-700 mb-1.5">Email Address (Optional)</label>
                  <input type="email" id="email" name="email" placeholder="e.g. purchasing@company.com" class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder:text-slate-400" />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="productInterest" class="block text-xs font-semibold text-slate-700 mb-1.5">Product / Service Required</label>
                  <select id="productInterest" name="productInterest" class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600">
                    <option value="All Track Pants Styles / General Inquiry">All Track Pants Styles / General Wholesale Inquiry</option>
                  </select>
                </div>
                <div>
                  <label for="cityState" class="block text-xs font-semibold text-slate-700 mb-1.5">City / State <span class="text-red-500">*</span></label>
                  <input type="text" id="cityState" name="cityState" required placeholder="e.g. Mumbai / Pune / Surat / Nagpur" class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder:text-slate-400" />
                </div>
              </div>

              <div>
                <label for="message" class="block text-xs font-semibold text-slate-700 mb-1.5">Specific Requirements / Notes (Optional)</label>
                <textarea id="message" name="message" rows="3" placeholder="Mention sizes (M, L, XL, XXL), estimated quantity, fabric/colour preferences, or garment design details..." class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 placeholder:text-slate-400 resize-none"></textarea>
              </div>

              <button type="submit" class="w-full py-3.5 px-6 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer">
                <span>Submit Wholesale Enquiry</span>
              </button>
            </form>

            <div id="enquiry-success-card" class="hidden bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-sm text-center space-y-6 animate-fade-in">
              <h3 class="text-2xl font-bold text-slate-900">Wholesale Enquiry Ready!</h3>
              <p class="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                Thank you, <span id="success-buyer-name" class="font-semibold text-slate-900"></span> (<span id="success-company-name" class="font-semibold text-slate-900"></span>). Forward your formatted brief directly to our Sion factory WhatsApp desk below:
              </p>
              <a id="success-wa-btn" href="#" target="_blank" rel="noopener noreferrer" class="inline-flex py-3 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm rounded-lg shadow-xs transition-colors">
                Send Enquiry to WhatsApp Now
              </a>
              <div>
                <button id="submit-another-btn" type="button" class="text-xs font-semibold text-blue-700 hover:underline cursor-pointer">Submit Another Enquiry</button>
              </div>
            </div>
          </div>

          <div class="lg:col-span-5 space-y-6">
            <div class="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-4">
              <span class="text-xs font-bold uppercase tracking-widest text-amber-400 block">Wholesale &amp; Custom Terms</span>
              <h3 class="text-lg font-bold text-white">Order Discussion Guidelines</h3>
              <ul class="space-y-3 text-xs text-slate-300">
                <li><strong>Standard MOQ (Existing Packs):</strong> 100 pieces per style in assorted M, L, XL, XXL packs.</li>
                <li><strong>Custom-Specification Orders:</strong> Quantity, fabric options, colour choices, and garment cut details are confirmed directly on enquiry.</li>
                <li><strong>Helpful Guides:</strong> Review our <a href="/wholesale-order-process" class="text-blue-300 underline">Wholesale Order Process</a>, <a href="/garment-customisation-guide" class="text-blue-300 underline">Customisation Guide</a>, and <a href="/garment-manufacturing-faq" class="text-blue-300 underline">FAQs</a>.</li>
              </ul>
            </div>

            <div class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
              <h3 class="text-base font-bold text-slate-900">Factory Location &amp; Hours</h3>
              <div class="space-y-3 text-xs text-slate-600">
                <div>
                  <strong class="text-slate-800 block mb-0.5">Factory Address:</strong>
                  <p class="leading-relaxed">MA Garments Manufacturing Co.<br />Laxmi Buag. Kelabakhar<br />Near Sion station<br />Sion, Mumbai, Maharashtra 400017, India</p>
                </div>
                <div class="pt-2 border-t border-slate-100">
                  <strong class="text-slate-800 block mb-0.5">Visiting Hours (By Appointment):</strong>
                  <p>${BUSINESS.hoursDisplay}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>`;

  return wrapPage({
    title: 'Contact & Wholesale Enquiries | MA Garments Mumbai',
    description:
      'Contact MA Garments in Sion, Mumbai for wholesale track pants, sports pants, custom manufacturing, and sports shorts bulk enquiries across India.',
    canonicalPath: '/contact',
    activeNav: '/contact',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Contact', url: '/contact' }
    ],
    mainContent,
    includeContactScript: true
  });
}

function buildLocationsHubPage() {
  const mainContent = `    <section class="py-12 lg:py-16 bg-gradient-to-b from-slate-100/70 to-white border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <span class="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold">Sion, Mumbai Factory • Wholesale Supply Across India</span>
        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">Locations We Serve From Our Mumbai Garment Factory</h1>
        <p class="text-slate-600 text-base sm:text-lg max-w-3xl leading-relaxed">
          All cutting, stitching, finishing, and quality checks are carried out at MA Garments' workshop in <strong>Sion, Mumbai</strong>. We supply wholesale dealers, clothing stores, and bulk buyers across Maharashtra, Gujarat, Madhya Pradesh, Telangana, Delhi NCR, Bengaluru, Chennai, Goa, and India.
        </p>
      </div>
    </section>

    <section class="py-14 bg-white border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <!-- 1. Maharashtra -->
        <div class="space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-3">
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-blue-700">Home State &amp; Primary Supply</span>
              <h2 class="text-2xl font-extrabold text-slate-900 mt-0.5">Maharashtra</h2>
            </div>
            <span class="text-xs text-slate-500">Manufactured at our Sion, Mumbai unit</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <a href="/garment-manufacturer-mumbai" class="p-5 rounded-xl border-2 border-blue-200 bg-blue-50/40 hover:border-blue-500 transition-all space-y-1.5">
              <span class="text-[11px] font-bold uppercase tracking-wider text-blue-700">Manufacturing HQ</span>
              <h3 class="text-base font-bold text-slate-900">Mumbai (Sion Factory)</h3>
              <p class="text-xs text-slate-600">Primary workshop unit &amp; direct local wholesale supply across Dadar, Crawford Market &amp; suburbs.</p>
              <span class="text-xs font-semibold text-blue-700 block pt-1">View Mumbai Page →</span>
            </a>
            <a href="/garment-manufacturer-thane" class="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-400 transition-all space-y-1.5">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">MMR Region</span>
              <h3 class="text-base font-bold text-slate-900">Thane</h3>
              <p class="text-xs text-slate-600">Track pants, sports pants &amp; joggers supplied to Thane, Kalyan-Dombivli &amp; Bhiwandi buyers.</p>
              <span class="text-xs font-semibold text-blue-700 block pt-1">View Thane Page →</span>
            </a>
            <a href="/garment-manufacturer-navi-mumbai" class="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-400 transition-all space-y-1.5">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">MMR Region</span>
              <h3 class="text-base font-bold text-slate-900">Navi Mumbai</h3>
              <p class="text-xs text-slate-600">Wholesale bottom wear for Vashi, Nerul, Panvel, Kharghar &amp; retail corridors.</p>
              <span class="text-xs font-semibold text-blue-700 block pt-1">View Navi Mumbai Page →</span>
            </a>
            <a href="/garment-manufacturer-pune" class="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-400 transition-all space-y-1.5">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Western Maharashtra</span>
              <h3 class="text-base font-bold text-slate-900">Pune</h3>
              <p class="text-xs text-slate-600">Gym wear, joggers &amp; athletic track pants for Pune, Pimpri-Chinchwad &amp; retail hubs.</p>
              <span class="text-xs font-semibold text-blue-700 block pt-1">View Pune Page →</span>
            </a>
            <a href="/garment-manufacturer-nashik" class="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-400 transition-all space-y-1.5">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">North Maharashtra</span>
              <h3 class="text-base font-bold text-slate-900">Nashik</h3>
              <p class="text-xs text-slate-600">Bulk track pants &amp; sportswear replenishment for Nashik and surrounding districts.</p>
              <span class="text-xs font-semibold text-blue-700 block pt-1">View Nashik Page →</span>
            </a>
            <a href="/garment-manufacturer-nagpur" class="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-400 transition-all space-y-1.5">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Vidarbha</span>
              <h3 class="text-base font-bold text-slate-900">Nagpur</h3>
              <p class="text-xs text-slate-600">Central India wholesale supply of lightweight NS cargo &amp; 4-way Lycra track pants.</p>
              <span class="text-xs font-semibold text-blue-700 block pt-1">View Nagpur Page →</span>
            </a>
            <a href="/garment-manufacturer-latur" class="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-400 transition-all space-y-1.5">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Marathwada</span>
              <h3 class="text-base font-bold text-slate-900">Latur</h3>
              <p class="text-xs text-slate-600">Wholesale menswear track pants &amp; joggers supplied to Latur dealers and cloth shops.</p>
              <span class="text-xs font-semibold text-blue-700 block pt-1">View Latur Page →</span>
            </a>
            <a href="/garment-manufacturer-aurangabad" class="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-400 transition-all space-y-1.5">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Marathwada</span>
              <h3 class="text-base font-bold text-slate-900">Aurangabad (Chh. Sambhajinagar)</h3>
              <p class="text-xs text-slate-600">Bulk track pants &amp; activewear packs for Aurangabad wholesale traders and stores.</p>
              <span class="text-xs font-semibold text-blue-700 block pt-1">View Aurangabad Page →</span>
            </a>
            <a href="/garment-manufacturer-kolhapur" class="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-400 transition-all space-y-1.5">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Southern Maharashtra</span>
              <h3 class="text-base font-bold text-slate-900">Kolhapur</h3>
              <p class="text-xs text-slate-600">Durable 4-Way stretch &amp; sports bottoms supplied to Kolhapur apparel stores and dealers.</p>
              <span class="text-xs font-semibold text-blue-700 block pt-1">View Kolhapur Page →</span>
            </a>
          </div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <span class="text-slate-600"><strong>Other Maharashtra Cities Served on Enquiry:</strong> Solapur, Amravati, Sangli, Satara &amp; Jalgaon.</span>
            <a href="/contact?city=Solapur%20%2F%20Maharashtra" class="font-semibold text-blue-700 hover:underline shrink-0">Enquire for Other Maharashtra Cities →</a>
          </div>
        </div>

        <!-- 2. Gujarat -->
        <div class="space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-3">
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-blue-700">Western India Wholesale Corridor</span>
              <h2 class="text-2xl font-extrabold text-slate-900 mt-0.5">Gujarat</h2>
            </div>
            <span class="text-xs text-slate-500">Direct wholesale dispatch from Sion, Mumbai</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <a href="/garment-manufacturer-vapi" class="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-400 transition-all space-y-1.5">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">South Gujarat</span>
              <h3 class="text-base font-bold text-slate-900">Vapi</h3>
              <p class="text-xs text-slate-600">Wholesale track pants &amp; joggers for Vapi, Valsad &amp; industrial corridor cloth shops.</p>
              <span class="text-xs font-semibold text-blue-700 block pt-1">View Vapi Page →</span>
            </a>
            <a href="/garment-manufacturer-surat" class="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-400 transition-all space-y-1.5">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">South Gujarat</span>
              <h3 class="text-base font-bold text-slate-900">Surat</h3>
              <p class="text-xs text-slate-600">Ready bottom-wear cartons in NS Cargo, Dyson &amp; 4-Way Lycra for Surat traders.</p>
              <span class="text-xs font-semibold text-blue-700 block pt-1">View Surat Page →</span>
            </a>
            <a href="/garment-manufacturer-ahmedabad" class="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-400 transition-all space-y-1.5">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Central / North Gujarat</span>
              <h3 class="text-base font-bold text-slate-900">Ahmedabad</h3>
              <p class="text-xs text-slate-600">Bulk men's track pants &amp; sportswear cartons for Gheekanta &amp; city retailers.</p>
              <span class="text-xs font-semibold text-blue-700 block pt-1">View Ahmedabad Page →</span>
            </a>
            <a href="/garment-manufacturer-vadodara" class="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-400 transition-all space-y-1.5">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Central Gujarat</span>
              <h3 class="text-base font-bold text-slate-900">Vadodara</h3>
              <p class="text-xs text-slate-600">Athletic stretch pants &amp; M–XXL casual track pants for Vadodara apparel stores.</p>
              <span class="text-xs font-semibold text-blue-700 block pt-1">View Vadodara Page →</span>
            </a>
            <a href="/garment-manufacturer-rajkot" class="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-400 transition-all space-y-1.5">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Saurashtra</span>
              <h3 class="text-base font-bold text-slate-900">Rajkot</h3>
              <p class="text-xs text-slate-600">Wholesale track pants cartons serving Rajkot &amp; Saurashtra regional markets.</p>
              <span class="text-xs font-semibold text-blue-700 block pt-1">View Rajkot Page →</span>
            </a>
            <div class="p-5 rounded-xl border border-dashed border-slate-300 bg-white space-y-1.5 flex flex-col justify-between">
              <div>
                <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Other Gujarat Cities</span>
                <h3 class="text-base font-bold text-slate-900">Gandhinagar, Bharuch &amp; Morbi</h3>
                <p class="text-xs text-slate-600">Direct Mumbai wholesale supply available across additional Gujarat districts on enquiry.</p>
              </div>
              <a href="/contact?city=Gujarat" class="text-xs font-semibold text-blue-700 hover:underline pt-1">Enquire From Gujarat →</a>
            </div>
          </div>
        </div>

        <!-- 3. Madhya Pradesh & Telangana -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div class="space-y-4">
            <div class="border-b border-slate-200 pb-3">
              <span class="text-xs font-bold uppercase tracking-wider text-blue-700">Central India</span>
              <h2 class="text-2xl font-extrabold text-slate-900 mt-0.5">Madhya Pradesh</h2>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a href="/garment-manufacturer-indore" class="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-400 transition-all space-y-1.5">
                <h3 class="text-base font-bold text-slate-900">Indore</h3>
                <p class="text-xs text-slate-600">Wholesale track pants &amp; joggers for MT Cloth Market &amp; Malwa buyers.</p>
                <span class="text-xs font-semibold text-blue-700 block pt-1">View Indore Page →</span>
              </a>
              <a href="/garment-manufacturer-bhopal" class="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-400 transition-all space-y-1.5">
                <h3 class="text-base font-bold text-slate-900">Bhopal</h3>
                <p class="text-xs text-slate-600">Retail-ready M–XXL track pants &amp; sports pants supplied from Mumbai.</p>
                <span class="text-xs font-semibold text-blue-700 block pt-1">View Bhopal Page →</span>
              </a>
            </div>
            <p class="text-xs text-slate-600">Other MP cities including Jabalpur, Gwalior &amp; Ujjain supported via direct wholesale enquiry (<a href="/contact?city=Madhya%20Pradesh" class="text-blue-700 font-semibold hover:underline">Request Quote →</a>).</p>
          </div>

          <div class="space-y-4">
            <div class="border-b border-slate-200 pb-3">
              <span class="text-xs font-bold uppercase tracking-wider text-blue-700">South-Central India</span>
              <h2 class="text-2xl font-extrabold text-slate-900 mt-0.5">Telangana</h2>
            </div>
            <div class="grid grid-cols-1 gap-4">
              <a href="/garment-manufacturer-hyderabad" class="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-400 transition-all space-y-1.5">
                <h3 class="text-base font-bold text-slate-900">Hyderabad &amp; Secunderabad</h3>
                <p class="text-xs text-slate-600">Metro wholesale supply of lightweight 200 GSM NS joggers, 4-Way stretch track pants &amp; bulk sportswear across M, L, XL, and XXL.</p>
                <span class="text-xs font-semibold text-blue-700 block pt-1">View Hyderabad Page →</span>
              </a>
            </div>
            <p class="text-xs text-slate-600">Telangana district buyers outside Hyderabad can submit direct enquiries (<a href="/contact?city=Telangana" class="text-blue-700 font-semibold hover:underline">Request Quote →</a>).</p>
          </div>
        </div>

        <!-- 4. Delhi NCR, South India (Bengaluru & Chennai), Goa & Other States -->
        <div class="space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-3">
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-blue-700">Pan-India Metro Hubs</span>
              <h2 class="text-2xl font-extrabold text-slate-900 mt-0.5">Delhi NCR, Bengaluru &amp; Chennai</h2>
            </div>
            <span class="text-xs text-slate-500">All orders manufactured at Sion, Mumbai</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a href="/garment-manufacturer-delhi-ncr" class="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-400 transition-all space-y-1.5">
              <span class="text-[11px] font-bold uppercase tracking-wider text-blue-700">Delhi • Noida • Gurugram</span>
              <h3 class="text-base font-bold text-slate-900">Delhi NCR Hub</h3>
              <p class="text-xs text-slate-600">Bulk 220 GSM &amp; 200 GSM track pants, joggers &amp; sports pants for Gandhi Nagar, Tank Road, Noida &amp; Gurugram retailers.</p>
              <span class="text-xs font-semibold text-blue-700 block pt-1">View Delhi NCR Page →</span>
            </a>

            <a href="/garment-manufacturer-bengaluru" class="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-400 transition-all space-y-1.5">
              <span class="text-[11px] font-bold uppercase tracking-wider text-blue-700">Karnataka</span>
              <h3 class="text-base font-bold text-slate-900">Bengaluru</h3>
              <p class="text-xs text-slate-600">Dyson dotted, 4-Way stretch &amp; Code Common track pants for Chickpet wholesalers &amp; activewear stores (Belgaum &amp; Hubli on enquiry).</p>
              <span class="text-xs font-semibold text-blue-700 block pt-1">View Bengaluru Page →</span>
            </a>

            <a href="/garment-manufacturer-chennai" class="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-400 transition-all space-y-1.5">
              <span class="text-[11px] font-bold uppercase tracking-wider text-blue-700">Tamil Nadu</span>
              <h3 class="text-base font-bold text-slate-900">Chennai</h3>
              <p class="text-xs text-slate-600">Breathable 200 GSM NS parachute joggers, Dyson track pants &amp; enquiry-based sports shorts (Coimbatore orders supported on enquiry).</p>
              <span class="text-xs font-semibold text-blue-700 block pt-1">View Chennai Page →</span>
            </a>
          </div>
        </div>

        <!-- 5. Goa, Karnataka & Tamil Nadu Districts & Other States -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="p-6 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3 flex flex-col justify-between">
            <div class="space-y-2">
              <span class="text-xs font-bold uppercase tracking-wider text-blue-700">Coastal Neighbour</span>
              <h2 class="text-xl font-bold text-slate-900">Goa</h2>
              <p class="text-xs text-slate-600 leading-relaxed">Bulk supply of lightweight NS Cargo joggers, track pants &amp; enquiry-based sports shorts for garment retailers across <strong>Panaji, Margao, Mapusa &amp; Vasco</strong>.</p>
            </div>
            <a href="/contact?city=Panaji%20%2F%20Goa&topic=Goa%20Wholesale%20Enquiry" class="text-xs font-semibold text-blue-700 hover:underline pt-2">Enquire From Goa →</a>
          </div>

          <div class="p-6 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3 flex flex-col justify-between">
            <div class="space-y-2">
              <span class="text-xs font-bold uppercase tracking-wider text-blue-700">Regional South Districts</span>
              <h2 class="text-xl font-bold text-slate-900">Belgaum &amp; Coimbatore</h2>
              <p class="text-xs text-slate-600 leading-relaxed">Regional wholesale &amp; distributor enquiries supported from Sion, Mumbai across <strong>Belgaum (Belagavi), Hubli &amp; Coimbatore</strong> alongside Bengaluru &amp; Chennai.</p>
            </div>
            <a href="/contact?city=Belgaum%20%2F%20Coimbatore&topic=Regional%20South%20India%20Enquiry" class="text-xs font-semibold text-blue-700 hover:underline pt-2">Enquire Regional Dispatch →</a>
          </div>

          <div class="p-6 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3 flex flex-col justify-between">
            <div class="space-y-2">
              <span class="text-xs font-bold uppercase tracking-wider text-blue-700">Pan-India Supply</span>
              <h2 class="text-xl font-bold text-slate-900">Other States Across India</h2>
              <p class="text-xs text-slate-600 leading-relaxed">Wholesalers &amp; clothing stores in Rajasthan, Uttar Pradesh, Punjab, West Bengal, Kerala, and Andhra Pradesh can order directly from Sion, Mumbai.</p>
            </div>
            <a href="/contact?topic=Pan-India%20Wholesale%20Enquiry" class="text-xs font-semibold text-blue-700 hover:underline pt-2">Submit Pan-India Enquiry →</a>
          </div>
        </div>
      </div>
    </section>

    <section class="py-12 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
        <a href="/track-pants-manufacturer" class="p-5 bg-white rounded-xl border border-slate-200 hover:border-blue-400 transition-all">
          <h3 class="text-sm font-bold text-slate-900">Track Pants Manufacturer</h3>
          <p class="text-xs text-slate-600 mt-1">Explore 4-Way Lycra, Military, Dyson, NS Cargo &amp; Code Common styles.</p>
        </a>
        <a href="/custom-garment-manufacturer" class="p-5 bg-white rounded-xl border border-slate-200 hover:border-blue-400 transition-all">
          <h3 class="text-sm font-bold text-slate-900">Custom Garment Manufacturing</h3>
          <p class="text-xs text-slate-600 mt-1">Requirement-based specs, fabrics, colours &amp; sizing from Sion, Mumbai.</p>
        </a>
        <a href="/contact" class="p-5 bg-white rounded-xl border border-slate-200 hover:border-blue-400 transition-all">
          <h3 class="text-sm font-bold text-slate-900">Enquire From Your City</h3>
          <p class="text-xs text-slate-600 mt-1">Submit your city/state and garment requirements for bulk terms.</p>
        </a>
      </div>
    </section>
${renderCTASection({
  heading: 'Source Direct From Mumbai For Your City or Wholesale Territory',
  subtext: 'Tell us your destination city, product selection, and order volume to confirm dispatch and pricing options.'
})}`;

  return wrapPage({
    title: 'Locations We Serve | Wholesale Garment Supply From Mumbai – MA Garments',
    description:
      'MA Garments manufactures track pants and sportswear in Sion, Mumbai and supplies wholesale buyers across Maharashtra, Gujarat, Delhi NCR, Bengaluru, Chennai & India.',
    canonicalPath: '/locations',
    activeNav: '/locations',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Locations We Serve', url: '/locations' }
    ],
    mainContent
  });
}

function buildResourcesHubPage() {
  const cards = [
    ...NAV_DROPDOWNS.manufacturing,
    ...NAV_DROPDOWNS.resources.filter((r) => r.href !== '/resources')
  ];

  const cardGrid = cards
    .map(
      (c) => `        <a href="${c.href}" class="p-6 bg-white rounded-xl border border-slate-200 hover:border-blue-400 hover:shadow-sm transition-all flex flex-col justify-between group">
          <div>
            <h2 class="text-base font-bold text-slate-900 group-hover:text-blue-700">${escapeHtml(c.label)}</h2>
            <p class="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">${escapeHtml(c.desc)}</p>
          </div>
          <span class="text-xs font-semibold text-blue-700 mt-4 block">Read Guide →</span>
        </a>`
    )
    .join('\n');

  const mainContent = `    <section class="py-12 lg:py-16 bg-gradient-to-b from-slate-100/70 to-white border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <span class="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold">Buyer &amp; Wholesale Documentation</span>
        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">Garment Manufacturing Resources &amp; Buyer Guides</h1>
        <p class="text-slate-600 text-base sm:text-lg max-w-3xl leading-relaxed">
          Explore transparent documentation on how MA Garments manufactures track pants, handles custom orders, enforces quality checks, and partners with B2B garment buyers across India.
        </p>
      </div>
    </section>

    <section class="py-14 bg-slate-50 border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
${cardGrid}
        </div>

        <div class="p-6 rounded-2xl bg-white border border-amber-200 text-xs sm:text-sm text-slate-700 space-y-1">
          <strong class="text-slate-900 block">Size Measurement Charts (M, L, XL, XXL):</strong>
          <p>We produce all lines across M, L, XL, and XXL. Exact waist, length, and hip measurement tables in inches/cm can be shared directly via our WhatsApp factory desk upon sample enquiry.</p>
        </div>
      </div>
    </section>
${renderCTASection()}`;

  return wrapPage({
    title: 'Garment Manufacturing Resources & Buyer Guides | MA Garments',
    description:
      'Manufacturing process, quality control, customisation guide, wholesale order workflow, and B2B buyer FAQs from MA Garments in Sion, Mumbai.',
    canonicalPath: '/resources',
    activeNav: '/resources',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Resources', url: '/resources' }
    ],
    mainContent
  });
}

module.exports = {
  buildHomePage,
  buildProductsPage,
  buildAboutPage,
  buildContactPage,
  buildLocationsHubPage,
  buildResourcesHubPage
};
