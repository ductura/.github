# Uloge i ustanove: arhitektura po ulogama

Prilog planu [prijava-uloge-ustanove-i-isvu.md](prijava-uloge-ustanove-i-isvu.md). Prijenos cijelog teksta iz `ARHITEKTURA-ULOGA.md` (promijenjene su samo razine naslova i relativne poveznice). Status stavki je onaj naveden u tekstu; redoslijed rada određuje [PLAN.md](../PLAN.md).

## Iz ARHITEKTURA-ULOGA.md

**Datum presjeka:** 20. 12. 2026. · **Status:** odluke O1–O8 prihvaćene (Daniel 20. 12. 2026.: „Prihvaćam sve”, uz nalog „sve faze redom”). Gradnja ide po fazama, jedan PR po zadatku.
**Opseg:** student, nastavnik i mentor, admin ustanove, mrežni inženjer, operater, admin aplikacije i reprodukcija. Editor je izvan opsega.
**Repozitoriji:** Institution_server (SRV), Institution_front_web_chrome (WEB), Aplication_server i Aplication_front (APS, APF), Preloader, Lab. Pregled je samo čitao kod: SRV `bab681d8`, WEB `e641ab6`.

Ovaj dokument je dijagnoza i prijedlog redoslijeda. Nije novi red zadataka: orkestrator ID-eve `ARH-*` mapira na postojeći `red.json` i na zadatke u [EKRANI-ZADACI](../EKRANI-ZADACI.md), [ULOGE-ZADACI](../ULOGE-ZADACI.md) i [MASTER-PLAN-2.0](https://github.com/ductura/.github/blob/b608941523d8c00c1a91e83003b2b30cdb201a8a/docs/plan/MASTER-PLAN-2.0.md) (03-B, 01-C).

Sigurnosni nalazi ovog pregleda nisu ovdje. U ovom dokumentu imaju samo ID i neutralan opis popravka, a pojedinosti su u privatnom `ductura/sigurnosni-nalazi`, `arh/ARH-ULOGE-2012.md`.

### 1. Zaključak

Jezgra autorizacije je zdrava. Svaki handler ide kroz kolačić → `withActor` → relacijske SQL funkcije, a admin rute ne vraćaju sadržaj rada. Pet stvari je krivo posloženo:

1. **Model uloga na vrhu je razlomljen.** Operater, mrežni inženjer i admin aplikacije imaju tri različita izvora identiteta.
   - Front ih sve svodi na `network_engineer`, a server tog korisnika ne smatra operaterom.
   - Front poznaje jednu ulogu po osobi, a server dopušta više uloga.
2. **Jezgrene funkcije postoje samo kao SQL, bez rute i ekrana.** To su imenovanje admina i mrežnih inženjera (D-297), brisanje nacrta i predanog rada (D-299), pravni dodatak ustanove (D-301) i prijenos kolegija.
3. **Front kasni za serverom i ima dvostruke API površine.**
   - Server je na API 1.405.0 (827 operacija), a front na paketu 1.203.0 uz ručni izvadak.
   - Oko 270 serverskih operacija nema poziv u frontu.
   - Za rokove, mentorstvo i predane verzije postoje po dvije rute, a front koristi slabiju.
4. **Radnje nastavnika vezane su uz dokument, a ne uz konkretnu predaju.** To vrijedi za ocjenu, bodove rubrike, vraćanje na doradu i komentar. Pojedinačne rute nemaju ključ idempotencije.
5. **Reprodukcija je arhitektonski ispravna, ali spora i dijelom kopirana.**
   - Postoji jedan motor, a granica je zadnja potvrđena revizija.
   - Za stvarno dug rad sve se učitava odjednom.
   - Kod koji provjerava dokaze ručno je kopiran u SRV i WEB.

Institution_server je jedan poslužitelj i jedna baza za više ustanova (`identity.institution`), a ne poslužitelj po ustanovi. Zato je svaki redak bez `institution_id` globalan.

### 2. Granica sa sesijama za editor

Dvije linije rade na editoru, koordinirane na Ductus #2077:

- „Arhitektura editora 2.0”: povrat po prikazanoj predaji, djelomični offline, shown-revision i StudentDock.
- LAB-EDITOR: WEB #2686, faze 12A–12C (WorkspaceHeader, WorkFrame, LiveShell, `teacher/work/pages.tsx`).

Ovaj plan ne dira te datoteke. Tri nalaza iz njihova područja predaju se njima:

| Nalaz | Mjesto | Kome |
|---|---|---|
| Poveznice na reprodukciju starijih predanih verzija daju „nedostupno” | WEB `teacher/n06/VersionsDialog.tsx:40`, `submitted-replay.ts:65` | Arhitektura editora 2.0 |
| `work.review.post` označava najnoviju, a ne viđenu reviziju | SRV `contracts/routes/comments.ts:378` | Arhitektura editora 2.0 |
| Obrana se vodi kroz tekst komentara, a `work.defence.*` se ne koristi | WEB `host/defence.ts`, `teacher/n06/StudioDefence.tsx` | zajednička odluka |

### 3. Odluke vlasnika

Daniel je 20. 12. 2026. prihvatio sve preporuke iz ove tablice („Prihvaćam sve”). Stupac „Preporuka” je time odluka. O2 mijenja raniju odluku OP-PRAVA-POSTAVKE (Ductus#2064 c.7605638760).

| # | Pitanje | Odluka | Provodi |
|---|---|---|---|
| O1 | Jedan model identiteta za operatera, admina aplikacije i mrežnog inženjera. Danas postoje tri: Aplication_server s vlastitim računima, `identity.app_admin` kroz AAI i plan PLT-*. | Jedan model: AAI uz FIDO2 u SRV. APS služi samo za podizanje instance. Operater je zaseban račun (D-172/D-305). | ARH-B1, B2, B5, Val 4 |
| O2 | Tko piše globalnu razinu postavki `network_security`? Dokument OP-PRAVA-POSTAVKE se razlikuje od PRODUCT §3. | Globalno samo admin aplikacije ili operater. Za admina ustanove uvesti razinu po ustanovi. | ARH-S5 |
| O3 | Opseg mrežnog inženjera kojeg imenuje admin jedne ustanove: svoja ustanova ili sve ustanove? | Samo svoja ustanova. Pogled na sve ustanove ide kroz dodjelu operatera, agregirano i uz trag. | ARH-D1, PLT-* |
| O4 | Osoba s više uloga (admin i nastavnik, nastavnik i doktorand). | Izričit „aktivni prostor” s prekidačem u ljusci. | ARH-B3 |
| O5 | Osoba bez ikakve uloge danas dobiva ulogu student (migracija `20261224320000`, redak 599). | Stanje „nepotvrđen” s unosom koda za upis: student se upisuje sam, nastavnik i admin čekaju potvrdu. Dopuna Daniel 21. 12. 2026.: postojeći NoRoleScreen nema unos koda, pa bi zadani prikaz zaključao novog studenta. Redoslijed: prvo ekran u frontu, zatim server. | ARH-B1 |
| O6 | Pravo čitanja dnevnika prakse nakon prijenosa mentorstva. | Isto pravilo kao `institution.work_relation`. | ARH-S1 |
| O7 | Poruke: zadano pravilo `allow_from = institution` naspram „po radu ili kolegiju” iz ULOGE-ZADACI. | Zadano `courses_and_mentors`, uz PAR-POR-KONTEKST-SRV. | STE-NOV-1 |
| O8 | Prijenos kolegija: završava li članstvo starog nastavnika? | Završava u istoj transakciji, a trag ostaje. | ARH-D4 |

### 4. Plan po fazama

Svaka stavka je jedan PR do 400 redaka u liniji koja posjeduje putanju. SRV je jedini vlasnik ugovora i migracija, a WEB gradi na spojenom ugovoru. „K” znači kritično: traži ODOBRENO neovisnog pregleda na točnom headu.

#### Faza 1: sigurnost i trag (odmah)

Pojedinosti su u `sigurnosni-nalazi`. Ovdje je samo neutralan opis popravka.

| ID | Linija | Popravak | Ovisi |
|---|---|---|---|
| ARH-S1 | SRV · K | Uskladiti pravo čitanja dnevnika prakse s pravilom odnosa; pgTAP redak | O6 |
| ARH-S2 | SRV · K | Uskladiti drugi faktor za sve vrste računa prema PRODUCT §3 | — |
| ARH-S3 | SRV · K | Klasa pristupa i drugi faktor po ruti iz jednog kataloga, ne prema tekstu opisa | — |
| ARH-S4 | SRV · K | Potpun admin i operaterski trag; test koji svaku ne-GET admin rutu traži u mapi ili na popisu izuzetaka | — |
| ARH-S5 | SRV · K | Razina `network_security` prema odluci O2 | O2 |
| ARH-S6 | WEB | Provjera sigurnosnih zaglavlja u stvarnom buildu `packages/app` | — |
| ARH-S7 | APS · K | Prijava i trag administratora platforme prema O1. Daniel je 21. 12. 2026. odlučio da se prijava admina APS-a seli u SRV (AAI + FIDO2) odmah, bez privremenog drugog faktora u APS-u, i da do tada APS ostaje samo na internoj mreži (ARH-S7b). Mehanizam je jednokratni kod koji SRV izdaje nakon FIDO2, uz razmjenu između servisa (ARH-S7c u SRV-u). Instance podiže samo operater. | O1 |
| ARH-A3 | SRV | `CONTRACT_ONLY` je prazan (`contracts/inventory.ts:2949`), pa ruta bez handlera prolazi nevidljivo. Treba test „svaka ruta bez handlera je na popisu” i handler za `institution.users.get` prije ADM-KOR-1. | — |

#### Faza 2: jedan model uloga (nakon O1, O4, O5)

- **ARH-B1** (SRV, K): `profile.me.get` dobiva aditivna polja `operator` i `appAdmin` (`contracts/routes/profile.ts:57`, `database/my-account.ts:22`). Umjesto zadanog studenta vraća stanje „nepotvrđen”.
- **ARH-B2** (WEB): `SESSION_ROLES`, `OPERATOR_ACCOUNTS`, `APP_SWITCH_ACCOUNTS`, `EDITOR_REPAIR_ACCOUNTS` i `INFRASTRUCTURE_PERMISSION_ACCOUNTS` (`packages/app/src/routes.ts:176-185`) vezati na račun koji server stvarno pušta. `/ustanova/pokrivenost-profila` više ne čita `app-admin.*`.
- **ARH-B3** (WEB): `resolve()` (`routes.ts:470`) pušta stranicu ako odgovara bilo koja uloga iz `session.roles`. Dodaje se prekidač prostora, a `ROLE_ORDER` određuje samo početnu stranicu.
- **ARH-B4** (WEB): `readSession` (`src/client/api.ts:670`) prelazi na `createApi("profile.me.get")` uz validaciju.
- **ARH-B5** (SRV, APS): jedan registar ustanova, s SRV kao izvorom istine. Dva puta stvaranja (`/internal/v1/institutions` i `ops.institutions.post`) svode se na jedan.

#### Faza 3: radnje nastavnika vezane uz predaju (nakon povrata po prikazanoj predaji u editor sesiji)

- **ARH-C1** (SRV, K): `expectedRevision` ili `round` (409 kod nepodudaranja) i `requestKey` na:
  - `teacher.work-grade.put` i `teacher.work-rubric-mark.put` (`contracts/routes/work-rubric.ts:393`);
  - `work.return-for-revision.post` (`return-for-revision.ts:47`);
  - `collaboration.comments.post`.
- **ARH-C2** (WEB, uz editor sesiju): front šalje prikazanu reviziju.

#### Faza 4: jezgrene funkcije bez puta do korisnika

- **ARH-D1** (SRV → WEB `/ustanova/korisnici`, K, nakon O3): imenovanje admina i mrežnih inženjera (D-297). RPC-ovi `institution.admin_appoint_admin` i `identity.appoint_network_engineer` postoje, a `server/roles/routes.ts` je prazan.
- **ARH-D2** (SRV → student i admin, K): koš i zahtjev za brisanje (D-299).
  - Student briše nacrt (30 dana u košu) i traži brisanje predanog rada, a admin odobrava.
  - `server/deletion/routes.ts` je prazan.
  - D-299 nije ni u jednom postojećem planu zadataka.
- **ARH-D3** (SRV → admin): pravni dodatak ustanove (D-301).
  - Danas dodatak ne postoji ni u bazi ni u domeni. Baza pravnih tekstova čuva samo otisak, a `server/legal/routes.ts` je prazan.
  - Daniel je 21. 12. 2026. odlučio dvije stvari. Tekst i otisak čuvaju se u bazi pravnih tekstova, uz id ustanove bez stranog ključa među bazama. Admin ustanove predlaže dodatak, a važeći postaje tek kad ga odobri pravnik platforme (admin aplikacije ili operater), uz trag.
  - Ostali pravni tekstovi (DAN-848) nisu dio ovog zadatka.
- **ARH-D4** (SRV → admin, K, nakon O8): prijenos kolegija. `institution.hand_over_course` postoji samo kao SQL (`20261111233000_course_handover.sql:70`).

#### Faza 5: jedna API površina po funkciji

| ID | Funkcija | Front danas | Prijeći na | Napomena |
|---|---|---|---|---|
| ARH-E1 | Zahtjev za rok | `student.deadline-request.*` | `extension-request*` | Obje rute pišu istu tablicu. Razlog N-13 je danas uvijek null. |
| ARH-E2 | Zahtjev za mentorstvo | `teacher.mentorship-request-decision` | `mentorship.request-approve/decline` | Idempotentno |
| ARH-E3 | Predana verzija | `submitted-version.get` | `submission-version.get` | Otvara ranije runde |
| ARH-E4 | Izjava i predaja | `declaration-second`, `submit-second` | `declaration-third`, `submit-fourth` | v2 daje 503 iznad 500 AI prijenosa. Uskladiti s editor sesijom. |
| ARH-E5 | Postavke D-298 | više spremišta | jedan put app → ustanova → kolegij → korisnik | Stil citiranja ima tri izvora. Pragovi v1 i v2. Razina ustanove nema ekran. |
| ARH-E6 | Izravno uređivanje nastavnika | isključeno (`teacher/direct-edit/port.ts`) | `collaboration.suggestions.post` | Ispravak 22. 12. 2026.: D-34 traži jednog pisača dokumenta (u timskom radu pišu sadašnji članovi, D-333, ali nastavnik i dalje ne), pa je izravna izmjena prijedlog koji studentov klijent sam primijeni. `live.document.put` za nastavnika nije taj put. Primjenu u studentovu editoru radi vlasnik editora; do tada ostaje isključeno. |
| ARH-E7 | Banka komentara | `feedback-snippets` i `comment-bank` | jedna ruta | Druga se u ugovoru označava kao zastarjela |
| ARH-E8 | Dnevnik operatera | dvije stranice nad `ops.action-log.get` | jedna stranica | Ustanova dobiva pogled `institution.operator-actions.get` (D-199) |

#### Popravci iz pregleda izvedbe (21. 12. 2026.)

Nakon prvih faza pregledani su prava, web i ugovor poslužitelja. Daniel je naložio da se popravi sve nađeno. Presjek stanja je u §4a, a promjene nakon njega na PR-ovima i u najavama na Ductus #2077.

| ID | Što |
|---|---|
| ARH-S8a do S8d | Pristup prati trenutačni odnos i kod pisanja, čitanja i anonimnog ocjenjivanja; test čuvar za sve operacije |
| ARH-S9a | Ispravni zahtjevi koji vraćaju 503 ili prazan popis umjesto 403 |
| ARH-S9b | Ključ zahtjeva: dvostruko slanje ne stvara dva zapisa (najprije objave ustanove i poruke) |
| ARH-S9c | Neispravan unos daje 422, ne 503 |
| ARH-S9d | Potpun trag operatera i administratorskih radnji kroz dijeljene rute |
| ARH-S5h | Svaka postavka ima čitatelja ili oznaku da još nije u uporabi |
| ARH-W1 do W3 | Ishod radnje i unos ostaju nakon greške; rokovi i vrijeme po satu ustanove (Europe/Zagreb) |

#### Faza 6: reprodukcija

- **ARH-R1** (WEB): brzina u pregledniku.
  - `ReplayPage.tsx:320` treba koristiti `histories.get(id)`.
  - Dodati indeks blok → promjene.
  - Hash računati na kraju segmenta, ne po svakom eventu (`replay-timeline.ts:350`).
  - Prikazivati nakon prve stranice.
  - Test opsega proširiti na realno tipkanje (oko 2,4 tisuće segmenata).
- **ARH-R2** (SRV): ograničeni paralelizam čitanja payloada (`server/evidence/replay.ts:382`) i oznake zapisa jednom po zapisu.
- **ARH-R3** (SRV): ukloniti mrtvi fork motora (`server/domain/projection/replay-{timeline,player}.ts`) i zamijeniti ga paritetnim testom nad klijentskim fixtureom.
- **ARH-R4** (SRV i WEB, K): isti vektori dokaza u oba repoa, kroz jedan izvor ili CI provjeru istovjetnosti.
- **ARH-R5** (odluka, riješeno): vraćanje verzije i prihvaćeni prijedlog nastavnika ostaju anotacija uz potpisani lanac. Daniel je to potvrdio 22. 12. 2026. Nova vrsta potpisanog događaja se ne uvodi.
  - Tekst i njegove promjene dio su potpisanog lanca. Podatak da je promjena bila vraćanje verzije ili prihvaćeni prijedlog zapisuje poslužitelj zasebno (`evidence.revision_restore` i zapis primjene prijedloga), a reprodukcija ga vraća u poljima `restores` i `suggestions`.
  - Ta oznaka nije dio potpisa. Nijedan tekst, izvoz ni potvrda ne smiju tvrditi da je potpisana.
- **ARH-R6** (Lab): parser zapisa iz tipova ugovora. Ručna kopija je već jednom pukla (#133).
- Uz otvorene PR-ove:
  - WEB #2625: test prebacivanja brzi ↔ puni uz pauzu i brzinu.
  - WEB #2624: cilj „verzija” vrijedi i za nastavnika.

#### Faza 7: cjevovod ugovora i čišćenje

- **ARH-G1** (WEB): CI uspoređuje `migration-contracts.generated.json` sa serverskim `openapi/v1.json` ili objavljuje paket 3.4. Danas je ugovor usklađen (814 operacija, 0 razlika), ali to ništa ne čuva.
- **ARH-G2** (WEB): ukloniti `createApi() as unknown as XCall`. Mjesta su oko 23 kod studenta i 5 kod admina. Test `no-direct-api` treba čitati i podmape.
- **ARH-G3** (WEB): zajednički kod (provenance, paragraph-origin, n09 entry) prelazi u `host/shared`. Uvodi se lint pravilo protiv ciklusa teacher ↔ student (46 i 33 uvoza).
- **ARH-G4** (WEB): `host/nastavnik` ulazi u `host/teacher`. `host/admin` i `host/institution` spajaju se jer danas uvoze jedno drugo.
- **ARH-G5** (WEB, nakon editor sesije): ugasiti naslijeđe.
  - Korijenski `src/app` i `src/components/{teacher,student,admin}`.
  - 53 iznimke u `no-direct-api.baseline.json`.
- **ARH-G6** (WEB): mrtve module montirati ili obrisati:
  - `student/qual-search`, `student/portable-record`;
  - `teacher/rubric-history`, `teacher/similarity-categories`.
  - Ispravak 22. 12. 2026.: `student/statistical-analysis` i `admin/institution-config/user-defaults.ts` se koriste i ne brišu se.

#### Faza 8: ekrani za gotove serverske funkcije

Ovo nije nalog za gradnju. Gradnju odobrava orkestrator. Stavke su pripremljene u [ULOGE-ZADACI](../ULOGE-ZADACI.md) i [EKRANI-ZADACI](../EKRANI-ZADACI.md):

| Funkcija | Stavka |
|---|---|
| Obavijesti o incidentima, `platform.service-notices.get` | ZAJ-4 |
| Izvoz osobnih podataka, `profile.my-data-exports.post` | ZAJ-5 |
| Pregled pristupa i izvoz | ADM-PRI-1 |
| Odlazak osobe | ADM-ODL-1 |
| Istek uloge (upis postoji, čitanje ne) | ADM-IST-1-SRV, ADM-IST-1 |
| Zaključak rada | NTE-ZAK-1, STE-ZAK-1 |

Ispravak 22. 12. 2026.: ekran već imaju kalendar kao pretplata za studenta (WEB `host/settings/calendar/port.ts:54`; pretplata nastavnika je i dalje posao, NTE-KAL-1), anonimno ocjenjivanje (`host/teacher/anonymous-grading/port.ts:55,58`) i glasovni komentar (`host/studio-audio/`).

### 4a. Stanje na mainu, 24. 12. 2026.

Pregledano na: SRV `f17b6758`, WEB `febb9cf4`. APS `9c7db17f`, APF `57595ee4` i Lab `f17205e` nisu ponovno čitani, pa za njih vrijedi pregled od 22. 12. Redci S8c, A3, D1, E5, R1, G2, G3, G5 i G6 osvježeni su 24. 12.; ostali vrijede od 23. 12. Kod je samo čitan, a testovi za ovaj pregled nisu pokretani. „Spojeno” znači da je PR na mainu, ali da kod nije pregledan redak po redak. „Otvoreno” znači da stavka ili njezin navedeni dio nije na mainu. Putanje u WEB-u bez prefiksa su pod `packages/app/src/`.

| ID | Stanje | Dokaz ili što nedostaje |
|---|---|---|
| S1, S2, S4, S5 | spojeno | SRV #1854, #1855, #1859, #1860. Utvrđeno da je kod na mainu, ali nije pregledan redak po redak. |
| S3 | gotovo | SRV `server/contracts/schema/second-factor-class.ts`, `second-factor-gate.test.ts` |
| S6 | gotovo | WEB `packages/app/next.config.ts:39-44`, `packages/app/e2e/http-zaglavlja*.spec.ts` |
| S7 | djelomično | Kod je spojen u SRV, APS i APF. Uvođenje u okruženju nije provjereno. |
| S8a | spojeno | SRV #1906. Kod nije pregledan redak po redak. |
| S8b, S8d, S8e | spojeno | SRV #1924 i #1938 (S8b), #1935 (S8d), #1926 (S8e) |
| S8c | gotovo | SRV #1942, #1946, #1950, #1951, #1958 i WEB #2879. Uključivanje u sučelju odobrio je vlasnik (Ductus #2077, c.8032870177). Baza, poslužitelj i web uvode se u istom prozoru. |
| S9a, S9b, S9c, S9d | spojeno | SRV #1926 (S9a), #1939 i #1945 (S9b), #1919 (S9c), #1934 i #1939 (S9d); WEB #2881 (S9d) |
| S5h | spojeno | SRV #1926 |
| W1 | spojeno | WEB #2844, ušao kroz #2886 |
| W2, W3, W4 | spojeno | WEB #2894 (W2), #2881 (W3 i W4) |
| A3 | gotovo, dio predan | `institution.users.get` ima handler (SRV #1925) i poziv u webu (WEB `host/institution/users/users.ts`). Rute `work-profile` (SRV `CONTRACT_ONLY`) pripadaju zadatku ED-OGL-2 linije uređivača. |
| B1 | gotovo | SRV `server/contracts/routes/profile.ts:134-135`, WEB `host/signin/unconfirmed.ts:5` |
| B2 | gotovo | WEB `routes.ts:355` |
| B3 | gotovo | WEB `host/shell/active-space/`, `host/SignedInHost.tsx:48,49,97,203` |
| B4 | gotovo | WEB `src/client/api.ts:752` (od korijena repozitorija) |
| B5 | gotovo | SRV `20261226460000_institution_registry.sql`, `server/http/internal-institutions.ts:128`; APS #28 |
| C1 | spojeno | Vraćanje na doradu, kriteriji, zaključak i ocjena primaju prikazanu predaju (SRV `server/contracts/routes/`: `return-for-revision.ts:31`, `teacher-working-criteria.ts:107`, `work-conclusion.ts:106`, `work-rubric.ts:126,527`). Dopune su u SRV #1926, a jedan ključ zahtjeva po pritisku u WEB #2913. |
| C2 | gotovo | Vraćanje na doradu, bodovi i ocjena šalju prikazanu predaju (WEB `host/editor/work/review/ReviewHost.tsx`, `host/teacher/work/rubric/RubricMarks.tsx:92`, `WorkGrade.tsx:92`), #2913. |
| D1 | gotovo | Imenovanje i pretraga osoba: SRV #1947, WEB #2949 (`host/institution/appointments/PersonSearch.tsx`). |
| D2 | gotovo | WEB `host/institution/deletion-requests/read.ts:7,9,10`, SRV `server/http/work-deletion/index.ts` |
| D3 | gotovo | Prijedlog: WEB `host/institution/legal-addendum/read.ts:8,9`. Popis i odluka (D3g): `host/operator/legal-addendum-proposals/read.ts:6,7`, #2881. |
| D4 | gotovo | WEB `host/institution/course-handover/handover.ts:48`. D4c je spojen, SRV #1926. |
| E1 | gotovo | WEB `src/client/student-deadline-requests.ts:110,129`, `src/client/deadline-requests.ts:72,110` (od korijena) |
| E2 | gotovo | WEB `src/client/mentorship-requests.ts:110-118` (od korijena) |
| E3, E4 | spojeno | WEB #2872, `host/student/submission/declaration/DeclarationCorrection.tsx`, `host/student/submission/withdraw/` |
| E5 | gotovo | SRV #1937, #1941, #1943, #1947, #1956; WEB #2906, #2949 (zaključana tema), #2964 (predani rad zadržava stil iz trenutka predaje, D-332), #2981 (pragovi za vrste podrijetla; dva su ukinuta prema D-343 i D-345, WEB #3009). Stil na razini kolegija ne treba, jer pravila citiranja pripadaju ustanovi (D-298). |
| E6 | spojeno | WEB #2857, nastavnička strana `host/teacher/direct-edit/port.ts:8`. Samo automatsko prihvaćanje namjerno je isključeno (`TEACHER_SUGGESTION_AUTO_APPLY`). |
| E7 | gotovo | WEB `host/teacher/comment-bank/port.ts:139` zove `teacher.comment-bank-use.post` nakon umetanja (`BankPicker.tsx:51`, `host/teacher/comments/TeacherCommentsPanel.tsx:386`); SRV #1880. |
| E8 | gotovo | WEB `host/operator/operator-actions/read.ts:3`, `host/operator/operator-log/read.ts:4` |
| R1 | gotovo | WEB `host/teacher/n09/ReplayBeginning.tsx` s testom (prikaz počinje prvom stranicom), `src/client/replay-record/replay-scale.test.ts` i `packages/app/e2e/replay-scale.spec.ts`. |
| R2 | gotovo | SRV `server/evidence/replay.ts:85-90,390-399` |
| R3 | gotovo | Mrtvi fork motora više nije na mainu. |
| R4 | gotovo | SRV #1867, WEB #2724, `packages/app/e2e/replay-parity.spec.ts` |
| R5 | riješeno odlukom | SRV `docs/contracts/replay-restores-v1.md:49` |
| R6 | odgođeno | Lab #136 čeka 1. 1. 2027. |
| WEB #2625 | gotovo | WEB `packages/app/e2e/replay-quick.spec.ts:70` |
| WEB #2624 | gotovo | Cilj „verzija” sada vrijedi i za nastavnika (WEB `host/shared/replay-entry/entry.ts:87`, `replayEntry`), a predana verzija otvara se parametrom `predano` (`entry.ts:77`), #2920. |
| G1 | gotovo | Posao `contract-drift` je dio `ci-ok` (WEB `.github/workflows/ci.yml:921-944`). Strog je za izmjene ugovora i klijenta, za grane vlaka i izvan PR-a, a inače je savjetodavan. |
| G2 | gotovo | WEB #2981. Novu pretvorbu ne pušta `host/no-direct-api.test.ts`; jedna iznimka je imenovana i obrazložena u testu. |
| G3 | gotovo za dogovoreni dio | WEB #2997: `provenance`, `paragraph-origin` i `n09/entry` su u `host/shared/`. Granicu čuva `host/teacher-student-border.test.ts`; popis smije imati još najviše 60 starih uvoza i samo se smanjuje. |
| G4 | gotovo | WEB `host/admin/` i `host/nastavnik/` više ne postoje. |
| G5 | gotovo | WEB #2992 i #3018: stara aplikacija (`src/app`) i odložene stranice (`src/_cekanje`) su obrisane. Zamjene, testovi i tri svjesno izostavljena mjesta su u WEB `docs/nalazi/arh-g5-naslijede.md`. U `src/components` i `src/client` ostaje samo ono što nova aplikacija još uvozi. |
| G6 | riješeno odlukom | Četiri modula ostaju jer svaki čeka svoj zadatak: WEB `docs/nalazi/arh-g6-mrtvi-moduli.md`. |

**Odluke.** Provedene su O4 (B3), O5 (B1) i O8 (D4). O1 je provedena u kodu, a uvođenje prijave administratora nije provjereno (S7). Za O2 (S5) i O6 (S1) kod je spojen, bez pregleda redak po redak. O3 je provedena (D1). O7 je provedena: vrijedi vrijednost osobe, zatim ustanove, a zadano je `courses_and_mentors` (SRV `server/domain/settings/catalogue.ts:668`, `20261227375000_conversation_allow_from_default.sql`).

**Nalazi iz §2.** Reprodukcija starijih predanih verzija je na mainu (WEB #2920), kao i oznaka viđene revizije (SRV #1931 kroz #1934, WEB #2908). Obrana je zaseban zadatak OBRANA-RUTE-WEB, izvan ovog plana.

#### Predaja liniji uređivača

Ove dijelove sesije ARH ne diraju:

| Što | Mjesto (WEB) | Što treba |
|---|---|---|
| Reprodukcija starijih predanih verzija | `host/teacher/n06/VersionsDialog.tsx:48` | Ništa, spojeno je: gumb otvara odabranu predanu verziju (`pinReplay`, WEB #2920). |
| Obrana | `host/defence.ts`, `host/teacher/n06/StudioDefence.tsx` | Zaseban zadatak OBRANA-RUTE-WEB: obrana ide kroz rute `work.defence.*`, a prije koda dolazi prijedlog s pravilnicima fakulteta. |
| Korištenje banke komentara | `host/teacher/comments/TeacherCommentsPanel.tsx:386`, `host/teacher/comment-bank/BankPicker.tsx:51` | Ništa, spojeno je: korištenje se bilježi nakon umetanja (E7). |
| Rute `student.work-profile.get/.patch` i `teacher.work-profile.get` | SRV `CONTRACT_ONLY`, u webu nema poziva | Zadatak ED-OGL-2. |

### 5. Što je dobro i ne treba dirati

- Autorizacija je na jednom mjestu (kolačić → `withActor` → `app.*` RPC i RLS). Uloga se ne čita iz tijela zahtjeva.
- Tenant izolacija kod admina ustanove drži: tuđa ustanova i samopotvrda uloge daju isti 404.
- Prijenos mentorstva prekida pristup radu (`mentorship.ended_at`).
- Registri ruta su usklađeni: 143 stranice odgovaraju 140 zapisa u `PAGES`, bez mrtvih ruta.
- Ugovor front ↔ server je danas usklađen.
- Operaterski lanac je fail-closed, a odgovori ne nose radni sadržaj.
- D-09 se poštuje.

### 6. Sljedeći korak

Odluke su donesene. Iz §4a ostaju S7 (provjera uvođenja u okruženju) i R6 (od 1. 1. 2027.); PR-ovi se javljaju na Ductus #2083. Orkestrator mapira ID-eve `ARH-*` na `red.json`.
