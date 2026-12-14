# Klyora — React storefront prototype

A responsive boutique storefront prototype built with React, TypeScript and Vite. The repository explores a premium retail experience with catalog browsing, product quick views, cart and wishlist interactions, editorial sections, and optional AI-assisted styling flows.

> **Status:** student portfolio / storefront prototype. It is not a verified live commerce deployment. Product data, checkout, shipping, returns, customer accounts, analytics and social integrations must be checked against the target Shopify store before being represented as production features.

## Stack

- React 19 and TypeScript
- Vite 6
- Tailwind CSS
- Shopify Storefront API integration (see `services/shopifyService.ts`)
- Optional Gemini integration currently restricted to local development

## Notable UI areas

- Product browsing, search, category and material filters
- Product quick view and variant selection
- Cart and saved-look / wishlist interactions
- Editorial content, journal, press and trust sections
- Concierge / stylist interface with offline fallback behavior
- Responsive layout and reusable UI components

## Run locally

Requires Node.js and npm.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open the local URL printed by Vite (normally `http://127.0.0.1:3000`).

## Configuration and security

- Never commit `.env`, `.env.local`, API keys, Shopify Admin tokens, Meta access tokens or customer data.
- Values beginning with `VITE_` are browser-visible. Do not put production secrets in them.
- Browser-side Gemini calls are disabled in production until a server-side API proxy is configured.
- Read [SECURITY_GUIDE.md](SECURITY_GUIDE.md) before adding integrations or deploying.
- Do not use real customer data in this prototype.

## Production work still required

- A server-side Gemini proxy with authentication, rate limits and usage controls.
- Verify the Shopify Storefront API configuration and checkout hand-off on the target store.
- Verify account, order, returns, loyalty and customer-data flows against real provider APIs.
- Add automated tests for cart, checkout hand-off, account and integration error states.
- Add a privacy policy and consent review before enabling analytics, pixels or social integrations.
- Run dependency and secret scans before publishing a deployment.

## Useful commands

```bash
npm run dev
npm run build
npm run preview
```

## Repository

- Main application: [`App.tsx`](App.tsx)
- Gemini service: [`services/geminiService.ts`](services/geminiService.ts)
- Shopify integration: [`services/shopifyService.ts`](services/shopifyService.ts)
- Security guidance: [`SECURITY_GUIDE.md`](SECURITY_GUIDE.md)
