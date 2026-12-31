# Specialty Food E-Commerce Storefront

Mobile-first, RTL/LTR multilingual (`fa`, `en`, `ar`) TypeScript + Vite + React storefront built for long-shelf-life Iranian specialty foods (saffron, olive oil, pistachios, dates, almonds) with:

- **3 custom pack sizes per product** with automatic unit-price comparison
- **Gifting bundles** with recipient message support
- **Subscription / scheduled reorder cadence** options
- **Harvest Editorial design system** (warm ivory, olive-charcoal, saffron gold, terracotta)
- **GitHub Actions CI/CD** ready for Cloudflare Pages deployment
- **Server-side payment verification contract** (`server/payment-verify.example.ts`) for ZarinPal/IDPay-style PSPs

## Quick Start

```bash
npm install
npm run dev
```

## Build

```bash
npm run typecheck
npm run build
```

## Deployment Secrets (GitHub Actions)

Add these secrets in your GitHub repository settings under **Settings > Secrets and variables > Actions**:
- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_PROJECT_NAME`
