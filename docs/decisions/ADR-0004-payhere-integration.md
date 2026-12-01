# ADR-0004 — PayHere Checkout API integration (sandbox first)

- **Status:** Proposed — approved in principle by owner on 2026-12-02; webhook reachability open (DEC-15)
- **Date:** 2026-12-02
- **Traces to:** Brief §5H, RISK-03, RISK-05
- **Source:** https://support.payhere.lk/api-&-mobile-sdk/checkout-api (page updated 2026-09-04), /sandbox-and-testing, /api-&-mobile-sdk/retrieval-api — read 2026-12-02

## Context
- The checkout is a form POST (form-urlencoded) to `https://sandbox.payhere.lk/pay/checkout` (live: `https://www.payhere.lk/pay/checkout`, the `www` is mandatory). Required fields include `merchant_id, return_url, cancel_url, notify_url, first_name, last_name, email, phone, address, city, country, order_id, items, currency (LKR|USD), amount, hash`.
- Request hash: `UPPER(MD5(merchant_id + order_id + amount_2dp + currency + UPPER(MD5(merchant_secret))))`.
- Notify: a server-to-server POST with `merchant_id, order_id, payment_id, payhere_amount, payhere_currency, status_code, md5sig, method, status_message, custom_1/2` (+ masked card fields).
- Notify verification: `md5sig == UPPER(MD5(merchant_id + order_id + payhere_amount + payhere_currency + status_code + UPPER(MD5(merchant_secret))))`.
- Status codes: `2` success, `0` pending, `-1` cancelled, `-2` failed, `-3` charged back.
- `return_url` receives **no** payment status. `notify_url` **cannot be localhost** and must be publicly reachable.
- The merchant secret is issued **per registered domain/app** (Integrations → Add Domain/App, approval up to 24 h).
- The Retrieval API (OAuth client-credentials, 20 req per 10 s) can look up payments by `order_id`.

## Decision
1. Generate the hash only in a server action or route. The secret lives only in server env vars.
2. `/api/payhere/notify` does the following:
   - Verifies the signature in constant time.
   - Checks that merchant id, amount and currency match the order snapshot.
   - Persists every event in `payment_events`.
   - Treats a repeat of the same `(payment_id, status_code)` as an idempotent no-op.
   - Only allows forward state transitions.
   - Performs the order, payment and inventory updates in one DB transaction.
   - Responds 200 quickly and does side effects (email) after commit.
3. Return and cancel pages display server-held status only and poll. They never set "paid".
4. A reconciliation job uses the Retrieval API for orders in `PENDING_PAYMENT` older than N minutes.
5. Order ids sent to PayHere are unique per payment attempt (`VRN-xxxxx-A1`) to avoid ambiguous duplicate order ids.
6. Store no card data. Store only the masked fields PayHere sends, if needed for display.

## Consequences
- Needs a **publicly reachable, stable** notify endpoint for sandbox testing: a tunnel locally, and a staging solution decided under DEC-15.
- **DEC-15 is open until Phase 4/5** (owner, 2026-12-02). Prefer **narrowly scoped access to `/api/payhere/notify` only**. Do not disable all staging protection without a security assessment. Options to assess:
  - a path-scoped protection exception;
  - Vercel's protection-bypass mechanism;
  - a dedicated minimal sandbox alias.

  The assessment must verify signature validation, amount/currency matching, rate limiting, idempotency and event logging.
- The sandbox merchant must register the domain used. Each preview URL is different, so use one stable alias.
- Contract tests use recorded or synthetic notify payloads with valid and invalid signatures.
