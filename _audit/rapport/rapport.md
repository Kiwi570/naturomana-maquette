# Rapport d’audit

Projet : `naturomana-maquette` · 07/12/2026 17:20:33 · 15 min · 6 page(s) · audit complet (étapes : fichiers, ouverture, films, bords, parcours, fluidite, mouvement, vitesse, captures)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261207-160536-complet-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **2**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (11), liens vers la page en cours (5), changements de hauteur (4), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (14), souris immobile (1), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261207-151437-rapide-cible | rapide | /,/troubles-digestifs,/alimentation,/cuisine-et-sejours,/rendez-vous,/404 | toutes | 19 | 24 | 1 | échecs |
| 20261207-153146-standard | standard | toutes | toutes | 8 | 9 | 1 | échecs |
| 20261207-155217-standard-partiel | standard | toutes | fichiers, mesures, parcours | 0 | 9 | 0 | complet |
| 20261207-155817-complet-partiel | complet | toutes | mesures, ecran | 0 | 8 | 0 | complet |
| **20261207-160536-complet-partiel** (celle-ci) | complet | toutes | fichiers, ouverture, films, bords, parcours, fluidite, mouvement, vitesse, captures | 0 | 2 | 0 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `rendez-vous.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### numéro de version (1)

- **numéro de version** — ?v=1 est celui de la dernière livraison : à changer avant de livrer

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 11 étape(s) notée(s), 93 min de travail pour 140 min de budget, 28 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 9 min pour 5 prévues.
- Journal : « livraison » 7 min pour 5 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2844 ms depuis le premier octet
- Ouverture /alimentation (1366×768) : 2595 ms depuis le premier octet
- Ouverture /cuisine-et-sejours (1366×768) : 2734 ms depuis le premier octet
- Ouverture /rendez-vous (1366×768) : 2683 ms depuis le premier octet
- Ouverture /troubles-digestifs (1366×768) : 2766 ms depuis le premier octet
- Ouverture / (390×844) : 2849 ms depuis le premier octet
- Ouverture /alimentation (390×844) : 2670 ms depuis le premier octet
- film de l'ouverture /alimentation 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /cuisine-et-sejours (390×844) : 2728 ms depuis le premier octet
- Ouverture /rendez-vous (390×844) : 2676 ms depuis le premier octet
- film de l'ouverture /rendez-vous 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /troubles-digestifs (390×844) : 2716 ms depuis le premier octet
- Bords de l’écran : 484 images d’intro, 8 de voile et 133 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /rendez-vous : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 481, tâche la plus longue 0 ms
- Fluidité /alimentation 1366×768 (molette) : 0 % d'images lentes sur 219, tâche la plus longue 0 ms
- Fluidité /cuisine-et-sejours 1366×768 (molette) : 0 % d'images lentes sur 287, tâche la plus longue 0 ms
- Fluidité /rendez-vous 1366×768 (molette) : 0 % d'images lentes sur 241, tâche la plus longue 0 ms
- Fluidité /troubles-digestifs 1366×768 (molette) : 0 % d'images lentes sur 169, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1428, tâche la plus longue 0 ms
- Fluidité /alimentation 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /cuisine-et-sejours 390×844 (doigt) : 0 % d'images lentes sur 1354, tâche la plus longue 0 ms
- Fluidité /rendez-vous 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /troubles-digestifs 390×844 (doigt) : 0 % d'images lentes sur 1337, tâche la plus longue 0 ms
- mouvement / 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement /alimentation 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /cuisine-et-sejours 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /rendez-vous 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement /troubles-digestifs 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement / 390×844 : 8 section(s) sur 8 bougent au défilement
- mouvement /alimentation 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /cuisine-et-sejours 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /rendez-vous 390×844 : 4 section(s) sur 4 bougent au défilement
- mouvement /troubles-digestifs 390×844 : 5 section(s) sur 5 bougent au défilement
- Vitesse / : 0.63 s de calcul au chargement (téléphone ralenti).
- Vitesse /alimentation : 0.42 s de calcul au chargement (téléphone ralenti).
- Vitesse /cuisine-et-sejours : 0.39 s de calcul au chargement (téléphone ralenti).
- Vitesse /rendez-vous : 0.47 s de calcul au chargement (téléphone ralenti).
- Vitesse /troubles-digestifs : 0.39 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
