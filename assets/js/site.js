/* Naturomana : effets propres au client. Le socle gère l'ouverture, les transitions, l'en-tête, le menu, les boucles,
   les mesures et la bibliothèque d'effets posée par attributs. Chaque effet propre porte data-effet="nom-du-plan". */
import { demarrer, boucle, etat, versObjet, suivre, lacher } from './socle/index.js?v=1';

const gsap = window.gsap;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const borne = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const douce = (x) => 1 - Math.pow(1 - x, 3);

/* ---------- Le moment : le lotus qui s'ouvre (défilement et main) ---------- */
function momentLotus() {
  const section = $('.moment');
  if (!section || !window.ScrollTrigger) return;
  const svg = $('.moment-svg', section);
  const petales = $$('.lotus-face .petale', svg);
  const dos = $$('.petale-dos', svg);
  const boutons = $$('.petale-bouton', section);
  const fiches = $$('.fiche', section);
  const N = petales.length;
  const debut = (i) => 0.05 + i * 0.13;
  let actif = 0, manuel = null, etapeAuClic = -1, etape = 0;
  const force = new Array(N).fill(0);

  function activer(i, anime = true) {
    if (i === actif && fiches[i].classList.contains('active')) return;
    actif = i;
    petales.forEach((p, k) => p.classList.toggle('actif', k === i));
    boutons.forEach((b, k) => b.setAttribute('aria-pressed', k === i ? 'true' : 'false'));
    fiches.forEach((f, k) => f.classList.toggle('active', k === i));
    if (anime && gsap) gsap.fromTo(fiches[i], { y: 14 }, { y: 0, duration: 0.45, ease: 'power3.out', overwrite: true });
  }

  function dessiner(p) {
    petales.forEach((el, i) => {
      const x = Math.max(douce(borne((p - debut(i)) / 0.14)), force[i]);
      el.style.setProperty('--s', (0.22 + 0.78 * x).toFixed(3));
      el.style.setProperty('--rot', ((1 - x) * -28).toFixed(2));
    });
    const d = douce(borne(p / 0.75));
    dos.forEach((el) => el.style.setProperty('--s', (0.25 + 0.75 * d).toFixed(3)));
    svg.style.setProperty('--tour', (p * 40).toFixed(2));
    let e = 0;
    for (let i = 0; i < N; i++) if (p >= debut(i) + 0.05) e = i;
    if (e !== etape) { etape = e; if (manuel !== null && etape !== etapeAuClic) manuel = null; }
    activer(manuel ?? etape);
  }

  window.ScrollTrigger.create({
    trigger: section, start: 'top top', end: 'bottom bottom', invalidateOnRefresh: true,
    onUpdate: (st) => dessiner(st.progress),
    onRefresh: (st) => dessiner(st.progress),
  });
  const choisir = (i) => { manuel = i; etapeAuClic = etape; force[i] = 1; activer(i); dessiner(window.ScrollTrigger.getAll().find((t) => t.trigger === section)?.progress ?? 1); };
  boutons.forEach((b, i) => b.addEventListener('click', () => choisir(i)));
  petales.forEach((p, i) => p.addEventListener('click', () => { choisir(i); boutons[i].focus({ preventScroll: true }); }));
  dessiner(0);
}

/* ---------- Petites animations ---------- */
/* Le lotus qui respire derrière le portrait : il tourne lentement et ses pétales respirent. */
function lotusRespire() {
  const svg = $('.hero-lotus');
  if (!svg) return;
  const petales = $$('.lotus-face .petale', svg);
  boucle(svg, (dt, t) => {
    svg.style.setProperty('--tour', ((t * 7) % 360).toFixed(2));
    svg.style.setProperty('--respire', (1 + Math.sin(t * 1.1) * 0.06).toFixed(3));
    petales.forEach((p, i) => p.style.setProperty('--s', (0.9 + 0.14 * Math.sin(t * 1.3 + i)).toFixed(3)));
  });
}

/* Déclencheur unique sur une section : la classe reste posée (drapeau, pas de once). */
function aLEntree(selSection, selCible, classe, start = 'top 70%') {
  const s = $(selSection), cible = s && $(selCible, s);
  if (!s || !cible || !window.ScrollTrigger) return;
  /* Arrivée par un saut (ancre, rechargement) : état final direct, sans transition. */
  const poser = (st) => {
    if (cible.classList.contains(classe)) return;
    if (Math.abs(st.getVelocity()) > 4000) {
      cible.classList.add('sans-anim');
      requestAnimationFrame(() => requestAnimationFrame(() => cible.classList.remove('sans-anim')));
    }
    cible.classList.add(classe);
  };
  window.ScrollTrigger.create({ trigger: s, start, onEnter: poser, onEnterBack: poser });
}

/* Cercle de cohérence cardiaque : 5 s d'inspiration, 5 s d'expiration (6 respirations par minute). */
function respiration() {
  const cercle = $('.souffle-cercle'), mot = $('[data-souffle]');
  if (!cercle || !mot) return;
  const [inspirez, expirez] = [mot.textContent, cercle.closest('.fin')?.dataset.expirez || 'Expirez'];
  let dernier = '';
  boucle(cercle, (dt, t) => {
    const phase = (t % 10) / 10;
    const x = phase < 0.5 ? douce(phase / 0.5) : 1 - douce((phase - 0.5) / 0.5);
    cercle.style.transform = `scale(${(0.7 + 0.3 * x).toFixed(3)})`;
    const m = phase < 0.5 ? inspirez : expirez;
    if (m !== dernier) { mot.textContent = m; dernier = m; }
  });
}

/* Visionneuse des cartes recettes. */
function visionneuse() {
  const dlg = $('.visionneuse'), modele = $('#cartes-recettes');
  if (!dlg || !modele) return;
  const zone = $('.visionneuse-image', dlg), titre = $('.visionneuse-titre', dlg);
  const boutons = $$('[data-visionneuse]');
  const sources = Object.fromEntries(Array.from(modele.content.querySelectorAll('[data-carte]')).map((e) => [e.dataset.carte, e.dataset]));
  let courant = 0, origine = null;
  function montrer(i) {
    courant = (i + boutons.length) % boutons.length;
    const b = boutons[courant], s = sources[b.dataset.visionneuse];
    zone.innerHTML = '';
    const img = new Image(1600, 1135);
    img.alt = `Carte recette : ${b.dataset.titre}, ingrédients et étapes`;
    img.src = s.src; img.srcset = s.srcset; img.sizes = '(max-width: 760px) 96vw, 1200px';
    zone.append(img); titre.textContent = b.dataset.titre;
  }
  boutons.forEach((b, i) => b.addEventListener('click', () => {
    origine = b; montrer(i); dlg.showModal(); suivre(dlg);
  }));
  const fermer = () => { if (dlg.open) dlg.close(); };
  $('[data-fermer]', dlg).addEventListener('click', fermer);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) fermer(); });
  dlg.addEventListener('close', () => { lacher(dlg); origine && origine.focus({ preventScroll: true }); });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); montrer(courant + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); montrer(courant - 1); }
  });
}


/* ---------- Pages intérieures ---------- */
/* Troubles digestifs : le tube s'allume zone par zone au défilement, la liste suit. */
function tubeDigestif() {
  const s = $('.zones'); if (!s || !window.ScrollTrigger) return;
  const zones = $$('.tube-zone', s), textes = $$('[data-zone-texte]', s);
  const allumer = (n) => {
    zones.forEach((z, i) => z.classList.toggle('allumee', i < n || n >= 4));
    textes.forEach((t, i) => t.classList.toggle('allumee', i === n - 1 || (n >= 4 && i === 3)));
  };
  window.ScrollTrigger.create({ trigger: s, start: 'top 75%', end: 'bottom 60%',
    onUpdate: (st) => allumer(Math.min(4, Math.floor(st.progress * 5) + (st.progress > 0 ? 1 : 0))),
    onRefresh: (st) => allumer(st.progress > 0 ? Math.min(4, Math.floor(st.progress * 5) + 1) : 0) });
}

/* Rendez-vous : réservation en 4 étapes, jours calculés (lundis et mercredis à venir, heure de Paris), récapitulatif. */
function reservation() {
  const f = $('[data-resa]'); if (!f) return;
  const pas = $$('.resa-pas', f), pastilles = $$('[data-pastille]', f);
  const prec = $('[data-precedent]', f), suiv = $('[data-suivant]', f);
  const recap = (k, v) => { const d = $(`[data-recap="${k}"]`); if (d) d.textContent = v; };
  /* Jours : six prochains lundis et mercredis, aujourd'hui exclu, d'après la date à Paris. */
  const zone = $('[data-jours]', f);
  const ici = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Paris' }));
  const jours = []; const d = new Date(ici.getFullYear(), ici.getMonth(), ici.getDate());
  while (jours.length < 6) { d.setDate(d.getDate() + 1); if (d.getDay() === 1 || d.getDay() === 3) jours.push(new Date(d)); }
  const fmt = (x) => x.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  zone.innerHTML = '';
  jours.forEach((j, i) => {
    const l = document.createElement('label'); l.className = 'jour'; l.style.setProperty('--i', i);
    const [jour, ...reste] = fmt(j).split(' ');
    l.innerHTML = `<input type="radio" name="jour" value="${j.toISOString().slice(0, 10)}"${i === 0 ? ' checked' : ''}><span><strong>${jour}</strong><br>${reste.join(' ')}</span>`;
    zone.append(l);
  });
  const lieuVisio = $('input[name="lieu"][value="visio"]', f), lieuCab = $('input[name="lieu"][value="cabinet"]', f);
  function maj() {
    const s = $('input[name="seance"]:checked', f);
    if (s) { recap('seance', s.dataset.nom); recap('prix', `${s.dataset.duree} · ${s.dataset.prix}`); }
    /* Appel jeûne : en visio seulement ; programme de groupe : au cabinet. */
    if (s && s.value === 'jeune') { lieuVisio.checked = true; lieuCab.disabled = true; } else lieuCab.disabled = false;
    if (s && s.value === 'groupe') { lieuCab.checked = true; lieuVisio.disabled = true; } else lieuVisio.disabled = false;
    const l = $('input[name="lieu"]:checked', f); recap('lieu', l ? l.closest('.choix').querySelector('.choix-nom').textContent : '');
    const j = $('input[name="jour"]:checked', f), m = $('input[name="moment"]:checked', f);
    if (j) recap('jour', `${j.nextElementSibling.textContent.replace(/\s+/g, ' ').trim()}${m ? ', ' + m.closest('.choix').querySelector('.choix-nom').textContent.toLowerCase() : ''}`);
  }
  let n = 0;
  function aller(k, focus = true) {
    n = Math.max(0, Math.min(pas.length - 1, k));
    pas.forEach((p, i) => p.classList.toggle('actif', i === n));
    pastilles.forEach((p, i) => { p.classList.toggle('faite', i < n); p.classList.toggle('courante', i === n); });
    prec.hidden = n === 0; suiv.hidden = n === pas.length - 1;
    if (gsap) gsap.fromTo(pas[n], { y: 16 }, { y: 0, duration: 0.4, ease: 'power3.out', clearProps: 'transform' });
    if (focus) { const l = pas[n].querySelector('legend'); l.tabIndex = -1; l.focus({ preventScroll: true }); }
    window.dispatchEvent(new Event('resize'));
  }
  f.dataset.pret = '';
  prec.hidden = false; suiv.hidden = false;
  prec.addEventListener('click', () => aller(n - 1)); suiv.addEventListener('click', () => aller(n + 1));
  f.addEventListener('change', maj);
  maj(); aller(0, false);
}

/* Accès : trois ondes partent du cabinet. */
function ondeCarte() {
  const g = $('.plan-onde'); if (!g) return;
  const c = $$('circle', g);
  boucle(g, (dt, t) => c.forEach((el, i) => {
    const p = ((t / 3) + i / 3) % 1;
    el.style.transform = `scale(${(1 + p * 4).toFixed(3)})`; el.style.opacity = (1 - p).toFixed(3);
  }));
}

/* ---------- Ouverture ---------- */
const BLOCS_HERO = '.hero-sur, .hero-titre .hero-ligne, .hero-intro, .hero-actions, .ouv-anime';
const CONTENEURS = '.hero-sur, .hero-titre, .hero-intro, .hero-actions, .ouv-anime';
function heroFinal() {
  $$(CONTENEURS).forEach((el) => el.classList.add('ouvert'));
  if (gsap) gsap.set(BLOCS_HERO, { clearProps: 'transform,opacity,visibility' });
}
function heroArrivee(tl, t0) {
  if (!$(BLOCS_HERO)) return;
  $$(CONTENEURS).forEach((el) => el.classList.add('ouvert'));
  tl.fromTo(BLOCS_HERO, { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.09, ease: 'power3.out' }, t0);
}

demarrer({
  preparer() {
    momentLotus();
    /* Au clavier, une carte encore en chemin se pose tout de suite (jamais de focus sur un élément caché). */
    document.addEventListener('focusin', (e) => {
      const l = e.target.closest && e.target.closest('.recettes, .jetons, .assiettes, .devise');
      if (l) l.classList.add('sans-anim', 'posees', 'allumes', 'servies', 'dite');
    });
    lotusRespire();
    respiration();
    visionneuse();
    aLEntree('.bilan', '.fiche-phv', 'ecrite');
    aLEntree('.cuisine', '.recettes', 'posees', 'top 55%');
    aLEntree('.cuisine', '.modes', 'chaud', 'top 65%');
    aLEntree('.peggy', '.devise', 'dite');
    aLEntree('.groupe', '.jetons', 'allumes');
    aLEntree('.cours', '.assiettes', 'servies');
    aLEntree('.carnet', '.recettes', 'posees', 'top 60%');
    tubeDigestif();
    reservation();
    ondeCarte();
  },
  /* Intro (2,3 s) : le lotus s'ouvre pétale par pétale, le mot du logo apparaît, puis le lotus glisse jusqu'à
     l'objet d'ouverture de la page et le panneau s'ouvre en cercle depuis lui. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to('.ouverture-lotus .petale-dos', { '--s': 1, duration: 0.7, stagger: 0.05 }, 0)
      .to('.ouverture-lotus .petale', { '--s': 1, duration: 0.6, stagger: 0.08 }, 0.1)
      .fromTo('.ouverture-mot', { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.5)
      .fromTo('.ouverture-ligne', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.65)
      .to('.ouverture-mot, .ouverture-ligne', { opacity: 0, duration: 0.25 }, 1.0);
    versObjet(tl, { a: 1.05 });
    heroArrivee(tl, 1.6);
    return tl;
  },
  etatFinal() {
    heroFinal();
    $$('.fiche-phv').forEach((e) => e.classList.add('ecrite'));
    $$('.recettes').forEach((e) => e.classList.add('posees'));
    $$('.modes').forEach((e) => e.classList.add('chaud'));
    $$('.devise').forEach((e) => e.classList.add('dite'));
    $$('.jetons').forEach((e) => e.classList.add('allumes'));
    $$('.assiettes').forEach((e) => e.classList.add('servies'));
  },
  arrivee() {
    if (!gsap) return;
    const tl = gsap.timeline();
    heroArrivee(tl, 0.15);
  },
});
