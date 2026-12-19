# Getting started

## Requirements

- **Node 20** (Next 14 needs at least 18.17). The repo pins it in `.nvmrc`.
- npm (comes with Node).
- Git and, for PRs, the GitHub CLI (`gh`).

If `node -v` shows an older version, install Node 20 with nvm:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
source ~/.bashrc
nvm install 20
```

Shells that don't read `~/.bashrc` (scripts, some tools) still see the system Node. Load nvm first: `source ~/.nvm/nvm.sh`.

## Run locally

```bash
git clone https://github.com/oussamaallaoui/netgraph-landing.git
cd netgraph-landing
nvm use
npm install
npm run dev
```

The site runs on http://localhost:3000.

**Beta signups locally.** The landing page shows the #47 notice and has no signup form. Since #62, `POST /api/subscribe` answers `403` `{"error":"Les inscriptions ne sont pas encore ouvertes."}` and stores nothing. A local check does not need `SIGNUP_STORE=memory` or Upstash credentials. Those credentials are only on Vercel. `SIGNUP_STORE=memory` remains available for the unused storage code. `SIGNUP_STORE` is ignored on Vercel. Never put real credentials in a local `.env*` file, and use only fake addresses (`test+qa1@netgraph.test`). Do not POST to production.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (run it before opening a PR) |
| `npm start` | Serve the production build |
| `npm test` | Unit tests (Vitest) |

## Trying the contact import locally

`/essayer` runs entirely in your browser. Use **« Essayer avec des contacts d'exemple »** or `lib/fixtures/Connections.sample.csv`. If you test with your own LinkedIn export, keep it outside the repository (for example in `~/Downloads`) and never commit it.

## Environment variables

The try-it page needs none. Since #62, `POST /api/subscribe` does not call Redis, so a local refusal does not need the Upstash variables. The unused storage code still names the variables listed in [Deployment](deployment.md): `KV_REST_API_URL` and `KV_REST_API_TOKEN`, plus `VERCEL` and `VERCEL_ENV`. Locally, `SIGNUP_STORE=memory` selects the in-memory store for that unused code. Those variables are set in Vercel. Never commit them, and never put real credentials in a local `.env*` file.
