# Design system

As of 2026-12-31. The homepage graph and the visible call-to-action labels are the ones on `master` after #68 and #69.

The full design system (tokens, components with live previews, brand book) is a private Claude artifact:
https://claude.ai/artifact/45uF2g3EoYxJvm2TaM48VB

It's private to the founder's account; ask them to share it if you can't open it.

## The essentials

- **Colours:** `canvas` (#FAFAFA) page, `white` panels, `mist` (#F0EFF8) for one tinted band. **One brand colour:** `violet` (#4B3FCC) for every action, link and focus ring; it hovers to `violet-dark` (#342C96). `ink` (#0E0E0E) for headings, `slate` (#5A5A6E) for reading text. `signal` (#00C37A) means live or positive, and is never used alone as text.
- **Type:** Inter only. Semibold (600) for headings, 400 for reading, 500 for buttons and labels. The woff2 files (latin subset) and their SIL OFL 1.1 licence are committed in `app/fonts/` and loaded with `next/font/local` in `app/layout.js` (CSS variable `--font-inter`, used by Tailwind `font-sans`; `font-display` is an exact alias of `font-sans`). Never load Inter from Google Fonts, at runtime (#44) or at build time (#51). To add a weight, add it here first, then its file in `app/fonts/` and in `app/layout.js`. No other font family: there is no display font.
- **Shape:** radius 12px for buttons and inputs, 16px for cards and rows, 24px for large panels. Borders rather than shadows.
- **Homepage graph** (`app/page.js`): « Vous » is an `ink` disc, the line to the person found is a `violet` line, that person fills `violet`, and the other contacts are gray. The graph shows Sara, Amine and Nadia as contacts of « Vous ». The legend is « Vos contacts ».
- **Icons:** 1.5px stroke icons in `violet` on `violet-light` tiles. People appear as initials, never photos. No emoji as icons.

## Voice

- French, formal *vous*, sentence case. The homepage hero buttons « Les inscriptions ouvrent bientôt » and « Essayer maintenant » use a 1.5px SVG arrow. The nav links « Beta » and « Essayer maintenant » / « Essayer » do not. The `/essayer` header link to `/#beta` says « Les inscriptions ouvrent bientôt ».
- Lead with the need, then the person, then the introduction.
- The agent proposes; the person sends: "Rien n'est envoyé sans votre accord".
- Concrete numbers over superlatives. Label demo data as fictional.
