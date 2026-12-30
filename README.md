# DISCO Cloud landing page

The public landing page for `cloud.igdisco.com`. A Next.js static export: the build produces plain HTML, CSS and
JavaScript files that need no server.

- Design: `docs/design/landing/` (chosen by Nara on 28 Dec 2026)
- Design doc: `docs/superpowers/specs/2026-12-30-DHS-77-landing-page-design.md`
- Tickets: Kaneo project DHS on pm.igdisco.com (first ticket: DHS-77)
- Related repos (group `ig/cidi/igdisco/openstack/cloud`): `api`, `frontend`, `edge`, `infra`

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

`NEXT_PUBLIC_DASHBOARD_URL` (see `.env.example`) is read at build time.

## Branches

- `master`: released, stable code
- `develop`: integration branch
- Start work branches from `develop` and merge them back through a merge request.
