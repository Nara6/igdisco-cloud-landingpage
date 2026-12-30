# DISCO Cloud landing page

The public landing page for `cloud.igdisco.com`. A Next.js static export: the build produces plain HTML, CSS and
JavaScript files that need no server.

- Design: `docs/design/landing/` (chosen by Nara on 28 Dec 2026)
- Design doc: `docs/superpowers/specs/2026-12-30-DHS-77-landing-page-design.md`
- Tickets: Kaneo project DHS on pm.igdisco.com (first ticket: DHS-77)
- Related repos (on the office GitLab, group `ig/cidi/igdisco/openstack/cloud`): `api`, `frontend`, `edge`, `infra`

## Commands

Node 20 (`.nvmrc`).

```bash
npm install
npm run dev         # http://localhost:3000
npm run lint
npm run typecheck
npm test
npm run build       # writes out/ and checks it
```

The build downloads the fonts from Google Fonts, so it needs the network. If a download fails, run it again.

`out/` is the finished page: static files at the root, our own under `landing-assets/`, and nothing at `technical/`,
`user/` or `robots.txt`, which belong to the Docs site (`scripts/check-out.mjs` fails the build otherwise). To look at
it: `python3 -m http.server 8765 --bind 127.0.0.1 -d out`.

`NEXT_PUBLIC_DASHBOARD_URL` (see `.env.example`) is read at build time. Empty: the buttons read "Launching soon" and
lead to the contact section. Set to `https://hosting.igdisco.com`: they read "Get started" and "Sign in" and lead to
the dashboard.

`public/landing-assets/share.png` (1200 × 630) is a still of the dark hero. Retake it when the hero changes.

## Hosting

The repo is on GitHub, and Vercel builds and serves the page from it:

- `master` is the production branch. Pull requests and `develop` get preview addresses.
- `NEXT_PUBLIC_DASHBOARD_URL` is set in the Vercel project's settings, for production, on the day sign-up opens. It
  stays empty until then.
- The build needs the network for Google Fonts.
- Connecting the repo to Vercel and moving the domain `cloud.igdisco.com` are Nara's steps.

GitHub Actions (`.github/workflows/ci.yml`) runs lint, type check, tests and build on pull requests and on pushes to
`develop` and `master`. It does not deploy.

## Branches

- `master`: released, stable code
- `develop`: integration branch
- Start work branches from `develop` and merge them back through a pull request.
