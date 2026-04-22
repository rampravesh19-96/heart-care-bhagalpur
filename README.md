# Heart Care – Dr. Pranav Kumar

Static owner-demo website for a private cardiology-focused clinic in Adampur,
Bhagalpur.

## Folder Structure

```txt
heart-care-bhagalpur/
  next.config.ts
  package.json
  public/
    images/
      hero/
        heart-care-main.jpg
      gallery/
        clinic-1.jpg
        clinic-2.jpg
        clinic-3.jpg
  src/
    app/
      about/page.tsx
      contact/page.tsx
      gallery/page.tsx
      services/page.tsx
      globals.css
      layout.tsx
      page.tsx
    components/
      ButtonLink.tsx
      ContactPanel.tsx
      Footer.tsx
      GalleryGrid.tsx
      Header.tsx
      PageHero.tsx
      Section.tsx
      ServiceCard.tsx
      StickyCta.tsx
    content/
      clinic.ts
      cta.ts
      gallery.ts
      navigation.ts
      pageCopy.ts
      services.ts
```

## Run Locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Next.js.

## Build Static Export

```bash
npm run build
```

The project uses `output: "export"` in `next.config.ts`, so the static export is
written to `out/`.

## Where To Edit Content

- Clinic name, location, timings, phone, and optional doctor credentials:
  `src/content/clinic.ts`
- Phone CTA: derived from `src/content/clinic.ts`
- Services and facility cards: `src/content/services.ts`
- Gallery image list and hero image: `src/content/gallery.ts`
- Navigation: `src/content/navigation.ts`
- Page copy: `src/content/pageCopy.ts`
- CTA labels and links: `src/content/cta.ts`

## Where To Update Phone

Edit `phone` and `phoneLabel` in `src/content/clinic.ts`.

If `phone` is blank, call buttons are hidden or replaced with a non-phone CTA.

## Where To Update Exact Address

Edit `addressSignal` and `fullAddress` in `src/content/clinic.ts`.

Use owner-approved wording before final launch. The page components render these
values from config and do not hardcode uncertain address details.

## Where To Update Services

Edit `src/content/services.ts`.

Each service has an `enabled` flag. Set `enabled: false` to remove an
unconfirmed service from the homepage and services page without changing page
code.

## Where To Replace Images

Replace these local files with owner-approved originals:

- `public/images/hero/heart-care-main.jpg`
- `public/images/gallery/clinic-1.jpg`
- `public/images/gallery/clinic-2.jpg`
- `public/images/gallery/clinic-3.jpg`

Then update alt text or titles in `src/content/gallery.ts` if needed.

## Awaiting Owner Confirmation

The following details are intentionally configurable and should be confirmed
before final launch:

- Phone number
- Services/facilities: Consultation, ECG, ECHO, TMT, Holter, Pacemaker support
- Doctor qualifications
- Hospital affiliations
- Any exact years of experience
- Any awards, reviews, or claims of ranking
- Final owner-approved clinic photos
- Final exact address wording
- Current availability of advanced services/facilities

No backend, CMS, database, auth, or API dependency is used for rendering.
