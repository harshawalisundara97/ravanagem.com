# RavanaGems

**A gemstone marketplace with USDT escrow settlement.** Buyers purchase laboratory-certified stones from verified sellers, and the marketplace holds every payment in escrow until the buyer confirms the stone has arrived as described.

![RavanaGems home page](project-showcase/screenshots/01-home-hero.png)

> **Status:** working demonstration platform. Every page shows a *"Demo preview — sample listings, no real payments or shipping"* banner. Blockchain custody is not connected yet, so escrow funding is simulated (see [Current limitations](#current-limitations)).

---

## Table of contents

1. [Project overview](#project-overview)
2. [Problem statement](#problem-statement)
3. [Key features](#key-features)
4. [Application workflow](#application-workflow)
5. [Technology stack](#technology-stack)
6. [Architecture overview](#architecture-overview)
7. [Project structure](#project-structure)
8. [Screenshots](#screenshots)
9. [Installation and setup](#installation-and-setup)
10. [Configuration](#configuration)
11. [How to run](#how-to-run)
12. [Testing](#testing)
13. [Current limitations](#current-limitations)
14. [Future improvements](#future-improvements)

---

## Project overview

RavanaGems is a full-stack Next.js application made up of three products that share one design system:

| Product | Audience | Entry point |
|---|---|---|
| **Buyer marketplace** | Collectors, jewellers, traders | `/`, `/explore`, `/gems/[id]`, `/cart`, `/dashboard`, `/wallet`, `/escrow/[id]` |
| **Seller Centre** | Gem dealers, cutters, gem houses | `/sell`, `/seller`, `/seller/gems`, `/signup` (seller KYC) |
| **Admin console** | Marketplace compliance and operations staff | `/admin`, `/admin/verification`, `/admin/disputes/[id]` |

Every trade is denominated in USDT (TRC20, ERC20 or BEP20). It is recorded as an order moving through a five-stage escrow lifecycle and posted to an internal ledger, from which all wallet balances are derived.

## Problem statement

Cross-border gem trading still runs mostly on personal trust and wire transfers:

- Buyers pay up front and have little recourse if a stone's weight, treatment or origin differs from the listing.
- Sellers face slow, expensive international payments and have to prove credibility to buyers they have never met.
- Laboratory reports are easy to misattach to a different stone.

RavanaGems addresses this in three ways:

1. **Escrow:** funds go to the marketplace, not the seller, and are released only after a 72-hour inspection window and buyer confirmation.
2. **Laboratory-linked listings:** each stone carries its lab name, report number and an optional uploaded report.
3. **Verified sellers:** sellers complete identity and business verification (KYC) before they trade.

## Key features

### Buyer marketplace
- **Home page** with a hero carousel, live catalogue statistics, browsing by species (11 gem types), trending stones, a live-auction teaser and a five-step "how a trade works" explainer.
- **Explore catalogue** with filters (gem type, origin, lab-certified, verified seller), sorting (relevance, price, carat, newest) and incremental loading.
- **Gem detail page** with a photo gallery, full gemmological specification table, price per carat, Buy now / Make an offer / Add to cart actions, a seller trust card and a certificate card.
- **Persistent cart.** It stores gem IDs only, and the server re-reads current prices.
- **Checkout** with network selection (TRC20 / ERC20 / BEP20). It creates one order per stone in a single database transaction.
- **Escrow tracker** showing stage progress, an activity log, settlement details, and the funds flow with commission and the seller's net amount.
- **Buyer dashboard and wallet** with balances (available, in escrow, clearing, withdrawn) derived from the ledger.
- Seller profiles, seller plans, certificate verification, a gem assistant (beta), messages, notifications, and about/contact/terms/privacy pages.

### Seller Centre
- **Six-step listing wizard:** gem information, photos and video, laboratory report, pricing and offers, shipping and returns, review and publish. It includes real file uploads and a live buyer preview card.
- **My gems** inventory table, loaded from the database.
- Seller dashboard (sales, action queue, payouts, listing health).
- **Seller KYC onboarding** backed by a pluggable provider (Sumsub, or a mock provider for development).
- Tiered plans that set the platform commission: **Free 5%**, **Pro 3%**, **Business 2%**.

### Admin console
- Overview of GMV, commission, escrow holdings, the escrow ledger and withdrawal approvals.
- Gem verification queue comparing the seller's declared values with the laboratory report.
- Dispute resolution screen showing the claim, evidence, measurements and resolution actions (refund, release, split, second opinion).

### Platform
- Email and password authentication with JWT sessions and **role-based route protection** (buyer / seller / admin) enforced in middleware.
- **Escrow state machine.** Only the correct party may advance each stage, enforced server-side.
- **Ledger-derived balances.** Balances are never stored on a user row.
- **Pluggable file storage** (local disk or S3-compatible) and a **pluggable KYC provider**, each switched with one environment variable.
- Upload validation by type and size: photos 8 MB, videos 60 MB, PDF reports 15 MB.

## Application workflow

```mermaid
flowchart LR
    A[Buyer browses<br/>/explore] --> B[Gem detail<br/>/gems/:id]
    B --> C[Cart<br/>/cart]
    C -->|POST /api/orders| D[Order created<br/>stage: paid]
    D -->|buyer confirms funding| E[funded]
    E -->|seller confirms shipment| F[shipped]
    F -->|buyer confirms delivery| G[delivered<br/>72 h inspection]
    G -->|buyer confirms receipt| H[confirmed<br/>funds released]
    G -.->|problem| X[Dispute<br/>admin resolves]
```

| Transition | Who may perform it | Ledger effect |
|---|---|---|
| Order placed (`paid`) | Buyer | `escrow_hold` (−amount, pending) for the buyer; gem becomes `reserved` |
| `paid → funded` | Buyer (or admin) | `deposit` (+amount, confirmed); hold confirmed |
| `funded → shipped` | Seller (or admin) | none |
| `shipped → delivered` | Buyer (or admin) | none; the 72-hour inspection window opens |
| `delivered → confirmed` | Buyer (or admin) | Seller: `escrow_release` (+gross) and `commission` (−plan rate); gem becomes `sold` |

**Seller listing flow:** register as a seller → complete KYC (`/signup`) → list a gem (`/sell`, with uploads via `/api/upload`) → the listing enters `in_review` → it appears in the public catalogue once it is `live`.

## Technology stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Server Components, Route Handlers, middleware) |
| Language / UI | TypeScript 5, React 19, Tailwind CSS 4, lucide-react, Archivo via `next/font` |
| Client state | Zustand (persisted cart) |
| Database | PostgreSQL with [Drizzle ORM](https://orm.drizzle.team) 0.45, drizzle-kit, postgres.js |
| Authentication | Auth.js / NextAuth v5 (Credentials provider, JWT sessions, Drizzle adapter), bcryptjs |
| File storage | Local filesystem or S3-compatible storage via `@aws-sdk/client-s3` (AWS S3, Cloudflare R2, Backblaze B2) |
| KYC | Sumsub REST API adapter (HMAC-SHA256 signing, webhook verification) or a mock provider |
| Tooling | pnpm, ESLint 9 (`eslint-config-next`), tsx |

## Architecture overview

```
 Browser ──► Next.js middleware (Auth.js, edge-safe config)
               │   protects /admin, /seller, /dashboard, /wallet,
               │   /messages, /notifications, /signup by role
               ▼
 ┌───────────────────────────── Next.js App Router ─────────────────────────────┐
 │ Server Components (pages)          Route Handlers (app/api/*)                │
 │  ├─ lib/queries.ts ───────────┐     ├─ /api/orders            create orders  │
 │  │  read models shaped to     │     ├─ /api/orders/[id]/advance  escrow FSM  │
 │  │  lib/types.ts              │     ├─ /api/gems              publish gem    │
 │  │                            │     ├─ /api/gems/lookup       cart pricing   │
 │ Client Components             │     ├─ /api/upload            media upload   │
 │  ├─ cart (Zustand)            │     ├─ /api/signup            registration   │
 │  ├─ escrow / checkout UI      │     ├─ /api/kyc/*             KYC session,   │
 │  └─ listing wizard            │     │                         status, webhook│
 │                               ▼     └─ /api/auth/[...nextauth]               │
 │                         db/ (Drizzle schema + client)                         │
 └───────────────────────────────┬───────────────────────────┬─────────────────┘
                                 ▼                           ▼
                            PostgreSQL           lib/storage (local | s3)
                                                 lib/kyc     (mock | sumsub)
```

**Main data model** (`web/db/schema.ts`): `users`, `seller_profiles`, `verification_records`, `gems`, `auctions`, `bids`, `offers`, `orders`, `order_activity`, `ledger_entries`, `disputes`, `message_threads`, `messages`, `notifications`, `media_assets`, `kyc_events`. Money is stored as integer minor units (USDT cents). Commission is stored in basis points.

**Data sources:** the home, explore, gem detail, seller profile, cart, orders, escrow, dashboard, wallet and "My gems" screens read PostgreSQL through `lib/queries.ts`. The auction, messages, notifications, verification record, assistant, seller dashboard and admin screens still use the mock catalogue in `lib/data.ts` or inline sample data.

## Project structure

```
ravanagem.com/
├── README.md                      ← this file
├── project-showcase/              ← portfolio screenshots and write-ups
├── asset/
│   ├── design_handoff_ravanagems/ ← original high-fidelity HTML design handoff
│   └── *.jpeg, *.zip              ← reference images and UI mockups
├── .claude/launch.json            ← dev launch configuration
└── web/                           ← the Next.js application
    ├── app/
    │   ├── (marketplace)/         ← buyer-facing pages (home, explore, gems, cart,
    │   │                            escrow, dashboard, wallet, sell, auctions, …)
    │   ├── seller/                ← Seller Centre (dashboard, my gems)
    │   ├── admin/                 ← Admin console (overview, verification, disputes)
    │   ├── api/                   ← route handlers (auth, orders, gems, upload, kyc, signup)
    │   ├── login/ register/ signup/
    │   ├── layout.tsx, globals.css
    ├── components/
    │   ├── marketplace/           ← Header, Footer, GemCard, GemGrid, GemDetailClient, …
    │   ├── seller/ admin/         ← section navigation
    │   └── ui/                    ← Button, Field, FileUpload, Seg, Tag, Toggle, ProgressBar
    ├── db/                        ← schema.ts, index.ts (client), seed.ts
    ├── lib/
    │   ├── queries.ts             ← PostgreSQL read models and wallet/dashboard aggregation
    │   ├── data.ts, types.ts      ← mock catalogue and shared types
    │   ├── cart.ts, format.ts
    │   ├── kyc/                   ← provider interface, mock and Sumsub implementations
    │   └── storage/               ← driver interface, local and S3 implementations
    ├── public/gems/               ← sample gem photography
    ├── auth.ts, auth.config.ts, middleware.ts
    ├── drizzle.config.ts, next.config.ts
    └── .env.example
```

## Screenshots

All screenshots were captured from the running application (production build, seeded local database). More are in [`project-showcase/screenshots/`](project-showcase/screenshots/), and a description of each is in [`project-showcase/PROJECT_OVERVIEW.md`](project-showcase/PROJECT_OVERVIEW.md).

| | |
|---|---|
| **Explore catalogue**<br>![Explore](project-showcase/screenshots/03-explore-catalogue.png) | **Gem detail**<br>![Gem detail](project-showcase/screenshots/04-gem-detail.png) |
| **Escrow order tracker**<br>![Escrow](project-showcase/screenshots/13-escrow-order-tracker.png) | **Buyer dashboard**<br>![Dashboard](project-showcase/screenshots/11-buyer-dashboard.png) |
| **List a gem (wizard)**<br>![Sell](project-showcase/screenshots/07-sell-listing-wizard.png) | **Seller Centre: My gems**<br>![My gems](project-showcase/screenshots/18-seller-my-gems.png) |
| **Admin overview**<br>![Admin](project-showcase/screenshots/21-admin-overview.png) | **Admin verification queue**<br>![Verification](project-showcase/screenshots/22-admin-gem-verification.png) |

## Installation and setup

### Prerequisites

- **Node.js** 20 or newer (tested with 22)
- **pnpm** 11 (`corepack enable` or `npm i -g pnpm`)
- **PostgreSQL** 14 or newer (tested with 16)

### Steps

1. Install dependencies:

   ```bash
   cd web
   pnpm install
   ```

2. Create a database:

   ```bash
   createdb ravanagems
   ```

3. Create `web/.env.local` from the example (see [Configuration](#configuration)):

   ```bash
   cp .env.example .env.local
   ```

4. Create the schema and load the sample catalogue. The drizzle-kit and seed scripts read `DATABASE_URL` from the shell environment, so export it first:

   ```bash
   export DATABASE_URL=postgres://user:password@localhost:5432/ravanagems
   pnpm db:push
   pnpm db:seed
   ```

   The seed creates 3 sellers, 48 gems (including auction lots) and one buyer account.

### Demo accounts created by the seed

All seeded accounts use the password `password123` (local development only).

| Role | Email |
|---|---|
| Buyer | `buyer@ravanagems.test` |
| Seller: Ceylon Rare Stones (verified, Business plan) | `s1@ravanagems.test` |
| Seller: Meridian Gem House (verified, Pro plan) | `s2@ravanagems.test` |
| Seller: Indra Minerals (KYC in progress, Free plan) | `s3@ravanagems.test` |

There is no admin sign-up path. To open the admin console locally, set an existing user's `role` to `admin` in the `users` table.

## Configuration

All settings are environment variables (see `web/.env.example`). `.env*` files are git-ignored, apart from the example.

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `AUTH_SECRET` | Yes | Auth.js signing secret (`npx auth secret` or `openssl rand -base64 32`) |
| `AUTH_TRUST_HOST` | For `next start` outside Vercel | Set to `true` when running a production build locally or behind your own proxy. Without it, Auth.js rejects requests with `UntrustedHost` |
| `STORAGE_DRIVER` | No | `local` (default, writes to `web/public/uploads`) or `s3` |
| `S3_BUCKET`, `S3_REGION`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_ENDPOINT`, `S3_PUBLIC_URL_BASE` | When `STORAGE_DRIVER=s3` | S3-compatible bucket settings (AWS S3, Cloudflare R2, Backblaze B2) |
| `KYC_PROVIDER` | No | `mock` (default; adds simulate-approve/reject buttons) or `sumsub` |
| `SUMSUB_APP_TOKEN`, `SUMSUB_SECRET_KEY`, `SUMSUB_WEBHOOK_SECRET`, `SUMSUB_LEVEL_NAME` | When `KYC_PROVIDER=sumsub` | Sumsub credentials and verification level |

The Sumsub webhook endpoint is `POST /api/kyc/webhook`. It is authenticated by HMAC signature, not by a user session.

## How to run

Development server (hot reload):

```bash
cd web
pnpm dev
```

Production build:

```bash
cd web
pnpm build && pnpm start
```

Open <http://localhost:3000>. Other scripts:

| Script | Purpose |
|---|---|
| `pnpm lint` | ESLint |
| `pnpm db:push` | Apply the Drizzle schema to the database |
| `pnpm db:generate` / `pnpm db:migrate` | Generate and run SQL migrations |
| `pnpm db:studio` | Drizzle Studio database browser |
| `pnpm db:seed` | Load the sample catalogue (run once on an empty database) |

**Try the main flow:** sign in as the buyer → add stones to the cart → place the order → click *I've sent the payment* (simulated funding) → sign in as the seller and *Confirm shipment* on `/escrow/<order id>` → sign in as the buyer again and confirm delivery and receipt → check the seller's `/wallet` for the release and commission entries.

## Testing

There is **no automated test suite** in the repository yet.

Verification carried out for this documentation:

- `pnpm build` completes with TypeScript type-checking and compiles every page and API route.
- The complete purchase and escrow lifecycle was exercised in a browser against a local PostgreSQL database, and the resulting ledger entries were checked.
- `pnpm lint` currently reports 3 errors and 17 warnings. The errors come from React compiler rules in `auctions/[id]/AuctionClient.tsx`, `signup/SignupClient.tsx` and `components/marketplace/CartButton.tsx`, and they do not block the build.

## Current limitations

- **No on-chain custody.** Deposit addresses are simulated (`SIMULATED-<network>-…`), and escrow funding is confirmed manually in the UI. No USDT moves. Withdrawals are disabled.
- **Partly mock-backed screens.** Auctions, messages, notifications, the certificate verification record, the gem assistant, the Seller Centre dashboard and the whole admin console display sample data. Several sidebar items in the Seller Centre and admin console link back to their overview pages.
- **Offers and search.** *Send offer* has no backend handler, and the header search box is not wired.
- **The listing wizard** uploads real media, but it submits preset gem field values rather than the values typed into the form.
- **Integrations.** The Sumsub and S3 adapters are implemented but were not verified without credentials. Only the mock KYC provider and local storage were exercised.
- **Responsive design.** Layouts are desktop-first, and the mobile designs in the handoff are not implemented yet.
- **Sample imagery.** The photos in `web/public/gems/` appear to be third-party images, and one carries a visible watermark. Replace them with licensed or seller-supplied photography before production use.

## Future improvements

- Connect blockchain custody and a chain watcher, so deposits confirm automatically and withdrawals can be enabled.
- Move auctions (bids, proxy bidding, countdown), offers, messaging and notifications onto the existing database tables.
- Connect the admin console and Seller Centre dashboard to live data, and build the remaining sidebar screens (users, listings, withdrawals, commissions, reports).
- Bind the listing wizard's form fields to the publish request and add server-side validation (for example with a schema library).
- Wire up catalogue search and saved searches.
- Add automated tests: unit tests for the escrow state machine and ledger postings, and end-to-end tests for checkout and listing.
- Fix the outstanding lint errors and add CI (lint, type-check, build, tests).
- Implement responsive layouts from the mobile design handoff.
- Generate SQL migrations (`db:generate`) for production deployments instead of using `db:push`.
