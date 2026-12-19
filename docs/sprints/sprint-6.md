# Sprint 6

> **Approuvé le 2026-12-19.** Le fondateur a répondu « go » après la fusion de la proposition ([PR #61](https://github.com/oussamaallaoui/netgraph-landing/pull/61)). Ce « go » retient le défaut recommandé : garder l’avis #47, refuser les nouvelles inscriptions, aligner la page d’accueil et le libellé de `/essayer` sur les phrases écrites ci-dessous, et mettre le wiki à jour. L’exemple fictif illustre `/essayer` aujourd’hui. La boîte `contact@netgraph.app` n’a pas été confirmée, donc l’adresse sort du pied de page. #11 reste fermée ; le refus de l’API est la nouvelle issue #62. Milestone : [Sprint 6](https://github.com/oussamaallaoui/netgraph-landing/milestone/6).

- **Dates :** 2026-12-19 → 2026-12-26
- **Team:** dev-frontend, dev-backend, qa-engineer (+ tech lead review, PO)

**Faits utilisés (vérifiés sur `master` au 2026-12-18, Europe/Paris) :**

- Production : https://netgraph-landing.vercel.app affiche l’avis #47 (« Inscriptions à la beta bientôt ouvertes », « Les inscriptions ouvrent bientôt », « Nous ne collectons aucune donnée pour l'instant. »). Aucun champ d’inscription. Le close du Sprint 5 a lu la page et n’a envoyé aucun POST.
- Sur `master`, `app/api/subscribe/route.js` est écrit pour valider le corps, appeler `addSignup` et répondre `{"success":true}`. La page d’accueil n’appelle pas cette route. Un POST en production n’a pas été observé : ces notes ne disent pas qu’une inscription envoyée à la main est déjà stockée en production. Sans `SIGNUP_STORE=memory` et sans identifiants, un POST local répond déjà `500` (`docs/wiki/engineering/getting-started.md`). Ce `500` ne prouve pas que l’API refuse une inscription.
- Issues ouvertes seulement : #12 (notice, milestone Sprint 5, PR #43 encore en brouillon, conditions de merge ouvertes), #13 (comptes, plus tard), #36 (vérifications du fondateur, 1 contrôle coché, question PO du 2026-11-22 sans réponse). Milestone Sprint 5 encore ouvert au close.
- `/essayer` cherche seulement les contacts importés par le visiteur, rédige un message que l’utilisateur envoie lui-même, n’affiche jamais le score (`lib/types.js`), et garde les contacts sur l’appareil (ADR 0001). Le regroupement se fait sur le nom (au moins deux mots, une seule personne de chaque côté), pas sur le numéro (`lib/merge.js`). `connectedOn` n’est pas lu par `lib/match.js`.
- Wiki périmé : roadmap datée 2026-10-27, `known-issues.md` contradictoire sur #11, `data-privacy.md` parle encore de « Données 100% privées », glossaire qui décrit la beta comme gratuite pour les 100 premiers, architecture encore datée du début du Sprint 1.

**Choix du fondateur (2026-12-19) :** « go » sur le défaut. L’avis #47 reste. Le formulaire n’est pas rétabli.

## Recommandation sur les inscriptions

**Défaut que l’équipe peut terminer seule :** l’avis #47 reste en place, et `POST /api/subscribe` refuse les nouvelles inscriptions. La page dit déjà qu’aucune donnée n’est collectée. Tant que la route sur `master` est écrite pour enregistrer une inscription, cette phrase et la route ne décrivent pas le même produit. Ce chemin n’attend ni la revue juridique, ni la boîte mail, ni la base UE, ni `[RESPONSABLE]`.

**Autre chemin, décision du fondateur, qui change le périmètre :** rétablir le formulaire **ensemble avec #12**. Ce chemin entre dans le sprint seulement si toutes ces conditions sont remplies : choix écrit du fondateur, PR #43 plus en conflit, `[RESPONSABLE]` renseigné, boîte `contact@netgraph.app` créée et lue, base Upstash recréée en UE, revue juridique commencée, checklist de #11 applicable (revue juridique écrite, #12 mergée, contrôles des logs Vercel écrits, ligne des avantages sans « 7 jours » ni beta gratuite). Tant que ces pas manquent, le formulaire reste hors objectif.

Le défaut ci-dessus est la story 1. Le rétablissement du formulaire reste « en attente du fondateur ».

## Objectif

« Lire sur le site uniquement ce que NetGraph fait aujourd’hui, et voir les inscriptions fermées de façon cohérente entre la page et l’API — sans rétablir le formulaire. »

#12, le rétablissement du formulaire, #36 et #13 restent « en attente du fondateur ». Ils n’entrent dans l’objectif que si leurs conditions sont remplies pendant le sprint.

## Stories proposées (dans l’ordre)

| Rang | Issue | Story | Taille | Pourquoi ce rang |
| --- | --- | --- | --- | --- |
| 1 | [#62](https://github.com/oussamaallaoui/netgraph-landing/issues/62) | Refuser une inscription tant que les inscriptions ne sont pas ouvertes | S | Écart page / route le plus risqué. À apprendre tôt. L’équipe peut le finir seule. |
| 2 | [#63](https://github.com/oussamaallaoui/netgraph-landing/issues/63) | Lire sur la page d’accueil ce que NetGraph fait aujourd’hui | M | Reste du but du Sprint 5, y compris l’exemple, les métadonnées et la carte agent. Le tech lead le taille M, pas S. |
| 3 | [#64](https://github.com/oussamaallaoui/netgraph-landing/issues/64) | Voir depuis /essayer que les inscriptions ne sont pas encore ouvertes | XS | « Rejoindre la beta » contredit l’avis #47. |
| 4 | [#65](https://github.com/oussamaallaoui/netgraph-landing/issues/65) *(tâche)* | Mettre le wiki à jour avec l’état réel de production | S | Amélioration 3 du Sprint 5. Pas une story utilisateur. |
| — | [#12](https://github.com/oussamaallaoui/netgraph-landing/issues/12) | Comprendre comment mes données d’inscription sont utilisées | S (déjà construite, PR #43) | **En attente du fondateur.** Hors objectif. |
| — | décision fondateur | Rétablir le formulaire d’inscription, avec #12 | M | **En attente du fondateur.** Hors objectif tant que les conditions manquent. |
| — | [#36](https://github.com/oussamaallaoui/netgraph-landing/issues/36) | Vérifications du fondateur | tâche | **En attente du fondateur.** Dates dépassées. |
| — | [#13](https://github.com/oussamaallaoui/netgraph-landing/issues/13) | Créer un compte NetGraph et me connecter | L | **Plus tard.** |

**Pistes parallèles :** backend + QA preview pour le rang 1 ; frontend pour les rangs 2 et 3 ; PO pour le rang 4.

## Brouillon 1 — Refuser une inscription tant que les inscriptions ne sont pas ouvertes · S

En tant que visiteur, je veux que le site et l’API disent la même chose sur les inscriptions, afin de ne pas laisser une adresse enregistrée alors que la page affirme qu’aucune donnée n’est collectée.

**Critères d’acceptation**

- Étant donné la page d’accueil du build de production local de la PR, puis du preview, quand QA l’ouvre, alors l’avis #47 est toujours visible : « Inscriptions à la beta bientôt ouvertes », « Les inscriptions ouvrent bientôt », « Nous ne collectons aucune donnée pour l'instant. », et la carte `#beta` n’a ni champ, ni bouton d’envoi d’inscription.
- Étant donné ce même build, quand QA charge la page d’accueil et `/essayer` et observe les requêtes, alors le navigateur n’envoie aucune requête à `/api/subscribe`. Un fichier inutilisé qui reste dans le dépôt, sans être monté sur la page, ne fait pas échouer ce critère.
- Étant donné le build de production local, quand QA envoie `POST /api/subscribe` avec `{"email":"test+qa1@netgraph.test"}`, puis avec `{"email":"pas-un-email"}`, alors les deux réponses sont `403` et le corps est exactement `{"error":"Les inscriptions ne sont pas encore ouvertes."}`. La route fermée n’a pas besoin de `SIGNUP_STORE=memory` pour ce refus. Un `500` n’est pas un refus.
- Étant donné ce même build local, quand QA envoie un corps de plus de 10 Ko, alors la réponse est `400` et `{"error":"Requête invalide"}`. Quand QA envoie `GET` ou `HEAD`, la réponse est `405`.
- Étant donné `npm test` sur la PR, quand QA le lance, alors un test envoie le POST fictif et vérifie qu’aucune inscription n’est écrite dans le store de test.
- Étant donné le preview de la PR, quand QA y envoie le POST fictif, alors la réponse est le même `403` et le même corps. QA n’envoie aucun POST vers la production, et n’utilise aucune adresse réelle.

**Vérification du fondateur, hors signature QA**

- Après le POST de QA sur le preview, le fondateur consulte le stockage de ce preview : la clé `preview:signup:test+qa1@netgraph.test` est absente. QA ne peut pas fermer ce contrôle.

**Hors périmètre**

- Rétablir le formulaire, fusionner #12, ouvrir une liste d’attente.
- Supprimer d’éventuelles inscriptions déjà stockées. *Hypothèse : nous ne savons pas s’il en existe en production.*
- Un POST de QA vers la production.
- Un nouveau texte visible sur la page. L’avis #47 ne change pas.

**Notes**

- Données : cette story arrête une collecte que la page nie.
- Le contrat ci-dessus est la recommandation du tech lead : `403`, même statut et même corps pour chaque appel, aucun écrit dans Redis, aucun journal du corps. Un corps de plus de 10 Ko reste `400` `{"error":"Requête invalide"}`. Les autres méthodes restent `405`.
- Le fondateur fournit le lien de partage du preview, dans la session, jamais sur GitHub.
- Issue #11 reste fermée dans ce défaut. Le fondateur peut demander de la rouvrir à la place d’une nouvelle issue.

## Brouillon 2 — Lire sur la page d’accueil ce que NetGraph fait aujourd’hui · M

En tant que visiteur, je veux que la page d’accueil et ses métadonnées décrivent seulement ce que l’essai fait vraiment, afin de ne pas m’attendre à une recherche au second degré, à un score, ou à une relance choisie d’après la fréquence de mes échanges.

**Ce que la page peut encore dire, parce que c’est vrai aujourd’hui**

- Importer les contacts du téléphone et de LinkedIn.
- Écrire un besoin.
- Voir qui, parmi **ces** contacts, peut aider, et pourquoi.
- Voir qui peut vous présenter dans une entreprise citée dans la demande.
- Recevoir un message rédigé, et l’envoyer vous-même.
- Les contacts restent sur l’appareil. Aucun message n’est envoyé sans votre accord.
- L’avis #47 sur les inscriptions fermées.
- Les noms inventés déjà en place, chacun avec « Exemple fictif — noms et entreprises inventés ».

**Phrases de remplacement** (approuvées si le fondateur approuve ce périmètre)

- Héros : « Dites à NetGraph ce que vous cherchez. Il trouve, parmi les contacts que vous avez importés, les personnes qui peuvent vous aider — et qui peut vous présenter dans une entreprise. »
- Description : « Dites ce que vous cherchez : NetGraph trouve, parmi les contacts que vous avez importés, qui peut vous aider — et qui peut vous le présenter. »
- Open Graph : « Trouvez qui peut vous aider parmi vos contacts, et envoyez vous-même le message. »
- Titre de la section problème : « Savoir qui, dans vos contacts, peut vous aider. »
- Fin du paragraphe problème : « NetGraph trouve, parmi les contacts que vous avez importés, qui peut vous aider, et prépare la demande. »
- Étape 01 : « Téléphone et LinkedIn aujourd'hui, Instagram et Excel bientôt. » La règle de regroupement n’est pas répétée sur la page d’accueil : la phrase actuelle dit à tort qu’un numéro identique suffit, et la règle réelle a des limites que l’essai porte déjà.
- Étape 02 : « Une mission, un client, un investisseur, une intro. NetGraph trouve qui peut vous aider parmi les contacts que vous avez importés. »
- Titre de l’étape 03 : « Un message préparé, que vous envoyez vous-même. »
- Étape 03 : « NetGraph prépare le message. Vous le relisez et vous l’envoyez vous-même. »
- Titre agent : « Un message prêt, que vous envoyez vous-même. »
- Paragraphe agent : « NetGraph prépare un message dans votre ton. Vous le relisez, vous le modifiez, et vous l’envoyez vous-même. »
- Puces agent gardées : « Prépare le message, vous gardez la main » et « Rien n'est envoyé sans votre accord ».
- Ligne sous « Les inscriptions ouvrent bientôt » : « Les inscriptions ne sont pas encore ouvertes. »
- Bouton principal du héros : « Les inscriptions ouvrent bientôt ».
- Lien de navigation vers `#beta` : « Beta ».
- Introduction de la liste classée : « « Trouver ma prochaine mission de conseil en finance » — chaque piste dit pourquoi cette personne peut vous aider. »
- Pied de page : « Casablanca, Maroc ». L’adresse `contact@netgraph.app` est retirée tant que le fondateur n’a pas confirmé que la boîte existe et qu’elle est lue. S’il le confirme avant l’approbation, l’adresse reste.

**Exemple fictif, textes exacts** (approuvés si le fondateur approuve ce périmètre)

L’exemple illustre une recherche parmi des contacts fictifs du visiteur : une personne qui peut aider, et pourquoi. Il ne montre pas une présentation au second degré. Pas de score, pas de fréquence d’échange. La demande ne tourne plus. Chaque bloc garde « Exemple fictif — noms et entreprises inventés ».

Contact de l’exemple, celui que `match()` et `draftMessage()` utilisent : prénom « Sara », nom « B. », poste « Associée », entreprise « Quartzia Conseil ». Le graphe peut abréger l’entreprise en « Quartzia ». Cette abréviation n’est pas l’entreprise du contact. Amine et Nadia peuvent rester des nœuds du graphe. Ils ne sont pas des résultats, donc leurs postes n’entrent pas dans le critère.

- Graphe : seulement « Vous », « Sara » (Quartzia), « Amine » (Zélia), « Nadia » (Audivia). Légende : « Vos contacts ». La seule demande affichée est « Trouver ma prochaine mission de conseil en finance ».
- Résultat du graphe : « Sara B. » · « Associée, Quartzia Conseil » · « Associée chez Quartzia Conseil : son entreprise relève de « conseil », comme dans votre demande. » Cette phrase est celle que `match()` renvoie pour ce contact et cette demande. Les espaces dans les guillemets sont insécables (U+00A0).
- Liste classée, sans score et sans barre, une seule ligne : « Sara B. » · « Associée, Quartzia Conseil » · la même phrase. « Nadia T. » n’y figure pas : pour cette demande, `match()` ne la retient pas. Le graphe peut encore montrer le nœud « Nadia » (Audivia) comme contact, sans en faire un résultat. Cette phrase ne demande pas à QA de reconstruire le contact de Nadia.
- Carte agent : en-tête « Exemple de brouillon », badge « Brouillon », « Sara B. » · « Associée, Quartzia Conseil ».
- Brouillon de la carte, corps exact de `draftMessage()` pour Sara, prénom Sara, ton « vous », `kind: 'help'`. Les espaces avant « : » et « ? » sont insécables (U+00A0). Les lignes vides font partie du texte :

```
Bonjour Sara,

J'espère que vous allez bien. Mon objectif en ce moment : trouver ma prochaine mission de conseil en finance.

Comme vous êtes Associée chez Quartzia Conseil, votre avis me serait précieux. Auriez-vous quelques minutes pour en parler ?

Merci d'avance,
```
- Sous le brouillon : « Dans l'essai, vous copiez le message ou vous l'ouvrez dans votre messagerie. Rien n'est envoyé sans votre accord. »
- La carte n’a ni « Ouvrir dans WhatsApp », ni « Ouvert dans WhatsApp », ni « Modifier ».

**Critères d’acceptation**

- Étant donné le build de production local de la PR, quand QA lit la page d’accueil visible et le HTML des métadonnées (`description` et Open Graph), alors ces phrases sont absentes de la page et des métadonnées : « parmi vos contacts et les contacts de vos contacts » ; « à deux contacts près » ; « La bonne personne est souvent à deux contacts de vous. » ; « même à deux contacts de vous » ; « Votre agent relance au bon moment. » ; « NetGraph connaît le rythme de vos échanges » ; « Priorise selon la fréquence de vos échanges » ; « Il choisit la personne la plus proche du chemin et le bon moment » ; « chaque piste reçoit un score selon la force de vos liens » ; « Votre agent ouvre la conversation » ; « Quand une relation refroidit » ; « l'agent vous propose de reprendre contact » ; « Vous l'envoyez en un clic » ; « NetGraph trouve le chemin et prépare la demande. » ; « son nom complet ou son numéro est identique » ; « Les premiers inscrits seront contactés en priorité » ; « Leurs contacts » ; « 3 sources · 412 contacts » ; « 2e degré » ; « 1er degré » ; « vous échangez chaque semaine » ; « vous vous parlez chaque mois » ; « Vous échangez tous les 10 jours en moyenne » ; « Dernier message il y a 5 semaines » ; « Agent NetGraph · suggestion du jour » ; « tu travailles avec Jérôme » ; « Accepterais-tu » ; « Ouvrir dans WhatsApp » ; « Ouvert dans WhatsApp » ; « Découvrir la beta » ; « Accès beta » ; « Jérôme » ; « Youssef » ; « Nordacap » ; « Phosfora » ; « Tamsa » ; « Iléa » ; « Hanane » ; « Karim » ; « Nadia T. » ; « Senior Manager, Audivia » ; « Lance un appel d'offres conseil ce trimestre » ; « Travaille avec des cabinets de conseil » ; « Investit en amorçage dans la fintech » ; « second degré » ; « contacts de vos contacts » ; « Sara peut vous présenter » ; « Contact direct » ; « Chemin trouvé » ; « Modifier » ; « Lever des fonds pour ma startup » ; « Être présenté à quelqu'un chez Phosfora » ; tout texte de la forme « nombre/100 ».
- Étant donné la liste classée, quand QA la regarde, alors aucune barre de score n’est visible sous les lignes, même sans le texte « /100 ».
- Étant donné l’exemple, quand QA observe la page pendant 20 secondes, et aussi avec la préférence « réduire les animations », alors la demande affichée reste « Trouver ma prochaine mission de conseil en finance » et aucune autre demande n’apparaît.
- Étant donné chacun des trois blocs d’exemple (graphe, liste, carte), quand QA le lit, alors « Exemple fictif — noms et entreprises inventés » est visible sous ce bloc.
- Étant donné la même page, quand QA lit la page visible et le HTML des métadonnées, alors les phrases de remplacement et les textes visibles de l’exemple ci-dessus sont présents, y compris la description et l’Open Graph. Le résultat du graphe et la liste classée ne montrent que « Sara B. ».
- Étant donné le HTML de cette page, quand QA le lit, alors le pourquoi et le brouillon sont exactement les chaînes renvoyées par `match()` et `draftMessage()` pour le contact Sara ci-dessus, la demande « Trouver ma prochaine mission de conseil en finance » et le ton « vous ». QA compare le texte décodé de la page (entités HTML décodées, sauts de ligne du brouillon conservés) à ces chaînes, obtenues en lançant ces deux fonctions, ou en lisant un test de la PR qui rend la page et fait cette comparaison. Un test qui compare seulement des constantes, sans rendre la page, ne suffit pas. Les espaces insécables sont ceux de ces fonctions : dans les guillemets de « conseil », avant « : » de « en ce moment », et avant « ? » de « en parler ». Le deux-points du pourquoi garde une espace ordinaire. Une lecture à l’œil ne suffit pas pour ces espaces.
- Étant donné le pied de page, quand QA le lit, alors il affiche « Casablanca, Maroc » et n’affiche pas `contact@netgraph.app`, sauf si le fondateur a confirmé la boîte par écrit avant l’approbation.
- Étant donné les textes, quand QA les lit à 375 px et 1280 px, alors ils vouvoient le visiteur, y compris le brouillon de l’exemple, respectent `docs/wiki/design/design-system.md`, et ont un contraste ≥ 4,5:1.
- Étant donné la page d’accueil après cette story, quand QA ouvre `#beta`, alors l’avis #47 est toujours là, et aucun champ d’inscription n’apparaît.

**Hors périmètre**

- Construire la recherche au second degré, la fréquence des échanges, ou le choix d’un moment de relance.
- Rétablir le formulaire.
- Réécrire la vision.

**Notes**

- La vision produit (second degré, force du lien, agent qui propose un moment) reste une direction. Cette story aligne la page publique sur l’essai livré.
- Les noms de second degré de l’exemple actuel partent avec les chemins à deux degrés. Les noms de premier degré déjà inventés restent.

## Brouillon 3 — Voir depuis /essayer que les inscriptions ne sont pas encore ouvertes · XS

En tant que visiteur de l’essai, je veux que le lien de l’en-tête dise la même chose que la page d’accueil sur les inscriptions, afin de ne pas croire que je peux déjà rejoindre la beta.

**Libellé** (approuvé si le fondateur approuve ce périmètre) : « Les inscriptions ouvrent bientôt ».

**Critères d’acceptation**

- Étant donné `/essayer`, quand la page s’affiche, alors le lien de l’en-tête vers `/#beta` affiche « Les inscriptions ouvrent bientôt », et n’affiche plus « Rejoindre la beta ».
- Étant donné ce lien, quand QA le suit, alors `#beta` montre toujours l’avis #47, sans champ d’inscription.
- Étant donné ce libellé, quand QA le lit à 375 px et 1280 px, alors il tient dans l’en-tête, vouvoie le visiteur, suit le design system, et a un contraste ≥ 4,5:1.
- Étant donné `/essayer` sur un appareil sans contacts NetGraph (ou après « Effacer mes données de cet appareil » puis « Effacer définitivement »), quand QA clique « Essayer avec des contacts d'exemple », saisit « Rencontrer quelqu'un chez Atlas » et valide avec « Trouver qui peut m'aider », alors le titre « Qui peut vous présenter chez Atlas Conseil » s’affiche, avec Sara Démo, Youssef Exemple et Nadia Fictif. Aucune requête ne fait sortir un contact de l’appareil. Taper la demande sans valider ne fait pas partie de ce critère : la recherche part seulement à la validation.

**Hors périmètre**

- Modifier le parcours d’essai.
- Rétablir le formulaire.

## Brouillon 4 — Mettre le wiki à jour avec l’état réel de production · S · tâche

**Ce n’est pas une story utilisateur.** C’est une tâche du sprint, portée par le PO. La mise à jour des pages touchées par une story reste aussi dans la définition of done de cette story.

**Critères d’acceptation** (relecture du wiki sur la PR)

- Étant donné `docs/wiki/product/roadmap.md`, quand le PO le relit, alors la date n’est plus 2026-10-27, le Sprint 1 n’est plus présenté comme le sprint en cours, et le formulaire d’inscription n’est plus décrit comme l’état actuel. La roadmap dit que l’avis #47 est en production et que les inscriptions ne sont pas ouvertes.
- Étant donné `docs/wiki/engineering/known-issues.md`, quand le PO le relit, alors une seule description de `/api/subscribe` est vraie pour `master`. Avant la story 1, la page dit que la route est écrite pour enregistrer dans Redis, et qu’aucun POST de production n’a été observé. Après la story 1, la page dit que l’API refuse les nouvelles inscriptions. La phrase « it still fails in production (read-only filesystem) » ne reste pas comme état actuel.
- Étant donné `docs/wiki/compliance/data-privacy.md`, quand le PO le relit, alors la page d’accueil n’est plus décrite comme collectant l’email avec « Données 100% privées ». La section « Beta signups » dit que la page montre l’avis #47. Après la story 1, elle dit aussi que l’API refuse les nouvelles inscriptions. La section local-first n’est plus datée comme si le Sprint 1 était le sprint en cours.
- Étant donné `docs/wiki/product/glossary.md`, quand le PO le relit, alors « Beta » ne dit plus que les 100 premiers ont 3 mois gratuits. « 2e degré », « Force du lien », « Rythme d'échange » et le choix du moment par l’agent sont marqués comme non livrés sur `/essayer`.
- Étant donné `docs/wiki/engineering/architecture.md`, `getting-started.md` et `deployment.md`, quand le PO les relit, alors ils ne présentent plus le Sprint 1 comme l’état actuel, et après la story 1 ils disent que `POST /api/subscribe` refuse les nouvelles inscriptions. `getting-started.md` ne dit plus que « Environment variables: None are needed today » sans mentionner les variables de stockage déjà décrites dans `deployment.md`.
- Étant donné `docs/wiki/design/design-system.md`, quand le PO le relit après les stories 2 et 3, alors l’exemple de bouton n’est plus « Rejoindre la beta → » si ce libellé n’est plus sur le site, et la page ne décrit plus les contacts de second degré en pointillés comme l’état actuel du graphe d’accueil.
- Étant donné le wiki, quand QA ou le tech lead le relit, alors aucune page n’invente de métrique, et les phrases d’interface sont citées telles qu’elles apparaissent.

**Hors périmètre**

- Réécrire la vision. La vision décrit encore le produit visé.
- Fusionner #12 ou republier `/confidentialite`.

**Notes**

- Le rattrapage déjà vrai aujourd’hui peut commencer avant les merges : roadmap, « 100% privées », contradiction #11, glossaire, architecture. Les phrases qui dépendent de la story 1, 2 ou 3 attendent ce merge.
- `docs/wiki/README.md` nomme le Sprint 6 comme sprint en cours, approuvé le 2026-12-19.

## Hors objectif — en attente du fondateur

| Travail | Condition pour entrer dans le sprint |
| --- | --- |
| **#12** Notice de confidentialité, PR #43 | `[RESPONSABLE]` renseigné ; boîte `contact@netgraph.app` créée et lue ; base Upstash recréée en UE ; revue juridique commencée ; conflit avec `master` résolu. |
| **Rétablir le formulaire** | Le fondateur choisit ce chemin par écrit. #12 est mergée **avec ou avant** le formulaire. La checklist de #11 est cochée. La story 1 est alors abandonnée ou remplacée. |
| **#36** Vérifications du fondateur | Pour chaque contrôle encore ouvert : une nouvelle date, ou un waiver écrit sur #36. |
| **#13** Comptes | Plus tard. À découper avant tout planning. |
| **Remettre `contact@netgraph.app` dans le pied de page** | La story 2 retire l’adresse. Elle revient seulement si le fondateur confirme par écrit que la boîte existe et qu’elle est lue. |

Si le fondateur choisit de rétablir le formulaire, l’objectif est réécrit : la story 1 sort, #12 et le formulaire entrent seulement si les conditions ci-dessus sont déjà vraies.

## Contrôle de capacité

Rangs 1 à 4 : S + M + XS + S, sur deux pistes (backend : rang 1 ; frontend : rangs 2 et 3 ; PO : rang 4).

*Hypothèse : le Sprint 5 a mergé des stories XS et S le jour de l’approbation. La story 2 est M parce qu’elle refait l’exemple, les métadonnées et la carte agent. Ce périmètre tient dans une semaine si les phrases ci-dessus sont approuvées avec le périmètre. Il ne tient pas si l’exemple doit rester une illustration de vision à deux degrés : ce choix rouvre la story 2.*

## Découpage du tech lead

Ce découpage porte seulement sur le défaut recommandé. Le formulaire et #12 n’y sont pas.

**Story 1.** Frontend : aucun changement de l’avis ; les pages n’appellent toujours pas `/api/subscribe`. Backend : `POST /api/subscribe` n’écrit plus, ne lit plus Redis, et répond `403` `{"error":"Les inscriptions ne sont pas encore ouvertes."}` ; le code de stockage reste dans le dépôt, inutilisé, pour un retour ultérieur du formulaire ; pas de drapeau d’environnement. QA : build local, `npm test`, puis preview. Le refus `403` ne dépend pas de `SIGNUP_STORE=memory`. Fondateur : lien de partage, puis absence de `preview:signup:test+qa1@netgraph.test`. Pas d’ADR si le stockage ADR 0003 reste dans le code. Un ADR serait requis pour supprimer le store, changer les clés, ou purger des inscriptions existantes.

**Story 2.** Frontend seulement, après approbation des phrases. Pas de changement de `lib/match.js` ni des brouillons. Le graphe à deux degrés devient une illustration de contacts importés. Taille M.

**Story 3.** Changer seulement le libellé dans `components/essayer/TryApp.js`. Garder `href="/#beta"`. Taille XS, si le libellé tient à 375 px.

**Story 4.** PO. Les pages de la story, plus le rattrapage listé dans les critères.

## Règles de travail reprises

1. L’objectif nomme seulement ce que l’équipe peut finir seule. Une story qui attend le fondateur reste « en attente du fondateur ».
2. La page et l’API disent la même chose sur les inscriptions. Soit l’avis reste et `POST /api/subscribe` refuse les nouvelles inscriptions, soit le formulaire revient ensemble avec #12.
3. Le verdict sur la PR nomme le commit mergé. Après un correctif, l’approve du tech lead et le QA OK sont reposés sur ce commit.
4. La clôture est écrite dans la semaine prévue, et le wiki est mis à jour avec elle.
5. Un agent navigateur à la fois, dans son propre onglet et sur son propre port, jamais le `localhost:3000` du fondateur.
6. Un agent interrompu est relancé à neuf depuis le commentaire « où j’en suis » de son issue. Les agents éditent GitHub avec `gh api -X PATCH`.

## Décisions du fondateur (2026-12-19)

Le « go » retient le défaut des questions 1, 3 et 4. Les questions 2 et 5 à 10 restent ouvertes et ne bloquent pas les rangs 1 à 4. #11 reste fermée. L’adresse du pied de page est retirée tant que la boîte n’est pas confirmée.

## Questions ouvertes pour le fondateur

1. **Inscriptions :** gardez-vous l’avis #47, avec une API qui refuse les nouvelles inscriptions (défaut recommandé), ou rétablissez-vous le formulaire avec #12 ?
2. **#11 :** dans le défaut, faut-il rouvrir #11, ou créer une nouvelle issue pour le refus de l’API ?
3. **Périmètre et phrases :** approuvez-vous ce périmètre, y compris les phrases de remplacement et le libellé « Les inscriptions ouvrent bientôt » ? Sinon, quelles phrases changez-vous ?
4. **Exemple fictif :** le défaut de cette proposition est que l’exemple illustre `/essayer` aujourd’hui. Voulez-vous au contraire garder une illustration de vision à deux degrés, clairement étiquetée ? Ce choix rouvre la taille de la story 2.
5. **Boîte `contact@netgraph.app` :** existe-t-elle, et quelqu’un la lit-il ? Le défaut de la story 2 retire l’adresse tant que la réponse n’est pas oui.
6. **#12 :** dates pour `[RESPONSABLE]`, la boîte, la base UE, et le début de la revue juridique ?
7. **#36 :** pour chaque contrôle ouvert, une nouvelle date ou un waiver, sur l’issue.
8. **La beta est-elle gratuite ?** Toujours sans réponse. « gratuit » reste hors de la page visible.
9. **Milestone Sprint 5 :** le fermer ? Il était encore ouvert au close du Sprint 5, avec #12 et #36.
10. **Dates du Sprint 6 :** une semaine à partir de votre approbation ?

Le « go » du 2026-12-19 a répondu aux questions 1, 3 et 4. Les questions 2 et 5 à 10 restent ouvertes et ne bloquent pas les rangs 1 à 4.

## Risques

- **Le fondateur ne tranche pas les inscriptions.** Sans approbation, la page continue de dire qu’aucune donnée n’est collectée alors que la route sur `master` est écrite pour enregistrer.
- **Un POST direct en production reste possible jusqu’au merge de la story 1.** *Hypothèse : nous ne savons pas si des inscriptions ont déjà été stockées.* Personne ne doit POSTer en production pour le savoir.
- **La story 1 dépend du preview** pour la réponse déployée, et du fondateur pour le store. Sans lien de partage, QA peut fermer le build local et `npm test`, pas le store du preview.
- **Un `500` local ne doit pas être pris pour un refus.** Le critère exige le `403` et le corps nommé.
- **La story 2 est M.** Si l’exemple doit encore montrer un second degré, le périmètre change.
- **#9 est toujours en production sans les contrôles sur de vrais appareils** (B6, Q7), depuis le 2026-11-08.
- **PR #43 en conflit avec `master`.** Ce risque ne touche que le chemin du formulaire.
- **Le close du Sprint 5 a attendu le 2026-12-18.** Sans la règle 4, le wiki et les notes du Sprint 6 glisseront de la même façon.
