# Shubham Rawat Developer Portfolio

## Goal
Build a production-quality, editorial developer portfolio that presents Shubham as a product-minded full-stack engineer. The experience will be minimal, technical, memorable, responsive, and restrained rather than template-like.

## Resume-backed content
- Centralize all personal content in one typed data file for easy updates.
- Use only the uploaded resume’s facts: Outscal, SayaCare, ESMSYS, the API Rate Limiter/LRU Cache project, education, certification, skills, and achievements.
- Use the exact embedded links recovered from the PDF: GitHub, LinkedIn, LeetCode, project repository, live project, open-source PR, Stylelint contribution, and certificate.
- Keep the phone number off the public website. Use the resume email and public profiles for contact.
- Include the uploaded PDF as the real resume preview and downloadable file.

## Visual direction
- Original dark-first editorial system with near-black/off-white surfaces, restrained lime accent, fine borders, compact technical labels, subtle grain, and generous whitespace.
- Geist-style modern sans typography with monospace metadata and strong hierarchy.
- Light mode will retain the same visual identity, with accessible contrast and persisted system-aware preference.
- Motion will emphasize reveals, navigation, project exploration, and interaction states while respecting reduced-motion settings.

## Pages and navigation
- **Home:** loading reveal, hero, about, interactive skills keyboard, technology tags, experience timeline, projects, GitHub snapshot, achievements/education, contact, and footer.
- **Project detail:** dedicated detail experience for the resume project, including only documented information and working live/GitHub links.
- **Resume:** embedded PDF preview, back navigation, open/view control, and a real download action.
- Build a persistent header, desktop overlay menu, mobile menu, theme control, scroll progress, and back-to-top behavior.
- Add unique titles, descriptions, Open Graph metadata, and social metadata for every page.

## Signature interactions
- Short percentage loader shown once per browsing session, with an immediate reduced-motion path.
- Desktop-only elastic cursor with link, button, image, skill, and “VIEW” project states; native cursor remains on touch and accessibility-sensitive devices.
- Responsive keyboard-inspired skill grid built only from resume technologies, with focus/click selection and resume-supported usage context.
- Animated editorial skill tags, restrained section reveals, magnetic micro-interactions, and polished page/overlay transitions.
- Accessible project cards with hover, focus, and touch states leading to the detail page.

## GitHub integration
- Load public profile and repository statistics from `shubhamrawat090` without requiring credentials.
- Keep the portfolio usable when GitHub is unavailable by showing stable resume-backed profile and project links without raw API errors.
- Avoid fabricated contribution counts or metrics not returned by GitHub.

## Functional and accessibility requirements
- All navigation, social links, email, project links, theme switching, resume preview/download, menus, and back-to-top controls will work.
- Semantic landmarks, keyboard navigation, visible focus, accessible labels, sufficient contrast, touch-friendly controls, and no hover-only information.
- No contact form that pretends to send; the contact action will open the verified email address.
- No invented project architecture, challenges, years of experience, availability, location, or other unsupported claims.

## Technical approach
- Use the project’s supported TanStack Start + React 19 + TypeScript + Tailwind CSS v4 foundation rather than replacing it with Next.js.
- Use semantic design tokens in the global theme and reusable, focused React components.
- Use Motion for React for interaction and reveal choreography, plus Lucide icons where appropriate.
- Keep browser-only behavior hydration-safe and keep personal data separate from presentation code.
- Store the supplied PDF as an intentional portfolio asset so preview and download remain reliable.

## Validation
- Check the completed experience at 375, 390, 430, 768, 1024, 1280, and 1440 widths.
- Verify menu, links, project navigation, GitHub fallback, theme persistence, loader session behavior, resume viewing/download, focus flow, reduced motion, and touch behavior.
- Inspect for overflow, collisions, broken links, console/runtime errors, generic filler, unsupported claims, excessive motion, and inconsistent spacing.
