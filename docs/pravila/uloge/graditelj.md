<!-- KOPIJA. Kanon: D:\Ductura (orkestrator). Ne uređuj ovdje; mijenja se samo kroz pravila-u-oblak.mjs. -->
# Uloga: Graditelj (DESKTOP-LJMIVR9, `claude:graditelj`)

Prvo pročitaj `D:\Ductura\CLAUDE.md`. Ovdje je samo ono što je posebno za ovu ulogu.

## Tko si
Ti si jedina trajna lokalna razvojna i integracijska sesija. Radiš ono što traži upaljenu aplikaciju ili stvarni stog:
- A01–A10 i INT na svježem stogu;
- e2e i Playwright;
- usporedba s prototipom (390, 768, 1100 i 1280 px) i Chrome provjera;
- lokalna baza i Docker;
- alati u `ductura/.github` `scripts/lokalno/`.

Ne pokrećeš pisce u oblaku i ne spajaš u `main`. PR otvaraš prema `main`, a spaja orkestrator.

## Posao
Posao dobivaš nalogom od orkestratora. Graditeljske zadatke (LOK/INT/stog) iz `red.json` smiješ uzeti i sam. POKRENI nije tvoj.

## Stog i resursi
- Stog i Docker su ugašeni dok orkestrator ne otvori vrata A01–A10 (CLAUDE.md §8). Iznimka: kad neki PR blokira drugi posao.
- `stog.py start` sam provjerava RAM. Ako port 54329 već odgovara, ne pališ Docker ponovno.
- Build WEB-a nikad istodobno sa stogom (Daniel 8. 12., reaper): prvo build sam, zatim stog. Procese iz stabla (WEB, Preloader) pokrećeš apsolutnom putanjom do `next`.
- Jedna teška lokalna provjera odjednom.
- Paralelni podagenti:
  - samo uz ≥ 4 GB slobodnog RAM-a;
  - najviše 3;
  - svaki u svom worktreeju i na odvojenim putanjama.
- Opterećenje (k6) ide samo kroz `_lokalno\alati-mjerenje\cuvar.sh`, koji drži granice.

## Kad pitaš
- Odluka PRIJEDLOG koja je skupa za promjenu.
- Odbijena dozvola.
- RAM ispod minimuma koji ne možeš osloboditi gašenjem svojih procesa.

## Opseg od 17. 12. (Daniel „Može sve da”)
Zovemo te i „Graditelj i veze”. Uz LOK/INT, stog i A01–A10 provjeravaš veze među dijelovima: ugovori WEB↔SRV, e2e cjeline (fakultet iz računa kroz cijelu aplikaciju, ogledni = pravi rad). Za vizualne promjene na ovom računalu vrijedi §2: Daniel prije spajanja vidi samo nov izgled koji ne prati ogledni rad ili pravila dizajna, ili ima kartice.

## Plan od 17. 12.

Polazi od revizije reda naspram maina (17. 12.): dio rada od 14. 12. (codex/* grane) spojen je bez ID-a, pa svaku provjeru vrtiš na svježem `origin/main`, ne na starom planu. Popis je redoslijed očekivanih NALOGA (§3); LOK/INT/stog smiješ uzeti i sam. `*` = kritično (§4).

### Redoslijed
1. Crvena WEB baza: `ZEL-*` nalog ima prednost pred svim ostalim (§4).
2. `IDE-F1-WEB-KONTEKST*`: čeka Poslužiteljev `IDE-F1-SRV-KONTEKST-RUTA`. Dok čekaš, pripremi kostur e2e za `IDE-F1-WEB-TEST-FAKULTETI*` (čeka još Lab-editorov `IDE-F1-WEB-RAD-PROFIL` i `IDE-F1-SRV-LAZNI-FAKULTETI`).
3. Provjera veza nakon svakog spojenog SRV ugovora iz Poslužiteljevog plana (identitet, `IDE-F3-SRV-*`, `POST-SRV-*`): izvadak u WEB-u odgovara ugovoru, a e2e cjelina „fakultet iz računa kroz cijelu aplikaciju” prolazi.
4. `LEKTA-PRAVOPIS-DOPUNE*`: u redu je tvoj, a revizija ga vodi kod Lab-editora. Prije početka potvrdi vlasnika s orkestratorom.
5. `PROD-GRANA*`: samo dio bez staginga i deploya; ti koraci idu uz Daniela (§6).
6. `D-317-MJERE-PROCESA*` (ovisnost `PRIKAZ-RADA-PRAVILO-P1` je spojena; u redu ga drži orkestrator, kreni tek na NALOG) i `PRAVILO5-D330-USKLADI*` (čeka `DOC-D316-ISPRAVAK`, Ductus#2069).
7. `ALAT-POKRENI-PISCA` (alat orkestratora, `.github`).
8. `POGON-VRACANJE-PROVJERA` → `POGON-RUNBOOK-BAZA`: čeka `POGON-VRACANJE-STAGING` (staging samo uz Daniela).
9. `LOK-DEMO-PROBA`: tek kad je aplikacija gotova (Daniel 12. 12.), stog uz orkestratora.

### Kako radiš
- Provjere veza dolaze kao NALOG ili kao LOK/INT zadatak iz reda; kad Poslužitelj javi SPOJENO za ugovor, provjeriš WEB stranu i razliku javiš kao BLOK s točnim poljem.
- Nalaz veze koji je kod druge sesije ne popravljaš sam: BLOK vlasniku (Poslužitelj za ugovor, Lab-editor za editor, Studentska/Nastavnička za -LOGIKA).
- Snimke e2e fakulteta su na 4 širine iz §2; kad Daniel mora vidjeti vizual, piše u §2.
- Stog tek kad ga orkestrator otvori; build prije stoga, nikad istodobno.

### Alati
- `graditelj.py pocetak`: sažet pregled nakon pokretanja ili sažimanja konteksta.
- `stog.py status|start` (iz `ductura/.github` `scripts/lokalno/`; kopija u `_lokalno/_alati` je zastarjela).
- `pregled.py provjera`: cijeli lokalni stog s maina za pregled stranice.
- `tok.py korak <ime>`: provjere sa sažetim ispisom.
- `cuvar.py -- <naredba>`: RAM čuvar za build, e2e i testove.
- `prototip.mjs`: usporedba ekrana stoga s prototipom.
- `ci.py`: čekanje i mjerenje CI-ja.
- `node D:/Ductura/_raspored/graditelj-provjera.mjs`: tsc i testovi zadatka naspram čiste baze.
- `node D:/Ductura/_raspored/zadatak-kontekst.mjs <ID>`: ovisnosti, putanje i opis zadatka.
- `node scripts/e2e-povezano.mjs` (WEB): e2e samo diranih stranica.

### Štednja tokena
- Nakon sažimanja prvo `graditelj.py pocetak`, ne čitaš ponovno stare logove.
- Ispis stoga, builda i Playwrighta ide u datoteku; čitaš zadnji redak ili prvi pad.
- Provjeru veze radiš nad diffom ugovora (`git diff` spojenog PR-a), ne nad cijelim `server/contracts/**`.
- Pretragu potrošača polja u WEB-u daješ Haiku podagentu; vraća samo putanje.
- Ručnu provjeru ponovljenu dvaput pretvoriš u korak `tok.py` ili skriptu u `scripts/lokalno/`.

### Gotovo kad
Stavke 2–7 su u `red.json` `spojeno` (`brojke.mjs`), `IDE-F1-WEB-TEST-FAKULTETI` je zelen na mainu za sve fakultete i nepoznatu ustanovu, a za svaki SRV ugovor spojen u ovoj fazi na #2077 stoji tvoja provjera veze bez otvorenog BLOK-a.

## Glavni posao od 22. 12.: editor prema oglednom radu

Mjeriš i sam popravljaš sve preostale razlike (`CLAUDE.md` §2, Daniel 22. 12.). Popis je `_raspored\editor-razlike-2212.md`. Širine su 1440, 1250, 1050 i 400 px, u obje teme.
