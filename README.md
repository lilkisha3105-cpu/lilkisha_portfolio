# Cinematic Portfolio

A single-page, cinematic portfolio built for a filmmaker / video editor.
Black, white, gray. No gradients, no glassmorphism, no neon. Editorial
typography, generous negative space, and motion that's used sparingly and
on purpose.

## Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS**
- **GSAP** (+ ScrollTrigger) for all reveal / parallax / transition animation
- **Lenis** for smooth scrolling
- **react-icons** for the contact section marks

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm run start   # production server
```

## Project structure

```
src/
  app/
    layout.tsx        Root layout — fonts, metadata, JSON-LD, providers
    page.tsx           Assembles Loader + all sections
    globals.css         Base styles, cursor, grain, reduced-motion rules
    sitemap.ts / robots.ts / manifest.ts    SEO plumbing
  components/
    layout/
      SmoothScroll.tsx   Lenis instance, wired into GSAP ScrollTrigger
      CustomCursor.tsx   Viewfinder-style custom cursor (desktop only)
      Loader.tsx          Film-leader countdown intro (the site's signature moment)
      Grain.tsx            Fixed film-grain SVG overlay
      SiteMarks.tsx        Fixed corner marks (initials / role)
    sections/
      Hero.tsx, About.tsx, Work.tsx, WorkItem.tsx, Contact.tsx
    ui/
      RevealText.tsx       Line-mask text reveal (load-triggered or scroll-triggered)
      ScrollIndicator.tsx  Hero scroll cue
      MagneticLink.tsx     Magnetic hover effect for contact links
  lib/
    data.ts    All editable copy: name, role, works, skills, experience, socials
    gsap.ts    GSAP + ScrollTrigger singleton/registration
  hooks/
    useLenis.ts, useIsomorphicLayoutEffect.ts
  types/
    index.ts
```

## Editing content

Everything text-based lives in **`src/lib/data.ts`** — name, role, tagline,
the four works, software list, experience, and social links. Nothing else
needs to change to reskin the copy.

### Replacing placeholder work media

Drop files into `public/works/` matching the filenames already referenced
in `data.ts` (see `public/works/README.md`). Until real media exists, each
work item gracefully falls back to a numbered title-card placeholder —
the layout never breaks.

- Poster: 1920×1080 JPG, optimized under ~300KB.
- Preview clip: 6–10s muted MP4 (H.264), under ~4MB, plays on hover only.

### Fonts

Set in `src/app/layout.tsx` via `next/font/google`:

- **Fraunces** — display/editorial serif (headlines, names, titles)
- **Inter** — body copy
- **JetBrains Mono** — tracked-out uppercase labels (role tag, index numbers, captions)

Swap any of the three by changing the import and `<X className="...">` /
CSS variable wiring in `layout.tsx`; nothing else references font families
directly except through the `font-display` / `font-body` / `font-mono`
Tailwind utilities.

### Color tokens

Defined once in `tailwind.config.ts`:

| Token   | Value     | Use                        |
| ------- | --------- | --------------------------- |
| `ink`   | `#050505` | Background                  |
| `paper` | `#FFFFFF` | Foreground / type            |
| `smoke` | `#8A8A8A` | Secondary / muted labels     |
| `line`  | `#1A1A1A` | Hairline borders on black    |

No gradients or translucent "glass" surfaces are used anywhere — every
border, fill and text color resolves to one of the tokens above.

## Animation notes

- Every animated property is one of **opacity, translate (x/y), scale, or
  blur** — nothing else is tweened, by design.
- The **Loader** plays a 3-2-1 film-leader countdown once per page load,
  then dispatches a single `app:loaded` window event. The hero's text
  reveal and scroll indicator listen for that event so the whole intro
  reads as one continuous sequence rather than separate animations firing
  on their own timers.
- `RevealText` drives every heading/line reveal: text is pre-masked in an
  `overflow: hidden` wrapper and animated up into view, either on
  `app:loaded` (hero) or on scroll entry via `ScrollTrigger` (everything
  else).
- `prefers-reduced-motion: reduce` is respected globally: the loader skips
  straight to "loaded," parallax and the scroll-indicator pulse are
  disabled, and CSS forces near-instant transitions everywhere else.

## Accessibility

- Visible focus states on every interactive element (`:focus-visible`).
- A "Skip to content" link is the first focusable element on the page.
- The custom cursor only replaces the native cursor on fine-pointer
  (mouse/trackpad) devices; touch devices keep the system cursor and skip
  cursor-only affordances entirely.
- Color contrast is white-on-near-black or near-black-on-white throughout;
  the muted gray (`smoke`) is only used for secondary/caption text, never
  for anything load-bearing.
- Semantic landmarks (`<main>`, `<section aria-label="...">`) and a
  `Person` JSON-LD block support both screen readers and search engines.

## SEO

- Per-page `<title>` template, meta description, Open Graph + Twitter
  card metadata, and `Person` structured data — all sourced from
  `SITE` in `data.ts`.
- `sitemap.ts`, `robots.ts`, and `manifest.ts` are generated via the App
  Router's native metadata file conventions.
- Replace `https://eliasmarsh.com` in `layout.tsx`, `sitemap.ts`, and
  `robots.ts` with the real production domain before deploying, and swap
  `public/og.jpg` / `public/favicon.ico` for real artwork (both are
  currently solid placeholders generated for this template).

## Performance

- Fonts load via `next/font` (self-hosted, zero layout shift, `swap`).
- Work preview videos use `preload="none"` and only start on hover.
- Animations are GPU-friendly (`transform`/`opacity`/`filter` only); GSAP's
  `ScrollTrigger` batches scroll work and Lenis replaces the browser's
  native scroll handler with a single rAF loop instead of many scroll
  listeners.
- No client-side libraries beyond GSAP, Lenis, and react-icons.
