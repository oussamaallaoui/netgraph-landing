# Sprint 5

> **Closed on 2026-12-18.** Approved on 2026-11-22 by the founder: scope and goal as proposed in [`sprint-4.md`](sprint-4.md#sprint-5--proposition), plus the « bientôt ouvertes » notice on day 1. Milestone: [Sprint 5](https://github.com/oussamaallaoui/netgraph-landing/milestone/5). The plan says due 2026-12-06. GitHub records `due_on` 2026-12-05T00:00:00Z. The milestone was still open on GitHub when these notes were written.

- **Dates:** 2026-11-22 → 2026-12-06
- **Team:** dev-frontend, dev-backend, qa-engineer (+ tech lead review, PO)

## Objectif

« Ne lire sur la page d'accueil que des affirmations vraies — aucun faux avis, aucune vraie entreprise, aucune promesse non tenue — et retrouver une entreprise même si je tape son nom en minuscules. »

Following Sprint 4 improvement 1, #11 and #12 are not in the goal. They are in the milestone as « en attente du fondateur ». If the 4 steps and plan B are done during the sprint, they join the goal and are merged: #12 first, then #11.

## Stories (in order)

| Rank | Issue | Story | Size | Owner | Why this rank |
| --- | --- | --- | --- | --- | --- |
| 1 | [#47](https://github.com/oussamaallaoui/netgraph-landing/issues/47) | Savoir que les inscriptions à la beta ne sont pas encore ouvertes | XS | frontend | Day 1 (founder decision 3). Every visitor who fills in the form today gets an error. No data is collected until #11 ships. Must not conflict with PR #41; #41 restores the form ([checklist on #11](https://github.com/oussamaallaoui/netgraph-landing/issues/11#issuecomment-7077850032)). |
| 2 | [#48](https://github.com/oussamaallaoui/netgraph-landing/issues/48) | Lire sur la page d'accueil des promesses tenues | XS | frontend | Untrue promises on the page (founder decision 2). Same section as #47: same PR, or right after it. |
| 3 | [#34](https://github.com/oussamaallaoui/netgraph-landing/issues/34) | Voir un exemple fictif sur la page d'accueil, sans vraies entreprises ni faux témoignages | S | frontend | Invented quotes attributed to people at real firms: the most serious untrue claim left. The fictional names are now on the issue. |
| 4 | [#49](https://github.com/oussamaallaoui/netgraph-landing/issues/49) | Retrouver l'entreprise quand je tape son nom en minuscules | S | backend | The core feature misses lowercase names. The unknown is over-matching on ordinary words, so dev-backend starts it on day 1, in parallel with ranks 1–3, to learn that early. |
| 5 | [#50](https://github.com/oussamaallaoui/netgraph-landing/issues/50) | Ne pas expliquer un contact par la forme juridique saisie avant le nom de l'entreprise *(bug)* | XS | backend | Noise in the ranking, not a false statement (founder decision 4: create it). After #49, same area of the code. |
| 6 | [#51](https://github.com/oussamaallaoui/netgraph-landing/issues/51) | Retirer la police « Cal Sans » jamais chargée *(task)* | XS | frontend | Tech debt, invisible to users. With any frontend PR of the sprint. |
| — | [#11](https://github.com/oussamaallaoui/netgraph-landing/issues/11) + [#12](https://github.com/oussamaallaoui/netgraph-landing/issues/12) | S'inscrire à la beta depuis le site en production · Comprendre comment mes données d'inscription sont utilisées | M + S (built) | — | **En attente du fondateur** (the 4 steps in `sprint-4.md`). Outside the goal. |
| — | [#36](https://github.com/oussamaallaoui/netgraph-landing/issues/36) | Vérifications du fondateur | task | founder | Dates unchanged until the founder says which checks get a new date and which are waived ([question on #36](https://github.com/oussamaallaoui/netgraph-landing/issues/36#issuecomment-7077849872)). |

**Capacity check:** XS + XS + S + S + XS + XS, on two parallel tracks (frontend: #47, #48, #34, #51; backend: #49, #50). *Assumption: Sprint 4 shipped XS + S + S/M + a bug in one week, so this fits in the two weeks, with room for the end of #11/#12 if they are unblocked.*

## Décisions du fondateur (2026-11-22)

1. **Scope and goal** approved as proposed. Milestone « Sprint 5 », due 2026-12-06.
2. **Landing promises:** « Accès en 7 jours », « Invitation dans les 7 jours », « Les 100 premiers inscrits ont accès gratuitement pendant 3 mois… » and « Données 100% privées » are not true. They are removed or reworded to what NetGraph does (#48, exact texts on the issue).
3. **The failing form** is replaced now by a « inscriptions bientôt ouvertes » notice (#47), in scope on day 1. No data is collected until #11 ships. PR #41 restores the form when it merges.
4. **« SARL » before the company name:** the bug is created (#50).
5. **#36:** « mixed », without details. Dates unchanged; the PO asked on #36 which checks get a new date and which are waived.

## Working rules for this sprint (from the Sprint 4 retro)

1. The goal names only what the team can finish alone. A story waiting on an outside step stays « en attente du fondateur ».
2. One browser agent at a time, in its own tab and on its own port, never the founder's `localhost:3000`. If the pane refuses `localhost`, the agent stops and reports.
3. An interrupted agent is restarted fresh from the « où j'en suis » comment on its issue. Agents edit GitHub with `gh api -X PATCH`.

## Risks

- **#47 and PR #41 touch the same section.** If #47's PR edits the lines #41 deletes, #41 gets a conflict. The need is on #47; the tech lead decides how.
- **The copy says « Ils restent sur votre appareil » and « Essai sans inscription ».** Both are true today for `/essayer` (ADR 0001). They become false if contacts ever go to a server (#13 and later); the copy must change then.
- **#49 can over-match** ordinary lowercase words after « chez ». Criterion 3 guards against it; the tech lead sizes it before work starts.
- **The fictional names in #34** were not checked against any company register. *Assumption: coined names are unlikely to belong to a real firm.*
- **Signup in production slips again.** It depends only on the founder's 4 steps.
- **#9 is still in production without real-device checks** (B6, Q7), since 2026-11-08.

## Questions ouvertes pour le fondateur

1. **#36:** for each open check, a new date (before 2026-12-06) or a waiver, on the issue.
2. **Is the beta free?** All « gratuit » mentions are removed by default (#47, #48, #41). If you confirm the beta is free, « gratuite » can come back.
3. **Fictional names (#34):** veto any name on the issue before dev-frontend starts it.
4. **The 4 steps for #11/#12** (mailbox, EU database, `[RESPONSABLE]`, legal review): any date?

## Bilan

Closed on 2026-12-18. The plan dates the sprint 2026-11-22 → 2026-12-06. GitHub milestone 5 records `due_on` 2026-12-05T00:00:00Z and was still open. All times below are Europe/Paris. The committed work itself was merged on 2026-11-22. No founder comment was added on the PRs or on #36 between that day and the close.

| Story | Size | PR | Status | Review and QA |
| --- | --- | --- | --- | --- |
| [#47 Savoir que les inscriptions ne sont pas encore ouvertes](https://github.com/oussamaallaoui/netgraph-landing/issues/47) + [#48 Lire des promesses tenues](https://github.com/oussamaallaoui/netgraph-landing/issues/48) | XS + XS | [#54](https://github.com/oussamaallaoui/netgraph-landing/pull/54) | **Livrée**, merged 2026-11-22 12:00 | Tech lead [approve](https://github.com/oussamaallaoui/netgraph-landing/pull/54#issuecomment-7078033674) at `390cd45`. [QA OK](https://github.com/oussamaallaoui/netgraph-landing/pull/54#issuecomment-7078076229) at `390cd45`, posted before the merge. 794 tests on that branch. |
| [#49 Retrouver l'entreprise en minuscules](https://github.com/oussamaallaoui/netgraph-landing/issues/49) | S | [#53](https://github.com/oussamaallaoui/netgraph-landing/pull/53) | **Livrée**, merged 2026-11-22 12:01 | Tech lead: [changes requested](https://github.com/oussamaallaoui/netgraph-landing/pull/53#issuecomment-7078040250), then [approve](https://github.com/oussamaallaoui/netgraph-landing/pull/53#issuecomment-7078069199) at `53617e7`. [QA OK](https://github.com/oussamaallaoui/netgraph-landing/pull/53#issuecomment-7078148016) at `53617e7`. QA noted the Vercel check failed on the PR. The story does not depend on Vercel. |
| [#50 Forme juridique avant le nom](https://github.com/oussamaallaoui/netgraph-landing/issues/50) | XS | [#55](https://github.com/oussamaallaoui/netgraph-landing/pull/55) | **Livrée**, merged 2026-11-22 13:11 | Tech lead: [changes requested](https://github.com/oussamaallaoui/netgraph-landing/pull/55#issuecomment-7078267138) (one test). The test was added in `fd39ae5` ([comment](https://github.com/oussamaallaoui/netgraph-landing/pull/55#issuecomment-7078286239)). **No later tech lead approve is on the PR.** [QA OK](https://github.com/oussamaallaoui/netgraph-landing/pull/55#issuecomment-7078349122) at `fd39ae5`, posted before the merge. |
| [#51 Retirer Cal Sans, servir Inter depuis le dépôt](https://github.com/oussamaallaoui/netgraph-landing/issues/51) | XS | [#58](https://github.com/oussamaallaoui/netgraph-landing/pull/58) | **Livrée**, merged 2026-11-22 15:27 | Tech lead [approve](https://github.com/oussamaallaoui/netgraph-landing/pull/58#issuecomment-7080420782) at `31e67c6`. [QA OK](https://github.com/oussamaallaoui/netgraph-landing/pull/58#issuecomment-7080496568) at `31e67c6`, posted before the merge. |
| [#34 Exemple fictif, sans vraies entreprises ni faux témoignages](https://github.com/oussamaallaoui/netgraph-landing/issues/34) | S | [#57](https://github.com/oussamaallaoui/netgraph-landing/pull/57) | **Livrée**, merged 2026-11-22 15:28 | Tech lead: [changes requested](https://github.com/oussamaallaoui/netgraph-landing/pull/57#issuecomment-7080416784) (one wiki line), and wrote that the code would be approved once that line was fixed. The line was fixed in `5b2ca97` ([comment](https://github.com/oussamaallaoui/netgraph-landing/pull/57#issuecomment-7080424174)). **No later tech lead approve is on the PR.** [QA OK](https://github.com/oussamaallaoui/netgraph-landing/pull/57#issuecomment-7080550456) at `5b2ca97`, posted before the merge. |
| [#56 Forme juridique avec un nom court](https://github.com/oussamaallaoui/netgraph-landing/issues/56) *(stretch)* | S | [#59](https://github.com/oussamaallaoui/netgraph-landing/pull/59) | **Livrée**, merged 2026-12-05 15:52 | Tech lead: [changes requested](https://github.com/oussamaallaoui/netgraph-landing/pull/59#issuecomment-7080744943), then [approve](https://github.com/oussamaallaoui/netgraph-landing/pull/59#issuecomment-7080781544) at `6b7179e` on 2026-11-22. [QA OK](https://github.com/oussamaallaoui/netgraph-landing/pull/59#issuecomment-7080873902) at `6b7179e`. A later commit, `d6302a6` (2026-12-05 15:42), stops « & Co » / « et Co » after a short name from leaving « co » as a free word. **No tech lead or QA comment on the PR covers `d6302a6`.** |
| [#11 S'inscrire à la beta](https://github.com/oussamaallaoui/netgraph-landing/issues/11) | M | [#41](https://github.com/oussamaallaoui/netgraph-landing/pull/41) | **Mergée le 2026-12-05 15:56, formulaire non rétabli.** Issue closed. Outside the goal. | Last verdicts on the PR are from Sprint 4: tech lead [approve](https://github.com/oussamaallaoui/netgraph-landing/pull/41#issuecomment-6941203129) at `8423ae4`, [QA plan A OK, partiel](https://github.com/oussamaallaoui/netgraph-landing/pull/41#issuecomment-7061320334). Plan B was not run. The last PR comment is the 2026-11-22 master merge (`4cfbbfd`). No new review or QA after #47. |
| [#12 Notice de confidentialité](https://github.com/oussamaallaoui/netgraph-landing/issues/12) | S | [#43](https://github.com/oussamaallaoui/netgraph-landing/pull/43) (draft) | **Pas mergée.** Issue still open. | Head still `05a82c6`. GitHub reports the branch as conflicting with `master` (`mergeable_state: dirty`) on 2026-12-18. `/confidentialite` answers 404 in production. |
| [#36 Vérifications du fondateur](https://github.com/oussamaallaoui/netgraph-landing/issues/36) | task | — | **Open**, 1 of the listed checks ticked | The PO question of 2026-11-22 ([comment](https://github.com/oussamaallaoui/netgraph-landing/issues/36#issuecomment-7077849872)) has no reply. |

The Sprint 5 plan itself ([PR #52](https://github.com/oussamaallaoui/netgraph-landing/pull/52)) was merged on 2026-12-05 15:54, after the stories it describes were already in production.

**Result: every committed story met its acceptance criteria on 2026-11-22. The approved goal was not fully met.** A visitor no longer sees the failing form, the « 7 jours » / « 3 mois » / « 100 premiers » / « 100% privées » promises, real company names, or invented testimonials. A lowercase name right after « chez » finds the company. A legal form before a full name, and a legal form with a short name, no longer change the ranking. Inter is served from the repo, and « Cal Sans » is gone from the code.

The goal says the visitor reads only true claims on the homepage. These sentences are still on the production homepage, and they were not in a Sprint 5 story:

- « et les contacts de vos contacts » (hero), « même à deux contacts de vous », and the same claim in the page description. `/essayer` searches the contacts the visitor imported. It does not search another person's contacts.
- « Priorise selon la fréquence de vos échanges », « NetGraph connaît le rythme de vos échanges », and « Votre agent relance au bon moment. » The imported files do not carry an exchange frequency, and `/essayer` drafts a message. It does not pick a moment from that rhythm.
- The ranked example shows a score such as « 86/100 ». The match score is internal and is never displayed on `/essayer` (`lib/types.js`).
- The header line « 3 sources · 412 contacts » is part of the fictional demo. It is not labelled as a count of the visitor's own contacts.
- The footer shows `contact@netgraph.app`. #47 recorded that this mailbox did not exist yet. These notes do not re-check the mailbox.

`/essayer` still links to the beta section with « Rejoindre la beta », which QA already noted on PR #54 as outside #47.

**Production today (read on 2026-12-18, nothing submitted):** https://netgraph-landing.vercel.app shows « Inscriptions à la beta bientôt ouvertes », « Les inscriptions ouvrent bientôt », and « Nous ne collectons aucune donnée pour l'instant. » The `#beta` card has no field. `GET /api/subscribe` answers `405`.

On `master` (`da1f0a6`), `POST /api/subscribe` is the #11 route: it stores a signup in Upstash Redis. The landing page does not call it. A direct POST was not sent at this close, so these notes do not say whether a signup sent by hand would be stored in production. The page and the route no longer describe the same product. Issue #11 is closed, and its checklist is still unticked: no line says the legal review has started, #12 is not merged, and neither Vercel log check is written down. #12 was required to ship with or before #11.

`docs/wiki/engineering/known-issues.md` is out of date on this point. One section says #11 fixed the failing form and stores signups in Redis. A later section still says the route fails on the read-only filesystem and that nothing calls it. `docs/wiki/compliance/data-privacy.md` still says the landing page promises « Données 100% privées ». `docs/wiki/product/roadmap.md` is still dated 2026-10-27 and still treats Sprint 1 as current. `npm test` on `master` at this close: 38 files, 1025 tests, all passing (Node 20.20.2).

### #47 and #48 — notice, and the promises that were removed

- The hero badge reads « Inscriptions à la beta bientôt ouvertes », the main button « Découvrir la beta », and the line under it « Aucune carte requise · Essai sans inscription ». The `#beta` section reads « Beta en préparation », « Les inscriptions ouvrent bientôt », and « Les premiers inscrits seront contactés en priorité à l'ouverture de la beta. » The card shows the notice and the link « Essayer maintenant ». The guarantees read « Aucune carte requise », « Vos contacts restent sur votre appareil », « Aucun message sans votre accord ».
- Checked again on the production HTML on 2026-12-18: « 7 jours », « 3 mois », « 100 premiers » and « 100% privées » are absent.
- The plan said #41 would restore the form when it merged. That did not happen. `app/page.js` still imports `SubscribeForm` and still renders `BetaSignupNotice`. The comment on the import still says the notice is removed when #41 merges.
- `components/subscribeFlow.js` still has the perks line « Accès beta gratuit · Aucune carte requise · Invitation dans les 7 jours ». Visitors do not see it while the notice is shown. The #11 checklist said that line would become « Aucune carte requise » before the form came back.

### #49 — lowercase company names

- « chez atlas » gives the same introducer section and the same people as « chez ATLAS ». The same holds for oasis, exempla and démo. An ordinary lowercase word (« chez finance », « chez moi ») opens no section. A lowercase name works only right after « chez », with no article or « l' » in between. That limit is in `known-issues.md`.
- The first review found a regression: « chez orange ou chez Atlas » stopped finding Atlas. It was fixed before QA. The Vercel preview of this PR failed. QA tested a local production build.

### #50 and #56 — legal forms

- « chez SARL Oasis Capital Démo » ranks and explains people as « chez Oasis Capital Démo », and no explanation cites « SARL ». The review of #50 asked for one more test, which was added. It also opened #56 for the short-name case.
- « chez SARL Oasis », « chez Oasis SARL » and « chez sarl Oasis » rank as « chez Oasis ». « chez Démo SARL » ranks as « chez Démo ». « chez Oasis & Co » and « chez Oasis et Co » rank as « chez Oasis » after `d6302a6`.
- Still open, and already written in `known-issues.md`: a legal form typed with a name that is not in the file (« chez Zéroboîte SARL ») is still read as a free word. QA also saw that « chez SAS et SARL Oasis » gives the right people list and opens no introducer section, the same as on `master` before #56. Changing the section was out of scope.

### #34 and #51 — fictional example, and the font

- The demo, the ranked list and the agent card use only the invented names from #34. The graph label for Banque Zélia is « Zélia ». QA on PR #57 recorded that the words « Banque Zélia » do not appear on the page. The other names shown are Quartzia Conseil, Audivia, Nordacap, Banque Tamsa, Phosfora and Fonds Iléa. Each example has « Exemple fictif — noms et entreprises inventés ». The testimonials section is gone. The footer says « © 2026 ». McKinsey and Deloitte are absent from the production HTML on 2026-12-18. The names were not checked against a company register. *Assumption, unchanged from the plan: coined names are unlikely to belong to a real firm.*
- « Cal Sans » is no longer in the code or the Tailwind config. Inter is served from files in the repo (`next/font/local`). QA compared the rendering with production at 375 px and 1280 px and saw fonts requested only from the site.

### #11 and #12 — merged out of order, and not finished on the page

- #41 was merged on 2026-12-05 without #12, and without a confirmation on #11 that the legal review had started. The merge rule on #11 said the founder merges only after that confirmation, and that #12 ships with or before #11.
- The backend of #11 is on `master`: Redis storage, the same answer for a new address and an address already signed up, and a log line that names only an error category. The landing page was not switched back to the form. The #47 notice is still what visitors see.
- #43 is still a draft. Its own merge checklist is open: `[RESPONSABLE]`, the mailbox, the EU database, the legal review. The privacy page is not in production.

## Démo

On https://netgraph-landing.vercel.app, with the repo's fictional data only. **Do not submit a signup, and do not POST to `/api/subscribe`:** the page says nothing is collected, and the route on `master` is the signup API.

1. **Closed signup.** On `/`, show the badge « Inscriptions à la beta bientôt ouvertes », the section « Les inscriptions ouvrent bientôt », and the card « Nous ne collectons aucune donnée pour l'instant. » There is no field. « Essayer maintenant » opens `/essayer`.
2. **Promises removed, example fictif.** On the same page, « 7 jours », « 3 mois », « 100 premiers » and « 100% privées » are absent. The demo names Quartzia, Phosfora and the other invented companies, with « Exemple fictif — noms et entreprises inventés » under each example. There is no testimonials section. The footer says « © 2026 ».
3. **Lowercase name.** On `/essayer`, click « Essayer avec des contacts d'exemple ». Type « Rencontrer quelqu'un chez atlas ». The section is the same as for « chez Atlas ». Then type « chez finance »: no introducer section opens.
4. **Legal form.** Type « Rencontrer quelqu'un chez SARL Oasis Capital Démo », then « chez SARL Oasis », then « chez Oasis & Co ». The people and the explanations match the same request without the legal form, and no explanation cites « SARL » or « Co ».
5. **Say the limits.** « chez le lab » opens nothing (the lowercase rule stops at an article). « chez Zéroboîte SARL » can still cite « SARL ». The homepage still says « contacts de vos contacts », « fréquence de vos échanges », « au bon moment », and shows scores out of 100. The approved goal is not fully met while those lines stay.
6. **Not on the live page:** the signup form and `/confidentialite`. `/confidentialite` answers 404.

## Rétro

### Facts

- 6 committed items (#47, #48, #34, #49, #50, #51), plus stretch #56. All of them are closed. #11 was outside the goal, then merged on 2026-12-05 without restoring the form. #12 and #36 are still open.
- **Dates:** approved and started on 2026-11-22. #54 and #53 merged that day around 12:01, #55 at 13:11, #58 and #57 around 15:28. #59, the plan PR #52, and #41 were merged on 2026-12-05 between 15:52 and 15:56. These notes close the sprint on 2026-12-18.
- **Tests:** 782 on `master` at the end of Sprint 4. Counts recorded on the PRs: #54 794, #53 886, #55 915, #58 918, #57 923, #59 957 at `6b7179e`. At this close, `npm test` on `da1f0a6` is 1025 tests, 38 files, all passing.
- **Founder decisions during the sprint:** none were written on #36 or on the PRs after the approval of 2026-11-22. The merges of 2026-12-05 have no waiver comment on the PRs.

### What went well

- **The committed stories shipped on the approval day, and their acceptance criteria were met.** The notice, the removed promises, the lowercase names, the legal form before the name, the fictional example and the local font were in production on 2026-11-22.
- **Review caught real matching bugs before QA.** #49's first version dropped a company named after an ordinary word. #56's first version skipped a legal form inside a chain. Both were fixed on the branch, and QA signed the fixed commit.
- **The stretch bug shipped.** #56 was opened from the #50 review and closed with #59.
- **The close records what the page still claims**, including claims no Sprint 5 story covered.

### What didn't go well

- **#41 was merged without the form, without #12, and without a new QA on the combined tree.** The page says no data is collected. The route on `master` stores signups. The issue checklist was not ticked, and the issue was closed anyway.
- **Three merges went out without the verdict the rule asks for.** #55 and #57 have a QA OK after the fix, and no tech lead approve after that fix. #59 was merged on `d6302a6`, and the approve and the QA OK on the PR are for `6b7179e`.
- **The founder's checks stayed open.** #36 still has one ticked line. The PO question of 2026-11-22 is unanswered. #9 has been in production without the real-device checks since 2026-11-08.
- **The sprint notes and the plan PR waited until after the work.** The plan was merged on 2026-12-05. The close is written on 2026-12-18.
- **The wiki no longer matches production.** Known issues, the privacy page and the roadmap still describe an earlier state.
- **The approved goal was not fully met.** The stories removed the promises the founder named on 2026-11-22. The homepage still describes second-degree search, exchange frequency, a chosen moment to follow up, and a score out of 100.

### Did the 3 Sprint 4 improvements hold?

1. **The goal names only what the team can finish alone: yes for the goal, no for the merge of #11.** #11 and #12 stayed out of the goal. #11 was then merged on the founder's side while #12, the legal-review line, and the form restore were still open.
2. **One browser agent at a time: not re-checked at this close.** No incident was written on the Sprint 5 PRs. These notes do not claim the rule was followed in every session.
3. **An interrupted agent is restarted fresh: not re-checked at this close.** The PR comments show « où j'en suis » updates on the work. These notes do not claim every interruption was handled that way.

### 3 improvements for the next sprint

1. **The page and the API say the same thing about signups.** Either the notice stays and `POST /api/subscribe` refuses new signups, or the form returns together with #12. A merge of #41 does not close #11 until the landing page matches the checklist on #11.
2. **The verdict on the PR names the commit that is merged.** After a fix, the tech lead approve and the QA OK are posted again on that commit. A merge with no such comment needs a waiver written on the PR.
3. **The close is written in the planned week, and the wiki is updated with it.** Known issues, the privacy page and the roadmap describe production as it is on the close day. A check on #36 that passes its date gets a new date or a waiver on the issue.

## Vérifications du fondateur : état à la clôture

Taken from [#36](https://github.com/oussamaallaoui/netgraph-landing/issues/36) and the checklist on [#11](https://github.com/oussamaallaoui/netgraph-landing/issues/11). No new result was posted after 2026-11-22.

| Check | Due | Status at the close |
| --- | --- | --- |
| Upstash connected (preview + production) | 2026-11-15 | **Done**, as recorded on #36. The region recorded on 2026-11-21 was iad1. These notes do not re-check the Upstash console. |
| Vercel logs: a test signup does not appear (#10, AC 4) | 2026-11-18 | Not done. No comment on #36. |
| Real Android and iPhone `.vcf` exports (B6) | 2026-11-20 | Not done. |
| WhatsApp on Android, iPhone, desktop (Q7) | 2026-11-20 | Not done. |
| Review decision 7 (shared number) | After B6 | Waiting on B6. |
| Legal review has started | 2026-11-26 | No confirmation on #11. The box is unticked. #41 was merged anyway. |
| Vercel logs on #11's preview (AC 6) | Before #11's merge | Not written on #11. |
| Vercel logs in production | Day of #11's deployment | Not written on #11. #41 was merged on 2026-12-05. |
| #12 merged before or with #11 | Before #11's merge | **Not done.** #12 is still open, PR #43 still a draft. |

## Décisions et actions en attente du fondateur

1. **#11 is closed, and its first acceptance criterion is not true on the live page.** A visitor cannot submit the form, so they cannot see « Vous êtes sur la liste ! ». The checklist on #11 is unticked. Decide whether to reopen #11, or to keep the notice and stop the API from storing signups. If the form returns, #12 and the checklist still apply: legal review started, #12 merged, Vercel log checks written on #11, and the perks line no longer promising « 7 jours » or a free beta.
2. **#12:** PR #43 conflicts with `master`. `[RESPONSABLE]`, the mailbox, the EU database and the legal review are still open on that PR.
3. **#36:** a new date or a waiver for each open check. The 2026-12-06 date has passed.
4. **The homepage claims** that no Sprint 5 story removed: second-degree contacts, « même à deux contacts de vous », exchange frequency, « au bon moment », scores out of 100, and « Rejoindre la beta » on `/essayer`. The footer address `contact@netgraph.app` still needs the mailbox check from #12.
5. **Is the beta free?** Still unanswered. « gratuit » stays off the visible page.
6. **Close the GitHub milestone** when these notes are merged. It was still open on 2026-12-18, with #12 and #36.
