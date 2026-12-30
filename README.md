# Rovi Pharmacy — Proposal E-Commerce Site

A Jumia-style marketplace proposal site for **Rovi Pharmaceuticals Ltd (Rovi Pharmacy)**,
High Level, Makurdi, Benue State, Nigeria (13 Iorkyaa Ako Street and 29 Iorkyaa Ako Street /
Rovi Plaza; +234 803 795 2714; open daily 7:00 AM–11:00 PM).

Built with Next.js + TypeScript + Tailwind CSS.

## Features

- Marketplace homepage: promo strip, search header, category sidebar, hero slider,
  Flash Sales with countdown, swipeable product sliders, centred category photo tiles,
  green/mint product sections, hover lift + image zoom on cards.
- 51-product catalogue across 9 categories with real product pack photos, search/filter/sort,
  product pages with Rx badges and per-branch stock, wishlist.
- Cart with promo code `ROVI10` (10% off) and a **₦100 pickup fee on every order**
  (pickup and delivery), shown as its own line in cart/checkout/confirmation totals.
- Checkout: pickup branch/window or home delivery (+₦1,500), prescription details required
  for Rx items, orders held **Awaiting Pharmacy Review** until admin approval.
- QR pickup ticket with unique order code; staff verification page
  ("ORDER VERIFIED – READY FOR COLLECTION" → "COLLECTED", duplicate collection blocked).
- Order tracking, customer account page, admin dashboard (orders, prescription approval,
  consultations, product price/stock editing, low-stock list).
- "Talk to a Pharmacist" consultant: safe non-prescribing chat guidance with red-flag
  escalation + request-a-callback form landing in Admin → Consultations.
- Google Map pinned on 13 Iorkyaa Ako Street, High Level, Makurdi, with directions
  buttons for both branches. About/Contact/FAQ/Privacy/Terms/Returns pages.

## Demo limits (proposal launch)

- Prices, stock levels and the payment step are **demo values** — no real card is charged.
- Cart, orders, consultations and admin edits persist in the browser (`localStorage`).
- A real launch needs: Paystack/Flutterwave keys with server-side verification,
  NAFDAC-registered stock and confirmed prices, a database with real staff accounts,
  and email/SMS notifications.

## Staff passcode

Staff/admin pages check the passcode server-side against the `STAFF_PASSCODE`
environment variable. Set it in Vercel project settings (never commit it).
If unset, a documented demo fallback (`rovi-demo-staff`) is used for local testing only.

## Run locally

```bash
npm install
STAFF_PASSCODE=your-passcode npm run dev
```

## Deploy

Import this repo into Vercel (Next.js preset), set `STAFF_PASSCODE`, and deploy.


## Corrections (30 Dec 2026)

- Product pack photos are static files in `public/products/` (the old `/api/img` serverless route returned chunked responses without Content-Length, which truncated in browsers).
- Product pages fetch live drug label information from the openFDA API (`/api/drug/[slug]`, graceful fallback to local data).
- Icons: Lucide (single minimal icon family) throughout.
- Add to Cart button shows "In Cart (qty) · Add Again"; a sticky Checkout bar stays at the bottom of the screen once the cart has items.
- No doctor's prescription is required at checkout on this proposal site (per client instruction); Rx badges remain as product information only. Demo prices/stock/payment remain labelled; real launch needs Rovi's payment keys, NAFDAC-registered stock/prices, email/SMS and staff accounts.
