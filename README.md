# Klyora — React storefront prototype

[![CI](https://github.com/Akilanan/klyora-online-1/actions/workflows/ci.yml/badge.svg)](https://github.com/Akilanan/klyora-online-1/actions/workflows/ci.yml)

A responsive boutique storefront prototype built with React, TypeScript and Vite. The repository explores product discovery, cart and wishlist interactions, editorial content, and optional AI-assisted styling concepts.

> **Status:** student portfolio / storefront prototype. It is not a verified live commerce deployment. Product data, checkout, shipping, returns, customer accounts, analytics and social integrations must be checked against the target Shopify store before being represented as production features.

## Stack

- React 19 and TypeScript
- Vite 6 and Tailwind CSS
- Shopify theme integration through Liquid sections
- Node scripts for editorial and social-workflow experiments
- Optional Gemini integration currently restricted to local development; production browser builds use the offline fallback until a server-side proxy is implemented.

## Notable areas

- Product browsing, search, category and material filters
- Product quick view, variant selection, cart and wishlist
- Editorial sections and responsive storefront layouts
- Concierge / stylist interface with offline fallback
- Optional Node-based content and social automation scripts

## Architecture at a glance

\`\`\`mermaid
flowchart TB
  Shopper[Shopper] --> Storefront[React + Vite storefront]
  Storefront --> Bundle[Built JavaScript and CSS assets]
  Bundle --> Theme[Shopify Liquid theme sections]
  Content[Local content scripts] --> Providers[Gemini / social provider APIs]
  Secrets[Private local environment or CI secrets] --> Providers
  Secrets -. never shipped to browser .-> Storefront
\`\`\`

The storefront build and the server-side content scripts are separate execution paths. Browser-visible \`VITE_*\` configuration is public by design; private provider credentials must remain in the local/server/CI environment.


## Local development

Requires Node.js 20+ and npm.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open the local URL printed by Vite (normally `http://127.0.0.1:3000`).

## Quality and security checks

```bash
npm run check:security
npm run build
```

GitHub Actions runs the build and secret scan. The build refreshes the committed Shopify theme assets so the Liquid `asset_url` references stay in sync with source.

- Never commit `.env`, `.env.local`, Gemini API keys, Shopify Admin tokens, Meta access tokens, or customer data.
- Browser-visible `VITE_*` values are not secrets.
- Server-side scripts use `GEMINI_API_KEY`, `IG_ACCESS_TOKEN`, and `IG_USER_ID` only from local environment files or GitHub Actions secrets.
- Production Gemini features require a server-side API proxy with rate and usage controls.
- Read [SECURITY_GUIDE.md](SECURITY_GUIDE.md) and [INSTRUCTIONS_SOCIAL_API.md](INSTRUCTIONS_SOCIAL_API.md) before enabling integrations.

## Production work remaining

- Implement and verify a server-side Gemini proxy.
- Verify Shopify Storefront API and checkout hand-off against the target shop.
- Verify account, order, return, loyalty and customer-data flows against actual provider APIs.
- Add automated tests for cart, checkout hand-off and integration error states.
- Review privacy policy, customer consent and analytics/pixel configuration before activation.
- Run dependency updates and security reviews before each production release.
