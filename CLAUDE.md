# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A single-page personal portfolio site (React + TypeScript + Vite) for Senthilkumaran P, an AI/Data Engineer. Deployed to Vercel as a static SPA (`vercel.json` rewrites all routes to `index.html`).

## Commands

Use `npm`, not `bun` (a `bun.lockb` exists but is stale — `package-lock.json` is the one actually used).

```bash
npm run dev        # vite dev server on port 8080 (see vite.config.ts)
npm run build       # production build
npm run build:dev   # development-mode build (unminified, useful for debugging build output)
npm run lint         # eslint .
npm run preview      # preview a production build locally
```

There is no test suite configured in this repo.

To sanity-check a change visually, run `npm run dev` and check `http://localhost:8080` (the dev server may bind to 8081/8083 etc. if 8080 is taken — check the actual terminal output).

## Architecture

**Routing shell**: `src/App.tsx` sets up `QueryClientProvider` → `TooltipProvider` → `MotionConfig` (framer-motion, respects `prefers-reduced-motion` via `reducedMotion="user"`) → `BrowserRouter`. All routes render inside `Layout` (`src/components/Layout.tsx`), which owns the persistent chrome: `LenisProvider` (smooth-scroll, `src/hooks/use-lenis.tsx`) wrapping a `ScrollManager` (scrolls to the URL hash via `lenis.scrollTo`, falling back to native `scrollIntoView`), `Navigation`, `Footer`, `BackToTop`, and an `AnimatePresence` page-transition wrapper (keyed on `location.pathname`) around `<Outlet />`. Routes: `/` (`Index`), `/resume` (`Resume`), `*` (`NotFound`).

**Single-page composition**: `Index.tsx` is a stack of full-width `<section>` components rendered in a fixed order (Hero → About → Projects → Skills → Experience → Achievements → Services → Contact). Each section is self-contained in `src/components/*.tsx` — no shared section-level state. To add/reorder/remove a section on the homepage, edit `src/pages/Index.tsx` and the corresponding component in `src/components/`.

**Animation system**: `src/lib/motion.ts` centralizes framer-motion primitives — `EASE_BUTTER` (the site's signature expo-out easing), spring presets, and reusable `Variants` (`fadeInUp`, `fadeInDown`, `fadeInLeft/Right`, `scaleIn`, `fadeInBlur`, `staggerContainer`). Section components import these rather than defining ad hoc transitions — keep new scroll-reveal animations consistent by reusing these variants with `viewport` (from the same file) for `whileInView` triggers. `src/lib/gsap.ts` registers GSAP's `ScrollTrigger`/`SplitText` plugins once and exports a shared `prefersReducedMotion()` check for the handful of effects driven by GSAP instead of framer-motion.

**Visual/theme system** (`src/index.css`): light-first glassmorphism (lavender-white background, indigo→violet gradients) with a dark mode. Tokens are HSL custom properties on `:root`, overridden under `.dark`. The `.dark` class on `<html>` is toggled by `useTheme` (`src/hooks/use-theme.ts`, persisted to `localStorage` key `sp-theme`); an inline script in `index.html` applies it before first paint. Extra tokens: `--glass`/`--glass-opacity`/`--glass-border` (the `.glass` component class), `--navy` (contact band + footer), `--text-gradient-start/mid/end` (`.text-gradient`). Shared component classes: `.glass`, `.eyebrow`, `.section-title`, `.btn-gradient`, `.btn-outline`, `.ink-card` (dark project cards). The hero visual is a photographic workspace (`public/images/hero-workspace.webp` + a 720w variant for `srcSet`), edge-faded with a CSS mask and dimmed in dark mode, with animated glass panels layered on top (`src/components/hero/HeroScene.tsx`). All other decorative art (project illustrations, trophy, cap, envelope, logo) is hand-built inline SVG/CSS. Fonts: Plus Jakarta Sans (UI), JetBrains Mono (code), Caveat (neon sign).

**UI components** (`src/components/ui/`): shadcn/ui primitives (Radix UI + `class-variance-authority` + Tailwind), generated via the shadcn CLI per `components.json` (style: default, baseColor: slate, no RSC). Path aliases: `@/components`, `@/components/ui`, `@/lib`, `@/hooks` all resolve under `src/` (configured in both `tsconfig.json` and `vite.config.ts`). Prefer adding new shadcn components via the CLI rather than hand-writing Radix wrappers, to stay consistent with the existing set.

**Contact form**: `ContactSection.tsx` (form opens in a dialog from the "Contact Me" button) posts directly to Formspree (`https://formspree.io/f/xwvgvenl`) client-side — there is no backend/API route in this project. Includes a honeypot field (`_gotcha`) for spam filtering.

**Content lives in `src/data/portfolio.ts`**: profile/links, projects, timeline (experience + education), achievements, certifications, and the tech-stack icon list (Devicon via jsDelivr, pinned version). It mirrors `public/resume.pdf` — when the resume changes, update this file. `public/senthil.jpg` is the About portrait.

**Section concepts** (each is an original interaction, not a template — keep them distinct):
- Hero: `hero/NeuralField.tsx` (canvas particle network, pauses off-screen), a "Now shipping" slide rotator (`useRotate`), and `hero/LiveDesk.tsx` — the workspace photo drawn object-cover by hand so overlays pin to its pixel coordinates (1240×1269): a two-plane spinning hologram brain + scrolling code on the monitor, laptop pulse, headphone sound waves, mug steam, running desk LEDs, and a robot cut into sprites (`robot-body`/`robot-arm.webp`) that waves "Hi there!" and shuffles. The robot and brain were removed from `hero-workspace.webp` (row-interpolated fill), so the original photo must not be restored without also dropping those sprites.
- About: a scroll-linked statement that lights up word by word (`useScroll` on the paragraph, key phrases marked with `*` in the source string), an arched portrait with clip-path reveal + scroll parallax and a Caveat signature, count-up stats and CTAs.
- Projects: carousel of `.ink-card`s; hover runs a scan beam; clicking opens `projects/ProjectModal.tsx` (case study with an animated `projects/FlowDiagram.tsx` built from each project's `flow` steps, prev/next + arrow keys).
- "Work With Me" (`ServicesSection.tsx`, id `services`): pick a need (6 tiles) and a blueprint card assembles — deliverables, a 4-phase plan, stack (`TechIcon`) and the shipped project that proves it (`openProject`). Everything maps to resume work; no prices or invented clients. "Start this project" links to #contact.
- Skills: a 3D perspective deck of six experiments — the front card runs a miniature demo from `skills/Demos.tsx` with hypothesis, instruments (`TechIcon`) and evidence links; the rest wait angled at the sides (desktop). Arrows/keys/dots/swipe rotate it; it auto-cycles until the user interacts.
- Experience: `git log --graph` — roles are tagged releases on `main`, the degree is an `education` branch merged at graduation; commits expand into a "diff" of resume bullets.
- Achievements: spotlight cards (pointer-follow glow) with a slide-up story drawer (always shown on touch).

**Helpers**: `src/hooks/use-fx.ts` (`isTouch`, `prefersReduced`, `useRotate`); `src/lib/events.ts` — `openProject(id)` scrolls to Projects and opens that case study from anywhere (listened to in `ProjectsSection`).
