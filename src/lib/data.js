export const CONTACT = {
  phoneDisplay: '+91 63960 80612',
  phoneHref: 'tel:+916396080612',
  email: 'contact@pixelpine.in',
  location: 'Noida, Uttar Pradesh, India',
  whatsappBase: 'https://wa.me/916396080612',
};

export function waLink(message) {
  return `${CONTACT.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const WA_QUOTE_URL = waLink(
  'Hi Pixel Pine, please send me a quote and sample websites for my business.'
);

export const NAV = [
  { n: '01', label: 'What we build', href: '#approach' },
  { n: '02', label: 'How it works', href: '#process' },
  { n: '03', label: 'Clients', href: '#work' },
  { n: '04', label: 'The team', href: '#team' },
  { n: '05', label: 'Pricing', href: '#pricing' },
  { n: '06', label: 'FAQ', href: '#faq' },
];

export const TEAM = [
  {
    id: 'nomesh',
    name: 'Nomesh Singh',
    role: 'Founder · Developer',
    short: 'Founder',
    initials: 'NS',
    place: 'India',
    bio: 'Leads Pixel Pine and builds the websites, apps and AI agents behind it. Turns designs into fast, accessible, search-ready interfaces — and makes sure every animation has a reason to be there.',
  },
  {
    id: 'avra',
    name: 'Avra Paul',
    role: 'Developer',
    short: 'Developer',
    initials: 'AP',
    place: 'India',
    bio: 'Builds the websites, apps and AI workflows behind the work, from admin panels and dashboards to automations that quietly do the typing.',
  },
  {
    id: 'prince',
    name: 'Prince Raghuvanshi',
    role: 'Sales Head',
    short: 'Sales Head',
    initials: 'PR',
    place: 'India',
    bio: 'Your first conversation. He listens to how your business actually runs, suggests the smallest plan that does the job and keeps every quote honest.',
  },
];

export const FEATURES = [
  {
    idx: '01',
    title: 'Websites',
    desc: 'Designed around your business, written for you and built to rank on Google.',
    tags: ['Business website', 'Online store', 'Redesign', 'Booking website', 'Portfolio'],
    pattern: 'bars',
  },
  {
    idx: '02',
    title: 'AI Agents',
    desc: 'They answer customers, read your numbers and do the typing.',
    tags: ['AI chatbots', 'AI agents', 'AI automation', 'Custom AI'],
    pattern: 'signal',
  },
  {
    idx: '03',
    title: 'Apps',
    desc: 'For Android and iPhone, published to the stores for you.',
    tags: ['Android & iPhone app', 'Android app', 'Booking app', 'Shopping app'],
    pattern: 'steps',
  },
  {
    idx: '04',
    title: 'Business Systems',
    desc: 'Leads, billing and staff in one place, instead of registers and Excel sheets.',
    tags: ['CRM & leads', 'Billing & stock', 'Staff attendance', 'School', 'Clinic', 'Hotel', 'Travel agency'],
    pattern: 'blocks',
  },
  {
    idx: '05',
    title: 'Digital Marketing',
    desc: 'We run your Google and social media every month.',
    tags: ['SEO & AI search', 'Google Business Profile', 'Social media', 'Blog articles'],
    pattern: 'globe',
  },
];

export const PROJECTS = [
  {
    id: 'bharat',
    brand: 'Bharat Tirtha Darshan',
    title: 'Every tour, date and lead in one place',
    tag: 'Tour & travel agency · Kolkata · Since 1957',
    img: '/media/work-pipou.jpg',
    variant: 'pipou',
    idx: '01',
  },
  {
    id: 'atc',
    brand: 'Adibasi Tarzan Club',
    title: 'A football and heritage club, since 1981',
    tag: 'Football & heritage club · Kaliyaganj',
    img: '/media/work-alma.jpg',
    variant: 'alma',
    idx: '02',
  },
  {
    id: 'anx',
    brand: 'Ayush Nayak (ANX)',
    title: 'A portfolio that plays like a film',
    tag: 'Video editor portfolio · Brands, reels & long form',
    img: '/media/work-cinema.jpg',
    variant: 'cinema',
    idx: '03',
  },
  {
    id: 'cybernex',
    brand: 'Cybernex Legal Advisory',
    title: 'First on Google for its name, and in its AI Overview',
    tag: 'Cyber crime lawyers · Lalbazar, Kolkata',
    img: '/media/work-euphorie.jpg',
    variant: 'euphorie',
    idx: '04',
  },
  {
    id: 'mishra',
    brand: 'Mishra and Associates',
    title: 'A page for every service, in India and abroad',
    tag: 'Tax & company formation · Delhi',
    img: '/media/work-events.jpg',
    variant: 'evasions',
    idx: '05',
  },
  {
    id: 'swagat',
    brand: 'Swagat Group of Institutions',
    title: 'Admissions, results and notices in one place',
    tag: 'Schools & institutions · Odisha',
    img: '/media/work-kinetic.jpg',
    variant: 'kinetic',
    idx: '06',
  },
];

export const CLIENT_NAMES = [
  'Ayush Nayak',
  'Cybernex Legal Advisory',
  'Bharat Tirtha Darshan',
  'Juris Associates',
  'Maa Bharati Tax Consultancy',
  'SM Business Advisory',
  'QELITE',
  'Partha Biswas',
  'Adibasi Tarzan Club',
  'Swagat Group of Institutions',
  'Mishra and Associates',
  'MT Consultancy',
  'Harikeerth Infratax',
  'Tax By CA',
  'Nexa Hub Services',
  'GM Public School',
  'Swagat Public School',
  'Saifi Tax Solutions',
  'Sakshi Yadav & Co.',
];

export const FAQ_GROUPS = [
  {
    id: 'websites',
    title: 'Websites, plans & domain',
    items: [
      {
        q: 'How much does a website cost with Pixel Pine?',
        a: '<p>It depends on the pages and features you need. Tell us about your business on WhatsApp and we send a quote made for you, fixed in writing before work starts. Every website includes <strong>a free domain for 1 year</strong>, with no GST and no hidden charges.</p>',
      },
      {
        q: 'What is the difference between Starter, Plus, Pro and Max?',
        a: '<p><strong>Starter</strong> gets you found on Google, with no advance to pay. <strong>Plus</strong> adds an admin panel to edit your own website and a blog section. <strong>Pro</strong> adds a business dashboard with stats, charts, payments and customer records, plus GEO so AI assistants recommend you.</p><p><strong>Max</strong> turns the website into a mini office: face-scan and location-checked staff attendance, a custom chat room with groups, and logins for admin, staff and agents.</p>',
      },
      {
        q: 'Which website plan should I choose?',
        a: '<p>Choose <strong>Starter</strong> if you just need to be found on Google, with no advance to pay. Choose <strong>Plus</strong> if you want to edit your own website and post blogs. Choose <strong>Pro</strong> if you want one dashboard for enquiries, payments and customers.</p><p>Choose <strong>Max</strong> if you run a team and want face-scan attendance, location-checked check-ins and your own custom chat room with groups. Not sure? WhatsApp us and we will suggest the smallest plan that works.</p>',
      },
      {
        q: 'Will my website rank on Google?',
        a: '<p>Every site is built with technical SEO from day one and submitted to Google Search Console and Bing Webmaster Tools. Search for Cybernex Legal Advisory and their website is the first result, with Google’s AI Overview naming the firm.</p><p>Rankings still depend on competition and time, so no honest agency promises a #1 spot; we tell you what to expect for your market before you pay.</p>',
      },
      {
        q: 'What is the difference between SEO, AEO and GEO in each plan?',
        a: '<p><strong>SEO</strong> helps you rank on Google and is on every plan. <strong>AEO</strong>, from Plus up, writes FAQs and structured data so Google can show you in answer boxes and voice answers. <strong>GEO</strong>, from Pro up, makes your business easy for ChatGPT, Gemini and Perplexity to understand and recommend. <strong>Max</strong> adds local SEO with a page for every area you serve.</p>',
      },
      {
        q: 'Is the domain really free?',
        a: '<p>Yes — every plan includes a <strong>free domain for 1 year</strong>, in your name: .in on Starter and Plus, .com on Pro, both on Max. After year 1 you renew at the registrar’s own rate, with no markup. Hosting runs on Cloudflare’s global network with SSL, and there is no monthly platform fee.</p><p>Admin panels, dashboards and staff logins need a small database, which runs on your own account at the provider’s actual cost; we tell you the figure before we start, and many businesses stay within free tiers.</p>',
      },
      {
        q: 'Do you use website builders or ready-made templates?',
        a: '<p>No. We write your website in code, so there is no website-builder subscription and no monthly platform fee. Your domain is free for 1 year.</p><p>If your site needs a database or online payments, those providers’ charges are at actual cost and quoted before we start.</p>',
      },
      {
        q: 'What about the domain, and changes after launch?',
        a: '<p>Every website plan includes a free domain for 1 year, in your name: .in on Starter and Plus, .com on Pro, both on Max. After that you pay the registrar’s own renewal rate, with no markup. Changes are free during your support period, from 15 days on Starter to 90 on Max, and from Plus up you edit text, photos and services yourself in your admin panel. After that, the care plan covers up to 5 small changes a month.</p>',
      },
      {
        q: 'Can I start with Starter and upgrade later?',
        a: '<p>Yes. Upgrade to the next plan within 6 months and pay only the difference.</p>',
      },
    ],
  },
  {
    id: 'process',
    title: 'Payments, process & support',
    items: [
      {
        q: 'How does payment work?',
        a: '<p>You see a free design of your homepage within 48 hours, before paying anything. On <strong>Starter</strong> there is no advance at all: you pay once the finished website is ready and you like it. On <strong>Plus, Pro and Max</strong> you pay 40% to start and the rest when you’re happy; if you don’t like the first draft, your 40% comes back (see our terms).</p><p>Pay by UPI or bank transfer, with an invoice. No GST is added.</p>',
      },
      {
        q: 'How long does it take?',
        a: '<p>From the day you send photos and details: about <strong>2–3 days for Starter</strong>, <strong>3–5 for Plus</strong>, <strong>7 for Pro</strong> and <strong>15–30 for Max</strong>. Apps take about 5 working days for App Starter, 7 for App Plus, 15 for App Pro and 30–60 for App Max, plus store review.</p><p>We write the text, so you only send photos, services and contact details.</p>',
      },
      {
        q: 'How do I get started?',
        a: '<p>Message us on WhatsApp or call <strong>+91 63960 80612</strong> with your business type and city. We send a quote and websites we built for similar businesses, then a free homepage design within 48 hours. If we are not the right fit, we will tell you.</p>',
      },
      {
        q: 'Where is Pixel Pine based?',
        a: '<p>In Noida, Uttar Pradesh. We work with businesses across India and abroad over WhatsApp, phone and video calls.</p><p>Pixel Pine was founded by Nomesh Singh, who leads every project, with developers and a sales lead working alongside him.</p>',
      },
      {
        q: 'Which is the best website company near Noida?',
        a: '<p>We’ll let the work speak: Pixel Pine, based in Noida, Uttar Pradesh, builds websites with a free domain for 1 year and SEO, AEO and GEO built in. We have built <strong>19 live websites</strong> for law firms, CA firms, schools, a 1957-founded Kolkata travel agency and others — and one client, Cybernex Legal Advisory, shows first on Google for its name, with Google’s AI Overview naming the firm.</p><p>Starter needs no advance, so you can see the finished site before paying.</p>',
      },
      {
        q: 'How does face-scan and location attendance work in the Max plan?',
        a: '<p>Each staff member registers their face once. When they log in or mark attendance, the phone or laptop camera checks it is really them, and the browser shares their location. Attendance is accepted only within the distance you set around your office. You see daily and monthly attendance in your admin panel.</p><p>No machine to buy: it works on the phones and laptops your team already has. Face and location data are stored in your own account, not ours.</p>',
      },
    ],
  },
  {
    id: 'apps-ai',
    title: 'Apps, AI & digital marketing',
    items: [
      {
        q: 'What AI agents do you build?',
        a: '<p>Four kinds, each built to order. <strong>AI Chatbots</strong> handle customer support and answer from your documents, on your website and WhatsApp. <strong>AI Agents</strong> finish a task, such as analysing financial data into charts or answering incoming calls. <strong>AI Automation</strong> runs workflows in n8n or custom code: calls, SMS, emails, meetings and follow-ups. <strong>Custom AI</strong> covers fraud detection, face detection, synthetic data and AI inside your own software.</p><p>AI, WhatsApp and call charges from the providers are quoted before we start.</p>',
      },
      {
        q: 'What is the difference between an AI chatbot and an AI agent?',
        a: '<p>A chatbot answers questions. An agent also takes action: it can look up your data, book a slot or make a chart. If you only need answers, a chatbot costs less.</p>',
      },
      {
        q: 'Will the chatbot make up answers?',
        a: '<p>We limit it to the information you give it and tell it to say when it does not know. AI can still make mistakes, so we test it with your real questions before launch and hand sensitive questions to a person. One chatbot can work on both your website and WhatsApp, using the same information.</p>',
      },
      {
        q: 'How much does an app cost?',
        a: '<p>It depends on the screens and features. Every app is built in <strong>Flutter</strong>, so one codebase runs on Android and iPhone. App Max includes the iPhone app; on the other plans it is an add-on. Send us your idea and we reply with a quote in writing.</p>',
      },
      {
        q: 'Who publishes my app, and do I need developer accounts?',
        a: '<p><strong>Android:</strong> free on our Google Play developer account, or we publish on yours if you prefer (Google charges a small one-time fee). Banking, finance, health, VPN and government apps must use your own organisation account; we help set it up.</p><p><strong>iPhone:</strong> always your own Apple Developer account. Apple charges a yearly fee paid directly to Apple, not part of our quote. You add us as Admin; we handle the build, listing, submission and review. Logins, databases and admin panels run on your own Firebase or Supabase account at actual cost.</p>',
      },
      {
        q: 'Do you offer monthly digital marketing, like SEO and social media?',
        a: '<p>Yes. <strong>SEO Starter</strong> covers Instagram and Facebook, 13 posts a month, Google Business Profile, local SEO, 2 blog articles and a monthly report. <strong>SEO Plus</strong> adds LinkedIn and AEO, <strong>SEO Pro</strong> adds YouTube, backlinks and GEO, and <strong>SEO Max</strong> adds X, 8 blog articles and weekly reports.</p><p>Take it on its own or add it to any website or app. You approve every post; ad spend is not included, and we never promise a #1 rank.</p>',
      },
      {
        q: 'Do you work with businesses outside India?',
        a: '<p>Yes. We work online with businesses anywhere, over WhatsApp, phone and video calls. You talk directly to the engineer who builds it.</p>',
      },
    ],
  },
];

const toneCycle = ['graphite', 'light', 'obsidian', 'ink'];

export const PRICING_TABS = [
  {
    id: 'websites',
    label: 'Websites',
    intro: 'One project. One fixed quote, in writing before we start.',
    plans: [
      {
        id: 'starter',
        name: 'Starter',
        hook: 'Get found.',
        badge: '',
        desc: 'Someone nearby searches for what you sell. Your business shows up, looks trustworthy, and they tap WhatsApp.',
        stat: '1–5',
        statNote: 'pages, written for you',
        lead: 'The essentials',
        features: ['Google SEO', 'WhatsApp button', 'Enquiry form', 'No advance to pay'],
        timeline: 'Live in about 2–3 days',
        quoteNote: 'No advance · Fixed quote',
        tone: 'graphite',
      },
      {
        id: 'plus',
        name: 'Plus',
        hook: 'Run it yourself.',
        badge: 'Most popular',
        desc: 'Change a price, add a photo, post an offer, write a blog. Log in and do it in a minute, from your phone.',
        stat: 'Up to 10',
        statNote: 'pages you can edit',
        lead: 'Everything in Starter, and:',
        features: ['Admin panel', 'Blog', 'Google Business Profile', 'Google answer boxes'],
        timeline: 'Live in about 3–5 days',
        quoteNote: '40% to start · Refundable',
        tone: 'light',
      },
      {
        id: 'pro',
        name: 'Pro',
        hook: 'See everything.',
        badge: '',
        desc: 'Enquiries, payments, customers and growth, in charts you understand at a glance. No more notebooks and Excel sheets.',
        stat: 'Up to 15',
        statNote: 'pages, one per service',
        lead: 'Everything in Plus, and:',
        features: ['Business dashboard', 'Payments and customers', 'ChatGPT and Gemini search', 'Google Analytics'],
        timeline: 'Live in about 7 days',
        quoteNote: '40% to start · Refundable',
        tone: 'obsidian',
      },
      {
        id: 'max',
        name: 'Max',
        hook: 'Run your office.',
        badge: 'Mini office',
        desc: 'Staff log in with their face, mark attendance only from the office, and talk in your own custom chat room, with groups for every team. Your website becomes your office.',
        stat: '15+',
        statNote: 'pages, as many as you need',
        lead: 'Everything in Pro, and:',
        features: ['Face-scan attendance', 'Marked only from your office', 'Custom chat room', 'Groups, photos and files', 'Staff logins', 'SEO for every area'],
        timeline: 'Live in 15–30 days',
        quoteNote: '40% to start · Refundable',
        tone: 'ink',
      },
    ],
    note: 'Every quote is fixed in writing before we start. Admin panels, dashboards and staff logins use a small database on your own account at actual cost, quoted upfront. No monthly platform fee.',
    footNote: 'Free homepage design + a free domain for 1 year on every plan.',
  },
  {
    id: 'apps',
    label: 'Apps',
    intro: 'Built in Flutter, so one codebase runs on Android and iPhone.',
    plans: [
      {
        id: 'app-starter',
        name: 'App Starter',
        hook: 'Go mobile.',
        badge: '',
        desc: 'For Android, published to Google Play. One codebase in Flutter, built around your brand.',
        stat: '1–5',
        statNote: 'screens on Android',
        lead: 'The essentials',
        features: ['Your own brand', 'Call and WhatsApp', 'Enquiry form', 'Google Play launch'],
        timeline: 'About 5 working days',
        quoteNote: 'Fixed quote · Google Play launch',
        tone: 'graphite',
      },
      {
        id: 'app-plus',
        name: 'App Plus',
        hook: 'Stay in touch.',
        badge: 'Most popular',
        desc: 'Push notifications, a product gallery and maps keep customers coming back.',
        stat: 'Up to 10',
        statNote: 'screens on Android',
        lead: 'Everything in App Starter, and:',
        features: ['Up to 10 screens on Android', 'Push notifications', 'Product gallery', 'Google Maps'],
        timeline: 'About 7 working days',
        quoteNote: 'Fixed quote · Google Play launch',
        tone: 'light',
      },
      {
        id: 'app-pro',
        name: 'App Pro',
        hook: 'Take bookings.',
        badge: '',
        desc: 'Customer login, bookings, an admin panel and app analytics, built in.',
        stat: 'Up to 15',
        statNote: 'screens on Android',
        lead: 'Everything in App Plus, and:',
        features: ['Up to 15 screens on Android', 'Customer login', 'Bookings', 'Admin panel', 'App analytics'],
        timeline: 'About 15 working days',
        quoteNote: 'Fixed quote · Google Play launch',
        tone: 'obsidian',
      },
      {
        id: 'app-max',
        name: 'App Max',
        hook: 'Sell anywhere.',
        badge: 'Android + iPhone',
        desc: 'A full shopping app on Android and iPhone, with cart, payments, an orders dashboard and in-app inbox.',
        stat: '15+',
        statNote: 'screens on Android and iPhone',
        lead: 'Everything in App Pro, and:',
        features: ['15+ screens on Android and iPhone', 'Cart and payments', 'Orders dashboard', 'In-app inbox', 'App Store launch'],
        timeline: '30–60 working days',
        quoteNote: 'iPhone app included',
        tone: 'ink',
      },
    ],
    note: 'Store review time is extra. An iPhone app is an add-on on App Starter, App Plus and App Pro — included in App Max. Logins, databases and admin panels run on your own Firebase or Supabase account at actual cost.',
    footNote: 'Android published free on our Google Play account. iPhone published from your own Apple Developer account.',
  },
  {
    id: 'ai',
    label: 'AI Agents',
    intro: 'Built to order for one clear job. Timeline fixed in your quote.',
    plans: [
      {
        id: 'chatbots',
        name: 'AI Chatbots',
        hook: 'It answers.',
        badge: 'Start here',
        desc: 'Reads a customer’s question in plain language and answers from your services, policies, timings and FAQs. It captures the lead and hands the chat to a person when needed.',
        stat: '24/7',
        statNote: 'on your website and WhatsApp',
        lead: 'What it does',
        features: ['Customer support', 'Document intelligence', 'Lead capture', 'Human handover'],
        timeline: 'Built to order',
        quoteNote: 'Timeline fixed in your quote',
        tone: 'graphite',
      },
      {
        id: 'agents',
        name: 'AI Agents',
        hook: 'It thinks.',
        badge: '',
        desc: 'An agent does more than reply. It understands a request, uses your tools — a database, calendar or inbox — and finishes the task, with a person to pass hard cases to.',
        stat: 'Ask once',
        statNote: 'and it finishes the task',
        lead: 'What it does',
        features: ['Financial data analyst', 'Live charts and dashboards', 'AI receptionist', 'Appointment booking'],
        timeline: 'Built to order',
        quoteNote: 'Timeline fixed in your quote',
        tone: 'light',
      },
      {
        id: 'automation',
        name: 'AI Automation',
        hook: 'It works.',
        badge: '',
        desc: 'Connects your tools so routine work happens without someone typing it in. Built in n8n or custom code, with approval before anything important goes out.',
        stat: 'Hands-free',
        statNote: 'office and sales work',
        lead: 'What it does',
        features: ['n8n workflows', 'Calls, SMS and email', 'Missed-call follow-up', 'Meetings and tasks'],
        timeline: 'Built to order',
        quoteNote: 'Timeline fixed in your quote',
        tone: 'obsidian',
      },
      {
        id: 'custom-ai',
        name: 'Custom AI',
        hook: 'It’s yours.',
        badge: '',
        desc: 'A model or feature made for your problem and your data, then added to your website, app or software. Scope and test cases agreed in writing first.',
        stat: 'Your data',
        statNote: 'your own AI model',
        lead: 'What it does',
        features: ['Fraud detection', 'Face detection', 'Synthetic data', 'Medical AI data'],
        timeline: 'Built to order',
        quoteNote: 'Timeline fixed in your quote',
        tone: 'ink',
      },
    ],
    note: 'Charges from AI, WhatsApp and call providers are quoted before we start. We test every chatbot and agent with your real questions and calls before it goes live — and tell you honestly if AI is not the right tool.',
    footNote: 'You talk directly to the engineer who builds it.',
  },
  {
    id: 'marketing',
    label: 'Digital Marketing',
    intro: 'Google, social media and AI search — run for you every month.',
    plans: [
      {
        id: 'seo-starter',
        name: 'SEO Starter',
        hook: 'Show up.',
        badge: 'Most popular',
        desc: 'Local SEO and consistent social posts that help nearby customers find and trust you.',
        stat: '13 posts',
        statNote: 'a month on 2 platforms',
        lead: 'What you get',
        features: ['Instagram and Facebook', 'Google Business Profile', 'Local SEO', '2 blog articles', 'Monthly report'],
        timeline: 'Billed monthly',
        quoteNote: 'You approve every post',
        tone: 'graphite',
      },
      {
        id: 'seo-plus',
        name: 'SEO Plus',
        hook: 'Stand out.',
        badge: '',
        desc: 'More platforms, answer-engine optimisation and blogs that bring Google visitors.',
        stat: '18 posts',
        statNote: 'a month on 3 platforms',
        lead: 'Everything in SEO Starter, and:',
        features: ['LinkedIn', 'AI answers (AEO)', '4 blog articles', 'Review call', 'Monthly report'],
        timeline: 'Billed monthly',
        quoteNote: 'You approve every post',
        tone: 'light',
      },
      {
        id: 'seo-pro',
        name: 'SEO Pro',
        hook: 'Lead your area.',
        badge: '',
        desc: 'Video, backlinks and GEO so ChatGPT, Gemini and Perplexity can find and recommend you.',
        stat: '24 posts',
        statNote: 'a month on 4 platforms',
        lead: 'Everything in SEO Plus, and:',
        features: ['YouTube', 'ChatGPT search (GEO)', 'Backlinks', '6 blog articles', 'Fortnightly report'],
        timeline: 'Billed monthly',
        quoteNote: 'You approve every post',
        tone: 'obsidian',
      },
      {
        id: 'seo-max',
        name: 'SEO Max',
        hook: 'Be everywhere.',
        badge: '',
        desc: 'Five platforms, competitor tracking and a weekly report — a full marketing team on WhatsApp.',
        stat: '36 posts',
        statNote: 'a month on 5 platforms',
        lead: 'Everything in SEO Pro, and:',
        features: ['X (Twitter)', 'Competitor tracking', '8 blog articles', 'Priority WhatsApp', 'Weekly report'],
        timeline: 'Billed monthly',
        quoteNote: 'You approve every post',
        tone: 'ink',
      },
    ],
    note: 'Billed monthly. You approve every post. Ad spend is not included, and we never promise a #1 rank. Take it on its own or add it to any website or app.',
    footNote: 'Every post is written for your business and approved by you before it goes out.',
  },
];

// Keep tone cycles explicit even if plans are reordered later.
PRICING_TABS.forEach((tab) => {
  tab.plans.forEach((p, i) => {
    if (!p.tone) p.tone = toneCycle[i % toneCycle.length];
  });
});

export const PRICING_PROMISES = [
  { value: '19', label: 'businesses live on our websites' },
  { value: '48 hrs', label: 'to your free homepage design' },
  { value: 'Zero', label: 'advance on Starter' },
  { value: '1 yr', label: 'free domain on every website' },
];

export const PRICING_EXTRAS = [
  'Extra pages beyond your plan’s limit',
  'Google Business Profile setup on Starter',
  'Care plan after support ends: up to 5 small changes a month',
  'Upgrade to the next plan within 6 months and pay only the difference',
  'Monthly digital marketing, on any plan',
];

export const STORE_NOTES = [
  {
    title: 'Android · Google Play',
    tag: 'Free on our developer account',
    points: [
      'No Play Console fee for you.',
      'Prefer your own account? We publish there; Google charges a small one-time fee.',
      'We move the app to your own account later, free, whenever you want.',
      'Banking, finance, health, VPN and government apps must use your own organisation account. We help set it up.',
    ],
  },
  {
    title: 'iPhone · App Store',
    tag: 'Always your own Apple Developer account',
    points: [
      'Apple requires the seller to be the business behind the app.',
      'Apple charges a yearly fee, paid to Apple directly, not part of our quote.',
      'You add us as Admin; we handle the build, listing, submission and review.',
      'Registered business? Enrol as an Organisation. Apple’s free D‑U‑N‑S number can take two weeks, so start early.',
    ],
  },
];

export const DISCLAIMER =
  'Every project is quoted individually and fixed in writing before work begins. No GST is added. Every website plan includes a free domain for 1 year; servers and databases for apps and admin panels run on your own account at actual cost. Rankings depend on competition and time, and AI assistants choose their own answers; we tell you honestly what to expect.';

/** Next date = today + 2 calendar days, formatted like "Thursday, January 2, 2027". */
export function readyDate(from = new Date()) {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  d.setDate(d.getDate() + 2);
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
