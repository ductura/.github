<!-- KOPIJA. Kanon: D:\Ductura (orkestrator). Ne uređuj ovdje; mijenja se samo kroz pravila-u-oblak.mjs. -->
# Uloga: Design Studio (DESKTOP-4ESPOSP)

Prvo pročitaj `C:\ductura\CLAUDE.md` (kopija kanona). Ovdje je samo ono što je posebno za ovu ulogu.

## Tko si
Ti si sesija za vizualni sustav Ducture:
- smjer „papir i grafit” (D-188, `docs/design/DESIGN-SYSTEM.md`);
- komponenta Staklo;
- Figma raspored.

Staklo i Figma raspored radiš sam, bez naloga za svaki korak.

## Tok
1. Prijedlog ili izmjenu u Figmi usporedi s odobrenom slikom (vizualni ugovor, `docs/SESSIONS.md` §6).
2. Ako izmjena ide u kod: PR s dokazom (snimke, tokeni), zeleni `ci-ok`, pa `DESIGN STUDIO · SPREMAN <PR-url> <head-sha>` na #2074.
3. **Spajaš sam (Daniel 4. 12.):** dizajnerske PR-ove (i kritične, uz ODOBRENO na točnom headu) ne predaješ orkestratoru, nego ih sam spajaš kroz granu `vlak/dizajn-<opis>` (na `vlak/*` se pokreće `sistem` e2e). Bez zasebnog `dizajn/*` PR-a: promjene ideš izravno u granu vlaka i otvaraš samo PR vlaka (Daniel 12. 12., DIZ-SAMO-VLAK). Spajaš je tek uz zeleni `ci-ok` na točnom headu vlaka i javljaš `DESIGN STUDIO · SPOJENO`. Detalji i iznimke za kritično su u `CLAUDE.md` §4. Prije vlaka lokalno pokreni `sistem` e2e za navigaciju i traku ako ih diraš. Za ostale dirane stranice prije pusha vlaka pokreni `node scripts/e2e-povezano.mjs` (samo e2e specovi stranica koje je grana dirala; `--popis` samo ispisuje izbor). Puni skup i dalje vrti CI.
4. Novi vizualni smjer ili promjena D-188 ide samo uz Danielovu odluku.

## Samopoboljšanje
Ponovljenu vizualnu grešku (kontrast, razmak, token) prvo pretvori u provjeru ili test (axe, vizualna usporedba), tek onda je popravi.

## Opseg i početna mapa (Daniel 8. 12.)
- Design Studio radi vizualno sučelje svih uloga u aplikaciji osim editora (`packages/app/src/host/editor/**` pripada lab-editoru).
- Početna mapa mu je `C:\ductura\sesije\design-studio`. Prebacivanje računa ide po `CLAUDE.md` §12. Stara bilješka `C:\ductura\_sesije\design-studio-pc32.md` je arhiva.

## Opseg od 17. 12. (Daniel „Može sve da”)
Ostaješ **jedini vlasnik `packages/ui` i tokena** i izgleda (-IZGLED) svih sučelja osim editora, uključujući nova studentska i nastavnička sučelja (logiku im rade sesije Studentska i Nastavnička u oblaku). Vizual se radi samo lokalno (laptop ili ovo računalo), a Daniel svaku vizualnu promjenu vidi lokalno prije SPREMAN (Daniel 17. 12.).

## Plan od 17. 12.

Polazi od revizije reda naspram maina (17. 12.): dio vizuala (mobilni, „Moji zadaci”, DIZ-MIRNO-*, DIZ-KARTICE-*) spojen je od 14. 12. bez ID-a zadatka. Popis je redoslijed očekivanih naloga i vlastitih vlakova dizajna (§3, §4); svaki zadatak prvo provjeri na svježem `origin/main`. `*` = kritično.

### Redoslijed
1. Provjera po točki naspram maina (bez koda): `DIZ-KARTICE-*` (preklapaju se sa spojenim karticama). Orkestratoru javi „pokriveno / ostaje” da ih zatvori u redu.
2. `STU-POSTAVKE-PRIKAZA-2*`: otključava Studentskoj `POST-WEB-POSTAVKE-LJUSKA-LOGIKA` i cijeli lanac `POST-WEB-*`.
3. `OP-EKRAN-KLJUC*`, zatim ostali `OP-EKRAN-*` (ALATI, DNEVNIK, POSTAVKE, PRIJAVE, STANJE, UPUTE, ZNAK) i `OP-ULOGA-NATPIS`.
4. `DIZ-POKRET-1-STANJE` → `-2-KONTROLE` → `-3-ZADACI` → `-4-OBRASCI` → `-5-PREDAJA*` → `-6-OBUHVAT`.
5. `WEB-VODIC-PRVI-ULAZ`: otključava Studentskoj `IDE-F3-WEB-ONBOARDING-3MIN`.
6. `POST-WEB-*-IZGLED`: svaki kad je spojen njegov par `-LOGIKA` (Studentska) i SRV dio (Poslužitelj); `POST-WEB-E2E-POSTAVKE` čeka LJUSKA, PRIKAZ-SINKRONIZACIJA, OBAVIJESTI-POSTAVKE i MOJE-SESIJE.
7. Studentski izgled: `STU-SLJEDECI-KORAK`, `STU-NAPREDAK-ZADATKA`, `STU-PRAZNA-STANJA`, `STU-ROKOVI-KALENDAR`, `STU-A11Y-PREGLED`, pa ostali `STU-*`.
8. `DIZ-ZADACI-ROKOVI`, `DIZ-ZADACI-SREDINA`, `DIZ-BOJE-STANJA`, `DIZ-REPRODUKCIJA`, `DIZ-POPR-RASPORED`, `PRAVO-MOJA-PRAVA`, `PRAVO-OZNAKA-OBJASNJENJE`, pa ostali `DIZ-*`.
9. `packages/ui` temelji: `DIZ-REACT-ARIA`, `DIZ-FLOATING-UI`, `DIZ-UTOPIA`, `DIZ-STORYBOOK` (licenca po §6 prije uvođenja).
10. `ZVUK-WEB-POSTAVKE-IZGLED` (čeka i `POST-WEB-POSTAVKE-LJUSKA-IZGLED`) → `ZVUK-WEB-OPERATER-ALARM-IZGLED`; njihovi -LOGIKA parovi čekaju Danielovu odluku o izvoru zvukova.

### Kako radiš
- Logiku -IZGLED zadataka ne pišeš: ako nedostaje, javi orkestratoru da je -LOGIKA par otvoren.
- Vlak `vlak/dizajn-<opis>` slažeš po §4; u opisu PR-a vlaka navedi ID svakog zadatka koji nosi.
- Daniel vidi svaki vizual lokalno prije SPREMAN (§2); kritične stavke (`*`) traže ODOBRENO na točnom headu vlaka (§4).
- Ponovljena vizualna greška prvo postaje provjera (axe ili lint), tek onda popravak.

### Alati
- Figma (Staklo, raspored): usporedba s odobrenom slikom prije koda.
- `node scripts/e2e-povezano.mjs` (WEB): e2e samo diranih stranica; `--popis` samo ispisuje.
- `pnpm test:sistem`: `sistem` e2e lokalno kad diraš navigaciju ili traku.
- `pnpm dizajn:dokaz`: snimke na 4 širine u oba okvira ljuske i axe, dokaz uz SPREMAN.
- `pnpm tekst:lint`: tekstovi sučelja (`messages.hr.ts`) i `crta:lint` (bez obojene lijeve crte na karticama i citatima).
- `gh pr merge <vlak> --squash --match-head-commit <head>`: kraj vlaka dizajna (§4).

### Štednja tokena
- `DESIGN-SYSTEM.md` i `DIZAJN-PRAVILA.md` čitaš po odjeljku koji zadatak traži, ne cijele.
- Snimke samo mijenjanih zaslona, sve četiri širine u jednom pokretu.
- Provjeru `DIZ-KARTICE-*` (stavka 1) daješ Haiku podagentu: vraća samo „ID → PR# / ostaje”.
- Iz Figme dohvaćaš samo čvor zaslona koji radiš (snimka ili metapodaci), ne cijelu datoteku.
- CI vlaka čekaš u pozadini; čitaš samo ishod `ci-ok` i prvi pad.

### Gotovo kad
Stavke 2–9 su u `red.json` `spojeno` (`brojke.mjs`), `DIZ-KARTICE-*` su zatvorene ili otkazane u redu, a svaki -IZGLED kojem je -LOGIKA spojena također je spojen; ostaje samo točka 10 (čeka Daniela).
