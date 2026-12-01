const fs = require('fs');
const path = require('path');
const vm = require('vm');

function loadProductsCatalog() {
  const filePath = path.resolve(process.cwd(), 'js/products-data.js');
  const code = fs.readFileSync(filePath, 'utf8');
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  return {
    siteConfig: sandbox.window.SITE_CONFIG,
    categories: sandbox.window.PRODUCT_CATEGORIES,
    products: sandbox.window.PRODUCTS_DATA
  };
}

const DOMAIN = 'https://www.magarments.in';

const BUSINESS = {
  name: 'MA Garments',
  legalName: 'MA Garments Manufacturing Co.',
  tagline: 'Track Pants, Sports Pants & Shorts Manufacturer in Mumbai',
  domain: DOMAIN,
  phoneDisplay: '+91 93261 74220',
  phoneCall: '+919326174220',
  whatsappNumber: '919326174220',
  email: 'magarments968@gmail.com',
  hoursDisplay: 'Monday to Saturday: 11:00 AM – 8:00 PM',
  hoursShort: 'Mon–Sat: 11 AM – 8 PM',
  address: {
    street: 'Laxmi Buag. Kelabakhar, Near Sion station',
    locality: 'Sion, Mumbai',
    region: 'Maharashtra',
    postalCode: '400017',
    countryName: 'India',
    countryCode: 'IN',
    full: 'Laxmi Buag. Kelabakhar, Near Sion station, Sion, Mumbai, Maharashtra 400017, India'
  },
  geo: {
    latitude: '19.0390',
    longitude: '72.8619'
  },
  sizes: ['M', 'L', 'XL', 'XXL'],
  sizesText: 'M, L, XL, XXL',
  moqNote: '100 Pieces (existing standard wholesale pack term; custom specifications confirmed on enquiry)',
  capacityDaily: '200–300 Pieces / Day',
  workforce: '15–20 Skilled Tailors & Craftsmen',
  ogImage: `${DOMAIN}/images/og-image.jpg`,
  ogImageWidth: '1376',
  ogImageHeight: '768',
  logoUrl: `${DOMAIN}/images/logo.png`
};

const NAV_DROPDOWNS = {
  products: [
    { label: 'Full Wholesale Catalogue', href: '/products', desc: 'Interactive 4-view gallery & filters' },
    { label: 'Track Pants Manufacturer', href: '/track-pants-manufacturer', desc: '4-Way Lycra, Military, Dyson, NS & Code Common' },
    { label: 'Sports Pants Manufacturer', href: '/sports-pants-manufacturer', desc: 'Athletic & training pants in bulk' },
    { label: 'Sports Shorts Manufacturer', href: '/sports-shorts-manufacturer', desc: 'Bulk & custom sports shorts on enquiry' },
    { label: "Men's Track Pants", href: '/mens-track-pants', desc: 'Wholesale assortment in M, L, XL, XXL' },
    { label: 'Wholesale Track Pants', href: '/wholesale-track-pants', desc: 'Direct factory carton supply' },
    { label: 'Custom Track Pants', href: '/custom-track-pants', desc: 'Custom fabric, ratio & branding orders' },
    { label: 'Gym Track Pants', href: '/gym-track-pants', desc: '360° 4-way stretch athletic wear' },
    { label: 'Joggers Manufacturer', href: '/joggers-manufacturer', desc: 'NS parachute cargo & slim joggers' }
  ],
  manufacturing: [
    { label: 'Custom Garment Manufacturing', href: '/custom-garment-manufacturer', desc: 'Made to buyer specifications' },
    { label: 'Bulk Garment Manufacturing', href: '/bulk-garment-manufacturer', desc: 'Direct Sion factory production runs' },
    { label: 'Custom Logo Garments', href: '/custom-logo-garments', desc: 'Brand crest & logo customisation' },
    { label: 'Wholesale Sportswear', href: '/wholesale-sportswear', desc: 'B2B supply for stores & brands' },
    { label: 'Manufacturing Process', href: '/garment-manufacturing-process', desc: '6-stage Sion workshop workflow' },
    { label: 'Quality Control Standards', href: '/quality-control', desc: '100% piece seam & elastic inspection' }
  ],
  resources: [
    { label: 'Resources & Guides Hub', href: '/resources', desc: 'All buyer & manufacturing documentation' },
    { label: 'Sion Mumbai Garment Factory', href: '/garment-factory-mumbai', desc: 'Machinery, team & factory visits' },
    { label: 'Wholesale Order Process', href: '/wholesale-order-process', desc: 'How to submit specs & place bulk orders' },
    { label: 'Garment Customisation Guide', href: '/garment-customisation-guide', desc: 'Preparing specs & branding requirements' },
    { label: 'Manufacturing FAQ', href: '/garment-manufacturing-faq', desc: 'Answers for wholesalers & bulk buyers' }
  ]
};

module.exports = {
  DOMAIN,
  BUSINESS,
  NAV_DROPDOWNS,
  loadProductsCatalog
};
