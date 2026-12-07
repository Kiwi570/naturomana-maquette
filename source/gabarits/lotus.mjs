/* Lotus de Naturomana dessiné en SVG (inspiré du logo) : six pétales de face, six de dos.
   prefixe : identifiants des dégradés, uniques dans la page. */
import { html, brut } from '../../outils/gabarit.mjs';

const PETALE = 'M0 -6C-27 -32 -25 -74 0 -97C25 -74 27 -32 0 -6Z';
const PETALE_DOS = 'M0 -4C-20 -30 -18 -62 0 -82C18 -62 20 -30 0 -4Z';

export const lotusSvg = (classe = '', p = 'l', attrs = '') => html`<svg class="lotus-svg ${classe}" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false"${brut(attrs)}>
  <defs>
    <linearGradient id="${p}-p" x1="0" y1="-4" x2="0" y2="-97" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#4A0F3E"/><stop offset=".45" stop-color="#8E1A6A"/><stop offset="1" stop-color="#D24A98"/></linearGradient>
    <linearGradient id="${p}-a" x1="0" y1="-4" x2="0" y2="-97" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#2C1230"/><stop offset=".5" stop-color="#A1155D"/><stop offset="1" stop-color="#F07BB8"/></linearGradient>
    <linearGradient id="${p}-d" x1="0" y1="-4" x2="0" y2="-82" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#7A2A5C"/><stop offset="1" stop-color="#EAA6C8"/></linearGradient>
  </defs>
  <g class="lotus-dos">${[30, 90, 150, 210, 270, 330].map((a) => html`<g transform="rotate(${a})"><g class="petale-dos"><path d="${PETALE_DOS}" fill="url(#${p}-d)"/></g></g>`)}</g>
  <g class="lotus-face">${[0, 60, 120, 180, 240, 300].map((a, i) => html`<g transform="rotate(${a})"><g class="petale" data-i="${i}"><path class="petale-forme" d="${PETALE}" fill="url(#${p}-p)"/><path class="petale-forme-active" d="${PETALE}" fill="url(#${p}-a)"/><path class="petale-nervure" d="M0 -16V-84"/></g></g>`)}</g>
  <circle class="lotus-coeur" r="9"/>
</svg>`;
