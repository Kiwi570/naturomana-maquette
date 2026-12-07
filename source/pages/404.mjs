/* Page 404 : « Cette page est en monodiète ». */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', partage: false };

export default (c) => html`
<section class="introuvable fond-or" id="debut">
  ${c.media({ nom: 'grok/page-404', alt: c.s('introuvable.alt'), priorite: true, classe: 'introuvable-media', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="10"' })}
  <div class="introuvable-texte">
    <p class="surtitre">404</p>
    <h1 class="titre-mixte" data-iris-centre>${c.t('introuvable.titre')}</h1>
    <p data-info-cle>${c.t('introuvable.texte')}</p>
    <p class="introuvable-actions">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} ${c.lien('rendez-vous', { ancre: 'reserver', classe: 'bouton bouton--contour', texte: c.t('commun.actionEntete') })}</p>
  </div>
</section>
`;
