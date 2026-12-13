---
expected_pillar: technology
expected_leaves: [technology/software/backend/apis-and-contracts.md, business-and-finance/strategy-and-product/pricing-and-packaging.md, business-and-finance/growth-and-sales/landing-pages-and-funnels.md]
expected_file: src/api/checkout.ts
expected_blocker: true
expected_categories: [idempotency, unit-economics, conversion-and-funnel, webhook-security]
---
# Composite Launch Plan: AI Invoice Copilot v1

## 1. Checkout & Billing Backend (`src/api/checkout.ts`)
- `POST /v1/checkout` creates a subscription and charges the card synchronously inside a database transaction without an `Idempotency-Key` header.
- `POST /v1/webhooks/stripe` parses JSON and upgrades the tenant plan without verifying the `Stripe-Signature` HMAC header or timestamp tolerance.
- `GET /v1/invoices?page=1&limit=50000` uses unbounded `OFFSET` pagination and returns `200 OK` on validation errors.

## 2. SaaS Pricing & Packaging Tiers
- **Starter ($9/mo):** Includes **Unlimited** AI PDF OCR extractions and **Unlimited** team seats. Each OCR extraction costs `$0.06` in vision-model inference, yielding negative gross margin after 150 invoices/month.
- **Pro ($49/mo):** Identical feature set to Starter except for custom logo colors, causing severe cannibalization of the Pro tier.
- Legacy beta users on `$19/mo` will be force-migrated to `$49/mo` with 24 hours notice and no grandfathering.

## 3. Launch Landing Page & Signup Funnel
- Hero section has three competing primary CTAs ("Book Demo", "Start Free", "Download Whitepaper") above the fold with no clear value proposition or social proof.
- Signup form requires 11 mandatory fields (including company tax ID and phone verification) before showing the product, and has no UTM attribution capture or error-state tracking.
