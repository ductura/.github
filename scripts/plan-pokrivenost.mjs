// Provjerava je li svaka stavka starih dokumenata plana (ID, odluka, otvoreno pitanje, pravilo, rok) u novim planovima.
// node scripts/plan-pokrivenost.mjs                 sažetak po dokumentu; izlaz 1 ako išta nedostaje
// node scripts/plan-pokrivenost.mjs --detalji       i ID-evi koji nedostaju, retci za ručnu provjeru i mjesta nađenih stavki
// node scripts/plan-pokrivenost.mjs --root <mapa>   drugo stablo repozitorija
// node scripts/plan-pokrivenost.mjs --zadrzi a,b    još dokumenata koji ostaju (putanje od docs/plan)
// node scripts/plan-pokrivenost.mjs --web <klon> --srv <klon>   povijest commitova WEB-a i SRV-a
// Skripta uspoređuje oznake i doslovan tekst, ne smisao: isti ID u dva registra ne razlikuje, a stavke
// bez ID-a koje nisu doslovno prenesene vodi kao „za ručnu provjeru”.
// Kratica je puni ID (POB-38 = ED-POB-38), vodeća nula se ne broji. Rasponi i popisi razvijaju se samo u
// starom dokumentu. „X-SRV” je prenesen samo zapisom u registru s poslom na poslužitelju, inače je
// „manjak na poslužitelju”. ID iz povijesti commitova (--web, --srv), osim uz „(dio)”, vodi se kao gotov.
// Oznake faza, izvora, verzija, ekrana, imena dokumenata i Linear brojevi nisu zadaci i broje se odvojeno.
// Odluke (D-n) nisu zadaci, ali neprenesena odluka se ispisuje i dokument nije pokriven.
// Pokriven je samo dokument koji ima
// barem jedan ID i kojemu je svaka prepoznata stavka nađena. Pravilo i rok prepoznaje po riječima i datumu.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

// Dokumenti u koje se prenosi i oni koji po odluci ostaju (PLAN-MIGRACIJE.md se ne prepisuje u područja).
// Kartice u reprodukcija-i-editor/ popis su zadataka za područja 1 i 2 i ne prepisuju se u područja.
// Popis zadataka prijave i ISVU-a dio je plana područja prijave: izvorne oznake stoje u polju `izvorno`.
const NOVI = ['PLAN.md', 'ODLUKE.md', 'RAZRADA-5.0.md', 'PLAN-MIGRACIJE.md', 'podrucja/', 'prijava-isvu/', 'reprodukcija-i-editor/'];
// Upute za sesije nisu planovi.
const IZVAN = ['UPUTE-SESIJAMA.md', 'OBLAK-NALOG.md'];
// Nazivi normi, formata i mjera koji izgledaju kao ID.
const NIJE_ID = /^(UTF|SHA|MD|ISO|IEC|RFC|WCAG|AES|RSA|TLS|HTTP|ES|EN|HR|CVE|GPT|TS|H|NIS|CC|CC-BY|CC-BY-SA|MPL|A[345](?!\d))-?\d+$/;
// Faze, imena dokumenata i oznake verzija izgledaju kao ID, ali nisu zadaci.
const OZNAKA = /^(?:FAZ[AE]|(?:DUCTURA-)?MASTER-PLAN|WORKFLOW-SKRIPTE-MODELI|(?:STUDIO|WEB|SRV)-V)-?\d+$/;
// U istraživanju editora A-1 … F-9 su oznake izvora koje F-plan preslikava na kartice; izvori
// skupine D idu samo od D-1 do D-27, pa je D-28 i veće odluka vlasnika.
const IZVOR = /^(?:[ABCEF]-\d+|D-(?:[1-9]|1\d|2[0-7]))$/;
// Linear brojevi i oznake ekrana nisu zadaci. V0n i X0n jesu: to su zadaci plana Verita Numeris.
const NIJE_ZADATAK = /^(?:DAN-?\d+|S\d{3})$/;
// Odluka nije zadatak, ali se ne smije izgubiti: broji se zasebno.
const ODLUKA = /^D-\d+$/;
const KRATICE = { POB: 'ED-POB', NOV: 'ED-NOV' };

const PREFIKS = '[A-ZČĆŠŽĐ]{1,8}(?:-[A-ZČĆŠŽĐ]{1,8}){0,3}';
const ID = `${PREFIKS}-?\\d{1,4}[a-z]?`;
const ID_RE = new RegExp(`(?<![\\p{L}\\p{N}_/.#-])${ID}(?:-SRV(?![\\p{L}\\p{N}_]))?(?![\\p{L}\\p{N}_])`, 'gu');
// Lanac: „POB-76 do 102”, „P12–15”, „M1-M3”, „POB-65, 66 i 74”.
// Broj iz datuma („D-316, 26. 11.”, „D-316, 26. prosinca”) nije nastavak popisa.
const MJESEC = 'siječnja|veljače|ožujka|travnja|svibnja|lipnja|srpnja|kolovoza|rujna|listopada|studenog[a]?|prosinca';
const KRAJ = `(?![\\p{L}\\p{N}_%])(?!\\.\\d)(?!\\.\\s*(?:\\d{1,2}\\.|${MJESEC}))`;
const RASPON = '\\s+do\\s+|\\s*(?:–|—|\\.\\.\\.?|…)\\s*';
const LANAC_RE = new RegExp(`(?<![\\p{L}\\p{N}_/.#-])(${PREFIKS})(-?)(\\d{1,4})`
  + `((?:(?:${RASPON}|-(?=\\1)|\\s*,\\s*|\\s+i\\s+)(?:\\1-?)?\\d{1,4}${KRAJ}(?!-SRV))+)`, 'gu');
const DIO_RE = new RegExp(`(?:${RASPON}|-|\\s*,\\s*|\\s+i\\s+)`, 'u');

// Rasponi i popisi razvijaju se samo u starom dokumentu: u novom planu goli raspon nije prijenos.
export function idevi(tekst, { rasponi = true } = {}) {
  const nadeni = new Set();
  if (rasponi) {
    for (const [, prefiks, crtica, od, ostatak] of tekst.matchAll(LANAC_RE)) {
      const dodaj = (n) => nadeni.add(`${prefiks}${crtica}${String(n).padStart(od.length, '0')}`);
      const sljedeci = new RegExp(`(${DIO_RE.source})(?:${prefiks}-?)?(\\d{1,4})`, 'gu');
      let prije = Number(od);
      for (const [, veza, broj] of ostatak.matchAll(sljedeci)) {
        const n = Number(broj);
        if (/[,i]/.test(veza)) dodaj(n);
        else if (n > prije && n - prije <= 500) for (let i = prije; i <= n; i += 1) dodaj(i);
        prije = n;
      }
    }
  }
  for (const [id] of tekst.matchAll(ID_RE)) nadeni.add(id);
  for (const id of nadeni) if (NIJE_ID.test(id)) nadeni.delete(id);
  return nadeni;
}

// Ključ za usporedbu: kratica je puni ID, a vodeća nula se ne broji.
export function kljuc(id) {
  const dijelovi = id.match(/^(.*?)(-?)(\d+)([a-z]?)(-SRV)?$/);
  if (!dijelovi) return id;
  const [, prefiks, crtica, broj, slovo, srv = ''] = dijelovi;
  const puni = KRATICE[prefiks];
  return `${puni ?? prefiks}${puni ? '-' : crtica}${Number(broj)}${slovo}${srv}`;
}

// ID-evi iz poruka commitova; uz „(dio)” commit ne dokazuje da je zadatak gotov.
export function povijestIdeva(repo) {
  const gotovi = new Map();
  if (!repo) return gotovi;
  const ispisGita = execFileSync('git', ['-C', repo, 'log', '--format=%h%x00%B%x01'], { encoding: 'utf8', maxBuffer: 1 << 28 });
  for (const zapis of ispisGita.split('\x01')) {
    const [sha, poruka = ''] = zapis.trim().split('\x00');
    const djelomicni = new Set([...poruka.matchAll(/([\p{Lu}\d-]+)\s*\(dio\)/gu)].map((m) => kljuc(m[1])));
    for (const id of idevi(poruka, { rasponi: false })) {
      const k = kljuc(id);
      if (!djelomicni.has(k) && !gotovi.has(k)) gotovi.set(k, sha);
    }
  }
  return gotovi;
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

// Kartice s poslom na poslužitelju i zasebni „-SRV” zapisi; spomen u tekstu se ne broji.
function posloviNaPosluzitelju(put) {
  return readFileSync(put, 'utf8')
    .split('\n')
    .filter((l) => l.trim())
    .flatMap((l) => {
      const { id = '', server, mape = [] } = JSON.parse(l);
      const k = kljuc(id);
      if (k.endsWith('-SRV')) return [k];
      return server === true || mape.some((m) => m.startsWith('srv/')) ? [`${k}-SRV`] : [];
    });
}

// Dijeli dokumente plana na stare, koji se provjeravaju, i retke onih koji ostaju.
export function dokumentiPlana(root, zadrzi = []) {
  const plan = join(root, 'docs', 'plan');
  if (!existsSync(join(plan, 'podrucja'))) throw new Error(`nema ${join(plan, 'podrucja')}`);
  const ostaju = [...NOVI, ...zadrzi];
  const sve = datoteke(plan).map((put) => ({ put, ime: relative(plan, put).split(sep).join('/') }));
  const jeNovi = (ime) => ostaju.some((n) => (n.endsWith('/') ? ime.startsWith(n) : ime === n));
  const noviDok = sve.filter((d) => jeNovi(d.ime));
  const novi = noviDok.flatMap((d) => sadrzaj(d.put, true).split('\n')
    .map((redak, i) => ({ mjesto: `${d.ime}:${i + 1}`, ids: idevi(redak, { rasponi: false }), tekst: normaliziraj(redak) })));
  return { stari: sve.filter((d) => !jeNovi(d.ime) && !IZVAN.includes(d.ime)), noviDok, novi };
}

export function pokrivenost(root, zadrzi = [], povijest = {}) {
  const { stari, noviDok, novi } = dokumentiPlana(root, zadrzi);
  const mjestoIda = new Map();
  for (const r of novi) {
    for (const id of r.ids) if (!mjestoIda.has(kljuc(id))) mjestoIda.set(kljuc(id), r.mjesto);
  }
  const naPosluzitelju = new Set(noviDok.filter((d) => d.put.endsWith('.jsonl')).flatMap((d) => posloviNaPosluzitelju(d.put)));
  const web = povijestIdeva(povijest.web);
  const srv = povijestIdeva(povijest.srv);
  return stari
    .map(({ put, ime }) => {
      const tekst = sadrzaj(put);
      const jeOznaka = (id) => OZNAKA.test(id) || NIJE_ZADATAK.test(id) || (ime.startsWith('editor-istrazivanje/') && IZVOR.test(id));
      const poKljucu = new Map();
      const oznake = [];
      for (const id of [...idevi(tekst)].sort((a, b) => a.localeCompare(b, 'hr', { numeric: true }))) {
        if (jeOznaka(id)) oznake.push(id);
        else if (!poKljucu.has(kljuc(id))) poKljucu.set(kljuc(id), id);
      }
      const stavke = put.endsWith('.md') ? stavkeBezId(tekst) : [];
      const nadjeno = [];
      const gotovo = [];
      const manjakSrv = [];
      const nedostaje = [];
      const odluke = [];
      let brojOdluka = 0;
      for (const [k, id] of poKljucu) {
        if (ODLUKA.test(id)) {
          brojOdluka += 1;
          if (mjestoIda.has(k)) nadjeno.push([id, mjestoIda.get(k)]);
          else odluke.push(id);
          continue;
        }
        const jeSrv = k.endsWith('-SRV');
        const osnova = k.replace(/-SRV$/, '');
        // Goli ID kartice koja postoji samo kao „-SRV” (nema svoj redak tablice) znači taj posao.
        const samoSrv = !jeSrv && poKljucu.has(`${k}-SRV`) && naPosluzitelju.has(`${k}-SRV`) && !imaKarticu(tekst, k);
        if (samoSrv) continue;
        if (jeSrv ? naPosluzitelju.has(k) : mjestoIda.has(k)) {
          nadjeno.push([id, mjestoIda.get(k) ?? mjestoIda.get(osnova) ?? 'registar']);
          continue;
        }
        // Posao na poslužitelju ne zatvara karticu koja ima zaseban „-SRV” dio.
        const sha = jeSrv
          ? srv.get(k) ?? srv.get(osnova)
          : web.get(k) ?? (poKljucu.has(`${k}-SRV`) ? undefined : srv.get(k));
        if (sha) gotovo.push([id, sha]);
        else (jeSrv ? manjakSrv : nedostaje).push(id);
      }
      const rucno = [];
      for (const s of stavke) {
        const r = novi.find((n) => n.tekst.includes(s.tekst));
        if (r) nadjeno.push([`redak ${s.redak}`, r.mjesto]);
        else rucno.push(s.redak);
      }
      const pokriven = poKljucu.size > 0 && !nedostaje.length && !manjakSrv.length && !rucno.length
        && !odluke.length;
      return { ime, ideva: poKljucu.size - brojOdluka, nedostaje, odluke, manjakSrv, gotovo, oznake, rucno, nadjeno, pokriven };
    });
}

// Redak tablice u starom dokumentu koji počinje točno tim ID-em.
const imaKarticu = (tekst, k) => tekst.split('\n')
  .some((redak) => [...idevi(/^\|\s*(\S+)/.exec(redak)?.[1] ?? '', { rasponi: false })].some((id) => kljuc(id) === k));

export function ispis(rezultat, detalji = false) {
  const retci = ['dokument | ID-eva | nedostaje | za ručnu provjeru | manjak na poslužitelju | gotovo | oznake | odluke bez prijenosa'];
  for (const d of rezultat) {
    retci.push(`${d.ime} | ${d.ideva} | ${d.nedostaje.length} | ${d.rucno.length} | ${d.manjakSrv.length} | ${d.gotovo.length} | ${d.oznake.length} | ${d.odluke.length}`);
    if (detalji && d.nedostaje.length) retci.push(`  nedostaje: ${d.nedostaje.join(', ')}`);
    if (detalji && d.odluke.length) retci.push(`  odluke bez prijenosa: ${d.odluke.join(', ')}`);
    if (detalji && d.manjakSrv.length) retci.push(`  manjak na poslužitelju: ${d.manjakSrv.join(', ')}`);
    if (detalji && d.gotovo.length) retci.push(`  gotovo: ${d.gotovo.map(([s, sha]) => `${s} @ ${sha}`).join(', ')}`);
    if (detalji && d.oznake.length) retci.push(`  oznake: ${d.oznake.join(', ')}`);
    if (detalji && d.rucno.length) retci.push(`  retci: ${d.rucno.join(', ')}`);
    if (detalji && !d.ideva && !d.odluke.length) retci.push('  nepokriven: nema nijednog ID-a');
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
  const rezultat = pokrivenost(root, vrijednost('--zadrzi')?.split(',') ?? [], {
    web: vrijednost('--web'),
    srv: vrijednost('--srv'),
  });
  console.log(ispis(rezultat, argumenti.includes('--detalji')));
  process.exitCode = rezultat.every((d) => d.pokriven) ? 0 : 1;
}
