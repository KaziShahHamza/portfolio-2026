---
name: deploy-release
description: Checklist and automation for deploying Kazi Shah Hamza's portfolio to Vercel, verifying kshamza.me domain & Resend email configuration, and checking production build health. Use when deploying, troubleshooting production, or checking domain/email setup.
---

# Deploy & Release Skill

Follow this checklist when deploying `portfolio-2026` or verifying production:

## 1. Vercel Project & Deployment
- **Project:** `portfolio-2026` (`prj_U03oiqawThvA6FAkYLo4LKUrJbTy`) on Vercel, linked to `KaziShahHamza/portfolio-2026` (`main` = production branch).
- Use `vercel` MCP tools (`list_deployments`, `get_deployment`, `get_runtime_logs`, `get_runtime_errors`) to confirm the latest deployment is `READY` with zero runtime errors.

## 2. Required Vercel Environment Variables
Confirm these are configured in Vercel Project Settings (Production & Preview):
- `RESEND_API_KEY` (Secret)
- `CONTACT_TO_EMAIL` = `kazihamza.swe@gmail.com` (Config)
- `CONTACT_FROM_EMAIL` = `Portfolio Contact <contact@kshamza.me>` (Config)
- `GITHUB_TOKEN` (Secret — prevents GitHub API rate limits for telemetry & per-project commit counts)
- `NEXT_PUBLIC_SHOW_LEETCODE` = `false` (Optional Config)

## 3. Custom Domain & Email (`kshamza.me` on Namecheap + Resend)
- **Vercel Domains:** `kshamza.me` (apex) and `www.kshamza.me` (307 redirect → `kshamza.me`).
- **Resend:** Domain `kshamza.me` verified under `kazishahamza01@gmail.com` with DKIM, SPF, and DMARC records in Namecheap Advanced DNS.
- After any env var change in Vercel, trigger a redeploy so the new values take effect.
