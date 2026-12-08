# Project memory

## Product intent & audience

- Single-page premium restaurant website ("Sable & Smoke", fictional fine-dining brand in Mumbai), built with Vite + React.
- Sections: sticky header, hero, about, filterable menu, chef's special, reservation (demo-only form), footer. All sections implemented; production build passes.
- Audience: upscale diners; site must feel like a premium international restaurant brand, not a template.

## Brand personality & voice

- Luxurious, editorial, cinematic; refined but warm.
- Voice: evocative headlines ("Where Every Bite Becomes a Memory."), elegant microcopy; success states friendly and honest about demo status.

## Visual design & UX direction

- Dark luxury theme: black backgrounds, warm cream text, golden accents; subtle gradients, soft shadows, glow effects.
- Editorial serif display typography; large bold headings.
- Glassmorphism on cards, reservation panel, and scrolled nav bar.
- Real high-res food photography: mouse-follow 3D tilt on hero dish, floating circular dish "orbs", rotating decorative rings, golden glow.
- About: asymmetric two-column with overlapping images, glassmorphic value cards, scroll-triggered count-up stats (10+ yrs, 25+ dishes, 5K+ guests).
- Menu: 12 dishes with ₹ pricing across Starters/Main Course/Desserts/Beverages; animated category filters; card 3D tilt, image zoom, cursor-following sheen; gold flame "Popular" badge.
- Chef's Special: split layout with parallax photo ("Golden Hearth Egg").
- Header: transparent over hero → blurred on scroll, active-section highlighting, animated mobile hamburger menu.
- Footer: quick links, contact, hours, socials, working newsletter field with success message.
- Animation split: Framer Motion for reveals/hover/menu transitions; GSAP ScrollTrigger for parallax, image reveals, staggered card entrances. Cleanup ScrollTriggers on unmount; avoid both libs animating the same elements.
- Accessibility/perf: respect `prefers-reduced-motion`; simplify animations on mobile; no horizontal overflow.

## Decisions, constraints & rationale

- Uses Framer Motion (`motion` package) + GSAP with ScrollTrigger; Lucide React icons only; no extra UI libraries beyond what `.bolt/prompt` allows.
- CSS-first styling (global + per-component CSS), not Tailwind-only; component structure follows the suggested `src/components/*` layout with `@/` alias imports.
- Reservation is a frontend demo flow: client-side validation (name, email, phone, date, time, guests) + confirmation screen, explicitly not a real booking system.
- Google Maps embed placeholder included in contact section.
- Responsive targets: 1440/1024/768/375/425; mobile gets simplified animations and intentional layout.

## Open questions & assumptions

- No visual preview was possible in the environment; layout/animation polish should be verified in the browser.
- Newsletter and reservation submissions are demo-only; backend integration is out of scope unless requested.
- Dish data, pricing, brand name, and contact details are fictional placeholders pending real content.
- Exact performance of the animation stack on low-end mobile devices is unverified.