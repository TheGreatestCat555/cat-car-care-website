# Cat Car Care website

A responsive first-version marketing site for a proposed Sacramento-area mobile automotive detailing business. The visual system, mascot, services, and operational copy are deliberately reversible pending business approval.

## Run locally

```bash
pnpm install
pnpm dev
```

Production checks:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Edit business content

The primary editable source is `src/content.ts`. Update contact details, booking URL, market, hours, service-area wording, services, package status, and FAQ answers there. Do not publish invented information.

Page-level positioning copy and form fields are in `src/App.tsx`. Design tokens, layout, and animation are in `src/styles.css`. The replaceable workshop/mascot concept is isolated in `src/Workshop.tsx`.

Before launch, replace the placeholder origin in `public/robots.txt` and `public/sitemap.xml`, add an approved canonical URL and social preview image, connect the form to an approved secure provider/backend, add approved privacy/terms pages, and confirm all operational content.

## Open decisions

- Final logo, mascot artwork, and brand colors
- Final service/package names, inclusions, pricing, and availability
- Phone, email, booking link, social links, and operating hours
- Service radius and water/power/site requirements
- Timing, weather, cancellation, and other customer policies
- Form provider, data handling, legal copy, analytics, and domain

No analytics, cookies, payments, customer-data storage, or third-party booking services are included.
