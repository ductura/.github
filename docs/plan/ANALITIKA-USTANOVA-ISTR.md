# Analitika za ustanovu i nastavnika: istraživanje i prijedlog

Zadatak: PIL-ANALITIKA-USTANOVA-ISTR (`pil-analitika-ustanova-istr`), odluka Daniela 11. 12. 2026. („Upiši sve”). Samo dokument, bez koda.

Stanje koda pročitano je iz `main` grana: `ductura/Institution_server` @ `e1dc7a6` (ugovori u `server/contracts/routes/`, README-ovi u `server/database/**` i `server/http/**`) i `ductura/Institution_front_web_chrome` @ `dbeda49` (`packages/app/src/host/**`, `packages/app/src/routes.ts`). Granice su iz Ductus `docs/PRODUCT.md` §3, §5 i §11 i iz `docs/pravno/` (DPIA ulaz, EU AI akt). Što dekanat i nastavnik stvarno traže nije provjereno s njima: to su pretpostavke izvedene iz postojećih ugovora i dokumenata, pa prvi zadatak mora proći Danielov uvid prije gradnje.

Ovo je prijedlog. Zadatke u `red.json` upisuje orkestrator nakon Danielovog uvida; imena zadataka niže su prijedlozi.

## 1. Što već postoji

### 1.1 Poslužitelj (SRV)

| Što | Ruta / mjesto | Tko čita | Što daje | Zaštita malih skupina |
|---|---|---|---|---|
| Mjerila pilota | `ops.pilot-metrics.get`, `GET /api/v1/ops/pilot-metrics` (`server/contracts/routes/pilot-metrics.ts`, `app.pilot_metrics()`) | operater (drugi faktor) | cijeli poslužitelj: zabilježene predaje, zahtjevi bez predaje, potpisane potvrde, predaje bez potvrde, zahtjevi za pomoć, prijave problema sa spremanjem, medijan i 95. percentil do potvrde | 1 do 4 je `null`, zaokruživanje nadolje na višekratnik 5, brojevi do početka dana (Zagreb), bez filtra |
| Zbirni pregled kolegija | `course.aggregate.get`, `GET /api/v1/courses/{id}/aggregate` | nastavnik kolegija | studenti po najdaljoj etapi rada, započeti, ukupno; po kontrolnoj točki predano na vrijeme / kasno / nepredano i vraćeno na doradu; raspodjela vremena predaje (više od 48 h ranije, zadnja 48 h, nakon roka) | manje od 5 studenata ili ćelija ispod 5: `suppressed`; točka čiji se `n` razlikuje za 1 do 4 od objavljenog skriva se cijela |
| Pregled grupe i studenata | `teacher.course-students.get`, `teacher.assignment-overview.get`, `teacher.assignment-follow-up.get` | nastavnik kolegija, nastavnik grupe samo svoje grupe | popis studenata i stanje rada po zadatku, vrijeme predaje i stanje potvrde, kad je obavijest pročitana i potvrđena, otvoreni zahtjevi za doradu | po odnosu (nastavnik zadatka); tuđe je prazna lista |
| Izvozi stanja | `teacher.course-status-export.get`, `teacher.assignment-status-export.get` | nastavnik | stanje po studentu u izvozu (CSV) | po odnosu |
| Rokovi | `teacher.deadline-calendar.get`, `teacher.deadline-requests.get`, `teacher.deadline-extensions.get`, `profile.upcoming-deadlines.get` | nastavnik, mentor | kalendar rokova (zadaci, kontrolne točke, produljenja, kasne iznimke, konzultacije), do 92 dana | po odnosu, samo svoje |
| Pregled radova i recenzija | `peer-review.teacher-overview.get`, `institution.thesis-overview.get` | nastavnik; administrator ustanove | pregled recenzija među studentima; završni i diplomski radovi fakulteta za referadu (vrsta, mentor, student, etapa, datum obrane) | teze: bez rangiranja i ocjene, samo vlastiti fakultet |
| Ustanova | `institution.admin-courses.get`, `institution.retention.get`, `institution.action-log.get`, `institution.assistant-request-limit.get`, `institution.origin-thresholds.get` | administrator ustanove | kolegiji godine s brojem upisanih, nositelj, tim i grupe (bez imena studenata); suhi prolaz čuvanja podataka; dnevnik radnji; dnevni limit upita pomoćnika (broj upita, nikad iznos); pragovi podrijetla | po odnosu (ustanova sesije) |
| Rad poslužitelja | `infrastructure.metrics.get`, `ops.status.get`, `ops.action-log.get` | operater, mrežni inženjer | tehnički brojevi: opterećenje, memorija, stanje veza | bez identifikatora |

Što u SRV-u ne postoji: ruta koja administratoru ustanove daje zbirno korištenje njegove ustanove (pilot-metrics je samo za operatera i za cijeli poslužitelj); zbroj po grupi; ijedan oblik izvješća za dekanat; zbirni prikaz opterećenja nastavnika. Potrošnja pomoćnika u iznosu ne postoji i ne smije (SRV-1809: broji se broj upita, ne trošak).

### 1.2 Web aplikacija (WEB)

| Što | Mjesto u `packages/app/src/host/` | Stanje |
|---|---|---|
| Mjerila pilota | `operator/pilot-metrics/` (`PilotMetrics.tsx`, `read.ts`, `view.ts`) | radi, početna ploča operatera; administrator ustanove vidi operaterove stranice u traci |
| Infrastruktura | `operator/infrastructure/` | radi, tehnički pogled |
| Zbirni pregled kolegija | `teacher/course-aggregate/` (`CourseAggregatePage.tsx`, `model.ts`, `port.ts`, `fake-port.ts`) | stranica i testovi postoje; `routes.ts` redak za `/nastavnik/kolegiji/[courseId]/zbirno` ima `kind: "pending"` (PIL-K-ZBIRNO), poveznica iz popisa studenata (`teacher/n04/CourseStudents.tsx`) postoji; stvarnu montiranost provjerava zadatak 3 |
| Pregled grupe | `teacher/n04/` (popis studenata kolegija), `teacher/overview.tsx`, `teacher/submissions/` | radi, po odnosu |
| Praćenje zadatka | `teacher/assignment-card/AssignmentCards.tsx` (`teacher.assignment-follow-up.get`) | radi |
| Kalendar rokova | `teacher/calendar/` | radi |
| Recenzija među studentima | `teacher/peer-review/OverviewPanel.tsx` | radi |
| Izvoz stanja | `teacher/n17/export.ts` | radi |
| Pregled radova za referadu | `admin/thesis-overview/` | radi |
| Ustanova | `institution/` (kolegiji, grupe, čuvanje podataka `data-retention/`, pragovi `origin-thresholds/`, izvoz podataka studenta), `admin/` (postavke fakulteta, termini, ISVU) | radi; nema ekrana „korištenje ustanove” ni izvješća za dekanat |

### 1.3 Zaključak o stanju

Nastavnik već ima zbirni pregled kolegija i pregled po studentu u svojem odnosu. Operater ima zbir za cijeli poslužitelj. Administrator ustanove (dekanat) nema nijedan zbirni pogled na korištenje svoje ustanove, osim popisa kolegija s brojem upisanih i pregleda teza za referadu. Tu je jedina stvarna praznina; ostalo je dovršavanje i povezivanje.

## 2. Što dekanat i nastavnik trebaju vidjeti

Pretpostavka izvedena iz ugovora i PRODUCT §12 (pilot): ustanovi treba odgovor „koristi li se i radi li”, ne odgovor „tko je koliko radio”.

### 2.1 Dekanat (administrator ustanove)

| Potreba | Primjer prikaza | Postoji? |
|---|---|---|
| Korištenje | broj kolegija i zadataka u tijeku, broj studenata koji su otvorili barem jedan rad, broj zabilježenih predaja i potvrda u razdoblju | ne (samo operaterov zbir za cijeli poslužitelj) |
| Napredak | zbir po etapi (nije započeto, u radu, predano) po kolegiju, uz prag 5 | samo nastavniku po kolegiju |
| Rokovi | broj rokova po tjednu na razini ustanove (da se vidi nakupljanje rokova studentima) | ne |
| Završni radovi | etape i datumi obrane | da (`institution.thesis-overview.get`) |
| Izvješće | jedna stranica za sastanak uprave ili dekanat, izvoz | ne |
| Postavke i čuvanje podataka | što je uključeno, kad se što briše | da (dnevnik radnji, čuvanje, pragovi) |

### 2.2 Nastavnik

| Potreba | Primjer prikaza | Postoji? |
|---|---|---|
| Napredak grupe i kolegija | etape, predano na vrijeme / kasno, vraćeno na doradu | da (`course.aggregate.get`), montiranje provjeriti |
| Napredak po seminarskoj grupi | isti zbir po grupi, samo grupe od najmanje 5 studenata | ne (grupe često imaju manje od 5, pa je većina skrivena) |
| Rokovi | kalendar | da |
| Vlastiti radni red | koliko mi je zahtjeva za produljenje, dorada, konzultacija i radova na čekanju, po rokovima | razbacano po ekranima, nema jednog mjesta |
| Studenti kojima treba poticaj | popis po odnosu, činjenice (nije otvorio obavijest, rok je blizu), bez ocjene | dijelom (`assignment-follow-up`), mora ostati činjenica, ne ocjena |

## 3. Što se smije prikazati

Granice (izvor: PRODUCT §3, §5, §11; `docs/pravno/dpia-ulaz-za-fakultet.md`; EU AI akt klasifikacija):

1. **Zbirno za ustanovu.** Administrator ustanove ne čita sadržaj radova („nema pristupa po defaultu”, PRODUCT §3, Ustav C-23). Pogled ustanove su samo brojevi, bez imena studenata i bez teksta.
2. **Prag i zaokruživanje** kao u pilot-metrics i course.aggregate: skupina ispod 5 je skrivena, brojke koje bi se dobile oduzimanjem skrivene su, a prikaz je zaokružen. Svaki zadatak koji dodaje zbir ponavlja to pravilo i test koji bi pao bez njega.
3. **Bez rangiranja i usporedbe studenata** (PRODUCT §5 i §11 „Nikad”, §7 „Zabranjeno u sažetku”). Nijedna lista nije poredana po količini rada, brzini ili aktivnosti; redoslijed je abecedni ili po roku.
4. **Bez nadzora pojedinca.** Ne računaju se brzina tipkanja, pauze, ritam ni „aktivnost” (§5 pr. 4); ne bilježe se tipke; ne uvodi se mjera „angažiranosti”. Zbirni prikaz ne smije dopustiti da se iz razlike dvaju dana ili filtra izdvoji jedna osoba.
5. **Bez ocjene i bez tvrdnje o autorstvu** (§5 pr. 1, 2, 13): nema postotka AI-ja, rizika, sumnje ni „integriteta”; zbirni pogled ne smije dijeliti rad po podrijetlu uz zajednički nazivnik. Rječnik zabranjenih izraza vrijedi za svaki novi tekst.
6. **Student vidi isto što se o njegovu radu vidi** (§5 pr. 5): studentov pojedinačni prikaz ostaje isti; zbirne brojke ne uključuju nikakav novi prikaz pojedinca.
7. **Pomoćnik:** broj upita, nikad iznos (SRV-1809). Zbir korištenja pomoćnika vidi točku Owner queue OQ-2.
8. **Nastavnik vidi svoje.** Nastavnik vidi samo kolegije, zadatke i grupe kojima je nastavnik (odnos); nastavnik grupe samo svoju grupu.
9. **Pravno.** Nova obrada u pilotu sa stvarnim studentima čeka pravno mišljenje i DPIA (PRODUCT §11). Zbirna analitika ustanove nova je namjena obrade pa ulazi u evidenciju obrada i DPIA prije pilota sa stvarnim podacima (OQ-3); do tada samo demo s izmišljenim podacima.

## 4. Prijedlog zadataka (najviše 6)

Svaki zadatak je jedan PR. Razina rizika prati `scripts/engineering/risk-floor.ts` u repou u kojem se gradi: nova SECURITY DEFINER funkcija ili nova ruta s pravima je `critical` i spaja se tek uz ODOBRENO neovisnog pregleda i Danielovo odobrenje prava.

| # | ID | Repo | Putanje | Rizik | Ovisi o |
|---|---|---|---|---|---|
| 1 | **SRV-ANALITIKA-USTANOVA** | `ductura/Institution_server` | `server/contracts/routes/institution-usage.ts` (+ inventory, vektori, generirani ugovor), `server/http/institution-usage/`, `server/database/institution-usage/`, `db/main/migrations/` (nova migracija iza vrha baze), `db/main/tests/` (pgTAP, redak u `030-institution-access-matrix.sql`) | critical | OQ-1, OQ-4 |
| 2 | **WEB-ANALITIKA-USTANOVA-PLOCA** | `ductura/Institution_front_web_chrome` | `packages/app/src/host/institution/usage/**` (pogled, `read.ts`, `messages.hr.ts`, testovi), redak u `packages/app/src/routes.ts`, izvadak ugovora | standard | 1 |
| 3 | **WEB-ANALITIKA-ZBIRNO-MONTIRANJE** | `ductura/Institution_front_web_chrome` | `packages/app/src/routes.ts` (redak `/zbirno`), `packages/app/src/host/teacher/course-aggregate/**`, `e2e/` | standard | nema |
| 4 | **SRV-ANALITIKA-GRUPE** | `ductura/Institution_server` | `server/contracts/routes/` (nova aditivna ruta, ne mijenja `course.aggregate.get`), `server/http/`, `server/database/`, `db/main/migrations/`, `db/main/tests/` | critical | OQ-4 |
| 5 | **WEB-ANALITIKA-NASTAVNIK-RED** | `ductura/Institution_front_web_chrome` | `packages/app/src/host/teacher/workload/**`, redak u `routes.ts`, `messages.hr.ts` | standard | nema (postojeće rute) |
| 6 | **WEB-ANALITIKA-IZVJESCE** | `ductura/Institution_front_web_chrome` | `packages/app/src/host/institution/usage/report/**`, `packages/app/src/host/admin/thesis-overview/` (samo čitanje), izvoz | standard | 1, 2, OQ-2 |

### 4.1 SRV-ANALITIKA-USTANOVA

Ruta `GET /api/v1/institution/usage` (`institution_admin`), jedna nova SECURITY DEFINER funkcija koja čita samo brojeve. Sadržaj odgovora (sve zaokruženo na višekratnik 5, skupina ispod 5 je `null`, bez imena, identifikatora i filtra):

- broj kolegija i zadataka u tijeku u akademskoj godini;
- broj studenata s barem jednim radom u razdoblju i broj zabilježenih predaja i potpisanih potvrda (isti brojači kao pilot-metrics, ali ograničeni na ustanovu sesije);
- zbir po etapi (nije započeto, u radu, predano) za cijelu ustanovu;
- broj rokova po tjednu (zbir, bez zadataka po imenu).

Ne ulazi: rang kolegija ili nastavnika, filter po osobi, tekst, trajanja po studentu. Prvo čitanje ide kroz `withActor` kao u `server/database/pilot-metrics/`. Kriteriji prihvata: administrator druge ustanove i nastavnik su 403; ustanova bez dovoljno studenata daje skrivene brojke; razlika objavljenih brojki ne otkriva skupinu manju od 5; ugovorni vektor odbija nezaokruženi broj. Nova SECURITY DEFINER funkcija je nova prava: spaja se tek uz Danielovo ODOBRENO (vidi OQ-4).

### 4.2 WEB-ANALITIKA-USTANOVA-PLOCA

Ekran `/ustanova/koristenje` (administrator ustanove): pločice i tablice iz zadatka 1, sastavljene od komponenti `@ductura/ui`, uz stanja učitavanja, greške („nedostupno”) i skrivenih brojki, i tekst „Zbirno, bez imena; ne mjeri rad pojedinca”. Skrivena brojka se prikazuje kao „skriveno (manje od 5)”, ne kao nula. Test: stanje greške nije „nema podataka”; skrivena brojka nije nula; stranica nema nijedan izraz iz rječnika zabranjenih izraza.

### 4.3 WEB-ANALITIKA-ZBIRNO-MONTIRANJE

`CourseAggregatePage` već postoji; u `routes.ts` je redak `/nastavnik/kolegiji/[courseId]/zbirno` označen `pending`. Zadatak provjerava je li stranica doista montirana i dostupna iz popisa studenata, ukida oznaku `pending` ako je gotovo, i dodaje e2e koji otvara stranicu za kolegij s pet i s manje od pet studenata (skriveno). Bez novih ruta.

### 4.4 SRV-ANALITIKA-GRUPE

Aditivna ruta (ne mijenja `course.aggregate.get`; novo obavezno polje na postojećoj ruti odbija `contracts:breaking`) koja daje isti zbir po seminarskoj grupi. Nastavnik kolegija vidi sve grupe, nastavnik grupe samo svoju. Grupa ispod 5 studenata je `suppressed`; ako je skrivena samo jedna grupa, skriva se i zbir za cijeli kolegij gdje bi se razlika mogla izračunati. Nova SECURITY DEFINER funkcija znači nova prava: ODOBRENO (OQ-4).

### 4.5 WEB-ANALITIKA-NASTAVNIK-RED

„Moj radni red”: jedan ekran koji skuplja ono što već daju rute: zahtjevi za produljenje roka (`teacher.deadline-requests.get`), kalendar (`teacher.deadline-calendar.get`), otvoreni zahtjevi za doradu (`teacher.assignment-follow-up.get`), konzultacije. Pokazuje brojeve i rokove samo za prijavljenog nastavnika. Nema usporedbe nastavnika, nema zbira za ustanovu i nema vremena provedenog po studentu. Bez nove rute; ako ruta ne daje polje, ostaje pošteno stanje „nedostupno” (bez izmišljanja ugovora).

### 4.6 WEB-ANALITIKA-IZVJESCE

Izvješće za dekanat: jedna stranica s izvozom (CSV i ispis) sastavljena samo od zadatka 1 i postojećeg `institution.thesis-overview.get`, s napomenom „Zbirno; nije ocjena nastavnika, kolegija ni studenata”. Naslov i tekst izvješća ne smiju sadržavati zabranjene izraze. Ovisi i o OQ-2 (jesu li brojevi upita pomoćnika dio izvješća).

## 5. Owner queue (potrebna odluka Daniela)

Nijedna stavka ne mijenja tekst Ustava, ali tri traže izričitu odluku jer Ustav i PRODUCT ne pokrivaju slučaj ili ga pokrivaju granično.

| # | Pitanje | Zašto | Preporuka |
|---|---|---|---|
| OQ-1 | Smije li dekanat vidjeti brojke po nastavniku ili samo po kolegiju i ustanovi? | Ustav i PRODUCT §5 zabranjuju rangiranje studenata; o nastavnicima kao zaposlenicima ništa ne piše. Brojke po nastavniku bi bile nadzor rada osoba i otvaraju radnopravno pitanje (vijeće radnika, DPIA). | Samo po kolegiju i ustanovi, uz prag 5 i bez poretka. Po nastavniku nikad bez nove odluke. |
| OQ-2 | Smije li ustanova vidjeti zbir broja upita pomoćnika (potrošnja)? | Rječnik zabranjuje „broj ili % uz AI”; brojač upita (SRV-1809) je broj upita, ne udio u tekstu, ali granica je tanka. PRODUCT §5 pr. 13 isključuje AI analizu procesa. | U prvoj verziji izostaviti. Ako Daniel odobri: samo zbroj upita ustanove po tjednu, bez raščlambe po radu, zadatku, grupi i studentu, bez „udjela”. |
| OQ-3 | Nova namjena obrade (zbirna analitika ustanove) | Ulazi u `docs/pravno/evidencija-aktivnosti-obrade.md` i `docs/plan/DPIA-OBRADE.md`; sa stvarnim studentima tek nakon pravnog mišljenja i DPIA (PRODUCT §11). | Dopuna evidencije i DPIA-e kao zaseban docs zadatak prije pilota sa stvarnim podacima; do tada demo s izmišljenim podacima. |
| OQ-4 | Nove SECURITY DEFINER funkcije (zadaci 1 i 4) | Nova prava pristupa: pravilo „migracija i prava traže ODOBRENO”. | Odobriti zadatke 1 i 4 tek nakon uvida u ovaj dokument; spajanje uz ODOBRENO neovisnog pregleda. |

Sukoba s Product Visionom i Ustavom (C-6, C-9, C-10, C-23) u predloženim zadacima nema, uz uvjete iz točke 3. Zadaci 3 i 5 ne traže odluku jer ne uvode novu obradu ni novo pravo.

## 6. Redoslijed

1. Danielov uvid i odgovori na OQ-1 do OQ-4.
2. Zadatak 3 i 5 mogu odmah (samo WEB, postojeće rute).
3. Zadatak 1, zatim 2 (ploča) i 6 (izvješće); zadatak 4 neovisno, nakon ODOBRENO.
4. Dopuna DPIA-e (OQ-3) prije pilota sa stvarnim podacima.

## 7. Otvoreno

- Dekanat i nastavnici nisu pitani što zapravo traže; potreba je izvedena iz koda i dokumenata. Prije gradnje zadatka 1 i 6 preporuka je kratka potvrda s FPZG-om (prodekan, kontakt iz PRODUCT §12).
- Je li `course.aggregate.get` doista dostupna u pregledniku (redak je `pending`): zadatak 3.
- Brojke „rokovi po tjednu” za ustanovu: izvor je tablica rokova zadataka i kontrolnih točaka; točno čitanje utvrđuje SRV zadatak 1 (nije provjereno u kodu).
