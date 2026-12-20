# LYNX.LENSE — Videographer portfolio

Mobile-first portfolio for **LYNX.LENSE** (Angel Caleb), videographer in Jos,
Plateau State, Nigeria. Tagline: *"Light, lenses, memories."*

Built with React 18, Vite, TypeScript, Tailwind CSS, and Framer Motion.
Static site only — no backend. The quote form opens WhatsApp; it has no server.

## Run it

```bash
npm install
npm run dev     # local development server
npm run build   # production build (type-checks, then builds to dist/)
npm run lint    # lint
npm run preview # preview the production build locally
```

## Editing content

**Everything editable lives in [`src/content.ts`](src/content.ts)** — bio,
projects, services, testimonials, and contact details. Components never
hardcode copy, so you rarely need to touch anything else.

- **Bio / tagline / facts:** edit the `site` object.
- **Contact:** edit the `contact` object (WhatsApp number, email, Instagram,
  TikTok). The quote form and all WhatsApp buttons read from here.
- **Services:** edit the `services` array.
- **Testimonials:** add entries to the `testimonials` array. The section stays
  hidden while the array is empty and appears automatically once it has items.
- **Photo:** replace the placeholder in `src/components/About.tsx` with a real
  `<img>` pointing at a file you drop in `/public` (keep it local — no external
  image hosts).

### Adding a video to a project

Each project in the `projects` array has a `videoUrl`. Paste a **YouTube**,
**Vimeo**, or **Google Drive file** URL (the Drive links from the Notion
portfolio work as-is) and set `kind: 'video'`:

```ts
{
  id: 'my-film',
  title: 'My Film',
  description: 'What it is about…',
  categories: ['weddings-events'], // see `categories` at the top of content.ts
  kind: 'video',
  videoUrl: 'https://drive.google.com/file/d/<FILE_ID>/view?usp=drivesdk',
},
```

The grid card shows a play button, and the full-screen lightbox loads the
embed on tap. `videoUrl: null` (with `kind: 'placeholder'`) shows a tidy
"coming soon" card instead. To link out to a photo folder, use
`kind: 'photo-folder'` with an `externalUrl` — the card opens it in a new tab.

The hero showreel slot works the same way: set `site.showreelUrl` in
`content.ts` and it swaps the "coming soon" placeholder for a playable embed.

> Note: real work currently links to Google Drive files from the
> [Notion portfolio](https://orchid-cow-de7.notion.site/LYNX-UR-VIDEOGRAPHER-VIDEO-EDITOR-40512abd90d080a58ff9c4b136b81e6a).
> Keep those files' sharing set to "Anyone with the link" so the embeds play.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In [Vercel](https://vercel.com), **Add New → Project**, import the repo.
3. Framework preset: **Vite**. Build command `npm run build`, output directory
   `dist` (Vercel auto-detects both). No environment variables needed.
4. Deploy. Every push to the main branch then redeploys automatically.

### Connecting lynxlense.com

1. In the Vercel project, go to **Settings → Domains → Add** and enter
   `lynxlense.com` (add `www` too if you like; Vercel redirects it).
2. At your registrar/DNS host for `lynxlense.com`, add the record Vercel shows:
   - Apex domain: an `A` record pointing to `76.76.21.21`, or
   - `www`: a `CNAME` record to Vercel's target (e.g. `cname.vercel-dns.com`).
3. Wait for DNS to propagate (minutes to a few hours). Vercel provisions the
   HTTPS certificate automatically once the records resolve.

## Project structure

```
src/
  content.ts                  all editable content
  utils.ts                    WhatsApp + video-embed helpers
  components/
    Nav.tsx                   sticky navigation
    Hero.tsx                  viewfinder-framed showreel slot
    TrustBand.tsx             "Trusted by Chayah Hope Foundation…" band
    WorkGrid.tsx              filterable project grid
    Lightbox.tsx              full-screen video lightbox (swipe/arrows/Esc)
    Services.tsx              services with "Prices coming soon"
    About.tsx                 bio, facts, photo placeholder
    Testimonials.tsx          swipeable carousel (hidden while empty)
    Contact.tsx               contact links + WhatsApp quote form + footer
    WhatsAppButton.tsx        floating WhatsApp button (after the hero)
    MobileActionBar.tsx       sticky bottom bar on mobile
    Reveal.tsx                scroll-reveal wrapper
```

## Design notes

- Mobile-first at 360px; dark mode follows the system preference.
- Brand accent `#1747E8`; Bricolage Grotesque headings, Figtree body
  (self-hosted via Fontsource).
- Signature motif: camera-viewfinder corner brackets and a blinking REC dot.
- Accessible: semantic HTML, visible focus, 44px tap targets,
  `prefers-reduced-motion` respected, AA contrast in both themes.
