# Roadmap

As of 2026-12-31. The Product Owner keeps this page in sync with the backlog (GitHub Issues and sprint milestones). It's a direction, not a commitment.

## Done

- Landing page live on Vercel: https://netgraph-landing.vercel.app
- Public try-it page `/essayer`: import LinkedIn and phone contacts, write a need, see who among those contacts can help and why, and who can introduce you at a company named in the request. Contacts stay on the device ([ADR 0001](../../adr/0001-local-first-contacts.md)).
- Since #47, the landing page shows a closed-signup notice. It has no signup field. The notice says « Nous ne collectons aucune donnée pour l'instant. »
- Since #68, the homepage describes what `/essayer` does today: import phone and LinkedIn contacts, write a need, see who among those imported contacts can help and why, and who can introduce you at a company named in the request. The fictional graph shows Vous, Sara, Amine and Nadia. The ranked result and the draft card show only Sara B., with no score and no second-degree path.
- Since #69, the `/essayer` header link to `/#beta` says « Les inscriptions ouvrent bientôt ».
- Design system: https://claude.ai/artifact/45uF2g3EoYxJvm2TaM48VB
- Sprint team set up: see [Team and sprint workflow](../../TEAM.md)
- Project wiki in `docs/wiki/`
- Sprints 1 to 5 are closed. See [sprint notes](../../sprints/).
- Sprint 6 is closed by the notes of 2026-12-31 in [sprint-6.md](../../sprints/sprint-6.md). The GitHub milestone is still open, and the founder closes it after those notes merge.

## Now

The signups are not open. The homepage describes what `/essayer` does today.

Since #62, `POST /api/subscribe` refuses new signups and stores nothing. The landing page does not call it. No production POST was observed at the Sprint 5 close, and none was sent at the Sprint 6 close, so this page does not say whether a signup sent by hand is already stored.

## Next

- [#12](https://github.com/oussamaallaoui/netgraph-landing/issues/12) Privacy notice for a future signup form. Waiting on the founder.
- Restoring the signup form waits on #12 and a written founder decision. The form is not the current state.
- [#13](https://github.com/oussamaallaoui/netgraph-landing/issues/13) User accounts and sign-in. Later.
- [#36](https://github.com/oussamaallaoui/netgraph-landing/issues/36) Founder checks. Dates have passed.

## Later

- Contacts stored server-side (sync across devices), with encryption at rest and account deletion
- Second-degree paths through opted-in users
- Link strength from interaction frequency
- Agent suggestions of who to get back in touch with, and when
- More sources (Excel/CSV, Instagram)
- Whether the beta is free is not decided
