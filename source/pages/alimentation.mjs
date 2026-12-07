/* Alimentation et psychonutrition : ouverture « grand titre puis bandeau 21:9 », ce qu'on travaille, la méthode,
   les formules, le programme de groupe (les huit séances qui s'allument), appel court en carte. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'alimentation', fichier: 'alimentation', imagePartage: 'grok/alimentation-ouverture-1280.webp' };

const JETONS = ['g1', 'g1', 'g1', 'g1', 'g1', 'g1', 'g2', 'g3'];

export default (c) => html`
<section class="ouv ouv-bandeau fond-or" id="debut">
  <div class="ouv-bandeau-haut">
    <p class="surtitre ouv-anime">${c.t('aliment.surtitre')}</p>
    <h1 class="ouv-titre ouv-titre--large titre-mixte ouv-anime">${c.t('aliment.titre1')} <span class="it">${c.t('aliment.titre2')}</span></h1>
    <div class="ouv-bandeau-ligne ouv-anime">
      <p class="ouv-intro masque-ecran-bas">${c.t('aliment.texte')}</p>
      <div class="ouv-actions">
        ${c.lien('rendez-vous', { ancre: 'reserver', params: 'seance=therapie', classe: 'bouton', texte: c.t('aliment.action'), attrs: 'data-action-principale' })}
        <p class="ouv-info" data-info-cle>${c.t('aliment.info')}</p>
      </div>
    </div>
  </div>
  ${c.media({ nom: 'grok/alimentation-ouverture', alt: c.s('aliment.alt'), priorite: true, classe: 'ouv-media ouv-media--bandeau', sizes: '100vw', cadrage: '66% 50%', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="8"' })}
</section>

<section class="travail fond-creme" id="travail">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('aliment.travailTitre')}</h2>
    <ul class="travail-grille" data-anime="cascade">
      ${[1, 2, 3, 4].map((n) => html`<li class="travail-carte"><span class="travail-num">0${n}</span><h3>${c.t(`aliment.t${n}`)}</h3><p>${c.t(`aliment.t${n}t`)}</p></li>`)}
    </ul>
  </div>
</section>

<section class="methode fond-or" id="methode">
  <div class="conteneur methode-grille">
    <div>
      <h2 class="titre-mixte" data-anime="lignes">${c.t('aliment.methodeTitre1')} <span class="it">${c.t('aliment.methodeTitre2')}</span></h2>
      <p>${c.t('aliment.methodeTexte')}</p>
      <ul class="pastilles" data-anime="cascade">${[1, 2, 3, 4, 5, 6].map((n) => html`<li>${c.t(`aliment.m${n}`)}</li>`)}</ul>
    </div>
    ${c.media({ nom: 'canneles', alt: c.s('aliment.methodeAlt'), classe: 'methode-media', sizes: '(max-width: 760px) 80vw, 30vw', attrs: 'data-anime="rideau"' })}
  </div>
</section>

<section class="formules fond-creme" id="formules">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('aliment.formulesTitre')}</h2>
    <div class="formules-grille" data-anime="cascade">
      ${[1, 2].map((n) => html`<article class="formule"><h3>${c.t(`aliment.f${n}`)}</h3><p class="formule-chiffres"><span>${c.t(`aliment.f${n}d`)}</span><span class="formule-prix" data-prix>${c.t(`aliment.f${n}p`)}</span></p><p>${c.t(`aliment.f${n}t`)}</p></article>`)}
    </div>
  </div>
</section>

<section class="groupe fond-prune" id="groupe">
  <div class="conteneur groupe-grille">
    <div>
      <p class="surtitre">${c.t('aliment.groupeSurtitre')}</p>
      <h2 data-anime="lignes">${c.t('aliment.groupeTitre')}</h2>
      <p>${c.t('aliment.groupeTexte')}</p>
      <ol class="jetons" data-visuel aria-label="${c.s('aliment.groupeLegende')}">
        ${JETONS.map((k, i) => html`<li class="jeton jeton--${k}" style="--i:${i}" data-effet="groupe-huit-seances"><span>${c.t(`aliment.${k}`)}</span></li>`)}
      </ol>
      <p class="groupe-info">${c.t('aliment.groupeInfo')}</p>
      <p>${c.lien('rendez-vous', { ancre: 'reserver', params: 'seance=groupe', classe: 'bouton bouton--clair', texte: c.t('aliment.groupeAction') })}</p>
    </div>
    ${c.media({ nom: 'grok/alimentation-groupe', alt: c.s('aliment.groupeAlt'), classe: 'groupe-media', sizes: '(max-width: 760px) 92vw, 44vw', attrs: 'data-fx="zoom"' })}
  </div>
</section>

<section class="carte-fin fond-or" id="fin">
  <div class="conteneur">
    <div class="carte-fin-boite">
      <h2 data-anime="lignes">${c.t('aliment.finTitre')}</h2>
      <p>${c.t('aliment.finTexte')}</p>
      ${c.lien('rendez-vous', { ancre: 'reserver', params: 'seance=therapie', classe: 'bouton', texte: c.t('aliment.finAction') })}
    </div>
  </div>
</section>
`;
