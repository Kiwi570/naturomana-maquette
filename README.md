# Naturomana · maquette

Maquette du futur site de Naturomana (Peggy Vinay, naturopathe et thérapeute de l'alimentation, Chatuzange-le-Goubet).
Adresse prévue : https://naturomana-maquette.vercel.app

Direction « Le lotus qui s'ouvre » : fond lait d'or, crème et prune, magenta du logo ; titres en Fraunces (une ligne droite, une ligne en italique), texte en Figtree.
Le moment de l'accueil : le lotus du logo éclot au défilement, et chaque pétale (ventre, émotions, poids, stress, jeûne, cuisine) donne la séance qui répond, avec sa durée et son prix.

## Pages

- Accueil (`/`)
- Troubles digestifs (`/troubles-digestifs`)
- Alimentation et psychonutrition (`/alimentation`)
- Cuisine et séjours (`/cuisine-et-sejours`)
- Tarifs et rendez-vous (`/rendez-vous`) : réservation simulée en 4 étapes, tarifs, formules, accès
- Page introuvable (`/404`)

Pages du site actuel non reprises en v1 : Recettes et blog (20 articles), bons cadeaux, albums photo, groupes. Elles peuvent venir en v2.

## Travailler sur la maquette

Les textes sont dans `donnees/textes/fr.json`, les séances et tarifs dans `donnees/seances.json`, les motifs du lotus dans `donnees/motifs.json`, les recettes dans `donnees/recettes.json`.
Les pages se génèrent avec `node outils/generer.mjs` (ne jamais modifier les fichiers `.html` à la main). L'audit : `node _audit/audit.mjs`.

## À fournir par la cliente

| Information | Où | État |
|---|---|---|
| Mentions légales (éditeur, directrice de publication, SIRET) | pied de page | à compléter (SIRET vu sur un ancien document : 825 115 595 000 19, à confirmer) |
| Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis | mentions légales | adresse vérifiée dans la politique de confidentialité de Vercel |
| Politique de confidentialité | pied de page, formulaires | à compléter |
| Assurance responsabilité civile professionnelle | mentions légales | à compléter |
| Horaires précis du lundi et du mercredi | réservation, accès | absents du site : la maquette propose « matin ou après-midi » et Peggy confirme l'heure |
| Tarifs : la page Nutrition (65 €, 50 €, 30 €, 55 €) et la page de réservation (70 €, 40 €, 30 €, 60 €) ne concordent pas | partout | la maquette suit la page de réservation : à confirmer |
| Prix et dates des séjours Vitalité et des jeûnes | Cuisine et séjours | absents : « Prochaines dates à venir » |
| Prix et prochaine date du cours de cuisine | Cuisine et séjours | absents : « annoncée par la lettre » |
| Tarif et dates du programme de groupe « Perte de poids et estime de soi » | Alimentation | « sur demande » |
| Liens exacts Instagram et Facebook | pied de page | non repris (adresses non relevées) |
| Photos : portrait en haute définition, photos du cabinet et des séjours | partout | à fournir pour remplacer les illustrations générées |

Retiré du site faute d'information : la citation de Yogi Bhajan (droits à vérifier), le bloc « Événements à venir » vide, les titres de pages incohérents (« kundalini-yoga » pour la nutrition).

## Illustrations générées

Les images marquées « Illustration générée » ont été créées par IA (Grok) : ouvertures des pages intérieures, infusion et assiette de l'accueil, vallée, atelier, gîte, tasse et carnet, kéfir, 404.
Cette mention est à garder sur le site final tant que ces images y restent.

## À la mise en ligne définitive

- Retirer `noindex` (balise robots dans `source/gabarits/commun.mjs`, en-tête X-Robots-Tag dans `vercel.json`).
- Remplacer la réservation, le formulaire et la lettre d'information simulés par les vrais outils (agenda de réservation, outil d'e-mails).
- Remplacer les mentions « à compléter » du pied de page et les phrases d'attente (dates, tarifs de groupe) par les vraies informations.
- Garder la mention « Illustration générée ».
