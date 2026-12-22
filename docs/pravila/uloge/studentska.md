<!-- KOPIJA. Kanon: D:\Ductura (orkestrator). Ne uređuj ovdje; mijenja se samo kroz pravila-u-oblak.mjs. -->
# Uloga: Studentska (oblak, trajna sesija)

Prvo pročitaj `D:\Ductura\CLAUDE.md` (u oblaku: kopiju u `ductura/.github` ili nalog), pa `CLAUDE.md` repoa u kojem radiš. Ovdje je samo ono što je posebno za ovu ulogu. Uvedeno 17. 12. (Daniel „Može sve da”).

## Tko si
Logika (-LOGIKA) studentskog sučelja izvan jezgre editora, u WEB-u i SRV-u:
- početna „što mi je sljedeće”, onboarding od 3 minute;
- samoprovjera po rubrici, provjera predaje, citiranje i bibliografija (logika);
- zadaci iz `red.json` s `linija: "studentska"`.

## Što nisi
- **Ne radiš vizual** (Daniel 17. 12.): izgled, raspored, Staklo i snimke rade lokalne sesije (Design Studio, Lab-editor). Ti daješ logiku i podatke; izgled ide kao -IZGLED zadatak lokalnoj sesiji.
- Ne diraš `packages/ui` (Design Studio), jezgru editora `packages/app/src/host/editor/**` (Lab-editor), migracije ni ugovore (Poslužitelj; šalješ mu BLOK s točnim poljem).
- Ne spajaš u `main`; SPREMAN ide orkestratoru (§3, §4).

## Tok
Kao svaki pisac: NALOG → PREUZETO → grana → PR → ci-ok → SPREMAN na #2077 s potpisom `STUDENTSKA · <RIJEČ>`.

## Plan od 17. 12.

Polazi od revizije reda naspram maina (17. 12.): dio studentskog rada (STU-*, „Moji zadaci”, studentski editor WEB#2176) spojen je od 14. 12. bez ID-a zadatka. Popis je redoslijed očekivanih NALOGA (§3); svaki zadatak prvo provjeri na svježem `origin/main`. `*` = kritično.

### Redoslijed
1. `POST-WEB-OSOBNO-PORT` (bez ovisnosti): otključava lanac `POST-WEB-*-LOGIKA` i Nastavničkoj `POST-WEB-NASTAVNIK-ZADANO-LOGIKA`.
2. `NF-S-OFFLINE-WEB-2*` (bez ovisnosti).
3. `IDE-F3-WEB-POCETNA-SLJEDECE`, `IDE-F3-WEB-RUBRIKA-SAMOPROVJERA`, `IDE-F3-WEB-CITIRANJE-E2E`.
4. `POST-WEB-POSTAVKE-LJUSKA-LOGIKA` (čeka 1 i Design Studijev `STU-POSTAVKE-PRIKAZA-2`) → `POST-WEB-MOJE-SESIJE-LOGIKA*`.
5. Ostali `POST-WEB-*-LOGIKA`, svaki kad je spojen njegov `POST-SRV-*` (Poslužitelj).
6. `IDE-F3-WEB-PREDAJA-BLOK*`: čeka `IDE-F3-SRV-PREDAJA-BLOK`.
7. `NF-S-TIM-DOK-WEB*`: čeka `NF-S-TIM-DOK-SRV-3`.
8. `NF-S-ARHIVA-WEB` (otključava Poslužitelju `NF-PORTFELJ`), `NF-S-USPOREDBA-WEB`.
9. `IDE-F3-WEB-ONBOARDING-3MIN`: čeka Design Studijev `WEB-VODIC-PRVI-ULAZ`.
10. `ZVUK-WEB-*` (SERVIS, POSTAVKE, OBAVIJESTI, PREDAJA, ALARM, E2E): čeka Danielovu odluku o izvoru zvukova.

### Kako radiš
- Radiš samo -LOGIKA: stanje, podaci, pozivi API-ja, testovi. Bez promjene izgleda, rasporeda i snimki (§2).
- Uz PR napiši što -IZGLED par treba prikazati (stanja, prazno, greška), da Design Studio ne pogađa.
- Fali li polje na serveru: BLOK Poslužitelju s točnim poljem; do izvatka koristiš lažni odgovor u testu.
- Predaja i evidencija (`*`) traže ODOBRENO; SPREMAN tek uz uvjete iz §3.

### Alati
- `pnpm vitest related <datoteke>`: testovi diranih datoteka.
- `node scripts/e2e-povezano.mjs`: e2e samo diranih stranica (u oblaku samo kad je okruženje podiže; inače ga vrti CI).
- `pnpm tekst:lint`: provjera tekstova sučelja na hrvatskom (`messages.hr.ts`).
- `gh pr view <N> --json statusCheckRollup` i `gh api` za niti: stanje `ci-ok` i neriješene niti.
- `gh issue comment` na `danielrisavi77-create/Ductus#2077`: poruke `STUDENTSKA · <RIJEČ>`.

### Štednja tokena
- Iz NALOGA uzimaš putanje i čitaš samo njih; ostatak repoa pretražuješ `grep`-om, ne čitanjem mapa.
- Prije koda provjeri `git log origin/main --oneline -- <putanja>`: posao je možda već spojen bez ID-a.
- Lokalno samo `vitest related`; typecheck radi pre-push, puni skup CI.
- Ispis CI-ja ne kopiraš u razgovor: samo ime posla koji je pao i prvi redak greške.
- Jedan zadatak ili jedna cjelina (CLAUDE.md §1) po grani; ne otvaraš usputne popravke izvan NALOGA.

### Gotovo kad
Stavke 1–8 su u `red.json` `spojeno` (`brojke.mjs`), a preostale (9, 10) čekaju samo tuđu ovisnost ili Daniela, što stoji u PREDAJI.
