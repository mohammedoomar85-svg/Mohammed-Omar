// @font-face rules for the case files. `base` is where the woff2 files are: a file:// URL to
// node_modules/@fontsource for print, or a site folder the files were copied to.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

// family → [package, file prefix, weights, subsets]
const FAMILIES = {
  Plex: ['ibm-plex-sans-arabic', 'ibm-plex-sans-arabic', [300, 400, 500, 600, 700], ['arabic', 'latin']],
  Naskh: ['noto-naskh-arabic', 'noto-naskh-arabic', [400, 500, 600, 700], ['arabic', 'latin']],
  Amiri: ['amiri', 'amiri', [400, 700], ['arabic', 'latin']],
  Ruqaa: ['aref-ruqaa', 'aref-ruqaa', [400, 700], ['arabic', 'latin']],
  Kufi: ['reem-kufi', 'reem-kufi', [400, 500, 600, 700], ['arabic', 'latin']],
  Marhey: ['marhey', 'marhey', [400, 600, 700], ['arabic', 'latin']],
  'Courier Prime': ['courier-prime', 'courier-prime', [400, 700], ['latin']],
};
const RANGE = { arabic: 'U+0600-06FF, U+0750-077F, U+0870-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200E, U+2010-2011, U+204F, U+2E41', latin: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' };

export function fontCss(base, only) {
  let css = '';
  for (const [fam, [, prefix, weights, subsets]] of Object.entries(FAMILIES)) {
    if (only && !only.includes(fam)) continue;
    for (const w of weights) for (const s of subsets) {
      css += `@font-face{font-family:'${fam}';font-weight:${w};font-display:swap;src:url(${base}/${prefix}-${s}-${w}-normal.woff2) format('woff2');unicode-range:${RANGE[s]};}\n`;
    }
  }
  return css;
}

// Print: every family points into its own package folder.
export function fontCssPrint(nodeModules) {
  let css = '';
  for (const [fam, [pkg]] of Object.entries(FAMILIES)) css += fontCss(`file://${join(nodeModules, '@fontsource', pkg, 'files')}`, [fam]);
  return css;
}

// Site: copy the families it uses into one folder.
export function copyFonts(nodeModules, dest, families) {
  mkdirSync(dest, { recursive: true });
  for (const fam of families) {
    const [pkg, prefix, weights, subsets] = FAMILIES[fam];
    for (const w of weights) for (const s of subsets) copyFileSync(join(nodeModules, '@fontsource', pkg, 'files', `${prefix}-${s}-${w}-normal.woff2`), join(dest, `${prefix}-${s}-${w}-normal.woff2`));
  }
}
