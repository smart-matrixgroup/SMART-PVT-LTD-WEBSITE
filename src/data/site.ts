// Single source of truth for every word, price and contact detail on the site.
// Edit here; both the desktop site and the mobile app view read from this file.
//
// TODO(owner) markers = details only SMART can confirm (hours, socials,
// testimonials). Placeholders tagged `placeholder: true` render in
// `npm run dev` only and are stripped from the production build, so nothing
// unverified ever goes live by accident.

export const SITE_URL = 'https://findoursmart.com';

export const company = {
  name: 'SMART [PVT] LTD',
  short: 'SMART',
  legalName: 'SMART (Pvt) Ltd',
  tagline: 'Intelligent solutions. Smarter future.',
  description:
    'SMART is a Sri Lankan software company. We build portfolio websites, restaurant ordering systems, mobile apps, WhatsApp AI assistants and custom business software at clear, honest price ranges.',
  vision:
    "To be Sri Lanka's most trusted business technology partner, building practical, scalable and reliable technology that helps businesses work smarter and grow sustainably.",
  mission:
    'To understand real business needs and deliver useful software, automation and digital solutions that improve efficiency, control and decision-making for businesses of every size.',
  ambition: 'Our goal is to grow SMART from Sri Lanka into an international business technology hub.',
  visionShort: "Sri Lanka's most trusted business technology partner.",
  missionShort: 'Useful software for real businesses, of every size.',
  registration: {
    number: 'PV 00277791',
    act: 'Companies Act No. 7 of 2007',
    incorporated: '6 June 2023',
    incorporatedISO: '2023-06-06',
    type: 'Private limited company',
    image: '/img/br-certificate.webp',
    thumb: '/img/br-certificate-thumb.webp',
    pdf: '/docs/smart-pvt-ltd-certificate-of-incorporation.pdf',
  },
  values: [
    { title: 'Business understanding', text: 'We listen first and understand your business before we build anything.', icon: 'users', tone: 'blue' },
    { title: 'Reliability', text: 'We deliver what we promise. Our systems work and our support is real.', icon: 'shield', tone: 'green' },
    { title: 'Simplicity', text: 'We build systems people can actually use, not tools that need a manual.', icon: 'spark', tone: 'cyan' },
    { title: 'Innovation', text: 'We keep up with technology so you get the latest and best solutions.', icon: 'chart', tone: 'violet' },
    { title: 'Customer focus', text: 'Your success is our success. We measure ourselves by how well our work serves you.', icon: 'heart', tone: 'pink' },
    { title: 'Transparency', text: 'No hidden costs, no exaggerated claims. Just honest conversations.', icon: 'eye', tone: 'indigo' },
    { title: 'Continuous improvement', text: 'Every product, service and process keeps getting better.', icon: 'cog', tone: 'amber' },
    { title: 'Long-term support', text: 'We stay with you after delivery. We do not disappear.', icon: 'whatsapp', tone: 'wa' },
  ] as { title: string; text: string; icon: IconName; tone: string }[],
  contact: {
    phone: '+94789999786',
    phoneDisplay: '+94 78 999 9786',
    whatsapp: '94789999786',
    landline: '+94262227878',
    landlineDisplay: '+94 26 222 7878',
    email: 'info@findoursmart.com',
    address: '135C, 2nd Floor, Inner Harbour Road',
    city: 'Trincomalee',
    postalCode: '31000',
    country: 'Sri Lanka',
    // TODO(owner): real opening hours.
    hours: [
      { days: 'Monday to Saturday', time: '9:00 AM – 6:00 PM' },
      { days: 'Sunday', time: 'WhatsApp only' },
    ],
    // Google Business Profile (reviews, directions, photos).
    // Verified Google Business Profile (December 2026).
    googleProfileUrl: 'https://share.google/iVvoUU4RrAvcCpmGm',
    // Opens the "write a review" box directly.
    googleReviewUrl: 'https://g.page/r/CcY0KwgmfBEtEBI/review',
    googleMapsUrl: 'https://share.google/iVvoUU4RrAvcCpmGm',
  },
  /** Search engine ownership checks. Paste only the code from the verification meta tag. */
  seo: {
    // Google Search Console > Add property > URL prefix > HTML tag: content="THIS-PART"
    googleSiteVerification: 'leBfZ6wH7G_8Z5VV-fP2QjPm2MAtjeJMJIeuz99Zt9A',
    // Bing Webmaster Tools > Add site > Meta tag: content="THIS-PART"
    bingSiteVerification: '',
  },
  /**
   * Umami analytics (free, cookie-less). Create a site at https://cloud.umami.is,
   * paste its Website ID, and turn on "Share URL" to show public stats on the site.
   */
  analytics: {
    umamiWebsiteId: '0367a50c-d22b-4174-9c6b-7a9e0e1cbe03',
    umamiShareUrl: 'https://cloud.umami.is/share/ABtgYdWtuIEfrL1K',
    umamiScript: 'https://cloud.umami.is/script.js',
    // Google Analytics 4: Admin > Data streams > (web stream for findoursmart.com) > Measurement ID, e.g. 'G-ABC123XYZ'
    gaMeasurementId: '',
    // Google Tag Manager: the container ID at the top of Tag Manager, e.g. 'GTM-ABC1234'
    gtmContainerId: 'GTM-52W6M3SP',
  },
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61593893646038',
    // Public channel page (the Studio link is only for the channel owner).
    youtube: 'https://www.youtube.com/channel/UCJztz2LucYt1d3sGtW4iZuQ',
    tiktok: 'https://www.tiktok.com/@smart_pvt_ltd',
    // TODO(owner): add when ready; empty ones are hidden.
    instagram: '',
    linkedin: '',
  },
};

export type Service = {
  id: string;
  name: string;
  /** Short label for the hero orbit. */
  orbit: string;
  short: string;
  forWho: string;
  problem: string;
  includes: string[];
  /** Shown as the price everywhere. Ranges, never a single fixed number. */
  price: string;
  /** Compact form for tight list cells, e.g. 'From 14,999'. */
  priceFrom?: string;
  /** Numbers for search engines (LKR). */
  priceMin?: number;
  priceMax?: number;
  /** Payment plans (ANN = per year, MON = per month), for search engines. */
  plans?: { unit: 'ANN' | 'MON'; price: number }[];
  priceNote?: string;
  delivery?: string;
  icon: IconName;
  /** Service emblem image. */
  logo: string;
  /** Optional own website (e.g. KadaBook). */
  url?: string;
  badge?: string;
};

export type IconName =
  | 'profile' | 'order' | 'book' | 'chat' | 'megaphone' | 'globe' | 'phone' | 'cog'
  | 'check' | 'arrow' | 'close' | 'mail' | 'pin' | 'clock' | 'whatsapp' | 'star'
  | 'home' | 'grid' | 'briefcase' | 'info' | 'qr' | 'shield' | 'spark' | 'chev'
  | 'cart' | 'bookopen' | 'users' | 'package' | 'chart' | 'chef' | 'usercog' | 'printer'
  | 'call' | 'target' | 'eye' | 'navigate' | 'heart';

/** RDOS spotlight (home page + service page). Package details from the RDOS poster. */
export const rdos = {
  code: 'RDOS',
  full: 'Restaurant Digital Ordering System',
  tagline: 'Your restaurant’s own website, online menu and WhatsApp ordering, all in one package.',
  poster: '/img/rdos-poster.webp?v=2',
  posters: [
    { lang: 'en', label: 'English', src: '/img/rdos-poster.webp?v=2' },
    { lang: 'ta', label: 'தமிழ்', src: '/img/rdos-poster-ta.webp?v=2' },
    { lang: 'si', label: 'සිංහල', src: '/img/rdos-poster-si.webp?v=2' },
    { lang: 'en-ta', label: 'English + தமிழ்', src: '/img/rdos-poster-mix.webp?v=2' },
  ],
  setup: [
    { icon: 'globe', t: 'Restaurant website' },
    { icon: 'cog', t: 'Admin panel' },
    { icon: 'qr', t: 'QR menu', d: 'Digital & print' },
    { icon: 'whatsapp', t: 'WhatsApp ordering' },
    { icon: 'pin', t: 'Google Business Profile', d: 'Setup' },
    { icon: 'phone', t: 'Mobile friendly', d: 'Responsive' },
  ],
  features: [
    { icon: 'book', t: 'Digital menu', d: 'Food photos, categories and prices' },
    { icon: 'check', t: 'Menu availability', d: 'Switch any item ON or OFF in one tap' },
    { icon: 'clock', t: 'Opening hours', d: 'Scheduled, or open and close by hand' },
    { icon: 'cart', t: 'Easy ordering', d: 'Add to cart, then order on WhatsApp' },
    { icon: 'star', t: 'Special options', d: 'Variants, add-ons, offers and combos' },
    { icon: 'phone', t: 'Works on every screen', d: 'Mobile, tablet and desktop' },
  ],
  gbp: ['Business information', 'Location and map', 'Opening hours', 'Photos and menu upload', 'Website and WhatsApp link', 'Profile optimisation for higher visibility'],
  why: ['Get more orders', 'Show up on Google', 'Better customer experience', 'Complete setup and support'],
} as const satisfies {
  setup: readonly { icon: IconName; t: string; d?: string }[];
  features: readonly { icon: IconName; t: string; d: string }[];
  [k: string]: unknown;
};

export const services: Service[] = [
  {
    id: 'portfolio-website',
    logo: '/img/svc/portfolio-website.svg',
    orbit: 'Portfolio Sites',
    name: 'Portfolio Website',
    short: 'A one-page website that shows who you are and how to reach you.',
    forWho: 'Doctors, lawyers, teachers, consultants, artists and freelancers.',
    problem: 'People search your name and find nothing, or an old social media page.',
    includes: [
      'One-page design: about, services, gallery and contact',
      'Looks right on every phone and laptop',
      'WhatsApp, call and email buttons',
      'Your location on Google Maps',
      'Domain name and hosting for the first year',
      'Basic Google search setup',
    ],
    price: 'LKR 14,999 – 24,999',
    priceFrom: 'From 14,999',
    priceMin: 14999,
    priceMax: 24999,
    priceNote: 'One-time. Depends on sections, photos and extras. Domain and hosting renew from year two.',
    delivery: '5 to 7 days',
    icon: 'profile',
    badge: 'Most popular',
  },
  {
    id: 'restaurant-ordering',
    logo: '/img/svc/restaurant-ordering.svg',
    orbit: 'RDOS Restaurant',
    name: 'Restaurant Digital Ordering System',
    short: 'Restaurant website, digital menu, QR codes and WhatsApp ordering, with Google Business Profile setup. One complete package.',
    forWho: 'Restaurants, cafés, bakeries, hotels and take-away food businesses.',
    problem: 'Delivery apps take 20–30% of every order, phone orders get mixed up and customers cannot find your menu on Google.',
    includes: [
      'Professional restaurant website with your menu, photos and details',
      'Admin panel: add, edit and delete dishes, availability and opening hours',
      'QR code menu for tables, counter and flyers (print and digital)',
      'WhatsApp ordering: cart to WhatsApp, no customer login needed',
      'Google Business Profile setup and optimisation',
      'Complete setup, testing and training for your team',
    ],
    price: 'LKR 45,000 / year or 5,000 / month',
    priceFrom: 'From 5,000/mo',
    priceMin: 5000,
    priceMax: 45000,
    // LKR 5,000 x 12 = 60,000, so paying for the year saves 15,000. Same full package both ways.
    plans: [
      { unit: 'ANN', price: 45000 },
      { unit: 'MON', price: 5000 },
    ],
    priceNote: 'Pay for the year and save LKR 15,000. No commission on orders, ever.',
    delivery: '2–3 days',
    badge: 'Most requested',
    icon: 'order',
  },
  {
    id: 'kadabook',
    logo: '/img/svc/kadabook.webp',
    url: 'https://kadabook.app',
    orbit: 'KadaBook',
    name: 'KadaBook Shop App',
    short: 'Billing, stock and credit book for your shop, on your phone.',
    forWho: 'Grocery shops, pharmacies, hardware stores and small retailers.',
    problem: 'Accounts in a notebook, credit customers you lose track of, no idea of daily profit.',
    includes: [
      'Fast billing with printed or shared receipts',
      'Stock that updates with every sale',
      'Credit book with reminders',
      'Daily and monthly reports',
      'Cloud backup so nothing is lost',
      'Works in English, Tamil and Sinhala',
    ],
    price: 'Coming to Google Play',
    priceNote: 'Free to start. Plans inside the app.',
    icon: 'book',
    badge: 'Our product',
  },
  {
    id: 'whatsapp-ai',
    logo: '/img/svc/whatsapp-ai.svg',
    orbit: 'WhatsApp AI',
    name: 'WhatsApp AI Assistant',
    short: 'Replies to your customers instantly, day and night, in your business voice.',
    forWho: 'Any business that gets the same questions on WhatsApp every day.',
    problem: 'You cannot answer every message on time, and slow replies lose customers.',
    includes: [
      'Instant replies to prices, hours and common questions',
      'Takes orders and bookings in the chat',
      'Shares your catalog and location',
      'Hands over to you when a person is needed',
      'Set up on WhatsApp Business',
      'Monthly report of what customers asked',
    ],
    price: 'LKR 15,000 – 45,000',
    priceFrom: 'From 15,000',
    priceMin: 15000,
    priceMax: 45000,
    priceNote: 'One-time setup, depending on how much the assistant handles. Plus a small monthly plan. Free demo first.',
    icon: 'chat',
    badge: 'New',
  },
  {
    id: 'digital-marketing',
    logo: '/img/svc/digital-marketing.svg',
    orbit: 'Marketing',
    name: 'Digital Marketing',
    short: 'Posts, reels and ads that bring customers to your door.',
    forWho: 'Businesses that are good at what they do, but not yet known.',
    problem: 'Your business is great, but the people nearby do not know it exists.',
    includes: [
      'Posts and reels every month, designed and published for you',
      'Captions, hashtags and page management',
      'Monthly performance report (Growth and Premium)',
      'Meta ads and Google Business Profile management (Premium)',
    ],
    price: 'LKR 14,900 – 49,900 / month',
    priceFrom: 'From 14,900/mo',
    priceMin: 14900,
    priceMax: 49900,
    priceNote: 'Three packages: Starter, Growth and Premium. Ad budget is paid separately, directly to the platform.',
    icon: 'megaphone',
  },
  {
    id: 'websites-web-apps',
    logo: '/img/svc/websites-web-apps.svg',
    orbit: 'Web Apps',
    name: 'Business Websites & Web Apps',
    short: 'Multi-page websites, booking systems, portals and dashboards.',
    forWho: 'Companies, schools, clinics and organisations.',
    problem: 'You need more than a single page, or a system your customers log in to.',
    includes: [
      'Multi-page website with your own content manager',
      'Online booking, forms and payments',
      'Client portals and dashboards',
      'Fast, secure and search friendly',
    ],
    price: 'LKR 50,000 – 250,000',
    priceFrom: 'From 50,000',
    priceMin: 50000,
    priceMax: 250000,
    priceNote: 'Depends on features and scope. Exact price after a free call.',
    icon: 'globe',
  },
  {
    id: 'mobile-apps',
    logo: '/img/svc/mobile-apps.svg',
    orbit: 'Mobile Apps',
    name: 'Mobile Apps',
    short: 'Android and iOS apps, from idea to the app stores.',
    forWho: 'Businesses and founders with an app idea.',
    problem: 'You have an idea for an app and need a team to design, build and publish it.',
    includes: [
      'Design that feels native on Android and iPhone',
      'One codebase for both platforms',
      'Play Store and App Store publishing',
      'Updates and support after launch',
    ],
    price: 'LKR 150,000 – 750,000',
    priceFrom: 'From 150,000',
    priceMin: 150000,
    priceMax: 750000,
    priceNote: 'Depends on features and scope. Exact price after a free call.',
    icon: 'phone',
  },
  {
    id: 'custom-software',
    logo: '/img/svc/custom-software.svg',
    orbit: 'Custom Software',
    name: 'Custom Software & Support',
    short: 'Systems built around how your business already works, and kept running.',
    forWho: 'Growing businesses with processes that off-the-shelf tools do not fit.',
    problem: 'Spreadsheets and paper are slowing your team down and causing mistakes.',
    includes: [
      'Inventory, POS, HR and ERP systems',
      'Reports that answer your real questions',
      'Training for your staff',
      'Maintenance and support plans',
    ],
    price: 'LKR 100,000 – 1,000,000',
    priceFrom: 'From 100,000',
    priceMin: 100000,
    priceMax: 1000000,
    priceNote: 'Depends on features and scope. Exact price after a free call.',
    icon: 'cog',
  },
];

export type Project = {
  /** Case study URL: /work/<slug> */
  slug: string;
  /** Shown everywhere as the site name. Never show a raw GitHub URL here. */
  name: string;
  /** Where "Visit site" goes (may differ from name until a domain is connected). */
  url?: string;
  kind: string;
  client: string;
  industry: string;
  location: string;
  year?: string;
  summary: string;
  image?: string;
  /** True when image is a tall phone screenshot, not a browser one. */
  phone?: boolean;
  status?: string;
  /** Case study content */
  challenge: string;
  solution: string;
  features: { title: string; text: string }[];
  highlights: string[];
  services: string[]; // service ids used
  gallery: string[];  // 3 laptop screenshots, then a phone screenshot
  testimonialName?: string;
  seoTitle: string;
  seoDescription: string;
};

export const projects: Project[] = [
  {
    slug: 'scbcmatrix',
    name: 'scbcmatrix.com',
    url: 'https://scbcmatrix.com',
    kind: 'Business Website',
    client: 'S&C Business Consultants (Pvt) Ltd',
    industry: 'Accounting, tax and business consultancy',
    location: 'Sri Lanka',
    summary: 'Website for an accounting and tax consultancy, with a live income tax calculator, 2025/26 tax rate guides and seven service pages.',
    image: '/img/work-scbc.webp',
    challenge: 'SCBC helps hundreds of Sri Lankan businesses with registration, accounts, tax and audits. Clients kept asking the same tax questions, and the firm needed a professional site that builds trust, explains each service clearly and brings in consultation requests.',
    solution: 'We built a fast, professional business website with a free Income Tax Calculator right in the hero, a Tax Rates 2025/26 guide based on Inland Revenue figures, a dedicated page for each of the seven services and clear routes to a free consultation on WhatsApp.',
    features: [
      { title: 'Live income tax calculator', text: 'Visitors enter monthly or yearly income and instantly see tax-free relief, taxable income, effective rate and tax payable for the 2025/26 assessment year.' },
      { title: 'Seven service pages', text: 'Company registration, accounting and bookkeeping, taxation, auditing, loan proposals, project reports and visa business proposals, each explained in plain language.' },
      { title: 'Free resources hub', text: 'Tax Rates 2025/26 rate card, the full calculator and insight guides on Sri Lankan tax and compliance changes.' },
      { title: 'Trust signals', text: 'Track record figures, the advantages of working with SCBC and client testimonials, placed where a first-time visitor needs reassurance.' },
      { title: 'Consultation funnel', text: '"Get a free consultation" buttons on every section, WhatsApp chat and a client portal link for existing customers.' },
      { title: 'Mobile first', text: 'A clean layout that works on any phone, so business owners can check their tax on the go.' },
    ],
    highlights: ['Income tax calculator', 'Tax rates 2025/26', '7 service pages', 'Free consultation on WhatsApp', 'Client portal link'],
    services: ['websites-web-apps', 'digital-marketing'],
    gallery: ['/img/work/scbc-0.webp', '/img/work/scbc-1.webp', '/img/work/scbc-2.webp', '/img/work/scbc-m.webp'],
    testimonialName: 'Shalashian Deo',
    seoTitle: 'SCBC website case study: accounting firm website with tax calculator | SMART',
    seoDescription: 'How SMART built scbcmatrix.com for S&C Business Consultants: a Sri Lankan accounting and tax firm website with a live income tax calculator and 2025/26 tax guides.',
  },
  {
    slug: 'shalashian',
    name: 'shalashian.pro',
    url: 'https://shalashian.pro',
    kind: 'Portfolio Website',
    client: 'Shalashian Deo',
    industry: 'Business and tax consultancy',
    location: 'Trincomalee, Sri Lanka',
    year: '2026',
    summary: 'Executive portfolio for the Chairman and Managing Director of Matrix Group, a business and tax consultant.',
    image: '/img/work-shalashian.webp',
    challenge: 'As chairman of a five-company group, Shalashian needed one place that presents his credentials, his companies and his journey with the polish expected by investors, banks and corporate clients.',
    solution: 'We designed a premium personal brand site with an animated portrait hero, his professional credentials, a Matrix Group section that links each company, a fourteen-year career timeline and a downloadable CV, with direct WhatsApp, call and email buttons.',
    features: [
      { title: 'Executive hero', text: 'Portrait with an animated orbit, title, key credentials (Registered Auditor, Authorised Tax Agent, CA Finalist, MAAT) and a "500+ clients served" badge.' },
      { title: 'Matrix Group showcase', text: 'Five companies under one vision, each with its own card and link, including SCBC, Deo Matrix and Matrix Auditors.' },
      { title: 'Career journey', text: 'A fourteen-year timeline from audit trainee in Trincomalee, through Big Four promotions, to founding SCBC and Matrix Group.' },
      { title: 'Services', text: 'Corporate legal, income tax, and accounts and assurance, presented for business owners who need a trusted advisor.' },
      { title: 'One-tap contact', text: 'Download CV as PDF, WhatsApp, call and email from anywhere on the page, plus all social profiles.' },
    ],
    highlights: ['Animated portrait hero', 'Group companies section', 'Career timeline', 'Downloadable CV', 'WhatsApp, call, email'],
    services: ['portfolio-website'],
    gallery: ['/img/work/shalashian-0.webp', '/img/work/shalashian-1.webp', '/img/work/shalashian-2.webp', '/img/work/shalashian-m.webp'],
    seoTitle: 'Shalashian Deo portfolio website case study | SMART',
    seoDescription: 'Executive portfolio website for Shalashian Deo, Chairman of Matrix Group, built by SMART in Trincomalee: animated hero, group companies, career timeline and CV download.',
  },
  {
    slug: 'mehala',
    name: 'mehala.me',
    url: 'https://mehala.me',
    kind: 'Portfolio Website',
    client: 'Mehala Thandayuthapani',
    industry: 'Business development and operations',
    location: 'Dubai, UAE',
    summary: 'Portfolio for a business development and operations professional based in Dubai.',
    image: '/img/work-mehala.webp',
    challenge: 'Mehala was moving her career to Dubai and needed more than a CV: a site that shows seven years of UK and Sri Lankan experience, real projects and measurable impact to recruiters.',
    solution: 'We built a recruiter-ready portfolio with impact figures up front, six capability areas, an interactive career timeline filtered by country, featured project case studies with galleries, and a contact form aimed at Dubai opportunities.',
    features: [
      { title: 'Measurable impact', text: 'Key results shown first, so a recruiter understands her value in seconds.' },
      { title: 'Six capability areas', text: 'Business development, operations and process improvement, data and performance, customer experience, supplier quality and compliance, and people leadership.' },
      { title: 'Filterable experience', text: 'Professional experience with All, UK and Sri Lanka filters and a clear career journey.' },
      { title: 'Featured projects', text: 'Piccadilly Parlour, Ratata Café, Trincorini Restaurant and an easyJet flight food product launch, each with photos and a case study.' },
      { title: 'Skills and proof', text: 'Top skills, education and certifications, with a downloadable resume.' },
      { title: 'Contact for opportunities', text: 'A direct message form, copy-email button and WhatsApp, written for roles in Dubai.' },
    ],
    highlights: ['Impact metrics', 'Country filter', 'Project case studies', 'Resume download', 'Contact form'],
    services: ['portfolio-website'],
    gallery: ['/img/work/mehala-0.webp', '/img/work/mehala-1.webp', '/img/work/mehala-2.webp', '/img/work/mehala-m.webp'],
    testimonialName: 'Mehala Thandayuthapani',
    seoTitle: 'mehala.me portfolio website case study | SMART',
    seoDescription: 'Recruiter-ready portfolio website for a Dubai-based business development professional: impact metrics, filterable experience, project case studies and contact form. Built by SMART.',
  },
  {
    slug: 'vaikunthan',
    name: 'vaikunthan.com',
    url: 'https://vaikunthan.com',
    kind: 'Portfolio Website',
    client: 'K. Vaikunthan',
    industry: 'Real estate, contracting, manpower and energy',
    location: 'Dubai and Sri Lanka',
    summary: 'Portfolio for a Sri Lankan business connector working between Dubai and Sri Lanka.',
    image: '/img/work-vaikunthan.webp',
    challenge: 'Vaikunthan runs ventures in real estate, technical contracting, manpower and renewable energy across two countries. Investors and partners needed a single, confident overview and an easy way to connect.',
    solution: 'We built a bold one-page site that presents each venture, the kinds of collaboration he offers and upcoming events, with a one-tap "Save contact" vCard and WhatsApp buttons throughout.',
    features: [
      { title: 'Ventures at a glance', text: 'Real estate and property advisory, electromechanical and technical contracting, human resources and manpower, renewable energy, and business setup and tourism.' },
      { title: 'Collaboration', text: 'Clear routes for real estate deals, trading partnerships and subcontracting.' },
      { title: 'Events', text: 'A section for Global Horizons, Sri Lanka 2026 and future meetings.' },
      { title: 'Save contact', text: 'A one-tap .vcf download so partners can save his details straight to their phone.' },
      { title: 'WhatsApp everywhere', text: 'Five WhatsApp touchpoints so a conversation is always one tap away.' },
    ],
    highlights: ['Ventures overview', 'Collaboration routes', 'Events section', 'Save contact (vCard)', 'WhatsApp'],
    services: ['portfolio-website'],
    gallery: ['/img/work/vaikunthan-0.webp', '/img/work/vaikunthan-1.webp', '/img/work/vaikunthan-2.webp', '/img/work/vaikunthan-m.webp'],
    testimonialName: 'K. Vaikunthan',
    seoTitle: 'vaikunthan.com business portfolio case study | SMART',
    seoDescription: 'One-page business portfolio for K. Vaikunthan, Dubai and Sri Lanka: ventures, collaboration, events and one-tap vCard. Built by SMART, Trincomalee.',
  },
  {
    slug: 'lovecakehouse',
    name: 'lovecakehouse.com',
    url: 'https://lovecakehouse.com',
    kind: 'Business Website',
    client: 'Love Cake House',
    industry: 'Bakery and cakes',
    location: 'Trincomalee, Sri Lanka',
    summary: 'Website for a homemade cake shop in Trincomalee, with their full cake gallery and WhatsApp ordering.',
    image: '/img/work-lovecakehouse.webp',
    challenge: 'Love Cake House shared cake photos on social media, but customers had no easy way to browse every design and order for a date.',
    solution: 'We built a warm, photo-led website with a filterable cake menu, an "Order on WhatsApp" button on every cake, an order form with a date picker, and a map with directions to the shop.',
    features: [
      { title: 'Cake menu with filters', text: 'All cakes, birthday, wedding and anniversary, normal cakes and cupcakes, each with large photos.' },
      { title: 'Order on WhatsApp', text: 'Every cake has its own WhatsApp button that opens a ready-to-send order message.' },
      { title: 'Order form', text: 'Name, cake type, event date and notes, so orders arrive complete.' },
      { title: 'Find the shop', text: 'Embedded Google Map with a Directions button.' },
      { title: 'Our story', text: 'About and story sections that show the people behind the cakes.' },
    ],
    highlights: ['Filterable cake gallery', 'WhatsApp on every cake', 'Order form with date', 'Google Map', 'Local SEO'],
    services: ['portfolio-website', 'digital-marketing'],
    gallery: ['/img/work/lovecake-0.webp', '/img/work/lovecake-1.webp', '/img/work/lovecake-2.webp', '/img/work/lovecake-m.webp'],
    testimonialName: 'Love Cake House',
    seoTitle: 'Love Cake House website case study, Trincomalee | SMART',
    seoDescription: 'Cake shop website for Love Cake House in Trincomalee: filterable cake gallery, WhatsApp ordering on every cake, order form and map. Built by SMART.',
  },
  {
    slug: 'uncampus',
    name: 'uncampusacademy.com',
    url: 'https://uncampusacademy.com',
    kind: 'Business Website',
    client: 'UN Campus Academy',
    industry: 'Education',
    location: 'Sri Lanka',
    year: '2025',
    summary: 'Education website for UN Campus Academy, with course catalogue, applications, accreditations and student login.',
    image: '/img/work-uncampus.webp',
    challenge: 'UN Campus needed a site that students and parents can trust: courses, accreditations, leadership and events in one place, with a simple way to apply and for students to log in.',
    solution: 'We built a full education website with a course catalogue, online applications, accreditation and partner sections, leadership profiles, upcoming events, alumni, FAQs, a contact form, newsletter signup and a student login.',
    features: [
      { title: 'Course catalogue', text: 'IELTS preparation and diplomas in graphic design, business management and spoken English, each with its own page.' },
      { title: 'Apply now', text: 'Application and enquiry forms reachable from every page.' },
      { title: 'Accreditations', text: 'LAPT (London Academy of Professional Training), ISO certification, IDP IELTS partnership and ICVE certification shown clearly.' },
      { title: 'People and events', text: 'Leadership profiles, upcoming events, collaborations and outstanding alumni.' },
      { title: 'Student tools', text: 'Student login, newsletter signup, FAQs, working hours and WhatsApp chat.' },
    ],
    highlights: ['Course catalogue', 'Online applications', 'Accreditations', 'Events and alumni', 'Student login'],
    services: ['websites-web-apps'],
    gallery: ['/img/work/uncampus-0.webp', '/img/work/uncampus-1.webp', '/img/work/uncampus-2.webp', '/img/work/uncampus-m.webp'],
    testimonialName: 'Prof. Balaratnam Rajeendran',
    seoTitle: 'UN Campus Academy website case study | SMART',
    seoDescription: 'Education website for UN Campus Academy: course catalogue, online applications, accreditations, events and student login. Built by SMART in 2025.',
  },
  {
    slug: 'kadabook',
    name: 'KadaBook',
    url: 'https://kadabook.app',
    kind: 'Mobile App',
    client: 'SMART (our own product)',
    industry: 'Retail and shops',
    location: 'Sri Lanka',
    summary: 'Our own shop billing and accounting app, built in Sri Lanka for Sri Lankan shops.',
    image: '/img/kadabook-ui-home.webp',
    phone: true,
    status: 'Coming to Google Play',
    challenge: 'Most small shops still run on paper notebooks for sales, stock and credit, which makes daily profit and customer balances hard to track.',
    solution: 'We designed and built KadaBook, a billing, stock and credit book app in English, Tamil and Sinhala, plus its product website kadabook.app with feature tours, screens and language versions.',
    features: [
      { title: 'Quick sale and receipts', text: 'Bill in seconds, print on Bluetooth printers or share on WhatsApp.' },
      { title: 'Credit book', text: 'Customer balances with WhatsApp reminders.' },
      { title: 'Stock and reports', text: 'Low stock filter and daily, weekly and monthly profit reports.' },
      { title: 'Kitchen costing', text: 'Recipe and stock engine for food businesses.' },
      { title: 'Three languages', text: 'The app and website work in English, Tamil and Sinhala.' },
    ],
    highlights: ['Billing and receipts', 'Credit book', 'Stock and reports', 'EN · TA · SI', 'kadabook.app website'],
    services: ['kadabook', 'mobile-apps'],
    gallery: ['/img/work/kadabook-0.webp', '/img/work/kadabook-1.webp', '/img/work/kadabook-2.webp', '/img/work/kadabook-m.webp'],
    seoTitle: 'KadaBook app and website case study | SMART',
    seoDescription: 'KadaBook, the shop billing and credit book app by SMART for Sri Lankan shops, and its product website kadabook.app in English, Tamil and Sinhala.',
  },
];

export const process = [
  { title: 'Talk to us', text: 'Message us on WhatsApp or call. Tell us what you need. It is free.' },
  { title: 'Get your exact price', text: 'We send a clear plan, the final price within the range, and the delivery date.' },
  { title: 'We build, you review', text: 'You see progress as we go and ask for changes before launch.' },
  { title: 'Launch and support', text: 'We put it live, show you how it works, and stay on WhatsApp for help.' },
];

/** Digital Marketing package tiers (service page poster section). */
export const dmPackages = {
  posters: [
    { label: 'Starter',  src: '/img/dm-poster-starter.webp?v=2'  },
    { label: 'Growth',   src: '/img/dm-poster-growth.webp?v=2'   },
    { label: 'Premium',  src: '/img/dm-poster-premium.webp?v=2'  },
  ],
  // Same facts as the posters.
  tiers: [
    { name: 'SMART Starter', price: 'Rs. 14,900 / month', gets: '3 platforms · 6 posts · 4 reels', who: 'For small shops and new businesses', icon: 'megaphone' },
    { name: 'SMART Growth', price: 'Rs. 24,000 / month', gets: '6 platforms · 12 posts · 12 reels · monthly report', who: 'For restaurants, retail shops and growing businesses', icon: 'chart' },
    { name: 'SMART Premium', price: 'Rs. 49,900 / month', gets: '6 platforms · 16 posts · 16 reels · Meta ads · Google Business Profile', who: 'For established businesses and companies', icon: 'star' },
  ] as { name: string; price: string; gets: string; who: string; icon: IconName }[],
};

export const roadmap = [
  {
    stage: 'Now',
    when: 'Next 12 months',
    title: 'Strong foundations',
    points: [
      'Complete SMART ORIX HUB with Restaurant and Hardware POS',
      'Clear service packages for every service',
      'Company website and portfolio live',
      'Our first 10 long-term business clients',
    ],
  },
  {
    stage: 'Next',
    when: 'By 2029',
    title: 'Growing across Sri Lanka',
    points: [
      'SMART ORIX HUB across five business sectors',
      '100+ active business customers',
      'A dedicated customer support team',
      'Mobile apps for every ORIX HUB module',
    ],
  },
  {
    stage: 'Future',
    when: 'By 2031',
    title: 'An international business hub',
    points: [
      'A leading SME technology provider in Sri Lanka',
      'KadaBook as a subscription (SaaS) product',
      'AI-powered business automation',
      'Expansion beyond Sri Lanka',
    ],
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  photo: string;
  site?: string;
  /**
   * Drafted from what the client told SMART. Only shows on the live site once
   * the client has read and OK'd the exact words. Set to true after they agree.
   */
  approved: boolean;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "SMART built scbcmatrix.com for S&C Business Consultants and my personal website, and both have changed how clients see us. They understood our accounting and tax business from the first meeting, turned complex services into clear pages, and added a live tax calculator our clients use every week. The work is fast, professional and exactly the standard I expect for Matrix Group. I recommend SMART to any business that wants a website it can be proud of.",
    name: 'Shalashian Deo',
    role: 'Chairman & Managing Director, Matrix Group · S&C Business Consultants',
    photo: '/img/client-shalashian.webp',
    site: 'https://scbcmatrix.com',
    // Client gave permission to publish (confirmed by SMART, 4 Dec 2026).
    approved: true,
  },
  {
    quote:
      "I wanted a website that looked as professional as my CV, and SMART got it right the first time. They understood exactly the style I had in mind, kept me updated on WhatsApp the whole way, and the site was live within the week. I now share mehala.me with recruiters without a second thought.",
    name: 'Mehala Thandayuthapani',
    role: 'Business Development & Operations Professional, Dubai',
    photo: '/img/client-mehala.webp',
    site: 'https://mehala.me',
    approved: true,
  },
  {
    quote:
      "I work with investors in Dubai and Sri Lanka, so first impressions matter. SMART built exactly what I pictured, a clean and confident site that explains all my ventures in one place. I'm very happy with it, and I trust the team with whatever we build next.",
    name: 'K. Vaikunthan',
    role: 'Business Connector, Dubai and Sri Lanka',
    photo: '/img/client-vaikunthan.webp',
    site: 'https://vaikunthan.com',
    approved: true,
  },
  {
    quote:
      "Now our customers see all our cakes online and message us straight away to order. SMART took our ideas and made them look even better than we imagined. Friendly people, quick replies, and they still help whenever we need a change. We trust SMART completely.",
    name: 'Love Cake House',
    role: 'Homemade cakes, Trincomalee',
    photo: '/img/client-lovecakehouse.webp',
    site: 'https://lovecakehouse.com',
    approved: true,
  },
  {
    quote:
      "In 2025 SMART built the UN Campus website for us, and they worked like true professionals. They took the time to understand how our students and staff really use the site, and built it for everyday use, not just to look good. It is clean, easy to use on phones, and whenever we asked for a change they responded quickly. My sincere thanks to the SMART team for a job done properly.",
    name: 'Prof. Balaratnam Rajeendran',
    role: 'Director, UN Campus',
    // TODO(owner): replace the initials with a real photo when available.
    photo: '/img/client-uncampus.webp',
    site: 'https://uncampusacademy.com',
    approved: true,
  },
];

export const faqs = [
  {
    q: 'Why are prices shown as a range?',
    a: 'Every business needs something a little different. The range covers the usual options. After a short chat we give you one exact price, and that is the price you pay.',
  },
  {
    q: 'How long does a portfolio website take?',
    a: 'Five to seven days after we receive your photos and details. We share a preview link before it goes live.',
  },
  {
    q: 'Do I own my website and domain?',
    a: 'Yes. The domain is registered in your name and the website is yours.',
  },
  {
    q: 'Is there a commission on restaurant orders?',
    a: 'No. You pay LKR 45,000 a year or 5,000 a month. Every order and every rupee goes straight to you.',
  },
  {
    q: 'Can I change my menu or prices myself?',
    a: 'Yes. The admin panel lets you edit dishes, prices and photos, and mark items sold out, from your phone.',
  },
  {
    q: 'Do you work with businesses outside Sri Lanka?',
    a: 'Yes. We work over WhatsApp and video calls, so location is not a problem.',
  },
  {
    q: 'How do I pay?',
    a: 'Bank transfer. For larger projects we split the payment into milestones.',
  },
];

export const waLink = (text: string) =>
  `https://wa.me/${company.contact.whatsapp}?text=${encodeURIComponent(text)}`;

export const isDev = import.meta.env.DEV;
export const visibleTestimonials = testimonials.filter((t) => isDev || t.approved);

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent('SMART PVT LTD, 135C Inner Harbour Road, Trincomalee 31000, Sri Lanka')}`;
