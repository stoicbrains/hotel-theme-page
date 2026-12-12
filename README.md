# Saltwood House: hotel landing template

Next.js (App Router), Tailwind v4, Lenis smooth scroll, Motion parallax.

```bash
npm install
npm run dev
```

## Where things live

| Change | File |
| --- | --- |
| Colors, fonts, type scale, spacing, motion | `src/app/globals.css` (`@theme` block) |
| JS motion easings (mirror of CSS tokens) | `src/lib/motion.ts` |
| Hotel name, copy, images, rooms, **all booking links** | `src/config/site.ts` |
| Smooth scroll settings | `src/components/motion/SmoothScroll.tsx` |
| Parallax primitives (`ParallaxImage`, `Parallax`) | `src/components/motion/Parallax.tsx` |

Tokens become utilities automatically: `bg-paper`, `text-ink`, `font-display`,
`text-display-xl`, `py-section`, `max-w-copy`, `ease-out-expo` and so on.
Tailwind's default palette is switched off, so only token colors exist.

## Booking

- `booking.engineUrl`: booking bar submits here as `?checkin=&checkout=&guests=` in a new tab.
- `booking.channels`: direct plus OTA buttons (Airbnb, Booking.com, Expedia).
- `rooms[].bookingUrl`: per-room "Book" buttons.

## Pages

`/` home · `/about` · `/contact`. The contact form is a mock: wire `onSubmit` in
`src/components/sections/ContactForm.tsx` to your backend.

Images are Unsplash placeholders. Swap them in `site.ts` and update
`images.remotePatterns` in `next.config.ts` if you change the host.
