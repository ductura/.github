# Područje 8: poslužitelj, infrastruktura i CI

Jedini plan za poslužitelj, migracije, probno i produkcijsko okruženje, pogon, CI i alate za rad. Cilj, faze i vrata su u [PLAN.md](../PLAN.md).

## Cilj

Poslužitelj, web i baza rade zajedno na stvarnom stogu, povrat i rollback su isprobani, a CI i alati daju točan dokaz uz što manju potrošnju.

## Pravila

1. Katalog zahtjeva migracije je `docs/plan/PLAN-MIGRACIJE.md`. Na njemu ovise testovi i skripte, zato ostaje i ne prepisuje se ovdje; ovaj plan ga ne zamjenjuje.
2. Deploy, probno okruženje i produkcija traže Danielovu odluku za tu radnju.
3. Ništa se ne proglašava gotovim bez dokaza na točnoj reviziji (test, proba ili zapis).
4. Bez force pusha, rebasea i `--no-verify`; CI se ne preskače i testovi se ne gase radi zelenog.
5. Tajne i adrese okruženja ne ulaze u javne dokumente.

## Namjerno ne radimo

- Novi repozitorij za zajednički kod: paket editora dijeli se bez osmog repozitorija.
- Automatsku objavu na produkciju bez odluke.
- Zamjenu alata ili jezika radi mode, bez mjerenja koje to opravdava.

Izvor: PLAN-MIGRACIJE §2 i pravila §9–§10 pravila Ducture.

## Redoslijed

Zadaci nemaju datumske rokove: radi se po redoslijedu, prioritetu, ovisnostima i valovima. Kao cilj ostaju dvije točke: 15. 1. 2027. (tehnička provjera) i 22. 2. 2027. (proba pilota); drugih rokova nema (radna odluka orkestratora). Vanjski vremenski žig dolazi poslije pilota.

Poredak: dovršiti otvorene stavke do tehničke provjere → provjere A01–A10 na stvarnom stogu → probno okruženje → proba povrata i rollbacka → produkcijska infrastruktura → mjesečne probe.

## Popis zadataka

Redak iz izvora čuva formulaciju; status treba provjeriti na aktualnom mainu prije rada.

### Popis 40 stavki i prihvat A01–A10

Izvor: `docs/plan/MASTER-5-DIO-1-40-STAVKI.md`.

Poglavlja izvora: Kalendar po danima; Popis 40 stavki; A01 do A10, sažetak prihvata; Najveći rizici do 15.1.; Izlaz 15.1.2027.; Stavka 31, zamjena i podsjetnik orkestratoru.

| Oznaka | Redak iz izvora |
| --- | --- |
| A01 | 6.1. do 7.1. tok A01 do A06 na aktualnom stogu, R-73 i R-61, poruke predaje, val 4 pregled. |
| A02 | 4 · A02 otvaranje ustanove, ponovljeno otvaranje, oporavak, prvi administrator · S04, S10 · 7.1. · Sintetička ustanova otvorena dvaput bez duplikata, … |
| A03 | 5 · A03 institucionalna prijava, povratna adresa, pripadnost, identitet · S04, S09 · 6.1. · Simulirana prijava prolazi, uloge točne, zapis da stvarni … |
| A04 | 6 · A04 ekrani i ovlasti studenta, nastavnika, administratora, duboke poveznice · S07, S09 · 7.1. · Matrica uloga testirana, zabranjene rute odbijene … |
| A4 | 36 · Val 5 i 6, web 3840, 3842, 3839 tehnički elementi i A4 · S08, S02 · 10.1. · Do 15.1. samo ako dira nužni tok, inače zapisano za pilot · A4 … |
| A05 | 7 · A05 pisanje i sinkronizacija, zakašnjeli odgovor ne potvrđuje noviju izmjenu · S03, S05 · 6.1. · IndexedDB prije potvrde servera, idempotentnost, … |
| A06 | 6.1. do 7.1. tok A01 do A06 na aktualnom stogu, R-73 i R-61, poruke predaje, val 4 pregled. |
| A07 | 8.1. do 10.1. A07 do A10, mentorstvo, WEB-NUZ potvrde na sintetičkoj ustanovi, val 5 i val 6 pregled. |
| A08 | 10 · A08 predaja točno odabrane verzije, novija lokalna očuvana · S04, S07 · 8.1. · Predana verzija zaključana, novija lokalna postoji, dvostruka … |
| A09 | 11 · A09 izolacija studenata, nastavnika, mentora, administratora i ustanova · S09, S10 · 9.1. · Dvije sintetičke ustanove, strani pristup odbijen u … |
| A10 | 8.1. do 10.1. A07 do A10, mentorstvo, WEB-NUZ potvrde na sintetičkoj ustanovi, val 5 i val 6 pregled. |
| C16 | 8. Pravno i zamjenik kasne, C16 narudžba i C23 imenovanje do 15.1., priprema postoji, ništa poslano bez Daniela. |
| C23 | 8. Pravno i zamjenik kasne, C16 narudžba i C23 imenovanje do 15.1., priprema postoji, ništa poslano bez Daniela. |
| D1 | 30.12.2026. do 2.1.2027. konsolidacija: V1 upis, V2 dokazni PR pregled, popis 40 s vlasnicima, val 1 pregled, dijagnoza crvenih 3845, 3838, 3843, … |
| D8 | 30.12.2026. do 2.1.2027. konsolidacija: V1 upis, V2 dokazni PR pregled, popis 40 s vlasnicima, val 1 pregled, dijagnoza crvenih 3845, 3838, 3843, … |
| E2E | 11.1. do 12.1. staging E2E, povrat podataka, mobilni tok, pristupačnost, zatvaranje crvenih ili zapis blokade. |
| FAK-14 | 3.1. do 5.1. pouzdanost jezgre: OS-1, V5, FAK-14-SRV, očuvanje rada, R-194 i R-203, val 2 i val 3 pregled. |
| NF1 | 21 · WEB-NUZ-NF1 obavijesti, rok, pokušaji upisa, normalizacija koda, odbijena prijava · S07, S10 · 10.1. · E2E student-nuzno-nf1 prolazi na … |
| OS-1 | 3.1. do 5.1. pouzdanost jezgre: OS-1, V5, FAK-14-SRV, očuvanje rada, R-194 i R-203, val 2 i val 3 pregled. |
| P0 | Kriterij prolaza u petak 15.1.2027.: aktualan ci-ok na zamrznutoj kombinaciji, V1 i V2 formalno zatvoreni, A01 do A10 deset od deset na stvarnom … |
| P-1 | 30 · P-1 podrijetlo teksta, regresijska potvrda · S12, S10 · 11.1. · Regresijski test prolazi, tekst u docs/plan/P-1.md i dalje vrijedi · Ranija … |
| R-61 | 6.1. do 7.1. tok A01 do A06 na aktualnom stogu, R-73 i R-61, poruke predaje, val 4 pregled. |
| R-73 | 6.1. do 7.1. tok A01 do A06 na aktualnom stogu, R-73 i R-61, poruke predaje, val 4 pregled. |
| R-194 | 3.1. do 5.1. pouzdanost jezgre: OS-1, V5, FAK-14-SRV, očuvanje rada, R-194 i R-203, val 2 i val 3 pregled. |
| R-203 | 3.1. do 5.1. pouzdanost jezgre: OS-1, V5, FAK-14-SRV, očuvanje rada, R-194 i R-203, val 2 i val 3 pregled. |
| S01 | Sesije: S01 orkestracija i red, S02 vizualni editor i mobilno, S03 jezgra editora, S04 server, API i identiteti, S05 podaci, revizije i oporavak, S06 … |
| S02 | Sesije: S01 orkestracija i red, S02 vizualni editor i mobilno, S03 jezgra editora, S04 server, API i identiteti, S05 podaci, revizije i oporavak, S06 … |
| S03 | Sesije: S01 orkestracija i red, S02 vizualni editor i mobilno, S03 jezgra editora, S04 server, API i identiteti, S05 podaci, revizije i oporavak, S06 … |
| S04 | Sesije: S01 orkestracija i red, S02 vizualni editor i mobilno, S03 jezgra editora, S04 server, API i identiteti, S05 podaci, revizije i oporavak, S06 … |
| S05 | Sesije: S01 orkestracija i red, S02 vizualni editor i mobilno, S03 jezgra editora, S04 server, API i identiteti, S05 podaci, revizije i oporavak, S06 … |
| S06 | Sesije: S01 orkestracija i red, S02 vizualni editor i mobilno, S03 jezgra editora, S04 server, API i identiteti, S05 podaci, revizije i oporavak, S06 … |
| S07 | Sesije: S01 orkestracija i red, S02 vizualni editor i mobilno, S03 jezgra editora, S04 server, API i identiteti, S05 podaci, revizije i oporavak, S06 … |
| S08 | Sesije: S01 orkestracija i red, S02 vizualni editor i mobilno, S03 jezgra editora, S04 server, API i identiteti, S05 podaci, revizije i oporavak, S06 … |
| S09 | Sesije: S01 orkestracija i red, S02 vizualni editor i mobilno, S03 jezgra editora, S04 server, API i identiteti, S05 podaci, revizije i oporavak, S06 … |
| S10 | Sesije: S01 orkestracija i red, S02 vizualni editor i mobilno, S03 jezgra editora, S04 server, API i identiteti, S05 podaci, revizije i oporavak, S06 … |
| S11 | Sesije: S01 orkestracija i red, S02 vizualni editor i mobilno, S03 jezgra editora, S04 server, API i identiteti, S05 podaci, revizije i oporavak, S06 … |
| S12 | Sesije: S01 orkestracija i red, S02 vizualni editor i mobilno, S03 jezgra editora, S04 server, API i identiteti, S05 podaci, revizije i oporavak, S06 … |
| V1 | 30.12.2026. do 2.1.2027. konsolidacija: V1 upis, V2 dokazni PR pregled, popis 40 s vlasnicima, val 1 pregled, dijagnoza crvenih 3845, 3838, 3843, … |
| V2 | 30.12.2026. do 2.1.2027. konsolidacija: V1 upis, V2 dokazni PR pregled, popis 40 s vlasnicima, val 1 pregled, dijagnoza crvenih 3845, 3838, 3843, … |
| V4 | 14 · V5 novi radovi i V4/V5 kompatibilnost · S03, S04 · 5.1. · Novi rad nastaje u V5, stari radovi i predaje nepromijenjeni · Oštećenje starih … |
| V5 | 3.1. do 5.1. pouzdanost jezgre: OS-1, V5, FAK-14-SRV, očuvanje rada, R-194 i R-203, val 2 i val 3 pregled. |
| VS-1 | Stanje na početku, 29.12.2026.: potvrđeno ili osnovni prolaz 6 od 40, kod u mainu bez staging potvrde 8, zeleni PR-ovi čekaju pregled 5 grupa, … |

### Provjere A01–A10 na stvarnom stogu

Izvor: `docs/plan/FAZA3-A01-A10.md`.

Poglavlja izvora: Uvod; Tablica A01–A10; Popravci i dodatni zadaci; Što je ostalo otvoreno.

| Oznaka | Redak iz izvora |
| --- | --- |
| A01 | A01 · Korisnik s početne adrese preko Preloadera stiže na pravu aplikaciju. · PROLAZ / PROLAZ. Lokalno 24/24 (c.7107314928). · VS-1, koraci do 1.12 … |
| A02 | A02 · Administrator ustanove postavlja kolegij i nastavnika (provisioning). · PROLAZ / PROLAZ · INT-05 (c.7110879950); A02/A03 lokalno PROLAZ i kroz … |
| A03 | A03 · Prijava preko lažnog OIDC-a, koji postoji samo lokalno i u CI-ju, radi za sve uloge. · PROLAZ / PROLAZ · VS-1 i svi sistemski testovi … |
| A04 | A04 · Svaka uloga nakon prijave dobiva svoj početni zaslon. · PROLAZ / PROLAZ. U prvoj tablici lokalno je prošao samo INT-05 (c.7108913164). · … |
| A05 | A05 · Student piše u editoru, a poslužitelj potvrđuje spremanje. · PROLAZ / PROLAZ · WEB-14 ×3, WEB-15 ×2, axe ×2, INT-03 (c.7110879950) · WEB 538: … |
| A06 | A06 · Nakon ponovnog pokretanja servera i u svježem pregledniku vraćaju se isti documentId, revizija i hash. · PROLAZ (Linux) / PROLAZ (Windows, kroz … |
| A07 | A07 · Kad se izgubi odgovor ili radnik padne usred potpisa, nastaje točno jedna revizija i jedna potvrda. · PROLAZ / u c.7110879950 NEPROVEDENO … |
| A08 | A08 · Student predaje rad, a nastavnik ga vidi, pregledava i komentira. · PROLAZ / PROLAZ · INT-03, INT-04, INT-15 (c.7110879950) · INT-15-SRV (SRV … |
| A09 | A09 · Tuđi rad i druga ustanova odbijeni su kroz HTTP i kroz stvarnu ulogu u bazi (RLS). · PROLAZ / u c.7110879950 dio s INT-04 PROLAZ, a pgTAP dio … |
| A10 | A10 · Dvije kartice istog preglednika: nakon odjave u jednoj, druga ne vidi lokalni dnevnik ni scope prve. · PROLAZ / PROLAZ · INT-20 (c.7110879950) … |
| INT-01 | INT-01: lokalni stog jednom naredbom; |
| INT-02 | INT-02: VS-1; |
| INT-03 | stara baza s ostacima prijašnjih pokretanja: četiri ista odlomka iz ranijih INT-03, pa je lokator bio dvosmislen (c.7108913164); |
| INT-04 | INT-04: nastavnik i RLS; |
| INT-05 | INT-05: administrator; |
| INT-06 | INT-06; |
| INT-07 | INT-07: Preloader VS-2, usmjeravanje po uređaju; |
| INT-08 | INT-08 i INT-09: sistem.yml u WEB-u i Preloaderu; |
| INT-09 | INT-08 i INT-09: sistem.yml u WEB-u i Preloaderu; |
| INT-10 | INT-10; |
| INT-12 | INT-12: parseri nad ugovornim vektorima; |
| INT-15 | Tko je radio: lokalni graditelj na Danielovu odluku od 23. 11. 2026. („Možeš ti preuzimaš fazu 3 lokalno”, c.7105362824). Dok je provjera trajala, na … |
| INT-17 | INT-17: A06; |
| INT-18 | INT-18: A07; |
| INT-19 | INT-19: A09; |
| INT-20 | INT-20: A10; |
| INT-22 | Prije faze 3, 23. 11., graditelj je radio INT-22. Rezultat je završni nalaz c.7102492123. Iz njega su nastali zadaci za oblak (c.7103473278). To nije … |
| INT-23 | INT-23 (reprodukcija v3) · WEB 536 · Spojen, fa3e05ce |
| INT-24 | INT-24 (vidljiva oznaka fusnote) · WEB 535 · Spojen |
| INT-25 | INT-25 (fusnota u kopiranom tekstu) · WEB 534 · Spojen |
| INT-26 | INT-26 (uživo za v3) · WEB 537 · Spojen, 1cc96465 |
| INT-27 | INT-27 (lažni server navodi sve verzije) · SRV 657 · Spojen, 2f1c37f0 (c.7104067837) |
| LOK-2 | LOK-2: pnpm sve u Preloaderu; |
| PG16 | lokalno: Windows 10, pnpm sve, produkcijski build fronta, nova čista baza na zasebnom PG16 klasteru :5433, stara baza netaknuta. Rezultat: pnpm … |
| SRV-1 | LOK-SRV-1; |
| V3 | LOK-SRV-V3 (lažni server daje rad sheme 3) · SRV 654 · Spojen, e54f3a8d (c.7102234410) |
| VS-1 | INT-02: VS-1; |
| VS-2 | INT-07: Preloader VS-2, usmjeravanje po uređaju; |
| WEB-1 | LOK-WEB-1 do LOK-WEB-7, LOK-WEB-9 i LOK-WEB-20 do LOK-WEB-26. |
| WEB-7 | LOK-WEB-1 do LOK-WEB-7, LOK-WEB-9 i LOK-WEB-20 do LOK-WEB-26. |
| WEB-8 | LOK-WEB-8: /ustanova, /ustanova/korisnici i /ustanova/kolegiji bez API poziva. |
| WEB-9 | LOK-WEB-1 do LOK-WEB-7, LOK-WEB-9 i LOK-WEB-20 do LOK-WEB-26. |
| WEB-14 | A05 · Student piše u editoru, a poslužitelj potvrđuje spremanje. · PROLAZ / PROLAZ · WEB-14 ×3, WEB-15 ×2, axe ×2, INT-03 (c.7110879950) · WEB 538: … |
| WEB-15 | run 45213564111: potvrda WEB-15 na Linuxu (c.7107314928); |
| WEB-20 | LOK-WEB-1 do LOK-WEB-7, LOK-WEB-9 i LOK-WEB-20 do LOK-WEB-26. |
| WEB-26 | LOK-WEB-1 do LOK-WEB-7, LOK-WEB-9 i LOK-WEB-20 do LOK-WEB-26. |

### Valovi F4, poslužitelj

Izvor: `docs/plan/valovi-f4-srv.md`.

Poglavlja izvora: 1. Sažetak; 2. Zajedničke datoteke i vlasništvo po valu; 3. Verzija API-ja i migracije; 4. Val 1 (20 zadataka, bez migracije); 5. Val 2 (9 zadataka, migracije); 6. Val 3 (ovisi o valu 2 ili o odluci); 7. Nije posao SRV pisca; 8. ZA LAB: polja koja WEB treba po novoj ruti ili polju; 9. Za Daniela (popis, bez odluka).

| Oznaka | Redak iz izvora |
| --- | --- |
| A1 | A1-AUTOTIPKAC-ZASTAVICA · zadržano · čeka Danielovu odluku C14 |
| B1 | 8 · F4-EDI-R05-SRV · Spojeno u tri koraka: B1 SRV988 (zapis razrješenja), B2 SRV1000 (replay vraća resolutions, ugovor 1.193.0), B3 SRV1002 (commit … |
| B2 | 8 · F4-EDI-R05-SRV · Spojeno u tri koraka: B1 SRV988 (zapis razrješenja), B2 SRV1000 (replay vraća resolutions, ugovor 1.193.0), B3 SRV1002 (commit … |
| B3 | 8 · F4-EDI-R05-SRV · Spojeno u tri koraka: B1 SRV988 (zapis razrješenja), B2 SRV1000 (replay vraća resolutions, ugovor 1.193.0), B3 SRV1002 (commit … |
| C14 | Odluke koje drže val 3: v4 u pilotu (R03), OP-V22-1 / PG-10 (R08), D-30 (R12), C14 (A1). |
| D-30 | Odluke koje drže val 3: v4 u pilotu (R03), OP-V22-1 / PG-10 (R08), D-30 (R12), C14 (A1). |
| D-239 | F4-NAS-R17-SRV · — · zatvoreno bez koda (odluka D-239, 26. 11.) |
| F2 | NAC-F3-1000 · — · ovisi o NAC-F2-OPT; pokretanje izvan lokalnog stroja traži novu Danielovu riječ |
| F3 | Vanjske radnje: objava paketa @ductura/contracts 3.x (PM1-R11), računi za OneDrive, SharePoint i Google Drive (PM2-R21), pokretanje NAC-F3-1000 izvan … |
| F4 | F4-V13-R04-SRV · e2e studentske polovice vala 13 (stvori, sinkroniziraj, predaj, izvezi) · val 2 1, val 1 14 |
| INT-32 | 1 · SRV-ZADATAK-422-PARSE · Gotovo bez koda: zatvorio ga je SRV717 (INT-32). Pitanje za WEB (documentKind: "text" uz workKind: "spreadsheet") ide u … |
| M8 | F4-PM2-R21-SRV · čitanje verzija iz OneDrivea, SharePointa i Google Drivea (M8.11) · vanjski računi i OAuth klijenti (Daniel) |
| M10 | F4-PM2-R12 · brisanje po roku za klase podataka (M10.2) · potvrda D-30 |
| OPE-03 | 19 · Provjera i zatvaranje B · F4-OPE-R06 (institution.admin-actions.get postoji; uvoz popisa u dnevniku čeka OPE-03), F4-PM1-R04-SRV … |
| PG-10 | Odluke koje drže val 3: v4 u pilotu (R03), OP-V22-1 / PG-10 (R08), D-30 (R12), C14 (A1). |
| PM1 | Vanjske radnje: objava paketa @ductura/contracts 3.x (PM1-R11), računi za OneDrive, SharePoint i Google Drive (PM2-R21), pokretanje NAC-F3-1000 izvan … |
| PM2 | ODOBRENO za val 1 9 (1.1 (3), migracija javne provjere po kodu) i val 1 17 (F4-PM2-R01B, slika). |
| R01 | 17 · F4-PM2-R01B (PR otvoren) · nema; zaseban proces radnika · — · da (promjena slike, oblačni pregled) · F4-PM2-R01 |
| R01B | ODOBRENO za val 1 9 (1.1 (3), migracija javne provjere po kodu) i val 1 17 (F4-PM2-R01B, slika). |
| R02 | 14 · F4-V13-R02 · nema; rekonstrukcija predaje za slajdove (slidesStepReplayer) · — (server/evidence/) · ne · — |
| R03 | Odluke koje drže val 3: v4 u pilotu (R03), OP-V22-1 / PG-10 (R08), D-30 (R12), C14 (A1). |
| R04 | 19 · Provjera i zatvaranje B · F4-OPE-R06 (institution.admin-actions.get postoji; uvoz popisa u dnevniku čeka OPE-03), F4-PM1-R04-SRV … |
| R05 | F4-EDI-R05-SRV: novi ishod commita na kritičnom putu evidencije. |
| R06 | 19 · Provjera i zatvaranje B · F4-OPE-R06 (institution.admin-actions.get postoji; uvoz popisa u dnevniku čeka OPE-03), F4-PM1-R04-SRV … |
| R08 | Odluke koje drže val 3: v4 u pilotu (R03), OP-V22-1 / PG-10 (R08), D-30 (R12), C14 (A1). |
| R11 | Vanjske radnje: objava paketa @ductura/contracts 3.x (PM1-R11), računi za OneDrive, SharePoint i Google Drive (PM2-R21), pokretanje NAC-F3-1000 izvan … |
| R12 | Odluke koje drže val 3: v4 u pilotu (R03), OP-V22-1 / PG-10 (R08), D-30 (R12), C14 (A1). |
| R14 | 8 · F4-NAS-R14-SRV · teacher.deadline-extensions.get već vraća existingSubmissionsUnchanged samo nakon POST-a. Treba neobavezno existingSubmission?: … |
| R17 | F4-NAS-R17-SRV · — · zatvoreno bez koda (odluka D-239, 26. 11.) |
| R18 | 16 · F4-PM2-R18 · nema; tragovi iz PDF-a i ODT-a pri uvozu · — (server/import/) · ne · — |
| R21 | Vanjske radnje: objava paketa @ductura/contracts 3.x (PM1-R11), računi za OneDrive, SharePoint i Google Drive (PM2-R21), pokretanje NAC-F3-1000 izvan … |
| RUTE-1 | 11 · 1.1 (1) · nema u SRV-u; izvadak student.submission-confirmation-code.get u WEB (IZV-RUTE-1) · WEB repo · ne · — |
| SRV2 | 6 · F4-PRE-R02-SRV2 (PR otvoren, dio A) · snimka razgovora (declaration.conversation_snapshot), save_statement v2 i prilozi · novo neobavezno polje … |
| V13 | 6 · F4-V13-R05 · live.document.get GET: novo polje documentKind: 'text' \ · 'slides' \ · 'spreadsheet' (neobavezno) · live.ts · ne · — |
| V14 | 1 · F4-V13-R01 + F4-V14-R01 (zajedno) · nova definicija app.open_student_work (CREATE OR REPLACE u novoj migraciji) s revizijom nula za slides i … |
| V18 | 15 · F4-V18-22-R05 · nema; readParts u createWorkTeamStore, zapis provenance-share · — · ne · — |
| V22 | Odluke koje drže val 3: v4 u pilotu (R03), OP-V22-1 / PG-10 (R08), D-30 (R12), C14 (A1). |
| VS-1 | 2 · SRV-CI-VS1-PORT · nema; port VS-1 stoga u CI-ju · — (scripts/stack/, scripts/ci/) · ne (CI se ne slabi) · — |
| VS1 | 2 · SRV-CI-VS1-PORT · nema; port VS-1 stoga u CI-ju · — (scripts/stack/, scripts/ci/) · ne (CI se ne slabi) · — |
| WEB934 | 18b · F4-STU-R02 isPractice · Polje je u ugovoru i bazi, ali ga student.assignments.get namjerno izostavlja, jer ga klijenti 2.9.1 odbijaju … |

### Valovi F4, web

Izvor: `docs/plan/valovi-f4-web.md`.

Poglavlja izvora: 1. Sažetak; 2. Pravila valova; 3. Zajedničke datoteke i vlasnici; 4. Sistemski e2e (e2e/sistem); 5. Valovi; 6. Nalazi i nesklad; 7. Izvan valova (19 zadataka); 8. Za Daniela; 9. Što nisam provjerio.

| Oznaka | Redak iz izvora |
| --- | --- |
| C13 | NF5-Q4-RITAM-PREGLED · Zadržano (anketa C13): ne prije 15. 1. 2027. |
| E2E | F4-EDI-R13, F4-OPE-R02, F4-V18-22-R04, WEB-E2E-OTPORNOST, REGRESIJA-BAZE-WEB · Zatvoreno ili spojeno po 2060 (R04 se zatvara spajanjem 914) |
| F4 | F4-PM1-R07 · putanje: F4-NAS-R20-RUTA (1046) · Nema zajedničkih datoteka; nepotrebno |
| INT-02 | vs1-prijava-spremi-osvjezi (INT-02) · tekstno polje „Tekst rada”, oznaka spremanja · 1031, 1025, 1033, 1038, PM2-R14, PM2-R15, EDI-R07 (nisko) |
| INT-03 | 1. 1037 ruši INT-03. Skriva otisak SHA-256 na zaslonu potvrde, a zavrsna-predaja-studenta.sistem.ts traži taj otisak u grupama po 4 prije i nakon … |
| INT-04 | zavrsni-pregled-nastavnika (INT-04) · „Brz put”, poveznica na studenta, „Otvori rad”, regija „Sažetak procesa”, obrazac „Novi komentar”, regija … |
| INT-05 | tok-administrator-ustanove (INT-05) · obrazac na /ustanova/kolegiji · NASLOVI-SVE. Nijedan drugi zadatak u valovima ne dira tu stranicu. |
| INT-13 | editor-val1 (INT-13) · alatna traka „Oblikovanje teksta”, svaki gumb trake, axe na 1250 i 400 px · 1031, 1025, 1033, 1038 |
| INT-34 | INT-34, INT-35 · Provjere na stvarnom stogu bez koda; ne dijele datoteke s valovima |
| INT-35 | INT-34, INT-35 · Provjere na stvarnom stogu bez koda; ne dijele datoteke s valovima |
| M9 | F4-PM2-R09 · Odgođeno: primjena AI prijedloga (M9.6) dolazi nakon F4 |
| N14 | 14 · WEB-DIZ-B-N14 · 1032 · H/teacher/interview/, H/teacher/work/pages.tsx, moguće routes.ts · Rute postoje · pages.tsx, routes.ts (čekaju PM2-R04, … |
| NF5 | NF5-Q4-RITAM-PREGLED · Zadržano (anketa C13): ne prije 15. 1. 2027. |
| NF7 | 4. OPE-R05 i WEB-NF7-UVOZ (OA-10) su isti posao: uvoz popisa iz CSV-a uz pregled prije potvrde, ista mapa H/admin/isvu/. UVOZ čeka primjer izvoza od … |
| OA-10 | 4. OPE-R05 i WEB-NF7-UVOZ (OA-10) su isti posao: uvoz popisa iz CSV-a uz pregled prije potvrde, ista mapa H/admin/isvu/. UVOZ čeka primjer izvoza od … |
| PG-10 | F4-V18-22-R08 · Zatvoreno odlukom PG-10: nema izvoza u ISVU. U routes.ts ostaje „pending” stranica isvu-ocjene; orkestrator odlučuje hoće li se … |
| PM1 | 6. Zastarjele blokade u 2060. Zadržani zadaci PM2-R03, PRE-R01, PM1-R04, V14-R02, V14-R04 i V14-R05 čekaju „preklapanje s V13/V14” ili „isto kao … |
| PM2 | 6. Zastarjele blokade u 2060. Zadržani zadaci PM2-R03, PRE-R01, PM1-R04, V14-R02, V14-R04 i V14-R05 čekaju „preklapanje s V13/V14” ili „isto kao … |
| Q4 | NF5-Q4-RITAM-PREGLED · Zadržano (anketa C13): ne prije 15. 1. 2027. |
| Q-6 | 6 · F4-EDI-R20 · 911 · H/editor/comments/{CommentsPanel.tsx,messages.hr.ts,step.dom.test.ts} · Vrste komentara traže ugovor (Q-6); lažni podaci da · … |
| R01 | 6. Zastarjele blokade u 2060. Zadržani zadaci PM2-R03, PRE-R01, PM1-R04, V14-R02, V14-R04 i V14-R05 čekaju „preklapanje s V13/V14” ili „isto kao … |
| R02 | 6. Zastarjele blokade u 2060. Zadržani zadaci PM2-R03, PRE-R01, PM1-R04, V14-R02, V14-R04 i V14-R05 čekaju „preklapanje s V13/V14” ili „isto kao … |
| R03 | 6. Zastarjele blokade u 2060. Zadržani zadaci PM2-R03, PRE-R01, PM1-R04, V14-R02, V14-R04 i V14-R05 čekaju „preklapanje s V13/V14” ili „isto kao … |
| R04 | 6. Zastarjele blokade u 2060. Zadržani zadaci PM2-R03, PRE-R01, PM1-R04, V14-R02, V14-R04 i V14-R05 čekaju „preklapanje s V13/V14” ili „isto kao … |
| R05 | 4. OPE-R05 i WEB-NF7-UVOZ (OA-10) su isti posao: uvoz popisa iz CSV-a uz pregled prije potvrde, ista mapa H/admin/isvu/. UVOZ čeka primjer izvoza od … |
| R06 | Redoslijed spajanja: 957, 1045, mali PR-ovi (1034, 1050, 1038, 911, 914), dizajnerski PR-ovi (1021, 1027, 1029, 1030, 1026, 1028, 1032, 1033, 1025), … |
| R07 | 8. Okidanje sistem: u Valu 1 ga okidaju 911, 957, 1025, 1033, 1038 i 1050 (mapa host/editor/); u Valu 2 PM2-R14, PM2-R15, MEN-R09 klijent i EDI-R07. … |
| R08 | src/client/migration-contracts.generated.json, migration-contract-types.generated.ts, migration-contract-vectors.generated.json (izvadak) · 1045 i … |
| R09 | 8. Okidanje sistem: u Valu 1 ga okidaju 911, 957, 1025, 1033, 1038 i 1050 (mapa host/editor/); u Valu 2 PM2-R14, PM2-R15, MEN-R09 klijent i EDI-R07. … |
| R10 | k4-puni-tok (PM2-R10) · „Kod kolegija”, „Upiši”, kvačica „Pročitao/la sam obavijest”, „Potvrdi i otvori editor”, „Započni rad”, „Otvori editor”, … |
| R11 | package.json (korijen, packages/app, src/client) · nitko · Nijedan zadatak ne treba novu ovisnost. Podizanje @ductura/contracts 3.x (PM1-R11) je … |
| R12B | F4-PM1-R12B · Čeka prijelaz studentskog dokaznog puta na v4 (kritičan put, ODOBRENO) |
| R13 | 15 · F4-MEN-R09, klijent · — · H/editor/right/{MentorMount.tsx,mentor-mount.ts,messages.hr.ts} · working-style.get/put iz izvatka 1045 · … |
| R14 | 6. Zastarjele blokade u 2060. Zadržani zadaci PM2-R03, PRE-R01, PM1-R04, V14-R02, V14-R04 i V14-R05 čekaju „preklapanje s V13/V14” ili „isto kao … |
| R15 | 6. Zastarjele blokade u 2060. Zadržani zadaci PM2-R03, PRE-R01, PM1-R04, V14-R02, V14-R04 i V14-R05 čekaju „preklapanje s V13/V14” ili „isto kao … |
| R16 | 6. Zastarjele blokade u 2060. Zadržani zadaci PM2-R03, PRE-R01, PM1-R04, V14-R02, V14-R04 i V14-R05 čekaju „preklapanje s V13/V14” ili „isto kao … |
| R19 | 5 · WEB-PM2-R19-PLANER-MONTAZA · 1038 · H/editor/left/LeftSectionsHost.tsx, work-planner-mount.test.ts · Bez nove rute; lažni podaci da · Nema · … |
| R20 | 6 · F4-EDI-R20 · 911 · H/editor/comments/{CommentsPanel.tsx,messages.hr.ts,step.dom.test.ts} · Vrste komentara traže ugovor (Q-6); lažni podaci da · … |
| R21 | F4-PM2-R21 · Odgođeno nakon pilota (OAuth Microsoft i Google) |
| S02 | 8 · WEB-DIZ-S02-S05 · 1021 · H/student/{courses,enrol,home}/, H/student/enrollment.tsx · Rute postoje; lažni podaci da · CoursesPages.tsx (čeka 1047) … |
| S05 | 8 · WEB-DIZ-S02-S05 · 1021 · H/student/{courses,enrol,home}/, H/student/enrollment.tsx · Rute postoje; lažni podaci da · CoursesPages.tsx (čeka 1047) … |
| S08 | src/client/migration-contracts.generated.json, migration-contract-types.generated.ts, migration-contract-vectors.generated.json (izvadak) · 1045 i … |
| SHA-256 | 1. 1037 ruši INT-03. Skriva otisak SHA-256 na zaslonu potvrde, a zavrsna-predaja-studenta.sistem.ts traži taj otisak u grupama po 4 prije i nakon … |
| V2 | src/client/migration-contracts.generated.json, migration-contract-types.generated.ts, migration-contract-vectors.generated.json (izvadak) · 1045 i … |
| V13 | 6. Zastarjele blokade u 2060. Zadržani zadaci PM2-R03, PRE-R01, PM1-R04, V14-R02, V14-R04 i V14-R05 čekaju „preklapanje s V13/V14” ili „isto kao … |
| V14 | 6. Zastarjele blokade u 2060. Zadržani zadaci PM2-R03, PRE-R01, PM1-R04, V14-R02, V14-R04 i V14-R05 čekaju „preklapanje s V13/V14” ili „isto kao … |
| V15 | 4 · WEB-DIZ-B-V15-V16 · 1035 · H/analysis/, H/thesis/, H/admin/thesis-overview/, packages/app/e2e/val16-razlika.spec.ts · Rute postoje · … |
| V16 | 4 · WEB-DIZ-B-V15-V16 · 1035 · H/analysis/, H/thesis/, H/admin/thesis-overview/, packages/app/e2e/val16-razlika.spec.ts · Rute postoje · … |
| V17 | k4-puni-tok (PM2-R10) · „Kod kolegija”, „Upiši”, kvačica „Pročitao/la sam obavijest”, „Potvrdi i otvori editor”, „Započni rad”, „Otvori editor”, … |
| V18 | 7 · F4-V18-22-R04-MW · 914 · src/middleware.ts, src/lib/security/middleware-matcher.test.ts · Bez SRV-a; zaglavlja provjeriti curlom na next start · … |
| V19 | 11 · WEB-DIZ-B-V19 · 1030 · H/student/{peer-review,practice-journal,work-team}/ i dr. (49 datoteka) · Rute postoje · Nema · Ne |
| V20 | 16 · WEB-DIZ-B-V20 · 1025 · H/editor/{reading-mode,reading-settings}/ · Bez SRV-a · Nema · Okida sistem; traka INT-13 |
| V21 | 15 · WEB-DIZ-B-V21 · 1033 · H/editor/{areas/skeleton,code-block,code-run,formula,rules}/ · Rute postoje · Nema · Okida sistem; traka INT-13 |
| V22 | 9 · WEB-DIZ-B-V22 · 1027 · H/admin/isvu/{IsvuPage.tsx,IsvuRoute.tsx,messages.hr.ts} · Rute postoje · Nema (OPE-R05 čeka) · Ne |

### Konfiguracija probnog okruženja

Izvor: `docs/plan/STAGING-KONFIG.md`.

Poglavlja izvora: Odluke na kojima se temelji; Adrese; Institution_server (Render); Institution_front_web_chrome (Vercel); Preloader (Vercel); Aplication_server; AI pomoćnik; Podaci; Što radi Daniel (D3); Što ovaj dokument ne radi.

| Oznaka | Redak iz izvora |
| --- | --- |
| A01 | Potpis dokaza rada na stagingu radi preko AWS KMS-a (D-71): varijable DUCTUS_KMS_PROVIDER, DUCTUS_KMS_KEY_ID, DUCTUS_KMS_REGION, AWS_ACCESS_KEY_ID i … |
| A10 | Potpis dokaza rada na stagingu radi preko AWS KMS-a (D-71): varijable DUCTUS_KMS_PROVIDER, DUCTUS_KMS_KEY_ID, DUCTUS_KMS_REGION, AWS_ACCESS_KEY_ID i … |
| C16 | Na stagingu ostaje isključen (ai_disabled). Pružatelj je OpenAI (Q-10, D-316 od 26. 11. 2026.); za prave studente ostaje isključen do pravnog … |
| D1 | D1 · Jedna domena ductura.org s podputanjama (/, /c/, /api/v1/), §1c · Staging je također jedno podrijetlo s istim podputanjama. Jedan kolačić … |
| D2 | D2 · Render + Vercel preview, samo izmišljeni podaci, zasebna baza · Server i baze na Renderu, frontovi na Vercelu. Baze staginga su zasebne, nikad … |
| D3 | D3 · Račune i tajne otvara Daniel · Orkestrator piše samo imena varijabli i rezervirana mjesta. |
| D7 | Samo izmišljeni podaci (D2, D7). Nikad kopija produkcije. |
| D-09 | DUCTUS_AUTH_PROVIDER · fake-oidc sada (opcija B, uz DUCTURA_DEPLOYMENT=staging); aai-eduhr kad Srce odobri (opcija A) · u produkciji se lažni … |
| D-71 | Potpis dokaza rada na stagingu radi preko AWS KMS-a (D-71): varijable DUCTUS_KMS_PROVIDER, DUCTUS_KMS_KEY_ID, DUCTUS_KMS_REGION, AWS_ACCESS_KEY_ID i … |
| D-316 | Na stagingu ostaje isključen (ai_disabled). Pružatelj je OpenAI (Q-10, D-316 od 26. 11. 2026.); za prave studente ostaje isključen do pravnog … |
| F4 | Dopuna 23. 11. 2026. (odluka Daniel): staging se diže s migracijskih grana, prije F4. Stvarna imena: Render servis ductura-institution-server-staging … |
| Q-10 | Na stagingu ostaje isključen (ai_disabled). Pružatelj je OpenAI (Q-10, D-316 od 26. 11. 2026.); za prave studente ostaje isključen do pravnog … |
| S3 | 1. Otvara račune: Render, Vercel, pružatelj S3, testna registracija AAI@EduHr. |
| V2 | Zadatak: P-STAGING (PLAN-MIGRACIJE.md, „Faze nakon V2”). Proba je 22. 2. 2027. |
| WEB-02 | INSTITUTION_SERVER_URL · <RENDER_SERVICE_URL · kamo Next prosljeđuje /api/v1/ (WEB-02) |

### Produkcijska infrastruktura

Izvor: `docs/plan/PRODUKCIJA-INFRA.md`.

Poglavlja izvora: 1. Sažetak i cilj; 2. Komponente; 3. Baze: sigurnosne kopije i povrat u točku (PITR); 4. Trošak; 5. Redoslijed postavljanja; 6. Blokade i otvorena pitanja; 7. Razlike staging i produkcija.

| Oznaka | Redak iz izvora |
| --- | --- |
| D-08 | Produkcija je jedna javna instanca Ducture na (adresa) front na Vercelu, server i baze na Renderu (Frankfurt), pohrana dokaza i potpisni ključ na … |
| D-09 | AAI@EduHr · registracija OIDC klijenta kod Srca/FPZG-a · n/a · Jedini način prijave u produkciji (D-09, DEPLOY.md). DUCTUS_AUTH_PROVIDER=aai-eduhr |
| D-30 | D-30 rokovi čuvanja · FPZG · PRIJEDLOG (PLAN-MIGRACIJE.md, privacy/08). Bez toga bez Object Locka i lifecycle pravila za obrisano/stare verzije su … |
| D-102 | 9. Ključ potpisa u registar (STAGING.md): javni ključ iz KMS-a upisuje se u evidence.signing_key evidencijske domene ustanove; domena i spremnik … |
| D-305 | D-305 operater · vlasnik · tko pokreće operaterske postupke; do odluke vlasnik (PRVI-ADMINISTRATOR.md) |
| M6 | E-pošta · Zoho Mail, 1 sandučić s aliasima (odjeljak 2.1) · Zoho EU · V-0: MX, SPF, DKIM i DMARC (p=none) postoje. Aplikacija danas ne šalje e-poštu … |
| M11 | 13. Praćenje i uzbune. Render obavijesti o neuspjelom deployu i padu; vanjski uptime na /api/v1/ready (novi podizvršitelj traži DPA, … |
| P04 | Preporuka: 0.5c-1g za obje baze, radni prostor Pro radi 7 dana PITR-a. Plan 0.1c-256mb tehnički ima PITR, ali ga se ne koristi (odluka vlasnika). … |
| R-4 | 2. Domena i DNS (vlasnik). ductura.org na Cloudflareu; MX, SPF, DKIM i DMARC (p=none) postavljeni su 29. 11. 2026. (odjeljak 2.1); ostaje prijelaz … |
| R-6 | 9. Ključ potpisa u registar (STAGING.md): javni ključ iz KMS-a upisuje se u evidence.signing_key evidencijske domene ustanove; domena i spremnik … |
| S3 | S3 · jedan spremnik po ustanovi (D-102), versioning, lifecycle, bez Object Locka, blokiran javni pristup · eu-central-1 · Domena pohrane u … |
| V-0 | 2. Domena i DNS (vlasnik). ductura.org na Cloudflareu; MX, SPF, DKIM i DMARC (p=none) postavljeni su 29. 11. 2026. (odjeljak 2.1); ostaje prijelaz … |
| V-6 | Preporuka: 0.5c-1g za obje baze, radni prostor Pro radi 7 dana PITR-a. Plan 0.1c-256mb tehnički ima PITR, ali ga se ne koristi (odluka vlasnika). … |

### Proba povrata baze i rollbacka

Izvor: `docs/plan/POGON-PROBA-POVRATA.md`.

Poglavlja izvora: Zašto; Faza L: lokalno, prije staginga; Faza S: staging (nakon P-STAGING); Faza M: mjesečno; Predloženi zadaci (otvara orkestrator nakon F4); Odluke koje čekaju Daniela.

| Oznaka | Redak iz izvora |
| --- | --- |
| D-08 | POGON-POVRAT-STG · Graditelj + Daniel · P-STAGING, S1, D-08 (za S2b) · S2, S2b, S3 i S4 |
| D-69 | Nakon prve uspješne S2 i S2b proba se ponavlja jednom mjesečno, kako §4.7 traži: povrat i baze i bucketa u privremeno okruženje, L2b i ductus verify … |
| DAN-889 | DAN-889 (PLAN-MIGRACIJE, „Pilot, operacije”) · traži povrat u čisti stog, mjerenje vremena i istu sintetičku reviziju |
| DOC-4 | DOC-4.7-RENDER · pisac (dokumenti) · S1 · Uskladiti §4.7 s odlukom o hostingu od 26. 11. |
| F4 | Predloženi zadaci (otvara orkestrator nakon F4) |
| L1 | L1. Povrat baze |
| L2 | 3. Ponoviti L2, L2b i L3. |
| L3 | 3. Ponoviti L2, L2b i L3. |
| L4 | Zatim provjera iz L4. |
| L5 | Ako lokalno nema pohrane objekata, L5 se lokalno bilježi kao NEPROVEDENO; povrat bucketa svejedno je obavezan u fazi S (S2b). |
| M10 | M10.Z2, stvarna proba · nije izvršena: traži staging i račune |
| M11 | scripts/operations/restore-drill (SRV, M11.2-P04) · provjera vraćene baze i bucketa nad izvozom; provjerena samo testovima nad izmišljenim podacima |
| P04 | scripts/operations/restore-drill (SRV, M11.2-P04) · provjera vraćene baze i bucketa nad izvozom; provjerena samo testovima nad izmišljenim podacima |
| R-8 | L2b. Niža revizija nakon povrata (R-8) |
| S1 | 1. Plan baze na Renderu i PITR (S1). |
| S-1A | server/backup (SRV) · prazno područje (S-1A-a), bez logike |
| S2 | S2. Proba povrata |
| S3 | S3. Rollback na stagingu |
| S4 | S4. Zapis |
| Z2 | M10.Z2, stvarna proba · nije izvršena: traži staging i račune |

### Prepoznavanje pisanja programom (prijedlog, poslije F4)

Izvor: `docs/plan/PISANJE-PROGRAMOM.md`.

Poglavlja izvora: 1. Cilj; 2. Granice koje plan poštuje; 3. Što postoji danas; 4. Signali; 5. Što se ne može prepoznati (iskreno); 6. Koraci (nakon F4); 7. Odluke (Daniel, 29. 11. 2026., prihvaćene preporuke iz odjeljka 13); 8. Pravila po signalu (razrada za WEB modul signals); 9. Nacrt ugovora input_signals (za Poslužitelja, kritično); 10. Tekstovi prikaza; 11. Testovi; 12. Nacrt DPIA (za D-260 t. 5); 13. Odbačeno i preporuke za odluke.

| Oznaka | Redak iz izvora |
| --- | --- |
| C-6 | 1. Ustav C-6. Nema automatskog zaključka o autorstvu: nema „ovo je pisao bot”, nema postotka AI-ja, nema rangiranja i nema oznake koja blokira … |
| D-260 | 6. Pravna provjera. Signali S5 i S8 diraju otisak preglednika, pa prije pilota idu u DPIA (D-260 t. 5). |
| F4 | 6. Koraci (nakon F4) |
| NF-5 | 4. Isti prikaz za studenta i nastavnika. Student vidi isto što i nastavnik (NF-5). |
| NF5 | Pregled nastavnika: „Sastav teksta” s „Što znači / Što ne znači” i „nije dokaz autorstva” (NF5-PG3). |
| O-1 | 1. Ustav C-6. Nema automatskog zaključka o autorstvu: nema „ovo je pisao bot”, nema postotka AI-ja, nema rangiranja i nema oznake koja blokira … |
| O-2 | O-2: probni rok. Odluka: da. U pilotu signale prvo vidi samo student, dok proba ne potvrdi pragove. Zatim ih vidi i nastavnik. |
| O-3 | 5. Prekidač nastavnika. Ritam se već može isključiti (PIL-P1-RITAM-PREKIDAC). Signali iz odjeljka 4 broje se uz podrijetlo, koje se ne isključuje. … |
| P1 | 5. Prekidač nastavnika. Ritam se već može isključiti (PIL-P1-RITAM-PREKIDAC). Signali iz odjeljka 4 broje se uz podrijetlo, koje se ne isključuje. … |
| PG3 | Pregled nastavnika: „Sastav teksta” s „Što znači / Što ne znači” i „nije dokaz autorstva” (NF5-PG3). |
| S1 | S1 · Tekst bez tipke · beforeinput insertText bez keydown u zadnjih ~50 ms i bez otvorenog sastavljanja (compositionstart) · diktiranje, zamjenske … |
| S2 | S2 · Izmjena mimo editora · ProseMirror primijeti promjenu na stranici kojoj nije prethodio događaj unosa (promatrač promjena, transakcija iz DOM-a … |
| S3 | S3 · Veliki umetak u jednom potezu · jedan insertText ili jedna transakcija dulja od praga (npr. 20 znakova), a nije lijepljenje · automatsko … |
| S4 | S4 · Strojni ritam · iz postojećih razmaka ritma: raspršenost razmaka u naletu ispod praga ili ponavljanje istog razmaka · vrlo brzi daktilografi; … |
| S5 | S5 · Lažne tipke · keydown bez keyup, prazan KeyboardEvent.code uz znak, tipka koja ne odgovara upisanom znaku po vrsti (slovo, broj, razmak), bez … |
| S6 | S6 · Automatizirani preglednik · navigator.webdriver === true · nijedna u stvarnoj upotrebi · „Preglednik je javio automatsko upravljanje” |
| S7 | S7 · Unos u pozadini · unos dok je document.visibilityState skriven ili prozor nema fokus (document.hasFocus() lažno) · čitač zaslona, vrlo rijetko · … |
| S8 | S8 · Strani elementi oko editora · promatrač promjena na roditeljima editora: element ili shadowRoot koji nije Ductura ubačen uz editor · Grammarly i … |

### Skripte, automatizacija i tokeni

Izvor: `docs/plan/PLAN-SKRIPTE-AUTOMATIZACIJA-TOKENI-2026-12-29.md`.

Poglavlja izvora: Pravilo; Skripte po području; Redoslijed gradnje; Mjerenje uštede; Što skripta ne radi.

| Oznaka | Redak iz izvora |
| --- | --- |
| C16 | red-duplikati.py · Nalazi preklapanja C16, C23, DPIA i slično · JSON zadataka · Popis parova · Nema dvostrukog rada · Lažni par, čovjek potvrđuje |
| C23 | red-duplikati.py · Nalazi preklapanja C16, C23, DPIA i slično · JSON zadataka · Popis parova · Nema dvostrukog rada · Lažni par, čovjek potvrđuje |
| E2E | e2e-izbor.mjs · Bira E2E testove po promijenjenim datotekama · Diff · Popis testova · Ne vrti se sve svaki put · Propušten test, noćni puni prolaz |
| P95 | performanse.mjs · Otvaranje i unos na velikom radu · Ogledni rad · Medijan i P95 · Brojke bez ručnog mjerenja · Uređaj mijenja brojku, zapisati uređaj |

### Tijek rada, skripte i modeli

Izvor: `docs/plan/WORKFLOW-SKRIPTE-MODELI-2026-12-29.md`.

Poglavlja izvora: 1. Glavno pravilo; 2. Modeli i efforti; 3. Životni ciklus zadatka; 4. Valovi bez datuma; 5. Skripte; 6. Redoslijed gradnje skripti; 7. Sesije i paralelnost; 8. Kvaliteta i sigurnost; 9. Mjerenje; 10. Što se ne automatizira; Zadatak; Pitanja na koja moraš odgovoriti; Kriteriji prijedloga; Izlaz.

| Oznaka | Redak iz izvora |
| --- | --- |
| A01 | 1, tehnička spremnost · A01 do A10, 40 stavki, editor jezgra, sigurnost, pravne narudžbe · Deset od deset na sintetičkoj ustanovi, ci-ok zelen, SHA … |
| A10 | 1, tehnička spremnost · A01 do A10, 40 stavki, editor jezgra, sigurnost, pravne narudžbe · Deset od deset na sintetičkoj ustanovi, ci-ok zelen, SHA … |
| C16 | Zadatak se zatvara tek kad dokaz prihvata iz operativnog reda postoji. red-status.py ažurira stanje iz dokaza, ne iz tvrdnje sesije. Preklapanja C16, … |
| C23 | Zadatak se zatvara tek kad dokaz prihvata iz operativnog reda postoji. red-status.py ažurira stanje iz dokaza, ne iz tvrdnje sesije. Preklapanja C16, … |
| E2E | Spojeno nije prihvaćeno. staging-sha.mjs zapisuje točan SHA weba i servera. dokaz-paket.py slaže isti oblik dokaza za svaki zadatak: zadatak, PR, SHA … |
| P0 | 1, tehnička spremnost · A01 do A10, 40 stavki, editor jezgra, sigurnost, pravne narudžbe · Deset od deset na sintetičkoj ustanovi, ci-ok zelen, SHA … |
| P95 | performanse.mjs · Otvaranje i unos na velikom radu · Medijan, P95, uređaj i verzija |

### Programski jezici

Izvor: `docs/plan/PROGRAMSKI-JEZICI-DUCTURA-2026-12-29.md`.

Poglavlja izvora: Kratka odluka; Kako čitati brzinu; Ocjene; Blood; Rust; Rattle; TypeScript; Node; Bun; Deno; Go; Python; Zig; C++; Java; Kotlin; C; Elixir; Gleam; OCaml; Haskell; Swift; Dart; Gdje koji jezik ima smisla u Ducturi; Cijena prebacivanja; Pravilo za buduće odluke; Konačna preporuka; Izvori.

### Test Blood Rattle

Izvor: `docs/plan/TEST-BLOOD-RATTLE-2026-12-29.md`.

Poglavlja izvora: Zaključak; Kako je mjereno; Rezultati, medijan u milisekundama; Što se vidi; Verzije, gradnja i veličina; Greške i problemi tijekom testa; Odluka za Ducturu.

## Prihvat po poslu

- Tehnička provjera: svaka stavka A01–A10 ima dokaz na stvarnom stogu, otvoreno je zapisano.
- Povrat i rollback: proba izvedena lokalno pa na probnom okruženju, s izmjerenim trajanjem i gubitkom podataka.
- CI: `ci-ok` zelen na točnoj glavi; nestabilan test popravlja se, ne preskače.

## Glavni rizici

- Proba povrata ostaje na papiru pa se pokaže neizvediva kad je potrebna.
- Dva kataloga zadataka (PLAN-MIGRACIJE i ovaj plan) razilaze se; §12 PLAN.md određuje prednost.
- Zastarjele oznake statusa u izvorima navode na ponovljen rad.

## Otvoreno (odlučuje Daniel)

1. Kada i s kojim opsegom podići probno i produkcijsko okruženje te prihvatiti njihov trošak.
2. Prijedlog prepoznavanja pisanja programom: kreće li poslije F4.

## Izvori koje ovaj plan zamjenjuje

- `docs/plan/MASTER-5-DIO-1-40-STAVKI.md`
- `docs/plan/FAZA3-A01-A10.md`
- `docs/plan/valovi-f4-srv.md`
- `docs/plan/valovi-f4-web.md`
- `docs/plan/STAGING-KONFIG.md`
- `docs/plan/PRODUKCIJA-INFRA.md`
- `docs/plan/POGON-PROBA-POVRATA.md`
- `docs/plan/PISANJE-PROGRAMOM.md`
- `docs/plan/PLAN-SKRIPTE-AUTOMATIZACIJA-TOKENI-2026-12-29.md`
- `docs/plan/WORKFLOW-SKRIPTE-MODELI-2026-12-29.md`
- `docs/plan/PROGRAMSKI-JEZICI-DUCTURA-2026-12-29.md`
- `docs/plan/TEST-BLOOD-RATTLE-2026-12-29.md`

`docs/plan/PLAN-MIGRACIJE.md` ostaje (ovise testovi i skripte). `docs/contracts/work-plan-v1.md`, kartice i `docs/nalazi/` u repozitorijima poslužitelja i weba ostaju kao ugovor i dokaz.
