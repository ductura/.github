# Predaja, mentorstvo i ocjenjivanje: odluke, pravila i preostale stavke

Doslovno preneseni retci s odlukama, pravilima i otvorenim pitanjima te retci s ID-evima kojih nije bilo u planu. Područje: [predaja-mentorstvo-i-ocjenjivanje.md](predaja-mentorstvo-i-ocjenjivanje.md). Ostali tekst dokumenta nije ovdje; ostaje u izvoru. Stanje u kodu nije provjereno.

## [MASTER-5-DIO-5-MENTORSTVO-OCJENJIVANJE.md](../MASTER-5-DIO-5-MENTORSTVO-OCJENJIVANJE.md)

- AAI@EduHr i ISVU nisu odobreni ni gotovi. Ništa u ovom dijelu ne smije se prikazivati kao da jesu.
- Iz dokumenata od 23.12. i 24.12.2026., bez svježe provjere koda za ovaj prilog:
- Rubrika je prazna na stagingu, bez kriterija. Model rubrike postoji u kodu, ocjenjivanje nije provjereno do kraja. Predaja i ocjenjivanje ocijenjeni su s 21 posto, nastavnik s 33 posto u pregledu 23.12.2026.
- Svibanj do lipnja 2027., kraj pilota: moderacija raspodjele, žalba u aplikaciji, statistika po kriteriju, arhiva i rok čuvanja, izvještaj o vremenu ocjenjivanja po radu.
- Student koji odbije AI ima istu rubriku, rok i povratnu informaciju. Student vidi dnevnik pristupa i isti sažetak nastanka kao nastavnik.
- Potvrditi da AI prijedlog bodova ne ide u pilot i da funkcija 96 ostaje iza pilota uz pravnu provjeru.

## [istrazivanja/ANALITIKA-NASTAVNIK-RED-PROVJERA.md](../istrazivanja/ANALITIKA-NASTAVNIK-RED-PROVJERA.md)

- Sve što nalog traži (rokovi, dorada, zahtjevi za produljenje, konzultacije, napredak) **već daju postojeće rute**, ali su razbacane po ekranima, a tri od četiri čitanja su **po zadatku**, ne za nastavnika. Jedan ekran bez nove rute moguć je, uz N+1 čitanja i uz pošteno stanje „nedostupno” gdje ruta ne daje polje.

| Potreba iz naloga | Gdje je danas | Ruta (operationId) | Doseg |
| --- | --- | --- | --- |
| Rokovi (zadaci, etape, produljenja, konzultacije, mentorski rokovi) | Kalendar `/nastavnik/kalendar`: `src/host/teacher/calendar/TeacherCalendarPage.tsx`, vrste u `calendar/model.ts:14-16` (7 vrsta), čitanje `calendar/port.ts:14` | `teacher.deadline-calendar.get` (SRV `server/http/teacher-deadline-calendar.ts`, `from`/`to`, najviše 92 dana, do 1000 stavki) | cijeli nastavnik, jedan poziv |
| Najbliži rok kolegija | Kartica kolegija: `src/host/teacher/assignment-card/model.ts:22` (`nextDeadline`), prikaz `AssignmentCards.tsx:333` | `teacher.courses.get` | po kolegiju |

- **Nema jednog mjesta.** Nastavnik mora otvoriti kalendar, kartice kolegija, svaki zadatak (produljenja) i mentorstva. Zbir „što me čeka danas i ovaj tjedan” ne postoji.
- **Ograničenje kalendara:** najviše 92 dana i 1000 stavki po pozivu (`teacher-deadline-calendar.ts`); radni red mora uzeti kratak prozor (npr. 14 dana) i ne obećavati „sve”.
- **Zabranjeno u radnom redu (potvrđeno kao postojeće ponašanje i mora ostati):** nema usporedbe nastavnika, zbira za ustanovu ni vremena po studentu; popisi su abecedni (`n17/model.ts:193`, `calendar/model.ts:1-4`), bez rangiranja studenata; `mentorships/overview-model.ts` uređuje **radove** po stanju („čeka Vas” prvo), ne studente po uspjehu.
- **Sadržaj:** „Moj radni red” samo za prijavljenog nastavnika: rokovi idućih 14 dana (`teacher.deadline-calendar.get`), zbroj otvorenih dorada i zahtjeva za produljenje po zadatku (`teacher.assignment-follow-up.get`, `teacher.deadline-requests.get`, po zadatku iz `teacher.courses.get`, ponovno koristi `assignment-facts/read.ts`), „čeka Vas” za mentorstva (postojeći `mentorships/overview-read.ts`). Svaki dio sa stanjem učitavanja, greške i „nedostupno” (nikad „nema podataka” za grešku); poveznice na postojeće ekrane.
- **Rizik:** `standard` (samo UI nad postojećim ugovorima). Testovi: stanje greške nije prazno, tuđe = 404/prazno, zabranjeni izrazi, a11y (axe), e2e.

| # | Pitanje | Preporuka |
| --- | --- | --- |
| OQ-RED-1 | Smije li se uvesti stanje „pregledano” (po nastavniku, vidljivo samo njemu) da bi „radovi za pregled” bili stvarni broj? To je nova evidencija aktivnosti nastavnika i nova prava; Ustav ne zabranjuje izričito, ali granica prema nadzoru rada zaposlenika (OQ-1) je tanka. | Zasad ne. Prikazati „predano (n)” (P2). Odluka tek uz DPIA i izričit Danielov OK. |
| OQ-RED-2 | Smije li P3 (nova SECURITY DEFINER funkcija za zbir) ići, ili ostajemo na N+1 u P1? | N+1 prvo; P3 samo ako mjerenje pokaže da je sporo. |

## [istrazivanja/ANALITIKA-ZBIRNO-PROVJERA.md](../istrazivanja/ANALITIKA-ZBIRNO-PROVJERA.md)

- Samo provjera, bez koda (odluka Daniela 11. 12. 2026., OQ-1 do OQ-4). Pregledani su `main` SRV-a (a93e27d) i `main` WEB-a (ab34d3f) 11. 12. 2026. Bez novih prava, ruta, migracija i AI-ja; podaci u testovima su sintetički. DAN-1394 se ne duplicira.
- **SRV-A01-PREGLED-RUTA** (samo ako vlasnik odobri) — repo `ductura/Institution_server`, putanje `server/contracts/routes/institution.ts`, `server/http/institution-overview/**`, uz generirane ugovore i redak u matrici `030-institution-access-matrix.sql`; dovodi postojeći `readInstitutionOverview` do rute. Nova ruta znači nova prava pa čeka ODOBRENO. Risk: critical dok se ne potvrdi da ne širi pristup (uloga sama ne daje pristup sadržaju, C-23).
- Izvještaji se ne mogu objaviti na Ductus#2058 (403, više od 2500 komentara).

Daljnje preneseni redci: [predaja-mentorstvo-i-ocjenjivanje-odluke-2.md](predaja-mentorstvo-i-ocjenjivanje-odluke-2.md).
