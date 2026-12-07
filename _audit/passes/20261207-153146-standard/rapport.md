# Rapport d’audit

Projet : `naturomana-maquette` · 07/12/2026 16:48:52 · 17 min · 6 page(s) · audit standard

## Résumé

- Statut : **8 échec(s)**
- Passe : `20261207-153146-standard` · version ?v=1
- Échecs : **8**
- À regarder : **9**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (11), liens vers la page en cours (5), changements de hauteur (4), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (14), souris immobile (1), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261207-151437-rapide-cible | rapide | /,/troubles-digestifs,/alimentation,/cuisine-et-sejours,/rendez-vous,/404 | toutes | 19 | 24 | 1 | échecs |
| **20261207-153146-standard** (celle-ci) | standard | toutes | toutes | 8 | 9 | 1 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > div.hero-actions.ouvert > p.hero-info « Lundi et mercredi · cabinet et visio · bilan 1 h,  » _(320×568 normal)_

### texte coupé (1)

- **texte coupé** — `/` — article#fiche-ventre > a.bouton « Réserver ce bilan » — coupé par section#motifs > div.moment-cadre « Ventre Émotions Poids Stress Jeûne Cuisine Par où  » _(320×568 normal)_

### élément recouvert (1)

- **élément recouvert** — `/` — section#debut > div.hero-texte:nth-of-type(1) > h1.hero-titre.titre-mixte « Le ventre, l'assiette, et tout ce qui se joue entr » — par section#debut > div.hero-visuel:nth-of-type(2) > svg.lotus-svg.hero-lotus _(1366×768 normal)_

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/cuisine-et-sejours` — div.ouv-texte > ul.grands-chiffres.ouv-anime > li:nth-of-type(1) > span.grand-chiffre:nth-of-type(1) « 6 à 12 h » — avec div.ouv-texte > ul.grands-chiffres.ouv-anime > li:nth-of-type(2) > span.grand-chiffre:nth-of-type(1) « 5 jours » _(768×1024 normal)_

### débordement horizontal (2)

- **débordement horizontal** — `/` — page large de 338 px — largeurs : 320 px _(balayage 320–1920 normal)_
- **débordement horizontal** — `/cuisine-et-sejours` — page large de 329 px — largeurs : 320 px _(balayage 320–1920 normal)_

### clavier (1)

- **clavier** — `/cuisine-et-sejours` — button « Crème de châtaignes » — le focus arrive sur un élément caché _(1366×768)_

### lien profond (1)

- **lien profond** — `/ → /cuisine-et-sejours#sejours` — section pas en haut de l'écran (2826 px) _(1366×768 lien profond)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `rendez-vous.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (8)

- **section sans visuel** — `/alimentation` — section#travail « Ce qu'on travaille 01 Les pulsions et compulsions  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/alimentation` — section#formules « Seule, à votre rythme Thérapie de l'alimentation 1 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/alimentation` — section#fin « Une première séance pour commencer ? Une heure pou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/cuisine-et-sejours` — section#jeune « Jeûne et conscience de soi Jeûner ou suivre une mo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/rendez-vous` — section#reserver « Votre rendez-vous en 4 étapes Séance, lieu, jour,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/rendez-vous` — section#tarifs « Les tarifs Consultation de naturopathie 1 h · Au c » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/troubles-digestifs` — section#avancer « Comment on avance, pas à pas. 1 Le bilan 1 h, 70 € » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/troubles-digestifs` — section#fin « Un ventre qui coince depuis longtemps ? Le premier » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 8 étape(s) notée(s), 38 min de travail pour 95 min de budget, 28 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 9 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /alimentation, /cuisine-et-sejours, /rendez-vous, /troubles-digestifs.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2801 ms depuis le premier octet
- film de l'ouverture / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /alimentation (1366×768) : 2662 ms depuis le premier octet
- Ouverture /cuisine-et-sejours (1366×768) : 2751 ms depuis le premier octet
- Ouverture /rendez-vous (1366×768) : 2761 ms depuis le premier octet
- Ouverture /troubles-digestifs (1366×768) : 2712 ms depuis le premier octet
- Ouverture / (390×844) : 2877 ms depuis le premier octet
- Ouverture /alimentation (390×844) : 2667 ms depuis le premier octet
- Ouverture /cuisine-et-sejours (390×844) : 2818 ms depuis le premier octet
- Ouverture /rendez-vous (390×844) : 2733 ms depuis le premier octet
- Ouverture /troubles-digestifs (390×844) : 2725 ms depuis le premier octet
- bords de l’écran /rendez-vous 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 471 images d’intro, 13 de voile et 133 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /rendez-vous : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /alimentation : aucune section épinglée ou plein écran.
- Tient dans l'écran /cuisine-et-sejours : aucune section épinglée ou plein écran.
- Tient dans l'écran /rendez-vous : aucune section épinglée ou plein écran.
- Tient dans l'écran /troubles-digestifs : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 471, tâche la plus longue 0 ms
- Fluidité /alimentation 1366×768 (molette) : 0 % d'images lentes sur 234, tâche la plus longue 0 ms
- Fluidité /cuisine-et-sejours 1366×768 (molette) : 0 % d'images lentes sur 282, tâche la plus longue 0 ms
- Fluidité /rendez-vous 1366×768 (molette) : 0 % d'images lentes sur 234, tâche la plus longue 0 ms
- Fluidité /troubles-digestifs 1366×768 (molette) : 0 % d'images lentes sur 195, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1429, tâche la plus longue 0 ms
- Fluidité /alimentation 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /cuisine-et-sejours 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Fluidité /rendez-vous 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /troubles-digestifs 390×844 (doigt) : 0 % d'images lentes sur 1334, tâche la plus longue 0 ms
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
- Vitesse / : 0.61 s de calcul au chargement (téléphone ralenti).
- Vitesse /alimentation : 0.32 s de calcul au chargement (téléphone ralenti).
- Vitesse /cuisine-et-sejours : 0.41 s de calcul au chargement (téléphone ralenti).
- Vitesse /rendez-vous : 0.38 s de calcul au chargement (téléphone ralenti).
- Vitesse /troubles-digestifs : 0.35 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,parcours
```
