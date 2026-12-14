# Project memory

## Product intent & audience

- Product: "Minchi Business" — a marketing/landing site presenting a platform that brings scattered business information (sales, bills, receipts, bank records) together into one organized system.
- Site structure (Vite + React): Home, Who We Serve, How It Works, AI page.
- Audience: small/business owners who need organized records; messaging emphasizes clarity and understanding of their data.

## Brand personality & voice

- Clear, reassuring, benefit-driven copy; headlines summarize the value of organized business information.
- Prefers distinct, non-repetitive headlines per page — user flagged duplicate content across pages as an issue.

## Visual design & UX direction

- Uses product mockups styled as "app windows" (bank matching, AI suggestion cards, report sparklines, AI insight cards); each composition should be unique within and across pages.
- Illustrated animated graphics are valued for comprehension:
  - Animated "scattered info → organized platform" flow diagram (Sales, Bills, Receipts, Bank flowing in, growing bars) in Home's Problem section.
  - Animated 4-step journey (Record → Organize → Process → Understand) with gradient connector and pulsing nodes in How It Works (page hero + Home section).
  - Self-drawing sparkline charts next to report/AI content.
- Animations must respect `prefers-reduced-motion`; keyframes defined in dedicated CSS.
- Keep the component tree clean — remove unused/leftover illustration components.

## Decisions, constraints & rationale

- De-duplication decisions (user-driven): shared closing headline removed from Who We Serve (replaced with its own); repeated product-card pairs across Home/AI replaced with distinct compositions; three unused illustration components deleted.
- Verified via typecheck + build before delivery.

## Open questions & assumptions

- Preferred prominence and placement of the animated diagrams not yet confirmed — user may want them more/less prominent or relocated.