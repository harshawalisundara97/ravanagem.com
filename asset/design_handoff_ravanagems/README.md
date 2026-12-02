# Handoff: RavanaGems — gemstone marketplace with USDT escrow

## Overview

RavanaGems is a global gemstone marketplace. Buyers browse verified stones, pay in USDT, and the marketplace holds the funds in escrow until the stone is received and confirmed. Sellers list stones with laboratory reports, run auctions, and withdraw to their own wallet. Admins verify high-value stones, resolve disputes, and approve withdrawals.

This bundle covers **21 desktop screens** and **11 mobile screens** across three products that share one visual system:

- **Buyer marketplace** — public chrome (top bar, header, footer)
- **Seller Centre** — dark app bar, sidebar, no public footer
- **Admin console** — red app bar, sidebar, no public footer

## About the design files

The files in this bundle are **design references created in HTML** — prototypes showing intended look and behaviour, not production code to copy directly.

`RavanaGems.dc.html` is a single-file prototype written in a bespoke template runtime (`support.js`). Do not port that runtime. **Recreate these designs in the target codebase's existing environment** (React, Next.js, Vue, SwiftUI, native — whatever the project already uses), following its established routing, state, and component patterns. If no environment exists yet, pick the framework that fits the product and implement there.

The HTML is authoritative for **layout, measurements, colour, type, copy, and interaction** — read it for exact values. It is not authoritative for architecture.

## Fidelity

**High-fidelity.** Final colours, typography, spacing, borders, and copy. Recreate pixel-accurately using the codebase's existing libraries. Every value in this README is taken from the prototype.

Two things are deliberately incomplete and should be built out properly in code:

- Mobile screens are **static frames** (390 × 800 phone mockups shown side by side). They document the mobile layout; they are not a working responsive build. Implement real responsive behaviour.
- Several admin sidebar items (Users, Sellers, Listings, Escrow, Withdrawals, Commissions, Reports) currently route to the Admin overview. They need their own screens; specs for them are not in this bundle.

---

## Design system

The design is built on **Modernist**, a flat architectural system. The full token sheet is bundled at `_ds/modernist-26d2bedc-8b74-4f37-ad22-877da9fbf274/styles.css` — read it directly; it is the source of truth.

Principles that must survive the port:

- **Zero border radius, everywhere.** `--radius-md` is `0` on purpose. Never round a corner.
- **Rules do the organising.** 2px dividers between major sections, 1px between rows and cells. Do not replace rules with whitespace or soften them to hairlines.
- **Everything flush left**, including labels inside wide buttons. Never centre a button label or a heading.
- **One accent, used sparingly.** Red `#ec3013` for the primary action, live/urgent states, and small emphasis. The single place red runs as a field is the poster statement (home CTA band, plans CTA band).
- **Photographs print black and white** by default (`grayscale(1) contrast(1.08)`). The prototype has a Colour photos toggle because gems are an arguable exception — decide this with the client. Default in code should match whatever they choose.
- **No emoji. No gradients** other than the caption scrim over photos.

### Colour tokens

| Token | Value | Use |
| --- | --- | --- |
| `--color-bg` | `#f3f2f2` | Page ground |
| `--color-text` | `#201e1d` | Ink; also the Seller Centre app bar and phone bezel |
| `--color-accent` | `#ec3013` | Primary action, live states, admin app bar |
| `--color-accent-700` | darker accent step | Accent-coloured body text (accent on ground is only 3:1 — not safe for paragraph text) |
| `--color-surface` | light neutral | Inset note blocks, chat bubbles, input fills |
| `--color-divider` | | All rules |
| `--color-neutral-200 … 900` | | Placeholder plates, disabled type, progress track |

Tinted accent backgrounds use `color-mix(in srgb, var(--color-accent) 7–8%, transparent)` — used on the selected row in the verification queue, the active conversation in Messages, and the safety note in a chat thread.

### Typography

Archivo throughout, loaded as `--font-heading` and `--font-body` (same family, different roles).

| Role | Size | Weight | Tracking | Notes |
| --- | --- | --- | --- | --- |
| Hero display | 70px | 800 | −0.03em | line-height 0.96, max 11ch |
| Poster statement | 56px / 48px | 800 | −0.03em | line-height 0.98, on accent field |
| Page H1 | 34px | 800 | −0.025em | Every screen title |
| Section H2 | 32px | 800 | −0.02em | |
| Product title (detail) | 38px | 800 | −0.025em | line-height 1.02 |
| Card title | 15–16px | 800 | — | line-height 1.15 |
| Section label | 12px | 800 | 0.14em | UPPERCASE — the workhorse label |
| Micro label | 10.5px | 600 | 0.12em | UPPERCASE, opacity 0.6 |
| Body | 13–13.5px | 400 | — | line-height 1.55–1.65 |
| Metric number | 26–44px | 800 | −0.02em | |
| Button label | 13–14.5px | 800 | 0.04em | UPPERCASE, flush left |

Copy is British English (`colour`, `centre`, `laboratory`, `organising`). Keep it.

### Spacing

Section padding `24–32px` horizontal on desktop, `16px` on mobile. Card body padding `14–16px`. Table cell padding comes from `.table`. Grid gaps `8–16px` inside a card, `26–36px` between columns of a two-column screen. Use the `--space-*` scale.

### Reusable component classes

From the bundled stylesheet — use these rather than reinventing: `.btn` (`.btn-primary`, `.btn-secondary`, `.btn-ghost`, `.btn-icon`, `.btn-block`), `.tag` (`.tag-accent`, `.tag-neutral`, `.tag-outline`), `.field` + `label` + `.input`, `.radio` + `.dot`, `.seg` + `.seg-opt`, `.card`, `.nav`, `.table`, `.dialog`, `.hr`, `.grayscale`.

Interaction states are built into the stylesheet: hover tints and pressed states from the accent ramp, `:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 2px; }`, accent-tinted `::selection`, 45% opacity when disabled. Do not restyle them per screen, and never leave the browser's default blue focus ring.

### Icons

Lucide, stroke-width 2 (2.4–3 for the small shield and check marks). Icons used: search, shopping-cart, user, shield-check, check, arrow-right.

---

## Repeated patterns

Define these once in code; they recur across many screens.

**Gem card.** Square photo plate, then a 14–16px padded column with `gap: 6px`: title (16px/800), spec line (`{ct} ct · {origin} · {cut}`, 12px, opacity .6), price (`{price}` 18–19px/800 + `USDT` 11px/0.1em tracking at opacity .55), seller line with the shield icon (11.5px, opacity .7). Cards sit in a CSS grid with 1px right and bottom dividers — the grid lines *are* the card borders. The whole card is a `<button>`.

**Photo plate.** `background: linear-gradient(to top, rgba(32,30,29,.55) 0%, rgba(32,30,29,.12) 26%, rgba(32,30,29,0) 48%), #2d2b2b url(...) center/cover no-repeat`. The scrim keeps bottom-left captions readable. Grayscale mode applies `filter: grayscale(1) contrast(1.08)` to the plate.

**Caption chip on a photo.** Solid `--color-bg` block, `--color-text` ink, 10px/0.1em uppercase, 600, `padding: 3px 7px`. Never white text directly on a photo — these stones are shot on light grounds.

**Metric strip.** Equal-width grid, 1px vertical dividers, 2px rules above and below. Each cell: micro label, then a 26–30px/800 number, then an 11px sub-note at opacity .5. The one number that matters is accent-coloured.

**Inset note.** `background: var(--color-surface)`, `padding: 14–15px`, 12.5px body at line-height 1.6. Used for policy and consequence text ("Confirming receipt releases 2,850 USDT and cannot be undone").

**Progress bar.** 6px track in `--color-surface`, accent fill, no radius.

**Toggle.** 34 × 18px block, accent when on / `--color-neutral-400` when off, with a 14 × 14px `--color-bg` knob inset 2px. Square.

**Phone frame.** 390 × 800, `--color-text` bezel with 10px padding, `--color-bg` screen. Inside: fake status bar (`9:41` / `USDT ▮▮▮`, 11px/600), content, and a 5-item bottom tab bar (9.5px uppercase, active item accent + 600). All touch targets ≥ 44px; primary mobile buttons are `padding: 16px 14px`.

---

## Screens

### Buyer marketplace

Shared chrome: a trust strip (dark, 10.5px uppercase, three claims), then a sticky header at `top: 41px` (wordmark, 5-item nav, search field, Account, red cart button with count), and a 4-column footer. The trust strip, header, and footer are **suppressed** on Seller Centre, My gems, Admin, Verification queue, Disputes, and Sign up.

**1. Home** — Two-column hero: left is the display headline + 46ch subhead + two buttons; right is a photo carousel that advances every 3s with a `translateX` transition (0.8s `cubic-bezier(.4,0,.2,1)`), tick indicators top-right, and a caption bar bottom that names the current stone and lot. Then a 4-cell stat strip; an 11-category grid (6 across, photo tile + name + count); a 4-up trending grid; a live-auction split (pulsing dot, countdown, three metrics, two buttons, full-bleed photo right); a 5-step "how a trade works" strip; and a red poster CTA.

**2. Explore** — 250px filter sidebar + results. Filters: gem-type checkboxes with counts, price min/max with a two-handle track, carat range, origin tag chips, treatment radios, and two trust checkboxes. Header shows the parsed natural-language query and a live result count. 4-up card grid, then "Load 24 more". Type and certified filters actually filter in the prototype.

**3. Gem detail** — Breadcrumb, then a 1.15/0.85 split. Left: 4:3 hero photo with a certification badge and a lighting caption, a 6-thumbnail strip (first outlined in accent, plus Video and Cert slots), and a 9-row specification table. Right: lot label, 38px title, price block (44px number, per-carat and offer floor right-aligned), three stacked actions, a collapsible offer/negotiation panel showing the counter-offer ladder, a seller card with three verification lines, a QR certificate card, and a buyer-protection note.

**4. Seller profile** — 150px cover photo, 96px avatar overlapping by −58px with a 4px `--color-bg` outline, name + VERIFIED tag, bio, Follow/Message. Right rail lists five dated verification records. Then a 4-cell stat strip, a tab row (ALL GEMS 146 / SAPPHIRE 88 / …, active tab accent with a 2px underline), a 4-up gem grid, and three reviews in equal columns.

**5. Cart & USDT checkout** — Cart lines left (88px thumb, title, spec, seller, Remove / Save for later, right-aligned price), shipping form, insured-courier radios. 420px summary rail right with a three-state payment flow:
1. *Review* — totals, PAY WITH USDT, escrow explainer.
2. *Pending* — accent-bordered panel: 14:32 countdown, QR, exact amount, single-use TRC20 address, network warning, "I've sent the payment".
3. *Done* — check icon, confirmation count, tx hash, "Track this order".

Network is a three-way segmented control (TRC20 / ERC20 / BEP20).

**6. Escrow tracking** — Order header with the amount held, right-aligned. A 5-step progress strip (6px bar per step: accent = done, neutral-400 = current, neutral-200 = future). Activity log (timestamp / event / uppercase tag) that grows as the stage advances. Primary CTA text changes per stage: MARK AS PAID → CONFIRM FUNDING → CONFIRM SHIPMENT → CONFIRM RECEIPT → RESTART DEMO. Plus OPEN A DISPUTE and MESSAGE SELLER. Right rail: shipment table and a funds-flow breakdown showing the 5% commission split.

**7. Sell a gem (6-step wizard)** — Three columns: 250px step rail, form, 330px live buyer preview with a completeness percentage and progress bar. Steps: Gem information (9 fields) → Photographs & video (5 tiles, 3 filled, 2 dashed drop targets) → Laboratory report (lab, report number, uploaded PDF) → Pricing & offers (asking price, minimum offer, offers on/off, featured placement, net-payout maths) → Shipping & returns → Review & publish (accent-bordered summary + table + PUBLISH GEM). Footer: BACK / CONTINUE / SAVE DRAFT. Steps are directly clickable in the rail.

**8. Buyer dashboard** — 230px sidebar (avatar, 10 nav items with counts, SWITCH TO SELLING). Main: 4-cell metric strip, then a 1.4/1 split — Orders and Offers tables left, wallet activity right with signed amounts (credits accent, debits ink).

**9. Certificate verify** — Centred 820px card with a 2px ink border. Dark header bar with the scan timestamp. Left: VERIFIED with a check, the marketplace ID at 32px, and an 8-row provenance table. Right: 160px QR, scan instructions, OPEN THE LISTING. Footer band: three columns — ownership history, report cross-check, and an explicit "what this is not" disclaimer. Below the card, a check-another-ID field.

**10. Live auction** — Photo left, bidding right, with two states toggled by a link at the bottom of the panel:
- *Live* — pulsing dot, "Lot 12 of 38", three metrics (current bid / countdown / bidders), bid + proxy-maximum fields, PLACE BID and SET AUTO-BID, and an auto-bidding explainer.
- *Won* — accent-bordered panel: "You won this lot at 4,250 USDT", 48-hour payment deadline with the strike consequence, cost breakdown, PAY 4,308.40 USDT.

Below: bid history table (masked bidder handles, Manual vs Auto-bid, the user's own rows accent-coloured), a five-tier increment table, an anti-sniping note, and a 3-up catalogue grid with countdown chips.

**11. Messages** — Three columns: 300px conversation list (active item has a 2px accent bottom border and an 8% accent tint), thread centre, 320px context rail showing the stone under discussion with Open listing / Share certificate / Buy. Thread: date separator, buyer bubbles in `--color-surface` left, seller bubbles in `--color-text` reversed-out right, an attachment row, an accent-bordered in-thread offer card with ACCEPT / COUNTER, and a persistent off-platform-payment warning. Composer: input + ATTACH + SEND.

**12. Notifications** — Filter segmented control (All / Offers / Orders / Auctions / Messages / System), then Today and Earlier groups. Each row: 8px accent dot for unread (empty cell when read), title + detail, right-aligned timestamp. Right rail: five square toggles, with a note that auction and escrow alerts cannot be switched off.

**13. Wallet** — 4-cell balance strip (Available / In escrow / Clearing / Lifetime withdrawn). Two columns: Deposit (120px QR, permanent TRC20 address, confirmation note) and Withdraw (accent-bordered: amount, network, address, fee, arrival estimate, and a 24-hour hold warning for new addresses). Then a 6-column transaction table.

**14. AI gem assistant** — "Beta · assistive only" kicker. Analysis panel: 260px photo + a six-row observation table whose last row is **Cannot determine: origin · treatment · natural or synthetic · true colour**, followed by an accent-bordered "This is not an appraisal" disclaimer. Then comparable listings. Right rail is a chat column with a send box and a "not gemmological or investment advice" footnote. The disclaimers are load-bearing — do not soften them.

**15. Seller plans** — Poster hero, then three plan columns (Free 0 / 5%, Pro 49 / 3% highlighted with a `--color-surface` fill and a MOST SELLERS tag, Business 199 / 2%). Unavailable features sit at opacity .45. Then a break-even table showing what a 2,850 USDT sale actually pays on each plan, and a red poster CTA.

**16. Sign up + KYC** — Full-bleed split, no marketplace chrome. Left panel is dark: wordmark, 44px headline, four benefit lines, and a footnote explaining why identity checks exist. Right: 4-segment progress bar, a four-stage checklist (Account complete / Identity in progress, tinted / Business pending / Payout wallet pending), seven identity fields, two dashed upload tiles (document photo uploaded, selfie check pending), seller-vs-buyer radios, SUBMIT FOR VERIFICATION, and a timing note.

### Seller Centre

Dark `--color-text` app bar (wordmark + "Seller Centre", account name and plan, VIEW PUBLIC SHOP, red ADD A GEM). 220px sidebar with 11 items and counts, plus a plan card at the bottom.

**17. Dashboard** — 5-cell metric strip (Sales 30d / Orders / Live listings / Open offers / Available balance). Then a 1.5/1 split: a 12-bar monthly sales chart (neutral bars, current month accent, 2px baseline, single-letter month labels) and a "Needs your action" table; right rail has a payouts breakdown, WITHDRAW USDT, three listing-health progress bars, and a response-time note.

**18. My gems** — Search + status segmented control + three bulk-action buttons. An 8-column table: checkbox, 40px thumbnail with title and carat, marketplace ID, price, views, offers, status tag, Edit. Status tags: Live (accent), In review / Reserved (outline), Draft / Sold (neutral). Pagination below.

### Admin console

Red `--color-accent` app bar with a live workload summary and the operator's name. 220px sidebar, 10 items.

**19. Overview** — Six metrics in a 3 × 2 grid (GMV, commission earned, held in escrow, pending verification, open disputes, withdrawals queued). Then a 1.35/1 split: an escrow ledger table (Held / Settled / Frozen tags) and a withdrawal-approval table with inline APPROVE / HOLD per row; right rail has commission by plan with progress bars and a revenue total, a fraud-flag list, and a compliance caveat.

**20. Verification queue** — 300px case list (selected case has a 2px accent bottom border and an 8% tint) + case detail: seller track record, five evidence tiles, and a four-column comparison table (Property / Seller declared / Laboratory report / Match) with accent check marks. Reviewer note textarea, then APPROVE LISTING / REQUEST MORE INFORMATION / REJECT.

**21. Dispute case file** — Header with the frozen escrow amount right-aligned. Two evidence columns (buyer claim and seller response, each with four evidence tiles). Then a declared-vs-received delta table with the disagreements accent-coloured, a case timeline, and a resolution rail: REFUND THE BUYER / RELEASE TO SELLER / PARTIAL — SPLIT / ORDER A SECOND LAB OPINION, a decision-note textarea, and the three-strikes policy note.

### Mobile screens

Eleven 390 × 800 frames: Home, Marketplace, Gem detail, USDT payment, Escrow tracking, Live auction, Messages, Wallet, Notifications, Seller Centre, Sign up & KYC. Each is single-column with a fixed bottom action bar; buyer screens also carry the 5-item tab bar. Mobile-specific patterns: horizontally scrolling filter chips, a 96px-thumbnail list row instead of a card grid, a full-width QR block for payment, and vertical escrow steps with 14px square status markers instead of the desktop horizontal strip.

---

## Interactions & behaviour

Everything below is real in the prototype and should be real in code.

| Interaction | Behaviour |
| --- | --- |
| Hero carousel | Advances every 3000ms, `transform: translateX(-N * 100%)`, 0.8s `cubic-bezier(.4,0,.2,1)`. Caption and tick indicator update together. Pause on hover and respect `prefers-reduced-motion` — the prototype does neither. |
| Live-auction dot | `rg-pulse` keyframe, opacity 1 → .35 → 1 over 1.6s, infinite. |
| Explore filters | Gem-type checkboxes and Lab-certified filter the grid; CLEAR resets all. Result count is live. |
| Gem detail offer | MAKE AN OFFER toggles the negotiation panel. |
| Checkout | Three-state machine: review → pending → done, with RESET DEMO returning to review. |
| Escrow | Stage advances 0–4 then wraps; the step strip, activity log, and CTA label all derive from the stage. |
| Sell wizard | Step 1–6, clamped; step rail items jump directly. |
| Auction | Live ⇄ Won toggle. |
| Navigation | Every card, thumbnail, and CTA routes somewhere. In production these become real routes. |

**States to add that the prototype does not cover:** loading and skeleton states, empty search results, network-failure and payment-timeout states, form validation (carat and price numeric ranges, wallet-address checksum, required KYC fields), and optimistic vs confirmed states for bids and offers.

**Responsive:** the prototype is fixed at 1440px with separate 390px frames. Define the tablet range yourself. Suggested collapse order: filter sidebar → drawer; 4-up grids → 2-up → list rows; two-column screens → stacked with the summary rail first.

## State

- `screen` — active route
- `device` / `colorPhotos` — prototype-only presentation switches; drop `device` in production, keep the grayscale decision as a build-time constant
- `heroIdx` — carousel index, 3s interval
- `types[]`, `certOnly`, `verifiedOnly` — Explore filters
- `offerOpen` — gem-detail negotiation panel
- `pay` — `review | pending | done`
- `escrowStage` — 0–4
- `sellStep` — 1–6
- `auctionEnded` — auction state

Real data models needed: Gem (id, name, type, carat, origin, treatment, cut, colour, dimensions, clarity, price, marketplaceId, certificate, photos, sellerId, status), Seller (verification records, ratings, plan, wallet), Order (escrow stage, tracking, inspection deadline, commission), Offer, Bid, Dispute (evidence, timeline, resolution), WalletTransaction, Notification, Message thread.

## Assets

`img/gem-01.jpg` … `gem-11.jpg` — eleven gemstone photographs supplied by the client, used across every image slot (hero carousel, category tiles, product grids, detail gallery, cart lines, seller avatar, evidence tiles, mobile screens). These are placeholders standing in for real listing photography; the production app loads seller-uploaded images. QR codes are `repeating-conic-gradient` placeholders — replace with a real QR library.

## Files in this bundle

- `RavanaGems.dc.html` — the full prototype, all 32 screens
- `support.js` — the prototype runtime (reference only, do not port)
- `_ds/modernist-.../styles.css` — the Modernist token sheet and component layer, **the authority on colour, type, spacing, and states**
- `_ds/modernist-.../_ds_bundle.js` — the design-system component bundle
- `img/gem-01…11.jpg` — the photographs

To view the prototype, open `RavanaGems.dc.html` in a browser from the bundle root (the relative paths to `support.js`, `_ds/`, and `img/` must stay intact).
