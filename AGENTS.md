# AGENTS.md — Kazi Shah Hamza Portfolio (VS Code + Pop!_OS Workbench)

This file is the authoritative engineering specification for **Antigravity** and any AI coding agent building or maintaining this repository.

## 1. Project Identity & Vision
- **Owner:** Kazi Shah Hamza (`KaziShahHamza`)
- **Theme Concept:** A fully interactive **VS Code + Pop!_OS Linux Desktop Workbench** portfolio. Every route, tab, sidebar file, split-editor, and integrated terminal feels like a real, responsive IDE.
- **v1 Routes:**
  - `/` (`Home.tsx`) — Full-length workbench landing page (3 featured projects + Education)
  - `/projects` (`Projects.tsx`) — All 5 curated projects (including `Mridha-Lighting-Palace` / `mlpbd.com`) + Building Next roadmap
  - `/projects/[slug]` (`MediSync-BD.tsx`, `wildfire-prediction-app.tsx`, `Seven-Wear-BD.tsx`, `RecipeBook-JavaFX.tsx`, `Mridha-Lighting-Palace.tsx`) — Case Study (with `Techs Used` placed above `Problem Statement`)
  - `/about` (`About.tsx`) — Redesigned bio hero, CSE education, layered skills
  - `/contact` (`Contact.tsx`) — Contact form, availability, socials
- **v2 Deferred:** `/writing` (Dev.to API sync) is out of scope for v1.

## 2. Tech Stack (Frontend-Only, Zero Database)
- **Framework:** Next.js (App Router, React Server Components)
- **Language:** TypeScript (`strict: true`)
- **Styling:** Plain Tailwind CSS + CSS variables for **VS Code Dark (One Dark Pro)** and **VS Code Light Modern** (`next-themes`, `defaultTheme="dark"`)
- **Motion:** Framer Motion (subtle IDE transitions, hover lifts, drawer/modal springs; always respect `useReducedMotion()`)
- **Icons:** `lucide-react` + `react-icons` (real brand logos for all tech pills) + inline SVG social icons (always pair icon + name)
- **Site Icon:** `src/app/icon.svg` (`KSH` gradient monogram)
- **Tailwind v4 Dark Mode:** `globals.css` uses `@custom-variant dark (&:where(.dark, .dark *));` so `dark:` utilities follow `next-themes` class toggle rather than OS preference.
- **Content:** Typed TypeScript data (`src/data/*.ts`) + optional MDX (`src/content/projects/*.mdx`)
- **Contact:** Next.js Route Handler (`src/app/api/contact/route.ts`) + Resend
- **Deployment:** Vercel

## 3. Interactive VS Code Shell Rules (Critical)
The IDE chrome is **functional**, not decorative:
1. **VS Code Title Bar (`42px`):**
   - *(Pop!_OS top bar was intentionally removed for a cleaner viewport.)*
   - Window controls (`#E06C75`, `#E5C07B`, `#98C379`), menu labels, centered **Command Palette trigger** (`KaziShahHamza — portfolio-2026 (Ctrl+K)` — opens on click or `Ctrl+K` / `Cmd+K` to jump to any page, project, or action), **Dark/Light toggle**, and **`View CV`** button (opens inline `CVPreviewModal` with Download PDF & Open Tab options).
2. **Activity Bar (`48px` desktop) & File Explorer (`240px` desktop):**
   - Clicking Explorer files (`Home.tsx`, `Projects.tsx`, `About.tsx`, `Contact.tsx`, `MediSync-BD.tsx`, `wildfire-prediction-app.tsx`, `Seven-Wear-BD.tsx`, `RecipeBook-JavaFX.tsx`, `Mridha-Lighting-Palace.tsx`) navigates via Next.js `<Link>` / `useRouter` and syncs the active Editor Tab.
   - Clicking `config/feature-flags.json` or `config/learning.json` scrolls/navigates to that section.
   - Clicking `public/Kazi_Shah_Hamza_CV.pdf` opens the inline `CVPreviewModal` (view first, then download PDF if needed).
   - **Mobile (`< 768px`):** Hide the persistent Activity Bar and File Explorer; render a top-left Explorer toggle icon in the Title Bar that opens the File Explorer as a **slide-out drawer**. Keep Editor Tabs horizontally scrollable.
3. **Editor Tabs, Breadcrumbs & VS Code Pets (`VSCodePets.tsx`):**
   - The empty right-hand space of `EditorTabs` hosts a playful pixel-art **Dog + bouncing ball** and gliding **Blue Bird**; the empty right-hand space of `Breadcrumbs` hosts a strolling/napping **Cat** and crawling **Snake** (all click-interactive and `useReducedMotion`-aware).
4. **Bottom Status Bar (`24px` compact):**
   - Shows `><` remote badge, `⎇ main*`, `0 errors · 0 warnings`, current route's file type (`TypeScript JSX`), and `UTF-8 · Prettier ✓`.

## 4. Feature Flag, Home Order & Asset Rules
- **Home Section Order (`src/app/page.tsx`):**
  1. `HeroWorkbench` (recruiter-friendly intro, `Download CV` inline with primary CTAs, social icons + Gmail `kazihamza.swe@gmail.com`, 29-tech categorized stack, portrait-only box)
  2. `01 // Custom Telemetry Panel` — GitHub Telemetry + Tech Industry Myth True/False Quiz (swaps to `LeetCodeStatsCard` when `NEXT_PUBLIC_SHOW_LEETCODE=true`)
  3. `02 // Integrated Terminal Arcade` (`TerminalQuiz.tsx`) — Playable **Dino Run** (scenic pixel-art canvas), **30×14 Snake**, **Tic-Tac-Toe vs Bot**, and **MCQ-only Fun Trivia** (full Dark & Light Modern support)
  4. `03 // Featured Projects` — 3 featured full-card clickable Split-Editor cards (`MediSync-BD`, `wildfire-prediction-app`, `Seven-Wear-BD`). `RecipeBook-JavaFX` and `Mridha-Lighting-Palace` (`mlpbd.com`) have `featured: false` so they appear on `/projects` and Explorer without crowding the homepage.
  5. `04 // Education` (`EducationSection.tsx`) — B.Sc. in Computer Science and Engineering at Shanto-Mariam University of Creative Technology (March 2022 – August 2026, CGPA 3.55 / 4.00, Final Thesis link)
  6. `05 // config/learning.json` (`LearningRadar`) + `BuildingNextTeaser`
- **Project App Screenshots & Slider Rules (Important):**
  - Directories at `public/images/projects/{MediSync-BD,wildfire-prediction-app,Seven-Wear-BD,RecipeBook-JavaFX,Mridha-Lighting-Palace}/`.
  - **Curation Limit:** **Do NOT show all images in a project's screenshot folder.** Even if 10–15 images are uploaded, only curate and wire **3–5 main pages** into `figmaPreviewScreens` in `src/data/projects.ts` (using clean URL-safe `.png`/`.webp` filenames).
  - **Gallery & Lightbox UX (`CaseStudyImageSlider.tsx`):** Used in both `SplitProjectFigma` (`compact` mode on `/` and `/projects`) and `/projects/[slug]`. Features a fixed-height vertically scrollable inline preview (`265px` compact / `300px` case study) with `.preview-scroll` accent scrollbar, `↕ Scroll` hint pill, thumbnail strip, and `⤢ Zoom` button. Arrows appear **only** inside the full-screen Portal Lightbox Modal (supports `←`/`→` keyboard sliding and `50%`–`250%` zoom).
  - **Status:** `Seven-Wear-BD` has 5 curated screenshots wired; `MediSync-BD` has `liveUrl: "https://medisync-tan.vercel.app"` (`figmaUrl` + screenshots pending for remaining projects).
- **Minimal IDE UX & Transitions (`globals.css`):** Subtle `150ms` hover states (`.ide-card`, `.ide-subcard`, `.preview-scroll`, arrow nudges, `active:scale-[0.98]`, thin scrollbars) with `prefers-reduced-motion` support — keep animations minimal and VS Code-authentic.

## 5. Dual Theme Color Tokens
### Dark Mode (Default — VS Code One Dark Pro)
- Backdrop / Activity Bar: `#181A1F`
- Linux Top Bar: `#111317`
- Sidebar Explorer: `#1B1E24`
- Editor Surface / Cards: `#1E2127`
- Borders: `#2B303B` / `#333842`
- Primary Accent / Status Bar: `#007ACC`
- Syntax Accents: Blue `#61AFEF`, Cyan `#56B6C2`, Green `#98C379`, Yellow `#E5C07B`, Purple `#C678DD`, Red `#E06C75`
- Text: Primary `#FFFFFF` / `#E5E9F0`, Secondary `#ABB2BF`, Muted `#636D83`

### Light Mode (VS Code Light Modern)
- Backdrop / Activity Bar: `#F8F8F8`
- Linux Top Bar: `#EFEFEF`
- Sidebar Explorer: `#F3F3F3`
- Editor Surface / Cards: `#FFFFFF`
- Borders: `#E5E5E5` / `#D4D4D4`
- Primary Accent / Status Bar: `#005FB8`
- Syntax Accents: Blue `#005FB8`, Teal `#098658`, Green `#16825D`, Amber `#B45309`, Purple `#7C3AED`, Red `#CD3131`
- Text: Primary `#1F1F1F`, Secondary `#475569`, Muted `#6E7781`

## 6. Directory Structure
```text
public/
├── Kazi_Shah_Hamza_CV.pdf
└── images/
    ├── hamza-portfolio.jpg
    └── projects/
src/
├── app/
│   ├── layout.tsx              # PopOSBar + VSCodeShell + CommandPalette + StatusBar
│   ├── page.tsx                # Home.tsx
│   ├── projects/
│   │   ├── page.tsx            # Projects.tsx
│   │   └── [slug]/page.tsx     # Case study ([slug].tsx)
│   ├── about/page.tsx          # About.tsx
│   ├── contact/page.tsx        # Contact.tsx
│   └── api/contact/route.ts    # Resend contact handler
├── components/
│   ├── ide/                    # PopOSBar, TitleBar, ActivityBar, FileExplorer, MobileDrawer, EditorTabs, Breadcrumbs, CommandPalette, StatusBar
│   ├── home/                   # HeroWorkbench, StackBar, GitHubTelemetry, TechMythQuizCard, LeetCodeStatsCard, SplitProjectFigma, LearningRadar, TerminalQuiz, BuildingNextTeaser
│   ├── projects/               # ProjectFilter, CaseStudyArchitecture, TechPill
│   └── contact/                # ContactForm
├── data/
│   ├── profile.ts
│   ├── projects.ts             # Real project stacks & problem statements
│   ├── roadmap.ts
│   ├── learning.ts
│   └── quiz.ts                 # Tech Myth True/False + Output Quiz
└── lib/
    ├── github.ts               # Real GitHub API (915+ contribs, 52 repos, 52-week heatmap, revalidate: 3600)
    ├── leetcode.ts
    └── feature-flags.ts
```

## 7. Git Workflow Rule
- **Never edit or commit directly on `main`.** Always create a new feature branch (e.g., `git checkout -b feat/<feature-name>`) before making any code or documentation changes.

## 8. Verification Commands
Always run before completing any milestone:
```bash
npm run lint
npx tsc --noEmit
npm run build
```

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
