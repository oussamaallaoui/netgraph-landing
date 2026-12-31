# Glossary

As of 2026-12-31. UI terms are in French, as they appear in the product.

| Term | Meaning |
| --- | --- |
| **Contact** | A person the user imported from one of their sources. Belongs to that user only. |
| **Source** | Where contacts come from. `/essayer` imports phone contacts and LinkedIn. The homepage chips are « Téléphone », « LinkedIn », « Instagram (bientôt) » and « Excel (bientôt) ». Instagram and Excel/CSV are not shipped. |
| **Demande** (request) | What the user is looking for, written as an infinitive phrase: "Trouver ma prochaine mission de conseil en finance". |
| **1er degré** (first degree) | A direct contact of the user. |
| **2e degré** (second degree) | A contact of one of the user's contacts. Not shipped on `/essayer`. The homepage example does not show a second-degree contact. The later product would show that person only when the connecting contact is a NetGraph user who opted in. |
| **Chemin** (path) | The chain from the user to the person who can help. A two-step path is not shipped on `/essayer`. The homepage example shows a direct contact. |
| **Introducteur** (introducer) | A contact who works at a company named in the request, and who can make the introduction. `/essayer` shows this as a heading such as « Qui peut vous présenter chez Atlas Conseil ». |
| **Force du lien** (link strength) | Not shipped on `/essayer`. The later product describes a relationship score. The try-it page never displays a score (`lib/types.js`). |
| **Score d'une piste** | An internal match score (`lib/types.js`: internal, never displayed). `/essayer` never displays it. The homepage example on `master` does not show a score. |
| **Agent** | The part of the product that drafts a message. On `/essayer`, the visitor asks for the draft and sends it themselves. Choosing who to contact from exchange frequency, and choosing when, are not shipped. |
| **Brouillon** (draft) | A message prepared for one contact, which the user can edit and send. |
| **Rythme d'échange** | Not shipped on `/essayer`. The later product would use how often the user talks to a contact. |
| **Beta** | Early access. Signups are not open. The `/essayer` header link to `/#beta` says « Les inscriptions ouvrent bientôt ». Whether the beta is free, and for how long, is not decided. |
