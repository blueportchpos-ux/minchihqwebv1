# Project memory

## Product intent & audience

- Product: "Minchi Business" — a marketing site presenting a platform that organizes scattered business information (sales, bills, receipts, bank records) into one system, producing organized, structured, verified, approved, audit-ready, accurate data/reports/dashboards. Minchi AI answers questions from approved records.
- Site structure (Vite + React): Home, Who We Serve, How It Works, AI page.
- Audience: business users, split into two segments — Businesses and Professionals (Professionals tied to an upcoming "Minchi Pro" network).

## Brand personality & voice

- Clear, reassuring, benefit-driven copy; distinct, non-repetitive headlines per page (user flagged duplication as an issue).
- Homepage now sells outcomes; product page keeps how-it-works detail — pages must not mirror each other.

## Visual design & UX direction

- Product mockups styled as "app windows" (bank matching, AI suggestion/insight cards, report sparklines); each composition unique within and across pages.
- Animated illustrated graphics valued for comprehension: scattered-info→platform flow diagram (Home Problem section), animated 4-step journey (Record→Organize→Process→Understand) in How It Works + Home, self-drawing sparklines.
- Homepage now includes an animated "how information earns your trust" verification chain, a six-part outcome grid (Organized, Structured, Verified, Approved, Audit-ready, Accurate), reports/dashboards section with an example Minchi AI answer drawn from approved records, and a bank-matching verification-trail section.
- Navbar uses a "Discover" dropdown grouping: Who We Serve — Businesses, Who We Serve — Professionals (anchors to professionals section), and How It Works.
- Animations respect `prefers-reduced-motion`; keyframes in dedicated CSS; keep component tree free of unused illustration components.

## Decisions, constraints & rationale

- Homepage differentiated from product page by leading with outcomes (user-driven; pages previously looked identical).
- Professionals link is an anchor into the Who We Serve page's professionals section rather than a separate page; mobile menu highlighting is page-based, not section-based.
- Verified via typecheck + build before delivery.

## Open questions & assumptions

- Whether Businesses and Professionals should become fully separate pages (user may request later).
- Preferred prominence/placement of animated diagrams still unconfirmed.