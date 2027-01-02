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
  'Hello Pixel Pine, I would like to request a quote and view relevant website samples for my business.'
);

export const NAV = [
  { n: '01', label: 'What we do', href: '#approach' },
  { n: '02', label: 'How we work', href: '#process' },
  { n: '03', label: 'Client work', href: '#work' },
  { n: '04', label: 'Our team', href: '#team' },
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
    bio: 'Leads Pixel Pine and architects the code behind its websites, mobile apps, and AI agents. He translates visual design into fast, accessible, search-optimized interfaces—ensuring every interaction serves a clear purpose.',
  },
  {
    id: 'avra',
    name: 'Avra Paul',
    role: 'Developer',
    short: 'Developer',
    initials: 'AP',
    place: 'India',
    bio: 'Transforms project plans into production websites, mobile apps, and AI workflows—engineering everything from custom admin panels and dashboards to automated systems that eliminate manual data entry.',
  },
  {
    id: 'prince',
    name: 'Prince Raghuvanshi',
    role: 'Finance Manager',
    short: 'Finance Manager',
    initials: 'PR',
    place: 'India',
    bio: 'Your primary point of contact. He takes the time to understand how your business operates, recommends the most cost-effective plan for your goals, and ensures every quote remains transparent.',
  },
];

export const FEATURES = [
  {
    idx: '01',
    title: 'Websites',
    desc: 'Custom-coded for your brand, with original copy and technical SEO.',
    tags: ['Business website', 'Online store', 'Redesign', 'Booking website', 'Portfolio'],
    pattern: 'bars',
  },
  {
    idx: '02',
    title: 'AI Agents',
    desc: 'Automate customer support, data analysis, and daily workflows.',
    tags: ['AI chatbots', 'AI agents', 'AI automation', 'Custom AI'],
    pattern: 'signal',
  },
  {
    idx: '03',
    title: 'Apps',
    desc: 'Cross-platform Android and iOS apps, published to both stores.',
    tags: ['Android & iPhone app', 'Android app', 'Booking app', 'Shopping app'],
    pattern: 'steps',
  },
  {
    idx: '04',
    title: 'Business Systems',
    desc: 'Unified software for leads, billing, and team operations.',
    tags: ['CRM & leads', 'Billing & stock', 'Staff attendance', 'School', 'Clinic', 'Hotel', 'Travel agency'],
    pattern: 'blocks',
  },
  {
    idx: '05',
    title: 'Digital Marketing',
    desc: 'Managed Google visibility and social channels every month.',
    tags: ['SEO & AI search', 'Google Business Profile', 'Social media', 'Blog articles'],
    pattern: 'globe',
  },
];

export const PROJECTS = [
  {
    id: 'bharat',
    brand: 'Bharat Tirtha Darshan',
    title: 'Tours, schedules, and enquiries unified in one platform',
    tag: 'Travel & tour operator · Kolkata · Est. 1957',
    img: '/media/work-pipou.jpg',
    variant: 'pipou',
    idx: '01',
  },
  {
    id: 'atc',
    brand: 'Adibasi Tarzan Club',
    title: 'Preserving football and community heritage since 1981',
    tag: 'Heritage & football club · Kaliyaganj',
    img: '/media/work-alma.jpg',
    variant: 'alma',
    idx: '02',
  },
  {
    id: 'anx',
    brand: 'Ayush Nayak (ANX)',
    title: 'A cinematic portfolio paced like a feature film',
    tag: 'Video editor portfolio · Brand films, reels & long-form',
    img: '/media/work-cinema.jpg',
    variant: 'cinema',
    idx: '03',
  },
  {
    id: 'cybernex',
    brand: 'Cybernex Legal Advisory',
    title: 'Ranked #1 on Google for its brand — cited in AI Overview',
    tag: 'Cyber crime law practice · Lalbazar, Kolkata',
    img: '/media/work-euphorie.jpg',
    variant: 'euphorie',
    idx: '04',
  },
  {
    id: 'mishra',
    brand: 'Mishra and Associates',
    title: 'Dedicated service pages across India and six countries',
    tag: 'Taxation & corporate incorporation · Delhi',
    img: '/media/work-events.jpg',
    variant: 'evasions',
    idx: '05',
  },
  {
    id: 'swagat',
    brand: 'Swagat Group of Institutions',
    title: 'Admissions, results, and notices centralized in one portal',
    tag: 'Schools & educational group · Odisha',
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
    title: 'Websites, plans, and domains',
    items: [
      {
        q: 'How much does a website from Pixel Pine cost?',
        a: '<p>Pricing depends on the number of pages and specific features your business requires. Share a brief overview of your business on WhatsApp and we will prepare a tailored written quote, finalized before any work begins. Every website includes a <strong>free domain for 1 year</strong>, zero GST, and no hidden charges.</p>',
      },
      {
        q: 'What is the difference between Starter, Plus, Pro, and Max?',
        a: '<p><strong>Starter</strong> is designed to establish your visibility on Google and requires no advance payment. <strong>Plus</strong> adds a dedicated admin panel so you can update content yourself, along with a blog. <strong>Pro</strong> introduces a business dashboard for financial figures, charts, payments, and customer records, plus Generative Engine Optimization (GEO) to help AI assistants recommend your business.</p><p><strong>Max</strong> transforms your website into a complete digital office: facial-verification and location-checked staff attendance, an internal team chat room with department channels, and role-based logins for administrators, staff, and agents.</p>',
      },
      {
        q: 'Which website plan is right for my business?',
        a: '<p>Choose <strong>Starter</strong> if your primary goal is to rank on Google with zero upfront payment. Select <strong>Plus</strong> if you want the flexibility to edit pages and publish blog posts independently. Opt for <strong>Pro</strong> when you want to manage enquiries, payments, and client records from a single dashboard.</p><p>For growing teams, <strong>Max</strong> adds facial-scan attendance, location-verified check-ins, and a private group chat system. Still deciding? Message us on WhatsApp and we will recommend the most cost-effective plan for your needs.</p>',
      },
      {
        q: 'Will my website appear in Google search results?',
        a: '<p>Every website we build launches with technical SEO properly configured and is submitted directly to Google Search Console and Bing Webmaster Tools. For example, searching for Cybernex Legal Advisory places their website first on Google, with the firm cited directly in Google’s AI Overview.</p><p>Search rankings naturally depend on market competition and time. No reputable agency can promise the #1 spot, and we will always provide a realistic assessment of your market before you commit.</p>',
      },
      {
        q: 'What do SEO, AEO, and GEO mean, and which plans include them?',
        a: '<p>SEO (Search Engine Optimization) improves your visibility on Google and is included in every plan. AEO (Answer Engine Optimization) begins with Plus: we implement structured data and FAQs so your business can appear in featured answer boxes and voice search results. GEO (Generative Engine Optimization) starts at Pro, helping ChatGPT, Gemini, and Perplexity understand and recommend your services accurately. Max extends this further with local SEO, creating dedicated pages for every service area you cover.</p>',
      },
      {
        q: 'Is the domain genuinely free for the first year?',
        a: '<p>Yes. Every website plan includes a <strong>free domain for 1 year</strong> registered in your name: .in with Starter and Plus, .com with Pro, and both extensions with Max. From the second year onward, you renew directly at the registrar’s standard rate with zero markup from us. Hosting runs on Cloudflare’s global network with SSL included and no monthly platform fee.</p><p>Admin panels, dashboards, and staff logins require a lightweight database hosted in your own provider account at actual provider cost. We confirm any such cost upfront before starting, and many businesses remain comfortably within free usage tiers.</p>',
      },
      {
        q: 'Do you use website builders or pre-made templates?',
        a: '<p>Neither. Every website is custom-coded from scratch, meaning you never pay for website-builder subscriptions or recurring platform fees. Your domain is also included free for the first year.</p><p>If your project requires a database or online payment gateway, those third-party providers bill at actual cost, which we outline clearly in your quote prior to kickoff.</p>',
      },
      {
        q: 'How are domain renewals and post-launch updates handled?',
        a: '<p>Every website plan includes a first-year domain in your name (.in for Starter and Plus, .com for Pro, and both for Max). Thereafter, renewals are billed at the registrar’s standard rate without any markup. Updates are complimentary throughout your support window—15 days on Starter and up to 90 days on Max—and from Plus onward, you can edit text, images, and services anytime via your admin panel. Once the support window concludes, our optional care plan covers up to five minor updates per month.</p>',
      },
      {
        q: 'Can I start with the Starter plan and upgrade later?',
        a: '<p>Yes. If you upgrade to a higher tier within 6 months, you simply pay the difference between the two plans.</p>',
      },
    ],
  },
  {
    id: 'process',
    title: 'Payments, workflow, and support',
    items: [
      {
        q: 'What is your payment schedule?',
        a: '<p>Before any payment is requested, you will receive a complimentary homepage design within 48 hours. <strong>Starter</strong> requires zero advance—you pay only once the completed website is ready and approved. For <strong>Plus, Pro, and Max</strong>, a 40% deposit initiates the build, with the remaining 60% due upon final approval. If the initial design direction does not meet your expectations, that 40% deposit is fully refunded in accordance with our terms.</p><p>Payments are accepted via UPI or bank transfer with a formal invoice, and no GST is charged.</p>',
      },
      {
        q: 'How long does it take to complete my project?',
        a: '<p>Timelines begin once we receive your business details and photos. Websites typically launch within <strong>2–3 days for Starter</strong>, <strong>3–5 days for Plus</strong>, <strong>7 days for Pro</strong>, and <strong>15–30 days for Max</strong>. Mobile apps take approximately 5 working days for App Starter, 7 for App Plus, 15 for App Pro, and 30–60 for App Max, excluding app store review times.</p><p>We handle all copywriting—you only need to provide your photos, service list, and contact information.</p>',
      },
      {
        q: 'How do I get started with Pixel Pine?',
        a: '<p>Message us on WhatsApp or call <strong>+91 63960 80612</strong> with an overview of your business and location. We will reply with a written quote, relevant examples from our portfolio, and a complimentary homepage design within 48 hours. If we are not the right fit for your scope, we will let you know candidly.</p>',
      },
      {
        q: 'Where is Pixel Pine based?',
        a: '<p>We are headquartered in Noida, Uttar Pradesh, and serve clients across India and worldwide via WhatsApp, phone, and video calls.</p><p>Nomesh Singh founded Pixel Pine and oversees every build personally alongside our engineering and sales team.</p>',
      },
      {
        q: 'Why choose Pixel Pine as your web development partner in Noida?',
        a: '<p>We let verified outcomes speak for our work. Based in Noida, Uttar Pradesh, Pixel Pine engineers custom websites with integrated SEO, AEO, and GEO, complete with a first-year domain. We have launched <strong>19 live websites</strong> for law firms, chartered accountancy practices, educational institutions, and a Kolkata travel agency operating since 1957—including Cybernex Legal Advisory, which ranks #1 on Google for its brand and is cited in Google’s AI Overview.</p><p>With zero advance required on Starter, you can inspect the finished website before making any payment.</p>',
      },
      {
        q: 'How does the facial-verification and location attendance system in Max work?',
        a: '<p>Each team member completes a one-time facial registration. When signing in or marking attendance, their smartphone or laptop camera verifies their identity while the browser confirms their GPS coordinates. Attendance is recorded only within the geographic radius you configure around your office, with daily and monthly logs accessible in your admin panel.</p><p>No specialized hardware is required—it runs directly on your team’s existing phones and laptops, and all facial and location data resides in your own account rather than ours.</p>',
      },
    ],
  },
  {
    id: 'apps-ai',
    title: 'Mobile apps, AI, and digital marketing',
    items: [
      {
        q: 'What types of AI solutions can you build?',
        a: '<p>We build four custom AI categories, each tailored to your operations. <strong>AI Chatbots</strong> provide 24/7 customer support trained on your business documents across your website and WhatsApp. <strong>AI Agents</strong> execute end-to-end tasks such as analyzing financial data into visual charts or handling incoming calls. <strong>AI Automation</strong> connects your tools via n8n or bespoke code to automate calls, SMS, emails, scheduling, and follow-ups. <strong>Custom AI</strong> delivers specialized models for fraud detection, facial recognition, synthetic datasets, and embedded intelligence.</p><p>Any third-party API, WhatsApp, or telephony usage charges are disclosed in your quote upfront.</p>',
      },
      {
        q: 'What is the difference between an AI chatbot and an AI agent?',
        a: '<p>An AI chatbot answers customer questions accurately based on your knowledge base. An AI agent goes further by taking action—querying your databases, scheduling appointments, or generating live reports and charts. If you only need responsive Q&amp;A, a chatbot is the more economical choice.</p>',
      },
      {
        q: 'How do you prevent my AI chatbot from giving inaccurate answers?',
        a: '<p>We strictly ground the chatbot in your approved business documentation and instruct it to acknowledge when information is unavailable rather than guessing. Because no AI system is infallible, we test every deployment against real customer queries prior to launch and configure seamless handovers to your team for sensitive requests. A single knowledge base can power both your website and WhatsApp simultaneously.</p>',
      },
      {
        q: 'How is mobile app development priced?',
        a: '<p>App pricing is determined by screen count and functional complexity. Every app is built with <strong>Flutter</strong>, allowing a single codebase to power both Android and iOS. The iOS release is included in App Max and available as an optional add-on across all other tiers. Share your requirements with us for a detailed written quote.</p>',
      },
      {
        q: 'Who manages app store publishing, and do I need developer accounts?',
        a: '<p><strong>Android:</strong> We can publish free of charge under our Google Play developer account, or via your own account if preferred (Google charges a modest one-time registration fee). Apps in banking, finance, healthcare, VPN, or government categories must use your own organization account, which we will help you set up.</p><p><strong>iOS (iPhone):</strong> Apple requires every app to be published under the business’s own Apple Developer account. Apple’s annual membership fee is paid directly to Apple and is separate from our quote. Simply grant us Admin access and we will manage the build, store listing, submission, and review process. User logins, databases, and admin panels run on your own Firebase or Supabase account at actual provider cost.</p>',
      },
      {
        q: 'Can you manage my SEO and social media on a monthly basis?',
        a: '<p>Yes. <strong>SEO Starter</strong> covers Instagram and Facebook management, 13 monthly posts, Google Business Profile optimization, local SEO, 2 blog articles, and a monthly performance report. <strong>SEO Plus</strong> adds LinkedIn and AEO; <strong>SEO Pro</strong> incorporates YouTube, backlink building, and GEO; and <strong>SEO Max</strong> expands to X (Twitter), 8 blog articles, and weekly reporting.</p><p>Digital marketing can be engaged independently or paired with any website or app plan. Every post requires your prior approval, ad budgets remain separate, and specific #1 rankings are never guaranteed.</p>',
      },
      {
        q: 'Do you work with clients outside India?',
        a: '<p>Yes. We collaborate remotely with businesses around the world via WhatsApp, phone, and video calls, giving you direct access to the engineers building your product.</p>',
      },
    ],
  },
];

const toneCycle = ['graphite', 'light', 'obsidian', 'ink'];

export const PRICING_TABS = [
  {
    id: 'websites',
    label: 'Websites',
    intro: 'One project, one fixed price—confirmed in writing before any work begins.',
    plans: [
      {
        id: 'starter',
        name: 'Starter',
        hook: 'Establish your presence.',
        badge: '',
        desc: 'When prospective clients nearby search for your services, your business appears with credibility and makes it effortless to initiate a WhatsApp conversation.',
        stat: '1–5',
        statNote: 'pages, copy included',
        lead: 'Core essentials',
        features: ['Google SEO', 'WhatsApp integration', 'Enquiry form', 'Zero advance required'],
        timeline: 'Typically live in 2–3 days',
        quoteNote: 'Zero advance · Fixed quote',
        tone: 'graphite',
      },
      {
        id: 'plus',
        name: 'Plus',
        hook: 'Manage content effortlessly.',
        badge: 'Most popular',
        desc: 'Update pricing, upload new imagery, announce promotions, or publish blog articles—sign in and manage your site in minutes from any device.',
        stat: 'Up to 10',
        statNote: 'pages you control',
        lead: 'All of Starter, plus:',
        features: ['Dedicated admin panel', 'Blog publishing', 'Google Business Profile', 'Answer-engine SEO (AEO)'],
        timeline: 'Typically live in 3–5 days',
        quoteNote: '40% deposit · Refundable',
        tone: 'light',
      },
      {
        id: 'pro',
        name: 'Pro',
        hook: 'Track every metric.',
        badge: '',
        desc: 'Enquiries, payments, client records, and growth trends consolidated into clear dashboards—replacing paper registers and scattered spreadsheets.',
        stat: 'Up to 15',
        statNote: 'dedicated service pages',
        lead: 'All of Plus, plus:',
        features: ['Business dashboard', 'Payments & client records', 'ChatGPT & Gemini visibility', 'Google Analytics'],
        timeline: 'Typically live in 7 days',
        quoteNote: '40% deposit · Refundable',
        tone: 'obsidian',
      },
      {
        id: 'max',
        name: 'Max',
        hook: 'Run your digital office.',
        badge: 'Digital office',
        desc: 'Your team signs in with facial verification, marks attendance only within office bounds, and collaborates in a private company chat room organized by department.',
        stat: '15+',
        statNote: 'pages, scaled to scope',
        lead: 'All of Pro, plus:',
        features: ['Facial-scan attendance', 'Geo-fenced check-ins', 'Private team chat room', 'Channels, media & files', 'Role-based staff logins', 'Location-specific SEO'],
        timeline: 'Typically live in 15–30 days',
        quoteNote: '40% deposit · Refundable',
        tone: 'ink',
      },
    ],
    note: 'Your investment is agreed upon and documented in writing prior to kickoff. Admin panels, dashboards, and staff logins utilize a lightweight database in your own account billed at actual provider cost, confirmed upfront. There is no monthly platform fee.',
    footNote: 'Every website plan includes a complimentary homepage design and a free first-year domain.',
  },
  {
    id: 'apps',
    label: 'Apps',
    intro: 'Every mobile application is engineered in Flutter, enabling a single codebase to power both Android and iOS.',
    plans: [
      {
        id: 'app-starter',
        name: 'App Starter',
        hook: 'Launch on mobile.',
        badge: '',
        desc: 'A custom-branded Android application built in Flutter and published to Google Play.',
        stat: '1–5',
        statNote: 'Android app screens',
        lead: 'Core essentials',
        features: ['Custom brand identity', 'Tap-to-call & WhatsApp', 'Enquiry form', 'Google Play publishing'],
        timeline: 'Approx. 5 working days',
        quoteNote: 'Fixed quote · Google Play launch',
        tone: 'graphite',
      },
      {
        id: 'app-plus',
        name: 'App Plus',
        hook: 'Keep clients engaged.',
        badge: 'Most popular',
        desc: 'Drive repeat engagement with push notifications, a structured product catalog, and integrated Google Maps.',
        stat: 'Up to 10',
        statNote: 'Android app screens',
        lead: 'All of App Starter, plus:',
        features: ['Up to 10 Android screens', 'Push notifications', 'Product gallery', 'Integrated Google Maps'],
        timeline: 'Approx. 7 working days',
        quoteNote: 'Fixed quote · Google Play launch',
        tone: 'light',
      },
      {
        id: 'app-pro',
        name: 'App Pro',
        hook: 'Accept in-app bookings.',
        badge: '',
        desc: 'Complete booking infrastructure featuring customer accounts, a management admin panel, and built-in app analytics.',
        stat: 'Up to 15',
        statNote: 'Android app screens',
        lead: 'All of App Plus, plus:',
        features: ['Up to 15 Android screens', 'Customer accounts', 'Booking system', 'Admin panel', 'App analytics'],
        timeline: 'Approx. 15 working days',
        quoteNote: 'Fixed quote · Google Play launch',
        tone: 'obsidian',
      },
      {
        id: 'app-max',
        name: 'App Max',
        hook: 'Sell on Android & iOS.',
        badge: 'Android + iOS',
        desc: 'A full-scale commerce application for Android and iPhone with shopping cart, online payments, order management, and an in-app inbox.',
        stat: '15+',
        statNote: 'screens across Android & iOS',
        lead: 'All of App Pro, plus:',
        features: ['15+ cross-platform screens', 'Cart & payment gateway', 'Orders dashboard', 'In-app messaging inbox', 'App Store publishing'],
        timeline: 'Approx. 30–60 working days',
        quoteNote: 'iOS version included',
        tone: 'ink',
      },
    ],
    note: 'App store review periods are excluded from build timelines. The iOS version is included with App Max and available as an optional add-on for Starter, Plus, and Pro. Authentication, databases, and admin panels run on your own Firebase or Supabase account at actual provider cost.',
    footNote: 'Android apps are published free via our Google Play account; iOS apps are released under your Apple Developer account.',
  },
  {
    id: 'ai',
    label: 'AI Agents',
    intro: 'Every AI system is engineered for a defined operational goal, with delivery timelines confirmed in your written quote.',
    plans: [
      {
        id: 'chatbots',
        name: 'AI Chatbots',
        hook: '24/7 client support.',
        badge: 'Start here',
        desc: 'Understands natural-language queries and responds accurately using your services, policies, hours, and FAQs—capturing leads and escalating to your team when needed.',
        stat: '24/7',
        statNote: 'on your website and WhatsApp',
        lead: 'Capabilities',
        features: ['Customer support', 'Document Q&A', 'Lead qualification', 'Live human handover'],
        timeline: 'Custom-built to order',
        quoteNote: 'Timeline confirmed in quote',
        tone: 'graphite',
      },
      {
        id: 'agents',
        name: 'AI Agents',
        hook: 'Reasons, then executes.',
        badge: '',
        desc: 'Beyond scripted replies: interprets requests, interacts with your database, calendar, or inbox, and completes multi-step tasks while escalating edge cases to staff.',
        stat: 'Ask once',
        statNote: 'end-to-end execution',
        lead: 'Capabilities',
        features: ['Financial data analysis', 'Live charts & dashboards', 'Virtual AI receptionist', 'Appointment scheduling'],
        timeline: 'Custom-built to order',
        quoteNote: 'Timeline confirmed in quote',
        tone: 'light',
      },
      {
        id: 'automation',
        name: 'AI Automation',
        hook: 'Operations on autopilot.',
        badge: '',
        desc: 'Connects your existing software stack so routine tasks run without manual data entry. Engineered in n8n or custom code with human approval gates on critical actions.',
        stat: 'Hands-free',
        statNote: 'admin and sales workflows',
        lead: 'Capabilities',
        features: ['n8n workflow architecture', 'Calls, SMS & email', 'Missed-call follow-ups', 'Meeting & task automation'],
        timeline: 'Custom-built to order',
        quoteNote: 'Timeline confirmed in quote',
        tone: 'obsidian',
      },
      {
        id: 'custom-ai',
        name: 'Custom AI',
        hook: 'Engineered for your data.',
        badge: '',
        desc: 'Bespoke models and intelligent capabilities trained around your proprietary data and integrated into your website, app, or software—with scope and benchmarks agreed in writing.',
        stat: 'Your data',
        statNote: 'bespoke AI modeling',
        lead: 'Capabilities',
        features: ['Fraud detection', 'Facial recognition', 'Synthetic datasets', 'Healthcare AI data'],
        timeline: 'Custom-built to order',
        quoteNote: 'Timeline confirmed in quote',
        tone: 'ink',
      },
    ],
    note: 'All third-party API, WhatsApp, and telephony fees are detailed in your written quote before kickoff. Prior to launch, every chatbot and agent is rigorously tested against real customer scenarios—and if AI is not the right fit for your problem, we will advise you honestly.',
    footNote: 'You work directly with the engineer architecting your solution.',
  },
  {
    id: 'marketing',
    label: 'Digital Marketing',
    intro: 'Your search visibility, social presence, and AI discovery managed systematically every month.',
    plans: [
      {
        id: 'seo-starter',
        name: 'SEO Starter',
        hook: 'Build local visibility.',
        badge: 'Most popular',
        desc: 'Local search optimization paired with consistent social publishing so nearby prospects discover and trust your business.',
        stat: '13 posts',
        statNote: 'monthly across 2 platforms',
        lead: 'Included deliverables',
        features: ['Instagram & Facebook', 'Google Business Profile', 'Local SEO', 'Two blog articles', 'Monthly report'],
        timeline: 'Billed monthly',
        quoteNote: 'Approved by you before posting',
        tone: 'graphite',
      },
      {
        id: 'seo-plus',
        name: 'SEO Plus',
        hook: 'Expand your reach.',
        badge: '',
        desc: 'An additional social channel, answer-engine optimization, and long-form articles crafted to attract qualified organic traffic.',
        stat: '18 posts',
        statNote: 'monthly across 3 platforms',
        lead: 'All of SEO Starter, plus:',
        features: ['LinkedIn management', 'Answer-engine SEO (AEO)', 'Four blog articles', 'Monthly strategy call', 'Monthly report'],
        timeline: 'Billed monthly',
        quoteNote: 'Approved by you before posting',
        tone: 'light',
      },
      {
        id: 'seo-pro',
        name: 'SEO Pro',
        hook: 'Lead your market.',
        badge: '',
        desc: 'YouTube content, authoritative backlinks, and GEO so AI platforms such as ChatGPT, Gemini, and Perplexity discover and recommend your brand.',
        stat: '24 posts',
        statNote: 'monthly across 4 platforms',
        lead: 'All of SEO Plus, plus:',
        features: ['YouTube management', 'GEO for AI search', 'Backlink acquisition', 'Six blog articles', 'Bi-weekly report'],
        timeline: 'Billed monthly',
        quoteNote: 'Approved by you before posting',
        tone: 'obsidian',
      },
      {
        id: 'seo-max',
        name: 'SEO Max',
        hook: 'Full-channel growth.',
        badge: '',
        desc: 'Five active social channels, ongoing competitor tracking, and weekly reporting—giving you a dedicated marketing desk reachable directly on WhatsApp.',
        stat: '36 posts',
        statNote: 'monthly across 5 platforms',
        lead: 'All of SEO Pro, plus:',
        features: ['X (Twitter) management', 'Competitor monitoring', 'Eight blog articles', 'Priority WhatsApp line', 'Weekly report'],
        timeline: 'Billed monthly',
        quoteNote: 'Approved by you before posting',
        tone: 'ink',
      },
    ],
    note: 'Marketing retainers are billed monthly, and every post is published only after your sign-off. Paid advertising budgets are separate, and #1 search rankings are never guaranteed. Engage marketing independently or alongside any website or app plan.',
    footNote: 'Every piece of content is tailored to your brand and published strictly upon your approval.',
  },
];

// Keep tone cycles explicit even if plans are reordered later.
PRICING_TABS.forEach((tab) => {
  tab.plans.forEach((p, i) => {
    if (!p.tone) p.tone = toneCycle[i % toneCycle.length];
  });
});

export const PRICING_PROMISES = [
  { value: '19', label: 'live client websites launched' },
  { value: '48 hrs', label: 'to preview your free homepage design' },
  { value: 'Zero', label: 'advance required on Starter' },
  { value: '1 yr', label: 'free domain on every website plan' },
];

export const PRICING_EXTRAS = [
  'Additional pages beyond your selected plan’s allocation',
  'Google Business Profile setup added to the Starter plan',
  'Monthly care plan post-support: up to 5 minor updates per month',
  'Upgrade to a higher plan within 6 months by paying only the difference',
  'Ongoing digital marketing paired with any website or app tier',
];

export const STORE_NOTES = [
  {
    title: 'Android · Google Play',
    tag: 'Published free via our developer account',
    points: [
      'No Play Console registration fee required.',
      'Prefer your own developer account? We can publish there instead (Google charges a modest one-time fee).',
      'Should you wish to transfer ownership later, we migrate the app to your account free of charge.',
      'Applications in banking, finance, healthcare, VPN, or government categories require your own organization account; we assist with setup.',
    ],
  },
  {
    title: 'iOS · App Store',
    tag: 'Published via your own Apple Developer account',
    points: [
      'Apple mandates that apps be published directly by the owning business.',
      'Apple’s annual developer membership fee is paid directly to Apple and is excluded from our quote.',
      'Grant us Admin access and we manage the entire build, store listing, submission, and review.',
      'Registered businesses should enroll as an Organization; Apple’s free D‑U‑N‑S verification can take up to two weeks, so initiating it early is recommended.',
    ],
  },
];

export const DISCLAIMER =
  'Every engagement receives a custom quote, agreed upon in writing prior to kickoff. Zero GST is charged. All website plans include a 1-year free domain; for apps and admin panels, servers and databases reside in your own provider account at actual cost. Search rankings depend on market competition and time, and AI assistants generate responses independently—we always provide transparent, realistic guidance.';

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
