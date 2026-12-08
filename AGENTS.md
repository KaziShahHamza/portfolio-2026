# AGENTS.md — Kazi Shah Hamza Portfolio (VS Code + Pop!_OS Workbench)

This file is the authoritative engineering specification for **Antigravity** and any AI coding agent building or maintaining this repository.

## 1. Project Identity & Vision
- **Owner:** Kazi Shah Hamza (`KaziShahHamza`)
- **Theme Concept:** A fully interactive **VS Code + Pop!_OS Linux Desktop Workbench** portfolio. Every route, tab, sidebar file, split-editor, and integrated terminal feels like a real, responsive IDE.
- **v1 Routes:**
  - `/` (`Home.tsx`) — Full-length workbench landing page
  - `/projects` (`Projects.tsx`) — Curated 2–5 projects + Building Next roadmap
  - `/projects/[slug]` (`MediSync-BD.tsx`, `Seven-Wear-BD.tsx`, `wildfire-prediction-app.tsx`, `RecipeBook-JavaFX.tsx`) — Case Study
  - `/about` (`About.tsx`) — Bio, education, layered skills
  - `/contact` (`Contact.tsx`) — Contact form, availability, socials
- **v2 Deferred:** `/writing` (Dev.to API sync) is out of scope for v1.

## 2. Tech Stack (Frontend-Only, Zero Database)
- **Framework:** Next.js (App Router, React Server Components)
- **Language:** TypeScript (`strict: true`)
- **Styling:** Plain Tailwind CSS + CSS variables for **VS Code Dark (One Dark Pro)** and **VS Code Light Modern** (`next-themes`, `defaultTheme="dark"`)
- **Motion:** Framer Motion (subtle IDE transitions, hover lifts, drawer/modal springs; always respect `useReducedMotion()`)
- **Icons:** `lucide-react` + inline SVG tech/social icons (always pair icon + name or clean icon buttons)
- **Content:** Typed TypeScript data (`src/data/*.ts`) + optional MDX (`src/content/projects/*.mdx`)
- **Contact:** Next.js Route Handler (`src/app/api/contact/route.ts`) + Resend
- **Deployment:** Vercel

## 3. Interactive VS Code Shell Rules (Critical)
The IDE chrome is **functional**, not decorative:
1. **Pop!_OS Linux Top Bar (`32px`):**
   - Left: `Workspaces` / `Applications` (quick route switcher or scroll-to-section menu).
   - Center: Live `Asia/Dhaka` (`UTC+6:00`) clock formatted as `DDD MMM D · h:mm A · Dhaka, BD 🇧🇩 (UTC+6:00)` (client-side interval with SSR fallback).
   - Right: `Pop!_OS · 100%` status indicator.
2. **VS Code Title Bar (`42px`):**
   - Window controls (`#E06C75`, `#E5C07B`, `#98C379`), menu labels, centered **Command Palette trigger** (`KaziShahHamza — portfolio-2026 (Workspace)` — opens on click or `Ctrl+K` / `Cmd+K` to jump to any page, project, or action), **Dark/Light toggle**, and **`Download CV ↓`** button.
3. **Activity Bar (`48px` desktop) & File Explorer (`240px` desktop):**
   - Clicking Explorer files (`Home.tsx`, `Projects.tsx`, `About.tsx`, `Contact.tsx`, `MediSync-BD.tsx`, `Seven-Wear-BD.tsx`, `wildfire-prediction-app.tsx`, `RecipeBook-JavaFX.tsx`) navigates via Next.js `<Link>` / `useRouter` and syncs the active Editor Tab.
   - Clicking `config/feature-flags.json` or `config/learning.json` scrolls/navigates to that section.
   - Clicking `public/Kazi_Hamza_CV.pdf` triggers CV download/preview.
   - **Mobile (`< 768px`):** Hide the persistent Activity Bar and File Explorer; render a top-left Explorer toggle icon in the Title Bar that opens the File Explorer as a **slide-out drawer**. Keep Editor Tabs horizontally scrollable.
4. **Bottom Status Bar (`36px`):**
   - Shows `><` remote badge, `⎇ main*`, `0 errors · 0 warnings`, current route's file type (`TypeScript JSX`), and `Dhaka, Bangladesh 🇧🇩 · UTC+6:00 · Prettier ✓`.

## 4. Feature Flag & Dynamic Slot Rules
- **LeetCode Visibility Gate (`NEXT_PUBLIC_SHOW_LEETCODE`):**
  - Default: `"false"`.
  - **When `"false"`:** Completely hide LeetCode stats (no locked card, no `74/100` teaser). **In its place** beside the GitHub Telemetry Panel (`01 // CUSTOM TELEMETRY PANEL`), render the **Tech Myth True/False & Dev Quiz** card so the 2-column grid remains balanced.
  - **When `"true"`:** Render `LeetCodeStatsCard` beside `GitHubStatsCard`, and render the Dev Quiz in the Integrated Terminal section below.
- **Curated Projects Limit:**
  - Show **only 2–5 curated flagship projects** (`MediSync-BD`, `Seven-Wear-BD`, `wildfire-prediction-app`, `RecipeBook-JavaFX`), never all GitHub repos.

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
├── Kazi_Hamza_CV.pdf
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
