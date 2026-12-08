# Kazi Shah Hamza — Portfolio Workbench (`portfolio-2026`)

An interactive **VS Code + Pop!_OS Linux Desktop Workbench** developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Resend**.

## Features
- **Functional IDE Chrome:** Pop!_OS top bar with live `Asia/Dhaka` (`UTC+6:00`) clock, VS Code title bar with `Ctrl+K` / `Cmd+K` Command Palette, dual theme toggle (**One Dark Pro** ↔ **VS Code Light Modern**), Activity Bar, File Explorer (slide-out drawer on mobile `< 768px`), Editor Tabs, Breadcrumbs, and Bottom Status Bar.
- **Live GitHub Telemetry & Interactive Quizzes:** 52-week contribution heatmap, language breakdown, feature-flagged LeetCode slot (`NEXT_PUBLIC_SHOW_LEETCODE=false` swaps in the **Tech Myth True/False Quiz**), plus an **Integrated Terminal Output Quiz** with streak tracking.
- **Curated Flagship Case Studies:** Split-editor project & `.fig [Preview]` inspectors for `MediSync-BD`, `Seven-Wear-BD`, `wildfire-prediction-app`, and `RecipeBook-JavaFX`.

## Local Development
```bash
npm install
npm run dev
```

## Verification
```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Environment Variables (Vercel)
Copy `.env.example` to `.env.local` and configure:
- `NEXT_PUBLIC_SHOW_LEETCODE=false`
- `GITHUB_TOKEN` *(optional — enables live GitHub GraphQL telemetry)*
- `RESEND_API_KEY` *(enables email delivery via `/api/contact`)*
- `CONTACT_TO_EMAIL=kazihamza.swe@gmail.com`
