/* Cuisine et séjours : ouverture « chiffres en très grand » à côté du panier vapeur, le cours (trois assiettes qui
   glissent), le carnet de recettes, les séjours (la journée type qui se trace), le jeûne, les derniers séjours passés. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'cuisine-et-sejours', fichier: 'cuisine-et-sejours', imagePartage: 'grok/cuisine-ouverture-1280.webp' };

const PASSES = [
  ['Stage Vitalité', 'du 16 au 20 juin 2025', 'La Chaudière, Drôme provençale'],
  ['Jeûne et conscience de soi', 'du 26 au 30 septembre 2025', 'Saint-Félicien, Ardèche'],
  ['Cours de cuisine anti-inflammatoire', '15 et 16 mars 2025', 'Saint-Paul-lès-Romans'],
  ['Stage Vitalité, forêt de Saoû', 'du 26 au 30 août 2024', 'La Chaudière, Drôme provençale'],
  ['Retraite détox, jeûne et spiritualité', 'du 13 au 16 octobre 2023', 'Ardèche'],
  ['Se reconnecter au vivant', 'du 3 au 5 avril 2021', 'Lans-en-Vercors'],
];

export default (c) => html`
<section class="ouv ouv-chiffres fond-or" id="debut">
  <div class="ouv-texte">
    <p class="surtitre ouv-anime">${c.t('cuisine.surtitre')}</p>
    <h1 class="ouv-titre titre-mixte ouv-anime">${c.t('cuisine.titre1')} <span class="it">${c.t('cuisine.titre2')}</span></h1>
    <ul class="grands-chiffres ouv-anime">
      ${[1, 2, 3].map((n) => html`<li><span class="grand-chiffre">${c.t(`cuisine.c${n}`)}</span><span>${c.t(`cuisine.c${n}t`)}</span></li>`)}
    </ul>
    <div class="ouv-actions ouv-anime">
      ${c.lien('rendez-vous', { ancre: 'reserver', params: 'seance=jeune', classe: 'bouton', texte: c.t('cuisine.action'), attrs: 'data-action-principale' })}
      <p class="ouv-info" data-info-cle>${c.t('cuisine.info')}</p>
    </div>
  </div>
  ${c.media({ nom: 'grok/cuisine-ouverture', alt: c.s('cuisine.alt'), priorite: true, classe: 'ouv-media ouv-media--rond', sizes: '(max-width: 760px) 80vw, 40vw', cadrage: '40% 55%', attrs: 'data-iris-centre="disque" data-fx="zoom" data-fx-force="10"' })}
</section>

<section class="cours fond-creme" id="cours">
  <div class="conteneur cours-grille">
    <div>
      <h2 class="titre-mixte" data-anime="lignes">${c.t('cuisine.coursTitre1')} <span class="it">${c.t('cuisine.coursTitre2')}</span></h2>
      <p>${c.t('cuisine.coursTexte')}</p>
      <ol class="assiettes" data-visuel>
        ${['entree', 'plat', 'dessert'].map((k, i) => html`<li class="assiette" style="--i:${i}" data-effet="assiettes-qui-glissent"><span>${c.t(`cuisine.${k}`)}</span></li>`)}
      </ol>
      <p class="note">${c.t('cuisine.cuissons')}</p>
      <p class="cours-passe">${c.t('cuisine.coursDernier')}</p>
      <p class="cours-prochain">${c.t('cuisine.coursProchain')}</p>
      <p><a class="lien-fleche" href="#pied">${c.t('cuisine.coursLettre')}</a></p>
    </div>
    ${c.media({ nom: 'grok/cuisine-atelier', alt: c.s('cuisine.coursAlt'), classe: 'cours-media', sizes: '(max-width: 760px) 92vw, 46vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  </div>
</section>

<section class="carnet fond-or" id="recettes">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('cuisine.recettesTitre')}</h2>
    <p>${c.t('cuisine.recettesTexte')}</p>
    <ul class="recettes recettes--carnet">
      ${c.donnees.recettes.map((r, i) => html`<li class="recette" data-effet="recettes-qui-tombent" style="--i:${i};--r:${[-2, 1.5, -1, 2, -1.5, 1, -2, 1.5, -1][i]}deg"><button type="button" class="recette-bouton" data-visionneuse="${r.carte}" data-titre="${r.nom}" aria-label="Ouvrir la carte : ${r.nom}">${c.media({ nom: r.image, alt: '', classe: 'recette-media', sizes: '(max-width: 760px) 44vw, 18vw' })}<span class="recette-nom">${r.nom}</span></button></li>`)}
    </ul>
  </div>
  <dialog class="visionneuse" data-recouvrement aria-label="Carte recette">
    <div class="visionneuse-cadre"><div class="visionneuse-image"></div><p class="visionneuse-titre"></p>
    <button type="button" class="visionneuse-fermer bouton" data-fermer>Fermer</button></div>
  </dialog>
  <template id="cartes-recettes">${c.donnees.recettes.map((r) => html`<span data-carte="${r.carte}" data-src="/assets/images/${r.carte}-1600.webp" data-srcset="/assets/images/${r.carte}-960.webp 960w, /assets/images/${r.carte}-1600.webp 1600w"></span>`)}</template>
</section>

<section class="sejour fond-prune" id="sejours">
  <div class="conteneur sejour-grille">
    <div>
      <h2 class="titre-mixte" data-anime="lignes">${c.t('cuisine.sejoursTitre1')} <span class="it">${c.t('cuisine.sejoursTitre2')}</span></h2>
      <p>${c.t('cuisine.sejoursTexte')}</p>
      <div class="journee">
        <p class="journee-titre">${c.t('cuisine.journee')}</p>
        <ol class="journee-liste">
          <svg class="journee-fil" viewBox="0 0 20 300" preserveAspectRatio="none" aria-hidden="true" data-fx="trace" data-effet="journee-type"><path d="M10 0 V 300"/></svg>
          ${[1, 2, 3].map((n) => html`<li><span class="journee-heure">${c.t(`cuisine.h${n}`)}</span><span>${c.t(`cuisine.h${n}t`)}</span></li>`)}
        </ol>
      </div>
    </div>
    <div class="sejour-images">
      ${c.media({ nom: 'randonnee', alt: c.s('cuisine.photoAlt'), classe: 'sejour-photo', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-anime="rideau"' })}
      ${c.media({ nom: 'grok/sejour-gite', alt: c.s('cuisine.gitAlt'), classe: 'sejour-gite', sizes: '(max-width: 760px) 70vw, 24vw', attrs: 'data-fx="vitesse"' })}
    </div>
  </div>
</section>

<section class="jeune fond-creme" id="jeune">
  <div class="conteneur jeune-grille">
    <div>
      <h2 data-anime="lignes">${c.t('cuisine.jeuneTitre')}</h2>
      <p>${c.t('cuisine.jeuneTexte')}</p>
      <h3 class="passes-titre">${c.t('cuisine.passesTitre')}</h3>
      <ul class="passes" data-anime="cascade">
        ${PASSES.map(([n, d, l]) => html`<li class="passe"><span class="passe-nom">${n}</span><span class="passe-date">${d} · ${l}</span><span class="passe-statut">${c.t('cuisine.passe')}</span></li>`)}
      </ul>
      <p class="passes-prochain">${c.t('cuisine.prochain')}</p>
    </div>
    <aside class="appel-jeune">
      <h3>${c.t('cuisine.finTitre')}</h3>
      <p>${c.t('cuisine.finTexte')}</p>
      <p class="appel-chiffres"><span>15 min</span><span data-prix>Gratuit</span><span>Visio</span></p>
      ${c.lien('rendez-vous', { ancre: 'reserver', params: 'seance=jeune', classe: 'bouton', texte: c.t('cuisine.finAction') })}
    </aside>
  </div>
</section>
`;
