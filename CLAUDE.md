# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm install      # Install dependencies
pnpm dev          # Start dev server (Vite)
pnpm build        # Production build
```

No test runner is configured.

## Architecture

Single-page portfolio website. The entire app is one scroll-based page — React Router is installed but **not used**. Navigation works by scrolling to section `id` anchors via `document.getElementById`.

**Entry point:** `src/main.tsx` → `src/app/App.tsx`

**Sections (rendered top to bottom):**
- `HeroSection` — profile image, bio, links, opens `ContactModal`
- `SkillsSection`, `ProjectsSection`, `EducationSection`, `ContactSection`
- `Navigation` — fixed top bar, smooth-scrolls to section IDs

**Section data** (projects, skills, education) is defined as inline `const` arrays inside each component file — there is no external data source or API.

## Key Conventions

**Imports:**
- `@` alias maps to `src/`
- Images live in `src/imports/` and are imported directly
- Assets referenced as `figma:asset/<filename>` resolve to `src/assets/` (Vite plugin in `vite.config.ts`)

**Styling:**
- Tailwind CSS v4 via `@tailwindcss/vite` plugin
- Theme tokens defined in `src/styles/theme.css` as CSS custom properties — always use these instead of raw hex values when possible
- Core palette: `#0E1424` (background), `#ECECEC` (foreground), `#ADBBC6` (secondary/accent), `#374254` (muted), `#8A8FA3` (muted-foreground), `#1a2332` (card)
- Styles imported via `src/styles/index.css` → `fonts.css`, `tailwind.css`, `theme.css`

**Animation:** Uses `motion` package (v12) imported as `motion/react` — this is the current name for Framer Motion. Scroll-triggered animations use `IntersectionObserver` + local `isVisible` state.

**UI components:** shadcn/ui components are pre-generated in `src/app/components/ui/`. The `ContactModal` is a custom implementation (not the shadcn Dialog).

**Deployment:** GitHub Actions sets `REPO_NAME` env var; `vite.config.ts` uses it to set the `base` path. Resume PDF should be placed at `public/resume.pdf`.
