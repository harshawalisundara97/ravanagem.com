# RavanaGems — Website Portfolio Content

## Project title

**RavanaGems — Gemstone Marketplace with USDT Escrow**

## Tagline

Certified gemstones, traded safely: every payment held in escrow until the stone arrives.

## Project overview

RavanaGems is a web marketplace for buying and selling laboratory-certified gemstones. It connects international buyers with gem dealers and cutters. Each trade settles in USDT and is held in marketplace escrow until the buyer confirms receipt. The platform has three parts: a public buyer marketplace, a Seller Centre for listing and managing stones, and an admin console for verification and dispute handling. Built with Next.js, TypeScript and PostgreSQL, it models the full escrow lifecycle and keeps an auditable transaction ledger. It also has pluggable integrations for identity verification (KYC) and cloud file storage. The project is a working demonstration platform. It is not yet a live trading service.

## Main features

- **Escrow-protected checkout.** Orders move through a five-stage escrow lifecycle (paid, funded, shipped, delivered, confirmed). Only the correct party can advance each stage.
- **Auditable ledger.** Wallet balances are derived from a transaction ledger that records escrow holds, releases and platform commission.
- **Certified catalogue.** Gemstones are listed with full gemmological specifications and laboratory report details, and can be filtered by species, origin and trust criteria.
- **Seller tools.** A guided six-step listing wizard with photo, video and lab-report uploads, an inventory view and tiered seller plans.
- **Trust and compliance.** Seller identity verification (KYC) with a Sumsub integration adapter, plus admin screens for stone verification and dispute resolution.
- **Role-based access.** Separate experiences for buyers, sellers and administrators, with secure sign-in.

## Technology stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · PostgreSQL · Drizzle ORM · Auth.js (NextAuth v5) · Zustand · S3-compatible storage · Sumsub KYC API

## The real-world problem it addresses

International gem trading often runs on personal trust and direct bank transfers. That leaves buyers exposed when a stone does not match its description, and leaves sellers with slow, costly cross-border payments. RavanaGems lowers that risk by holding funds in escrow, tying every stone to a laboratory report and verifying sellers before they trade. Both sides get a transparent and accountable way to do business.

## Portfolio card description

**RavanaGems.** A gemstone marketplace where every trade settles in USDT and is held in escrow until the buyer confirms receipt. It includes a buyer storefront, a Seller Centre and an admin console, built with Next.js, TypeScript and PostgreSQL.

---

*Note for publishing: describe RavanaGems as a project Compass Digital worked on. The repository does not record who developed it, so adjust the wording if your team's role (sole developer, partner, or contributor) differs. Keep the "demonstration platform" wording unless real payments go live.*
