# Known issues

As of 2026-12-31. Each item should have a GitHub issue; items without one are flagged for the PO to triage.

## Security and privacy

### Signups closed (#62)

- The landing page shows the #47 notice and does not call `/api/subscribe`.
- **The landing page says nothing is collected, and the API now agrees.** `POST /api/subscribe` answers `403` `{"error":"Les inscriptions ne sont pas encore ouvertes."}` for every body within the 10 KB limit. It does not read the address, does not write to Upstash, and does not log the body. A body over 10 KB still answers `400` `{"error":"Requête invalide"}`. `GET` and `HEAD` still answer `405`.
- The storage code from #11 ([ADR 0003](../../adr/0003-beta-signups-upstash-redis.md)) stays in the repo, unused, for a later reopening. Existing keys, if any, are not deleted by this change. No production POST was observed at the Sprint 5 close, and none was sent to find out whether any exist.
- The route can still receive a direct POST. That POST gets the same `403`. A rate limit was not part of #11, and the closed route does not store what it receives.

### Fixed in #11 (Sprint 4), then closed again by #62

- **The beta signup form failed in production.** Signups were written to `subscribers.json` on Vercel's read-only filesystem. #11 stored them in Upstash Redis. Since #62 the route no longer writes.
- **« Déjà inscrit » told anyone whether an address signed up.** The route answered `409` for an existing address. #11 made a new address and an existing one get the same `200 {"success":true}`. Since #62 neither case is stored, and both get the same `403`.

### Fixed in #10 (Sprint 3)

- **The subscriber list was public.** `GET /api/subscribe` returned every subscriber's email, name, company and role. The `GET` handler is removed: `GET` and `HEAD` still answer `405`, and there is no list in the app.
- **Emails were written to the logs.** The route still logs nothing about a caller. Since #62 a malformed body within the size limit gets the same `403` as any other POST, and that body is not logged.

## Limitations by design (local-first)

See [ADR 0001](../../adr/0001-local-first-contacts.md). These are accepted, not bugs:

- Imported contacts live only in one browser on one device: no sync, no second-degree paths across users.
- The browser may delete them (Safari after 7 days without visiting the site, low disk space, clearing site data). The user imports again.
- If IndexedDB is unavailable (some private modes), contacts are kept only until the tab is closed.
- The Vercel toolbar on preview deployments can't connect on `/essayer` because of its `connect-src 'self'` policy.

## Introducers (#7, Sprint 2)

Accepted limits of the introducer section (`lib/introducers.js`). The heading on screen is of the form « Qui peut vous présenter chez Atlas Conseil ». Detection uses rules and the user's own file only: no fuzzy matching; partial names are whole words only (#35).

- **Fixed in #35 (Sprint 4): partial company names.** After a cue, a short name whose significant words are all whole words of a company key, with at least one non-vocabulary word, opens that company's section: « chez ATLAS » = « chez Atlas Conseil », « chez Oasis » = « chez Oasis Capital Démo », also with a legal form before or after it (« chez SARL Oasis », « chez Atlas SA »). When several companies match (« chez Exempla »), each gets its own section (`found_many`, at most 3, the largest first). Only vocabulary words (« chez Finance ») still show nothing. A name sharing any word with a company of the file without matching one (« chez Atlas Zéroboîte », or « chez L'Oréal Démo » when the file has companies whose names include Démo) shows nothing rather than the not-found notice, which would contradict the #6 list citing that word. The same holds for a legal form typed with an absent name when a company of the file is spelled with it (« chez Zéroboîte SARL » with « Oasis Capital Démo SARL »), since `match()` reads that legal form as a free word. Limits: whole words only (« chez Atl » or « chez Atlasi » find nothing; no typos), since #49 a lowercase name works right after « chez » only, with no article or « l' » in between (« chez atlas » = « chez Atlas », but « chez le lab » or « quelqu'un de atlas » show nothing), and a lowercase name that is no company of the file never shows the not-found notice (« chez coiffeur » shows nothing), and a word shared by many companies of a file opens up to 3 sections, the largest first (« Démo » in the fixtures; on a realistic file « chez Maroc » or « chez Africa »: « maroc », « africa », « groupe », « holding » are not vocabulary words). No frequency guard, by decision of the tech lead: AC 2 asks that each company be named.
- **Fixed in #50 (Sprint 5): a legal form typed before the company.** « chez SARL Oasis Capital Démo », « chez sarl oasis capital démo », « chez Groupe Oasis Capital Démo SARL »: like #22 for a form typed after it, the legal forms typed right before a known company (one- or two-word `LEGAL_SUFFIXES` entries, repeatedly, never « & » / « et ») belong to the mention (`findCompanyMentions`: `surface` and `tokens` include them, `key` unchanged), so the #6 list ranks and explains people exactly as without them and never quotes « SARL ». A form already taken by the previous company stays with it (« chez Atlas Conseil SA Fictiva Banque »: « SA » is Atlas's).
- **Fixed in #56 (Sprint 5): a legal form typed with a short company name.** « chez SARL Oasis », « chez Oasis SARL », « chez sarl Oasis » and « chez Oasis & Co » rank and explain people exactly as « chez Oasis »; « chez Démo SARL » ranks as « chez Démo ». A chain of legal forms (same rules as #22 after the name, including « & » / « et » when a suffix follows, and #50 before it) attached to 1–6 free words that pass the #35 short-name rule (`shortNameKeys` in `lib/match.js`, shared with the introducer section) is ignored by the #6 list and never quotes « SARL ». The name's own words stay free words, as before; the introducer section is unchanged. The words right next to the legal form decide, nearest first: « chez Zéroboîte Atlas SARL » drops « SARL » (« atlas » alone is a short name), « chez Atlas Zéroboîte SARL » does not. Still open: a legal form typed with a name absent from the file (« chez Zéroboîte SARL », or « chez Atlas Zéroboîte SARL » where no company holds both words) is still read as a free word: s30 is listed for « SARL », and the section shows nothing rather than the not-found notice (see #35 above).
- **A one-word generic company can't be named.** A company called only « Conseil » (one vocabulary word) is never detected in a request, even after « chez », because `buildIndex` doesn't make it mentionable. The user sees nothing, not a false notice. Multi-word generic names (« Finance Conseil ») work after a cue.
- **A capitalised place after a role word reads as a company.** « DAF de Casablanca » shows « Aucune personne de votre réseau ne travaille chez Casablanca d'après votre fichier. Si cette entreprise porte un autre nom dans votre fichier, citez ce nom. ». Lowercase words (« DAF de la région », « responsable d'agence ») and « quelqu'un à Rabat » show nothing.
- **Fixed in #22 (Sprint 4): a legal form typed after the company.** « chez Oasis Capital Démo SARL », « chez Atlasia & Co »: the legal form (any `LEGAL_SUFFIXES` entry, plus « & Co » / « et Co ») now belongs to the company mention (`findCompanyMentions`), so the #6 list ranks and explains people exactly as without it, and a free word found in a company name reads a clause such as « le nom de son entreprise contient « Atlas » ». Accepted side effect: a legal-form word typed right after a company name, or since #50 right before it (« co », « group », « sa »…, also a possessive « chez sa Fictiva Banque »), is always read as part of the company, never as a word of the request. Since #56 the same holds next to a short company name: « co », « ag », « group(e) »… typed right before or after words that name a company of the file (« chez Oasis groupe de travail ») are read as a legal form and ignored by the #6 list (« sa » was already a stopword).
- **Focus-mode announcement gap.** Focus moves to the first heading only after an example button, and no example request opens an introducer section or notice. So that path is never exercised with the #7 area: keyboard and screen-reader users who type their own request rely on the single `role="status"` message.

## Drafts (#8, Sprint 2)

Accepted limits of « Préparer un message » (`lib/drafts.js`, `components/essayer/DraftEditor.js`). NetGraph never sends anything: the user copies the text or opens their own app.

- **`mailto:` links are capped at 2,000 characters.** Above that, `mailtoUrl` returns `null`: « Ouvrir dans votre messagerie » is hidden and the line « Ce message est trop long pour être ouvert dans votre messagerie. Copiez-le, puis collez-le dans un nouvel email. » tells the user to use « Copier ». Mail clients have different limits; the cap plus « Copier » covers them.
- **« Objet » stays visible when the message is too long for the mail link.** The field is shown whenever the contact has a valid email, not only when the link fits, so it never disappears (with the focus and the text) while the user types. Tech lead decision on PR #26, deviation from PO §5 confirmed by the PO.
- **The Clipboard API needs https or localhost** and a user gesture. « Copier » calls it straight from the click, falls back to a hidden textarea + `document.execCommand('copy')`, and if both fail shows « La copie n'a pas fonctionné. Sélectionnez le texte, puis copiez-le. » and selects the message so the user can copy it by hand.
- **Open editors close on a new search.** The result cards remount and focus goes to the new results. The drafts themselves are kept: reopening shows the edited text; unedited drafts follow the new request.
- **Drafts are lost on reload** (or a new import). They live only in React state (ADR 0001); the editor says so. Only the tone is kept (`localStorage` `netgraph:tone`).

## Phone import and WhatsApp (#9, Sprint 3)

Accepted limits of the `.vcf` import and « Ouvrir dans WhatsApp » (`lib/vcard.js`, `lib/phone.js`, `lib/merge.js`, `whatsappUrl` in `lib/drafts.js`). The PO accepted them for this sprint (« Précisions PO Sprint 3 » §3 and §4 on #9); they are not bugs.

**Merging a phone contact with a LinkedIn relation.** The rule: same name words in any order, ignoring accents, case and hyphens, at least two words, and **exactly one** person on each side. So:

- **Spelling variants, transliterations and nicknames don't merge:** Mohamed / Mohammed, Youssef / Youssouf, « Yous ». A name in Arabic script on one side and Latin script on the other doesn't merge either.
- **Extra words in the phone name don't merge:** « Sara Atlas », « Dr Karim Essai », « Karim Fictiva Banque », « Karim (Fictiva) », emojis. The person appears twice.
- **One-word phone names never merge:** « Maman », « Karim ».
- **Two people with the same name on one side:** none of them is merged for that name.
- **Wrong merge (rare):** two different people with the same full name, one in each file, become one entry (LinkedIn position next to the phone number). The WhatsApp line asks the user to check the recipient before sending.
- **No merge by email or by phone number** (LinkedIn exports rarely contain numbers).

**Phone numbers.**

- **A French number saved locally is read as Moroccan.** `06 12 34 56 78` saved without `+33` becomes `+212 6 12 34 56 78`: Morocco is the default country. Numbers saved with `+33` or `0033` are correct. The WhatsApp line asks the user to check the recipient.
- Numbers that can't be read (too short, `08…`, 9 bare digits, extensions such as `p123` or `;ext=`) are dropped: the contact is imported without a number and without « Ouvrir dans WhatsApp ». The import says how many, for example « 3 numéros non reconnus : ces contacts sont importés sans numéro. ».
- When a contact has several numbers, only one is kept: the one typed mobile (`CELL`, `MOBILE`, `IPHONE`), else the first Moroccan mobile (`+2126…`, `+2127…`), else the first readable one. The user can't choose another number in NetGraph.
- Two phone cards with the same number are one contact (the first is kept, the other counts in a line such as « 1 contact ignoré (sans nom ou en double) »), even if the names differ (a shared office line, for example). Accepted by the founder on 2026-11-15 until the real exports are checked (B6, tracked in #36), then reviewed.

**WhatsApp hand-off.**

- **The `wa.me` link is capped at 2,000 characters** (`MAX_WHATSAPP_URL_LENGTH`). Above that, « Ouvrir dans WhatsApp » is hidden and the user is asked to use « Copier ». Accents and line breaks count several characters each once encoded. Platforms have different limits; 2,000 is conservative and may be raised after the real-device check.
- The link carries one number and the message to WhatsApp (Meta), as any WhatsApp message would ([ADR 0001](../../adr/0001-local-first-contacts.md) §4). Nothing is sent until the user presses send in WhatsApp.

**Storage (ADR 0002).**

- **A rollback deletes the contacts.** A build from before #9 treats the new v2 record as unknown and deletes it: the user sees the import screen and imports again. Nothing leaks.
- « Effacer mes données de cet appareil » deletes both sources at once. Removing only the phone contacts (or only LinkedIn) is not possible yet.
- **Real exports:** the parser is tested on fictional Android (vCard 2.1), iPhone (3.0) and vCard 4.0 files built from the spec. Until the tech lead has checked the founder's real exports (task B6 on #9), unusual formats from some phones may import fewer contacts than expected.

## Minor

- ~~Some text is below 4.5:1 contrast: `gray-400` fine print and captions, including « Nouvelle demande » and the footer line.~~ Fixed in #68: « Nouvelle demande » and the footer line use `text-slate`. The homepage no longer uses `gray-400` for readable text. The beta pill text is `violet`; `signal` is only the dot beside it. See the design system's colour notes.
- ~~The footer still says "© 2025".~~ Fixed in #34 (Sprint 5): the footer says « NetGraph © 2026 ».
- ~~The landing page demo and testimonials use **real company names** (McKinsey, CIH Bank, Deloitte, BMCE Capital, Attijariwafa, OCP Group) with invented quotes attributed to people at those firms.~~ Fixed in #34 (Sprint 5): the demo, the ranked results and the agent card use only invented companies. Since #68 the names shown there are Quartzia Conseil (graph label « Quartzia »), Audivia, and « Zélia ». Nordacap, Banque Tamsa, Phosfora and Fonds Iléa are no longer on the page. The words « Banque Zélia » do not appear on the page. Each of those examples has « Exemple fictif — noms et entreprises inventés » under it, and the testimonials section is removed until real quotes are collected with written consent. The names were not checked against a company register.

## Beta signups closed (#47)

#11 is already on `master`. The landing page stays closed by the #47 notice.

Since #47, the landing page no longer shows the signup form: the `#beta` card shows a notice instead (`components/BetaSignupNotice.js`, « Nous ne collectons aucune donnée pour l'instant. ») with a link to `/essayer`. No page calls `/api/subscribe` any more, so no visitor fills in a form that fails.

- Since #62, `POST /api/subscribe` refuses new signups. The page still does not call it. The route is described in « Signups closed (#62) » above.
- Since #68, `app/page.js` no longer imports `SubscribeForm`. The `#beta` card shows only the notice. The form files stay in the repo until a founder decision reopens signups together with #12.
