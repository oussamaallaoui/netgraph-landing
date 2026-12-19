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

**Signup route locally.** The landing page shows the #47 notice and has no signup form. The route on `master` is still the #11 POST route. On production and previews, the route is written to store signups in Upstash Redis. Those credentials are only on Vercel. No production POST was observed at the Sprint 5 close. You don't need them to call the route locally: start the server with an in-memory store instead.

```bash
SIGNUP_STORE=memory npm run dev                       # or: npm run build && SIGNUP_STORE=memory npm start
```

A signup posted to the route then lives in the server process and disappears when it stops. Without `SIGNUP_STORE=memory` (and without credentials), `POST /api/subscribe` answers a clean `500 Erreur serveur` and logs `subscribe: save failed config`. The page has no error screen for that response, because it does not call the route. `SIGNUP_STORE` is ignored on Vercel. Never put real credentials in a local `.env*` file, and use only fake addresses (`test+qa1@netgraph.test`). Do not POST to production.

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

The try-it page needs none. The signup route on `master` uses the Upstash variables listed in [Deployment](deployment.md): `KV_REST_API_URL` and `KV_REST_API_TOKEN`, plus `VERCEL` and `VERCEL_ENV`. Locally, `SIGNUP_STORE=memory` selects the in-memory store. Those variables are set in Vercel. Never commit them, and never put real credentials in a local `.env*` file.
