# Project memory

## Product intent & audience

- Product: "MinchiHQ" — the customer's digital business headquarters, not a document-storage app, accounting app, dashboard, chatbot, or conventional SaaS. Customer experience: Upload Documents → Check Accounts → Explore Insights → Ask Minchi.
- Information enters via four paths: Capture, Upload, Receive, APIs (enterprise).
- "Minchi Receive": each user gets a unique receiving identity from their verified mobile number (Minchi ID, receiving URL, QR code); senders submit documents via shared link, the MinchiHQ app, or QR scan — no contact details exchanged. Slogan: "Just send a Minchi."
- APIs framed as enterprise integration for POS, accounting, banking, hospitality, HR etc.; do not claim specific third-party integrations exist unless confirmed.
- Audience: business users; nav retains Businesses vs Professionals (Minchi Pro network) segmentation in the Discover dropdown.

## Brand personality & voice

- Clear, reassuring, benefit-driven copy; distinct non-repetitive headlines per page/section.
- Key taglines: "Your Business. One Headquarters." / "Just send a Minchi." / "Upload. Check. Explore. Ask."
- Homepage sells outcomes; how-it-works detail lives on the product page — pages must not mirror each other.

## Visual design & UX direction

- Brand colors: white ~95%, navy #15162A, orange #FF5C1A, yellow #FFCB01; orange-to-yellow gradient used sparingly. Premium international tech-brand feel: clean, flat, minimal, generous whitespace, subtle shadows only; avoid unnecessary cards/decorative graphics and excessive gradients.
- Hero: desktop two-column (left copy + CTAs; right real supplied mobile + tablet mockups from `public/`, mobile foreground, natural proportions, no distortion). Mobile: prioritize mobile mockup.
- Document collection section sits directly after hero; Receive gets larger visual area; Capture/Upload compact; three receiving methods shown; mobile stacks vertically, no horizontal overflow.
- Existing illustration style: animated explainers (flow diagrams, Record→Organize→Process→Understand journey, self-drawing sparklines, verification chain, six-outcome grid); respect `prefers-reduced-motion`.
- Navbar "Discover" dropdown: Who We Serve — Businesses, Who We Serve — Professionals (anchor), How It Works.

## Decisions, constraints & rationale

- Minchi Apps page: removed all module status badges ("Live", "Coming soon", "under development") and Web/Android/iOS platform type chips; module cards now show only name, description, and illustration. Do not reintroduce status/type indicators there.
- Homepage retains the "headquarters" hero + document collection section; other sections, nav, footer preserved; page metadata matches positioning.
- Reuse existing components and routes; CTAs functional on existing routes only — never invent routes, URLs, Minchi IDs or QR codes (placeholders must be clearly illustrative).
- Real uploaded mockup images live in `public/` and are used as image assets.
- Professionals link is an anchor into the Who We Serve page's professionals section; mobile menu highlighting is page-based.
- A build failure from a missing page file was previously resolved; verify typecheck + build before delivery.

## Open questions & assumptions

- Whether Businesses and Professionals should become fully separate pages (user may request later).
- Placement/prominence of animated diagrams still unconfirmed.
- Confirm user is happy with the new headquarters hero direction (replaced earlier illustrated ecosystem hero).
- Confirm the cleaned-up Minchi Apps cards (no status/type info) match expectations long-term.