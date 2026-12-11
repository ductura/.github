# Operaterski ekrani: plan po ekranu

Izradio Design Studio 11. 12. 2026. na Danielov zahtjev („svaka stvar mora imati svoj ekran, plan za svaki taj ekran”). Stanje koda pročitano je iz WEB-a (`packages/app/src/host/operator/**`, `packages/app/src/routes.ts`, `src/components/shell/nav.ts`).

Ovo je prijedlog. Zadaci ulaze u `red.json` preko orkestratora; nijedan ekran se ne počinje prije toga. Oznake zadataka niže su prijedlozi imena.

## 1. Uloge (da se ne miješaju)

| Račun | Što je | Što vidi |
|---|---|---|
| Operater (`network_engineer`) | mrežni inženjer; operater i mrežni inženjer ista su uloga | samo stranice pod `/operater`; promatra rad sustava |
| Administrator ustanove (`institution_admin`) | administrator fakulteta | sve što vidi operater, plus stranice ustanove (`/ustanova`) |

Stanje u kodu danas:

- Administrator već ima sve operaterove stranice u traci, u skupini „Ostalo” (QA-ADMIN-VIDI-OPERATER, 10. 12.). To nije novi posao.
- Operaterova traka ima devet stavki, sve pod `/operater`.
- Dnevnik radnji, Prijave problema i Znak ustanove su od NF-O-STRANICE-PRAVA stranice ustanove (`/ustanova/...`); operater ih ne može otvoriti.
- Operater pod imenom u traci nema nikakav natpis uloge (u `shell.role` postoje samo Nastavnik, Student, Administrator).
- Lokalni lažni poslužitelj: prekidač „operater” otvara račun „Oto Operić” koji je zapravo administrator ustanove. Zato lokalno piše „Administrator” i vide se i stranice ustanove. Pravog operaterskog računa u lažnom poslužitelju nema, pa se operaterova traka lokalno ne može vidjeti.

### Otvorena pitanja o pravima (odlučuje Daniel, provodi orkestrator; nisu dizajn)

| # | Pitanje | Zašto je otvoreno |
|---|---|---|
| P1 | Treba li operater vidjeti Dnevnik radnji, Prijave problema i Znak ustanove? | Daniel ih je 11. 12. nabrojio kao operaterske ekrane; kod ih od NF-O-STRANICE-PRAVA daje samo administratoru. |
| P2 | Ako operater samo promatra, smije li pokretati Alate (dijagnostika i popravak) i spremati Postavke (razina mrežne sigurnosti, IP pravila)? | Obje stranice danas pišu, a otvorene su operateru. |
| P3 | Natpis uloge za operatera pod imenom: „Operater”. | Danas nema natpisa. Prijedlog zadatka: OP-ULOGA-NATPIS. |
| P4 | Lažni poslužitelj: dodati pravi operaterski račun, a „Oto Operić” ostaviti kao administratora ili ga pretvoriti u operatera. | Bez toga se operaterov pogled ne može lokalno pregledati ni snimiti. Posao SRV-a (`packages/test-fakes`). Prijedlog: OP-LAZNI-RACUN. |

P1 i P2 mijenjaju prava i zato su kritični zadaci (§4); dizajnerski PR-ovi ih ne diraju.

### Odluka o ovlastima (Daniel 11. 12.: „ti to odluči”; odlučio Design Studio)

Načelo: najmanje potrebne ovlasti i razdvajanje dužnosti (NIST SP 800-53 AC-5 i AC-6). Tko nadzire sustav, ne mijenja ga; tko upravlja ustanovom, odgovara za njezine postavke. Isti raspored imaju nadzorni alati (Grafana: Viewer gleda, Admin mijenja) i višekorisničke platforme (znak i popis dopuštenih adresa uređuje administrator korisnika, ne tehničko osoblje).

| Područje | Operater (mrežni inženjer) | Administrator ustanove |
|---|---|---|
| Mjerila pilota, Stanje sustava, Topologija, Infrastruktura, Događaji sustava, Aktivne sesije | gleda (sesije bez imena osoba) | gleda |
| Alati: dijagnostika (provjere koje ništa ne mijenjaju) | pokreće | pokreće |
| Alati: popravak (sve što mijenja stanje) | ne | pokreće, uz potvrdu i zapis u Dnevnik radnji |
| Postavke: mrežna sigurnost i IP pravila | samo čita | čita i sprema |
| Postavke: vlastite (osobne) | sprema | sprema |
| Sigurnosni ključ (vlastiti) | registrira i potvrđuje | registrira i potvrđuje |
| Prijave problema | samo čita, bez imena prijavitelja | čita i mijenja stanje |
| Dnevnik radnji | ne | čita |
| Znak ustanove | ne | čita i sprema |
| Upute | čita | čita |

Odgovori na pitanja: P1: operater dobiva samo Prijave problema, i to za čitanje; Dnevnik radnji i Znak ustanove ostaju administratoru. P2: operater pokreće samo dijagnostiku, a Postavke mreže samo čita. P3: natpis „Operater”. P4: lažni poslužitelj dobiva pravi operaterski račun, „Oto Operić” postaje taj račun, a administrator ostaje zaseban.

Razlika prema kodu danas (svaka je kritičan zadatak za `red.json`, provodi se na poslužitelju i u WEB-u, ne u dizajnerskom PR-u):

- OP-PRAVA-POSTAVKE: operateru se oduzima spremanje mrežnih postavki i IP pravila.
- OP-PRAVA-ALATI: operacije alata dijele se na dijagnostiku i popravak; popravak samo administratoru.
- OP-PRAVA-PRIJAVE: operater čita Prijave problema bez imena prijavitelja; promjena stanja ostaje administratoru.

Ekrani se dizajniraju prema ovoj tablici: gdje uloga samo čita, nema gumba za spremanje, nego oznaka „Samo za čitanje”.

## 2. Zajedničko za sve ekrane

Uzor je ploča „Infrastruktura” (DIZ-INFRA): tamna gusta ploča u našem vizualu.

- Okvir: isti centrirani okvir kao ostatak aplikacije (`PageFrame`), uvijek kartice. Tablica ostaje samo kao tekstna zamjena grafa („Prikaži podatke”) ili kad je popis doista tabličan (dnevnik, događaji), i tada unutar kartice.
- Brojke i grafovi: komponente iz `packages/ui` `charts` (`StatTile`, `Gauge`, `TimeChart`, `BarChart`). Bez dvije osi na jednom grafu. Svaki graf ima tekstnu zamjenu.
- Boja po stanju, uvijek uz riječ: U redu (zeleno), Srednje (plavo), Visoko (narančasto), Kritično (crveno). Boja nikad sama; uz nju stoji riječ ili ikona. Tekst je uvijek u boji teksta, ne u boji stanja.
- Pragovi za udjele: ispod 60 % u redu, ispod 80 % srednje, ispod 92 % visoko, inače kritično. Svaki ekran koji uvodi drugi prag navodi ga u svom dijelu.
- Stanja veza i sastavnica: Radi, Nedostupno, Nije konfigurirano, Nije provjereno, svako s ikonom.
- Četiri stanja stranice: učitavanje, prazno, greška s „Pokušaj ponovno”, nema pristupa.
- Privatnost: nigdje imena računala, adrese, tajne ni imena osoba.
- Bez točkice „·”, bez obojene lijeve trake, bez umetnutog tuđeg nadzornog alata.
- Podaci samo kroz `/api/v1` (`src/client/api.ts`). Što poslužitelj ne daje, ne crta se; ide kao zaseban zadatak SRV-a.
- Dokaz uz svaki PR: snimke na 1440, 1250, 1050 i 400 px, axe, testovi komponente i stranice, `design-critique` i `accessibility-review`. Daniel ekran vidi lokalno prije PR-a.
- Prije PR-a: pretraga e2e testova za `table`, `row`, `region`, `select` stranice koja postaje kartice; novi ključ u `locales/` mijenja brojeve u `scripts/forbidden-terms/scan.test.ts`.
- Jedan ekran, jedan zadatak, jedan PR prema `main`.

Dug iz DIZ-INFRA koji vrijedi za sve (rješava se u DIZ-INFRA prije PR-a):

- Četiri boje stanja su novi tokeni; upisuju se u `DIZAJN-PRAVILA.md` §0 s izmjerenim kontrastom (tamna tema: 4,98, 4,35, 5,10, 4,03 prema ploči).
- Stupci i linije nose stanje samo bojom; tablica podataka dobiva stupac „Stanje”, a graf legendu pragova.
- Plava i narančasta stanja ne smiju se sudarati s bojama serija (memorija); serije dobivaju druge boje.

## 3. Ekrani

Redoslijed je predloženi redoslijed rada. „Danas” opisuje sadašnju stranicu, „Cilj” ono što zadatak isporučuje.

### 3.1 Infrastruktura (`/operater/infrastruktura`) — DIZ-INFRA, u tijeku

- Tko: tko ima dopuštenje „infrastruktura” (odlučuje poslužitelj).
- Podaci: `infrastructure.metrics.get` (raspon 5 min, 15 min, 1 h).
- Danas: ploča gotova na grani `dizajn/infra` s oglednim podacima; izvadak ugovora u WEB-u još nema operaciju.
- Preostaje: dug iz §2, spajanje na pravi poziv kad izvadak stigne, PR.
- Nedostaje na poslužitelju (zaseban zadatak SRV-a): disk, mreža, izbor poslužitelja.

### 3.2 Mjerila pilota (`/operater/mjerila-pilota`), početna operatera — OP-EKRAN-MJERILA

- Tko: operater i administrator.
- Podaci: `ops.pilot-metrics.get`; ugrađena ploča „Nadzor sustava” čita `platform.health.get`, `platform.ready.get`, `ops.sessions-live.get`, `ops.events.get`.
- Danas: jedna tablica mjerila, ukrasni popis stupaca, ispod kartica „Nadzor sustava” s tri retka teksta i šest poveznica.
- Cilj: početna ploča operatera. Gore red pločica (stanje sustava, aktivne sesije, zadnji događaj, opterećenje) s bojom stanja i poveznicom na pripadni ekran; ispod mjerila pilota kao pločice i stupci s tekstnom zamjenom. „Nadzor sustava” se stapa u gornji red i prestaje biti zasebna kartica.
- Ovisi o: 3.1 (pločice i stanja). Odluka koja mjerila imaju prag ide u zadatak.

### 3.3 Stanje sustava i Topologija (`/operater/stanje-sustava`, `/operater/topologija`) — OP-EKRAN-STANJE

- Tko: operater i administrator.
- Podaci: `platform.health.get`, `platform.ready.get` (obje stranice čitaju isto).
- Danas: dvije tablice; Topologija nije u traci, do nje vodi samo poveznica s početne.
- Cilj: jedan ekran „Stanje sustava”. Gore ukupno stanje kao velika pločica; ispod kartica po sastavnici (ikona, riječ stanja, o čemu ovisi). Topologija postaje odjeljak istog ekrana (prikaz ovisnosti), a stara adresa se preusmjerava.
- Nedostaje na poslužitelju: povijest stanja (kad je sastavnica zadnji put pala) i vrijeme odziva; bez toga nema grafa kroz vrijeme.

### 3.4 Aktivne sesije (`/operater/aktivne-sesije`) — OP-EKRAN-SESIJE

- Tko: operater (sve ustanove) i administrator (samo svoja; ograničava poslužitelj).
- Podaci: `ops.sessions-live.get`, `institution.sessions-live.get`; osvježavanje u razmacima.
- Danas: kartica s brojevima po ulozi, tablica sesija, filtar padajućim izborom, gumb „Osvježi”.
- Cilj: red pločica (ukupno, studenti, nastavnici, administratori), stupci po ulozi, popis sesija kao kartice ili gusta tablica u kartici; filtar kao kapsula (§0 pravila). Bez imena osoba ako ih pravila privatnosti ne dopuštaju (provjeriti što poslužitelj vraća).
- Nedostaje na poslužitelju: broj sesija kroz vrijeme (za graf).

### 3.5 Događaji sustava (`/operater/dogadaji`) — OP-EKRAN-DOGADAJI

- Tko: operater i administrator.
- Podaci: `ops.events.get` (filtar po početku naziva, „Više”).
- Danas: tablica s tekstnim filtrom.
- Cilj: vremenska lista u kartici, svaki događaj s ikonom vrste i riječju ozbiljnosti; iznad stupci „događaji po satu” iz učitanih redaka. Filtar ostaje, „Više” ostaje.
- Nedostaje na poslužitelju: razina ozbiljnosti događaja i zbroj po vremenu (ako ih odgovor nema, boja stanja se ne crta).

### 3.6 Alati (`/operater/alati`) — OP-EKRAN-ALATI

- Tko: operater i administrator (vidi P2).
- Podaci: nijedan poziv nije spojen; planirane operacije `support.network-tools.get` i `support.network-tool-runs.post` nisu u ugovoru. Stranica danas uvijek kaže da alati nisu ponuđeni.
- Cilj: kartica po alatu (što radi, zadnje pokretanje, ishod s riječju stanja), potvrda u dijalogu, trag pokretanja u kartici.
- Ovisi o: zadatku SRV-a za operacije alata i odluci P2. Do tada samo vizual praznog stanja.

### 3.7 Postavke (`/operater/postavke`) — OP-EKRAN-POSTAVKE

- Tko: operater i administrator (vidi P2).
- Podaci: `settings.catalogue.get`, `settings.values.get`, `settings.values.put`.
- Danas: kartica po razini (vlastite, mrežna sigurnost, IP pravila) s poljima.
- Cilj: iste kartice u obliku ostalih stranica postavki u aplikaciji; jasna oznaka što je samo za čitanje. Bez grafova.

### 3.8 Sigurnosni ključ (`/operater/sigurnosni-kljuc`) — OP-EKRAN-KLJUC

- Tko: operater i administrator.
- Podaci: `auth.webauthn-challenge.post`, `auth.webauthn-registration.post`, `auth.webauthn-assertion.post`.
- Danas: dvije kartice s po jednim gumbom.
- Cilj: jedna kartica s koracima (registriraj, potvrdi), ikonom i jasnim ishodom. Samo izgled; tok i pozivi se ne diraju. Dira put prijave, pa je PR kritičan (§4) i traži neovisni pregled.

### 3.9 Upute (`/operater/upute`) — OP-EKRAN-UPUTE

- Tko: operater i administrator.
- Podaci: nema; tekst iz `guide/messages.hr.ts`.
- Cilj: kartica po temi s poveznicom na pripadni ekran; dopuna tekstom o Infrastrukturi i bojama stanja. Zadnji u redu, jer opisuje ostale ekrane.

### 3.10 Stranice ustanove koje je Daniel nabrojio (vidi P1)

Danas ih otvara samo administrator. Dizajn je isti bez obzira na odluku P1; prava se ne mijenjaju u ovim zadacima.

| Ekran | Zadatak | Podaci | Danas | Cilj |
|---|---|---|---|---|
| Dnevnik radnji (`/ustanova/dnevnik-radnji`) | OP-EKRAN-DNEVNIK | `institution.admin-actions.get` | tablica s filtrima i stranicama | vremenska lista u kartici, filtri kao kapsula i polja, stupci „radnje po danu” iz učitanih redaka |
| Prijave problema (`/ustanova/prijave-problema`) | OP-EKRAN-PRIJAVE | `support.problem-reports.get`, `support.problem-report-status.post` | tablica prijava i tablica usmjeravanja | kartica po prijavi sa stanjem (Nova, Zaprimljena, Riješena) i gumbom; pločice s brojem po stanju; usmjeravanje kao sklopiva kartica |
| Znak ustanove (`/ustanova/znak-ustanove`) | OP-EKRAN-ZNAK | `institution.branding.get`, `institution.branding.put` | kartica pregleda i obrazac | isti obrazac u kartici s pregledom uživo; bez grafova |

## 4. Redoslijed i što ide paralelno

1. DIZ-INFRA do kraja (tokeni stanja i komponente su temelj za sve ostalo).
2. Odmah, neovisno o dizajnu: P1–P4 Danielu; OP-LAZNI-RACUN (SRV) i OP-ULOGA-NATPIS.
3. Val A, paralelno: OP-EKRAN-MJERILA, OP-EKRAN-STANJE, OP-EKRAN-SESIJE, OP-EKRAN-DOGADAJI (različite mape, zajedničko samo `packages/ui`, koje se u ovom valu ne mijenja).
4. Val B, paralelno: OP-EKRAN-DNEVNIK, OP-EKRAN-PRIJAVE, OP-EKRAN-ZNAK, OP-EKRAN-POSTAVKE, OP-EKRAN-KLJUC.
5. OP-EKRAN-ALATI kad poslužitelj dobije operacije alata.
6. OP-EKRAN-UPUTE na kraju.

Zadaci SRV-a koji proizlaze iz plana (svaki zaseban, preko orkestratora): disk, mreža i izbor poslužitelja za Infrastrukturu; povijest stanja sastavnica; broj sesija kroz vrijeme; ozbiljnost i zbroj događaja; operacije alata; operaterski račun u lažnom poslužitelju.
