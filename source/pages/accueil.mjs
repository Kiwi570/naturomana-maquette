/* Accueil de Naturomana : « l'outil d'abord ». Ouverture (portrait dans un pétale), le moment (le lotus qui s'ouvre),
   le bilan, les deux chemins, la cuisine, les séjours, Peggy, le grand appel final. */
import { html, brut } from '../../outils/gabarit.mjs';
import { lotusSvg } from '../gabarits/lotus.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'peggy-1100.webp' };

export default (c) => {
  const motifs = c.donnees.motifs;
  const cartesRecettes = c.donnees.recettes;
  return html`
<section class="hero fond-or ecran" id="debut">
  <div class="hero-texte">
    <p class="surtitre hero-sur masque-ecran-bas">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="hero-titre titre-mixte"><span class="hero-ligne">${c.t('accueil.hero.titre1')}</span> <span class="hero-ligne it">${c.t('accueil.hero.titre2')}</span></h1>
    <p class="hero-intro masque-ecran-bas">${c.t('accueil.hero.texte')}</p>
    <div class="hero-actions">
      ${c.lien('rendez-vous', { ancre: 'reserver', classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <p class="hero-info" data-info-cle>${c.t('accueil.hero.info')}</p>
    </div>
  </div>
  <div class="hero-visuel">
    ${lotusSvg('hero-lotus', 'lh', ' data-effet="lotus-respire"')}
    ${c.media({ nom: 'peggy', alt: c.s('accueil.hero.alt'), cadrage: '50% 30%', priorite: true, classe: 'hero-portrait', sizes: '(max-width: 760px) 70vw, 36vw', attrs: 'data-iris-centre' })}
  </div>
</section>

<section class="moment fond-or" id="motifs" data-moment data-scene data-entete-cache data-masque-barre aria-labelledby="moment-titre">
  <div class="moment-cadre" data-collant>
    <div class="moment-lotus">
      ${lotusSvg('moment-svg', 'lm', ' data-effet="lotus-eclot"')}
      <div class="moment-boutons" role="group" aria-label="${c.s('accueil.moment.region')}">
        ${motifs.map((m, i) => html`<button type="button" class="petale-bouton" data-petale="${i}" style="--a:${i * 60}deg" aria-pressed="${i === 0 ? 'true' : 'false'}" aria-controls="fiche-${m.id}" aria-label="${c.s('accueil.moment.petale', { nom: m.nom })}"><span>${m.court}</span></button>`)}
      </div>
    </div>
    <div class="moment-texte">
      <p class="surtitre masque-ecran-bas">${c.t('accueil.moment.surtitre')}</p>
      <h2 id="moment-titre" class="moment-titre">${c.t('accueil.moment.titre')}</h2>
      <p class="moment-aide masque-ecran-bas">${c.t('accueil.moment.texte')}</p>
      <div class="fiches" aria-live="polite">
        ${motifs.map((m, i) => html`<article class="fiche${i === 0 ? ' active' : ''}" id="fiche-${m.id}" data-fiche="${i}">
          <h3 class="fiche-nom">${m.nom}</h3>
          <p class="fiche-voit masque-ecran-tres-bas"><span class="fiche-etiquette">${c.t('accueil.moment.voit')}</span> ${m.voit}</p>
          <div class="fiche-seance">
            <p class="fiche-seance-nom">${m.seance}</p>
            <p class="fiche-chiffres"><span>${m.duree}</span><span class="fiche-prix" data-prix>${m.prix}</span><span>${m.lieu}</span></p>
          </div>
          <p class="fiche-suite masque-ecran-bas">${m.suite}</p>
          ${m.page ? c.lien(m.page, { ancre: m.ancre, classe: 'bouton', texte: m.action }) : c.lien('rendez-vous', { ancre: 'reserver', params: m.param, classe: 'bouton', texte: m.action })}
        </article>`)}
      </div>
    </div>
  </div>
</section>

<section class="bilan fond-creme" id="bilan">
  <div class="conteneur bilan-grille">
    <div class="bilan-texte">
      <h2 class="titre-mixte" data-anime="lignes">${c.t('accueil.bilan.titre1')} <span class="it">${c.t('accueil.bilan.titre2')}</span></h2>
      <p>${c.t('accueil.bilan.texte')}</p>
      <ol class="bilan-etapes" data-anime="cascade">
        <li>${c.t('accueil.bilan.e1')}</li><li>${c.t('accueil.bilan.e2')}</li><li>${c.t('accueil.bilan.e3')}</li><li>${c.t('accueil.bilan.e4')}</li><li>${c.t('accueil.bilan.e5')}</li>
      </ol>
      <p class="note">${c.t('accueil.bilan.note')}</p>
      ${c.lien('rendez-vous', { ancre: 'reserver', params: 'seance=naturopathie', classe: 'bouton', texte: c.t('accueil.bilan.action') })}
    </div>
    <div class="fiche-phv" data-visuel data-effet="fiche-qui-s-ecrit" aria-hidden="true">
      <p class="phv-titre">${c.t('accueil.bilan.ficheTitre')}</p>
      ${['ficheL1', 'ficheL2', 'ficheL3', 'ficheL4', 'ficheL5'].map((k, i) => html`<div class="phv-ligne" style="--i:${i}"><svg class="phv-coche" viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6"/></svg><span class="phv-mot">${c.t(`accueil.bilan.${k}`)}</span><span class="phv-trait"></span></div>`)}
      <img class="phv-lotus" src="/assets/images/lotus.svg" alt="" width="64" height="64">
    </div>
  </div>
</section>

<section class="chemins fond-or" id="chemins">
  <div class="conteneur">
    <div class="chemins-tete">
      <h2 class="titre-mixte" data-anime="lignes">${c.t('accueil.chemins.titre1')} <span class="it">${c.t('accueil.chemins.titre2')}</span></h2>
      <p>${c.t('accueil.chemins.texte')}</p>
    </div>
    <div class="chemins-grille">
      <a class="chemin" href="${c.url('troubles-digestifs')}" data-libelle="${c.libelle('troubles-digestifs')}">
        ${c.media({ nom: 'grok/accueil-infusion', alt: c.s('accueil.chemins.ventreAlt'), classe: 'chemin-media', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
        <span class="chemin-texte"><span class="chemin-titre">${c.t('accueil.chemins.ventreTitre')}</span><span>${c.t('accueil.chemins.ventreTexte')}</span><span class="chemin-voir">${c.t('accueil.chemins.voir')} →</span></span>
      </a>
      <div class="fil" data-visuel aria-hidden="true">
        <svg class="fil-svg" viewBox="0 0 120 400" preserveAspectRatio="none" data-fx="trace" data-effet="fil-ventre-tete"><path class="fil-trace" d="M60 392 C 10 330, 110 290, 60 230 S 10 130, 60 80 S 90 30, 60 8"/></svg>
        <span class="fil-etiquette">${c.t('accueil.chemins.fil')}</span>
      </div>
      <a class="chemin" href="${c.url('alimentation')}" data-libelle="${c.libelle('alimentation')}">
        ${c.media({ nom: 'grok/accueil-assiette', alt: c.s('accueil.chemins.assietteAlt'), classe: 'chemin-media', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
        <span class="chemin-texte"><span class="chemin-titre">${c.t('accueil.chemins.assietteTitre')}</span><span>${c.t('accueil.chemins.assietteTexte')}</span><span class="chemin-voir">${c.t('accueil.chemins.voir')} →</span></span>
      </a>
    </div>
  </div>
</section>

<section class="cuisine fond-creme" id="cuisine">
  <div class="conteneur cuisine-tete">
    <h2 class="titre-mixte" data-anime="lignes">${c.t('accueil.cuisine.titre1')} <span class="it">${c.t('accueil.cuisine.titre2')}</span></h2>
    <div>
      <p>${c.t('accueil.cuisine.texte')}</p>
      <ul class="modes">
        ${['m1', 'm2', 'm3', 'm4'].map((k, i) => html`<li class="mode mode-${i + 1}" style="--i:${i}" data-effet="vapeur-douce"><span class="mode-icone" aria-hidden="true">${brut(['<svg viewBox="0 0 48 48"><path class="vapeur v1" d="M17 20c-3-4 3-6 0-10"/><path class="vapeur v2" d="M24 20c-3-4 3-6 0-10"/><path class="vapeur v3" d="M31 20c-3-4 3-6 0-10"/><path d="M8 26h32l-3 12H11z"/></svg>', '<svg viewBox="0 0 48 48"><path d="M8 22h32v12a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z"/><path d="M4 24h4M40 24h4M18 16h12"/><path class="vapeur v1" d="M20 12c-2-3 2-4 0-7"/><path class="vapeur v2" d="M28 12c-2-3 2-4 0-7"/></svg>', '<svg viewBox="0 0 48 48"><path d="M24 40c10-6 14-16 12-28-12 0-20 8-22 18M24 40c-4-8-4-16 2-24"/></svg>', '<svg viewBox="0 0 48 48"><rect x="7" y="9" width="34" height="30" rx="4"/><rect x="13" y="17" width="22" height="15" rx="2"/><path class="chaleur" d="M17 27h14"/></svg>'][i])}</span>${c.t(`accueil.cuisine.${k}`)}</li>`)}
      </ul>
    </div>
  </div>
  <div class="conteneur">
    <h3 class="recettes-titre">${c.t('accueil.cuisine.recettes')}</h3>
    <ul class="recettes">
      ${cartesRecettes.map((r, i) => html`<li class="recette" data-effet="recettes-qui-tombent" style="--i:${i};--r:${[-3, 2, -1.5, 2.5, -2, 1.5, -2.5, 2, -1][i]}deg"><button type="button" class="recette-bouton" data-visionneuse="${r.carte}" data-titre="${r.nom}" aria-label="${c.s('accueil.cuisine.ouvrir', { nom: r.nom })}">${c.media({ nom: r.image, alt: '', classe: 'recette-media', sizes: '(max-width: 760px) 44vw, 15vw' })}<span class="recette-nom">${r.nom}</span></button></li>`)}
    </ul>
    <p class="cuisine-action">${c.lien('cuisine-et-sejours', { ancre: 'cours', classe: 'bouton bouton--contour', texte: c.t('accueil.cuisine.action') })}</p>
  </div>
  <dialog class="visionneuse" data-recouvrement aria-label="Carte recette">
    <div class="visionneuse-cadre"><div class="visionneuse-image"></div><p class="visionneuse-titre"></p>
    <button type="button" class="visionneuse-fermer bouton" data-fermer>Fermer</button></div>
  </dialog>
  <template id="cartes-recettes">${cartesRecettes.map((r) => html`<span data-carte="${r.carte}" data-src="/assets/images/${r.carte}-1600.webp" data-srcset="/assets/images/${r.carte}-960.webp 960w, /assets/images/${r.carte}-1600.webp 1600w"></span>`)}</template>
</section>

<section class="sejours fond-prune" id="sejours">
  ${c.media({ nom: 'grok/accueil-foret', alt: c.s('accueil.sejours.fondAlt'), classe: 'sejours-fond', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="12"' })}
  <div class="conteneur sejours-grille">
    <div class="sejours-texte">
      <p class="surtitre">${c.t('accueil.sejours.surtitre')}</p>
      <h2 class="titre-mixte" data-anime="lignes">${c.t('accueil.sejours.titre1')} <span class="it">${c.t('accueil.sejours.titre2')}</span></h2>
      <p>${c.t('accueil.sejours.texte')}</p>
      <p class="sejours-prochain">${c.t('accueil.sejours.prochain')}</p>
      <p class="sejours-actions">${c.lien('rendez-vous', { ancre: 'reserver', params: 'seance=jeune', classe: 'bouton bouton--clair', texte: c.t('accueil.sejours.action') })} ${c.lien('cuisine-et-sejours', { ancre: 'sejours', classe: 'lien-fleche', texte: c.t('accueil.sejours.lien') })}</p>
    </div>
    <div class="sejours-visuel">
      ${c.media({ nom: 'randonnee', alt: c.s('accueil.sejours.photoAlt'), classe: 'sejours-photo', sizes: '(max-width: 760px) 92vw, 42vw', attrs: 'data-anime="rideau"' })}
      <div class="profil" data-visuel>
        <p class="profil-jour">${c.t('accueil.sejours.jour')}</p>
        <svg class="profil-svg" viewBox="0 0 400 110" aria-hidden="true" data-fx="trace" data-effet="profil-randonnee"><path class="profil-sol" d="M0 100 C 40 96, 70 88, 100 76 S 160 40, 200 30 S 250 14, 280 12 S 330 30, 360 60 S 390 92, 400 98"/><circle class="profil-point" cx="280" cy="12" r="5"/></svg>
        <p class="profil-chiffres"><span><strong>${c.t('accueil.sejours.km')}</strong></span><span><strong>${c.t('accueil.sejours.denivele')}</strong></span><span>${c.t('accueil.sejours.duree')}</span></p>
        <p class="profil-note">${c.t('accueil.sejours.profil')}</p>
      </div>
    </div>
  </div>
</section>

<section class="peggy fond-or" id="peggy">
  <div class="conteneur peggy-grille">
    <div>
      <p class="surtitre">${c.t('accueil.peggy.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.peggy.titre')}</h2>
      <p>${c.t('accueil.peggy.texte')}</p>
      <p class="peggy-formations-titre">${c.t('accueil.peggy.formations')}</p>
      <ul class="peggy-formations" data-anime="cascade">${['f1', 'f2', 'f3', 'f4', 'f5'].map((k) => html`<li>${c.t(`accueil.peggy.${k}`)}</li>`)}</ul>
    </div>
    <ol class="devise" data-visuel>
      ${[1, 2, 3, 4].map((n) => html`<li class="devise-temps" style="--i:${n - 1}" data-effet="devise-quatre-temps"><span class="devise-num">${n}</span><span class="devise-verbe">${c.t(`accueil.peggy.v${n}`)}</span><span class="devise-outils">${c.t(`accueil.peggy.v${n}t`)}</span></li>`)}
    </ol>
  </div>
</section>

<section class="fin fond-prune" id="fin">
  <div class="conteneur fin-grille">
    <div class="souffle" data-visuel>
      <div class="souffle-cercle" aria-hidden="true" data-effet="respiration"><span class="souffle-mot" data-souffle>${c.t('accueil.fin.inspirez')}</span></div>
      <p class="souffle-texte">${c.t('accueil.fin.souffle')}</p>
    </div>
    <div class="fin-texte">
      <h2 class="titre-mixte fin-titre" data-anime="lignes">${c.t('accueil.fin.titre1')} <span class="it">${c.t('accueil.fin.titre2')}</span></h2>
      <p>${c.t('accueil.fin.texte')}</p>
      <p class="fin-actions">${c.lien('rendez-vous', { ancre: 'reserver', classe: 'bouton bouton--clair', texte: c.t('accueil.fin.action') })} <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
    </div>
  </div>
</section>
`;
};
