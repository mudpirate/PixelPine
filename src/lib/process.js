// Shared copy for the process section — read by both the desktop scroll stage
// (ProcessDesktop.svelte) and the phone-sized collapse list (ProcessMobile.svelte).

export const STEPS = [
  {
    n: '01',
    chip: 'TODAY',
    lines: ['Tell us about your', 'business and goals.'],
    copy: 'Message us on WhatsApp with an overview of your business and location. We will reply with a tailored written quote and relevant examples from our portfolio—no lengthy forms, no obligation, and zero GST.',
    start: 0.11,
    end: 0.245,
  },
  {
    n: '02',
    chip: '48 HOURS',
    lines: ['Review your free', 'homepage concept.'],
    copy: 'Within 48 hours, you will receive a custom homepage design created specifically for your business before paying anything. We write all the copy; you simply share your photos, services, and contact details.',
    start: 0.26,
    end: 0.395,
  },
  {
    n: '03',
    chip: 'BUILD',
    lines: ['Begin with 40%,', 'or zero advance.'],
    copy: 'Our Starter plan requires no upfront payment. Plus, Pro, and Max begin with a 40% deposit, with the balance due upon final approval. If the initial draft does not meet your expectations, that deposit is refunded in full.',
    start: 0.41,
    end: 0.545,
  },
  {
    n: '04',
    chip: 'LAUNCH',
    lines: ['Approve the build,', 'and we go live.'],
    copy: 'Once you sign off on the completed site, we deploy it on Cloudflare’s global network, submit it to Google and Bing, and transfer full ownership of your domain, hosting, and credentials. Starter typically launches in 2–3 days.',
    start: 0.56,
    end: 0.69,
  },
];

export const FINAL_WORDS =
  'Built once. Owned outright. Zero platform fees. First-year domain included.'.split(' ');
