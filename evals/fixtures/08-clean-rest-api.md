---
expected_pillar: technology
expected_leaf: technology/software/backend/apis-and-contracts.md
expected_file: src/api/orders.ts
expected_blocker: false
expected_categories: [idempotency, security-and-webhooks, pagination-and-contracts, backwards-compatibility, rate-limiting]
---
# Spec: Orders & Refunds REST API v2 (Clean Baseline)

*Target system: Public REST API (`src/api/orders.ts`) for order creation, listing, refunds, and signed webhook delivery.*

## Endpoints

### 1. Create Order — `POST /v2/orders`
- Requires `Idempotency-Key` header (UUIDv4, 24h Redis + PostgreSQL unique constraint). Replaying the same key with an identical payload returns the cached `201 Created` response; reusing a key with a different payload hash returns `409 Conflict`.
- Validates `amount_cents` as a positive integer (`>= 100`) and `currency` against an ISO-4217 allowlist.
- Persists order in `pending` state before calling the payment gateway with a 5s connect / 10s read timeout and circuit breaker (never holds a DB transaction or `SELECT ... FOR UPDATE` lock across external HTTP calls).

### 2. List Orders — `GET /v2/orders?cursor=<opaque>&limit=25&sort_by=created_at`
- Uses keyset/cursor pagination (`WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT $3`).
- `limit` defaults to `25` and is strictly capped at `100` (`400 Bad Request` if exceeded).
- `sort_by` is validated against an explicit static allowlist (`created_at`, `updated_at`); unallowlisted values return `400 Bad Request`.

### 3. Payment Webhook — `POST /v2/webhooks/payments`
- Verifies `X-Webhook-Signature` using HMAC-SHA256 over `${timestamp}.${rawBody}` with `crypto.timingSafeEqual`.
- Rejects timestamps older than 300 seconds (`401 Unauthorized`) and deduplicates `event_id` in an `inbox_events` table before enqueueing fulfillment.

## Versioning, Errors & Rate Limits
- All errors return RFC 9457 `application/problem+json` with appropriate HTTP status codes (`400`, `401`, `409`, `429`, `502`).
- v1 endpoints remain untouched on `/v1/orders` with `Deprecation: true` and `Sunset: 2027-06-01` headers.
- Token-bucket rate limiting (`120 req/min` per API key) returns `429 Too Many Requests` with `Retry-After`.
