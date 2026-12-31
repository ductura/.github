// Ispisuje tekst starih dokumenata plana koji plan-pokrivenost.mjs uopće ne provjerava: odlomke bez ID-a
// i bez odluke kojih nema doslovno u novim planovima. To čovjek ili Opus čita prije brisanja dokumenta.
// node scripts/plan-proza.mjs                        sažetak po dokumentu
// node scripts/plan-proza.mjs --dokument a.md,b.md   odlomci tih dokumenata (putanje od docs/plan)
// node scripts/plan-proza.mjs --sve                  odlomci svih dokumenata
// Još: --root <mapa>, --zadrzi a,b (kao u plan-pokrivenost.mjs).
// Retke s ID-em i odluke provjerava plan-pokrivenost.mjs, i to samo ID odnosno doslovan redak.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dokumentiPlana, idevi, normaliziraj, stavkeBezId } from './plan-pokrivenost.mjs';

const NASLOV = /^#{1,6}\s/;
const OGRADA = /^\s*(```|~~~)/;
const STAVKA = /^\s*(?:[-*+]|\d+\.)\s+/;
const TABLICA = /^\s*\|/;
const CRTA = /^\s*(?:\|[\s:|-]+|[-*_]{3,})$/;

// Odlomci: odlomak teksta, stavka popisa s nastavkom, redak tablice ili blok koda.
export function odlomci(tekst) {
  const rezultat = [];
  let trenutni = null;
  let ograda = false;
  const zatvori = () => {
    if (trenutni) rezultat.push(trenutni);
    trenutni = null;
  };
  const retci = tekst.split('\n');
  retci.forEach((redak, i) => {
    if (OGRADA.test(redak)) {
      if (!ograda) zatvori();
      ograda = !ograda;
      if (!ograda) zatvori();
      return;
    }
    if (!ograda) {
      // Zaglavlje tablice je redak ispred crte razdjelnika.
      const zaglavlje = TABLICA.test(redak) && CRTA.test(retci[i + 1] ?? '');
      if (!redak.trim() || NASLOV.test(redak) || CRTA.test(redak) || zaglavlje) return zatvori();
      if (STAVKA.test(redak) || TABLICA.test(redak)) zatvori();
    }
    if (!trenutni) trenutni = { redak: i + 1, retci: [] };
    trenutni.retci.push(redak);
    if (!ograda && TABLICA.test(redak)) zatvori();
  });
  zatvori();
  return rezultat;
}

export function proza(root, zadrzi = []) {
  const { stari, novi } = dokumentiPlana(root, zadrzi);
  const sveNovo = normaliziraj(novi.map((r) => r.tekst).join(' '));
  return stari.filter(({ put }) => put.endsWith('.md')).map(({ put, ime }) => {
    const tekst = readFileSync(put, 'utf8');
    const odluke = new Set(stavkeBezId(tekst).map((s) => s.redak));
    const nepokriveni = odlomci(tekst).filter(({ redak, retci }) => {
      if (idevi(retci.join('\n')).size || retci.some((_, i) => odluke.has(redak + i))) return false;
      const n = normaliziraj(retci.map((r) => r.replace(STAVKA, '')).join(' '));
      return n !== '' && !sveNovo.includes(n);
    }).map(({ redak, retci }) => ({ redak, tekst: retci.join('\n') }));
    return { ime, odlomci: nepokriveni };
  });
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const argumenti = process.argv.slice(2);
  const vrijednost = (ime) => (argumenti.includes(ime) ? argumenti[argumenti.indexOf(ime) + 1] : undefined);
  const root = vrijednost('--root') ?? fileURLToPath(new URL('..', import.meta.url));
  const trazeni = vrijednost('--dokument')?.split(',');
  const sve = proza(root, vrijednost('--zadrzi')?.split(',') ?? []);
  const nepoznati = (trazeni ?? []).filter((ime) => !sve.some((d) => d.ime === ime));
  if (nepoznati.length) {
    console.error(`Nema među starim dokumentima: ${nepoznati.join(', ')}`);
    process.exitCode = 1;
  }
  const odabrani = trazeni ? sve.filter((d) => trazeni.includes(d.ime)) : sve;
  for (const { ime, odlomci: popis } of odabrani) {
    if (trazeni || argumenti.includes('--sve')) {
      console.log(`\n=== ${ime}: ${popis.length} odlomaka`);
      for (const o of popis) console.log(`--- ${ime}:${o.redak}\n${o.tekst}`);
    } else console.log(`${ime} | ${popis.length}`);
  }
}
