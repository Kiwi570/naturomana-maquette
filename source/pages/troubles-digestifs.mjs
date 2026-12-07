/* Troubles digestifs : ouverture scindée (titre à gauche, bocaux à contre-jour à droite), le tube digestif qui
   s'allume zone par zone, le microbiote, comment on avance, appel court. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'troubles-digestifs', fichier: 'troubles-digestifs', imagePartage: 'grok/digestif-ouverture-1280.webp' };

export default (c) => html`
<section class="ouv ouv-scindee fond-or" id="debut">
  <div class="ouv-texte">
    <p class="surtitre ouv-anime">${c.t('digestif.surtitre')}</p>
    <h1 class="ouv-titre titre-mixte ouv-anime">${c.t('digestif.titre1')} <span class="it">${c.t('digestif.titre2')}</span></h1>
    <p class="ouv-intro ouv-anime masque-ecran-bas">${c.t('digestif.texte')}</p>
    <div class="ouv-actions ouv-anime">
      ${c.lien('rendez-vous', { ancre: 'reserver', params: 'seance=naturopathie', classe: 'bouton', texte: c.t('digestif.action'), attrs: 'data-action-principale' })}
      <p class="ouv-info" data-info-cle>${c.t('digestif.info')}</p>
    </div>
  </div>
  ${c.media({ nom: 'grok/digestif-ouverture', alt: c.s('digestif.alt'), priorite: true, classe: 'ouv-media ouv-media--arche', sizes: '(max-width: 760px) 100vw, 46vw', cadrage: '72% 55%', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6"' })}
</section>

<section class="zones fond-creme" id="inconforts">
  <div class="conteneur zones-grille">
    <div class="zones-schema" data-visuel>
      <svg class="tube" viewBox="0 0 260 420" aria-hidden="true" data-effet="tube-digestif">
        <path class="tube-fond" d="M130 12 V 92 C 168 84, 198 108, 192 140 C 186 166, 146 170, 128 156 M 128 160 C 100 172, 100 194, 130 196 S 166 216, 130 222 S 94 242, 130 248 S 166 268, 130 274 S 98 292, 128 300 M 70 330 C 64 290, 60 228, 66 196 C 72 170, 96 168, 130 172 C 168 174, 198 168, 202 194 C 208 236, 206 292, 196 332 C 188 362, 160 364, 142 374 L 138 408"/>
        <path class="tube-zone tube-z1" data-zone="0" d="M130 12 V 92 C 168 84, 198 108, 192 140 C 186 166, 146 170, 128 156"/>
        <path class="tube-zone tube-z2" data-zone="1" d="M128 160 C 100 172, 100 194, 130 196 S 166 216, 130 222 S 94 242, 130 248 S 166 268, 130 274 S 98 292, 128 300"/>
        <path class="tube-zone tube-z3" data-zone="2" d="M70 330 C 64 290, 60 228, 66 196 C 72 170, 96 168, 130 172 C 168 174, 198 168, 202 194 C 208 236, 206 292, 196 332 C 188 362, 160 364, 142 374 L 138 408"/>
      </svg>
      <p class="zones-legende">${c.t('digestif.schema')}</p>
    </div>
    <div>
      <h2 data-anime="lignes">${c.t('digestif.zonesTitre')}</h2>
      <p>${c.t('digestif.zonesTexte')}</p>
      <ol class="zones-liste">
        ${[1, 2, 3, 4].map((n) => html`<li class="zone" data-zone-texte="${n - 1}"><span class="zone-nom">${c.t(`digestif.z${n}`)}</span><span>${c.t(`digestif.z${n}t`)}</span></li>`)}
      </ol>
    </div>
  </div>
</section>

<section class="micro fond-or" id="microbiote">
  <div class="conteneur micro-grille">
    ${c.media({ nom: 'grok/digestif-kefir', alt: c.s('digestif.microAlt'), classe: 'micro-media', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-fx="zoom"' })}
    <div>
      <h2 data-anime="lignes">${c.t('digestif.microTitre')}</h2>
      <p>${c.t('digestif.microTexte')}</p>
      <p class="micro-liens">${c.t('digestif.microLiens')}</p>
    </div>
  </div>
</section>

<section class="avance fond-creme" id="avancer">
  <div class="conteneur">
    <h2 class="titre-mixte" data-anime="lignes">${c.t('digestif.avanceTitre1')} <span class="it">${c.t('digestif.avanceTitre2')}</span></h2>
    <ol class="etapes" data-anime="cascade">
      ${[1, 2, 3].map((n) => html`<li class="etape"><span class="etape-num">${n}</span><h3>${c.t(`digestif.a${n}`)}</h3><p>${c.t(`digestif.a${n}t`)}</p></li>`)}
    </ol>
    <svg class="etapes-fil" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true" data-fx="trace" data-visuel><path d="M10 20 C 200 -10, 300 50, 500 20 S 800 -10, 990 20"/></svg>
    <p class="note">${c.t('digestif.outils')}</p>
  </div>
</section>

<section class="bande fond-or" id="fin">
  <div class="conteneur bande-grille">
    <div>
      <h2 class="bande-titre" data-anime="lignes">${c.t('digestif.finTitre')}</h2>
      <p>${c.t('digestif.finTexte')}</p>
    </div>
    <p class="bande-actions">${c.lien('rendez-vous', { ancre: 'reserver', params: 'seance=naturopathie', classe: 'bouton', texte: c.t('digestif.finAction') })}</p>
  </div>
</section>
`;
