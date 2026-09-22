# Portfolio

# Build My Complete Modern Interactive Developer Portfolio

You are an expert product designer, frontend engineer, UX engineer, and motion designer.

I want you to build a **complete, production-quality personal developer portfolio website** based on the portfolio concept demonstrated in the reference transcript I am providing, but **do NOT make a direct copy of the original website**.

The reference establishes the interaction philosophy and major sections:

* Animated loading experience
* Interactive developer/technology showcase
* Keyboard-inspired skills section
* Elastic/custom cursor
* Dark/light mode
* GitHub integration
* Animated text tags
* Experience section
* Projects section
* Project detail interactions
* Resume page/download
* Contact section
* Footer
* Smooth scrolling and tasteful motion

I will also provide/upload my **resume** with this prompt.

The resume is the **single source of truth for my personal information, experience, education, skills, projects, technologies, achievements, links, and career history**.

Do not invent facts about me.

---

# 1. PRIMARY OBJECTIVE

Create a portfolio that feels like a **high-end modern developer portfolio / Awwwards-style website**, while remaining:

* Professional
* Minimal
* Tasteful
* Fast
* Highly responsive
* Recruiter-friendly
* Easy to navigate
* Technically impressive
* Appropriate for an experienced Software Engineer
* Visually memorable without becoming gimmicky

The portfolio should communicate:

> "This is a serious software engineer who knows how to build products."

The website should NOT feel like:

* A generic SaaS landing page
* A template
* An overly colorful developer portfolio
* A gaming website
* A Dribbble-only visual experiment
* An AI-generated website full of unnecessary gradients
* A website overloaded with animations

Use motion to enhance the experience, not distract from the content.

---

# 2. SOURCE OF TRUTH — MY RESUME

I will upload my resume alongside this prompt.

Before implementing the portfolio:

1. Read the entire resume.
2. Extract:

   * Name
   * Professional title
   * Summary
   * Work experience
   * Companies
   * Job titles
   * Dates
   * Responsibilities
   * Achievements
   * Technologies
   * Projects
   * Education
   * Links
   * GitHub
   * LinkedIn
   * Email
   * Any other relevant information
3. Use the exact factual information from the resume.
4. Do not invent employers, projects, metrics, achievements, technologies, dates, or responsibilities.
5. If information is missing, either:

   * omit the field, or
   * use a tasteful placeholder that is clearly easy for me to edit.
6. Preserve the meaning of my resume but rewrite UI copy where necessary to make it concise and portfolio-friendly.

The portfolio content should feel like **my personal portfolio**, not the portfolio from the reference video.

---

# 3. TECH STACK

Build the application using:

* Next.js
* TypeScript
* React
* Tailwind CSS
* Modern CSS
* Framer Motion / Motion for React where appropriate
* Lucide React or another clean icon library
* GitHub API where appropriate
* Next.js App Router
* Responsive design
* Component-based architecture

Use clean, maintainable TypeScript.

Avoid unnecessary dependencies.

Do not introduce a backend unless genuinely required.

---

# 4. DESIGN DIRECTION

The design should be **modern, editorial, minimal, sophisticated, and premium**.

Think:

* Apple-level restraint
* Linear-style polish
* Vercel-style typography
* Awwwards-style interaction
* Modern engineering portfolio
* Editorial typography
* Strong whitespace
* Subtle borders
* Soft shadows
* Fine grid systems
* Excellent typography

But do NOT simply clone any of those websites.

Create an original visual identity.

---

# 5. COLOR SYSTEM

Use a restrained color palette.

### Dark mode

Primary:

* Near-black / charcoal background
* Off-white text
* Muted gray secondary text
* One restrained accent color

Example direction:

```text
Background: #0A0A0A
Primary text: #F5F5F5
Secondary text: #A1A1AA
Borders: #27272A
Accent: #A3E635 or a similarly tasteful single accent
```

### Light mode

```text
Background: #FAFAF9
Primary text: #18181B
Secondary text: #71717A
Borders: #E4E4E7
Accent: same accent family as dark mode
```

Do not use 5–10 accent colors.

The entire website should feel visually cohesive.

---

# 6. TYPOGRAPHY

Use a premium modern sans-serif.

Prefer:

* Geist
* Inter
* Manrope
* or another highly readable modern font.

Use strong typographic hierarchy.

The hero title should be large and confident but not excessively oversized on smaller screens.

Typography should carry much of the visual identity.

---

# 7. GLOBAL LAYOUT

Create a persistent site shell containing:

* Header/navigation
* Theme toggle
* Custom cursor
* Smooth scrolling
* Page transitions where appropriate
* Responsive mobile navigation

Use a centered max-width container.

Maintain generous whitespace.

The layout should look excellent at:

* 1440px+
* 1280px
* 1024px
* 768px
* 390px
* 375px

---

# 8. INITIAL LOADING EXPERIENCE

Implement a short premium loading sequence.

When the website initially loads:

1. Display a minimal loading screen.
2. Show a percentage counter from 0 → 100.
3. Use a subtle progress indicator.
4. Animate the transition from loading screen to portfolio.
5. Do not make the loading screen unnecessarily long.
6. Store a session flag if appropriate so that the animation does not become annoying on every internal navigation.

The animation should feel like entering a digital portfolio rather than waiting for a website.

Example concept:

```text
[ 0% ]
[ 37% ]
[ 72% ]
[ 100% ]
```

Then smoothly reveal the website.

Respect `prefers-reduced-motion`.

---

# 9. CUSTOM ELASTIC CURSOR

Implement a tasteful custom cursor inspired by the reference concept.

Desktop only.

The cursor should:

* Follow the mouse with subtle interpolation
* Have slight elastic movement
* Expand/change state when hovering interactive elements
* React to buttons
* React to project cards
* React to navigation
* React to images
* React to text tags
* React to links

Example states:

```text
Default → small dot/circle

Hover link → larger circle

Hover project → expanded cursor with "VIEW"

Hover image → expanded cursor

Hover button → subtle magnetic/elastic interaction
```

Do not make the cursor huge.

Do not interfere with usability.

Disable the custom cursor on:

* Touch devices
* Mobile
* Accessibility settings where appropriate

Use `pointer-events: none`.

---

# 10. HEADER / NAVIGATION

Create a clean floating/sticky header.

Desktop:

```text
[My Name / Logo]                 [Theme] [Menu]
```

The menu should open into a polished full-screen or large overlay navigation.

Navigation should include:

* Home
* About
* Experience
* Skills
* Projects
* Resume
* Contact

Use the actual sections/pages generated from my resume.

When menu opens:

* Background content subtly blurs/dims
* Navigation items animate in
* Cursor reacts
* Menu closes smoothly
* Clicking an item scrolls/navigates appropriately

Mobile should have a polished hamburger menu.

---

# 11. HERO SECTION

The hero is the most important section.

It should immediately communicate who I am.

Use information from my resume.

Structure approximately:

```text
Hi, I'm [NAME].

[ROLE / PROFESSIONAL TITLE]

Short 1–2 sentence positioning statement based
strictly on my resume.

[View Projects] [Download Resume]
```

Add subtle motion.

Possible secondary elements:

* Location if present in resume
* Years of experience if supported by resume
* Current focus
* Availability
* GitHub / LinkedIn links

Do not fabricate any of these.

---

# 12. INTERACTIVE SKILL KEYBOARD

This is one of the signature interactions.

Create a visually impressive keyboard-inspired skills section.

Instead of a normal list of technologies, create a **virtual keyboard / keycap interface**.

Each key represents a technology from my resume.

For example:

```text
[ React ] [ TypeScript ] [ Node.js ] [ Java ]
[ Next.js ] [ PostgreSQL ] [ AWS ] [ Docker ]
```

But style them as physical/minimal keyboard keycaps.

When the user:

* Hovers a key
* Clicks a key
* Moves between keys

the selected skill should display additional information.

Example:

```text
TYPESCRIPT

Used for building type-safe frontend
and backend applications.

[Years / Context if supported by resume]
```

Do NOT invent experience duration.

Include subtle key press animation.

Optional:

* Very subtle keyboard click sound

However:

* Sound must be OFF by default
* Provide an obvious sound toggle if sound is implemented
* Never autoplay audio without user interaction
* Respect accessibility settings

---

# 13. SKILLS / TECHNOLOGY TAGS

Create an additional editorial skill visualization.

Skills can appear as animated tags/chips.

Example:

```text
JavaScript
TypeScript
React
Next.js
Node.js
Express
PostgreSQL
MongoDB
AWS
Docker
```

Use ONLY technologies found in my resume.

As the user scrolls:

* Tags subtly move
* Some elements reveal themselves
* Text transitions occur
* Avoid excessive parallax

Hovering a skill can reveal contextual information if the resume supports it.

---

# 14. ABOUT SECTION

Create an "About" section based on my resume.

Do not simply dump my resume summary.

Transform it into a concise, human-readable narrative.

Suggested structure:

```text
ABOUT

A short introduction

What I build

How I work

What I care about technically
```

Only include claims supported by my resume.

Add subtle visual details such as:

* Large typography
* Small metadata
* Minimal line separators
* Scroll reveal

---

# 15. EXPERIENCE SECTION

Create a premium timeline.

Each experience should contain:

* Company
* Role
* Duration
* Location if present
* Short description
* Important responsibilities
* Key achievements
* Technologies

Example visual structure:

```text
2024 — 2026

COMPANY NAME
Software Engineer

Description...

• Achievement
• Achievement
• Responsibility

Technologies:
React · TypeScript · Node.js · AWS
```

Use actual resume data.

Do not invent metrics.

Animate entries as they enter the viewport.

Desktop can use a timeline/grid layout.

Mobile should become a clean stacked timeline.

---

# 16. PROJECTS SECTION

This should be one of the strongest sections.

Use projects from my resume.

Each project should have:

* Project name
* Short description
* Problem
* Solution
* Technologies
* Key features
* GitHub link if available
* Live/demo link if available
* Project image if available

Do NOT invent project links.

If an image is unavailable, create a tasteful visual project preview using:

* abstract UI
* code-inspired layout
* typography
* gradients used extremely subtly
* generated geometric composition

Do not use random stock images.

---

# 17. PROJECT CARD INTERACTION

Projects should initially appear as elegant cards/list items.

Hover interaction:

* Card subtly moves
* Image/visual shifts
* Cursor changes
* Technology tags appear
* Arrow/icon animates

Clicking a project should open a detailed view.

This can be:

* Modal
* Full-screen overlay
* Dedicated project route

Prefer a **beautiful project detail overlay/page**.

The detail view should contain:

```text
Project Name

Description

Problem

Solution

Technical Architecture

Technology Stack

Key Features

Challenges / Learnings

[GitHub]
[Live Demo]
```

Only include sections where information exists.

---

# 18. GITHUB INTEGRATION

If a GitHub username/profile is available in my resume:

Integrate GitHub data carefully.

Potentially display:

* GitHub profile
* Repository count
* Public repositories
* Star count
* Contribution activity

The reference portfolio uses GitHub stars.

Implement a tasteful GitHub statistics section.

Do NOT make the entire portfolio dependent on GitHub API availability.

If the API fails:

* Show a graceful fallback
* Do not break the page
* Do not expose API errors to the user

Use environment variables where required.

---

# 19. RESUME SECTION / PAGE

Create a dedicated Resume experience.

There should be a clear:

```text
VIEW RESUME
DOWNLOAD PDF
```

The resume should be loaded from the uploaded resume asset where technically possible.

Create a polished resume viewer/page.

Include:

```text
← Back to Portfolio

Resume

[Resume Preview]

[Download PDF]
```

The download button should actually download the PDF.

Do not fake the functionality.

If the uploaded resume is not a PDF, provide a clean fallback or instruct the implementation to use the generated/public resume asset.

---

# 20. CONTACT SECTION

Create a strong closing section.

Something like:

```text
LET'S WORK TOGETHER.

Have an interesting project,
role, or opportunity?

Let's talk.

[Email Me]
[LinkedIn]
[GitHub]
```

Use my actual contact information from the resume.

Do not invent contact details.

If you implement a contact form:

* Validate inputs
* Show success/error states
* Do not pretend a message was sent if there is no backend/email integration
* If no email provider is configured, make the form gracefully fall back to email/contact links

---

# 21. FOOTER

Create a minimal footer.

Include where available:

* Name
* Copyright year
* GitHub
* LinkedIn
* Email
* Resume
* Back to top

Example:

```text
© 2026 [NAME]

Built with Next.js + TypeScript

GitHub · LinkedIn · Email
```

Keep it understated.

---

# 22. ANIMATION SYSTEM

Use animation throughout the site, but with restraint.

Preferred animation principles:

### Entrance

* Fade
* Slide
* Clip reveal
* Staggered text

### Hover

* Scale 1.02–1.05
* Translate
* Opacity
* Cursor interaction

### Scroll

* Reveal
* Small parallax
* Text movement
* Progress indicators

### Page transitions

Use subtle transitions.

Avoid:

* Constant bouncing
* Huge rotations
* Excessive blur
* Excessive 3D
* Long animations
* Animations that reduce readability

Use approximately:

```text
150–300ms → micro interactions
300–600ms → section transitions
600–1000ms → major reveals
```

Respect:

```css
prefers-reduced-motion
```

---

# 23. TEXT REVEAL / EDITORIAL EFFECTS

Use tasteful animated text.

Examples:

* Character reveal
* Word reveal
* Line reveal
* Mask reveal

Use this particularly for:

* Hero title
* Section titles
* Large statements
* Project names

Do not animate every paragraph.

---

# 24. DARK / LIGHT MODE

Implement a proper theme system.

Theme toggle should:

* Work globally
* Persist preference
* Respect system preference initially
* Animate subtly
* Update icons appropriately

Example:

```text
☀ Light
🌙 Dark
```

Use accessible labels.

Do not use a cheesy "funny theme toggle."

Make it minimal and premium.

---

# 25. RESPONSIVENESS

Mobile experience is extremely important.

Do not simply shrink the desktop version.

For mobile:

* Disable custom cursor
* Simplify animations
* Convert keyboard into a responsive grid
* Convert timelines into stacked cards
* Ensure project cards are touch-friendly
* Use mobile navigation
* Ensure buttons have adequate touch targets
* Avoid horizontal overflow

Test for:

```text
375px
390px
430px
768px
1024px
1280px
1440px
```

---

# 26. ACCESSIBILITY

Implement:

* Semantic HTML
* Keyboard navigation
* Visible focus states
* Proper ARIA labels
* Accessible buttons
* Accessible navigation
* Sufficient contrast
* Reduced motion support
* No interaction dependent solely on hover
* Mobile/touch compatibility

The custom cursor must never be required to understand the website.

---

# 27. PERFORMANCE

This is a portfolio, but it must still be fast.

Optimize:

* Images
* Fonts
* Animations
* API requests
* Client components
* Bundle size

Use Next.js image optimization.

Do not turn the entire application into a client component.

Use server components where appropriate.

Only use `"use client"` where interaction actually requires it.

Lazy-load heavy components when appropriate.

---

# 28. ARCHITECTURE

Keep the project clean.

Suggested structure:

```text
src/
  app/
    page.tsx
    resume/
    projects/
    layout.tsx

  components/
    layout/
      Header
      Navigation
      Footer

    hero/
      Hero

    about/
      About

    skills/
      SkillKeyboard
      SkillTags

    experience/
      Experience
      ExperienceItem

    projects/
      ProjectGrid
      ProjectCard
      ProjectDetail

    resume/
      ResumeViewer

    contact/
      Contact

    ui/
      Button
      ThemeToggle
      ElasticCursor
      LoadingScreen

  data/
    portfolio.ts

  lib/
    github.ts
    utils.ts
```

Keep portfolio content separate from UI components.

The website should be easy to update later by editing a data/config file.

---

# 29. DATA-DRIVEN CONTENT

Do not hardcode my personal information throughout components.

Create a centralized portfolio data structure.

For example:

```ts
export const portfolio = {
  personal: {...},
  about: {...},
  skills: [...],
  experience: [...],
  projects: [...],
  education: [...],
  social: {...}
}
```

Populate it from my resume.

This makes future updates easy.

---

# 30. SEO

Implement proper metadata.

Include:

* Title
* Description
* Open Graph metadata
* Twitter/X metadata if appropriate
* Favicon
* Canonical URL placeholder
* Semantic headings

The title should use my actual name and professional identity.

Do not invent achievements in SEO metadata.

---

# 31. NO GENERIC PLACEHOLDERS

Do NOT leave the final portfolio full of:

```text
John Doe
Software Engineer
Lorem ipsum
Project One
Company Name
example@gmail.com
```

Use my uploaded resume.

If something genuinely isn't available, leave it out rather than inventing it.

---

# 32. VISUAL DETAILS

Add subtle details that make the site feel premium:

* Thin borders
* Small labels
* Monospace metadata
* Section numbers
* Tiny status indicators
* Fine dividers
* Subtle noise/grain if tasteful
* Soft gradients
* Grid backgrounds only where appropriate
* Cursor interactions
* Magnetic buttons
* Scroll progress where useful

But maintain restraint.

The design should still look excellent if all animation is disabled.

---

# 33. IMPORTANT: DO NOT COPY THE REFERENCE LITERALLY

The reference transcript is being used for:

* Information architecture
* Interaction ideas
* Overall experience
* Portfolio sections
* Animation philosophy
* Keyboard skill concept
* Elastic cursor concept
* Loading concept
* GitHub integration concept
* Resume interaction
* Project interaction

Do NOT copy:

* Exact visual design
* Exact colors
* Exact wording
* Exact layout
* Exact component implementation
* Exact code
* Exact branding

Create an **original, modern interpretation**.

The result should look like my portfolio.

---

# 34. PRIORITY ORDER

If there is ever a conflict between visual effects and usability, prioritize:

1. Correct resume information
2. Usability
3. Responsive design
4. Accessibility
5. Performance
6. Visual polish
7. Advanced animation

Do not sacrifice functionality for visual effects.

---

# 35. IMPLEMENT REAL FUNCTIONALITY

Do not create fake buttons.

These should work:

* Navigation
* Theme toggle
* Resume viewing
* Resume download
* GitHub links
* LinkedIn links
* Email link
* Project GitHub links
* Project live links
* Mobile menu
* Project detail interaction
* Smooth scrolling
* Back-to-top
* GitHub integration if configured

If functionality requires credentials or environment variables, create a clear `.env.example`.

---

# 36. FINAL UX FLOW

The finished website should feel like this:

### Step 1

User opens portfolio.

→ Short elegant loading animation.

### Step 2

Portfolio reveals.

→ Hero appears with smooth text animation.

### Step 3

User moves cursor.

→ Subtle elastic cursor interaction.

### Step 4

User explores.

→ About / Skills / Experience reveal through scrolling.

### Step 5

User reaches Skills.

→ Interactive keyboard/keycaps showcase technologies.

### Step 6

User reaches Experience.

→ Resume experience transformed into an elegant timeline.

### Step 7

User reaches Projects.

→ Project cards respond to hover.

### Step 8

User opens project.

→ Detailed project experience appears.

### Step 9

User wants resume.

→ Resume page/viewer opens.

→ Download PDF works.

### Step 10

User reaches bottom.

→ Strong "Let's work together" CTA.

### Step 11

Footer.

→ Minimal social/contact links.

---

# 37. QUALITY BAR

Before considering the project complete, inspect the entire application as a senior frontend engineer and product designer.

Check:

* Is there horizontal overflow?
* Does mobile look good?
* Are animations smooth?
* Are there console errors?
* Are there broken links?
* Are buttons functional?
* Does theme switching work?
* Does the resume download work?
* Does navigation work?
* Are API failures handled?
* Are images optimized?
* Is accessibility reasonable?
* Is the design consistent?
* Are spacing and typography consistent?
* Does anything look AI-generated or generic?
* Are there unnecessary animations?
* Is any information fabricated?

Fix issues you find.

---

# 38. FINAL DESIGN FEEL

The final result should feel like:

**"A senior software engineer's personal digital space."**

Not:

**"A developer portfolio template."**

It should be visually impressive enough that a recruiter remembers it, but professional enough that the actual engineering experience remains the focus.

Make the interface:

**Minimal + Interactive + Editorial + Technical + Premium + Tasteful.**

---

# 39. START IMPLEMENTATION

First, analyze my uploaded resume completely.

Then:

1. Extract my portfolio data.
2. Build the data model.
3. Create the design system.
4. Build the application shell.
5. Build the hero.
6. Build the interactive skills experience.
7. Build the experience timeline.
8. Build projects.
9. Build project details.
10. Build resume viewer/download.
11. Build contact.
12. Build footer.
13. Add GitHub integration.
14. Add dark/light mode.
15. Add custom cursor.
16. Add loading animation.
17. Add responsive behavior.
18. Add accessibility.
19. Optimize performance.
20. Perform a final visual and functional QA pass.

**Do not stop after creating a static mockup.**

Build the actual working portfolio.

Use my resume as the source of truth for all personal content.

The result should be ready for me to customize, connect to my domain, and deploy.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://narrative-developer.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/6a405369-7d6a-4cce-a40d-7df8ca1f4db5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
