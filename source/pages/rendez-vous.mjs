/* Tarifs et rendez-vous : ouverture (titre, téléphone, tasse et carnet), réservation simulée en 4 étapes avec
   récapitulatif collant, tarifs et formules, bon à savoir, accès sur un plan schématique (onde depuis le cabinet). */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'rendez-vous', fichier: 'rendez-vous', imagePartage: 'grok/rdv-ouverture-1000.webp' };

export default (c) => {
  const { seances, formules } = c.donnees.seances;
  const choix = [...seances, { id: 'groupe', nom: c.s('rdv.groupe'), duree: '4 mois', prix: c.s('rdv.groupeT'), lieu: 'Au cabinet' }];
  return html`
<section class="ouv ouv-rdv fond-or" id="debut">
  <div class="ouv-texte">
    <p class="surtitre ouv-anime">${c.t('rdv.surtitre')}</p>
    <h1 class="ouv-titre titre-mixte ouv-anime">${c.t('rdv.titre1')} <span class="it">${c.t('rdv.titre2')}</span></h1>
    <p class="ouv-intro ouv-anime masque-ecran-bas">${c.t('rdv.texte')}</p>
    <div class="ouv-actions ouv-anime">
      <a class="bouton" href="tel:${c.site.contact.telephoneLien}" data-action-principale>${c.t('rdv.appeler')}</a>
      <a class="bouton bouton--contour" href="#reserver">${c.t('rdv.formTitre')}</a>
      <p class="ouv-info" data-info-cle>${c.t('rdv.info')}</p>
    </div>
  </div>
  ${c.media({ nom: 'grok/rdv-ouverture', alt: c.s('rdv.alt'), priorite: true, classe: 'ouv-media ouv-media--carte', sizes: '(max-width: 760px) 60vw, 30vw', attrs: 'data-iris-centre data-fx="zoom" data-fx-force="10"' })}
</section>

<section class="reserver fond-creme" id="reserver">
  <div class="conteneur reserver-grille">
    <form class="resa" data-formulaire data-resa novalidate>
      <h2 data-anime="lignes">${c.t('rdv.formTitre')}</h2>
      <p class="resa-deroule">${c.t('rdv.formDeroule')}</p>
      <ol class="resa-etapes" aria-hidden="true">${[1, 2, 3, 4].map((n) => html`<li data-pastille="${n - 1}"><span>${n}</span>${c.t(`rdv.e${n}`)}</li>`)}</ol>

      <fieldset class="resa-pas" data-pas="0">
        <legend>1. ${c.t('rdv.e1')}</legend>
        <div class="choix-grille">
          ${choix.map((s, i) => html`<label class="choix"><input type="radio" name="seance" value="${s.id}" data-duree="${s.duree}" data-prix="${s.prix}" data-nom="${s.nom}"${i === 0 ? html` checked` : ''}><span class="choix-boite"><span class="choix-nom">${s.nom}</span><span class="choix-detail">${s.duree} · ${s.prix}</span></span></label>`)}
        </div>
      </fieldset>

      <fieldset class="resa-pas" data-pas="1">
        <legend>2. ${c.t('rdv.e2')}</legend>
        <div class="choix-grille choix-grille--2">
          <label class="choix"><input type="radio" name="lieu" value="cabinet" checked><span class="choix-boite"><span class="choix-nom">${c.t('rdv.cabinet')}</span><span class="choix-detail">${c.t('rdv.cabinetT')}</span></span></label>
          <label class="choix"><input type="radio" name="lieu" value="visio"><span class="choix-boite"><span class="choix-nom">${c.t('rdv.visio')}</span><span class="choix-detail">${c.t('rdv.visioT')}</span></span></label>
        </div>
      </fieldset>

      <fieldset class="resa-pas" data-pas="2">
        <legend>3. ${c.t('rdv.e3')}</legend>
        <p class="resa-aide">${c.t('rdv.jourAide')}</p>
        <div class="jours" data-jours><p class="jours-sansjs">Les lundis et mercredis : précisez le jour souhaité dans votre message.</p></div>
        <p class="resa-aide">${c.t('rdv.moment')}</p>
        <div class="choix-grille choix-grille--2">
          <label class="choix"><input type="radio" name="moment" value="matin" checked><span class="choix-boite"><span class="choix-nom">${c.t('rdv.matin')}</span></span></label>
          <label class="choix"><input type="radio" name="moment" value="apres-midi"><span class="choix-boite"><span class="choix-nom">${c.t('rdv.apresmidi')}</span></span></label>
        </div>
      </fieldset>

      <fieldset class="resa-pas" data-pas="3">
        <legend>4. ${c.t('rdv.e4')}</legend>
        <div class="champs">
          <p class="champ"><label for="resa-nom">${c.t('rdv.nom')}</label><input id="resa-nom" name="nom" required autocomplete="name"></p>
          <p class="champ"><label for="resa-tel">${c.t('rdv.tel')}</label><input id="resa-tel" name="telephone" type="tel" required autocomplete="tel"></p>
          <p class="champ"><label for="resa-email">${c.t('rdv.email')}</label><input id="resa-email" name="email" type="email" required autocomplete="email"></p>
          <p class="champ champ--large"><label for="resa-msg">${c.t('rdv.message')}</label><textarea id="resa-msg" name="message" rows="3"></textarea></p>
        </div>
        <p class="resa-mention">${c.t('rdv.mention')}</p>
        <button class="bouton" type="submit">${c.t('rdv.envoyer')}</button>
        <p class="resa-envoi" data-message-envoi data-texte="${c.s('rdv.envoi')}" tabindex="-1" hidden>${c.t('rdv.envoi')}</p>
      </fieldset>

      <div class="resa-nav">
        <button type="button" class="bouton bouton--contour" data-precedent hidden>${c.t('rdv.precedent')}</button>
        <button type="button" class="bouton" data-suivant hidden>${c.t('rdv.suivant')}</button>
      </div>
    </form>

    <aside class="recap" aria-live="polite">
      <p class="recap-titre">${c.t('rdv.recap')}</p>
      <dl>
        <div><dt>${c.t('rdv.e1')}</dt><dd data-recap="seance">${seances[0].nom}</dd></div>
        <div><dt>Durée · prix</dt><dd data-recap="prix">${seances[0].duree} · ${seances[0].prix}</dd></div>
        <div><dt>${c.t('rdv.e2')}</dt><dd data-recap="lieu">${c.t('rdv.cabinet')}</dd></div>
        <div><dt>${c.t('rdv.e3')}</dt><dd data-recap="jour">${c.t('rdv.recapVide')}</dd></div>
      </dl>
      <p class="recap-note">${c.t('rdv.annulation')}</p>
    </aside>
  </div>
</section>

<section class="tarifs fond-or" id="tarifs">
  <div class="conteneur tarifs-grille">
    <div>
      <h2 data-anime="lignes">${c.t('rdv.tarifsTitre')}</h2>
      <ul class="tarifs-liste" data-anime="cascade">
        ${seances.map((s) => html`<li class="tarif"><span class="tarif-nom">${s.nom}</span><span class="tarif-detail">${s.duree} · ${s.lieu}</span><span class="tarif-prix" data-prix>${s.prix}</span><span class="tarif-texte">${s.texte}</span></li>`)}
      </ul>
      <p class="note">${c.t('rdv.annulation')}</p>
    </div>
    <div>
      <h2 data-anime="lignes">${c.t('rdv.formulesTitre')}</h2>
      <ul class="tarifs-liste tarifs-liste--formules" data-anime="cascade">
        ${formules.map((f) => html`<li class="tarif"><span class="tarif-nom">${f.nom}</span><span class="tarif-prix" data-prix>${f.prix}</span><span class="tarif-texte">${f.detail}</span></li>`)}
      </ul>
    </div>
  </div>
</section>

<section class="acces fond-creme" id="acces">
  <div class="conteneur acces-grille">
    <div>
      <h2 data-anime="lignes">${c.t('rdv.accesTitre')}</h2>
      <p>${c.t('rdv.accesTexte')}</p>
      <p class="acces-contact"><a class="bouton" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a> <a class="lien-fleche" href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
      <h3 class="savoir-titre">${c.t('rdv.savoirTitre')}</h3>
      <div class="savoir">
        ${[1, 2, 3, 4].map((n) => html`<details class="savoir-item"><summary>${c.t(`rdv.q${n}`)}</summary><p>${c.t(`rdv.r${n}`)}</p></details>`)}
      </div>
    </div>
    <figure class="plan" data-visuel>
      <svg class="plan-svg" viewBox="0 0 500 400" aria-hidden="true">
        <path class="plan-riviere" d="M520 120 C 430 150, 380 120, 320 150 S 220 210, 160 220 S 40 260, -20 300"/>
        <path class="plan-route" d="M300 60 L 290 150 L 270 230 M 270 230 L 150 330 L 110 380"/>
        <g class="plan-onde" data-effet="onde-carte"><circle cx="278" cy="214" r="18"/><circle cx="278" cy="214" r="18"/><circle cx="278" cy="214" r="18"/></g>
        <circle class="plan-point" cx="278" cy="214" r="9"/>
        <circle class="plan-ville" cx="300" cy="96" r="7"/><circle class="plan-ville" cx="120" cy="362" r="7"/>
      </svg>
      <span class="plan-etiquette plan-etiquette--cabinet" style="left:58%;top:58%">${c.t('commun.lieu')}</span>
      <span class="plan-etiquette" style="left:62%;top:20%">${c.t('rdv.romans')}</span>
      <span class="plan-etiquette" style="left:6%;top:84%">${c.t('rdv.valence')}</span>
      <span class="plan-etiquette plan-etiquette--riviere" style="left:76%;top:38%">${c.t('rdv.isere')}</span>
      <figcaption>${c.t('rdv.plan')}</figcaption>
    </figure>
  </div>
</section>
`;
};
