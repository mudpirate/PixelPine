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
  'Hello Pixel Pine, I’d like a quote and a few sample websites for my business.'
);

export const NAV = [
  { n: '01', label: 'What we do', href: '#approach' },
  { n: '02', label: 'How we work', href: '#process' },
  { n: '03', label: 'Client work', href: '#work' },
  { n: '04', label: 'The people', href: '#team' },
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
    bio: 'Runs Pixel Pine and writes the code behind its websites, apps and AI agents. He turns designs into fast, accessible, search-friendly interfaces — and makes sure every animation earns its place.',
  },
  {
    id: 'avra',
    name: 'Avra Paul',
    role: 'Developer',
    short: 'Developer',
    initials: 'AP',
    place: 'India',
    bio: 'Turns plans into working websites, apps and AI workflows — handling everything from admin panels and dashboards to automations that quietly take over the repetitive typing.',
  },
  {
    id: 'prince',
    name: 'Prince Raghuvanshi',
    role: 'Sales Head',
    short: 'Sales Head',
    initials: 'PR',
    place: 'India',
    bio: 'Your first point of contact. He takes time to understand how your business really runs, recommends the smallest plan that fits the job and keeps every quote transparent.',
  },
];

export const FEATURES = [
  {
    idx: '01',
    title: 'Websites',
    desc: 'Tailored to your business, with original copy and SEO in place to rank on Google.',
    tags: ['Business website', 'Online store', 'Redesign', 'Booking website', 'Portfolio'],
    pattern: 'bars',
  },
  {
    idx: '02',
    title: 'AI Agents',
    desc: 'Answers your customers, reads your numbers and takes care of the typing.',
    tags: ['AI chatbots', 'AI agents', 'AI automation', 'Custom AI'],
    pattern: 'signal',
  },
  {
    idx: '03',
    title: 'Apps',
    desc: 'Android and iPhone apps, built by us and published to both stores for you.',
    tags: ['Android & iPhone app', 'Android app', 'Booking app', 'Shopping app'],
    pattern: 'steps',
  },
  {
    idx: '04',
    title: 'Business Systems',
    desc: 'One home for leads, billing and staff — no more paper registers or spreadsheets.',
    tags: ['CRM & leads', 'Billing & stock', 'Staff attendance', 'School', 'Clinic', 'Hotel', 'Travel agency'],
    pattern: 'blocks',
  },
  {
    idx: '05',
    title: 'Digital Marketing',
    desc: 'Your Google presence and social channels, looked after for you every month.',
    tags: ['SEO & AI search', 'Google Business Profile', 'Social media', 'Blog articles'],
    pattern: 'globe',
  },
];

export const PROJECTS = [
  {
    id: 'bharat',
    brand: 'Bharat Tirtha Darshan',
    title: 'Tours, dates and leads, all in one place',
    tag: 'Travel & tour operator · Kolkata · Est. 1957',
    img: '/media/work-pipou.jpg',
    variant: 'pipou',
    idx: '01',
  },
  {
    id: 'atc',
    brand: 'Adibasi Tarzan Club',
    title: 'Since 1981, a home for football and heritage',
    tag: 'Heritage & football club · Kaliyaganj',
    img: '/media/work-alma.jpg',
    variant: 'alma',
    idx: '02',
  },
  {
    id: 'anx',
    brand: 'Ayush Nayak (ANX)',
    title: 'A portfolio that unfolds like a film',
    tag: 'Video editor’s showcase · Brand work, reels & long-form',
    img: '/media/work-cinema.jpg',
    variant: 'cinema',
    idx: '03',
  },
  {
    id: 'cybernex',
    brand: 'Cybernex Legal Advisory',
    title: 'Ranked first on Google for its name — and cited in AI Overview',
    tag: 'Cyber crime law practice · Lalbazar, Kolkata',
    img: '/media/work-euphorie.jpg',
    variant: 'euphorie',
    idx: '04',
  },
  {
    id: 'mishra',
    brand: 'Mishra and Associates',
    title: 'Dedicated pages for every service, across India and abroad',
    tag: 'Taxation & company incorporation · Delhi',
    img: '/media/work-events.jpg',
    variant: 'evasions',
    idx: '05',
  },
  {
    id: 'swagat',
    brand: 'Swagat Group of Institutions',
    title: 'Admissions, results and notices gathered in one place',
    tag: 'Schools & education group · Odisha',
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
    title: 'Websites, plans and your domain',
    items: [
      {
        q: 'What will a website from Pixel Pine cost?',
        a: '<p>The price depends on how many pages you need and which features you want. Share a few details about your business on WhatsApp and we’ll prepare a quote made for you, locked in writing before any work begins. Every website comes with <strong>a free domain for 1 year</strong>, zero GST and no hidden charges.</p>',
      },
      {
        q: 'How do Starter, Plus, Pro and Max differ?',
        a: '<p><strong>Starter</strong> is built to get your business discovered on Google, and it asks for no advance. <strong>Plus</strong> brings an admin panel so you can update the site yourself, along with a blog. <strong>Pro</strong> layers on a business dashboard for figures, charts, payments and customer records, plus GEO to help AI assistants recommend you.</p><p><strong>Max</strong> turns your website into a mini office: staff attendance with face-scan and location checks, a custom chat room with groups, and separate logins for admins, staff and agents.</p>',
      },
      {
        q: 'Not sure which website plan fits?',
        a: '<p>Go with <strong>Starter</strong> if your main goal is to be visible on Google without paying an advance. Pick <strong>Plus</strong> when you want to edit pages and publish blog posts yourself. Choose <strong>Pro</strong> if you’d rather manage enquiries, payments and customers from one dashboard.</p><p>For a team, <strong>Max</strong> adds face-scan attendance, location-verified check-ins and a private chat room with groups. Still unsure? Message us on WhatsApp and we’ll point you to the smallest plan that covers your needs.</p>',
      },
      {
        q: 'Will my website show up on Google?',
        a: '<p>Every site we build launches with technical SEO in place and is submitted to Google Search Console and Bing Webmaster Tools. Look up Cybernex Legal Advisory on Google and their site comes up first, with the firm named in Google’s AI Overview.</p><p>That said, rankings depend on your competition and how much time passes. No honest agency can promise the #1 spot, and we won’t pretend otherwise — we’ll explain what’s realistic for your market before you pay.</p>',
      },
      {
        q: 'What do SEO, AEO and GEO mean, and which plans include them?',
        a: '<p>SEO is about earning rankings on Google and comes with every plan. AEO starts at Plus: we add FAQs and structured data so your business can appear in answer boxes and voice responses. GEO begins at Pro, helping ChatGPT, Gemini and Perplexity understand what you offer and recommend you with confidence. Max goes further with local SEO, including a dedicated page for each area you serve.</p>',
      },
      {
        q: 'Do I actually get a free domain?',
        a: '<p>You do. Every plan comes with a <strong>free domain for 1 year</strong>, registered in your name: .in on Starter and Plus, .com on Pro, and both extensions on Max. From year two, you renew at the registrar’s standard price — we don’t add a markup. Hosting runs on Cloudflare’s global network with SSL included, and there’s no monthly platform fee.</p><p>Admin panels, dashboards and staff logins need a small database, which runs from your own provider account at the provider’s actual cost. We confirm that amount before starting, and plenty of businesses keep it within the free tiers.</p>',
      },
      {
        q: 'Do you build with website builders or pre-made templates?',
        a: '<p>Neither. Your website is written in code, which means no website-builder subscription and no monthly platform fee. The domain is free for the first year.</p><p>If your site needs a database or online payments, those providers bill at actual cost, and we include the amount in your quote before we begin.</p>',
      },
      {
        q: 'What happens with the domain and edits once the site is live?',
        a: '<p>Every website plan includes a free domain for one year in your name: .in for Starter and Plus, .com for Pro, and both for Max. After that, you renew at the registrar’s own rate, with no markup from us. Changes are free throughout your support window — 15 days on Starter, up to 90 days on Max — and from Plus onward you can update text, photos and services yourself in the admin panel. Once support ends, our care plan covers up to 5 small changes a month.</p>',
      },
      {
        q: 'Can I begin on Starter and move up later?',
        a: '<p>Of course. Move up to the next plan within 6 months and the only extra you pay is the difference.</p>',
      },
    ],
  },
  {
    id: 'process',
    title: 'Payments, workflow and support',
    items: [
      {
        q: 'What does the payment schedule look like?',
        a: '<p>Before any payment, you’ll see a free homepage design within 48 hours. <strong>Starter</strong> requires no advance at all — you pay once the finished website is ready and you’re happy with it. On <strong>Plus, Pro and Max</strong>, 40% is due at the start and the rest when you approve the work. If the first draft doesn’t win you over, that 40% is refunded (our terms set out the details).</p><p>Pay by UPI or bank transfer; we’ll send an invoice. No GST is added.</p>',
      },
      {
        q: 'How quickly will my project be ready?',
        a: '<p>The clock starts when we receive your photos and details. Websites usually take about <strong>2–3 days for Starter</strong>, <strong>3–5 days for Plus</strong>, <strong>7 days for Pro</strong> and <strong>15–30 days for Max</strong>. Apps take roughly 5 working days for App Starter, 7 for App Plus, 15 for App Pro and 30–60 for App Max, plus store review time.</p><p>We write all the copy, so you only need to send photos, your services and contact details.</p>',
      },
      {
        q: 'What’s the first step to working with you?',
        a: '<p>Message us on WhatsApp or call <strong>+91 63960 80612</strong> and tell us what kind of business you run and where you’re based. We’ll reply with a quote and examples of websites we’ve built for similar businesses, then send a free homepage design within 48 hours. If we’re not the right fit, we’ll tell you straight.</p>',
      },
      {
        q: 'Where is Pixel Pine located?',
        a: '<p>We’re based in Noida, Uttar Pradesh, and work with clients throughout India and overseas over WhatsApp, phone and video calls.</p><p>Nomesh Singh founded Pixel Pine and leads every project personally, with our developers and sales lead working alongside him.</p>',
      },
      {
        q: 'Looking for a website company in or around Noida?',
        a: '<p>We’d rather let the results speak for themselves. Based in Noida, Uttar Pradesh, Pixel Pine builds websites with SEO, AEO and GEO worked in and a free domain for the first year. We’ve launched <strong>19 live websites</strong> for law firms, CA practices, schools, a Kolkata travel agency running since 1957 and others — and one of them, Cybernex Legal Advisory, ranks first on Google for its name, with Google’s AI Overview naming the firm.</p><p>Starter requires no advance, so you can inspect the completed site before paying.</p>',
      },
      {
        q: 'How does Max’s face-scan and location attendance work?',
        a: '<p>Each staff member registers their face once. When they sign in or mark attendance, the camera on their phone or laptop checks that it’s really them, and the browser shares their location. Attendance only counts inside the radius you set around your office. Daily and monthly attendance records are available in your admin panel.</p><p>There’s no machine to buy: it runs on the phones and laptops your team already owns. Face and location data are stored in your account, not ours.</p>',
      },
    ],
  },
  {
    id: 'apps-ai',
    title: 'Apps, AI and digital marketing',
    items: [
      {
        q: 'What kinds of AI agents can you create?',
        a: '<p>There are four, and every one is made to order. <strong>AI Chatbots</strong> handle customer support and answer from your own documents, on your website and over WhatsApp. <strong>AI Agents</strong> take a task all the way through — turning financial data into charts, or picking up incoming calls, for instance. <strong>AI Automation</strong> runs workflows in n8n or custom code, covering calls, SMS, emails, meetings and follow-ups. <strong>Custom AI</strong> covers fraud detection, face detection, synthetic data and AI inside your own software.</p><p>Any AI, WhatsApp or call charges from providers are set out in your quote before we start.</p>',
      },
      {
        q: 'How is an AI agent different from an AI chatbot?',
        a: '<p>A chatbot answers questions. An agent can also take action — looking up information in your systems, booking a slot or building a chart. If all you need is answers, a chatbot costs less.</p>',
      },
      {
        q: 'Could my chatbot invent answers?',
        a: '<p>We limit it to the information you give it and instruct it to say when it doesn’t know. AI can still make mistakes, so we test it against real questions from your customers before launch and pass sensitive queries to a human. One chatbot can serve both your website and WhatsApp using the same knowledge.</p>',
      },
      {
        q: 'What does it cost to build an app?',
        a: '<p>The final figure depends on the screens and features you need. Every app uses <strong>Flutter</strong>, so a single codebase runs on both Android and iPhone. The iPhone version comes included with App Max and is an optional add-on on the other plans. Share your idea with us and we’ll reply with a written quote.</p>',
      },
      {
        q: 'Who handles app publishing, and will I need developer accounts?',
        a: '<p><strong>Android:</strong> we can publish free through our Google Play developer account, or under your own account if you prefer (Google charges a small one-time fee). Apps in banking, finance, health, VPN and government categories must use your own organisation account; we’ll help you set it up.</p><p><strong>iPhone:</strong> the app must live under your own Apple Developer account. Apple charges an annual fee that you pay directly to Apple and which isn’t part of our quote. Add us as Admin and we’ll look after the build, listing, submission and review. Logins, databases and admin panels run on your own Firebase or Supabase account at actual cost.</p>',
      },
      {
        q: 'Can you manage my SEO and social media every month?',
        a: '<p>Yes. At <strong>SEO Starter</strong> you get Instagram and Facebook management, 13 posts each month, your Google Business Profile, local SEO, 2 blog articles and a monthly report. <strong>SEO Plus</strong> brings LinkedIn and AEO into the mix; <strong>SEO Pro</strong> layers on YouTube, backlinks and GEO; <strong>SEO Max</strong> goes further with X, 8 blog articles and reports every week.</p><p>Run it on its own or attach it to any website or app plan. Nothing gets posted without your approval, ad budgets sit outside the fee, and a #1 ranking is never promised.</p>',
      },
      {
        q: 'Can I work with Pixel Pine if my business is outside India?',
        a: '<p>Yes. We work remotely with businesses anywhere in the world over WhatsApp, phone and video calls. You’ll deal directly with the engineer who is building your project.</p>',
      },
    ],
  },
];

const toneCycle = ['graphite', 'light', 'obsidian', 'ink'];

export const PRICING_TABS = [
  {
    id: 'websites',
    label: 'Websites',
    intro: 'A single project, a single agreed price — set down on paper before any work starts.',
    plans: [
      {
        id: 'starter',
        name: 'Starter',
        hook: 'Be found.',
        badge: '',
        desc: 'When someone nearby searches for what you offer, your business shows up, earns their trust and makes it easy to start a WhatsApp chat.',
        stat: '1–5',
        statNote: 'pages, copy included',
        lead: 'Core essentials',
        features: ['Google SEO', 'WhatsApp button', 'Enquiry form', 'No advance required'],
        timeline: 'Usually live in 2–3 days',
        quoteNote: 'No advance · Fixed quote',
        tone: 'graphite',
      },
      {
        id: 'plus',
        name: 'Plus',
        hook: 'Edit it yourself.',
        badge: 'Most popular',
        desc: 'Change a price, add a new photo, announce an offer or publish a blog post — sign in and do it in minutes, straight from your phone.',
        stat: 'Up to 10',
        statNote: 'pages you control',
        lead: 'All of Starter, plus:',
        features: ['Your own admin panel', 'Blog publishing', 'Google Business Profile', 'Google answer boxes'],
        timeline: 'Usually live in 3–5 days',
        quoteNote: '40% upfront · Refundable',
        tone: 'light',
      },
      {
        id: 'pro',
        name: 'Pro',
        hook: 'See the full picture.',
        badge: '',
        desc: 'Enquiries, payments, customers and growth, shown in clear charts you can read at a glance. Leave the notebooks and spreadsheets behind.',
        stat: 'Up to 15',
        statNote: 'pages, one per service',
        lead: 'All of Plus, plus:',
        features: ['Business dashboard', 'Payments & customer records', 'ChatGPT and Gemini visibility', 'Google Analytics'],
        timeline: 'Roughly 7 days to go live',
        quoteNote: '40% upfront · Refundable',
        tone: 'obsidian',
      },
      {
        id: 'max',
        name: 'Max',
        hook: 'Run the whole office.',
        badge: 'Mini office',
        desc: 'Your team signs in with face verification, checks in only while at the office, and chats in a private room you own, with groups for every department. The website becomes your office.',
        stat: '15+',
        statNote: 'pages, scaled to your needs',
        lead: 'All of Pro, plus:',
        features: ['Face-scan attendance', 'Office-only check-ins', 'Custom chat room', 'Groups, photos & files', 'Staff logins', 'SEO for every area'],
        timeline: 'Usually live in 15–30 days',
        quoteNote: '40% upfront · Refundable',
        tone: 'ink',
      },
    ],
    note: 'Your price is agreed and put in writing before work begins. Admin panels, dashboards and staff logins rely on a small database held in your own account at actual cost, with that charge quoted upfront. There is no monthly platform fee.',
    footNote: 'Every plan includes a free homepage design and a free domain for the first year.',
  },
  {
    id: 'apps',
    label: 'Apps',
    intro: 'Every app is made in Flutter, letting one codebase serve both Android and iPhone.',
    plans: [
      {
        id: 'app-starter',
        name: 'App Starter',
        hook: 'Take your business mobile.',
        badge: '',
        desc: 'A Flutter-built Android app, launched on Google Play and designed around your brand.',
        stat: '1–5',
        statNote: 'Android app screens',
        lead: 'Core essentials',
        features: ['Your own branding', 'Tap-to-call & WhatsApp', 'Enquiry form', 'Google Play publishing'],
        timeline: 'Roughly 5 working days',
        quoteNote: 'Fixed quote · Google Play launch',
        tone: 'graphite',
      },
      {
        id: 'app-plus',
        name: 'App Plus',
        hook: 'Keep customers coming back.',
        badge: 'Most popular',
        desc: 'Bring people back with push notifications, a browsable product gallery and Google Maps built in.',
        stat: 'Up to 10',
        statNote: 'Android app screens',
        lead: 'All of App Starter, plus:',
        features: ['Up to 10 Android screens', 'Push notifications', 'Product gallery', 'Google Maps built in'],
        timeline: 'Roughly 7 working days',
        quoteNote: 'Fixed quote · Google Play launch',
        tone: 'light',
      },
      {
        id: 'app-pro',
        name: 'App Pro',
        hook: 'Take bookings in-app.',
        badge: '',
        desc: 'Everything you need to accept bookings: customer accounts, an admin panel and built-in app analytics.',
        stat: 'Up to 15',
        statNote: 'Android app screens',
        lead: 'All of App Plus, plus:',
        features: ['Up to 15 Android screens', 'Customer accounts', 'Booking system', 'Admin panel', 'App analytics'],
        timeline: 'Roughly 15 working days',
        quoteNote: 'Fixed quote · Google Play launch',
        tone: 'obsidian',
      },
      {
        id: 'app-max',
        name: 'App Max',
        hook: 'Reach buyers on both stores.',
        badge: 'Android + iPhone',
        desc: 'A complete shopping app for Android and iPhone, complete with a cart, payments, an orders dashboard and an inbox inside the app.',
        stat: '15+',
        statNote: 'screens across Android & iPhone',
        lead: 'All of App Pro, plus:',
        features: ['15+ screens on both platforms', 'Cart & payments', 'Orders dashboard', 'In-app inbox', 'App Store publishing'],
        timeline: 'Roughly 30–60 working days',
        quoteNote: 'iPhone version included',
        tone: 'ink',
      },
    ],
    note: 'App store review time is not counted in these estimates. The iPhone version is an optional add-on for App Starter, App Plus and App Pro, and comes included with App Max. Logins, databases and admin panels are hosted in your own Firebase or Supabase account at actual provider cost.',
    footNote: 'We publish Android apps free through our Google Play account. iPhone apps are released through your own Apple Developer account.',
  },
  {
    id: 'ai',
    label: 'AI Agents',
    intro: 'Every build is custom-made for one clear job, with the delivery date set in your quote.',
    plans: [
      {
        id: 'chatbots',
        name: 'AI Chatbots',
        hook: 'Answers, day and night.',
        badge: 'Start here',
        desc: 'Understands natural-language questions and replies using your services, policies, opening hours and FAQs. It captures the lead and passes the chat to a person whenever needed.',
        stat: '24/7',
        statNote: 'on your website and WhatsApp',
        lead: 'What it handles',
        features: ['Customer support', 'Document Q&A', 'Lead capture', 'Handover to your team'],
        timeline: 'Built to order',
        quoteNote: 'Timeline set in your quote',
        tone: 'graphite',
      },
      {
        id: 'agents',
        name: 'AI Agents',
        hook: 'Thinks it through, then acts.',
        badge: '',
        desc: 'More than a reply machine: it understands a request, works with your database, calendar or inbox, and sees the task through. Tricky cases go to a person.',
        stat: 'Ask once',
        statNote: 'and the job gets done',
        lead: 'What it handles',
        features: ['Financial data analysis', 'Live charts & dashboards', 'Virtual AI receptionist', 'Appointment scheduling'],
        timeline: 'Built to order',
        quoteNote: 'Timeline set in your quote',
        tone: 'light',
      },
      {
        id: 'automation',
        name: 'AI Automation',
        hook: 'Routine work, on autopilot.',
        badge: '',
        desc: 'Links the tools you already use so everyday tasks happen without manual typing. Built in n8n or bespoke code, and anything important waits for your approval before it goes out.',
        stat: 'Hands-free',
        statNote: 'admin and sales tasks',
        lead: 'What it handles',
        features: ['n8n workflow builds', 'Calls, SMS & email', 'Missed-call follow-ups', 'Meeting & task handling'],
        timeline: 'Built to order',
        quoteNote: 'Timeline set in your quote',
        tone: 'obsidian',
      },
      {
        id: 'custom-ai',
        name: 'Custom AI',
        hook: 'Built only for you.',
        badge: '',
        desc: 'A model or feature built around your problem and your data, then added to your website, app or existing software. Scope and test cases are agreed in writing first.',
        stat: 'Your data',
        statNote: 'a bespoke AI model',
        lead: 'What it handles',
        features: ['Fraud detection', 'Face detection', 'Synthetic datasets', 'Medical AI data'],
        timeline: 'Built to order',
        quoteNote: 'Timeline set in your quote',
        tone: 'ink',
      },
    ],
    note: 'Any fees charged by AI, WhatsApp or calling providers are set out in your quote before work starts. Before launch, we test every chatbot and agent using real questions and calls from your business — and if AI isn’t the right answer for your problem, we’ll tell you plainly.',
    footNote: 'You deal directly with the engineer building your solution.',
  },
  {
    id: 'marketing',
    label: 'Digital Marketing',
    intro: 'Your Google presence, social channels and AI search visibility, managed month by month.',
    plans: [
      {
        id: 'seo-starter',
        name: 'SEO Starter',
        hook: 'Get noticed nearby.',
        badge: 'Most popular',
        desc: 'Local search optimisation plus regular social content, so people in your area can find your business and feel confident choosing it.',
        stat: '13 posts',
        statNote: 'monthly on 2 platforms',
        lead: 'Included in this plan',
        features: ['Instagram & Facebook', 'Google Business Profile', 'Local SEO', 'Two blog articles', 'Monthly report'],
        timeline: 'Billed monthly',
        quoteNote: 'Your sign-off on every post',
        tone: 'graphite',
      },
      {
        id: 'seo-plus',
        name: 'SEO Plus',
        hook: 'Rise above the noise.',
        badge: '',
        desc: 'An extra platform, answer-engine optimisation and articles written to bring in Google visitors.',
        stat: '18 posts',
        statNote: 'monthly on 3 platforms',
        lead: 'All of SEO Starter, plus:',
        features: ['LinkedIn management', 'AI answers (AEO)', 'Four blog articles', 'Monthly review call', 'Monthly report'],
        timeline: 'Billed monthly',
        quoteNote: 'Your sign-off on every post',
        tone: 'light',
      },
      {
        id: 'seo-pro',
        name: 'SEO Pro',
        hook: 'Lead your local market.',
        badge: '',
        desc: 'YouTube content, quality backlinks and GEO to help ChatGPT, Gemini and Perplexity discover your business and recommend it.',
        stat: '24 posts',
        statNote: 'monthly on 4 platforms',
        lead: 'All of SEO Plus, plus:',
        features: ['YouTube management', 'GEO for ChatGPT search', 'Backlink building', 'Six blog articles', 'Fortnightly report'],
        timeline: 'Billed monthly',
        quoteNote: 'Your sign-off on every post',
        tone: 'obsidian',
      },
      {
        id: 'seo-max',
        name: 'SEO Max',
        hook: 'Cover every channel.',
        badge: '',
        desc: 'Five social platforms, competitor monitoring and a weekly report — like having a full marketing team reachable on WhatsApp.',
        stat: '36 posts',
        statNote: 'monthly on 5 platforms',
        lead: 'All of SEO Pro, plus:',
        features: ['X (Twitter) management', 'Competitor tracking', 'Eight blog articles', 'Priority WhatsApp line', 'Weekly report'],
        timeline: 'Billed monthly',
        quoteNote: 'Your sign-off on every post',
        tone: 'ink',
      },
    ],
    note: 'Billing is monthly, and every post goes out only after you approve it. Ad budgets are separate, and no #1 ranking is guaranteed. Choose marketing as a standalone service or attach it to any website or app plan.',
    footNote: 'Each post is written specifically for your business and published only with your sign-off.',
  },
];

// Keep tone cycles explicit even if plans are reordered later.
PRICING_TABS.forEach((tab) => {
  tab.plans.forEach((p, i) => {
    if (!p.tone) p.tone = toneCycle[i % toneCycle.length];
  });
});

export const PRICING_PROMISES = [
  { value: '19', label: 'businesses with live sites we built' },
  { value: '48 hrs', label: 'to see your free homepage design' },
  { value: 'Zero', label: 'advance needed on Starter' },
  { value: '1 yr', label: 'of free domain on every website plan' },
];

export const PRICING_EXTRAS = [
  'Additional pages once you pass your plan’s page limit',
  'Google Business Profile setup added to Starter',
  'Care plan once support finishes: up to 5 minor edits per month',
  'Move up a plan within 6 months by paying just the difference',
  'Ongoing digital marketing alongside any plan',
];

export const STORE_NOTES = [
  {
    title: 'Android · Google Play',
    tag: 'Published free via our developer account',
    points: [
      'You pay nothing for a Play Console account.',
      'Want it under your own account? We’ll publish there instead; Google charges a small one-time fee.',
      'If you change your mind later, we’ll move the app to your account at no charge.',
      'Apps in banking, finance, health, VPN or government must use your own organisation account. We’ll guide you through setting it up.',
    ],
  },
  {
    title: 'iPhone · App Store',
    tag: 'Always published via your own Apple Developer account',
    points: [
      'Apple insists that the app be sold by the business behind it.',
      'Apple’s annual fee goes straight to Apple and isn’t included in our quote.',
      'Give us Admin access and we’ll take care of the build, store listing, submission and review.',
      'Registered as a business? Sign up as an Organisation. Apple’s D‑U‑N‑S number costs nothing but can take up to two weeks, so there’s no harm in getting the paperwork moving now.',
    ],
  },
];

export const DISCLAIMER =
  'Every project gets a quote of its own, agreed in writing ahead of kickoff. GST is never charged. All website plans come with 1 year of free domain; for apps and admin panels, servers and databases sit in your own account and are billed at real provider cost. Where you rank depends on competition and time, and AI assistants pick their own answers — we’ll always be honest about what to expect.';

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
