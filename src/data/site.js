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
  establishedYear: '1986',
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
    { label: 'Custom Track Pants', href: '/custom-track-pants', desc: 'Custom fabric, colour & M–XXL ratio orders' },
    { label: 'Gym Track Pants', href: '/gym-track-pants', desc: '360° 4-way stretch athletic wear' },
    { label: 'Joggers Manufacturer', href: '/joggers-manufacturer', desc: 'NS parachute cargo & slim joggers' }
  ],
  manufacturing: [
    { label: 'Custom Garment Manufacturing', href: '/custom-garment-manufacturer', desc: 'Made to buyer garment specifications' },
    { label: 'Bulk Garment Manufacturing', href: '/bulk-garment-manufacturer', desc: 'Direct Sion factory production runs' },
    { label: 'Wholesale Sportswear', href: '/wholesale-sportswear', desc: 'B2B supply for stores & distributors' },
    { label: 'Manufacturing Process', href: '/garment-manufacturing-process', desc: '6-stage Sion workshop workflow' },
    { label: 'Quality Control Standards', href: '/quality-control', desc: '100% piece seam & elastic inspection' }
  ],
  locations: [
    { label: 'All Locations Served (By State)', href: '/locations', desc: 'Maharashtra, Gujarat, MP, Delhi NCR & South India' },
    { label: 'Mumbai (Sion Factory HQ)', href: '/garment-manufacturer-mumbai', desc: 'Primary workshop & local wholesale supply' },
    { label: 'Thane & Navi Mumbai', href: '/garment-manufacturer-thane', desc: 'MMR retail & wholesale supply from Sion' },
    { label: 'Pune', href: '/garment-manufacturer-pune', desc: 'Track pants, joggers & sportswear for Pune' },
    { label: 'Nashik, Nagpur & Aurangabad', href: '/garment-manufacturer-nagpur', desc: 'North, Central & Marathwada Maharashtra' },
    { label: 'Surat & Vapi (Gujarat)', href: '/garment-manufacturer-surat', desc: 'South Gujarat wholesale bottom-wear supply' },
    { label: 'Ahmedabad, Vadodara & Rajkot', href: '/garment-manufacturer-ahmedabad', desc: 'Central & Saurashtra Gujarat markets' },
    { label: 'Indore & Bhopal (MP)', href: '/garment-manufacturer-indore', desc: 'Madhya Pradesh wholesale supply from Mumbai' },
    { label: 'Delhi NCR (Delhi, Noida, Gurugram)', href: '/garment-manufacturer-delhi-ncr', desc: 'North India wholesale & activewear supply' },
    { label: 'Bengaluru (Karnataka)', href: '/garment-manufacturer-bengaluru', desc: 'Chickpet wholesale & retail bottom-wear supply' },
    { label: 'Chennai (Tamil Nadu)', href: '/garment-manufacturer-chennai', desc: '200 GSM NS joggers & stretch pants from Mumbai' },
    { label: 'Hyderabad (Telangana)', href: '/garment-manufacturer-hyderabad', desc: 'Bulk track pants & activewear for Hyderabad' }
  ],
  resources: [
    { label: 'Resources & Guides Hub', href: '/resources', desc: 'All buyer & manufacturing documentation' },
    { label: 'Wholesale Track Pants Guide', href: '/wholesale-track-pants-buying-guide', desc: 'M–XXL assortment, checks & carton buying tips' },
    { label: 'Choose Sports Pants Fabric', href: '/how-to-choose-fabric-for-sports-pants', desc: '200 vs 220 GSM, Lycra knits & parachute weave' },
    { label: 'Track Pants Fabric Comparison', href: '/track-pants-fabric-comparison', desc: 'Side-by-side matrix of our 5 verified styles' },
    { label: 'Evaluate Garment Manufacturer', href: '/how-to-evaluate-garment-manufacturer', desc: 'B2B factory audit & sample verification guide' },
    { label: 'Sion Mumbai Garment Factory', href: '/garment-factory-mumbai', desc: 'Machinery, team & factory visits' },
    { label: 'Wholesale Order Process', href: '/wholesale-order-process', desc: 'How to submit specs & place bulk orders' },
    { label: 'Garment Customisation Guide', href: '/garment-customisation-guide', desc: 'Preparing garment, fabric, colour & size specs' },
    { label: 'Manufacturing FAQ', href: '/garment-manufacturing-faq', desc: 'Answers for wholesalers & bulk buyers' }
  ]
};

module.exports = {
  DOMAIN,
  BUSINESS,
  NAV_DROPDOWNS,
  loadProductsCatalog
};
