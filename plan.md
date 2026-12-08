# Implementation Plan — VS Code + Pop!_OS Portfolio (`plan.md`)

**Owner:** Kazi Shah Hamza (`KaziShahHamza`)
**Target Agent:** Antigravity
**Architecture:** Next.js (App Router) + TypeScript + Plain Tailwind CSS + Framer Motion
**Deployment:** Vercel (Frontend-Only, Zero Database)

---

## 1. Real Data & Content Grounding
Use real portfolio data (no synthetic placeholder numbers):
- **GitHub Stats (`@KaziShahHamza`):** 915 contributions (last year), 52 total public repos, 37-day current streak, language breakdown (TypeScript, JavaScript, Jupyter Notebook, CSS, C++, Python).
- **Curated Projects (5 total on `/projects`, 4 featured on `/`):**
  1. `MediSync-BD` (featured) — Personal health platform (medications, vitals, AI chat, A4 emergency card, blood donor directory).
  2. `wildfire-prediction-app` (featured) — Live ML web app from university wildfire prediction thesis using Random Forest & Google Earth Engine.
  3. `Seven-Wear-BD` (featured) — Minimalist online storefront & admin panel for Bangladesh with 64-district COD and live order tracking (`sevenwear.live`).
  4. `RecipeBook-JavaFX` (featured) — Personal & social desktop recipe manager with auth, filtering, and Love/Save interactions.
  5. `Mridha-Lighting-Palace` (`/projects` only, `featured: false`) — Client production website at `mlpbd.com` built with React 19, Vite, and Plain CSS.
- **LeetCode Gate (`NEXT_PUBLIC_SHOW_LEETCODE=false`):**
  - Hidden completely until 100+ problems are solved.
  - While hidden, the **Tech Myth True/False & Dev Quiz** occupies the right-hand slot in `01 // CUSTOM TELEMETRY PANEL` beside GitHub Telemetry.

---

## 2. Interactive IDE Shell & Pages

### Global Shell (`src/components/ide/`)
- **Pop!_OS Top Bar:** Workspace label, live `Asia/Dhaka` (`UTC+6:00`) clock with `Dhaka, BD 🇧🇩`, `Pop!_OS · 100%`.
- **VS Code Title Bar:** Window controls, menu bar, `Ctrl+K` / `Cmd+K` **Command Palette**, Dark/Light toggle (**One Dark Pro** ↔ **VS Code Light Modern**), `Download CV ↓`.
- **Activity Bar + File Explorer (Desktop) / Slide-Out Drawer (Mobile):** Live Next.js routing for `Home.tsx`, `Projects.tsx`, `About.tsx`, `Contact.tsx`, project files, `config/*.json`, and `Kazi_Hamza_CV.pdf`.
- **Editor Tabs + Breadcrumbs + Bottom Status Bar:** Tracks active route dynamically.

### Page Breakdown
1. **Home (`/` — `Home.tsx`):**
   - **Hero Workbench:** `// export default function Developer() {`, animated gradient `Kazi Shah Hamza`, `Dhaka, Bangladesh 🇧🇩 · UTC+6:00`, CTAs, social icon buttons, `IMG portrait.png (1:1)` preview tab (`hamza-portfolio.jpg`), and `STACK:` icon+name bar.
   - **01 // Custom Telemetry Panel (Before Projects):** Live GitHub stats + 52-week contribution heatmap on the left; **Tech Myth True/False Quiz** on the right (swaps to LeetCode stats when `SHOW_LEETCODE=true`).
   - **02 // Split-Editor Project Inspectors:** Left pane shows Problem Statement, Techs Used (icon+name), `Read Case Study →`, `GitHub Source ↗`; right pane shows `.fig [Preview]` dotted Figma canvas + `Open in Figma ↗`.
   - **03 // `config/learning.json`:** Currently Learning (`System Design`, `Docker`, `AI Agents`) vs. Planned to Learn (`AWS`, `GraphQL`, `Rust`).
   - **04 // Integrated Terminal:** Interactive **Guess the Output** / **True-False** terminal quiz with streak counter.
   - **Building Next · v2 + Contact CTA + Workspace Footer.**
2. **Projects (`/projects` — `Projects.tsx`):** Category filter (`All`, `Full-Stack`, `E-Commerce`, `AI/ML`), Split-Editor Project+Figma inspectors, and **Building Next** roadmap cards.
3. **Case Study (`/projects/[slug]`):** Live Demo / GitHub / Figma links, App + Figma previews, **Problem Statement**, **Motivation**, **Target User Profiles**, **System Architecture** diagram, and **Techs Used** icon+name pills.
4. **About (`/about` — `About.tsx`):** Bio, CSE education, layered skills, engineering approach.
5. **Contact (`/contact` — `Contact.tsx`):** Availability status, validated contact form (`/api/contact` + Resend), direct social links.

---

## 3. Phased Build Plan for Antigravity

### Phase 1: Scaffold & Dual-Theme Tokens
- [x] Initialize Next.js App Router (TypeScript, Tailwind CSS, `src/`).
- [x] Install `framer-motion`, `lucide-react`, `next-themes`, `resend`.
- [x] Configure `Inter` and `JetBrains Mono` via `next/font/google`.
- [x] Define CSS variables for **VS Code One Dark Pro** and **VS Code Light Modern** in `globals.css`.

### Phase 2: Functional VS Code Shell
- [x] Build `PopOSBar` (live `UTC+6:00` Dhaka clock), `TitleBar` (Dark/Light toggle + `Download CV`), `ActivityBar`, `FileExplorer`, and mobile `SlideOutDrawer`.
- [x] Build `EditorTabs`, `Breadcrumbs`, `StatusBar`, and `CommandPalette` (`Ctrl+K` / `Cmd+K`).

### Phase 3: Data, Telemetry & Quiz
- [x] Create `src/data/profile.ts`, `projects.ts`, `roadmap.ts`, `learning.ts`, and `quiz.ts`.
- [x] Implement `src/lib/github.ts` (real GitHub API with ISR `revalidate: 3600` + fallback) and `src/lib/feature-flags.ts`.
- [x] Build `GitHubTelemetry`, `TechMythQuizCard` (shown when `SHOW_LEETCODE=false`), `LeetCodeStatsCard` (shown when `SHOW_LEETCODE=true`), and `TerminalQuiz`.

### Phase 4: Pages & Split-Editor Inspectors
- [x] Build `Home.tsx` (`/`), `Projects.tsx` (`/projects`), Case Study (`/projects/[slug]`), `About.tsx` (`/about`), and `Contact.tsx` (`/contact`) + `/api/contact`.
- [x] Ensure every project inspector pairs code/details with its Figma `.fig [Preview]` pane.

### Phase 5: Verification & Vercel Deploy
- [x] Verify mobile slide-out Explorer drawer (`390px`), keyboard `Ctrl+K` navigation, and Light Modern contrast (`@custom-variant dark`).
- [x] Polish pass (`feat/ui-polish`): `KSH` gradient favicon, recruiter-friendly Hero + categorized 29-tech stack with `react-icons`, top-bar `VSCodePets`, Light/Dark scenic Dino Run + 30×14 Snake + Tic-Tac-Toe + MCQ Fun Trivia, full-card clickable projects, redesigned About hero, and `Mridha-Lighting-Palace` on `/projects`.
- [x] Run `npm run lint`, `npx tsc --noEmit`, `npm run build`.
- [ ] Drop real app screenshots into `public/images/projects/<slug>/` and wire `imagePath` in `src/data/projects.ts`.
- [ ] Deploy to Vercel with `GITHUB_TOKEN`, `RESEND_API_KEY`, and `NEXT_PUBLIC_SHOW_LEETCODE=false`.

---

## 4. Commit & PR Plan (Feature Branches Only)
Never edit or commit directly on `main`. Build in 5 verified commits:
1. **`feat: data layer, github telemetry, and assets`** — Portrait asset, `src/data/*.ts` (4 curated projects), `src/lib/github.ts`, `src/lib/feature-flags.ts`, `.env.example`.
2. **`feat: functional VS Code + Pop!_OS IDE shell`** — `PopOSBar`, `TitleBar`, `ActivityBar`, `FileExplorer`, `MobileDrawer`, `EditorTabs`, `Breadcrumbs`, `CommandPalette`, `StatusBar`.
3. **`feat: home workbench page`** — `HeroWorkbench`, `GitHubTelemetry`, `TechMythQuizCard`, `SplitProjectFigma`, `LearningRadar`, `TerminalQuiz`, `BuildingNextTeaser`.
4. **`feat: projects, case studies, about, and contact pages`** — `/projects`, `/projects/[slug]`, `/about`, `/contact`, `/api/contact`.
5. **`chore: responsive polish and final verification`** — Mobile `390px` drawer checks, Light/Dark contrast, lint/typecheck/build pass.
