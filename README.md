# Curry Points POS

Phase 1 skeleton: real Supabase schema, real POS billing flow, real Realtime
KDS. Not a mockup — every button here writes to Postgres.

## Setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor.
3. Insert your outlet + a category + a few products (or build the `/admin/menu`
   screen — not included in this pass).
4. Copy `.env.local.example` to `.env.local` and fill in your project URL + anon key.
5. `npm install`
6. `npm run dev`

## What's real in this pass

- `app/pos` — menu grid pulled from Supabase, cart, "Send KOT" writes an
  `orders` row + `order_items` rows.
- `app/kds` — subscribes to Postgres changes on `order_items` via Supabase
  Realtime. Tapping a ticket advances it pending -> cooking -> ready -> served.
- `app/orders/[id]/bill` — computes the GST breakup from the actual order
  items, records a row in `bills`, records the payment (cash/card/upi/wallet)
  in `payments`, and closes the order.
- `app/login` + `middleware.ts` — Supabase auth session on every request.
  `/pos`, `/kds`, `/orders`, `/dashboard` require any active login;
  `/admin/*` requires role owner/admin/manager, checked server-side in
  middleware, not just hidden in the UI.
- `app/admin/menu` — add categories, add dishes with their own CGST/SGST
  rates, enable/disable without touching SQL.
- `lib/gst.ts` — the CGST/SGST split math, per-line rates (so a 5% item and
  a 12% item price correctly on the same bill).
- `supabase/schema.sql` — full Phase 1 schema with outlet-scoped RLS on
  orders, products, and payments; `profiles` row per staff login with role.

## First-time setup after seeding the schema

1. In Supabase Auth, create your first user (owner).
2. Insert one row into `outlets`, then a matching row into `profiles` for
   that user with `role = 'owner'` and the outlet's id.
3. Log in at `/login` — you'll land on `/pos`. Go to `/admin/menu` to add
   your first category and dishes.

## What's stubbed / next

- Signup / staff-invite flow — right now staff accounts are created directly
  in Supabase Auth plus a matching `profiles` row.
- Offline queue (IndexedDB) for POS when the connection drops.
- Split/partial bills, discounts, coupons.
- Product hard-delete is blocked once a product has past orders (FK
  constraint) — it auto-falls-back to disabling instead, which is the
  correct behavior for real billing history.

## Fixed since the last pass

- `lib/gst.ts` had been edited to drop GST math entirely (only returned
  `subtotal`/`grandTotal`), while `bills.cgst_total`/`sgst_total` are
  `not null` columns — every order was failing at the bill-insert step,
  right after the KOT had already gone to the kitchen. Restored correct
  per-line CGST/SGST calculation.
- `/login` used `useSearchParams()` without a Suspense boundary, which
  fails a Next 15 production build outright. Wrapped it — this was
  blocking deployment entirely.
- `/orders/[id]/bill` used `.single()` on the bill lookup, which throws
  on a missing row (e.g. a stale link) instead of showing a real
  "not found" state. Now uses `.maybeSingle()` with proper handling.
- Menu admin (`/admin/menu`) — added inline edit (name/price/GST) and
  delete for dishes and categories. Deleting a product that already has
  order history is blocked by the DB and falls back to disabling it,
  since the historical order/bill rows still need it to exist.
- `lib/supabase/middleware.ts` had implicit-`any` TypeScript errors on
  the cookie handlers — typed them properly.
- KDS now merges Realtime updates into local state instead of refetching
  the entire ticket list on every single event.

Each of these is additive on the current schema — nothing above needs a
rewrite to add them.
