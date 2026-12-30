# Provjera: „Moj radni red” nastavnika (ANAL-NASTAVNIK-RED-PROVJERA)

Samo provjera, bez koda. Izvor naloga: ANALITIKA-USTANOVA-ISTR.md §4.5 (WEB-ANALITIKA-NASTAVNIK-RED), odluka Daniela 11. 12. 2026. („Da, smiješ”, OQ-1 do OQ-4). Stanje koda: SRV `main` @ `a93e27d`, WEB `main` @ `ab34d3f`. Dokument piše pisac `claude:wanalnastavnik-red-provjera:frontend`.

## 1. Sažetak

- Ekrana „Moj radni red” **nema** ni u SRV-u ni u WEB-u (pretraga „radni red”, „work-queue”, „workQueue” u oba repoa daje 0 pogodaka). Postoji samo prijedlog u §4.5.
- Sve što nalog traži (rokovi, dorada, zahtjevi za produljenje, konzultacije, napredak) **već daju postojeće rute**, ali su razbacane po ekranima, a tri od četiri čitanja su **po zadatku**, ne za nastavnika. Jedan ekran bez nove rute moguć je, uz N+1 čitanja i uz pošteno stanje „nedostupno” gdje ruta ne daje polje.
- Nedostaje pouzdan pojam „rad za pregled” za radove izvan mentorstva: ugovor nema stanje „pregledano”. Taj dio ne smije se izmisliti (B-6).
- Sukoba s Ustavom i PRODUCT §5 nisam našao; jedno pitanje za Owner queue je u §5.

## 2. Što nastavnik danas ima (datoteka:redak, ruta)

WEB je `packages/app/…` (osim ako je naveden drugi put), SRV je `server/…`.

| Potreba iz naloga | Gdje je danas | Ruta (operationId) | Doseg |
| --- | --- | --- | --- |
| Rokovi (zadaci, etape, produljenja, konzultacije, mentorski rokovi) | Kalendar `/nastavnik/kalendar`: `src/host/teacher/calendar/TeacherCalendarPage.tsx`, vrste u `calendar/model.ts:14-16` (7 vrsta), čitanje `calendar/port.ts:14` | `teacher.deadline-calendar.get` (SRV `server/http/teacher-deadline-calendar.ts`, `from`/`to`, najviše 92 dana, do 1000 stavki) | cijeli nastavnik, jedan poziv |
| Najbliži rok kolegija | Kartica kolegija: `src/host/teacher/assignment-card/model.ts:22` (`nextDeadline`), prikaz `AssignmentCards.tsx:333` | `teacher.courses.get` | po kolegiju |
| Otvorene dorade | `AssignmentCards.tsx:49-54, 83-86` „Dorada: n otvorenih”; zbroj `assignment-facts/read.ts:93-98` | `teacher.assignment-follow-up.get` | **po zadatku** |
| Zahtjevi za produljenje (na čekanju) | Zaprimljeni zahtjevi `n13/Requests.tsx`, ugrađeni u `n13/Extensions.tsx:185`; čitanje `src/client/deadline-requests.ts:50-55` | `teacher.deadline-requests.get` | **po zadatku**; ruta `/nastavnik/zadatak/[id]/produljenje` |
| Konzultacije | `src/host/teacher/n12/N12Consultations.tsx` (po radu); u kalendaru kao vrsta `consultation` | `work.consultation-slots.get`, kalendar | po radu / kalendar |
| „Čeka Vas” (radovi za pregled) | Samo za **mentorstva**: `src/host/teacher/mentorships/overview-model.ts:25, 55-60` (stanja `yours`, `student`, `submitted`, `unknown`), ekran `/nastavnik/mentorstva` (`MentorshipsPage.tsx:95`, `MyStudents.tsx`) | `work.milestone-states.get`, `work.consultation-slots.get` po radu | po mentorstvu |
| Predaje po zadatku | `src/host/teacher/submissions/` (`/nastavnik/zadatak/[id]/predaje`), N-17 `src/host/teacher/overview.tsx:57-115` | `teacher.submissions.get`, `teacher.assignment-overview.get` | **po zadatku** |
| Napredak grupe / kolegija | Zbirno `/nastavnik/kolegiji/[courseId]/zbirno` (`course-aggregate/CourseAggregatePage.tsx`, prag 5 u `model.ts` `MIN_STUDENTS`, sekundarno skrivanje); „Pregled grupe” `group-overview/model.ts` (abecedno, bez ikakve brojke koja rangira, bez praga po odluci 29. 11.) | `course.aggregate.get` (SRV `server/http/course-aggregate/index.ts:51`, `suppressed`), `teacher.course-students.get` | po kolegiju / po grupi |
| Početna nastavnika | `/nastavnik` = „Moji kolegiji” (`src/host/pages.tsx:125`, `CourseListCards`) | `teacher.courses.get` | kartice kolegija |

Napomena o ugradnji: sve su ove stranice montirane u `packages/app/app/(host)/nastavnik/**`, ali u `routes.ts` većina je označena `kind: "pending"` (npr. redak 232 za `zbirno`); to je oznaka navigacijskog popisa, ne izostanak stranice (potvrđeno `app/(host)/nastavnik/kolegiji/[courseId]/zbirno/page.tsx`). Kalendar je u bočnoj traci (`ljuska-po-ekranu.ts:74`).

## 3. Nedostaci prema nalogu

1. **Nema jednog mjesta.** Nastavnik mora otvoriti kalendar, kartice kolegija, svaki zadatak (produljenja) i mentorstva. Zbir „što me čeka danas i ovaj tjedan” ne postoji.
2. **Zahtjevi za produljenje i dorade su po zadatku.** Nema rute koja daje „sve moje zahtjeve na čekanju”. Ekran bi morao zvati rutu jednom po zadatku (N+1). Kartice kolegija već tako rade za dorade (`AssignmentCards.tsx:49`), pa je izvedivo, ali sporo za nastavnika s mnogo zadataka.
3. **„Radovi za pregled” izvan mentorstva ne postoje kao pojam.** `teacher.submissions.get` daje `submitted`, `revision`, `afterDeadline`, ali **ne daje stanje „pregledano”**. Može se pošteno prikazati „predano (n)”, ne „nepregledano (n)”. Za mentorske radove stanje `yours` („čeka Vas”) postoji.
4. **Zbirni napredak grupe** postoji po kolegiju (`course.aggregate.get`, prag 5) i po grupi s imenima (`teacher.course-students.get`), ali nije sažet na jednom ekranu. Zbir po grupi s pragom (SRV-ANALITIKA-GRUPE, §4.4) još ne postoji i traži novu SECURITY DEFINER funkciju, dakle ODOBRENO (OQ-4); radni red ga ne smije čekati.
5. **Ograničenje kalendara:** najviše 92 dana i 1000 stavki po pozivu (`teacher-deadline-calendar.ts`); radni red mora uzeti kratak prozor (npr. 14 dana) i ne obećavati „sve”.
6. **Zabranjeno u radnom redu (potvrđeno kao postojeće ponašanje i mora ostati):** nema usporedbe nastavnika, zbira za ustanovu ni vremena po studentu; popisi su abecedni (`n17/model.ts:193`, `calendar/model.ts:1-4`), bez rangiranja studenata; `mentorships/overview-model.ts` uređuje **radove** po stanju („čeka Vas” prvo), ne studente po uspjehu.

## 4. Prijedlozi zadataka (najviše 3)

### P1. WEB-NASTAVNIK-RED-EKRAN
- **Repo:** `ductura/Institution_front_web_chrome`, traka `packages/app/src/host/teacher/work-queue/**`, `packages/app/app/(host)/nastavnik/radni-red/page.tsx`, jedan redak u `packages/app/src/routes.ts` i `ljuska-po-ekranu.ts`, vlastita `messages.hr`, e2e u `packages/app/e2e/`.
- **Sadržaj:** „Moj radni red” samo za prijavljenog nastavnika: rokovi idućih 14 dana (`teacher.deadline-calendar.get`), zbroj otvorenih dorada i zahtjeva za produljenje po zadatku (`teacher.assignment-follow-up.get`, `teacher.deadline-requests.get`, po zadatku iz `teacher.courses.get`, ponovno koristi `assignment-facts/read.ts`), „čeka Vas” za mentorstva (postojeći `mentorships/overview-read.ts`). Svaki dio sa stanjem učitavanja, greške i „nedostupno” (nikad „nema podataka” za grešku); poveznice na postojeće ekrane.
- **Bez:** novih ruta, usporedbe nastavnika, zbira ustanove, vremena po studentu, AI-ja, imena studenata u zbirnim brojkama.
- **Rizik:** `standard` (samo UI nad postojećim ugovorima). Testovi: stanje greške nije prazno, tuđe = 404/prazno, zabranjeni izrazi, a11y (axe), e2e.

### P2. WEB-NASTAVNIK-RED-PREDANE
- **Repo:** isti, `packages/app/src/host/teacher/work-queue/submitted/**` (nastavak P1, ide iza njega).
- **Sadržaj:** „Predano (n)” po zadatku iz `teacher.submissions.get` (ne „nepregledano”, jer ugovor nema stanje pregleda), plus zbirni udio grupe po kolegiju iz `course.aggregate.get` s postojećim pragom 5 i stanjem „skriveno (manje od 5)”. Udjel kolegija ne po osobi, bez poretka.
- **Rizik:** `standard`. Ovisnost: P1; bez nove rute.

### P3. SRV-NASTAVNIK-RED-ZBIR (samo uz ODOBRENO)
- **Repo:** `ductura/Institution_server`, `server/http/teacher-work-queue/**`, `server/contracts/routes/`, `server/database/**`, migracija, `db/main/tests/030-institution-access-matrix.sql`.
- **Sadržaj:** jedna aditivna ruta s brojevima na čekanju za nastavnika (zahtjevi za produljenje, otvorene dorade, predaje bez ocjene), da ekran ne radi N+1. Zahtijeva novu SECURITY DEFINER funkciju, dakle **nova prava**.
- **Rizik:** `critical`; ne radi se bez Danielova ODOBRENO (Owner queue, §5). P1 i P2 ne čekaju ovo.

## 5. Owner queue

| # | Pitanje | Preporuka |
| --- | --- | --- |
| OQ-RED-1 | Smije li se uvesti stanje „pregledano” (po nastavniku, vidljivo samo njemu) da bi „radovi za pregled” bili stvarni broj? To je nova evidencija aktivnosti nastavnika i nova prava; Ustav ne zabranjuje izričito, ali granica prema nadzoru rada zaposlenika (OQ-1) je tanka. | Zasad ne. Prikazati „predano (n)” (P2). Odluka tek uz DPIA i izričit Danielov OK. |
| OQ-RED-2 | Smije li P3 (nova SECURITY DEFINER funkcija za zbir) ići, ili ostajemo na N+1 u P1? | N+1 prvo; P3 samo ako mjerenje pokaže da je sporo. |

Sukob s Ustavom nije nađen: predloženo ne rangira studente, ne uspoređuje nastavnike, ne mjeri vrijeme po studentu i ne dodaje AI.

## 6. Što nije provjereno

- Nisam pokretao aplikaciju ni testove (provjera je čitanjem koda).
- Je li SRV-ANALITIKA-GRUPE ikad otvoren: u repou nema traga (nema rute za zbir po grupi u `openapi/v1.json`).
- `teacher.deadline-requests.get` i `teacher.assignment-follow-up.get` provjereni su po ugovoru (`openapi/v1.json`), a ne na pokrenutom poslužitelju.
