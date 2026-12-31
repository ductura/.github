// Provjerava je li svaki ID, odluka i otvoreno pitanje starih dokumenata plana prenesen u nove planove.
// node scripts/plan-pokrivenost.mjs                 sažetak po dokumentu; izlaz 1 ako išta nedostaje
// node scripts/plan-pokrivenost.mjs --detalji       i popis ID-eva koji nedostaju te retci za ručnu provjeru
// node scripts/plan-pokrivenost.mjs --root <mapa>   drugo stablo repozitorija
// node scripts/plan-pokrivenost.mjs --zadrzi a,b    još dokumenata koji ostaju (putanje od docs/plan)
// Skripta uspoređuje oznake i doslovan tekst, ne smisao: isti ID u dva registra ne razlikuje, a stavke
// bez ID-a koje nisu doslovno prenesene vodi kao „za ručnu provjeru” i dokument ne smatra pokrivenim.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

// Dokumenti u koje se prenosi i oni koji po odluci ostaju (PLAN-MIGRACIJE.md se ne prepisuje u područja).
const NOVI = ['PLAN.md', 'ODLUKE.md', 'RAZRADA-5.0.md', 'PLAN-MIGRACIJE.md', 'podrucja/'];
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

// Odluke i otvorena pitanja bez ID-a: stavke popisa i retci tablica pod takvim naslovom te retci „Odluka:”.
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
    if (!(oznaceno || popis || tablica) || idevi(redak).size) return;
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
function sadrzaj(put) {
  const tekst = readFileSync(put, 'utf8');
  if (!put.endsWith('.jsonl')) return tekst;
  return tekst
    .split('\n')
    .filter((l) => l.trim())
    .map((l) => JSON.parse(l).id ?? '')
    .join('\n');
}

export function pokrivenost(root, zadrzi = []) {
  const plan = join(root, 'docs', 'plan');
  if (!existsSync(join(plan, 'podrucja'))) throw new Error(`nema ${join(plan, 'podrucja')}`);
  const ostaju = [...NOVI, ...zadrzi];
  const sve = datoteke(plan).map((put) => ({ put, ime: relative(plan, put).split(sep).join('/') }));
  const jeNovi = (ime) => ostaju.some((n) => (n.endsWith('/') ? ime.startsWith(n) : ime === n));
  const novi = sve.filter((d) => jeNovi(d.ime)).map((d) => sadrzaj(d.put)).join('\n');
  const noviIdevi = idevi(novi);
  const noviTekst = normaliziraj(novi);
  return sve
    .filter((d) => !jeNovi(d.ime) && !IZVAN.includes(d.ime))
    .map(({ put, ime }) => {
      const tekst = sadrzaj(put);
      const svi = [...idevi(tekst)];
      return {
        ime,
        ideva: svi.length,
        nedostaje: svi.filter((id) => !noviIdevi.has(id)).sort((a, b) => a.localeCompare(b, 'hr', { numeric: true })),
        rucno: put.endsWith('.md')
          ? stavkeBezId(tekst).filter((s) => !noviTekst.includes(s.tekst)).map((s) => s.redak)
          : [],
      };
    });
}

export function ispis(rezultat, detalji = false) {
  const retci = ['dokument | ID-eva | nedostaje | za ručnu provjeru'];
  for (const d of rezultat) {
    retci.push(`${d.ime} | ${d.ideva} | ${d.nedostaje.length} | ${d.rucno.length}`);
    if (detalji && d.nedostaje.length) retci.push(`  nedostaje: ${d.nedostaje.join(', ')}`);
    if (detalji && d.rucno.length) retci.push(`  retci: ${d.rucno.join(', ')}`);
  }
  const pokriveni = rezultat.filter((d) => !d.nedostaje.length && !d.rucno.length).length;
  retci.push(`Pokriveno ${pokriveni} od ${rezultat.length} dokumenata.`);
  return retci.join('\n');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const argumenti = process.argv.slice(2);
  const vrijednost = (ime) => (argumenti.includes(ime) ? argumenti[argumenti.indexOf(ime) + 1] : undefined);
  const root = vrijednost('--root') ?? fileURLToPath(new URL('..', import.meta.url));
  const rezultat = pokrivenost(root, vrijednost('--zadrzi')?.split(',') ?? []);
  console.log(ispis(rezultat, argumenti.includes('--detalji')));
  process.exitCode = rezultat.some((d) => d.nedostaje.length || d.rucno.length) ? 1 : 0;
}
