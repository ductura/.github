# Ductura — kanonski plan (sažetak)

Ovo je **jedan izvor istine** za smjer razvoja Ducture. Detalji su u prilozima; kad se razilaze, vrijedi redoslijed: odluke vlasnika (Daniel) → ovaj dokument → `PLAN-MIGRACIJE.md` → nalozi pisaca.

- Zajednički izgled i ponašanje u WEB-u i prototipu uređuje [§7 pravila dizajna](DIZAJN-PRAVILA.md#7-popisi-izbornici-i-dijalozi-u-aplikaciji). Posebni planovi ekrana dopunjuju ga samo razlikama. Red provedbe ostaje isti.
- Detaljni plan i pravila: [`PLAN-MIGRACIJE.md`](PLAN-MIGRACIJE.md)
- Trenutačno stanje (generirano iz reda zadataka): [`STANJE.md`](STANJE.md)
- Povijest: [`PLAN-ARHIVA.md`](PLAN-ARHIVA.md)
- Izvršni red zadataka: `_raspored/red.json` (orkestrator, lokalno); svaki zadatak u redu mora se moći svesti na stavku ovog plana.

Mijenja se samo kroz PR u ovom repozitoriju. U `main` ulazi tek na Danielov „Spoji n”.

Master plan 5.0 ([`DUCTURA-MASTER-PLAN-5.0.md`](DUCTURA-MASTER-PLAN-5.0.md)) nakon Danielova spajanja postaje jedini glavni plan Ducture. Do spajanja ovaj `PLAN.md` ostaje izvor istine. Nakon spajanja `PLAN.md` i specijalizirani planovi ostaju izvori detalja i povijesti, ne konkurentski glavni planovi, a opseg pilota ovim se ne širi.

## 1. Cilj

Pilot na fakultetu s probom stvarnog toka **22. 2. 2027.**: student piše u editoru Ducture → verzije se sinkroniziraju i potvrđuju na poslužitelju → predaja → nastavnik vidi predaju, komentira i daje povratnu informaciju; ocjena se upisuje u Merlinu (NF-5, PG-10). Samo izmišljeni podaci do pravnog mišljenja i DPIA.

**Opseg pilota (Daniel 24. 11.: „sve što je sada u pilotu ostaje u pilotu”):** opseg se ne smanjuje. Mijenja se samo redoslijed (odjeljak 5). U pilot ne ulazi ništa novo; nove ideje idu na popis „nakon pilota” u [`PRIJEDLOZI-2411.md`](PRIJEDLOZI-2411.md). Iznimka (Daniel 24. 12. 2026.: „Sve ide u pilot”): stavke označene „za pilot” u [`NOVE-FUNKCIJE-2.md`](NOVE-FUNKCIJE-2.md); kontrolne točke iz odjeljka 4 ostaju iste.

## 2. Gdje živi kod

Od 29. 11. 2026. poslužitelj i web razvijaju se na `main`. Migracijske grane `migracija/kopija-ductus-backend` i `migracija/kopija-ductus-front` ostaju samo kao zapis staroga stanja: na njih se ne grana. Gdje ovaj plan spominje integracijsku granu ili migracijsku bazu, sada vrijedi `main`.

| Dio | Repo | Grana za razvoj |
|---|---|---|
| Web aplikacija (Vite host) | `Institution_front_web_chrome`, samo `packages/app/src/host/` | `main` |
| Poslužitelj, baza, ugovori | `Institution_server` | `main` |
| Učitavanje aplikacije | `Preloader` | — (zadnji u `main`) |

Stari Next kod (`src/app`) je uklonjen iz `main` (provjereno 26. 12. 2026.). Ostali repoi (mobile, desktop, Web_other) čekaju odluku nakon probe.

## 3. Vrata (redom, bez preskakanja)

| Vrata | Uvjet | Tko provjerava |
|---|---|---|
| **V1 — zelena baza** | `ci-ok` zelen na integracijskoj grani, zaštita grane uključena (`ci-ok` obavezan). Crvena baza se popravlja prije svega drugog. | orkestrator |
| **V2 — stvarni tok** | A01–A05 dokazani na stvarnom stogu (INT-10 / DAN-887): pokretanje kroz Preloader, potvrda primitka prije „na poslužitelju”, idempotentno ponavljanje, stvarni restart poslužitelja, svjež kontekst s četiri jednake vrijednosti, `vs-run.json` s tri SHA-a. Dokaz vrijedi samo kao `ok: true` na **trenutnim** glavama, spremljen u bazu PR-om; zeleni run na starijoj trojci ne vrijedi. | graditelj (lokalno) |
| **V3 — izgled** | Vizualni rad (VIZ) tek nakon V1 i V2; tokeni (`globals.css`) se ne diraju, kontrast se popravlja tokenima, ne isključivanjem axe-a. | orkestrator |
| **V4 — `main`** | „Spoji n” repo po repo, Preloader zadnji. Prije toga neovisni pregled svih kritičnih promjena. | Daniel |

## 4. Kontrolne točke

| Datum | Što mora biti istina |
|---|---|
| **30. 11. 2026.** (prošla) | V1 na WEB i SRV; V2 (DAN-887) dokazan. Zadnji `vs-run.json` u `main` je `ok: true` od 24. 11. 2026., na tadašnjim glavama; za trenutne glave treba novi dokaz. |
| **15. 1. 2027.** | Tokovi probe A01–A10 rade na stvarnom stogu i prikazuju istinu; stavke stupca „nužno za probu” (40) gotove; sustavni posao (`sistem.yml`) dio `ci-ok`. |
| **22. 2. 2027.** | Proba stvarnog toka s fakultetom. Ostale stavke pilota (stupac „nakon 15. 1.”, 73) koje do tada nisu gotove isporučuju se tijekom pilota, po redu iz odjeljka 5; ne izbacuju se iz opsega. |

Procjena (analiza 24. 11., `_analiza/nalog-2411/02c`): pilot traži oko 273–524 jedinice (jedinica = jedna večer rada), a do 15. 1. je realno 55–65. Zato vrijedi redoslijed, a ne rez: „nužno” prvo, ostalo poslije. Procjena kapaciteta se provjerava na svakoj kontrolnoj točki prema stvarno spojenom poslu.

## 5. Redoslijed rada sada

Pojedini zadaci i njihovo stanje su u `STANJE.md`; ovdje je samo red prioriteta.

1. **Zelene baze.** Sustavni run na trenutnim glavama (ZEL-WEB-SISTEM-GLAVE: INT-03 / A08 pada na koraku izjave od 24. 11.), zadani Preloader u `sistem.yml` prebaciti na `migracija/nextjs`.
2. **V2** na trenutnim glavama, `vs-run.json` u bazu.
3. **Stupac „nužno za probu”** (40 stavki): najprije popravci mrtvih ili neistinitih tokova probe, zatim ostale nužne funkcije (P-1 podrijetlo teksta, P-D1…P-D8, NF stavke označene „nužno”).
4. **Blokade staginga i probe: riješene.** Potpis radi preko ključa u KMS-u (D-71), a `GET /api/v1/ready` na stagingu 26. 12. 2026. vraća `database`, `storage` i `signing` kao `ok`. Docker slika sadrži obrazac izjave za `demo-fakultet`. Ostaje proći A01–A10 na samom stagingu: `ready` potvrđuje da su servisi spremni, a ne da tokovi prolaze.
5. **Stupac „nakon 15. 1.”** (73 stavke) po redu iz `02c`; ono što ne stigne do 22. 2. isporučuje se tijekom pilota. Ovdje su i dorade iz chata 26. 11. (§6d): SRV rute ED-42 (prijedlozi nastavnika: SRV-ED42-PRIJEDLOZI) i ED-43 (slanje dorade: SRV-ED43-DORADA-POSALJI), zatim montaža na WEB-u kad rute uđu u ugovor.
6. VIZ dorada po prototipu (V3).
7. F4 (grana → `main`) je proveden za poslužitelj i web (29. 11. 2026.). Slijede proba i objava po odjeljku „Faze nakon V2” u `PLAN-MIGRACIJE.md`.

### 5a. Red za sesije u oblaku (Daniel, 26. 12. 2026.: „Može da”)

**Izmjena istog dana (Daniel):** editor za pisanje i reprodukcija sa svim funkcijama idu prvi, s više sesija usporedno, a „izgled se doslovno može raditi na kraju svega”. Iznimka od 26. 12. (Daniel): izgled reprodukcije usklađuje se sada, prema [izgled-a](izgled-a/README.md#reprodukcija-rada). Zatim dolaze dodatne vrijednosti za studente i nastavnike. Započeti PR-ovi izgleda se dovršavaju, novi se ne otvaraju. Donji red čeka, osim cjeline 1 i započetih PR-ova iz 2 i 5. Podjela po linijama je u [PLAN-REPRODUKCIJA-I-EDITOR](PLAN-REPRODUKCIJA-I-EDITOR.md) §3a.

**Interaktivni ekrani (Daniel, 26. 12. 2026.: „sva tri ekrana u plan” i „Sva četiri u plan”):** Proba obrane, Karta rada, Pregled radova, Dorada po komentarima, Vježba na primjeru, Gdje grupa zapinje i Zadatak očima studenta rade se prema [odobrenim uzorcima](interaktivni-ekrani/README.md), nakon osnovnih funkcija uređivača i reprodukcije.

**Učenje iz odluka (Daniel, 26. 12. 2026.: „Može da”):** RAZ-9, učenje iz prihvaćenih i odbijenih prijedloga bez teksta rada, prema [RAZUMIJEVANJE-RADA-ML](RAZUMIJEVANJE-RADA-ML.md) §6.7, nakon osnovnih funkcija uređivača i reprodukcije. Dobrovoljni pristanak za učenje na radovima je pitanje C2 u [popisu za pravnika](../pravno/popis-za-pravnika.md), a ne odobren zadatak.

**Krug u cijeloj aplikaciji (Daniel, 27. 12. 2026.: „sviđa mi se ova ideja za uloge, tako da može”):** klik na red ili prazno mjesto pokaže točku, a krug nudi brze radnje studentu, nastavniku, administratoru ustanove i mrežnom inženjeru, prema [uzoru i redu izrade](../../prototipovi/krug-u-aplikaciji/README.md). Počinje nakon kruga u uređivaču. Posebne radnje po ekranu dolaze tek kad je cijela aplikacija gotova.

**Podaci i izračuni u radu (Daniel, 26. 12. 2026.: „Može, upiši u plan i napravi uzorak”):** student iz ankete dobije tablicu, grafikon i brojke ravno u rad, a nastavnik jednim klikom ponovi izračun, prema [opisu](podaci-i-izracuni/README.md). Gradimo sami, u pregledniku, bez vanjske plaćene usluge. Izgled je odobren 26. 12. 2026.; uvoz ide iz CSV-a i Excela, a zatim iz povezane Google tablice. Osam dopuna (čišćenje podataka, izbor postupka, ljestvice, hipoteze, opis uzorka, otvoreni odgovori, prilog, primjer za nastavu) odobreno je istog dana: „Može sve”. Izrada počinje nakon 22. 2. 2027.

Prvotno je vrijedilo dok Codex radi editor i reprodukciju, koji imaju prednost. Gdje se zadaci dodiruju, usklađuju se s njim. Oznake su u [EKRANI-ZADACI](EKRANI-ZADACI.md), [ULOGE-ZADACI](ULOGE-ZADACI.md) i [PLAN-PRIJAVA-ISVU](PLAN-PRIJAVA-ISVU.md).

| Red | Cjelina | Zadaci |
|---|---|---|
| 1 | Završiti započeto: studentski ekrani, Što danas, Predaje, produljenja, izgled A | STE-ZAD-1/2, STE-TJE-2, STE-RAZ-1, STE-KAL-1, STE-KOD-2, STE-UPI-1, NTE-PLO-1, NTE-PRD-1, NTE-PRO-1 |
| 2 | Mentorstvo: potvrda studija kao rezerva za ISVU, slobodna mjesta, izbor do tri mentora | IDN-1-SRV, IDN-1, PAR-MEN-SRV, STE-MEN-1 |
| 3 | Tijek rada za studenta i mentora | STU-TIJEK-RADA, NTE-TIJ-1 |
| 4 | Nastavnikova svakodnevica: podsjetnik za nepredane, predlošci zadataka, banka rubrika | NTE-PRD-1, NTE-ZDK-1 |
| 5 | Prijava i uloge | IDN-4, IDN-7 (ADM-PRI-1, ADM-ODL-1, ADM-IST-1), IDN-17 |
| 6 | Jedan prolaz cijelog puta, od otvaranja kolegija do ocjene, početkom veljače | – |

Cjeline 2, 3 i 4 idu redom, jer trebaju poslužitelj. Cjelina 5 može usporedno. Za kasnije ostaju STE-RAD-2, STE-UPS-2, NTE-NOV-4, AI-2 do AI-9, PLT-* i većina OPR-*.

## 6. Odluke (orkestrator po Danielovu „ti odluči”, 22. 11. 2026.)

1. Kanonski plan je ovaj dokument u `ductura/.github`; `red.json` je samo izvršni red.
2. CI vrata: WEB baza zaštićena s `ci-ok`; sustavni posao ulazi u `ci-ok` nakon tri zelena prolaza poslije INT-10; provjera razlike ugovora nakon regeneracije ugovora; SRV integracijska grana se štiti isto čim joj je CI zelen.
3. Ne spaja se u crvenu bazu; valovi od najviše 2 PR-a.
4. „Kritično” = oznaka `kriticno` ili kritični prag risk-floora. Takvi PR-ovi prije spajanja u integracijsku granu dobivaju neovisni pregled samo za čitanje; u `main` i dalje samo „Spoji n”.
5. `src/app` je zamrznut i briše se kad je INT-10 zelen.
6. Kontrolne točke kao u odjeljku 4.
7. Pri predaji, ako postoji novija nepotvrđena verzija: neblokirajuće upozorenje, zadano „Pošalji najprije zadnju verziju pa predaj”, alternativa „Predaj potvrđenu verziju V<n>” (INT-16).

## 6a. Odluke 24. 11. 2026. (Daniel: opseg pilota ostaje; „sve ostalo ti odluči”)

Iz analize naloga 24. 11. (`_analiza/nalog-2411/`, prijedlozi u [`PRIJEDLOZI-2411.md`](PRIJEDLOZI-2411.md)).

| # | Odluka |
|---|---|
| C12 | Opseg pilota se ne smanjuje (Daniel). Redoslijed kao u odjeljku 5; stupac „nakon pilota” (13 NF stavki) ostaje nakon pilota. |
| C13 | P-1 (podrijetlo teksta) je u pilotu i ostaje: tekst P-1 je konačan (`docs/plan/P-1.md`), a PRODUCT pravilo 4 usklađuje se s njim zasebnim PR-om u Ductusu. NF5-Q4 (ritam po dijelu teksta u pregledu nastavnika) nije u pilotu i ostaje zadržan; ide nakon pilota. |
| C3 | A9 (AI detektor) se ne gradi (D-01, C21). A8 (biometrija tipkanja): vidi §6e, Daniel 26. 11. — ulazi u plan, uz DPIA i izričitu privolu (GDPR čl. 9). |
| C9, C14 | A1 (oznaka skriptiranog unosa) se ne gradi u pilotu, a kao model strojnog učenja nikad (pravilo 13). Ostaje zadržan. |
| C15 | AI asistent je u fazi A isključen (`ai_disabled`); u fazi B tek nakon Q-10, DPIA i pravnog mišljenja. NF-4 se označava „uvjetno”. |
| C22 | Lab se preusmjerava na `packages/app` iza Preloadera. Do tada se rezultati Laba S12–S34 ne navode kao svojstvo proizvoda. |
| C2, C4, C6, C7, C19 | A2, Merlin (LTI, prije A1), Safe Exam Browser, kvalificirani vremenski žig i alternativa bez zapisa (K5, uz D-04) idu nakon pilota. |
| K1–K8 | Pripremaju se kao dokumenti (nacrti u analizi), bez koda. K3 se u pilotu predaje samo kao tekst. Slanje fakultetu, Srcu i potpis su Danielovi. |
| E-pošta | D-241 vrijedi za pilot: obavijesti samo u aplikaciji; e-pošta (P-17, NZ-9) nakon pilota. |
| OA-10 | Uvoz iz Merlina ostaje u pilotu i čeka primjer izvoza od FPZG-a. |
| Ime | „Ductus” u PRODUCT.md i obavijesti o privatnosti mijenja se u „Ductura” (D-186) prije slanja obavijesti FPZG-u. |
| Repoi | Jedan popis: 9 repoa organizacije Ductura; stari Ductus je arhiva i mjesto koordinacije. |
| D-55 | Pravno mišljenje nije D-55 (to je kontrolna točka uživo); referenca u izvještaju se ispravlja. |

## 6b. Odluke i stanje 21.–24. 11. 2026. koje vrijede uz ovaj plan

| Tema | Što vrijedi |
|---|---|
| Faza 3 lokalno (Daniel 23. 11.: „Može, radiš ti sve”) | A01–A10 na stvarnom stogu (Postgres, lažni OIDC, poslužitelj, frontovi iza edgea) radi graditelj lokalno, ulaz `pnpm sve` u Preloaderu. Popravci idu kao PR u migracijske baze, nikad u `main`. 23. 11. lokalno 13/13 PROLAZ (WEB bc2e5f1a, SRV ffb96c57). |
| V3 (Daniel 23. 11.: „pričekajmo A01–A10”) | Uvjet je ispunjen 23. 11. 19:00 (tablica A01–A10 sva PROLAZ, Ductus#2055 c.7110879950), pa su VIZ zadaci otvoreni. Sustavni run na glavama 24. 11. ponovno pada (ZEL-WEB-SISTEM-GLAVE): zeleni V1 ima prednost pred VIZ-om, a novi VIZ zadaci ne pokreću se dok sustavni run ne bude opet zelen. |
| F4 (Daniel 24. 11.: „Može”) | **Provedeno 29. 11. 2026.** za poslužitelj i web; razvoj ide na `main`. Tadašnji uvjeti: PR u `main` (F4-PR-SRV, F4-PR-WEB, F4-PRE-HOST) tek nakon kontrolne točke 30. 11., kad su SRV-MENTOR-3, SRV-MENTOR-3B, NF6-SIFRA-PRIJEDLOG, SRV-ADMIN-2B i SRV-ADMIN-3B spojeni i provjereni na stvarnom stogu (INT-28 do INT-30). Priprema smije odmah (Daniel: „Može da za oboje”): F4-SYNC (main u migracijsku bazu) i F4-PREGLED. Svako spajanje u `main` i dalje traži „Spoji n”. |
| NF-6 pečaćena poruka sebi | Poslužiteljski dio spojen 24. 11. (SRV #676: SRV-NF6-SIFRA, NF6-SIFRA-PRIJEDLOG). Klijent je u `main` (`src/client/sealed-self-note/`). Rok čuvanja ključa i dalje je otvoren za Daniela (ugovor `self-note-sealed-v1.md` §4.5 u Institution_serveru). |
| Pregled na laptopu (Daniel 23. 11.: „Može, postavi 25. 11.”) | Trajni stog s izmišljenim podacima na laptopu za Danielovo klikanje, ne prije 25. 11. 09:48 (LOK-PREGLED-LAPTOP, graditelj). Vide se samo promjene spojene u migracijske baze. Staging i dalje samo na Danielovu riječ. |
| Bilježenje sadržaja tipki (K-1, Ustav v1.9 / P-3, Daniel 21. 11.) | Samo u polju za pisanje u editoru, kao zasebna klasa podataka koja se briše nakon izračuna oznake, najkasnije 30 dana nakon predaje; nikad se ne prikazuje kao zapis tipki. Sa stvarnim studentima tek nakon pravnog mišljenja i DPIA. **Ne ide u red pisaca prije pilota** (detalj u `PLAN-MIGRACIJE.md`, K-1). |
| Dopune Ustava P-1–P-4 | **P-1 je potvrđen** (26. 11. 2026.; konačni tekst `P-1.md`, uneseno u Ustav v1.11) i u pilotu je (C13). P-2, P-3 i P-4 ostaju za kasnije: nacrt-PR-ovi #49, #50 i #63 (i #48 za P-1) zatvoreni su 22. 12. 2026. bez spajanja po Danielovoj odluci, a grane su sačuvane (zadatak ISPIT-PRAVILA-P1-P4). Do potvrde teksta (i pravnog mišljenja za P-3 i P-4) mjerodavne su odluke u ovom planu i `PLAN-MIGRACIJE.md`; ispitni način se ne gradi. |
| Stanje reda | Snimka od 25. 11. 2026. (DAN-1528) iz GitHub REST-a zastarjela je i ne vrijedi kao trenutačno stanje; novije, kad je objavljeno, navodi `STANJE.md`. Brojke zadataka po statusu ovise o `_raspored/red.json`, koji oblak ne vidi; u tom izdanju nisu navedene. |

## 6c. Lekta kao izvor pravila (Daniel 26. 11. 2026.)

Daniel 26. 11.: „slobodno možeš već preuzeti … sa mog lekta repozitorija … ja ti dajem dopuštenje”. Lekta (lekta.hr, `danielrisavi77-create/Lekta`) je Danielova, pa je M4.1 (licenca i pravo redistribucije) riješen za Ducturu.

| Tema | Što vrijedi |
|---|---|
| M4.1 | Riješen: Ductura smije kopirati pravila, profile i predloške iz Lekte. Lekta se samo čita, u nju se ne piše (D-224 ostaje). |
| M4.2 | Paket pravila gradi se u Ducturi kao izvadak iz Lekte, s verzijom (commit Lekte) i testom zanošenja koji uspoređuje izvadak s tim commitom. Prvi fakultet je FPZG. |
| Izvori za FPZG | `.claude/katedra-pkg/katedra-lite/references/fakulteti/fpzg.json`, `.claude/katedra-pkg/fpzg-diplomski/assets/fpzg-diplomski.json`, `references/{struktura,stranice-i-izvori,kucni-stil}.md`, `assets/ref_fpzg.docx` (naslovnica i stilovi), `data/profiles/fpzg-partial.json`, `data/title-pages/`, službene upute u `data/sources/fpzg/`. |
| C-19 „Pravila oblika” | Sadržaj je zadan: pravila oblika FPZG-a iz izvatka. Provjera je samo formalna i informativna, nikad ne blokira predaju (D-222). |
| C-12 | Lektini profili kao postavka ustanove dolaze iz istog izvatka (SRV-7E, SRV-1101). |
| Ostali fakulteti | `data/profiles/` (364) i `data/sources/` ulaze istim putem kad pilot dobije drugu ustanovu; ne u pilotu. |
| OA-10 | Lekta nema primjer izvoza popisa studenata iz Merlina ili ISVU-a. OA-10 i dalje čeka primjer izvoza (izmišljeni podaci); format se ne izmišlja. |

## 6d. Odluke u chatu 26. 11. 2026. (Daniel)

| Tema | Što vrijedi |
|---|---|
| Q-10 / D-194 | OpenAI, ali bez API kredita koje plaća Ductura ili fakultet: student se spaja svojim ChatGPT računom i koristi svoju pretplatu. Izvedivost je potvrdio Daniel 26. 11.: OpenAI nudi „Sign in with ChatGPT” za vanjske aplikacije (developers.openai.com/siwc); uvjete programa provjerava pisac prije gradnje. Anketa C15 „Uključen” (§6e): gradnja je dopuštena; za prave studente `ai_disabled` dok ne stigne pravno mišljenje (C16). |
| ED-42 | Nove SRV rute za prijedloge nastavnika (list, post, accept, reject) nad postojećom domenom `server/collaboration/suggestions`: zadatak SRV-ED42-PRIJEDLOZI (kritičan). |
| ED-43 | Nova radnja `send` u `collaboration.revision-requests.post` (slanje dorade, runda +1): zadatak SRV-ED43-DORADA-POSALJI (kritičan). |
| I340 | WEB PR-ovi #340, #341 i #343 (revizije pariteta) zatvoreni bez spajanja. |

## 6e. Odgovori ankete 25.–26. 11. 2026. (Daniel)

Daniel je odgovorio u anketi odluka (artifact „Odluke Ductura”) i 26. 11. u chatu dopustio da se odgovori upišu u plan. Gdje se razlikuju od §6a, vrijedi ovaj odjeljak. Upis u plan nije nalog za gradnju: zadaci za nove funkcije idu u red tek kroz plan PR i Danielovo odobrenje (bez novog koda dok to ne stigne, Daniel 26. 11.).

| # | Pitanje | Odgovor | Posljedica |
|---|---|---|---|
| C12 | Rez opsega za pilot | Sve iz plana ide u pilot | Nema reza; stupci „nužno” i „nakon 15. 1.” ostaju u pilotu (kao §6a). |
| C13 | Ritam i tekst P-1 | Potvrdi P-1 kakav jest; Q4 (ritam) samo kao sirovi prikaz, nakon 15. 1. | P-1 je potvrđen (konačni tekst `docs/plan/P-1.md`). NF5-Q4 se otpušta kao sirovi prikaz ritma, u stupcu „nakon 15. 1.”. |
| C14 | A1 autotipkač (zastavica) | Da, u pilot | A1 ide u pilot kao zastavica (pravilo 13: nikad model strojnog učenja). Mijenja §6a. |
| C3 | A8 i A9 | Da → razriješeno 26. 11. | Daniel u chatu: „ne želimo AI detektor, ali želimo biometriju tipkanja”. **A8 (biometrija tipkanja) ulazi u plan; A9 (AI detektor) se ne gradi** (C21 ostaje „stani”). A8 su biometrijski podaci (GDPR čl. 9): prije uključenja za prave studente treba DPIA i izričita privola. Gradnja tek kroz stavku u planu. |
| C21 | Detektor | Stani (ne radimo do daljnjeg) | Ništa vezano uz detektor se ne gradi. |
| C15 | AI asistent u fazi A | Uključen | Mijenja §6a: asistent je u fazi A uključen, ali samo preko studentova ChatGPT računa (§6d, Q-10). Izvedivost je potvrdio Daniel 26. 11. (OpenAI „Sign in with ChatGPT”), pa se smije graditi kroz stavku u planu. Za prave studente ostaje `ai_disabled` dok ne stigne pravno mišljenje (C16). |
| Q10 | AI pružatelj | OpenAI | Vidi §6d. |
| C2 | A2 | U pilot | Mijenja §6a. |
| C6 | Safe Exam Browser | U pilot | Mijenja §6a. |
| C7 | Vremenski žig | U pilot | Mijenja §6a; kvalificirani žig traži pružatelja (trošak, Daniel). |
| C19 | K5 | Da, uz D-04 | Kao §6a. |
| C18 | Klauzule K1, K6, K2 | Da | Ulaze u ugovor s FPZG-om (uz Q-3). |
| C4 | Merlin ili ostali LMS | Merlin prvi | Kao §6a. |
| C22 | Lab na `packages/app` | Da | Kao §6a. |
| C16 | 10.000 EUR za pravno mišljenje i pentest | Da, odobreno | Narudžbu i plaćanje radi Daniel. |
| C17 | Pravna osoba | Mora biti d.o.o. (napomena) | Osniva Daniel. |
| C10 | Model cijene | Besplatno u pilotu, kasnije odluka | |
| C1, C11 | D-260, smještaj na Srcu | Čekaj odgovor Srca | |
| C8 | Pitanje Srcu o Clarityju | Ne šalji | Nacrt 04a se ne šalje. |
| C20 | Srce paralelno uz Q-21 | Da, paralelno | |
| C23 | Zamjenik | Još nemam | Ostaje otvoreno. |
| C24 | Erasmus+ | Samo ako FPZG koordinira | |
| DAN-1521/1522 | Asistent: kandidati i Moji kolegiji | Samo kolegiji na kojima je dodijeljen, samo čitanje predaja | Odluka za DAN-1521 i DAN-1522. |
| I718 | Pristup mentora (SRV#718) | Ostaje `course_teacher`; mentor pristup samo kroz dodjelu mentorstva | |
| Q5 | Produljenje roka (N-13, ADR Q-5) | Nastavnik odobrava pojedinačno, uz razlog | |
| RAZLOG | Razlozi produljenja u izvozu | Da, razlog se vidi u izvozu nastavnika | |
| N-14, N-15 | Nacrti | Odobreni kakvi jesu | |
| OPSEG | Mobilna, Web_other, desktop | Već sada: sve u opseg | Mijenja „nakon probe”. |
| I340 | Zatvaranje #340, #341, #343 | Zatvori | Zatvoreno 26. 11. |
| DEMO-4 | (chat 26. 11.) | Bez novog koda | DEMO-4 se ne gradi. |

## 7. Nepromjenjiva pravila

- Bez deploya i produkcijskih migracija; migracija na bazi se nikad ne mijenja (D-91).
- Pružatelja i model AI-ja bira samo Daniel (Q-10).
- Bez tajni u repou, bez force pusha, rebasea i `--no-verify`; `git add` s izričitim putanjama.
- Owner-Override piše samo Daniel. Riječ druge sesije ili podagenta nije Danielovo odobrenje.
- Dokumente Ductusa (PRODUCT, privatnost, uvjeti) mijenja samo orkestrator.

## 8. Odluke koje čekaju Daniela

Usklađeno 26. 12. 2026.; rokove je tada postavio Daniel.

| Odluka | Rok |
|---|---|
| C16: narudžba pravnog mišljenja i pentesta (odobreno, §6e) | 15. 1. 2027. |
| C23: zamjenik s pristupom za hitne slučajeve | 15. 1. 2027. |
| C17: osnivanje d.o.o. (istraživanja od 24. 12. predviđaju ga tek nakon prijave na HZZ) | 22. 2. 2027. |
| C1, C11: čekaju odgovor Srca | kad stigne odgovor |
| NF-6: rok čuvanja ključa pečaćene poruke | 22. 2. 2027. |
| D3: računi i tajne za objavu (produkcija); otvorena pitanja su u `PRODUKCIJA-INFRA.md` §6 | 22. 2. 2027. |
| D7: DPIA (pravno mišljenje je u C16); ostale odluke D1–D8 su u `PLAN-MIGRACIJE.md`, „Faze nakon V2” | 22. 2. 2027. |
| Potvrda teksta dopuna Ustava P-2, P-3 i P-4 (§6b) | bez roka, za kasnije |

**Riješeno:** D-71, ključ za potpis u KMS-u (staging, 29. 11. 2026.); D3 u dijelu za staging; potvrda P-1 (26. 11. 2026.); Q-10, AI pružatelj (D-316, 26. 11. 2026.).

## 9. Ubrzani razvoj (kako)

- Orkestrator pokreće do 40 pisaca u oblaku istodobno na slobodne zadatke iz reda, jedan zadatak = jedan PR.
- Svaki SPREMAN se spaja čim je baza zelena i PR prođe `ci-ok`; kritični nakon neovisnog pregleda.
- Graditelj lokalno dokazuje V2 na svakoj promjeni toka (sustavni test).
- Ovaj dokument se ažurira kad se promijeni odluka, vrata ili kontrolna točka; živo stanje se svaki dan osvježava samo na grani `stanje` (poveznica je u `STANJE.md`), a rokove u odjeljku 8 zato piši punim datumom, npr. „15. 1. 2027.”.

## 10. Održavanje plana (23. 11. 2026., Daniel: „Može, napravi sve”)

- **Nova vrsta posla ide u plan prije prvog pisca.** Ako zadatak ne može navesti stavku ovog plana ili `PLAN-MIGRACIJE.md` (kao staging 23. 11.), orkestrator najprije otvori PR s dopunom plana pa tek onda pokreće pisce. Dopuna smije ući u isti dan; ne čeka „Spoji n” da bi se posao počeo, ali mora postojati kao PR.
- **Jedan izvor, ostalo snimke.** Mjerodavan je `docs/plan/` u ovom repozitoriju. Kopija u Institution_serveru (`docs/plan/PLAN-MIGRACIJE.md`), orkestratorova `_raspored/plan-snimka.md` i artefakt s pregledom plana su snimke za čitanje. Uređuju se samo ovdje; snimke osvježava `node _raspored/sinkro-plan.mjs` (`--provjeri` javlja zastarjelu kopiju, `--repo <klon>` osvježava kopiju u drugom repou, koja zatim ide kroz PR).
