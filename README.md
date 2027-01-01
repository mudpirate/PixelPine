# Pixel Pine — marketing site

An animated, dark-theme single-page site for **Pixel Pine** (Noida, Uttar Pradesh) — websites, apps and AI agents, crafted in code. Built with **Svelte 5**, **Vite**, **GSAP** and **Lenis**.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in dist/
npm run preview  # preview the production build
```

## What's inside

- **Hero** — headline "Websites, apps and AI agents, crafted in code.", free homepage design in 48 hours, quote/plans CTAs and a live project mock.
- **Approach** — bento of five services (Websites, AI Agents, Apps, Business Systems, Digital Marketing), live stats and team chips.
- **Process** — four steps (Today → 48 Hours free design → Build → Launch). Tablets and desktops get the scroll-driven dot-matrix stage; phones (≤ 640px) get a simple collapse list instead, with the "One-time build" promise underneath.
- **Work** — pinned horizontal carousel of six Pixel Pine client builds, ending on "your homepage design, free — ready by …".
- **Team** — Nomesh Singh (Founder · Developer), Avra Paul (Developer), Prince Raghuvanshi (Sales Head).
- **Pricing** — four quote-based tabs (Websites, Apps, AI Agents, Digital Marketing) with four plans each, promises, store notes, "The Pixel Pine way / Once you're live" comparison, extras and disclaimer. No fixed prices are published anywhere; every CTA opens WhatsApp with the selected plan prefilled or scrolls to the quote form.
- **FAQ & contact** — 22 answers in three groups plus a WhatsApp-first contact card with a callback form (`#contact-card`).
- **Footer** — IST clock, quick links, contact details.

## Editing content

All copy, links, team, services, projects, pricing plans and FAQs live in [`src/lib/data.js`](src/lib/data.js). Change them there; components read from those exports.

- Contact: `CONTACT` (`phoneDisplay`, `phoneHref`, `email`, `whatsappBase`, `location`), plus `WA_QUOTE_URL` and `waLink()`
- Team: `TEAM`
- Services: `FEATURES`
- Work: `PROJECTS`
- Pricing: `PRICING_TABS`, `PRICING_PROMISES`, `PRICING_EXTRAS`, `STORE_NOTES`, `DISCLAIMER`
- FAQ: `FAQ_GROUPS`
- Process: `STEPS`, `FINAL_WORDS` (in `src/lib/process.js`, shared by the desktop and phone versions)

## Assets

Brand wordmarks, favicon and project imagery are in `public/media/`.

## Structure

```
src/
  App.svelte
  app.css
  lib/
    data.js
    process.js
    audio.js
    motion.js
    components/
      Preloader.svelte  Header.svelte  Hero.svelte  HeroCanvas.svelte  Approach.svelte
      Process.svelte    ProcessDesktop.svelte  ProcessMobile.svelte
      Work.svelte       Team.svelte    Pricing.svelte  Faq.svelte
      FaqItem.svelte    Footer.svelte  Logo.svelte  CTA.svelte      Icon.svelte
      DotTile.svelte
```
