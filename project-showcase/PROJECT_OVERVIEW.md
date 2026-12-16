# RavanaGems — Project Overview

## Project name

**RavanaGems** — a gemstone marketplace with USDT escrow settlement.

## Short description

RavanaGems is a full-stack web marketplace for buying and selling laboratory-certified gemstones. Buyers browse and purchase stones from vetted sellers and pay in USDT (a dollar-pegged stablecoin). The marketplace holds each payment in escrow until the buyer confirms the stone has arrived as described. The platform has three parts: a public buyer marketplace, a Seller Centre and an admin/compliance console.

## Project purpose

International gem trading still depends heavily on personal trust and bank wire transfers. A stone can arrive different from the listing, or a payment can leave with no recourse. RavanaGems puts three safeguards around each trade:

1. **Escrow.** Funds never go directly from buyer to seller. They sit in marketplace escrow through a tracked lifecycle (paid → funded → shipped → delivered → confirmed). They are released only when the buyer confirms receipt.
2. **Certificate verification.** Each listing is tied to a laboratory report (for example GIA, GRS, AIGS or NGJA) and a marketplace record that can be checked against it.
3. **Seller verification (KYC).** Sellers go through identity and business verification before they can trade.

## Main features (verified in the source code)

| Area | Feature | Status in this codebase |
|---|---|---|
| Catalogue | Home page with hero carousel, species categories, trending stones, live-auction teaser and "how a trade works" explainer | Live data (PostgreSQL) |
| Catalogue | Explore page with gem-type, origin and trust filters, sorting (relevance, price, carat, newest) and pagination | Live data |
| Catalogue | Gem detail page: photo gallery, full gemmological spec table, seller trust card, certificate card, buyer-protection notice | Live data |
| Catalogue | Public seller profile page | Live data |
| Checkout | Persistent cart (browser storage holds gem IDs only; the server re-reads every price) | Working |
| Checkout | Order placement: one order per stone, seller-plan commission, network choice (TRC20/ERC20/BEP20), single-use deposit address, all in one database transaction | Working (simulated deposit address) |
| Escrow | Escrow tracker with 5 stages, role-based actions (buyer funds/confirms, seller ships, admin can override), activity log, funds-flow breakdown | Working |
| Ledger | Double-entry-style ledger (escrow hold, deposit, release, commission). Wallet balances are always derived from the ledger, never stored | Working |
| Accounts | Registration (buyer or seller), credentials sign-in, JWT sessions, role-based route protection (buyer / seller / admin) | Working |
| Buyer | Buyer dashboard (available balance, in escrow, orders, wallet activity) and wallet page with transaction history | Live data |
| Seller | Six-step "List a gem" wizard with photo, video and lab-report (PDF) upload, and a live buyer preview card | Uploads and publishing work; the published listing uses preset sample field values (see limitations) |
| Seller | Seller Centre: "My gems" inventory table | Live data |
| Seller | Seller Centre dashboard (sales chart, actions, payouts, listing health) | UI with static sample figures |
| KYC | Seller identity verification flow with a pluggable provider: Sumsub adapter (HMAC-signed API and webhook) or a mock provider for development | Working with mock provider; Sumsub not verified (no credentials) |
| Storage | Pluggable file storage: local disk or any S3-compatible bucket (AWS S3, Cloudflare R2, Backblaze B2) | Local driver verified; S3 not verified |
| Trust | Certificate verification record page | UI with static sample record |
| Auctions | Live auction lot page (current bid, countdown, proxy auto-bid, bid history, increment rules, catalogue) | UI with mock data only |
| Messaging | Buyer–seller messages with in-thread offers; notifications centre with preferences | UI with static sample data |
| Admin | Admin console: overview (GMV, commission, escrow, ledger, withdrawal approvals), gem verification queue (declared vs. laboratory comparison), dispute resolution | UI with static sample data |
| Extras | Seller plans and pricing (Free / Pro / Business), gem assistant (beta, assistive image description), about, contact, terms, privacy | Static content |

## Technology stack

- **Framework:** Next.js 16 (App Router, React Server Components, Route Handlers, middleware)
- **UI:** React 19, TypeScript 5, Tailwind CSS 4, lucide-react icons, Archivo typeface (next/font)
- **State:** Zustand (persisted cart)
- **Database:** PostgreSQL, Drizzle ORM 0.45 with drizzle-kit (schema push, seed), postgres.js driver
- **Authentication:** Auth.js / NextAuth v5 (Credentials provider, JWT sessions, Drizzle adapter), bcryptjs password hashing
- **File storage:** local filesystem or S3-compatible object storage (@aws-sdk/client-s3)
- **Identity verification (KYC):** Sumsub REST API adapter with HMAC-SHA256 request signing and webhook verification, plus a mock provider
- **Package manager:** pnpm

## Target users

- **Gem buyers.** Collectors, jewellers and traders who want certified stones with payment protection.
- **Gem sellers.** Cutters, dealers and gem houses (the sample data is centred on Sri Lanka's gem belt) who want to reach international buyers.
- **Marketplace operators.** Compliance and operations staff who verify stones, resolve disputes and approve withdrawals.

## Key selling points

- **Escrow-first design.** Payment protection is built into the data model (a five-stage escrow enum, an activity log and a ledger), not added afterwards.
- **Ledger-derived balances.** Wallets are calculated from transaction history, so any balance can be audited and recomputed.
- **Server-side price authority.** The cart stores only IDs, and prices are always re-read on the server when an order is created.
- **Role-aware workflow.** Only the correct party can advance each escrow stage. The UI hides actions for the wrong party, and the API enforces the rule.
- **Vendor-agnostic integrations.** KYC and file storage each sit behind a single interface and are switched with one environment variable (mock → Sumsub, local → S3/R2).
- **Three products in one design system.** The buyer marketplace, Seller Centre and admin console share a consistent, editorial visual language.

## Screenshots

All screenshots were captured from the application running locally: a production build (`next build` + `next start`) against a seeded local PostgreSQL database, at 1440 × 900 CSS pixels and 2× device scale (2880 px wide PNG). Orders, escrow states and ledger entries visible in screenshots 11–14 and 19 were created by driving the real UI flows (add to cart → place order → confirm funding → seller ships → buyer confirms delivery and receipt).

| File | Screen | Description |
|---|---|---|
| `01-home-hero.png` | Home (first view) | Hero, value proposition, live catalogue statistics |
| `02-home-full-page.png` | Home (full page) | Categories, trending stones, live auction teaser, five-step escrow explainer |
| `03-explore-catalogue.png` | Explore | Filterable, sortable gemstone catalogue |
| `04-gem-detail.png` | Gem detail | Gallery, pricing, buy/offer/cart actions, verified seller card, certificate card |
| `05-certificate-verification.png` | Verify a certificate | Marketplace record matched to a laboratory report *(static sample record)* |
| `06-live-auction.png` | Live auction | Current bid, countdown, bid and proxy auto-bid controls *(mock data)* |
| `07-sell-listing-wizard.png` | Sell a gem | Six-step listing wizard with live buyer preview |
| `08-seller-plans.png` | Seller plans | Free / Pro / Business pricing and a commission comparison table |
| `09-seller-public-profile.png` | Seller profile | Public seller shop with verification record |
| `10-gem-assistant-beta.png` | Gem assistant (beta) | Assistive image description and comparable listings *(static sample output)* |
| `11-buyer-dashboard.png` | Buyer dashboard | Escrow balance, orders by stage, wallet activity (live ledger data) |
| `12-wallet-ledger.png` | Buyer wallet | Balances and transaction history derived from the ledger |
| `13-escrow-order-tracker.png` | Escrow tracker | Order in "Shipped" stage: activity log, settlement and funds flow |
| `14-escrow-completed.png` | Escrow completed | Order released to the seller, with commission shown |
| `15-messages.png` | Messages | Buyer–seller conversation with in-thread offer *(static sample data)* |
| `16-notifications.png` | Notifications | Notification feed and delivery preferences *(static sample data)* |
| `17-seller-centre-dashboard.png` | Seller Centre dashboard | Sales chart, action queue, payouts *(static sample figures)* |
| `18-seller-my-gems.png` | Seller Centre: My gems | Seller's inventory from the database |
| `19-seller-wallet-ledger.png` | Seller wallet | Escrow release and commission lines after a completed sale |
| `20-seller-kyc-onboarding.png` | Seller verification | KYC onboarding steps and identity form *(form fields are hard-coded fictional placeholders)* |
| `21-admin-overview.png` | Admin console overview | GMV, commission, escrow ledger, withdrawal approvals *(static sample data)* |
| `22-admin-gem-verification.png` | Admin verification queue | Declared vs. laboratory-report comparison *(static sample data)* |
| `23-admin-dispute-resolution.png` | Admin dispute resolution | Claim, evidence, measurements, resolution options *(static sample data)* |

## Limitations and incomplete features

The application presents itself as a demo: every page shows a "Demo preview — sample listings, no real payments or shipping" banner. Specifically:

- **No real blockchain custody.** Deposit addresses are generated locally (`SIMULATED-TRC20-…`), and escrow funding is confirmed by a button that stands in for a chain watcher. No USDT moves on-chain (the code calls this the future "Phase B3").
- **Withdrawals are disabled** until custody is connected.
- **Mock-data screens.** The auction, messages, notifications, verify-certificate, gem assistant, Seller Centre dashboard and all admin console pages render hard-coded sample data. They are not yet wired to the database. Several Seller Centre and admin sidebar items link back to their overview pages.
- **Offers are not persisted.** "Make an offer → Send offer" has no backend handler, and the header search box is not wired.
- **The listing wizard publishes preset sample values.** It uploads the seller's real photos, video and lab report, but the gem fields sent to the API are preset in the client code, not read from the form inputs.
- **External integrations were not verified.** The Sumsub KYC and S3 storage adapters exist, but there were no credentials to test them. Only the mock KYC provider and local storage were exercised.
- **No automated tests** are present in the repository. `pnpm lint` reports 3 errors and 17 warnings (React compiler rules; the production build passes).
- **Desktop-first layouts.** Pages use fixed multi-column grids, and a responsive mobile build is not implemented.
- **Images.** The sample gem photos in `web/public/gems/` appear to be third-party images, and one (`gem-07.jpg`) carries a visible third-party watermark. It is visible in screenshots 02 and 09. Confirm the image rights before publishing these screenshots, or recapture them with licensed photography.
