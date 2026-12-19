# Deployment

## Vercel

- **Project:** `netgraph-landing` on the founder's Vercel account (Hobby plan), linked to `oussamaallaoui/netgraph-landing` on GitHub.
- **Production:** https://netgraph-landing.vercel.app
- **Production branch:** `master`. **Every push or merge to `master` deploys to production.**
- **Previews:** every other branch and every PR gets its own preview URL, posted on the PR. QA tests a local production build, and a preview only when the story needs Vercel (a managed store, an environment variable); the founder gives QA a shareable link to that deployment, in the session, never on GitHub ([TEAM.md](../../TEAM.md) step 4).

Only `netgraph-landing.vercel.app` is public. The `…-oussamaallaoui.vercel.app` addresses are behind Vercel's login (deployment protection), so don't share them.

## Rules

- Only the founder merges to `master` and changes Vercel settings.
- Run `npm run build` locally before opening a PR; a failed build blocks the preview.
- The runtime filesystem is **read-only**. Anything that must persist goes in a managed store.
- Secrets live in Vercel's environment variables, per environment (Production, Preview, Development).

## Environment variables

| Variable | Set by | Used by | Notes |
| --- | --- | --- | --- |
| `KV_REST_API_URL` | Vercel's Upstash for Redis integration (Preview + Production) | `lib/redis.js` | REST endpoint of the signup database (#11) |
| `KV_REST_API_TOKEN` | same | `lib/redis.js` | read-write token; never logged, never in the repo |
| `VERCEL`, `VERCEL_ENV` | Vercel (system) | `lib/redis.js`, `lib/signups.js` | `VERCEL` disables `SIGNUP_STORE`; `VERCEL_ENV` picks the key prefix |
| `SIGNUP_STORE` | developers, locally only | `lib/redis.js` | `memory` = in-process store; ignored when `VERCEL` is set |

The integration also injects `KV_REST_API_READ_ONLY_TOKEN`, `KV_URL` and `REDIS_URL`: **not used**. Since #62 the signup route does not call Redis. The client settings below still describe `lib/redis.js`, which stays in the repo unused: telemetry off (`enableTelemetry: false`), two retries, and a 3 s timeout per request (`signal: () => AbortSignal.timeout(3000)`).

**Signup keys** ([ADR 0003](../../adr/0003-beta-signups-upstash-redis.md)): `signup:<email>` in Production, `preview:signup:<email>` on previews (`VERCEL_ENV=preview`), `development:signup:…` / `local:signup:…` elsewhere. Preview data can be purged by prefix even if Preview and Production share one database.

**Logs:** since #62 the signup route logs nothing. A body over 10 KB answers `400`. Any other POST answers `403`.

## Rolling back

In the Vercel dashboard, open the project's **Deployments**, pick the last good deployment and choose **Promote to Production**. Then fix forward with a new PR.
