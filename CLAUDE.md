# PawNest

Pet care website: services, booking requests, about and contact pages.

@AGENTS.md

## Stack

Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS 4, ESLint. Package manager: npm.

## Commands

- `npm run dev`: dev server at http://localhost:3000
- `npm run build` / `npm start`: production build and serve
- `npm run lint`: ESLint
- `npm run typecheck`: generate route types, then `tsc`

There is no test runner yet. Before calling a change done, run lint, typecheck and build.

## Layout

```
src/
  app/                 routes only: pages, layout, error/loading/not-found, sitemap, robots
    shop/              accessory categories; click one to see its products (no cart)
    services/[slug]/   one page per entry in data/services.ts
    booking/ about/ contact/
  components/
    layout/            Header, Footer
    ui/                Button, BackButton, Container, PageHeader, SectionTitle, Band, Wave
    services/          ServiceCard, ServiceGrid, PackageList
    shop/              ShopBrowser
    home/              Hero, Marquee
    booking/           BookingShowcase (animated panel beside the form)
    three/             PetScene (3D hero carousel; createPetScene.ts is the unused earlier nest scene), WalkScene (booking page), Icon3D (all icons share one WebGL renderer),
                       Diorama (animated scenes defined in scenes.ts, breed markings in breeds.ts), models.ts, kit.ts
                       and figures.ts; plain Three.js, loaded on demand
    motion/            Tilt (3D card hover)
    forms/             BookingForm, ContactForm, Field, FormMessage
  data/                site.ts (business details, nav), services.ts, shop.ts, home.ts
  lib/
    actions/           server actions: booking.ts, contact.ts
    validation.ts      form validation
    storage.ts         saves submissions to .data/*.jsonl
    format.ts          price and date helpers
  types/               shared types
public/images/         static images
```

## Conventions

- Server Components by default; add `"use client"` only for state, effects or event handlers.
- Import with the `@/` alias. Components use named exports, PascalCase file names.
- `params` and `searchParams` are Promises: await them. Type pages with `PageProps<"/route">`.
- Cache Components is on (`next.config.ts`): wrap request-time reads (`searchParams`, `cookies`) in `<Suspense>`; for `new Date()` or random values, either `"use cache"` or `await io()` first.
- Business details and service content live in `src/data/`, never hard-coded in components.
- Style with Tailwind utilities and the colour tokens in `src/app/globals.css` (`brand`, `muted`, `line`, `surface`). The site is light theme only.
- Every server action validates its input on the server; HTML `required` is only a convenience.
- Animations must respect `prefers-reduced-motion` (`motion-safe:` or the media query in `globals.css`).
- Forms need a label per field and visible error text (use `components/forms/Field.tsx`).

## Common tasks

- **Add a service:** add an object to `src/data/services.ts`. The list, detail page, booking options and sitemap update themselves.
- **Add a page:** create `src/app/<route>/page.tsx` with `metadata`, then add it to `navLinks` and `sitemap.ts`.

## Current limits (fix before launch)

- Contact details, prices, currency and time zone are placeholders.
- `storage.ts` writes to local disk, which serverless hosts do not keep. Replace it with a database.
- No email notifications, authentication, payments, availability checks or spam protection.
- `.data/` holds customers' personal details: never commit it.
