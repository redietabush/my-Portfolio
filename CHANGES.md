# Portfolio redesign — what changed

## 3D experience (v5 — current)
- New deps: `three` (~0.182, pinned to avoid a deprecation warning in later versions) and `@react-three/fiber`.
- src/three/HeroScene.jsx — the 3D hero: extruded "< / >" plus a few abstract forms in graphite and violet,
  studio reflections (no HDR download), leans toward the cursor, objects grow on hover and spin on click.
- src/components/Hero3D.jsx — loads the scene only on capable devices, after the page has painted;
  pauses rendering when off-screen; falls back to a still image (public/hero-3d-1100.webp / hero-3d-640.webp) for
  reduced motion, data saver, low-memory/low-core devices, no WebGL, load errors, or low frame rate.
- src/components/useTilt.js — subtle 3D tilt for project cards (mouse only, off for reduced motion);
  the screenshot frame shifts slightly for depth (ProjectCover `parallax` prop).
- src/pages/Hero.jsx — 3D visual replaces the large portrait (portrait now a small avatar on all sizes);
  one slow, faint violet light drifts behind the hero. Every other section is unchanged.
- vite.config.js — raised the chunk-size warning limit for the lazy 3D chunk.


## Graphite & violet (v4)
- Palette: page #0E0F13, alternate sections #15171D, cards #1B1E26, headings #F2F2F0, secondary text #9B9DA6, labels #62656F, violet #8B5CF6 as the only accent, green #34D399 for status only. Cyan and all gradients removed.
- Typography: Geist (headings + body) and Geist Mono (labels), self-hosted. Manrope, Inter and JetBrains Mono removed.
- Surfaces: 1px borders instead of glows; shadows only on floating layers (nav, modal, menu).
- Section order: Hero → Projects → About → Skills → Experience → Contact (nav updated).
- Projects: case-study cards — "What it is / What I built / Stack" rows that only show when filled in; screenshots sit inside a minimal browser frame showing the live URL.
- New `role` field in src/data/projects.js for "What I built".
- Live links: Event Planning (Hulem Events) and Lewegen Trading PLC.


## Earlier: navy/violet/cyan system (v2, superseded)
- Palette: bg #101522, secondary bg #0B1120, cards #171F30, violet #8B5CF6 (primary), cyan #22D3EE (secondary), text #F8FAFC / #94A3B8, borders = transparent white.
- Type: Manrope (headings) + Inter (body), self-hosted.
- Floating pill navigation; full-height menu sheet on mobile/tablet.
- Hero: name-led split layout; compact avatar row on mobile instead of a large photo.
- Skills: interactive category tabs (keyboard accessible).
- Projects: large featured card + two-column cards with screenshot area, Live Demo / GitHub buttons appear automatically when links are added.
- Minimal footer; glows and gradients reduced to a few highlights.
- Removed: scroll progress bar, multi-colour project palettes.


## Fixes
- package.json: added `tailwindcss`, `autoprefixer`, `postcss` (they were missing, so a clean install/build failed).
- Contact form now shows an error message if sending fails (it used to always say "Thank you").
- Removed made-up figures (skill percentages, "5+ projects", "2 degrees" etc.).

## New / rewritten
- index.html — SEO title/description, Open Graph tags, theme-color, no-flash theme script
- tailwind.config.js, src/index.css — dark/light design tokens, typography, components
- src/main.jsx — self-hosted fonts (Inter, Manrope, JetBrains Mono via @fontsource)
- src/App.jsx — new section order, skip link, reduced-motion support, back-to-top
- src/context/ThemeContext.jsx — theme toggle kept; choice is now remembered
- src/data/site.js — your name, links, email, CV path, availability badge
- src/data/projects.js — all 7 projects (fill in missing details here)
- src/data/skills.js — skill categories
- src/components/ — Navbar, Footer, Reveal, SectionHeading, ProjectCard, ProjectCover, ProjectModal, BackToTop
- src/pages/ — Hero, About, Skills, Projects, Education (now "Experience & education"), Contact
- public/ — avatar-160.webp, profile-480/800.webp, campus-560/900.webp, og-image.jpg, new favicon.svg
  (original image.JPG and portfolio.JPG are kept untouched)

## To finish
- Add a CV: put the PDF in /public and set `cvUrl` in src/data/site.js.
- Add screenshots to /public/projects/ and fill in summary/tech/links in src/data/projects.js.
