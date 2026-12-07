# Rapport d’audit

Projet : `naturomana-maquette` · 07/12/2026 16:30:24 · 16 min · 6 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/troubles-digestifs,/alimentation,/cuisine-et-sejours,/rendez-vous,/404

## Résumé

- Statut : **19 échec(s)**
- Passe : `20261207-151437-rapide-cible` · version ?v=1
- Échecs : **19**
- À regarder : **24**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (36), films d’ouverture (10), films de transition (10), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (11), liens vers la page en cours (5), changements de hauteur (4), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (14), souris immobile (1), vitesse (5), captures (1)

## Échecs

### photo faible affichée en grand (14)

- **photo faible affichée en grand** — `/` — a.chemin:nth-of-type(1) > figure.media.chemin-media > picture > img « Théière en verre d'infusion de fenouil et de menth » — grok/accueil-infusion (4/5, faible, 43 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/` — a.chemin:nth-of-type(2) > figure.media.chemin-media > picture > img « Bol coloré de légumes vapeur, quinoa, avocat et he » — grok/accueil-assiette (4/5, faible, 43 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/` — section#sejours > figure.media.sejours-fond > picture > img « Vallée boisée et crête calcaire au lever du jour » — grok/accueil-foret (4/5, faible, 100 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal, 1366×768 normal)_
- **photo faible affichée en grand** — `/` — a.chemin:nth-of-type(1) > figure.media.chemin-media > picture > img « Théière en verre d'infusion de fenouil et de menth » — grok/accueil-infusion (4/5, faible, 33 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/` — a.chemin:nth-of-type(2) > figure.media.chemin-media > picture > img « Bol coloré de légumes vapeur, quinoa, avocat et he » — grok/accueil-assiette (4/5, faible, 33 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/404` — section#debut > figure.media.introuvable-media > picture > img « Assiette vide et un brin de menthe sur une nappe j » — grok/page-404 (4/5, faible, 100 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/404` — section#debut > figure.media.introuvable-media > picture > img « Assiette vide et un brin de menthe sur une nappe j » — grok/page-404 (4/5, faible, 99 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/alimentation` — section#debut > figure.media.ouv-media > picture > img « Bol de lait d'or au curcuma, cannelle et dattes su » — grok/alimentation-ouverture (4/5, faible, 54 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/alimentation` — section#debut > figure.media.ouv-media > picture > img « Bol de lait d'or au curcuma, cannelle et dattes su » — grok/alimentation-ouverture (4/5, faible, 61 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/cuisine-et-sejours` — div.conteneur.cours-grille > figure.media.cours-media > picture > img « Table d'atelier de cuisine : planches, légumes cou » — grok/cuisine-atelier (4/5, faible, 30 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/troubles-digestifs` — section#debut > figure.media.ouv-media > picture > img « Bocaux de légumes lactofermentés à contre-jour » — grok/digestif-ouverture (4/5, faible, 43 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/troubles-digestifs` — div.conteneur.micro-grille > figure.media.micro-media > picture > img « Grains de kéfir de fruits dans un bocal, à contre- » — grok/digestif-kefir (4/5, faible, 41 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/troubles-digestifs` — section#debut > figure.media.ouv-media > picture > img « Bocaux de légumes lactofermentés à contre-jour » — grok/digestif-ouverture (4/5, faible, 38 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/troubles-digestifs` — div.conteneur.micro-grille > figure.media.micro-media > picture > img « Grains de kéfir de fruits dans un bocal, à contre- » — grok/digestif-kefir (4/5, faible, 37 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > div.hero-actions > p.hero-info « Lundi et mercredi · cabinet et visio · bilan 1 h,  » _(390×844 sansJs)_

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > div.hero-actions > a.bouton « Prendre rendez-vous » _(320×568 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/404` — section#debut > div.introuvable-texte > p.introuvable-actions:nth-of-type(3) > a.bouton:nth-of-type(1) « Revenir à l'accueil » _(844×390 normal)_

### textes qui se chevauchent (2)

- **textes qui se chevauchent** — `/cuisine-et-sejours` — div.conteneur.cours-grille > div > p:nth-of-type(4) > strong « La prochaine session est annoncée par la lettre de » — avec div.conteneur.cours-grille > div > p:nth-of-type(4) > a.lien-fleche « S'abonner à la lettre » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/cuisine-et-sejours` — div.ouv-texte > ul.grands-chiffres.ouv-anime > li:nth-of-type(1) > span.grand-chiffre:nth-of-type(1) « 6 à 12 h » — avec div.ouv-texte > ul.grands-chiffres.ouv-anime > li:nth-of-type(2) > span.grand-chiffre:nth-of-type(1) « 5 jours » _(320×568 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `rendez-vous.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### texte de contenu sous 13 px (ordinateur) (13)

- **texte de contenu sous 13 px (ordinateur)** — `/` — article#fiche-ventre > p.fiche-voit.masque-ecran-tres-bas:nth-of-type(1) > span.fiche-etiquette « CE QU'ON REGARDE » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.chemins-grille:nth-of-type(2) > a.chemin:nth-of-type(1) > figure.media.chemin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.chemins-grille:nth-of-type(2) > a.chemin:nth-of-type(2) > figure.media.chemin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#sejours > figure.media.sejours-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/alimentation` — section#debut > figure.media.ouv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/alimentation` — section#groupe > div.conteneur.groupe-grille > figure.media.groupe-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/cuisine-et-sejours` — section#debut > figure.media.ouv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/cuisine-et-sejours` — section#cours > div.conteneur.cours-grille > figure.media.cours-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/cuisine-et-sejours` — div.conteneur.sejour-grille > div.sejour-images:nth-of-type(2) > figure.media.sejour-gite:nth-of-type(2) > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/rendez-vous` — section#debut > figure.media.ouv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/troubles-digestifs` — section#debut > figure.media.ouv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/troubles-digestifs` — section#microbiote > div.conteneur.micro-grille > figure.media.micro-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > div.hero-actions > p.hero-info « Lundi et mercredi · cabinet et visio · bilan 1 h,  » _(320×568 sansJs)_

### section sans visuel (8)

- **section sans visuel** — `/alimentation` — section#travail « Ce qu'on travaille 01 Les pulsions et compulsions  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/alimentation` — section#formules « Seule, à votre rythme Thérapie de l'alimentation 1 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/alimentation` — section#fin « Une première séance pour commencer ? Une heure pou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/cuisine-et-sejours` — section#jeune « Jeûne et conscience de soi Jeûner ou suivre une mo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/rendez-vous` — section#reserver « Votre rendez-vous en 4 étapes Séance, lieu, jour,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/rendez-vous` — section#tarifs « Les tarifs Consultation de naturopathie 1 h · Au c » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/troubles-digestifs` — section#avancer « Comment on avance, pas à pas. 1 Le bilan 1 h, 70 € » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/troubles-digestifs` — section#fin « Un ventre qui coince depuis longtemps ? Le premier » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/cuisine-et-sejours` — écran différent à la même position après rechargement (7.7 %), voir comparaisons/rechargement-cuisine-et-sejours-*.png _(1366×768)_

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
- Journal v1 : 6 étape(s) notée(s), 32 min de travail pour 65 min de budget, 6 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 9 min pour 5 prévues.
- Audit rapide : étapes lourdes sur /, /alimentation, /cuisine-et-sejours, /rendez-vous, /troubles-digestifs.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2890 ms depuis le premier octet
- Ouverture /alimentation (1366×768) : 2676 ms depuis le premier octet
- film de l'ouverture /alimentation 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /cuisine-et-sejours (1366×768) : 2760 ms depuis le premier octet
- film de l'ouverture /cuisine-et-sejours 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /rendez-vous (1366×768) : 2742 ms depuis le premier octet
- Ouverture /troubles-digestifs (1366×768) : 2744 ms depuis le premier octet
- Ouverture / (390×844) : 2868 ms depuis le premier octet
- Ouverture /alimentation (390×844) : 2664 ms depuis le premier octet
- Ouverture /cuisine-et-sejours (390×844) : 2787 ms depuis le premier octet
- Ouverture /rendez-vous (390×844) : 2770 ms depuis le premier octet
- Ouverture /troubles-digestifs (390×844) : 2753 ms depuis le premier octet
- Bords de l’écran : 409 images d’intro, 8 de voile et 113 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /rendez-vous : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /alimentation : aucune section épinglée ou plein écran.
- Tient dans l'écran /cuisine-et-sejours : aucune section épinglée ou plein écran.
- Tient dans l'écran /rendez-vous : aucune section épinglée ou plein écran.
- Tient dans l'écran /troubles-digestifs : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 423, tâche la plus longue 76 ms
- Fluidité /alimentation 1366×768 (molette) : 0 % d'images lentes sur 236, tâche la plus longue 0 ms
- Fluidité /cuisine-et-sejours 1366×768 (molette) : 0 % d'images lentes sur 293, tâche la plus longue 0 ms
- Fluidité /rendez-vous 1366×768 (molette) : 0 % d'images lentes sur 238, tâche la plus longue 0 ms
- Fluidité /troubles-digestifs 1366×768 (molette) : 0 % d'images lentes sur 180, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1436, tâche la plus longue 0 ms
- Fluidité /alimentation 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /cuisine-et-sejours 390×844 (doigt) : 0 % d'images lentes sur 1351, tâche la plus longue 0 ms
- Fluidité /rendez-vous 390×844 (doigt) : 0 % d'images lentes sur 1350, tâche la plus longue 0 ms
- Fluidité /troubles-digestifs 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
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
- Vitesse / : 0.62 s de calcul au chargement (téléphone ralenti).
- Vitesse /alimentation : 0.44 s de calcul au chargement (téléphone ralenti).
- Vitesse /cuisine-et-sejours : 0.45 s de calcul au chargement (téléphone ralenti).
- Vitesse /rendez-vous : 0.48 s de calcul au chargement (téléphone ralenti).
- Vitesse /troubles-digestifs : 0.40 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/,/404,/alimentation,/cuisine-et-sejours,/troubles-digestifs --seulement=fichiers,mesures
```
