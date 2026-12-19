# Architecture

## Today (as of 2026-12-19)

A single Next.js app: the marketing landing page, the try-it page `/essayer`, which runs entirely in the browser, and a signup endpoint that refuses new signups. The landing page does not call it.

```
Browser ──> Vercel (Next.js 14, App Router)
              ├─ app/page.js          landing page (client component)
              ├─ app/layout.js        metadata, global CSS
              ├─ app/essayer/         import → request → results → draft (client-side only)
              └─ app/api/subscribe    POST: signups closed (#62), answers 403 and stores nothing
                    storage code kept unused: lib/signups.js, lib/redis.js, Upstash Redis (#11, ADR 0003)
                         key shape if signups reopen: signup:<email>  (preview:signup:…, development:signup:…, local:signup:… elsewhere)
                         locally with SIGNUP_STORE=memory: lib/memoryRedis.js (in-process, lost on restart)

Inside the browser, on /essayer (phone contacts since #9):
  Connections.csv ──> lib/linkedin.js ──────────────┐
  contacts .vcf ────> lib/vcard.js (+ lib/phone.js) ─┴─> lib/merge.js withImport ──> lib/store.js (IndexedDB, this device only:
                                                        one list per source, ADR 0002)
  lib/store.js loadContacts ──> lib/merge.js combineSources ──> Contact[] (one entry per merged person)
  demande ──> lib/match.js + lib/introducers.js ──> results + « Pourquoi cette personne » ──> lib/drafts.js ──> copy / WhatsApp (wa.me) / LinkedIn profile / mailto
  Nothing about contacts or requests is sent to any server.
```

- **Stack:** Next.js 14.2, React 18, Tailwind CSS 3, Inter self-hosted with `next/font/local` from woff2 files committed in `app/fonts/` (served from our domain, so visitors never contact Google, #44; and the build downloads nothing, #51: `next/font/google` failed twice on Vercel builds on 2026-11-22). `app/fonts.test.js` fails if `next/font/google` comes back.
- **Styling:** Tailwind tokens in `tailwind.config.js` (`ink`, `slate`, `mist`, `violet`, `signal`), matching the [design system](../design/design-system.md).
- **Hosting:** Vercel, see [Deployment](deployment.md). Every merge to `master` is public immediately, so each story must be presentable on its own when merged.

## Local-first contacts

Decision record: [ADR 0001](../../adr/0001-local-first-contacts.md). In short:

- Contacts are parsed, matched and stored **only in the browser**. No server route receives contacts or requests; no analytics or error reporting on `/essayer`; no `console.*` with contact data.
- **Storage:** IndexedDB (`netgraph` database, `kv` store, key `contacts`), one record. Since #9 it is **v2** ([ADR 0002](../../adr/0002-contacts-record-v2-per-source.md)): one list per source (`sample`, or `linkedin` and/or `phone`); importing a source replaces that source only, and the lists are merged on every load by `combineSources`. v1 records (Sprints 1–2) are migrated to v2 on load and written back; a rollback to a pre-#9 build deletes a v2 record (the user imports again). Requests, results and drafts are not persisted. UI preferences only may go in `localStorage` under `netgraph:*`.
- **Deletion:** « Effacer mes données de cet appareil » deletes the IndexedDB database and the `netgraph:*` keys.
- **Guard rail:** `/essayer` is served with `Content-Security-Policy: connect-src 'self'` and `Referrer-Policy: no-referrer` (set in `next.config.js` `headers()`), served on every route (`/:path*`) so client-side navigation from `/` keeps it. Side effect: the Vercel toolbar on preview deployments can't connect on any page; that's expected, and QA ignores `vercel.live` CSP violations on previews only.
- **Hand-offs** (`mailto:`, LinkedIn profile, `wa.me` for #9) are user-triggered navigations to the user's own apps; nothing is sent by NetGraph.

## The `/essayer` route

- **URL:** `/essayer` (« Essayer NetGraph »), public. The landing page links to it as « Essayer maintenant » on the hero, the `#beta` notice and the nav from the `sm` breakpoint, and as « Essayer » in the nav below `sm`. The `#beta` section shows the closed-signup notice, not a form. French slug, consistent with the UI language. Not an ADR: a route can be renamed with a redirect.
- `app/essayer/page.js` is a **server component** that only exports `metadata` and renders one client component, `components/essayer/TryApp.js` (`'use client'`). That keeps the page's HTML static and all contact handling in the client.
- One page with steps (import → request → results/introducers → draft), no sub-routes, so no contact state is ever put in a URL.

## Code layout

```
app/essayer/page.js          server component: metadata + <TryApp/>
components/essayer/          client UI, one small component per file
  TryApp.js                  step state, loads/saves via lib/store
  ImportStep.js              drop zone, file picker, LinkedIn instructions, sample button
  ContactPreview.js          count + first rows (name, position, company)
  ClearDataButton.js         « Effacer mes données de cet appareil »
  RequestForm.js             demande input + example requests
  ResultsList.js / ResultCard.js
  IntroducersSection.js
  DraftAction.js             « Préparer un message » button + inline editor toggle (#8)
  DraftEditor.js             tone, subject, textarea, Copier / LinkedIn / messagerie (/ WhatsApp)
  DraftsContext.js           draft state shared from RequestStep (edits per kind:contactId, tone)
  draftState.js              pure draft helpers and editor copy (#8)
  clipboard.js               copyText: Clipboard API, execCommand fallback
  importErrors.js            error code → French message
lib/                         pure functions, no React, no DOM (except store.js)
  types.js                   JSDoc typedefs: Contact, MatchResult, …
  csv.js                     small RFC 4180 parser
  linkedin.js                parseLinkedInCsv
  text.js                    normalize, tokenize, stopwords
  company.js                 companyKey (legal suffixes, case, accents)
  vocabulary.js              concepts and synonyms (FR/EN), example requests
  match.js                   buildIndex, match; shared rule: shortNameKeys in match.js (#35 short names, used by
                             match for legal forms next to a short name since #56, and by introducers)
  introducers.js             introducers → found | found_many (short name shared by several companies, #35:
                             groups ≤ MAX_GROUPS, groupsTotal) | not_found | no_company
  explain.js                 « Pourquoi cette personne » sentences from structured reasons
  drafts.js                  draftMessage, requestClause, linkedInProfileUrl, mailtoUrl, DRAFT_COPY, MAX_MAILTO_LENGTH,
                             whatsappUrl, MAX_WHATSAPP_URL_LENGTH (#9)
  store.js                   IndexedDB wrapper: loadContacts (v1 → v2 migration), saveContacts(record), clearAllData
  phone.js                   normalizePhone → E.164, Morocco by default (#9)
  vcard.js                   isVCardText, parseVCard: Android 2.1, iPhone 3.0, vCard 4.0 (#9)
  merge.js                   withImport, combineSources, nameKey: one list per source, merged on read (#9)
  subscribe.js               validateSignup, isValidEmail (shared with the signup form, #10/#11)
  redis.js                   getRedis, SignupStoreConfigError: the only importer of @upstash/redis (server only, #11)
  memoryRedis.js             createMemoryRedis: in-memory RedisLike for tests and SIGNUP_STORE=memory (#11)
  signups.js                 signupKey, signupRecord, addSignup, errorCategory (server only, #11)
  fixtures/                  sample-contacts.js, Connections.sample.csv, phone-{android,iphone,v4}.sample.vcf,
                             reference-requests.js, synthetic.js
```

`lib/` is owned by dev-backend (it is the "imports, matching, agent logic" of `docs/TEAM.md`, running client-side); `components/` and `app/essayer/` by dev-frontend. The function signatures and data shapes between them are the **contracts** posted on issues #5–#9; changing one needs both devs and the tech lead.

## Tests

- **Runner:** [Vitest](https://vitest.dev/) **3.x** (`vitest@^3.2`), dev dependency, `npm test` = `vitest run`. Vitest 4+ requires Node 22; we are on Node 20 (`.nvmrc`), so stay on 3.x until we move Node.
- **Scope:** unit tests for everything in `lib/`, next to the code (`lib/match.test.js`). `lib/store.js` is tested with `fake-indexeddb` (dev dependency) so the deletion path is checked automatically. There is no jsdom: UI is checked by QA on a local production build, and on the preview when the story needs Vercel.
- **Quality bar for matching:** `lib/match.reference.test.js` runs every request in `lib/fixtures/reference-requests.js` against the sample contacts and fails if an expected person is missing from the top 3. A 5,000-contact synthetic set checks the time budget; `lib/merge.test.js` checks that 30,000 LinkedIn + 5,000 phone contacts merge in under 200 ms.
- **Runner:** Vitest 3.x, already on `master`. `npm test` runs the suite once.

## Dependencies

**Runtime:** `@upstash/redis` (MIT, pinned to an exact version), since #11, for beta signups; imported by `lib/redis.js` alone ([ADR 0003](../../adr/0003-beta-signups-upstash-redis.md)). Since #62 the signup route does not call it.

Dev dependencies include `vitest` (test runner) and `fake-indexeddb` (tests for `lib/store.js`).

- **CSV parsing:** a small in-house parser (`lib/csv.js`, quotes, escaped quotes, commas and newlines inside quotes, CRLF, BOM). LinkedIn's file is a single, simple format; a ~60-line tested function is less to audit than a library. If real exports break it, Papa Parse (MIT, no dependencies) is the fallback, with a tech lead review.
- **IndexedDB:** no `idb` wrapper; the three functions we need fit in `lib/store.js`.
- **Matching:** rules and a vocabulary, no search library, no AI service (see ADR 0001).

## Where it's going

Decisions are recorded as ADRs in [`docs/adr/`](../../adr/). Upstash Redis for beta signups is already on `master` (#11, [ADR 0003](../../adr/0003-beta-signups-upstash-redis.md)). Since #62 the signup route does not write to it; the client stays in the repo unused. The later shape, not shipped yet:

- **Storage:** a relational database (Postgres) once there are users and server-side data.
- **Auth:** user accounts (#13) before anything about contacts is stored server-side (sync across devices, second-degree paths). This supersedes the earlier "accounts before any contact import" line: local-first import ships first (ADR 0001).
- **Contacts on the server (later):** owned by the user who imported them, minimal fields, encrypted at rest, deletable. A new ADR will supersede 0001. See [Data and privacy](../compliance/data-privacy.md).
- **Matching:** pure, testable functions today; link strength and path-finding when interaction data and opted-in second-degree contacts exist.
- **Agent:** produces suggestions and drafts only; nothing is sent automatically.

## Repository layout

```
app/                 pages and API routes (Next.js App Router)
components/          shared React components, including components/essayer/
lib/                 pure logic and browser storage wrapper, with *.test.js next to it
public/              static files
docs/wiki/           this wiki
docs/adr/            architecture decision records
docs/sprints/        sprint notes
docs/TEAM.md         team and sprint workflow
.claude/agents/      the sprint team's subagent definitions
```
