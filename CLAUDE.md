# Project context

Wedding photography marketing site for **Bri**. Studio name is currently **"Juniper Lane"** — a placeholder until she picks a final one.

## Stack

Next.js 16.5.3 App Router · TypeScript · Tailwind CSS 4 · PostCSS (`postcss.config.mjs`)

## Key locations

| What | Where |
|---|---|
| All copy / content arrays | `src/content/site.ts` — edit this first for any text change |
| Studio name constant | `STUDIO_NAME` at the top of `src/content/site.ts` |
| Design tokens (colors, fonts) | `src/app/globals.css` `@theme` block |
| All section components | `src/components/sections/` |
| SVG illustration scenes sA–sF | `src/components/svg/Scenes.tsx` |
| Gallery image with SVG fallback | `src/components/ui/GalleryImage.tsx` |
| Inquiry API route | `src/app/api/inquiry/route.ts` |
| Team photos | `public/team/lead.jpg` and `public/team/second.jpg` |

## Design tokens

| Token | Hex | Tailwind class |
|---|---|---|
| cream | #FAF6F0 | `bg-cream`, `text-cream` |
| ink | #2E3A2F | `text-ink` |
| muted | #3F4B3C | `text-muted` (body text) |
| sage | #4F6149 | `bg-sage`, `text-sage`, `border-sage` |
| pale-sage | #D9E0D1 | `bg-pale-sage` |
| mist | #EEF0E8 | `bg-mist` (section backgrounds) |
| blush | #EBD9D0 | `bg-blush` |
| light-sage | #A9B8A2 | `border-light-sage` (form inputs) |

Custom CSS classes (defined in `globals.css`):
- `.arch` — `border-radius: 999px 999px 10px 10px` (arch photo containers)
- `.eyebrow` — 13px uppercase tracking label in sage
- `.wrap` — `max-width: 1360px` centered container with 56px side padding (24px mobile)

## Gallery photo fallback pattern

`GalleryItem` has an optional `image` field. When omitted the SVG scene renders as a placeholder. To swap in a real photo:

```ts
// src/content/site.ts
{ scene: 'sA', image: '/gallery/emma-james.jpg', alt: '…', caption: '…' }
```

Drop the file under `public/gallery/`.

## Team photos

- `public/team/lead.jpg` — Bri (lead photographer, blonde). Uses CSS `scale(1.45) transformOrigin: 56% 22%` to crop out the drink in the corner. Adjust in `MeetTheTeam.tsx` if the photo changes.
- `public/team/second.jpg` — second shooter (dark hair, twinkle lights). `objectPosition: 52% 26%`.

## Inquiry API (`src/app/api/inquiry/route.ts`)

Currently validates input and logs to the server console. Two TODO blocks are ready:

1. **Resend email** — install `resend`, set `RESEND_API_KEY` + `INQUIRY_TO_EMAIL` in `.env.local`, uncomment the block.
2. **Schedule / booking API** — Bri will supply an API; plug it into the second TODO block below the Resend one.

## Build

```bash
npm run dev     # development
npm run build   # production (must pass clean before shipping)
npm run lint    # ESLint
```

Last build: clean — zero errors, zero warnings.
Static homepage + one dynamic `/api/inquiry` route.
