# DISCO Cloud landing page — agent guide

The public landing page for `cloud.igdisco.com`. Next 15 static export, React 19, CSS modules: the build writes plain files to `out/`, with no server.

## Hard rules

- **Ticket first.** Every change belongs to a ticket in the Kaneo project DHS (pm.igdisco.com). No ticket, no code: ask for one or create it before implementing.
- **Branches.** Work on a branch from `develop` (`feat/DHS-<n>-short-name`, `fix/…`, `chore/…`) and merge into `develop` through a pull request on GitHub. `master` = released code; never commit or push to `master` or `develop` directly. Push only when Nara says so.
- **Every claim true on the day it goes live.** A new claim, number or price needs Nara's word. Never copy a figure from the design files: they are samples.
- **Copy.** No Thailand or Bangkok anywhere. No certifications, awards, customer stories, customer logos or news.
- **Colours:** hex values only in `app/tokens.css` and `components/art/*` (the drawings). Everything else uses the CSS variables (a test enforces it).
- **Fonts** only through `--font-display`, `--font-body` and `--font-mono`, set in `app/layout.tsx`.
- **Motion.** Every animation stops under `prefers-reduced-motion: reduce`. All content is readable with JavaScript off; a control that needs it carries `data-needs-js`.
- **Static files** of our own live in `public/landing-assets/` only. No `app/favicon.ico`, no `robots.txt`: the build fails if `out/` holds anything that could clash with the Docs site (`scripts/check-out.mjs`).
- **Section ids** stay the design's: `top`, `how`, `products`, `pricing`, `datacenter`, `solutions`, `technology`, `faq`, `sales`.
- **Dependencies** are the ones in `package.json`, at the dashboard's versions. Don't add packages.

## Commands (Node 22; `.nvmrc`)

```bash
npm run dev          # http://localhost:3000
npm run lint && npm run typecheck && npm test && npm run build   # run all four before committing
```

The fonts are committed in `app/fonts/`, with their licences (SIL Open Font License). To look at the result: `python3 -m http.server 8765 --bind 127.0.0.1 -d out`.

## Hosting

Vercel builds and serves the page from the GitHub repo. `master` is the production branch; pull requests and `develop` get preview addresses. GitHub Actions (`.github/workflows/ci.yml`) runs the four checks on pull requests and on `develop` and `master`; it does not deploy.

- The Vercel project's Node.js version must be 22.x (from `engines` in `package.json`; `.nvmrc` is not read), and its Build Command stays `npm run build`, which runs the tests first.
- `NEXT_PUBLIC_DASHBOARD_URL` is set in the Vercel project's settings, for production, on the day sign-up opens. Until then it stays empty and the buttons read "Launching soon".
- Connecting the repo to Vercel and moving the domain are Nara's steps.

## Planning (Superpowers plugin)

For every ticket bigger than a small fix: `brainstorming` → `writing-plans` → `executing-plans` (or `subagent-driven-development`), with `test-driven-development` while building and `verification-before-completion` before saying it's done.

- Put the ticket in the file name and the first line: `docs/superpowers/specs/YYYY-MM-DD-DHS-<n>-<topic>-design.md`, `docs/superpowers/plans/YYYY-MM-DD-DHS-<n>-<name>.md`, starting with `Ticket: DHS-<n>`.
- Commit the spec and plan on the ticket's work branch, with the code. Link the plan in a ticket comment.
- Once Nara approves them, also copy the spec and plan commits to `develop` (docs-only commits, `git cherry-pick -x`, pushed with Nara's go-ahead), so the whole team sees every plan before the code lands. Later changes to an approved spec or plan go to `develop` the same way.
- The plan uses the rules and skills in this file; where they disagree with a Superpowers default, this file wins (e.g. branch from `develop`, push only when Nara says so, pull requests rather than direct merges).
- Worktrees go in `.worktrees/` (ignored by Git).

## Layout

```
app/layout.tsx        fonts, metadata, theme script
app/page.tsx          the sections, in order
app/not-found.tsx     404 page
app/tokens.css        the dark and light colour sets
app/fonts/            the font files and their licences
app/globals.css       resets, helper classes, keyframes, focus ring, reduced motion
content/              the page's wording and its shape, and the docs addresses
components/           one file per section, each with its CSS module and its fixed labels; drawings in components/art/
lib/                  theme; site.ts: links, button and status wording; metadata.ts: title and description
public/landing-assets/  our own static files
scripts/check-out.mjs   checks out/ after the build
tests/                vitest + Testing Library (setup.ts)
docs/design/landing/  the chosen design
```
