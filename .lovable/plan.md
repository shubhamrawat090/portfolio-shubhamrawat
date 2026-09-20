# Recruiter-first portfolio refinement

## What will change
- Replace the portfolio content model with facts from `Profile.pdf`, including current Outscal employment, exact dates, locations, contact links, education, certification, and all supported technical outcomes.
- Keep the established editorial dark/light design, lime accent, typography, theme control, subtle cursor, and project visual language.
- Rework the first screen into a compact recruiter summary: name, role, 3+ years, backend-heavy/full-stack focus, core technologies, availability, impact preview, direct social links, View Resume, and Contact Me.
- Replace the desktop menu-only navigation with visible Work, Projects, Skills, About, Resume, and Contact links. Keep a streamlined mobile menu with Resume and Contact first.
- Add an early Selected Engineering Impact band with the exact throughput, indexing, and India/US performance metrics from the PDF.
- Restructure experience around scannable impact modules: company, role, dates, location, headline outcome, what was built, and technologies, with concise expandable detail where useful.
- Simplify the skill keyboard into grouped categories with short PDF-supported context and a restrained press response.
- Make the project understandable without opening it while retaining its one-click detail page and verified live/GitHub links.
- Add direct Resume/Contact prompts after experience and near the end, plus an unobtrusive mobile action bar after the first screen.
- Expand the footer with email, LinkedIn, GitHub, LeetCode, X, resume, and back-to-top links.

## Resume and contact
- Use the uploaded `Profile.pdf` as the real resume/profile asset and provide working View, Open, and Download actions.
- Use direct `mailto:` and `tel:` links, plus exact PDF URLs for LinkedIn, GitHub, LeetCode, X, and `shubhamrawat.com`.
- Update the resume page to preview all five pages cleanly without adding an extra download hop.

## Interaction and accessibility
- Shorten the loader and all interaction timing; remove decorative motion that delays reading.
- Keep the custom cursor desktop-only and reduced-motion safe, with small `VIEW →` and `OPEN ↗` states.
- Preserve keyboard navigation, visible focus, touch targets, semantic structure, and no hover-only information.
- Ensure theme switching remains persistent and hydration-safe.

## Validation
- Check the PDF facts against every public claim.
- Verify navigation, external links, email, phone, resume viewing/downloading, project details, theme, mobile menu, sticky actions, reduced motion, keyboard controls, overflow, and console/runtime health.
- Visually test the first-screen scan and key pages at mobile, tablet, and desktop sizes.

## Technical details
- Continue with the existing TanStack Start, React, TypeScript, Tailwind, Motion, and Lucide implementation rather than rebuilding or changing frameworks.
- Keep resume-backed content centralized in the existing portfolio data module.
- Use the project asset flow for the uploaded PDF and its five preview pages.
