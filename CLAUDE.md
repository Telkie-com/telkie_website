# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev        # next dev at http://localhost:3000
npm run build      # next build → static site in ./out (output: "export")
npm run lint       # eslint (flat config, eslint-config-next core-web-vitals + typescript)
npx tsc --noEmit   # typecheck (no separate script)

VERCEL_GIT_COMMIT_REF=uat npm run build   # build in UAT mode locally (noindex, uat.telkie.com URLs)
npx serve out     # preview a build — `npm run start` does not work with output: "export"
```

Use `npm run lint` and `npm run build` to check code and static exports. After building, run `node scripts/verify-static-export.mjs production` (or `uat` after a UAT build) to check exported search settings.

## What this is

A single-page marketing site for Telkie (WeChat guest messaging for hotels), built on Next.js 16 App Router + React 19 + Tailwind v4, statically exported and deployed to Vercel.

- **Static export is a hard constraint.** `next.config.ts` sets `output: "export"`. No server actions, route handlers with dynamic behavior, middleware, or `next/image`. Images use plain `<img>` with an `// eslint-disable-next-line @next/next/no-img-element` comment. `robots.ts` and `sitemap.ts` declare `export const dynamic = "force-static"`.
- **Deploy & environments:** a single Git-connected Vercel project (company team account) builds every pushed branch with `next build` → `out/`. There is no deploy workflow in the repo; Vercel deploys on push.
  - `main` → **production** at `https://telkie.com` (indexed).
  - `uat` → **UAT** at `https://uat.telkie.com` (`noindex`, robots `Disallow: /`) — a Vercel domain assigned to the `uat` Git branch.
  - Any other branch/PR → throwaway preview at `*.vercel.app` (also `noindex`).
  - `src/lib/site.ts` derives `IS_PRODUCTION` and `SITE_URL` from Vercel's build-time `VERCEL_GIT_COMMIT_REF` / `VERCEL_BRANCH_URL`; `layout.tsx` (metadataBase, OG, JSON-LD, robots meta) and `robots.ts` / `sitemap.ts` all read from it. Locally both vars are unset, so a plain `npm run build` produces the production output.
  - The checkout is linked to the Vercel project via a gitignored `.vercel/` directory, so `vercel` CLI commands work here without re-linking. Never commit it.
- **No client components.** Everything under `src/` is a server component (no `"use client"` anywhere). `Reveal` is a pure-CSS fade-up keyed off `--reveal-delay`, not an IntersectionObserver — keep it that way unless interactivity is genuinely needed.

## Delivery pipeline

`uat` is the shared staging branch; `main` is production. Two gates: "put this on staging?" (Gate 1) and the release PR (Gate 2). The rules that matter when working in a session:

- **`main` only changes when a human merges a PR.** The `main: production` ruleset requires a PR with 1 approval (repo admins may bypass, on PRs only). Nothing in this repo — CI or bot — merges into `main`.
- **`uat` accepts direct merges; it does not require PRs.** Iris's connector merges `iris/*` → `uat` via the GitHub merge API after the requester says yes, so a `pull_request` rule on `uat` would block her (`GH013`). The `uat: integration` ruleset only blocks force-push and deletion. Engineers push or PR into `uat` as they like.
- **CI is read-only.** `.github/workflows/ci.yml` runs `verify` on pushes to `iris/**` and `uat`, and on PRs into `main`. The job audits dependencies, runs lint, and checks the robots directives, canonical URL, and sitemap in both production and UAT static exports. Keep `permissions: contents: read`.
- **Release:** an admin asks Iris to open the `uat` → `main` PR (or opens one by hand), reviews uat.telkie.com, approves and merges with a **merge commit** (not squash). Then `uat` is fast-forwarded to `main` so the branches reconverge. Iris never nudges about, approves or merges the release PR.
- **The release is all-or-nothing.** To keep a change off production, revert it on `uat` first (a revert commit or PR into `uat`). Never reset `uat` to undo a merge.
- **Hotfix:** PR into `main`, then merge `main` → `uat` so staging catches up.
- Iris's GitHub App has `contents: write`; connector code keeps her off `main`, and the `main` ruleset makes that a GitHub guarantee. Her operating instructions live in her Slack/agent config, not in this repo.

## Structure

- `src/app/page.tsx` — the whole site: `Nav`, then `<main>` containing the sections in page order (`Hero → WhatIs → ScanToService → SharedInbox → Features → Showcase → Security → CTA`), then `Footer`. Reordering or adding a section means editing this one file; new sections go inside `<main>`.
- `src/app/layout.tsx` — Geist fonts, `<Metadata>` (OG/Twitter/canonical), and Organization JSON-LD. Page title/description live here.
- `src/app/globals.css` — shared colors, borders, panel radius and section styles. Tailwind v4 is wired through `postcss.config.mjs`.
- `src/components/` — flat; layout primitives (`container`, `split-section`, `card`, `section-heading`, `image-band`, `button`, `reveal`, `icons`) plus one file per page section.
- `public/images/` — web-served assets (`lifestyle/`, `logo/`, `feature-ui/`). The root-level `images/` directory is tracked in git but not served; it holds raw/original source files (deck exports, unoptimized PNGs, some paths with spaces) — resize/compress into `public/images/` before using anything from it.
- `reference_do_not_commit_to_github/` — untracked local reference material; never `git add` it.

## Design system

Read [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) for shared colors, border treatments, spacing and component usage.

## Notes

- `AGENTS.md` is regenerated by `next dev` (see its header); keep the `@AGENTS.md` import above rather than inlining its content. Consult `node_modules/next/dist/docs/` for Next.js 16 APIs — they differ from older versions.
- `README.md` is the untouched `create-next-app` boilerplate; it is not a source of project-specific guidance.
