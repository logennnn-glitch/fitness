# Fitness Hub (Pusat Senaman) — Presale site

Next.js 16 (App Router) + Tailwind CSS 3 + lucide-react. No animation or 3D libraries: the marquee, reveals and hovers are pure CSS.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Deploy to Vercel

1. Push this folder to a GitHub repo, then **Add New > Project** in Vercel and import it. No settings need changing.
2. (Optional) add the environment variables below under Project > Settings > Environment Variables, then redeploy.

| Variable | Purpose |
| --- | --- |
| `GOOGLE_SHEET_WEBHOOK_URL` | Saves each reservation to a Google Sheet. Without it, leads still reach the team via WhatsApp. |
| `LEAD_WEBHOOK_SECRET` | Optional shared secret, must match `SECRET` in the Apps Script. |
| `NEXT_PUBLIC_SITE_URL` | Your live domain, used for share previews. |

### Google Sheet lead capture
Follow the steps at the top of `docs/google-apps-script.gs` (about 3 minutes), then paste the web app URL into `GOOGLE_SHEET_WEBHOOK_URL`.

## Where to edit things

* **All copy, prices, plans, workouts, FAQ, address, hours, phone:** `lib/site.ts`
* **Colors / fonts:** `tailwind.config.ts`, `app/globals.css`
* **Sections:** `components/` (one file per section)

## Assets (drop-in paths)

| File | Used for |
| --- | --- |
| `public/videos/promo.mp4` + `promo-poster.jpg` | Phone-frame studio video in the hero (vertical, 9:16) |
| `public/hero-bg.webp` + `hero-bg.jpg` | Hero backdrop (client-supplied gym photo, 1200px wide; a 1920px+ version will look sharper on large screens) |
| `public/images/gym-1.jpg`, `gym-2.jpg` | Editorial section photos (frames from the studio video; replace with sharper stills) |
| `public/images/equipment-1..4.jpg` | Equipment preview strip (white-background renders) |
| `public/images/launch-poster.jpg` | Social share image |

Replace a file with the same name and redeploy. A full-bleed horizontal hero video would need a small change in `components/Hero.tsx`.

## Before launch checklist

* **Testimonials are samples.** Replace them in `lib/site.ts` and set `sample: false` (the "Sample quote" tag disappears).
* **Workout names and FAQ answers are drafts.** Confirm with the client.
* **Opening hours** show "coming soon". Update `SITE.hours`.
* **Presale terms line** (`PRESALE_TERMS`) is placeholder wording. Confirm the real terms.
* **Prices:** Normal prices (strikethrough) come from the client's notebook: Annual RM 1,200, Couples RM 1,699, Monthly RM 120 + RM 150 registration.
* Equipment renders show the supplier's brand on the machines. Swap for photos of the actual installed equipment when available.

## Motion & accent (Dec 2026 enhancement)

* All animation is CSS + IntersectionObserver: hero load-in and slow background zoom, scroll reveals, image wipe reveals, workout card lift/glow/arrow, animated border on the Annual plan, nav active-section highlight and scroll progress line, animated mobile menu.
* Subtle orange accent token: `ember` in `tailwind.config.ts`.
* Everything respects `prefers-reduced-motion`.
