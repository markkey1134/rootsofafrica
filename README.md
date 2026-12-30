# Roots of Africa Tours

React, TypeScript, and Vite website for Roots of Africa Tours. Tour content and prices are in `src/data/tours.ts`.

## Local development

Use Node 22.18 or newer (the Node test runner loads TypeScript directly).

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

## Checks

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

Booking tests cover calendar dates across time zones, daylight saving changes, impossible dates, standard/custom requests, and WhatsApp message encoding. Browser checks should cover desktop and mobile submission, including invalid email and past-date rejection. Do not send sample requests to the business.

## Booking and contact requests

Visitors review their request on the site and choose **Continue in WhatsApp**. They must tap **Send in WhatsApp** to deliver it. An email fallback is also available. The website does not send messages automatically, store customer details on a server, take payments, or confirm reservations.

The existing booking number is `231888351388`; request and date helpers are in `src/lib/booking.ts`. Keep public contact links consistent if the business changes its contact details.

## Cloudflare deployment

`wrangler.jsonc` prepares this Vite app for Cloudflare Workers Static Assets. It serves the generated `dist` directory without a backend. Existing hash URLs such as `/#/book?tour=monrovia` are retained. See the [Cloudflare Static Assets documentation](https://developers.cloudflare.com/workers/static-assets/).

With Wrangler installed:

```sh
VITE_DISABLE_VERCEL_ANALYTICS=true npm run build
wrangler deploy --dry-run
wrangler login
wrangler whoami
wrangler deploy
```

Confirm the intended Cloudflare account before deploying. The configuration has no production domain routes, so deployment alone does not move the live domain. Review the returned preview URL, including homepage, tour details, gallery, standard/custom booking, contact form, and WhatsApp/email handoff.

Before moving `rootsofafricatours.com`:

1. Obtain domain/DNS access and confirm the current hosting configuration with the owner.
2. Save the current DNS records and deployment for rollback. Preserve email and verification records.
3. Confirm the WhatsApp destination, tour prices, and actual delivery of a business-approved request with Windell.
4. Attach the apex and `www` domains in Cloudflare, establish the preferred redirect, and check HTTPS and booking links before retiring the previous host.

Vercel Analytics stays enabled for existing builds; the Cloudflare build command above disables it. No credentials or private handoff messages belong in this repository.
