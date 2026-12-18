# Project memory

## Product intent & audience

- Product: "MinchiHQ" — positioned as the customer's digital business headquarters, not a document-storage app, accounting app, dashboard, chatbot, or conventional SaaS. Customer experience: Upload Documents → Check Accounts → Explore Insights → Ask Minchi.
- Information enters via four paths: Capture, Upload, Receive, APIs (enterprise).
- "Minchi Receive" is the distinctive sharing capability: each user gets a unique receiving identity from their verified mobile number (Minchi ID, receiving URL, QR code); senders submit documents via shared link, the MinchiHQ app, or QR scan — no need to exchange emails/WhatsApp/postal addresses. Slogan: "Just send a Minchi."
- APIs framed as enterprise integration for POS, accounting, banking, hospitality, HR etc.; do not claim specific third-party integrations exist unless confirmed.
- Audience: business users; earlier segmentation into Businesses vs Professionals (Minchi Pro network) still in nav (Discover dropdown).

## Brand personality & voice

- Clear, reassuring, benefit-driven copy; distinct non-repetitive headlines per page/section (user flagged duplication before).
- Key taglines: "Your Business. One Headquarters." / "Just send a Minchi." / "Upload. Check. Explore. Ask."
- Homepage sells outcomes; how-it-works detail lives on the product page — pages must not mirror each other.

## Visual design & UX direction

- Brand colors: white ~95%, navy #15162A, orange #FF5C1A, yellow #FFCB01; orange-to-yellow gradient used sparingly. Premium international tech-brand feel: clean, flat, minimal, generous whitespace, clear hierarchy, subtle shadows only, avoid unnecessary cards/decorative graphics and excessive gradients.
- Hero: desktop two-column (left: eyebrow/headline/text/CTAs; right: real supplied mobile + tablet mockups — mobile in foreground, tablet behind/alongside, natural proportions, subtle shadows, restrained gradient accents). Mobile: prioritize mobile mockup; tablet below or omitted; never stretch/distort mockups.
- Document collection section sits directly after hero: balanced grid/editorial layout; Receive gets a larger visual area; Capture/Upload compact; three receiving methods shown clearly; mobile stacks vertically with no horizontal overflow.
- Existing illustration style: animated explainers (flow diagrams, 4-step journey Record→Organize→Process→Understand, self-drawing sparklines, verification chain, six-outcome grid); animations respect `prefers-reduced-motion`; keyframes in dedicated CSS; keep component tree free of unused illustration components.
- Navbar "Discover" dropdown: Who We Serve — Businesses, Who We Serve — Professionals (anchor), How It Works.

## Decisions, constraints & rationale

- Homepage updated: new "headquarters" hero + document collection section inserted after it; all other homepage sections, nav, footer preserved unchanged; page metadata updated to match positioning.
- Reuse existing components and routes; CTAs functional on existing routes only — never invent routes, URLs, Minchi IDs or QR codes (placeholders must be clearly illustrative).
- Real uploaded mockup images live in `public/` and should be used as image assets.
- Professionals link is an anchor into the Who We Serve page's professionals section, not a separate page; mobile menu highlighting is page-based.
- Verified via typecheck + build before delivery.

## Open questions & assumptions

- Whether Businesses and Professionals should become fully separate pages (user may request later).
- Placement/prominence of animated diagrams still unconfirmed.
- Hero replaced the earlier illustrated ecosystem hero — confirm user is happy with the new hero direction.