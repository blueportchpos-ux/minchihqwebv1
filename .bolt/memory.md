# Project memory

## Product intent & audience

- Product: "MinchiHQ" — the customer's digital business headquarters, not a document-storage app, accounting app, dashboard, chatbot, or conventional SaaS. Customer experience: Upload Documents → Check Accounts → Explore Insights → Ask Minchi.
- Information enters via four paths: Capture, Upload, Receive, APIs (enterprise).
- "Minchi Receive": each user gets a unique receiving identity from their verified mobile number (Minchi ID, receiving URL, QR code); senders submit documents via shared link, the MinchiHQ app, or QR scan — no contact details exchanged. Slogan: "Just send a Minchi."
- "Accounts" in MinchiHQ means places money is held (cash drawers, manager wallets, cash safes, bank accounts, cards, petty cash, payment wallets) — explicitly NOT accounting, bookkeeping, ledgers, or financial statements. Never use P&L, balance-sheet, or bookkeeping terminology for this feature.
- APIs framed as enterprise integration for POS, accounting, banking, hospitality, HR etc.; do not claim specific third-party integrations exist unless confirmed.
- Audience: business users; nav retains Businesses vs Professionals (Minchi Pro network) segmentation in the Discover dropdown.

## Brand personality & voice

- Clear, reassuring, benefit-driven copy; distinct non-repetitive headlines per page/section.
- Key taglines: "Your Business. One Headquarters." / "Just send a Minchi." / "Upload. Check. Explore. Ask." / "Your Money. Every Account. One Clear View."
- Homepage sells outcomes; how-it-works detail lives on the product page — pages must not mirror each other.

## Visual design & UX direction

- Brand colors: white ~95%, navy #15162A, orange #FF5C1A, yellow #FFCB01; orange-to-yellow gradient used sparingly. Premium international tech-brand feel: clean, flat, minimal, generous whitespace, subtle shadows only; avoid unnecessary cards/decorative graphics and excessive gradients.
- Hero: desktop two-column (left copy + CTAs; right real supplied mobile + tablet mockups from `public/`, mobile foreground, natural proportions, no distortion). Mobile: prioritize mobile mockup.
- Homepage order: Hero → Document Collection (Capture/Upload/Receive/APIs) → **Check Accounts ("Know Where Your Business Money Is.")** → existing subsequent sections preserved.
- Check Accounts section: eyebrow "CHECK ACCOUNTS", headline "Know Where Your Business Money Is.", "Explore MinchiHQ" CTA linked to the existing How It Works route. Desktop two-column: copy + navy account-overview visual (five illustrative LKR accounts, total balance, money in/out, transfers-between-accounts), clearly labeled as sample data. Mobile stacks vertically, no horizontal overflow. No accounting charts or live-connection claims.
- Document collection section sits directly after hero; Receive gets larger visual area; Capture/Upload compact; three receiving methods shown.
- Existing illustration style: animated explainers (flow diagrams, Record→Organize→Process→Understand journey, self-drawing sparklines, verification chain, six-outcome grid); respect `prefers-reduced-motion`.
- Navbar "Discover" dropdown: Who We Serve — Businesses, Who We Serve — Professionals (anchor), How It Works.

## Decisions, constraints & rationale

- Minchi Apps page: removed all module status badges ("Live", "Coming soon", "under development") and Web/Android/iOS platform chips; module cards show only name, description, illustration. Do not reintroduce status/type indicators there.
- Homepage additions must not touch the hero, document collection section, navigation, or unrelated pages; no new page for the Check Accounts section.
- Reuse existing components and routes; CTAs functional on existing routes only — never invent routes, URLs, Minchi IDs, QR codes, integrations, or live bank synchronisation (placeholders/illustrative data must be clearly labeled as sample).
- Real uploaded mockup images live in `public/` and are used as image assets.
- Professionals link is an anchor into the Who We Serve page's professionals section; mobile menu highlighting is page-based.
- Verify typecheck + build before delivery.

## Open questions & assumptions

- Whether Businesses and Professionals should become fully separate pages (user may request later).
- Placement/prominence of animated diagrams still unconfirmed.
- Confirm user is happy with the headquarters hero direction and the cleaned-up Minchi Apps cards long-term.
- Confirm the Check Accounts visual treatment (illustrative account cards vs. real product screenshot, if one becomes available) matches expectations.