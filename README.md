# Bri's Weddings — Wedding Photography & Content Creation

Marketing site for Brizo & Sabrina's wedding photography and content creation studio. Built with Next.js 16 App Router, TypeScript, and Tailwind CSS 4.

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

---

## Editing content and copy

**All copy lives in one file: `src/content/site.ts`**

| Constant | What it controls |
|---|---|
| `STUDIO_NAME` | The studio name shown in the logo, page title, and footer |
| `hero` | Eyebrow, h1, body paragraph, button labels, booking badge |
| `recentWeddings` | Gallery items (captions, scenes, and optional real photo paths) |
| `featuredFilm` | Film section heading, meta line, and copy |
| `packages` | Photography, Content Creation, and The pairing cards — including prices |
| `team` | Roles, names, bios, and photo paths for Brizo and Sabrina |
| `socialStrip` | Instagram handle and the six tile scenes |
| `testimonial` | The pullquote and attribution |
| `inquire` | Heading, body, and the interest dropdown options |
| `footer` | Copyright line and social/email links |

---

## Swapping in real photos

### Gallery and film sections

Each item in `recentWeddings` (and `featuredFilm.still`) has an optional `image` field:

```ts
// src/content/site.ts
export const recentWeddings: GalleryItem[] = [
  {
    scene: 'sA',
    image: '/gallery/emma-james-venue.jpg',   // ← add this
    alt:   'Emma and James at The Barn',
    caption: 'Emma & James · The Barn at Willow Creek',
  },
  ...
];
```

Place the file under `public/gallery/` (or any path under `public/`). When `image` is set the real photo renders via `next/image`; when it is omitted the illustrated SVG scene shows as a placeholder.

### Team portraits

Replace the files at:

```
public/team/lead.jpg    — Brizo (lead photographer)
public/team/second.jpg  — Sabrina (content creator)
```

Brizo's photo is zoomed in (`scale(1.6)`, `transform-origin: 56% 22%`) to frame her face — adjust those values in `src/components/sections/Hero.tsx` and `src/components/sections/MeetTheTeam.tsx` if the new photo needs a different crop.

---

## Sending inquiry emails (Resend)

The form POSTs to `/api/inquiry`. Right now it validates the input and writes to the server log. To wire up Resend:

1. `npm install resend`
2. Create `.env.local`:
   ```
   RESEND_API_KEY=re_...
   INQUIRY_TO_EMAIL=hello@yourstudio.com
   ```
3. Uncomment the Resend block in `src/app/api/inquiry/route.ts`.
4. Add the same env vars to your Vercel project settings.

---

## Connecting a scheduling / booking API

The inquiry route has a clearly marked `TODO` for the scheduling API call, right after the Resend block in `src/app/api/inquiry/route.ts`. Plug in your API endpoint and credentials there once they're ready.

---

## Swapping the studio name

The name is a single constant at the top of `src/content/site.ts`:

```ts
export const STUDIO_NAME = "Bri's Weddings";
```

Change it once and it updates the logo, page `<title>`, Open Graph tags, and footer automatically.

---

## Deploying to Vercel

The repo is connected to Vercel — every push to `main` triggers a new deployment automatically. To deploy manually:

```bash
npx vercel
```

The only server-rendered route is `/api/inquiry`. No special build config is needed beyond setting environment variables in the Vercel dashboard.

---

## Project structure

```
src/
  app/
    layout.tsx          — root layout, fonts, metadata, skip link
    page.tsx            — section assembly
    globals.css         — Tailwind 4 theme tokens and base styles
    api/inquiry/
      route.ts          — POST handler (validate → log → TODO: Resend + schedule API)
  components/
    sections/           — one file per page section
    svg/
      Scenes.tsx        — SVG illustration scenes sA – sF
    ui/
      GalleryImage.tsx  — renders a real photo or falls back to an SVG scene
  content/
    site.ts             — single source of truth for all copy and content
public/
  team/
    lead.jpg            — Brizo
    second.jpg          — Sabrina
```
