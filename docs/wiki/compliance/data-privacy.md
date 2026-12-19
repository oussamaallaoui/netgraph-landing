# Data and privacy

> This page records the team's rules. It isn't legal advice; have a lawyer check it before launch.

NetGraph handles personal data of two kinds of people: **users** and **their contacts** (who never signed up). Signups are not open. The landing page shows the #47 notice and has no signup field. Contacts need the most care.

## Laws that apply

- **Morocco: law 09-08** on the protection of personal data, supervised by the **CNDP** (Commission nationale de contrôle de la protection des données à caractère personnel). Processing personal data generally requires a declaration or authorisation from the CNDP before launch.
- **EU: GDPR**, for users or contacts in the European Union.

## Contacts never leave the device (as of 2026-12-19)

Decision record: [ADR 0001](../../adr/0001-local-first-contacts.md). On the public page `/essayer`:

- The LinkedIn export and the phone `.vcf` (#9) are read, matched and stored **only in the user's browser** (IndexedDB). The user's request (« demande ») and drafts never leave the device either. **NetGraph's servers receive none of it**, and no server route handles contacts.
- **Minimum fields** kept from the file: first name, last name, company, position, connected on, LinkedIn profile URL, email if present. Every other column is dropped at import.
- **Phone contacts (#9):** from a `.vcf`, only the name, **one** phone number (normalised to E.164), **one** email, the company and the job title are kept. Other numbers, addresses, birthdays, notes, photos, URLs and social profiles are dropped while the file is parsed (photos are never even decoded). Phone numbers are personal data of non-users: stored only in IndexedDB on this device, in the same record as the LinkedIn contacts (one list per source, [ADR 0002](../../adr/0002-contacts-record-v2-per-source.md)), never logged, never displayed in the preview or on cards, and deleted by « Effacer mes données de cet appareil » together with everything else.
- **Still no logging, analytics or error reporting** that could carry contact data: no Vercel Web Analytics, Speed Insights, Sentry or third-party scripts on `/essayer`, and no `console.*` with contacts, requests or drafts. The page is served with `Content-Security-Policy: connect-src 'self'` as a guard rail, set on every route (so client-side navigation from `/` keeps it).
- **Deletion:** « Effacer mes données de cet appareil » deletes everything NetGraph stored in this browser (IndexedDB database `netgraph` and `localStorage` keys `netgraph:*`). Clearing the browser's site data does the same.
- **Encryption at rest** (rule 5) is not applied in the browser: the key would sit next to the data. The device's own protection (OS account, disk encryption) applies. Rule 5 remains mandatory for anything stored on our servers.
- **Hand-offs:** `mailto:` and `wa.me` links put the draft and the recipient's address or number in a link the user clicks to open their own app. The "no personal data in URLs" rule (rule 6) targets our own URLs, query strings and analytics, not these user-triggered hand-offs. A `wa.me` link goes through WhatsApp's servers, as any WhatsApp message would.
- The UI states it plainly: « Vos contacts restent sur cet appareil : ils ne sont jamais envoyés à NetGraph. » and « NetGraph n'envoie rien à votre place. C'est vous qui envoyez le message. »
- **QA checks on every story** that no network request carries a contact, a request or a draft.
- *Assumption, not legal advice:* processing only on the user's device may keep NetGraph out of most obligations for these contacts. The founder has a lawyer review this reading (and the privacy text) **before any broad promotion** of the product.

Rules 2–4 below (ownership, second-degree consent, server-side deletion) apply as soon as anything about contacts is stored server-side (accounts, #13, and later).

## Team rules

1. **Minimum data.** Store only what a feature needs. For contacts: name, organisation, and normalised identifiers (hashed where possible) for matching and deduplication.
2. **Ownership.** Imported contacts belong to the user who imported them. Another user never sees them, except as a path through a contact who opted in to be found.
3. **Consent for second-degree paths.** Someone appears as a second-degree contact only if the user in the middle has opted in to let their network be used for introductions.
4. **Deletion.** A user can delete their account and all their imported contacts. Plan for contacts to be able to ask for removal too.
5. **Security.** Encrypt contact data at rest; HTTPS everywhere; access controlled per user.
6. **No personal data in logs, URLs, analytics or error messages.**
7. **No secrets or real data in the repo**, which is public. Use obviously fake fixtures (`test+qa1@netgraph.test`).

## Platform rules

- **No scraping** of LinkedIn, Instagram or other platforms; it breaks their terms of use. Only use files the user exports themselves or official APIs within their terms.
- **No automated messages.** Sending DMs automatically on LinkedIn, Instagram or WhatsApp breaks their terms and can get the user's account banned. The agent drafts; the user sends with one tap (for example a pre-filled WhatsApp link).

## Beta signups

The landing page shows the #47 notice (« Nous ne collectons aucune donnée pour l'instant. ») and has no signup field. Since #62, `POST /api/subscribe` refuses new signups and stores nothing. It does not promise « Données 100% privées ». A privacy notice for a future signup form is #12.

**What #11 was written to store, and what the route does now ([ADR 0003](../../adr/0003-beta-signups-upstash-redis.md)).** The #11 record is one key per address in Upstash Redis (a third-party processor, connected to the Vercel project): `{ v: 1, email, name, company, role, date, source: 'landing' }`. The key is `signup:<email>` in production (`preview:signup:<email>` for tests on previews). Since #62 the route does not write that record. Existing keys, if any, are left in place; deleting them is a founder action, not part of #62. The landing page does not call this route. No production POST was observed at the Sprint 5 close, so this page does not say whether any signup is already stored. No expiry yet: the retention period is a founder decision (#12).

- *To confirm by the founder and give to the legal reviewer:* the database **region** and whether **encryption at rest** is on (question on #11). If the region is wrong, recreate the database **before** the first real signup.

**No enumeration.** Every POST within the size limit gets the same `403` and the same body, whether or not an address was ever stored. The API never returns the list or a count (`GET` answers `405`).

**No logs.** The closed route logs nothing about the caller.

**Reading and deleting signups (founder only).** In Vercel → Storage → the database → open in Upstash:

- **List:** Data Browser, filter `signup:*`; or in the Upstash CLI: `SCAN 0 MATCH signup:* COUNT 100` (repeat with the returned cursor until it is `0`).
- **Read one:** `GET signup:<email>` (the address in lower case, as stored).
- **Delete one** (a subscriber asks to be removed): `DEL signup:<email>`. `1` means deleted, `0` that there was no such key (check the spelling, lower case).
- **Purge preview test data:** `SCAN 0 MATCH preview:signup:* COUNT 100`, then `DEL` each key. Never run a pattern delete on `signup:*`.

QA uses fake addresses only (`test+qa1@netgraph.test`).
