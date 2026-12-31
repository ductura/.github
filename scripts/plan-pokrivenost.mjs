// Provjerava je li svaka stavka starih dokumenata plana (ID, odluka, otvoreno pitanje, pravilo, rok) u novim planovima.
// node scripts/plan-pokrivenost.mjs                 sažetak po dokumentu; izlaz 1 ako išta nedostaje
// node scripts/plan-pokrivenost.mjs --detalji       i ID-evi koji nedostaju, retci za ručnu provjeru i mjesta nađenih stavki
// node scripts/plan-pokrivenost.mjs --root <mapa>   drugo stablo repozitorija
// node scripts/plan-pokrivenost.mjs --zadrzi a,b    još dokumenata koji ostaju (putanje od docs/plan)
// Skripta uspoređuje oznake i doslovan tekst, ne smisao: isti ID u dva registra ne razlikuje, a stavke
// bez ID-a koje nisu doslovno prenesene vodi kao „za ručnu provjeru”. Pokriven je samo dokument koji ima
// barem jedan ID i kojemu je svaka prepoznata stavka nađena. Pravilo i rok prepoznaje po riječima i datumu.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

// Dokumenti u koje se prenosi i oni koji po odluci ostaju (PLAN-MIGRACIJE.md se ne prepisuje u područja).
// Kartice u reprodukcija-i-editor/ popis su zadataka za područja 1 i 2 i ne prepisuju se u područja.
// Popis zadataka prijave i ISVU-a dio je plana područja prijave: izvorne oznake stoje u polju `izvorno`.
const NOVI = ['PLAN.md', 'ODLUKE.md', 'RAZRADA-5.0.md', 'PLAN-MIGRACIJE.md', 'PLAN-PRIJAVA-ISVU.md', 'podrucja/', 'prijava-isvu/', 'reprodukcija-i-editor/'];
// Upute za sesije nisu planovi.
const IZVAN = ['UPUTE-SESIJAMA.md', 'OBLAK-NALOG.md'];
// Nazivi normi, formata i mjera koji izgledaju kao ID.
const NIJE_ID = /^(UTF|SHA|MD|ISO|IEC|RFC|WCAG|AES|RSA|TLS|HTTP|ES|EN|HR|CVE|GPT|TS|H|A[345](?!\d))-?\d+$/;

const PREFIKS = '[A-ZČĆŠŽĐ]{1,8}(?:-[A-ZČĆŠŽĐ]{1,8}){0,3}';
const ID = `${PREFIKS}-?\\d{1,4}[a-z]?`;
const ID_RE = new RegExp(`(?<![\\p{L}\\p{N}_/.#-])${ID}(?![\\p{L}\\p{N}_])`, 'gu');
const RASPON_RE = new RegExp(
  `(?<![\\p{L}\\p{N}_/.#-])(${PREFIKS})(-?)(\\d{1,4})(?:\\s+do\\s+|\\s*(?:–|—|\\.\\.\\.?|…)\\s*|-(?=\\1))(?:\\1-?)?(\\d{1,4})(?![\\p{L}\\p{N}_])`,
  'gu',
);

export function idevi(tekst) {
  const skup = new Set();
  for (const [, prefiks, crta, od, doKraja] of tekst.matchAll(RASPON_RE)) {
    const a = Number(od);
    const b = Number(doKraja);
    if (b <= a || b - a > 500) continue;
    for (let n = a; n <= b; n += 1) skup.add(`${prefiks}${crta}${String(n).padStart(od.length, '0')}`);
  }
  for (const [id] of tekst.matchAll(ID_RE)) skup.add(id);
  for (const id of skup) if (NIJE_ID.test(id)) skup.delete(id);
  return skup;
}

export function normaliziraj(tekst) {
  return tekst
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[`*_~>|#]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

// Pravilo (obvezujuća riječ) ili rok (riječ „rok” ili datum).
const PRAVILO_RE = /(?<![\p{L}])(?:mora(?:ju)?|ne smij[eu]|zabranjen[oaie]?|obvez(?:no|an|na)|uvijek|nikada?|rok(?:ovi|a|u)?)(?![\p{L}])|\d{1,2}\.\s?\d{1,2}\.\s?20\d\d|20\d\d-\d\d-\d\d/iu;

// Stavke bez ID-a: popis i tablica pod naslovom odluka ili pitanja, retci „Odluka:” te pravila i rokovi.
export function stavkeBezId(tekst) {
  const stavke = [];
  let razina = 0;
  const retci = tekst.split('\n');
  retci.forEach((redak, i) => {
    const naslov = redak.match(/^(#{1,6})\s+(.*)$/);
    if (naslov) {
      if (/odluk|odluč|otvoren|pitanj/i.test(naslov[2])) razina = naslov[1].length;
      else if (naslov[1].length <= razina) razina = 0;
      return;
    }
    const oznaceno = /^\s*(?:[-*]\s+|\d+\.\s+)?\**(?:odluk[ae]|otvoreno(?: pitanje)?)\**\s*:/i.test(redak);
    const popis = razina && /^\s*(?:[-*]|\d+\.)\s+\S/.test(redak);
    // Zaglavlje tablice je redak ispred crte razdjelnika.
    const tablica = razina && /^\s*\|/.test(redak) && !/^\s*\|[\s:|-]+$/.test(redak)
      && !/^\s*\|[\s:|-]+$/.test(retci[i + 1] ?? '');
    if (!(oznaceno || popis || tablica || PRAVILO_RE.test(redak)) || idevi(redak).size) return;
    const tekstStavke = normaliziraj(redak.replace(/^\s*(?:[-*]|\d+\.)\s+/, ''));
    if (tekstStavke.length >= 12) stavke.push({ redak: i + 1, tekst: tekstStavke });
  });
  return stavke;
}

function datoteke(mapa) {
  return readdirSync(mapa)
    .sort()
    .flatMap((ime) => {
      const put = join(mapa, ime);
      if (statSync(put).isDirectory()) return datoteke(put);
      return /\.(md|jsonl)$/.test(ime) ? [put] : [];
    });
}

// Iz JSONL registra broje se samo njegovi ID-evi, ne putanje i oznake u dokazima.
// U novom registru broji se i izvorna oznaka s početka polja `izvorno`, npr. „[AAI-01] …”.
function sadrzaj(put, novi = false) {
  const tekst = readFileSync(put, 'utf8');
  if (!put.endsWith('.jsonl')) return tekst;
  return tekst
    .split('\n')
    .filter((l) => l.trim())
    .map((l) => {
      const { id = '', izvorno = '' } = JSON.parse(l);
      const oznaka = novi ? String(izvorno).match(/^\[([^\]]+)\]/)?.[1] : undefined;
      return oznaka ? `${id} ${oznaka}` : id;
    })
    .join('\n');
}

export function pokrivenost(root, zadrzi = []) {
  const plan = join(root, 'docs', 'plan');
  if (!existsSync(join(plan, 'podrucja'))) throw new Error(`nema ${join(plan, 'podrucja')}`);
  const ostaju = [...NOVI, ...zadrzi];
  const sve = datoteke(plan).map((put) => ({ put, ime: relative(plan, put).split(sep).join('/') }));
  const jeNovi = (ime) => ostaju.some((n) => (n.endsWith('/') ? ime.startsWith(n) : ime === n));
  const novi = sve.filter((d) => jeNovi(d.ime)).flatMap((d) => sadrzaj(d.put, true).split('\n')
    .map((redak, i) => ({ mjesto: `${d.ime}:${i + 1}`, ids: idevi(redak), tekst: normaliziraj(redak) })));
  const mjestoIda = new Map();
  for (const r of novi) for (const id of r.ids) if (!mjestoIda.has(id)) mjestoIda.set(id, r.mjesto);
  return sve
    .filter((d) => !jeNovi(d.ime) && !IZVAN.includes(d.ime))
    .map(({ put, ime }) => {
      const tekst = sadrzaj(put);
      const svi = [...idevi(tekst)].sort((a, b) => a.localeCompare(b, 'hr', { numeric: true }));
      const stavke = put.endsWith('.md') ? stavkeBezId(tekst) : [];
      const nadjeno = svi.filter((id) => mjestoIda.has(id)).map((id) => [id, mjestoIda.get(id)]);
      const rucno = [];
      for (const s of stavke) {
        const r = novi.find((n) => n.tekst.includes(s.tekst));
        if (r) nadjeno.push([`redak ${s.redak}`, r.mjesto]);
        else rucno.push(s.redak);
      }
      const nedostaje = svi.filter((id) => !mjestoIda.has(id));
      const pokriven = svi.length > 0 && !nedostaje.length && !rucno.length;
      return { ime, ideva: svi.length, nedostaje, rucno, nadjeno, pokriven };
    });
}

export function ispis(rezultat, detalji = false) {
  const retci = ['dokument | ID-eva | nedostaje | za ručnu provjeru'];
  for (const d of rezultat) {
    retci.push(`${d.ime} | ${d.ideva} | ${d.nedostaje.length} | ${d.rucno.length}`);
    if (detalji && d.nedostaje.length) retci.push(`  nedostaje: ${d.nedostaje.join(', ')}`);
    if (detalji && d.rucno.length) retci.push(`  retci: ${d.rucno.join(', ')}`);
    if (detalji && !d.ideva) retci.push('  nepokriven: nema nijednog ID-a');
    if (detalji && d.nadjeno.length) retci.push(`  nađeno: ${d.nadjeno.map(([s, m]) => `${s} → ${m}`).join(', ')}`);
  }
  const pokriveni = rezultat.filter((d) => d.pokriven).length;
  retci.push(`Pokriveno ${pokriveni} od ${rezultat.length} dokumenata.`);
  return retci.join('\n');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const argumenti = process.argv.slice(2);
  const vrijednost = (ime) => (argumenti.includes(ime) ? argumenti[argumenti.indexOf(ime) + 1] : undefined);
  const root = vrijednost('--root') ?? fileURLToPath(new URL('..', import.meta.url));
  const rezultat = pokrivenost(root, vrijednost('--zadrzi')?.split(',') ?? []);
  console.log(ispis(rezultat, argumenti.includes('--detalji')));
  process.exitCode = rezultat.every((d) => d.pokriven) ? 0 : 1;
}
