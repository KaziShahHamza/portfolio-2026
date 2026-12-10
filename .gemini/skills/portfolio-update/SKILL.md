---
name: portfolio-update
description: Standard workflow for updating Kazi Shah Hamza's portfolio (adding/editing projects, curating screenshots, updating skills/AI tips/learning, running verification, and opening a PR to main). Use whenever the user asks to update or add content to the portfolio.
---

# Portfolio Update Skill

Follow these steps automatically whenever updating `portfolio_01` (`KaziShahHamza/portfolio-2026`), including steps the user might forget to ask for:

## 1. Branch Safety (Never Edit `main`)
1. Check `git status` and current branch.
2. If on `main` (or another finished branch), pull latest `main` and create a fresh branch:
   ```bash
   git checkout main && git pull origin main
   git checkout -b feat/<short-topic>
   ```

## 2. Content & Asset Rules
- **Projects (`src/data/projects.ts`):**
  - Curate **3–5 main screenshots** max in `figmaPreviewScreens` (never dump all raw screenshots).
  - Use clean, URL-safe `.png`/`.webp` filenames under `public/images/projects/<slug>/`.
  - Keep `featured: true` limited to the top 3 homepage projects unless asked otherwise.
- **Tech Stack (`src/data/profile.ts` + `src/components/projects/TechPill.tsx`):**
  - If adding a new tech name to `profile.ts` or `projects.ts`, ensure `TechPill.tsx` maps it to a real brand icon (`react-icons` / `lucide-react`) with good contrast in both Dark and Light themes.
- **AI Tips (`src/data/ai-tips.json`):**
  - Keep tips concise (1–2 lines) and written for everyday non-coder users.
- **CV (`public/Kazi_Shah_Hamza_CV.pdf`):**
  - If the user replaces the CV PDF, keep the exact filename `Kazi_Shah_Hamza_CV.pdf` so `CVPreviewModal` and Explorer links stay valid.

## 3. Pre-PR Security & Hygiene Check
Before committing, verify:
- No `.env*`, API keys, or tokens are staged (`git status`).
- Any new external `<a target="_blank">` links include `rel="noopener noreferrer"`.
- `src/app/api/contact/route.ts` input validation and `CONTACT_FROM_EMAIL` / `CONTACT_TO_EMAIL` handling remain intact.

## 4. Mandatory Verification
Always run all three before committing:
```bash
npm run lint
npx tsc --noEmit
npm run build
```

## 5. Commit, Push & Open PR
1. Stage and commit with a clear conventional commit message (`feat:`, `fix:`, `style:`, `chore:`).
2. Push the branch (`git push -u origin <branch>`).
3. Open a Pull Request into `main` (via `github-mcp` `create_pull_request` or share the PR link) summarizing the changes and verification results.
