# NexGen Arcade

A digital game store built as a Final Year Project (BSSE, University of Central Punjab).
Players buy or claim games, developers publish them, and admins moderate the catalogue and confirm payments.

**Stack:** Next.js 14 (App Router) · MongoDB + Mongoose · Tailwind CSS · Stripe Checkout

## Features

| Role | What they can do |
| --- | --- |
| Player | Browse and search the store, wishlist, cart, checkout by card (Stripe) or EasyPaisa / JazzCash, claim free games, library, order history, profile and password |
| Developer | Upload games, edit or delete their own games (edits go back to review), see copies sold and earnings |
| Admin | Approve / reject / feature games, confirm or reject wallet payments, revenue report with PDF export |

## Running locally

```bash
npm install
cp .env.local.example .env.local   # then fill in MONGODB_URI and SESSION_SECRET
npm run seed                        # optional: adds 8 sample games
npm run dev
```

Open http://localhost:3000.

### Environment variables

| Variable | Required | Notes |
| --- | --- | --- |
| `MONGODB_URI` | yes | Local MongoDB or Atlas |
| `SESSION_SECRET` | yes in production | Signs login cookies. `openssl rand -base64 32` |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | for admin access | The admin account lives in env, not the database |
| `DEMO_MODE` | no | `true` shows one-click Player / Developer / Admin demo logins on the sign-in page |
| `PROMO_CODES` | no | `CODE:percent` pairs, default `NEXGEN20:20` |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | for card payments | Webhook endpoint: `/api/webhook`, event `checkout.session.completed` |
| `NEXT_PUBLIC_EASYPAISA_ACCOUNT`, `NEXT_PUBLIC_JAZZCASH_ACCOUNT` | no | Wallet numbers shown at checkout |

## How payments work

- **Card:** the server creates a Stripe Checkout session from the cart (prices read from the database, never the browser).
  Orders are marked paid when Stripe redirects back to `/checkout/success` or when the webhook fires.
- **EasyPaisa / JazzCash:** the buyer sends money to the wallet and submits the transaction ID. The order waits
  under *Admin → Payments* until an admin confirms it; then the game appears in the buyer's library.
- **Free games / 100% promo:** fulfilled immediately.

The platform keeps 20% of each sale (`PLATFORM_FEE` in `lib/constants.js`).

## Project layout

```
app/            pages (App Router) and API routes under app/api
components/     UI: layout, games, home sections, forms
lib/            auth (signed cookies), API helpers, queries, client contexts
models/         Mongoose schemas: User, Game, Cart, Favorite, Order
middleware.js   protects /account, /library, /cart, /dashboard, /admin …
scripts/seed.mjs
```

## Security notes

- Passwords are hashed with bcrypt. Accounts created before hashing was added are upgraded on their next login.
- Sessions are HMAC-signed cookies (`lib/auth.js`), so a user can't edit their own role.
- Every API route checks the session and ownership (users can only touch their own cart, wishlist, orders and games).

## Artwork

The logo, favicon and the cover images in `public/` are original vector artwork made for this project with Claude (Anthropic) in December 2026.
Fonts: Manrope and Big Shoulders Display (SIL OFL 1.1). Icons: react-icons (MIT).
