// Search-focused copy for each service page (/services/<id>).
// Written for real people first: what it is, who it is for, what it costs, how it works.
// Each page targets the phrases customers actually type into Google.

export type ServiceSeo = {
  slug: string;              // matches services[].id in site.ts
  title: string;             // <title>, keep under ~60 characters
  h1: string;
  description: string;       // meta description, ~150 characters
  keywords: string[];        // phrases this page is written to answer
  intro: string[];
  sections: { h: string; p: string[] }[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const serviceSeo: ServiceSeo[] = [
  {
    slug: 'portfolio-website',
    title: 'Website Design in Trincomalee, Sri Lanka | SMART',
    h1: 'Website design in Trincomalee for professionals and small businesses',
    description: 'Professional one-page websites from LKR 14,999, built in Trincomalee. Domain, hosting, WhatsApp button and Google Maps included. Live in 5 to 7 days.',
    keywords: ['website design Trincomalee', 'web designer Sri Lanka', 'portfolio website Sri Lanka', 'personal website for doctors', 'cheap website Sri Lanka', 'website price Sri Lanka'],
    intro: [
      'When someone hears your name, the first thing they do is search for it. A clean, fast website with your services, photos and a WhatsApp button turns that search into a phone call.',
      'SMART designs and builds portfolio websites for doctors, lawyers, teachers, consultants, artists and small businesses across Sri Lanka, from our office in Trincomalee.',
    ],
    sections: [
      { h: 'What a portfolio website does for you', p: ['It gives you one link to put on your business card, WhatsApp status and social profiles. Visitors see who you are, what you offer and how to reach you in under a minute, on any phone.', 'We also set up basic Google search details so the site can appear when people search for your name or your service in your town.'] },
      { h: 'Built for phones first', p: ['Most people in Sri Lanka browse on a phone. Every site we build is designed for small screens first, loads quickly on mobile data and has large, easy buttons to call or message you.'] },
      { h: 'Clear price, fast delivery', p: ['Prices range from LKR 14,999 to 24,999 depending on the number of sections, photos and extras. The first year of domain and hosting is included. After a short chat we confirm one exact price, and most sites go live within a week.'] },
    ],
    faqs: [
      { q: 'How much does a website cost in Sri Lanka?', a: 'A one-page professional website with SMART costs LKR 14,999 to 24,999, including the first year of domain and hosting. Larger business websites start from LKR 50,000.' },
      { q: 'Can I update the website myself later?', a: 'Yes. Small text and photo changes can be done on request at no charge during the first month, and we can add an easy editor if you want to manage it yourself.' },
      { q: 'Do you build websites outside Trincomalee?', a: 'Yes. We work with clients across Sri Lanka and abroad over WhatsApp and video calls.' },
    ],
    related: ['websites-web-apps', 'digital-marketing', 'whatsapp-ai'],
  },
  {
    slug: 'restaurant-ordering',
    title: 'RDOS Restaurant Ordering System Sri Lanka | SMART',
    h1: 'Restaurant Digital Ordering System',
    description: 'RDOS gives your restaurant its own website, QR menu, admin panel, WhatsApp ordering and Google Business Profile setup. LKR 5,000 a month or 45,000 a year, no commission.',
    keywords: ['restaurant ordering system Sri Lanka', 'QR code menu Sri Lanka', 'online food ordering website', 'restaurant website Trincomalee', 'no commission food delivery', 'WhatsApp food order system'],
    intro: [
      'Delivery apps take 20 to 30 percent of every order. With your own ordering website, customers scan a QR code or open your link, choose their food and the order arrives on your WhatsApp. You keep every rupee.',
      'RDOS (Restaurant Digital Ordering System) is our complete package for restaurants, cafés, bakeries and take-away shops across Sri Lanka: website, menu, QR codes, WhatsApp ordering and Google Business Profile, set up and trained by our team.',
    ],
    sections: [
      { h: 'How it works', p: ['Customers open your menu from a QR code on the table, a flyer or your social media. They pick items, add notes and send the order. It reaches your WhatsApp with the items, total and their phone number, ready to confirm.'] },
      { h: 'You stay in control', p: ['An admin panel lets you change dishes, prices and photos from your phone. Mark an item sold out in one tap and it disappears from the menu instantly.'] },
      { h: 'Found on Google', p: ['We set up and optimise your Google Business Profile with your location, hours, photos, menu and a direct link to order, so hungry customers nearby find you first.'] },
      { h: 'Price', p: ['The complete RDOS package is LKR 5,000 a month, or LKR 45,000 for a full year. Twelve monthly payments come to LKR 60,000, so paying yearly saves you LKR 15,000. There is no commission on orders, ever.'] },
    ],
    faqs: [
      { q: 'Do I need a delivery app if I have my own ordering website?', a: 'Many restaurants use both. Your own website brings repeat customers back without commission, while apps help new customers find you.' },
      { q: 'Can customers pay online?', a: 'Yes, card or bank payment can be added. Many restaurants start with cash on delivery and add online payment later.' },
      { q: 'Do you print the QR codes?', a: 'We design print-ready QR codes for tables, the counter and flyers, and can arrange printing.' },
    ],
    related: ['kadabook', 'whatsapp-ai', 'digital-marketing'],
  },
  {
    slug: 'kadabook',
    title: 'KadaBook: Billing & Credit Book App for Sri Lankan Shops',
    h1: 'KadaBook, the shop billing, stock and credit book app made in Sri Lanka',
    description: 'KadaBook is a billing, stock and credit book (kadan) app for Sri Lankan shops in English, Tamil and Sinhala. Made by SMART in Trincomalee.',
    keywords: ['billing app Sri Lanka', 'POS app Sri Lanka', 'shop accounting app', 'credit book app', 'kadan book app', 'stock management app Sri Lanka', 'Tamil billing app'],
    intro: [
      'KadaBook replaces the notebook on the counter. Bill customers in seconds, track stock automatically and keep a clear credit book, all on the phone you already have.',
      'It is built by SMART for grocery shops, pharmacies, hardware stores and small retailers, in English, Tamil and Sinhala.',
    ],
    sections: [
      { h: 'Billing and receipts', p: ['Create a bill with a few taps, print it on a Bluetooth printer or share it on WhatsApp. Daily and monthly totals are calculated for you.'] },
      { h: 'Credit book (kadan)', p: ['Record credit sales against each customer and send polite WhatsApp reminders. See at a glance who owes what.'] },
      { h: 'Stock and reports', p: ['Stock updates with every sale. Reports show your best sellers, profit and what needs restocking. Cloud backup keeps your data safe.'] },
    ],
    faqs: [
      { q: 'Where can I download KadaBook?', a: 'KadaBook is coming to Google Play. Visit kadabook.app for the latest news and early access.' },
      { q: 'Does KadaBook work in Tamil and Sinhala?', a: 'Yes, the full app is available in English, Tamil and Sinhala.' },
      { q: 'Is it free?', a: 'It is free to start, with paid plans inside the app for larger shops.' },
    ],
    related: ['custom-software', 'restaurant-ordering', 'mobile-apps'],
  },
  {
    slug: 'whatsapp-ai',
    title: 'WhatsApp AI Chatbot for Business in Sri Lanka | SMART',
    h1: 'WhatsApp AI assistant that replies to your customers day and night',
    description: 'A WhatsApp chatbot for Sri Lankan businesses: instant replies, orders and bookings in your business voice. Setup from LKR 15,000. Free demo.',
    keywords: ['WhatsApp chatbot Sri Lanka', 'WhatsApp automation', 'WhatsApp Business API Sri Lanka', 'AI chatbot for business', 'auto reply WhatsApp business', 'customer service automation'],
    intro: [
      'Customers expect a reply in minutes, even at night. A WhatsApp AI assistant answers prices, opening hours and common questions instantly, takes orders and bookings, and hands the chat to you when a person is needed.',
      'SMART sets up and supports WhatsApp assistants for shops, restaurants, clinics, tuition classes and service businesses across Sri Lanka.',
    ],
    sections: [
      { h: 'What it can do', p: ['Answer frequently asked questions, share your catalog and location, take orders and bookings, collect customer details and send them to you in a clean summary.'] },
      { h: 'Your voice, your rules', p: ['We train the assistant on your prices, policies and tone. It can reply in English, Tamil or Sinhala, and you can take over any conversation at any time.'] },
      { h: 'Price', p: ['Setup is LKR 15,000 to 45,000 depending on how much the assistant handles, plus a small monthly plan that covers WhatsApp and AI costs. We start with a free demo on your own questions.'] },
    ],
    faqs: [
      { q: 'Will customers know they are talking to a bot?', a: 'We recommend being open about it. Customers mainly care about a fast, correct answer, and the assistant hands over to a person whenever needed.' },
      { q: 'Do I need a new phone number?', a: 'Usually the WhatsApp Business platform needs a dedicated number. We guide you through the setup.' },
      { q: 'Can it take payments?', a: 'It can send a payment link or bank details and confirm the order once you mark it paid.' },
    ],
    related: ['restaurant-ordering', 'digital-marketing', 'custom-software'],
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing Agency in Trincomalee, Sri Lanka | SMART',
    h1: 'Digital Marketing Solutions for Modern Businesses',
    description: 'Social media posts, reels, Facebook and Instagram ads and Google Business Profile setup for Sri Lankan businesses. Monthly plans from LKR 14,900.',
    keywords: ['digital marketing Trincomalee', 'social media marketing Sri Lanka', 'Facebook ads Sri Lanka', 'Google Business Profile setup', 'social media management Sri Lanka'],
    intro: [
      'A great business that nobody knows about stays quiet. We help local businesses get found on Google Maps and seen on Facebook, Instagram and TikTok by the people who live and work nearby.',
    ],
    sections: [
      { h: 'Google Business Profile', p: ['We set up and optimise your Google Business Profile so you appear when people search for your service near them, with photos, hours, reviews and directions.'] },
      { h: 'Social media and reels', p: ['Monthly posts and short videos planned around your offers and seasons, written in the language your customers speak.'] },
      { h: 'Ads that bring customers', p: ['Facebook and Instagram ad campaigns targeted to your area, with a simple monthly report of what you spent and what you got. Ad management is part of the Premium package; the ad budget is paid directly to the platform.'] },
    ],
    faqs: [
      { q: 'How long until I see results?', a: 'Google Business Profile improvements often show within weeks. Social media growth usually builds over two to three months of consistent posting.' },
      { q: 'Do you create the photos and videos?', a: 'We design posts and edit reels from your photos and clips, and can arrange a shoot in Trincomalee if needed.' },
    ],
    related: ['portfolio-website', 'whatsapp-ai', 'websites-web-apps'],
  },
  {
    slug: 'websites-web-apps',
    title: 'Web Development Company in Sri Lanka | SMART Trincomalee',
    h1: 'Web development in Sri Lanka: business websites, portals and web apps',
    description: 'Multi-page business websites, booking systems, client portals and dashboards built by SMART in Trincomalee, Sri Lanka. From LKR 50,000.',
    keywords: ['web development company Sri Lanka', 'website development Trincomalee', 'web application development Sri Lanka', 'booking system Sri Lanka', 'company website Sri Lanka', 'e-commerce website Sri Lanka'],
    intro: [
      'When you need more than a single page, such as several services, online booking, a client login or a dashboard, we design and build it around how your business actually works.',
      'SMART builds fast, secure, search-friendly websites and web apps for companies, schools, clinics and organisations across Sri Lanka.',
    ],
    sections: [
      { h: 'Business websites', p: ['Multi-page websites with your own content manager, contact forms, Google Maps, WhatsApp chat and search engine setup, in English, Tamil and Sinhala when needed.'] },
      { h: 'Web apps and portals', p: ['Online booking, payments, client portals, staff dashboards and reports, built to scale as you grow.'] },
      { h: 'Price', p: ['Projects range from LKR 50,000 to 250,000 depending on features. We agree the exact scope and price after a free call.'] },
    ],
    faqs: [
      { q: 'How long does a business website take?', a: 'Most multi-page business websites take two to four weeks. Web apps depend on features and are planned in clear milestones.' },
      { q: 'Will my website show on Google?', a: 'Every site we build is fast, mobile-friendly and set up for search engines, including Google Search Console and a sitemap.' },
    ],
    related: ['portfolio-website', 'custom-software', 'mobile-apps'],
  },
  {
    slug: 'mobile-apps',
    title: 'Mobile App Development in Sri Lanka | Android & iOS | SMART',
    h1: 'Mobile app development in Sri Lanka for Android and iPhone',
    description: 'Android and iOS apps from idea to Play Store and App Store, built by SMART in Trincomalee, Sri Lanka. One codebase, both platforms. From LKR 150,000.',
    keywords: ['mobile app development Sri Lanka', 'app developers Sri Lanka', 'Android app development', 'iOS app development Sri Lanka', 'app development company Trincomalee'],
    intro: [
      'You have an idea for an app. We help you shape it, design it, build it for both Android and iPhone from one codebase, and publish it to the stores.',
      'We build our own apps too. KadaBook, our billing and credit book app for Sri Lankan shops, was designed and built by the same team.',
    ],
    sections: [
      { h: 'From idea to the store', p: ['We start with a short workshop to define the first version, then design screens you can try before any code is written. Development runs in milestones with regular demos.'] },
      { h: 'After launch', p: ['We publish to Google Play and the App Store, monitor crashes and keep the app updated with new versions of Android and iOS.'] },
      { h: 'Price', p: ['Apps range from LKR 150,000 to 750,000 depending on features. We agree the exact price after a free call.'] },
    ],
    faqs: [
      { q: 'Do you build apps for both Android and iPhone?', a: 'Yes. We use one codebase for both platforms, which saves time and cost.' },
      { q: 'Who owns the app?', a: 'Once paid in full, the app, its store listings and its data belong to you.' },
    ],
    related: ['websites-web-apps', 'custom-software', 'kadabook'],
  },
  {
    slug: 'custom-software',
    title: 'Custom Software Development Sri Lanka | POS, ERP | SMART',
    h1: 'Custom software development in Sri Lanka: POS, inventory, HR and ERP',
    description: 'Custom POS, inventory, HR and ERP systems built around how your business works, with training and support. SMART, Trincomalee, Sri Lanka.',
    keywords: ['custom software development Sri Lanka', 'POS system Sri Lanka', 'inventory system Sri Lanka', 'ERP Sri Lanka', 'software company Trincomalee', 'IT company Trincomalee', 'hardware shop POS'],
    intro: [
      'Spreadsheets and paper work until they do not. When mistakes, delays and missing numbers start costing money, a system built around your real process pays for itself.',
      'SMART designs and builds custom software for growing businesses in Sri Lanka, including our SMART ORIX HUB point-of-sale platform for restaurants and hardware shops.',
    ],
    sections: [
      { h: 'Systems we build', p: ['Point of sale, inventory, purchasing, HR and payroll helpers, job tracking and complete ERP-style systems that connect them.'] },
      { h: 'Reports that answer real questions', p: ['Daily sales, margins, stock value, slow movers and staff performance, available on your phone.'] },
      { h: 'Training and support', p: ['We train your staff and stay on WhatsApp for support. Maintenance plans keep the system running and improving.'] },
    ],
    faqs: [
      { q: 'Is custom software expensive?', a: 'Projects range from LKR 100,000 to 1,000,000 depending on scope. We often start with the one module that saves the most time and grow from there.' },
      { q: 'Can you connect to our existing system?', a: 'Usually yes. We review what you use today and plan the safest way to move or connect your data.' },
    ],
    related: ['kadabook', 'websites-web-apps', 'mobile-apps'],
  },
];

// Location landing page copy (/software-company-trincomalee)
export const locationSeo = {
  title: 'Software Company in Trincomalee | IT & Web Development | SMART',
  h1: 'Software company in Trincomalee, Sri Lanka',
  description: 'SMART [PVT] LTD is a registered software and IT company in Trincomalee. Websites, apps, POS systems, WhatsApp automation and digital marketing for the Eastern Province and all of Sri Lanka.',
  keywords: ['software company Trincomalee', 'IT company Trincomalee', 'web development Trincomalee', 'software company Eastern Province', 'best software company Sri Lanka', 'IT services Sri Lanka'],
  areas: ['Trincomalee town', 'Kinniya', 'Mutur', 'Nilaveli', 'Kantale', 'Batticaloa', 'Ampara', 'Vavuniya', 'Colombo', 'Jaffna', 'Kandy'],
};
