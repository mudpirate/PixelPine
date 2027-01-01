// Shared copy for the process section — read by both the desktop scroll stage
// (ProcessDesktop.svelte) and the phone-sized collapse list (ProcessMobile.svelte).

export const STEPS = [
  {
    n: '01',
    chip: 'TODAY',
    lines: ['Share your business', 'and your city.'],
    copy: 'Send us a WhatsApp with what you do and where you’re based. Back comes a quote plus sites we’ve built for similar businesses. No long forms, no pressure and no GST.',
    start: 0.11,
    end: 0.245,
  },
  {
    n: '02',
    chip: '48 HOURS',
    lines: ['Preview your', 'homepage, free.'],
    copy: 'Within 48 hours, you’ll see a homepage design made for your business before paying anything. We handle the copy; you share the photos, services and contact info.',
    start: 0.26,
    end: 0.395,
  },
  {
    n: '03',
    chip: 'BUILD',
    lines: ['Start with 40%,', 'or nothing at all.'],
    copy: 'Starter asks for no advance. Plus, Pro and Max start with 40% down and the balance once you’re happy. If the first draft isn’t right, that 40% comes back to you.',
    start: 0.41,
    end: 0.545,
  },
  {
    n: '04',
    chip: 'LAUNCH',
    lines: ['Happy with it?', 'We launch it.'],
    copy: 'After you approve the finished site, we launch it on Cloudflare’s global network, submit it to Google and hand over your domain, hosting and logins. Starter usually takes 2–3 days.',
    start: 0.56,
    end: 0.69,
  },
];

export const FINAL_WORDS =
  'One-time build. No monthly rent. No platform fee. Free domain for year one.'.split(' ');
