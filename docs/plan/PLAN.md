# Ductura · kanonski plan razvoja

**Verzija 5.0 · jedini izvor za razvoj je `ductura/.github:main/docs/plan/PLAN.md`.**

Na početku i pri nastavku rada pročitaj ovaj plan na aktualnom `main`. Zabilježi puni SHA, dio plana, ID zadatka i dokaz koji treba prikupiti. Priloge čitaj na istoj reviziji. Ako se revizija promijenila, provjeri razliku prije nastavka. Bez pristupa planu ne preuzimaj prioritete iz snimke.

- Za sve postojeće i buduće ekrane svih uloga obvezni su Sky Blue i uzor Moji zadaci (v153, G81–G83). Zajednički izgled i ponašanje u WEB-u i prototipu uređuje [§7 pravila dizajna](DIZAJN-PRAVILA.md#7-popisi-izbornici-i-dijalozi-u-aplikaciji). Posebni planovi ekrana dopunjuju ga samo razlikama. Red provedbe ostaje isti.

Uvod (§1–12) određuje kako primijeniti [razradu Mastera 5.0](#razrada-mastera-50) iz PR-a #336. Oznake poglavlja 1–40 u tehničkim prilozima odnose se na razradu. Datirane procjene, statusi i prijedlozi u njoj ostaju referentni presjeci. [Živo stanje](STANJE.md) i dokaze provjeri prije dodjele.

## 1. Cilj

Pilot na fakultetu s probom stvarnog toka **22. 2. 2027.**: student piše u editoru Ducture → verzije se sinkroniziraju i potvrđuju na poslužitelju → predaja → nastavnik vidi predaju, komentira i daje povratnu informaciju; ocjena se upisuje u Merlinu (NF-5, PG-10). Samo izmišljeni podaci do pravnog mišljenja i DPIA.

## 2. Odobreni opseg

**Opseg pilota (Daniel 24. 11.: „sve što je sada u pilotu ostaje u pilotu”):** opseg se ne smanjuje. Mijenja se samo redoslijed (odjeljak 5). U pilot ne ulazi ništa novo; nove ideje idu na popis „nakon pilota” u [`PRIJEDLOZI-2411.md`](PRIJEDLOZI-2411.md). Iznimka (Daniel 24. 12. 2026.: „Sve ide u pilot”): stavke označene „za pilot” u [`NOVE-FUNKCIJE-2.md`](NOVE-FUNKCIJE-2.md); kontrolne točke iz odjeljka 9 ostaju iste.

Odobreni zahtjevi iz [kataloga migracije](PLAN-MIGRACIJE.md), registra i priloga ostaju u opsegu prema svojim odlukama. Mobilna aplikacija, Web_other i desktop uključeni su od odluke OPSEG (§6e). Uključivanje u opseg samo po sebi ne određuje val isporuke.

## 3. Arhitektura i odgovornosti

Od 29. 11. 2026. poslužitelj i web razvijaju se na `main`. Migracijske grane `migracija/kopija-ductus-backend` i `migracija/kopija-ductus-front` ostaju samo kao zapis staroga stanja: na njih se ne grana. Gdje ovaj plan spominje integracijsku granu ili migracijsku bazu, sada vrijedi `main`.

| Dio | Repo | Grana za razvoj |
|---|---|---|
| Web aplikacija (Vite host) | `Institution_front_web_chrome`, samo `packages/app/src/host/` | `main` |
| Poslužitelj, baza, ugovori | `Institution_server` | `main` |
| Učitavanje aplikacije | `Preloader` | — (zadnji u `main`) |


Domena proizvoda je `ductura.org` (DAN-954).

Za granice administracije, institucionalnih servisa, klijenata i zajedničkog koda vidi [odgovornosti](PLAN-MIGRACIJE.md#arhitektura-i-granice-rada) i poglavlje 5 razrade.

## 4. Faze i ovisnosti

F0–F11 iz poglavlja 9 razrade označavaju razvojne cjeline. Stare oznake migracije (npr. F4 za prelazak na main) ostaju povijesne. Pripremne faze 0.1–0.6 odnose se na orkestratora. Ne preskači preduvjete, ljudske odluke ni provjere pri paralelnom radu.

## 5. Prioriteti i redoslijed

Najprije provjeri zelenu bazu i V2 na aktualnim revizijama. Zatim ukloni blokade stvarnog toka A01–A10 i dovrši 40 nužnih stavki. Za 40 stavki vrijedi rekonstrukcija od 29. 12. u [dijelu 1](MASTER-5-DIO-1-40-STAVKI.md). Ostale 73 stavke ostaju u pilotu. Editor i reprodukcija imaju prednost prema §5a. Za prioritete P0–P4 vidi poglavlje 8 razrade.

[Operativni red](MASTER-5-OPERATIVNI-RED-ZADATAKA.md) čuva ID-eve, uvjete i dokaze. [Matrica](MASTER-5-MATRICA.md) predlaže raspodjelu istih zadataka. Lokalni `_raspored/red.json` služi dodjeli. Ne mijenjaj status na temelju same matrice ili spojenog PR-a.

Prije probe provjeri P-1, P-D1…P-D8 i nužne NF stavke. Preostale stavke iz `02c` isporučuj tijekom pilota. Za ED-42 i ED-43 prvo uskladi SRV-ED42-PRIJEDLOZI i SRV-ED43-DORADA-POSALJI s ugovorom, zatim poveži WEB. Na svakoj kontrolnoj točki provjeri kapacitet prema stvarno spojenom radu.

### 5a. Red za sesije u oblaku (Daniel, 26. 12. 2026.: „Može da”)

**Izmjena istog dana (Daniel):** editor za pisanje i reprodukcija sa svim funkcijama idu prvi, s više sesija usporedno, a „izgled se doslovno može raditi na kraju svega”. Iznimka od 26. 12. (Daniel): izgled reprodukcije usklađuje se sada, prema [izgled-a](izgled-a/README.md#reprodukcija-rada). Zatim dolaze dodatne vrijednosti za studente i nastavnike. Započeti PR-ovi izgleda se dovršavaju, novi se ne otvaraju. Donji red čeka, osim cjeline 1 i započetih PR-ova iz 2 i 5. Podjela po linijama je u [PLAN-REPRODUKCIJA-I-EDITOR](PLAN-REPRODUKCIJA-I-EDITOR.md) §3a.

**Prva verzija (Daniel, 31. 12. 2026.: „Može da. Razdijeli ih, ali nemoj ih zaboraviti”):** do probe na fakultetu rade se samo editor, reprodukcija, predaja i osnovno ocjenjivanje. Ostalo ocjenjivanje, izvještaji za fakultet, grupni rad i tehnički crteži dolaze poslije probe. Nijedna kartica se ne briše: oba popisa su u [FAZE](reprodukcija-i-editor/FAZE.md), a iznimke u [PRVA-VERZIJA](reprodukcija-i-editor/PRVA-VERZIJA.json). Započeti PR-ovi se dovršavaju.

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

## 6. Uvjeti prihvata i vrata (redom, bez preskakanja)

| Vrata | Uvjet | Tko provjerava |
|---|---|---|
| **V1 — zelena baza** | `ci-ok` zelen na integracijskoj grani, zaštita grane uključena (`ci-ok` obavezan). Crvena baza se popravlja prije svega drugog. | orkestrator |
| **V2 — stvarni tok** | A01–A05 dokazani na stvarnom stogu (INT-10 / DAN-887): pokretanje kroz Preloader, potvrda primitka prije „na poslužitelju”, idempotentno ponavljanje, stvarni restart poslužitelja, svjež kontekst s četiri jednake vrijednosti, `vs-run.json` s tri SHA-a. Dokaz vrijedi samo kao `ok: true` na **trenutnim** glavama, spremljen u bazu PR-om; zeleni run na starijoj trojci ne vrijedi. | graditelj (lokalno) |
| **V3 — izgled** | Vizualni rad (VIZ) tek nakon V1 i V2; promjene tokena (`globals.css`) ograničene su na odobrene globalne odluke iz §7 pravila dizajna, kontrast se popravlja tokenima, ne isključivanjem axe-a. | orkestrator |
| **V4 — `main`** | „Spoji n” repo po repo, Preloader zadnji. Prije toga neovisni pregled svih kritičnih promjena. | Daniel |

Za svaku fazu primijeni poglavlje 35 i kriterije pojedinog zadatka. Ispod su dokumentirane odluke po datumu. Kasnije odluke imaju prednost u istom predmetu. Provedene migracije i zaključene provjere ne pokreći ponovno samo zbog starog zapisa.

### Odluke (orkestrator po Danielovu „ti odluči”, 22. 11. 2026.)

1. Kanonski plan je ovaj dokument u `ductura/.github`; `red.json` je samo izvršni red.
2. CI vrata: WEB baza zaštićena s `ci-ok`; sustavni posao ulazi u `ci-ok` nakon tri zelena prolaza poslije INT-10; provjera razlike ugovora nakon regeneracije ugovora; SRV integracijska grana se štiti isto čim joj je CI zelen.
3. Ne spaja se u crvenu bazu; valovi od najviše 2 PR-a.
4. „Kritično” = oznaka `kriticno` ili kritični prag risk-floora. Takvi PR-ovi prije spajanja u integracijsku granu dobivaju neovisni pregled samo za čitanje; u `main` i dalje samo „Spoji n”.
5. `src/app` je zamrznut i briše se kad je INT-10 zelen.
6. Kontrolne točke kao u odjeljku 9.
7. Pri predaji, ako postoji novija nepotvrđena verzija: neblokirajuće upozorenje, zadano „Pošalji najprije zadnju verziju pa predaj”, alternativa „Predaj potvrđenu verziju V<n>” (INT-16).

### 6a. Odluke 24. 11. 2026. (Daniel: opseg pilota ostaje; „sve ostalo ti odluči”)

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

### 6b. Odluke i stanje 21.–24. 11. 2026. koje vrijede uz ovaj plan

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

### 6c. Lekta kao izvor pravila (Daniel 26. 11. 2026.)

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

### 6d. Odluke u chatu 26. 11. 2026. (Daniel)

| Tema | Što vrijedi |
|---|---|
| Q-10 / D-194 | OpenAI, ali bez API kredita koje plaća Ductura ili fakultet: student se spaja svojim ChatGPT računom i koristi svoju pretplatu. Izvedivost je potvrdio Daniel 26. 11.: OpenAI nudi „Sign in with ChatGPT” za vanjske aplikacije (developers.openai.com/siwc); uvjete programa provjerava pisac prije gradnje. Anketa C15 „Uključen” (§6e): gradnja je dopuštena; za prave studente `ai_disabled` dok ne stigne pravno mišljenje (C16). |
| ED-42 | Nove SRV rute za prijedloge nastavnika (list, post, accept, reject) nad postojećom domenom `server/collaboration/suggestions`: zadatak SRV-ED42-PRIJEDLOZI (kritičan). |
| ED-43 | Nova radnja `send` u `collaboration.revision-requests.post` (slanje dorade, runda +1): zadatak SRV-ED43-DORADA-POSALJI (kritičan). |
| I340 | WEB PR-ovi #340, #341 i #343 (revizije pariteta) zatvoreni bez spajanja. |

### 6e. Odgovori ankete 25.–26. 11. 2026. (Daniel)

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
| C16 | (iznos je u privatnoj mapi cijene) za pravno mišljenje i pentest | Da, odobreno | Narudžbu i plaćanje radi Daniel. |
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
| Izvoz studentova zapisa za nastavnika: smije li ga nastavnik iznijeti i u kojem opsegu; do odluke nema kartice | bez roka |

**Riješeno:** D-71, ključ za potpis u KMS-u (staging, 29. 11. 2026.); D3 u dijelu za staging; potvrda P-1 (26. 11. 2026.); Q-10, AI pružatelj (D-316, 26. 11. 2026.).

## 9. Pilot i produkcijska spremnost

Kontrolne točke su 15. 1. 2027. za tehničku provjeru i 22. 2. 2027. za fakultetsku probu. Prema #344 i #345 zadatke raspoređuj po ovisnostima i valovima. Vanjski rokovi i uvjeti ostaju obvezni. Provjeri A01–A10 na stagingu, izolaciju ustanova, oporavak i pristupačnost. Sam odgovor servisa ready nije dokaz prolaza. Stvarni podaci traže pravno mišljenje, DPIA i potrebna odobrenja.

## 10. Sesije i orkestrator

U svakom načinu rada provjeri [ovlasti](AUTONOMIJA.md), [upute](MASTER-5-ORKESTRATOR.md), rezervacije i zadnju predaju. Prenesi SHA plana, stavku i ID svakom izvršitelju. Jedna dodjela ima jednog vlasnika. Pravila A2 i postojeće granice odobrenja ostaju na snazi. Samo čitanje plana ne pokreće rad.

**Red PR-ova i vlakovi (30. 12. 2026.).** WEB i SRV nemaju fiksnu granicu broja PR-ova izvan nacrta. Spreman PR može u pregled bez obzira na duljinu reda. Postojeće PR-ove ne vraćaj u nacrt samo radi oslobađanja mjesta. Ovo zamjenjuje ograničenje od 12 za WEB i 6 za SRV iz [pravila spajanja §4](../pravila/CLAUDE.md#4-spajanje), uključujući zabranu novog rada zbog tog broja.

Promjene spajaj u vlakovima do osam PR-ova. U vlaku navedi brojeve i točne SHA izvornih PR-ova. Prije spajanja potvrdi da vlak sadrži samo odobrene izmjene, da je baza zelena i da je puni `ci-ok` prošao na završnom SHA vlaka. Ostaju obvezni propisani pregledi i odobrenja. Izvorne PR-ove zatvori tek nakon provjere da je njihov sadržaj u `main`.

Graditelj provjerava V2 pri svakoj promjeni toka. Za slobodne zadatke u oblaku vrijedi gornja granica od 40 pisaca uz sve uže granice odabranog načina rada. Spremne promjene traže zelenu bazu, ci-ok, primjenjivi pregled i odobrenje. Dokaze dopisuj iza zadnje tablice zadataka kako bi brojevi redaka u matrici ostali točni.

## 11. Kazalo specifikacija

Deset dijelova povezanih u [prilozima](#prilozi) razrađuju zadatke. Za R01–R09 u redu razlikuj dio 3 (Replay) i dio 9 (računovodstvo) po odjeljku. U matrici koriste 3-R i 9-R. Prefiksi redom pripadaju dijelovima navedenima u tablici. Za dodatne specifikacije vidi [kazalo](README.md).

| Dio | Oznake zadataka |
|---|---|
| 1 | M5- |
| 2 | E |
| 3 | 3-R |
| 4 | C |
| 5 | 5-M |
| 6 | 6-M |
| 7 | 7-P |
| 8 | 8-P |
| 9 | 9-R, N, P, I, U, Z, K, T |
| 10 | SP |

## 12. Održavanje plana

Posljednja izričita odluka Daniela o predmetu ima prednost, zatim ovaj plan. Prilozi razrađuju prihvaćene zahtjeve. Ne mijenjaju samostalno opseg, prioritete, faze ili prihvat. Ideje, istraživanja i [povijest](arhiva/README.md) ne odobravaju rad. Kod nerazriješenog sukoba izdvoji spornu stavku i zatraži odluku prije njezine provedbe.

Novu vrstu posla poveži sa stavkom plana ili prvo predloži dopunu PR-om prije prve dodjele. Sam prijedlog ne daje dodatne ovlasti. Verziju mijenjaj unutar ove datoteke. U main ulazi tek na Danielov „Spoji n”. Ažuriraj odluke i kontrolne točke u istom PR-u. Rokove u §8 piši punim datumom. Kopije u drugim repozitorijima i kod orkestratora služe samo za čitanje. Za provjeru starih snimki koristi se `node _raspored/sinkro-plan.mjs --provjeri`. Prije osvježavanja potvrdi da izvor odgovara ovoj putanji.

# Razrada Mastera 5.0

## Podaci o dokumentu

| Svojstvo | Vrijednost |
|---|---|
| Verzija | 5.0 |
| Datum referentne revizije | 29.12.2026. |
| Vlasnik proizvoda | Daniel |
| Organizacija | Ductura |
| Prethodna verzija | Master Plan 4.0 |
| Status | Razrada unutar PLAN.md, prema §1–12 |
| Referentna baza | AUDIT-BASELINE-2026-12-29-01 |
| Izvršni izvještaji | EXECUTION 001–007, uključujući 004B |
| Tehnička kontrolna točka | 15.01.2027. |
| Fakultetska proba | 22.02.2027. |
| Prvi institucionalni pilot | Besplatan, nakon potrebnih odobrenja |
| Komercijalno izdanje | Nakon potvrde vrijednosti proizvoda |
| Glavni repozitorij planova | ductura/.github |
| Kanonski plan | docs/plan/PLAN.md |
| Izvršni red | _raspored/red.json |
| Registar | docs/plan/reprodukcija-i-editor/registar.jsonl |

## Prilozi

[Prijedlog izvedbe za tri načina rada](MASTER-5-IZVEDBA.md) · [Matrica 467 zadataka](MASTER-5-MATRICA.md) · [Nalozi za orkestratora](MASTER-5-ORKESTRATOR.md)

- [Dio 1: 40 nužnih stavki i A01 do A10 do 15.1.2027.](MASTER-5-DIO-1-40-STAVKI.md) — izvršna razrada ovoga plana, dio Master plana 5.0, prilog uz PLAN.md.
- [Dio 2: editor](MASTER-5-DIO-2-EDITOR.md) — izvršna razrada editora ovoga plana, dio Master plana 5.0, prilog uz PLAN.md.
- [Dio 3: Replay i evidencija](MASTER-5-DIO-3-REPLAY-EVIDENCIJA.md) — izvršna razrada ovoga plana, dio Master plana 5.0, prilog uz PLAN.md.
- [Dio 4: citiranje i Lekta](MASTER-5-DIO-4-CITIRANJE-LEKTA.md) — izvršna razrada ovoga plana, dio Master plana 5.0, prilog uz PLAN.md.
- [Dio 5: mentorstvo i ocjenjivanje](MASTER-5-DIO-5-MENTORSTVO-OCJENJIVANJE.md) — izvršna razrada ovoga plana, dio Master plana 5.0, prilog uz PLAN.md.
- [Dio 6: mobilno i pristupačnost](MASTER-5-DIO-6-MOBILNO-PRISTUPACNOST.md) — izvršna razrada ovoga plana, dio Master plana 5.0, prilog uz PLAN.md.
- [Dio 7: pravno, GDPR, AAI, ISVU](MASTER-5-DIO-7-PRAVNO-GDPR-AAI-ISVU.md) — izvršna razrada ovoga plana, dio Master plana 5.0, prilog uz PLAN.md.
- [Dio 8: pilot i prodaja fakultetima](MASTER-5-DIO-8-PILOT-PRODAJA.md) — izvršna razrada ovoga plana, dio Master plana 5.0, prilog uz PLAN.md.
- [Dio 9: tvrtka, HZZ i novac](MASTER-5-DIO-9-TVRTKA-HZZ-NOVAC.md) — izvršna razrada ovoga plana, dio Master plana 5.0, prilog uz PLAN.md.
- [Dio 10: sigurnost i pouzdanost](MASTER-5-DIO-10-SIGURNOST-POUZDANOST.md) — izvršna razrada ovoga plana, dio Master plana 5.0, prilog uz PLAN.md.
- [Programski jezici za Ducturu](istrazivanja/PROGRAMSKI-JEZICI-DUCTURA-2026-12-29.md) — prilog Master planu 5.0. Odluka integracije: TypeScript ostaje glavni, Bun za skripte i testove, Python za podatke, Rust samo za izmjereni vrući modul, Blood samo alat sa strane, ne u produkciju.
- [Test svih programskih jezika, Blood i Rattle](istrazivanja/TEST-BLOOD-RATTLE-2026-12-29.md) — prilog Master planu 5.0, izmjereni test na istim zadacima, Blood najbrži ali pre-alpha, Rattle nije pokrenut.

---

# SADRŽAJ

1. Svrha i autoritet dokumenta
2. Temeljna strateška odluka
3. Vizija i vrijednost proizvoda
4. Glavni stupovi Ducture
5. Referentno stanje arhitekture
6. Aktualni registar razvoja
7. Dokazane implementacije
8. Pravila prioritizacije
9. Razvojne faze
10. F0 — Konsolidacija i formalni prihvat
11. F1 — Pouzdanost i zaštita rada
12. F2 — Premium korisničko iskustvo
13. F3 — Profesionalni akademski editor
14. F4 — Istraživanje i akademski izvori
15. F5 — Tehnički sadržaj
16. Profesionalni izvoz i kompatibilnost
17. F6 — Mentorstvo i nastavničko iskustvo
18. Predaja, dorada i vrednovanje
19. F7 — Ductura Replay
20. Vjerodostojnost i transparentnost evidencije
21. F8 — Istodobno pisanje
22. AI, Lekta i akademska pomoć
23. Mobilno iskustvo i pristupačnost
24. F9 — Institucionalna spremnost
25. Privatnost i sigurnost
26. Performanse i skaliranje
27. Referentni akademski dokumenti
28. Pravilo cjelovitosti funkcionalnosti
29. Dodatni proizvodi i repozitoriji
30. Postojeći PR-ovi i integracije
31. F10 — Fakultetska proba i pilot
32. Razvojni kalendar
33. Organizacija razvojnih sesija
34. Raspodjela razvojnog kapaciteta
35. Pravila razvoja i Definition of Done
36. Mjerenje napretka i uspjeha
37. Registar rizika i vlasničkih odluka
38. F11 — Razvoj nakon pilota
39. Operativni razvojni red
40. Konačni kriterij uspjeha

---

# 1. Svrha i autoritet dokumenta

Ovaj dokument objedinjuje:

- Dugoročnu viziju Ducture.
- Postojeće implementacije.
- Rezultate pregleda izvornog koda.
- Rezultate sistemskih i integracijskih testova.
- Aktualni registar funkcionalnosti.
- Aktivne razvojne ovisnosti.
- Prioritete razvoja.
- Kriterije kvalitete.
- Institucionalnu spremnost.
- Pripremu fakultetske probe.
- Pripremu komercijalizacije.
- Organizaciju paralelnog razvoja.

Master Plan 5.0 nije novi paralelni registar funkcionalnosti.

On određuje razvojnu strategiju, redoslijed, kriterije prihvata i odgovornosti.

Postojeći identifikatori zadataka ostaju važeći.

## 1.1. Redoslijed autoriteta

Primijeni §12 uvodnog dijela PLAN.md. Razrada i njezini izvori ne uvode dodatni red prvenstva.

U slučaju proturječja razvojna sesija ne mijenja samostalno vlasničku odluku,
institucionalnu politiku ili opseg proizvoda.

## 1.2. Granice inventure

Ova verzija oslanja se na:

- Pregled dostupnih javnih repozitorija.
- Pregled konkretnih implementacijskih datoteka.
- Potpunu povijest glavnih grana WEB-a i SRV-a.
- Centralni registar razvojnih zahtjeva.
- GitHub Actions rezultate.
- Dostavljene izvršne artefakte.
- Izvršne izvještaje 001–007.

Nisu potpuno potvrđeni:

- Svaka datoteka svih repozitorija.
- Privatni Lab.
- Cjelokupni lokalni orkestracijski red.
- Svih 40 nužnih funkcionalnosti pojedinačno.
- Aktualni prijavljeni staging tokovi svih uloga.
- Potpuna kvaliteta svih prihvaćenih funkcionalnosti.

Nedostatak dokaza nije automatski dokaz nedostatka implementacije.

---

# 2. Temeljna strateška odluka

Ductura se više ne razvija kao novi proizvod bez izgrađenih temelja.

Ductura se razvija kao postojeća akademska platforma sa značajnim
implementacijskim temeljima kojoj je potrebno sustavno dovršavanje,
profesionalizacija, integracija i dokazivanje kvalitete.

Glavni cilj nije maksimalno povećanje broja funkcionalnosti.

Glavni cilj je pretvoriti postojeći sustav u:

- Vrhunski akademski proizvod.
- Pouzdan svakodnevni alat za studente.
- Učinkovito radno okruženje za nastavnike.
- Vjerodostojan prikaz nastanka akademskog rada.
- Odgovornu institucionalnu platformu.
- Održiv komercijalni proizvod.

## 2.1. Šest obveznih strateških pravila

1. Nikada nepotrebno ne ugroziti postojeći studentski rad.
2. Ne razvijati ponovno funkcionalnost koja već kvalitetno postoji.
3. Ne smatrati funkcionalnost završenom samo zato što postoji kod.
4. Ne dodavati nove mogućnosti na račun pouzdanosti temeljnih tokova.
5. Ne prikazivati neprovjerene pretpostavke kao činjenice.
6. Svaku razvojnu odluku povezati sa stvarnom vrijednošću korisniku.

---

# 3. Vizija i vrijednost proizvoda

Ductura je jedinstveno akademsko radno okruženje.

## 3.1. Studentski proces

Zadatak
→ razumijevanje kriterija
→ planiranje
→ istraživanje
→ prikupljanje izvora
→ bilješke
→ pisanje
→ tehnički sadržaj
→ citiranje
→ mentorstvo
→ dorade
→ provjera
→ predaja
→ reprodukcija
→ akademski razgovor
→ preuzimanje rada.

## 3.2. Vrijednost studentu

Student treba željeti koristiti Ducturu jer:

- Jednostavnije započinje akademski rad.
- Ima pregled rokova i potrebnih radnji.
- Lakše organizira izvore.
- Jednostavnije citira.
- Pouzdano čuva svoj rad.
- Može se vratiti prethodnim verzijama.
- Može raditi na računalu i telefonu.
- Lakše razumije mentorove zahtjeve.
- Može pregledati nastanak vlastitog rada.
- Može preuzeti kvalitetan završni dokument.

## 3.3. Vrijednost nastavniku

Nastavnik treba željeti koristiti Ducturu jer:

- Ima pregled svih potrebnih radnji.
- Brže pronalazi radove.
- Ne mora ponovno čitati cijeli rad nakon svake dorade.
- Može pratiti izmjene povezane s komentarima.
- Može pregledati razvoj argumentacije.
- Može pregledati razvoj korištenja izvora.
- Može pripremiti kvalitetnije konzultacije.
- Može obrazložiti akademsku povratnu informaciju.

## 3.4. Vrijednost ustanovi

Ustanova dobiva:

- Ujednačena akademska pravila.
- Fakultetske predloške.
- Upravljanje identitetima i ovlastima.
- Provjerljive predaje.
- Transparentne postupke.
- Kontrolu obrade akademskih podataka.
- Odgovornu primjenu tehnologije.
- Mogućnost institucionalne integracije.
- Mogućnost prijenosa i preuzimanja podataka.

## 3.5. Granice proizvoda

Ductura nije:

- AI detektor.
- Automatizirani dokaz akademskog nepoštenja.
- Sustav automatskog određivanja autorstva.
- Sustav nadzora računala.
- Sustav rangiranja studenata prema sumnji.
- Sustav kažnjavanja na temelju načina unosa.
- Zamjena za akademsku prosudbu nastavnika.

Vrijednost proizvoda mora postojati i kada su sve neobvezne AI
funkcionalnosti isključene.

---

# 4. Glavni stupovi Ducture

## 4.1. Prvi stup — vrhunsko korisničko sučelje

Ductura mora biti:

- Jednostavna.
- Estetski dosljedna.
- Profesionalna.
- Brza.
- Intuitivna.
- Pristupačna.
- Ugodna tijekom višesatnog rada.

Sučelje ne smije izgledati kao administracijska aplikacija kojoj je
naknadno dodan editor.

## 4.2. Drugi stup — vrhunski akademski editor

Student mora moći izraditi stvarni akademski rad od naslovnice do
posljednjeg priloga bez odlaska u drugi program zbog nedostajućih
osnovnih akademskih mogućnosti.

## 4.3. Treći stup — vrhunska reprodukcija nastanka rada

Student i nastavnik moraju razumjeti razvoj cijelog dokumenta
i pojedinačnog akademskog sadržaja.

Podržane razine:

- Dokument.
- Poglavlje.
- Odlomak.
- Pouzdano povezana rečenica.
- Tvrdnja.
- Citat.
- Izvor.
- Fusnota.
- Slika.
- Tablica.
- Formula.
- Zaključak.
- Mentorska dorada.

## 4.4. Četiri temelja svih stupova

- Pouzdanost.
- Sigurnost.
- Privatnost.
- Pristupačnost.

Oni nisu dodatne funkcionalnosti.

Oni su uvjeti prihvata svih ostalih funkcionalnosti.

---

# 5. Referentno stanje arhitekture

## 5.1. Organizacija repozitorija

| Oznaka | Repozitorij | Namjena |
|---|---|---|
| WEB | Institution_front_web_chrome | Glavna web-aplikacija |
| SRV | Institution_server | API, podaci i evidencija |
| PRE | Preloader | Ulaz i usmjeravanje |
| ORG | .github | Planovi i koordinacija |
| CI | zajednicke-provjere | Zajednički CI sustav |
| APF | Aplication_front | Platformna administracija |
| APS | Aplication_server | Upravljanje ustanovama |
| WIN | Desktop_windows | Windows aplikacija |
| MAC | Desktop_macos | macOS aplikacija |
| MOB | Institution_web_mobile | Arhivirani mobilni frontend |
| OTH | Web_other | Arhivirani frontend |
| STD | studio | Akademska bilježnica i stručni alati |
| VER | Veritas | Istraživački proizvod |
| PLA | Ductura-plagijat-cisto | Provjera podudarnosti |
| LAB | Lab | Privatna istraživanja i mjerenja |

## 5.2. Referentna kombinacija verzija

Referentna oznaka:

AUDIT-BASELINE-2026-12-29-01

| Repozitorij | SHA |
|---|---|
| WEB | 3c5ec0752e49f57f4a96f9c96446f6956a83fa68 |
| SRV | 1c02728b67098419d984e565ce808345ad6c4b1f |
| PRE | 0a8fd6768916f46ec16c34a1a6e2845f73468512 |
| ORG | 0a74eaa75ab26568864c7e28c6dc79deedba2af0 |

Referentne grane:

- WEB: main
- SRV: main
- PRE: migracija/nextjs
- ORG: main

Ova kombinacija odgovarala je aktualnim glavama pri izvršenoj
reviziji. Svaka kasnija kombinacija zahtijeva odgovarajuću provjeru.

## 5.3. Tehnološka odluka

Zadržati postojeće tehnološke temelje:

- Next.js.
- React.
- TypeScript.
- Postojeću jezgru akademskog dokumenta.
- Postojeće Tiptap/ProseMirror komponente.
- Node.js serversku arhitekturu.
- PostgreSQL.
- OpenAPI i postojeće ugovore.
- pnpm.
- Playwright.
- Vitest.
- Postojeće testove svojstava i baze.
- GitHub Actions.

Ne pokretati zamjenu glavne tehnologije bez dokumentiranog problema,
mjerenja, procjene rizika i odobrenog migracijskog plana.

Aktivni stvarni aplikacijski host jest packages/app.

Uskladiti zastarjele razvojne upute koje ga drukčije opisuju.

---

# 6. Aktualni registar razvoja

## 6.1. Ukupni registar

| Kategorija | Broj |
|---|---:|
| Ukupno zapisa | 1921 |
| Jedinstveni identifikatori | 1921 |
| Duplicirani identifikatori | 0 |
| Prihvaćeno za razvoj | 1325 |
| Spojeno s drugim zahtjevima | 526 |
| Izvan funkcionalnog registra | 68 |
| Odbijeno | 2 |

## 6.2. Stanje prihvaćenih zahtjeva

| Stanje | Broj | Udio |
|---|---:|---:|
| Početno evidentirano kao postojeće | 151 | 11,40 % |
| Dodatno zatvoreno prema Git oznakama | 42 | 3,17 % |
| Ukupno izvan otvorenog reda | 193 | 14,57 % |
| Djelomično | 443 | 33,43 % |
| Nema evidentirane implementacije | 681 | 51,40 % |
| Nejasno | 8 | 0,60 % |
| Ukupno otvoreno | 1132 | 85,43 % |

## 6.3. Kritičnost

| Pokazatelj | Broj |
|---|---:|
| Ukupno kritično | 544 |
| Zatvoreno prema registru | 72 |
| Otvoreno kritično | 472 |
| Otvoreno nekritično | 660 |
| Otvoreno sa serverskom oznakom | 920 |
| Otvoreno bez serverske oznake | 212 |
| Kritično i server | 438 |
| Kritično djelomično | 216 |
| Kritično nema | 254 |
| Kritično nejasno | 2 |

81,27 % otvorenih zadataka ima serversku oznaku.

92,80 % otvorenih kritičnih zadataka ima serversku oznaku.

To ne znači da su za svaki potrebne potpuno nove serverske
implementacije. Prije razvoja grupirati zajedničke ovisnosti.

## 6.4. Velike razvojne skupine

| Skupina | Sve | Zatvoreno | Otvoreno | Dio | Nema | Nejasno | Kritično | SRV |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| P0 | 14 | 3 | 11 | 4 | 6 | 1 | 6 | 6 |
| E | 634 | 114 | 520 | 239 | 274 | 7 | 233 | 363 |
| R | 127 | 46 | 81 | 63 | 18 | 0 | 63 | 77 |
| G | 54 | 2 | 52 | 21 | 31 | 0 | 33 | 52 |
| N | 361 | 27 | 334 | 106 | 228 | 0 | 113 | 294 |
| T | 133 | 1 | 132 | 10 | 122 | 0 | 23 | 127 |
| X | 2 | 0 | 2 | 0 | 2 | 0 | 1 | 1 |
| UKUPNO | 1325 | 193 | 1132 | 443 | 681 | 8 | 472 | 920 |

## 6.5. Potpuna matrica svih 38 paketa

| Paket | Sve | Zatv. | Otv. | Dio | Nema | Nejasno | Krit. | SRV |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| E1 | 27 | 9 | 18 | 13 | 5 | 0 | 12 | 10 |
| E2 | 45 | 25 | 20 | 8 | 11 | 1 | 6 | 1 |
| E3 | 35 | 9 | 26 | 12 | 14 | 0 | 12 | 24 |
| E4 | 61 | 17 | 44 | 19 | 25 | 0 | 16 | 40 |
| E5 | 47 | 10 | 37 | 15 | 22 | 0 | 25 | 23 |
| E6 | 25 | 3 | 22 | 10 | 12 | 0 | 8 | 13 |
| E7 | 32 | 2 | 30 | 19 | 11 | 0 | 2 | 7 |
| E8 | 47 | 8 | 39 | 12 | 27 | 0 | 22 | 36 |
| E9 | 34 | 4 | 30 | 16 | 14 | 0 | 18 | 24 |
| E10 | 40 | 3 | 37 | 17 | 20 | 0 | 7 | 21 |
| E11 | 22 | 5 | 17 | 12 | 5 | 0 | 15 | 14 |
| E12 | 35 | 0 | 35 | 7 | 28 | 0 | 14 | 30 |
| E13 | 50 | 6 | 44 | 18 | 22 | 4 | 7 | 17 |
| E14 | 51 | 4 | 47 | 22 | 25 | 0 | 9 | 36 |
| E15 | 28 | 3 | 25 | 13 | 12 | 0 | 17 | 23 |
| E16 | 55 | 6 | 49 | 26 | 21 | 2 | 43 | 44 |
| G1 | 8 | 1 | 7 | 3 | 4 | 0 | 6 | 7 |
| G2 | 37 | 1 | 36 | 12 | 24 | 0 | 19 | 36 |
| G3 | 9 | 0 | 9 | 6 | 3 | 0 | 8 | 9 |
| N1 | 113 | 8 | 105 | 26 | 79 | 0 | 23 | 78 |
| N2 | 89 | 10 | 79 | 44 | 35 | 0 | 25 | 70 |
| N3 | 30 | 3 | 27 | 11 | 16 | 0 | 23 | 26 |
| N4 | 129 | 6 | 123 | 25 | 98 | 0 | 42 | 120 |
| P0 | 14 | 3 | 11 | 4 | 6 | 1 | 6 | 6 |
| R1 | 8 | 7 | 1 | 1 | 0 | 0 | 0 | 0 |
| R2 | 14 | 11 | 3 | 3 | 0 | 0 | 0 | 3 |
| R3 | 10 | 4 | 6 | 6 | 0 | 0 | 2 | 6 |
| R4 | 4 | 0 | 4 | 3 | 1 | 0 | 3 | 4 |
| R5 | 3 | 0 | 3 | 2 | 1 | 0 | 3 | 3 |
| R6 | 9 | 2 | 7 | 5 | 2 | 0 | 4 | 7 |
| R7 | 9 | 0 | 9 | 7 | 2 | 0 | 6 | 9 |
| R8 | 20 | 4 | 16 | 8 | 8 | 0 | 16 | 16 |
| R9 | 29 | 11 | 18 | 17 | 1 | 0 | 18 | 17 |
| R10 | 3 | 0 | 3 | 2 | 1 | 0 | 2 | 3 |
| R11 | 18 | 7 | 11 | 9 | 2 | 0 | 9 | 9 |
| T1 | 97 | 0 | 97 | 6 | 91 | 0 | 16 | 97 |
| T2 | 36 | 1 | 35 | 4 | 31 | 0 | 7 | 30 |
| X | 2 | 0 | 2 | 0 | 2 | 0 | 1 | 1 |

Zatvoreno označava stanje registra, a ne završni korisnički prihvat.

## 6.6. Identifikatori izvan prihvaćenog registra

- 65 identifikatora sa završnim oznakama.
- 74 identifikatora s djelomičnim oznakama.
- 25 identifikatora nalazi se u oba skupa.
- 114 jedinstvenih identifikatora izvan prihvaćenog registra.
- 20 postoji u registru pod drugom odlukom.
- 94 nije pronađeno u cijelom registru.

Ne dodavati automatski 94 nove funkcionalnosti.

Povezati ih s postojećim planovima, podzadacima, migracijama,
infrastrukturom i regresijskim popravcima.

---

# 7. Dokazane implementacije

## 7.1. V1 — Zelena razvojna baza

- [x] WEB main zaštićen.
- [x] SRV main zaštićen.
- [x] WEB zahtijeva ci-ok.
- [x] SRV zahtijeva ci-ok.
- [x] WEB referentni CI uspješan.
- [x] SRV referentni CI uspješan.
- [x] Identificirane odgovarajuće verzije.

Status revizije: PROLAZ NA REFERENTNOJ BAZI.

V1 je kontinuirani uvjet razvoja i ponovno se provjerava nakon
promjena glavnih grana.

Formalni upis u službeni lokalni red provodi odgovorna sesija.

## 7.2. V2 — Izvršni dokaz

GitHub Actions run: 52527456104.

Generirano: 29.12.2026. u 13:18:33 UTC.

- [x] Stvarni aplikacijski stog.
- [x] Ulaz kroz Preloader.
- [x] Stvarni packages/app host.
- [x] Simulirana AAI prijava.
- [x] Otvaranje vlastitog rada.
- [x] Pisanje jedinstvenog sadržaja.
- [x] IndexedDB prije odgovora servera.
- [x] Potvrđena udaljena sinkronizacija.
- [x] Osvježavanje.
- [x] Novi preglednički kontekst.
- [x] Idempotentno ponovljeno slanje.
- [x] Osnovna izolacija drugog studenta.
- [x] Stvarni restart servera.
- [x] Četiri postojeće jednake vrijednosti.
- [x] Tri puna odgovarajuća SHA.
- [x] Svih 13 VS-1 tvrdnji.
- [x] Svih pet glavnih sistemskih scenarija.
- [ ] Formalno evidentiranje novog dokaza u razvojnoj bazi.
- [ ] Potvrda dodatnog lokalnog postupka prema kanonskom planu.

## 7.3. Rezultat ponovnog pokretanja

| Parametar | Prije | Poslije |
|---|---:|---:|
| PID | 4473 | 6651 |
| Revizija | 21 | 21 |
| Duljina teksta | 391 | 391 |
| Duljina otiska | 64 | 64 |

Potvrđena je potpuna jednakost:

- documentId
- revision
- text
- hash

Interval do spremnosti novog server procesa: 1,061 sekunda.

To nije mjerenje oporavka iz sigurnosne kopije.

## 7.4. Funkcionalnosti koje ne razvijamo ponovno

- Osnovni automatski sustav spremanja.
- Osnovni lokalni dnevnik.
- Osnovni sustav potvrđenih revizija.
- Osnovna idempotentnost.
- Temeljna arhitektura editora.
- Temeljni Replay reproduktor.
- Stvarni integracijski testni stog.
- Osnovni sustav mjerenja performansi.

Njih treba proširivati, stabilizirati i regresijski potvrđivati.

## 7.5. Dodatno zatvorene stavke prema Git registru

| ID | Funkcionalnost |
|---|---|
| R-51 | Jasno stanje spremanja |
| R-201 | Izvorni redoslijed i grupiranje |
| R-1 | Jednaki relevantni prikazi |
| R-24 | Mobilni pregled procesa |
| R-27 | Razlikovanje procesnih činjenica |
| R-185 | Prijelaz iz pregleda u detalje |
| R-139 | Stanje prije uvoza i popravka |
| R-25 | Prijenosni dokaz nastanka |
| R-42 | Sužavanje trenutka promjene |
| ED-POB-03 | Odabir rečenice, odlomka i bloka |
| ED-POB-26 | Proširena bibliografska polja |
| ED-POB-28 | Izvještaj uvoza i duplikati |
| ED-POB-29 | Napredno citiranje |
| ED-POB-33 | LaTeX navodi |
| ED-POB-37 | Lijepljenje iz Worda i Docsa |
| ED-POB-76 | Dostupnost naredbi |
| ED-POB-94 | Izravno uređivanje naslova i opisa |
| ED-POB-96 | Kontekstualno uređivanje |
| ED-POB-110 | Uvoz popisa literature |
| ED-POB-122 | Jezično rastavljanje riječi |
| ED-POB-122-SRV | Rastavljanje u izvozu |
| ED-POB-134 | Napredna navigacija |
| EF-48 | Prijelaz starijih radova |
| EF-219 | Upravljanje upoznavanjem s aplikacijom |
| TEH-3 | Numeracija formula |
| TEH-53 | Izvoz iz zajedničkog zapisa |
| OC-54 | Mjesto za akademski razgovor |
| OC-55 | Studentsko objašnjenje |
| NAR-2 | Prečaci i dostupnost naredbi |
| NAR-4 | Dosljedni nazivi naredbi |
| NAR-7 | Umetanje kosom naredbom |
| IDE-B11 | Optimizacija iscrtavanja |
| IDE-V3 | Oznake uz dokument |
| IDE-V10 | Sličice stranica |
| IDE-A10 | Bilješka o odabiru izvora |
| IDE-R2 | Izvori iz istog poglavlja |
| IDE-R3 | Navigacija po mjestima bez izvora |
| IDE-R4 | Usklađivanje više navoda |
| IDE-R13 | Donja informacijska traka |
| OS-2 | Dosljedan prikaz prekida |
| OS-3 | Oporavak u tablicama i prezentacijama |
| ED-KRUG-02 | Krug radnji za redak i ćeliju |

Ove oznake nisu automatski staging prihvat.

---

# 8. Pravila prioritizacije

## 8.1. P0 — Blokira odgovarajući prihvat

- Gubitak rada.
- Pogrešna predana revizija.
- Neistinit prikaz spremanja.
- Neovlašteni pristup.
- Pogrešno povezivanje identiteta.
- Oštećenje postojećeg dokumenta ili predaje.
- Neistinita rekonstrukcija.
- Nedostupnost temeljnog akademskog toka.

## 8.2. P1 — Nužno za probu ili pilot

- Obvezni A01–A10 scenariji.
- Potvrđeni službeni popis nužnih zahtjeva.
- Osnovni profesionalni editor.
- Citiranje i bibliografija.
- Akademski predložak.
- Mentorstvo.
- Predaja i dorada.
- Potreban Replay.
- Mobilna funkcionalnost.
- Pristupačnost.
- Potrebni izvozi.

## 8.3. P2 — Proširena vrijednost proizvoda

- Napredne akademske funkcionalnosti.
- Proširene mogućnosti izvora.
- Napredno mentorstvo.
- Odobreni interaktivni prikazi.
- Prošireno tehničko pisanje.
- Napredne mogućnosti Replaya.

## 8.4. P3 — Dodatna profesionalizacija

- Dodatni stručni alati.
- Napredna optimizacija.
- Dodatne institucionalne integracije.
- Specijalizirani izvozi.
- Proširene arhivske mogućnosti.

## 8.5. P4 — Dugoročni razvoj

- Komercijalna proširenja Studija.
- Veritas.
- Napredna provjera podudarnosti.
- Zasebni istraživački proizvodi.
- Dodatna tržišta i jezici.

## 8.6. Pravilo klasifikacije

Oznaka kriticno u registru ne znači automatski da funkcionalnost
blokira prvi pilot.

Odvojeno voditi:

- RELEASE_BLOCKER
- PILOT_REQUIRED
- CRITICAL_REVIEW
- PRODUCT_ENHANCEMENT

---

# 9. Razvojne faze

| Faza | Razvojna cjelina |
|---|---|
| F0 | Konsolidacija i formalno evidentiranje |
| F1 | Pouzdanost i zaštita rada |
| F2 | Premium korisničko iskustvo |
| F3 | Profesionalni akademski editor |
| F4 | Akademski izvori i istraživanje |
| F5 | Tehnički sadržaj i izvoz |
| F6 | Mentorstvo i akademski završetak |
| F7 | Ductura Replay |
| F8 | Istodobno pisanje |
| F9 | Institucionalna spremnost |
| F10 | Fakultetska proba i pilot |
| F11 | Produkcijsko i komercijalno širenje |

Faze predstavljaju razvojne cjeline, a ne zahtjev za potpuno
uzastopnim izvođenjem.

Sigurnost, privatnost, testiranje, performanse i pristupačnost
provode se tijekom svih faza.

---

# 10. F0 — Konsolidacija i formalni prihvat

Glavni vlasnik: S01.

## 10.1. Već izvršeno

- [x] Inventura WEB i SRV povijesti.
- [x] Potvrda referentnih SHA vrijednosti.
- [x] Provjera zaštite glavnih grana.
- [x] Inventura registra 1921 zapisa.
- [x] Klasifikacija 1325 prihvaćenih funkcionalnosti.
- [x] Inventura svih 38 razvojnih paketa.
- [x] Pregled 42 otvorena PR-a u pregledanim repozitorijima.
- [x] Inventura preklapanja datoteka.
- [x] Ispravljena identifikacija Task oznaka.
- [x] Provjera izvršnih VS-1 rezultata.
- [x] Potvrda osnovnog performance izvještaja.

## 10.2. Otvoreni poslovi

- [ ] F0-01 — Formalno evidentirati aktualni V2 dokaz.
- [ ] F0-02 — Uskladiti lokalni razvojni red i registar.
- [ ] F0-03 — Izdvojiti točnih 40 nužnih stavki.
- [ ] F0-04 — Razriješiti šest negativnih aktivnih CI rezultata.
- [ ] F0-05 — Dovršiti integraciju osam Editor PR-ova.
- [ ] F0-06 — Pregledati 12 kandidata za neovisni pregled.
- [ ] F0-07 — Uskladiti efektivne razine rizika.
- [ ] F0-08 — Razriješiti osam nejasnih stavki.
- [ ] F0-09 — Provjeriti nepovezane implementacije.
- [ ] F0-10 — Stabilizirati Lekta sinkronizaciju.
- [ ] F0-11 — Razriješiti vizualna CI odstupanja.
- [ ] F0-12 — Uskladiti važeću dokumentaciju s kodom.

## 10.3. Formalni V2 dokaz

Postojeći pohranjeni dokaz:

- e2e/vs-run/vs-run.json
- Datum: 24.11.2026.

Novi izvršni dokaz:

- Datum: 29.12.2026.
- Run: 52527456104.
- Rezultat: ok=true.
- VS-1: 13/13.
- Scenariji: 5/5.
- Četiri vrijednosti: 4/4.

Potrebno:

1. Potvrditi postupak evidentiranja.
2. Provjeriti postoji li odgovarajuće lokalno izvršavanje.
3. Prije prihvata ponovno potvrditi aktualnost verzija.
4. Sačuvati neizmijenjeni dokaz.
5. Odrediti pravilo za commit koji mijenja samo dokaz.
6. Provesti neovisan pregled.
7. Dobiti vlasničko odobrenje.
8. Uskladiti kanonski plan i razvojni red.

Zabranjeno je ručno mijenjati testirane SHA vrijednosti kako bi se
umjetno ostvarilo podudaranje.

## 10.4. CI kvaliteta

- [ ] CI-V2-001 — Obvezna provjera valjanosti V2 artefakta.
- [ ] CI-V2-002 — Potvrda postojanja svih četiriju vrijednosti.
- [ ] QA-003 — Objasniti razliku između 16 imenovanih i 17 globalnih ishoda.
- [ ] DOC-CI-003 — Uskladiti zastarjele upute sistemskih provjera.
- [ ] VIZ-004 — Klasificirati neuspješne vizualne usporedbe.

## 10.5. Potencijalno nepovezane implementacije

Prije novog razvoja provjeriti stvarnu dostupnost sljedećih
povijesno identificiranih modula:

- editor/bibliography/existence
- editor/typography-live
- editor/import-repair
- editor/defense-cards
- editor/sheet-stats
- teacher/direct-edit/browser
- teacher/similarity-categories
- teacher/rubric-history
- student/portable-record
- student/conversations
- student/statistical-analysis
- student/qual-search
- CropDialog

Svaki modul dobiva jedan status:

- CONNECTED
- PARTIAL
- READY_TO_CONNECT
- REPLACED
- INTERNAL
- DEFERRED
- REMOVE_REVIEW

Raniji popis potencijalno nepovezanih API operacija ne smije se
automatski pretvoriti u isti broj novih razvojnih zadataka.

---

# 11. F1 — Pouzdanost i zaštita rada

Ne izgrađivati novi sustav spremanja.

Dovršiti i dokazati postojeći.

## 11.1. Prioritetni registrirani zadaci

| ID | Zahtjev |
|---|---|
| ED-POB-09 | Trajna lokalna pohrana i razumljiva stanja |
| OS-1 | Nastavak nakon odbijenog slanja |
| IDE-B4 | Učinkovito spremanje promjena |
| IDE-B8 | Brzo otvaranje bez mreže |
| GR-85 | Tekst prije privitaka na slaboj vezi |
| IDE-S9 | Nastavi ovdje na drugom uređaju |
| ED-POB-10 | Povratak na mjesto na drugom uređaju |
| GR-195 | Očuvanje grupnog rada nakon odlaska nositelja |

## 11.2. Obvezna stanja spremanja

- Promjene još nisu spremljene.
- Spremanje na uređaj.
- Spremljeno na uređaju.
- Izvan mreže.
- Čeka sinkronizaciju.
- Sinkronizacija.
- Čeka potvrdu.
- Spremljeno na poslužitelju.
- Sukob.
- Potreban oporavak.
- Potrebna nova prijava.
- Problem spremanja.

Prikaz uvijek odgovara stvarnom stanju.

## 11.3. Obvezni scenariji

- [x] Osnovno lokalno spremanje.
- [x] Potvrđeno udaljeno spremanje.
- [x] Osvježavanje nakon potvrde.
- [x] Ponovljena identična transakcija.
- [x] Otvaranje u novom kontekstu.
- [x] Restart servera.
- [ ] Prekid mreže tijekom aktivnog pisanja.
- [ ] Izgubljeni odgovor.
- [ ] Zakašnjela potvrda.
- [ ] Odbijena izmjena.
- [ ] Oporavak nakon pada preglednika.
- [ ] Oporavak nakon gašenja uređaja.
- [ ] Nedostatak lokalnog prostora.
- [ ] Istek sesije tijekom pisanja.
- [ ] Nadogradnja aplikacije tijekom rada.
- [ ] Istodobna uporaba dviju kartica.
- [ ] Sukob dvaju uređaja.
- [ ] Oporavak tijekom prijenosa slike.
- [ ] Oporavak složenog dokumenta.
- [ ] Odjava s nesinkroniziranim promjenama.

Neoznačeni scenariji zahtijevaju aktualni dokaz, ne nužno novu
implementaciju.

## 11.4. Odbijeno slanje

Student mora zadržati rad kada server odbije promjenu.

Obvezno:

1. Sačuvati lokalni sadržaj.
2. Ne prikazivati neistinito uspješno spremanje.
3. Objasniti problem.
4. Omogućiti siguran nastavak.
5. Omogućiti oporavak.
6. Omogućiti preuzimanje gdje je primjenjivo.
7. Vjerodostojno označiti prekid u reprodukciji.
8. Ne stvarati negativnu pretpostavku o studentu.

## 11.5. Verzije dokumenta

- Automatske verzije.
- Imenovane verzije.
- Bilješka uz verziju.
- Pregled bez izmjene.
- Usporedba verzija.
- Vraćanje kao nova revizija.
- Očuvanje prethodne povijesti.
- Izvoz starije verzije.
- Očuvanje predane verzije.

## 11.6. Kriterij prihvata

Nema poznatog tihog gubitka potvrđeno sačuvanog rada.

Nema poznatog tihog prepisivanja.

Korisnik razumije gdje je njegov sadržaj spremljen i što je potrebno
za nastavak.

---

# 12. F2 — Premium korisničko iskustvo

## 12.1. Dizajnerski identitet

Zadržati podloge Papir i grafit. Za akcente, napredak i zajedničke obrasce primjenjuju se [Sky Blue i Moji zadaci](DIZAJN-PRAVILA.md#7-popisi-izbornici-i-dijalozi-u-aplikaciji) na svim postojećim i budućim ekranima svih uloga.

- Dokument vizualno dominira.
- Profesionalna tipografija.
- Jasna hijerarhija.
- Mirne boje.
- Dosljedne ikone.
- Ujednačeni razmaci.
- Ograničeni ukrasi.
- Funkcionalne animacije.
- Svijetla i tamna tema.
- Smanjena animacija.
- Vidljiv fokus.

Ne izvoditi opći redizajn koji bi zaustavio nužan razvoj funkcija.

### G84 Četiri faze provjere ekrana

Za svaki postojeći i budući ekran vodi zaseban zapis po ulozi i korisničkom toku. Isto vrijedi za izmjene postojećih ekrana u svim načinima rada. Četiri faze opisuju dokaze potrebne za prihvat ekrana. Zadržava se postojeći redoslijed razvoja i provjera iz plana.

| Faza | Što se provjerava | Dokaz za prihvat |
|---|---|---|
| 1. Dizajn | Što korisnik radi, koje podatke vidi i kako izgleda svako primjenjivo stanje. Koristi Moje zadatke i G81–G83 kao uzor. | Verzija prototipa ili odobrena specifikacija, prikaz na računalu, tabletu i mobitelu te popis opravdanih odstupanja. |
| 2. WEB implementacija | Usporedi prikaz i ponašanje stvarnog WEB-a s uzorom. Provjeri radnje, izbornike, rute, tipkovnicu, dodir, povratak i očuvanje odabira. | Putanja, uloga, WEB SHA, testovi i usporedba na ciljanim širinama. Evidentiraj sve razlike. |
| 3. Serverska integracija | Za svaku radnju odredi je li lokalna, privremena ili poslužiteljska. Za poslužiteljske radnje provjeri ugovor, ovlasti, stvarni upis i ponovno čitanje sa servera i PostgreSQL-a te sukob verzija. | SHA servera, stanje migracija, operacije i dokaz iz izoliranog stoga sa sintetičkim podacima. Za potpuno lokalnu radnju navedi razlog, mjesto pohrane i očekivano ponašanje na drugom uređaju. |
| 4. Završno funkcionalno testiranje | Prođi cijeli tok od prijave do provjerenog ishoda. Obradi uloge, drugi uređaj, prekid veze i oporavak gdje su primjenjivi. | Poveznica na izvršenje, rezultat svakog scenarija, prijavljene razlike i ponovljena provjera nakon popravka na završnoj reviziji. |

**Oznaka „100 % završeno” odnosi se samo na pojedini ekran** kad sve četiri faze imaju dokaz, sve primjenjive provjere prolaze i nema neriješenih odstupanja koja priječe prihvat. Prototip, lažni odgovori ili sam zeleni CI ne dokazuju cjelovitost. Ne pripisuj dokaze drugoj ulozi ili drugoj verziji. Zastarjeli dokaz ponovno provjeri nakon promjene relevantnog koda, ugovora ili dizajna. Za postojeće ekrane bez dokaza upiši „neprovjereno”. Ne izračunavaj ukupni postotak proizvoda.

U postojeću karticu zadatka upiši ekran, ulogu, rutu, fazu, scenarij, uređaj ili simuliranu širinu, očekivani i stvarni rezultat, revizije, dokaz i preostali posao. Stanja su „neprovjereno”, „u provjeri”, „prošlo”, „nije prošlo” i „blokirano”. Oznaku „nije primjenjivo” obrazloži za pojedinu provjeru. Ne izostavljaj fazu.

Za Moje zadatke i usporedive ekrane obuhvati sedam provjera iz [pravila dizajna i prihvata](DIZAJN-PRAVILA.md#7-popisi-izbornici-i-dijalozi-u-aplikaciji).

### G85 Jedna integracija do podudarnosti

Za svaki ekran i svaku ulogu sve četiri faze G84 čine jedan nalog. Prije rada zabilježi odobrenu verziju, stanja, očekivane radnje i izuzete dijelove. U istom nalogu implementiraj, testiraj, usporedi, ispravi razlike i ponavljaj provjere do prihvata. Tehnički ovisne izmjene mogu imati više povezanih PR-ova. Ne odgađaj poznate razlike za sljedeću fazu i ne mijenjaj uzor da bi se uklonila razlika.

Prije spajanja priloži parove snimki i rezultate za ista stanja, dimenzije i usporedive sintetičke podatke prema G84. Provjeri male i velike mobitele, uspravni i položeni tablet, računalo i prijelomne širine. Svako odstupanje mora biti riješeno ili izričito prihvaćeno uz razlog. Dok dokaz nedostaje, prijavi zapreku i ostavi PR otvoren. Nakon zelenog CI-ja, svih propisanih pregleda i ovlaštenog spajanja ponovi provjeru na stvarnom mainu. Zabilježi provjereni SHA i ishod. Kod odstupanja ponovno otvori isti zadatak.

### G86 Jedna sesija objavljuje provjerene izmjene

Za sve repozitorije, uloge i faze Ducture vrijedi isto pravilo. Na početku u zadatku ili opisu PR-a zabilježi odgovornu sesiju, granu i početni SHA. Samo ta sesija objavljuje izmjene na granu i vodi spajanje. Ostale sesije mogu paralelno pregledavati, testirati i pripremati odvojene zakrpe. Pri predaji zabilježi novog nositelja i zadnji SHA prije nastavka.

1. Objedini zakrpe lokalno. Na objedinjenu verziju primijeni ciljane testove, provjere tipova i primjenjive integracijske i vizualne provjere iz G84 i G85. Ispravi nalaze prije objave. Zabilježi rezultate i sve što se moglo provjeriti samo u CI-ju.
2. Neposredno prije objave provjeri vrh grane. Ako se promijenio, uskladi izmjene i ponovi pogođene provjere. Pošalji cijeli provjereni skup jednim pushom po grani. Pusti puni CI da završi bez međupusheva.
3. Ako je potreban novi popravak, prikupi sve nalaze iz istog pokretanja, ispravi ih zajedno i ponovi lokalne provjere prije jedne objedinjene dopune. Za prolaznu grešku infrastrukture ponovi pogođeni posao na istom SHA-u bez praznog commita. Sačuvaj sve obvezne provjere i preglede. Spoji samo odobrenu i provjerenu reviziju te provjeri rezultat na mainu.

### G87–G106 Globalni standard 2.1

Za sve postojeće i buduće ekrane vrijede [pravila G87–G106](ekrani/README.md) i [registar po ulozi](ekrani/REGISTAR.md). Dopunjuju G81–G86. U istom nalogu primijeni provjere prije objave i potvrdi stanje nakon spajanja. Dodaj rutu i sve kontekste u registar pri uvođenju ekrana. Dokazi vrijede za navedenu reviziju i opseg. Provjera registra ne dokazuje prihvat aplikacije.

Za svih 156 ekrana i sve uloge obvezno je i [G107 – podekrani i povratak](ekrani/README.md#g107-podekrani-i-povratak). Obuhvati cijelu bočnu navigaciju, Obavijesti i Izgled, uključujući ugniježđene dijaloge.

Za primjenu na Mojim zadacima slijedi [šest koraka standarda 2.1](ekrani/README.md#pilot-s001). Zajedničke mjere i kontrole iz paketa UI koristi i pri sljedećoj izmjeni usporedivog ekrana. Status dokaza uvijek se vodi zasebno po ulozi.

## 12.2. Studentska početna stranica

Redoslijed važnosti:

1. Nastavi pisanje.
2. Sljedeći rok.
3. Potrebna radnja.
4. Mentorovi odgovori.
5. Aktivni radovi.
6. Kolegiji.
7. Ostale obavijesti.

Na kartici rada prikazati gdje je primjenjivo:

- Naslov.
- Broj riječi.
- Rok.
- Status.
- Sljedeći korak.
- Nastavak pisanja.

## 12.3. Nastavnička početna stranica

- Što danas zahtijeva odgovor.
- Radovi za pregled.
- Studentski odgovori.
- Predaje.
- Dorade.
- Konzultacije.
- Kolegiji.
- Nadolazeći rokovi.
- Nastavak prethodnog pregleda.

## 12.4. Prioritetne UX funkcionalnosti

- [ ] IDE-T8 — Mobilni početni ekran.
- [ ] ED-STUD-MANJE-KONTROLA — Smanjivanje složenosti.
- [ ] ED-STUD-KONTROLE-IMENA — Dostupna imena kontrola.
- [ ] ED-STUD-VODIC-FOKUS — Povratak fokusa nakon vodiča.
- [ ] ED-STUD-OBAVIJEST-OZNAKE — Dosljedne poruke predaje.
- [ ] ED-STUD-MOB-RED-STANJA — Mobilna stanja spremanja.
- [ ] ED-STUD-LIJEPLJENJE-PORUKA — Objašnjenje lijepljenja.
- [ ] IDE-R15 — Prilagodba obilaska stvarnoj uporabi.

## 12.5. Obvezna stanja svake površine

- Učitavanje.
- Uspjeh.
- Bez podataka.
- Pogreška.
- Nedostatak ovlasti.
- Istek sesije.
- Neispravna poveznica.
- Prekid mreže.
- Nedostupan poslužitelj.
- Potrebna dodatna potvrda.
- Uspješan završetak radnje.

## 12.6. Kontekstualne naredbe

- Naredbe dostupne na odgovarajućem mjestu.
- Brzo umetanje.
- Pretraživanje naredbi.
- Prikaz prečaca.
- Objašnjenja nedostupnosti.
- Kontekstualni krug kao dodatni način rada.
- Alternativna kontrola tipkovnicom.

## 12.7. Referentne širine

360, 390, 400, 768, 1050, 1100, 1250, 1280 i 1440 px.

Prikazi ne moraju biti geometrijski identični, ali moraju imati
dosljednu hijerarhiju, identitet i dostupnost funkcija.

## 12.8. Odobrene dodatne interaktivne cjeline

- Proba obrane.
- Karta rada.
- Pregled radova.
- Dorada po komentarima.
- Vježba na primjeru.
- Gdje grupa zapinje.
- Zadatak očima studenta.

Razvijati prema postojećim odobrenim ovisnostima nakon nužnih
temeljnih funkcija.

---

# 13. F3 — Profesionalni akademski editor

Najveća pojedinačna proizvodna razvojna cjelina.

- Prihvaćeno: 634.
- Otvoreno: 520.
- Djelomično: 239.
- Kritično otvoreno: 233.

## 13.1. EDITOR-A — Model dokumenta V5

Glavni zadaci:

- ED-POB-63.
- ED-POB-63-SRV.
- EF-48.
- TEH-49.
- NOVO-8.

Potvrditi:

- [ ] Zadanu verziju novog dokumenta.
- [ ] Dostupnost odobrenih alata.
- [ ] Objašnjenje nedostupnih alata.
- [ ] Stabilne identitete čvorova.
- [ ] Razdvajanje i spajanje odlomaka.
- [ ] Premještanje elemenata.
- [ ] Očuvanje citata.
- [ ] Očuvanje komentara.
- [ ] Očuvanje ranijih predaja.
- [ ] Kompatibilnost s izvozom.
- [ ] Kompatibilnost s reprodukcijom.
- [ ] Kontrolirani prijelaz starijih radova.

### V4/V5 obvezna matrica

| Provjera | V4 | V5 |
|---|---|---|
| Otvaranje | Obvezno | Obvezno |
| Podržano uređivanje | Obvezno | Obvezno |
| Spremanje | Obvezno | Obvezno |
| Oporavak | Obvezno | Obvezno |
| Citiranje | Obvezno | Obvezno |
| Komentari | Obvezno | Obvezno |
| Verzije | Obvezno | Obvezno |
| Replay | Obvezno | Obvezno |
| DOCX | Obvezno | Obvezno |
| PDF | Obvezno | Obvezno |
| Predaja | Obvezno | Obvezno |
| Očuvanje predane verzije | Obvezno | Obvezno |

## 13.2. EDITOR-B — Svakodnevno pisanje

Potvrditi ili dovršiti:

- Podebljano, kurziv, podcrtavanje i precrtavanje.
- Gornji i donji indeks.
- Posebne znakove.
- Nedjeljive razmake.
- Poveznice.
- Uklanjanje oblikovanja.
- Pouzdano označavanje.
- Odabir riječi, rečenice, odlomka i bloka.
- Tipkovničke prečace.
- Undo i redo.
- Kopiranje i lijepljenje.
- Lijepljenje bez oblikovanja.
- Lijepljenje iz Worda, Docsa i weba.
- Pretraživanje.
- Pronalazak i zamjenu.
- Hrvatska dijakritička slova.
- Jezično rastavljanje riječi.
- Nevidljive znakove.
- Fokusirano pisanje.
- Cijeli zaslon.
- Povratak na posljednje mjesto pisanja.

## 13.3. EDITOR-C — Profesionalna alatna traka

- Grupiranje naredbi.
- Kontekstualna dostupnost.
- Brzo umetanje.
- Kosa naredba.
- Pretraživanje naredbi.
- Jedinstveni nazivi.
- Prikaz prečaca.
- Objašnjenje ograničenja.
- Rad mišem.
- Rad tipkovnicom.
- Rad dodirom.
- Naredbe dostupne prema ulozi i vrsti rada.

## 13.4. EDITOR-D — Stilovi i odlomci

- Poravnanje.
- Prored.
- Razmak prije i poslije.
- Uvlaka prvog retka.
- Viseća uvlaka.
- Višerazinske liste.
- Numerirane liste.
- Akademski stilovi.
- Naslovi i podnaslovi.
- Stil citata.
- Stil opisa.
- Stil bibliografije.
- Kontrolirana izmjena stila.
- Pravila institucionalnog predloška.
- Zaštićeni dijelovi predloška.

## 13.5. EDITOR-E — Akademska struktura

- Naslovnica.
- Posveta.
- Zahvala.
- Izjava.
- Sažetak.
- Sažetak na drugom jeziku.
- Ključne riječi.
- Uvod.
- Poglavlja.
- Potpoglavlja.
- Zaključak.
- Literatura.
- Prilozi.
- Automatska numeracija.
- Automatski sadržaj.
- Popis slika.
- Popis tablica.
- Popis formula.
- Popis kratica.

## 13.6. EDITOR-F — Stranice i prijelomi

- A4 prikaz.
- Kontinuirani prikaz.
- Prijelom stranice.
- Prijelom odjeljka.
- Margine.
- Zaglavlja.
- Podnožja.
- Numeracija stranica.
- Rimska numeracija uvodnog dijela.
- Arapska numeracija glavnog dijela.
- Izostavljanje numeracije naslovnice.
- Kontrola prijeloma naslova.
- Kontrola dugih tablica.
- Zumiranje.
- Prilagodba širini.
- Pregled ispisa.

Iskoristiti postojeće PR-ove #3839 i #3842 prije novih zadataka.

## 13.7. EDITOR-G — Navigacija velikim dokumentom

- Stablo poglavlja.
- Sličice stranica.
- Izvadci poglavlja.
- Sažimanje odjeljaka.
- Skok na poglavlje.
- Skok na sliku.
- Skok na tablicu.
- Skok na formulu.
- Skok na komentar.
- Skok na izvor.
- Skok na fusnotu.
- Povratak na prethodno mjesto.
- Povratak iz Replaya.
- Brojanje riječi i znakova.
- Brojanje po poglavlju.
- Napredak prema kriterijima zadatka.

## 13.8. EDITOR-H — Verzije i praćene izmjene

Prioritetni zahtjevi:

- ED-POB-54.
- ED-POB-55.
- ED-POB-73.
- ED-POB-73-SRV.
- IDE-N12.
- R-65.
- R-12.

Dovršiti:

- Imenovane i automatske verzije.
- Usporedbu bilo kojih dviju podržanih verzija.
- Usporedbu slika.
- Usporedbu formula.
- Usporedbu tablica.
- Pouzdano prepoznavanje premještenog sadržaja.
- Prihvaćanje pojedinačnih izmjena.
- Odbijanje pojedinačnih izmjena.
- Pregled povijesti odlomka.
- Očuvanje nepromjenjivosti predane verzije.

## 13.9. Kriterij profesionalnog editora

Referentni seminarski, završni i diplomski rad moguće je izraditi,
urediti, spremiti, pregledati i izvesti bez korištenja drugog
programa radi ispravljanja osnovnih podržanih akademskih funkcija.

---

# 14. F4 — Istraživanje i akademski izvori

Ne razvijati biblioteku izvora ispočetka.

Nadograditi postojeći sustav.

## 14.1. Biblioteka izvora

- Osobna biblioteka.
- Izvori rada.
- Izvori poglavlja.
- Ručni unos.
- DOI.
- ISBN.
- BibTeX.
- RIS.
- Pregled prije uvoza.
- Izvještaj po zapisu.
- Upravljanje mogućim duplikatima.
- Kontrolirano spajanje.
- Nepotpuni bibliografski podaci.
- Pretraživanje.
- Filtriranje.
- Grupiranje.
- Privatne bilješke.
- Anotacije.
- Uporaba istog izvora u više radova.
- Izvoz bibliografskih podataka.

## 14.2. Profesionalno citiranje

- Umetanje iz editora.
- Brzo umetanje preko @.
- Izravni citat.
- Parafraza.
- Raspon stranica.
- Različite vrste lokatora.
- Više izvora.
- Navod bez autora.
- Sekundarni izvor.
- Više radova istog autora.
- Citiranje u fusnoti.
- Citiranje u tablici.
- Uređivanje postojeće reference.
- Automatska bibliografija.
- Promjena citatnog stila.
- Dosljednost između dokumenta i izvoza.

## 14.3. Izvor kao povezana jedinica

Student otvaranjem izvora vidi:

1. Bibliografske podatke.
2. Svoje privatne bilješke.
3. Pripadajuće radove.
4. Mjesta uporabe.
5. Konkretne stranice.
6. Svrhu citiranja ako je upisana.
7. Dostupne rezultate provjere.
8. Povijest korištenja izvora.
9. Poveznice za povratak u dokument.

## 14.4. Provjera izvora

Razlikovati:

- Pronađen bibliografski zapis.
- Potpuni bibliografski podaci.
- Dostupni izvorni sadržaj.
- Pronađeni određeni odlomak.
- Nepotvrđeni navod.
- Nedovoljno dostupnih podataka.
- Dostupne obavijesti o povlačenju izvora.

Postojanje bibliografskog zapisa nije potvrda sadržaja tvrdnje.

Nemogućnost potvrde nije dokaz nepostojećeg izvora.

## 14.5. Fakultetske mogućnosti

- Fakultetski citatni profili.
- Odobreni akademski predlošci.
- Različite discipline.
- Neutralna zadana pravila.
- Bez neželjenog nasljeđivanja pravila druge ustanove.
- Odobreni vanjski katalozi.
- Pretraživanje Hrčka prema potrebnim uvjetima.
- Povezivanje dostupnog PDF-a s konkretnom stranicom.

## 14.6. Istraživački alati

- Matrica literature.
- Evidencija strategije pretraživanja.
- Povezivanje argumenta, dokaza i izvora.
- Organizacija akademskih bilješki.
- Mjesta bez potrebne reference.
- Pregled nedostajućih podataka.
- Prijedlozi postojećih izvora iz istog poglavlja.

Prvo pregledati otvorene implementacije:

#3794, #3786, #3783, #3788 i #3752.

---

# 15. F5 — Tehnički akademski sadržaj

## 15.1. Tablice

- Umetanje i uklanjanje redaka.
- Umetanje i uklanjanje stupaca.
- Spajanje i razdvajanje ćelija.
- Numerička poravnanja.
- Širina stupaca.
- Zaglavlja.
- Višestranični prikaz.
- Ponavljanje zaglavlja.
- Natpisi.
- Izvori.
- Numeracija.
- Unakrsne reference.
- Komentari na ćelije.
- Usporedba pojedinih ćelija.
- Mobilna uporaba.
- Povijest podržanih izmjena.
- Vjeran izvoz.

## 15.2. Slike i ilustracije

- Umetanje.
- Promjena veličine.
- Zamjena.
- Izrezivanje.
- Pozicioniranje.
- Alternativni tekst.
- Natpis.
- Izvor.
- Numeracija.
- Unakrsne reference.
- Očuvanje izvornika.
- Upravljanje izvedenim prikazima.
- Pouzdana pohrana.
- Verzije i reprodukcija.

Povezani zahtjevi:

TEH-49, TEH-151, TEH-157 i TEH-158.

## 15.3. Formule

- Vizualni unos.
- LaTeX unos.
- Prikaz unutar retka.
- Samostalni matematički blok.
- Numeracija.
- Reference.
- Premještanje.
- Povijest izmjena.
- Komentiranje.
- Pristupačan prikaz.
- PDF i DOCX.
- Odobreni LaTeX izvoz.

Iskoristiti postojeće numeriranje formula i PR #3840.

## 15.4. Grafikoni i izračuni

- Grafikoni iz tablica.
- Veza s izvornim podacima.
- Automatsko ažuriranje.
- Oznake osi.
- Legende.
- Alternativni tablični prikaz.
- Izvor podataka.
- Povijest podataka.
- Ponovljivost odobrenih izračuna.
- Podržane akademske statistike.

## 15.5. Specijalizirani alati

Razvijati po potvrđenoj potrebi disciplina:

- Društvene znanosti.
- Humanističke znanosti.
- Tehničke znanosti.
- Prirodoslovlje.
- Ekonomija.
- Informatika.
- Pravo.
- Ostale odobrene discipline.

Ne uvjetovati osnovnu fakultetsku probu potpunim razvojem svih
specijaliziranih alata bez izričite odluke.

---

# 16. Profesionalni izvoz i kompatibilnost

## 16.1. Prioriteti

| Format | Razvojni tretman |
|---|---|
| DOCX | Najviši prioritet kvalitete |
| PDF | Najviši prioritet kvalitete |
| PDF/A | Potvrditi odobreni opseg |
| Potvrda predaje | Najviši prioritet |
| Prijenosni zapis | Najviši prioritet |
| Izvoz evidencije | Najviši prioritet |
| ODT | Dovršiti podržani opseg |
| LaTeX | Potvrditi postojeće mogućnosti |
| XLSX | Dovršiti SRV #2150 i WEB #3701 |
| CSV | Prema potrebi |
| PPTX | Prema odobrenom opsegu |
| TEI XML | Dodatni format, nije zadana blokada |

## 16.2. DOCX uvoz

- Pregled prije uvoza.
- Jasna ograničenja.
- Očuvanje naslova.
- Očuvanje teksta.
- Očuvanje tablica i slika.
- Očuvanje fusnota gdje je podržano.
- Očuvanje citata gdje je podržano.
- Pregled praćenih izmjena.
- Izvještaj izostavljenih elemenata.
- Razumljiv popravak uvezenog sadržaja.
- Kontrolirana obrada složenih dokumenata.
- Jasno označavanje uvoza.
- Nepoznata povijest prije uvoza.

## 16.3. DOCX i PDF izvoz

Provjeriti:

- Naslovnicu.
- Margine.
- Stilove.
- Numeraciju.
- Sadržaj.
- Bibliografiju.
- Citiranje.
- Fusnote.
- Tablice.
- Slike.
- Formule.
- Prijelome.
- Zaglavlja.
- Podnožja.
- Poveznice.
- Hrvatske znakove.
- Ispravnost verzije dokumenta.

Ne zahtijevati apsolutnu pikselnu jednakost između svih vanjskih
programa, ali zahtijevati očuvanje sadržaja, strukture i podržanih
akademskih pravila.

## 16.4. Najvažniji kriterij

Editor, potvrđena revizija, predani dokument, nastavnički prikaz
i izvezeni sadržaj moraju odgovarati istoj odabranoj verziji.

---

# 17. F6 — Mentorstvo i nastavničko iskustvo

## 17.1. Nastavnički radni stol

Nastavnik odmah vidi:

- Radove koji čekaju njegov pregled.
- Studentske odgovore.
- Predane radove.
- Dorade.
- Neriješene komentare.
- Približavanje rokova.
- Zahtjeve za produljenje.
- Konzultacije.
- Posljednje mjesto pregleda.
- Sljedeću potrebnu radnju.

## 17.2. Glavna funkcionalnost

Što se promijenilo od mojeg posljednjeg pregleda?

Primjer ciljnog prikaza:

- Četiri izmijenjena odlomka.
- Dva dodana izvora.
- Jedna izmijenjena tablica.
- Tri studentska odgovora.
- Jedan otvoreni komentar.
- Nova verzija zaključka.

Svaka stavka vodi na konkretan sadržaj.

Ne uključivati privatne studentske bilješke.

## 17.3. Pouzdano vezivanje komentara

Povezani PR-ovi:

- #3844
- #3838
- #3845
- #3843
- #3828

Obvezno provjeriti:

- Promjenu teksta prije označenog mjesta.
- Promjenu unutar označenog mjesta.
- Promjenu nakon označenog mjesta.
- Premještanje odlomka.
- Ponovljenu riječ.
- Ponovljenu rečenicu.
- Brisanje označenog sadržaja.
- Spajanje odlomaka.
- Razdvajanje odlomaka.
- Nejednoznačno mjesto.
- Vraćanje starije verzije.
- Zastarjeli mentorski prijedlog.

Komentar se ne premješta na pogrešno mjesto samo zato što postoji
jednak tekst.

## 17.4. Životni ciklus komentara

Otvoren
→ odgovoren
→ predložena dorada
→ izmijenjen sadržaj
→ pregledano
→ riješeno
→ zatvoreno.

Omogućiti opravdano ponovno otvaranje.

## 17.5. Prioritetne funkcionalnosti

- ED-POB-56 — Rok uz komentar i privatna bilješka.
- ED-POB-56-SRV — Poslužiteljsko čuvanje rokova.
- ED-POB-57 — Komentar na tehnički element.
- TEH-106 — Pregled izmjena i statusa komentara.
- TEH-175 — Vrste komentara i ponovno otvaranje.
- TEH-41 — Komentar na ćeliju tablice.
- IDE-N12 — Povijest odlomka kroz runde.
- ED-POB-58 — Opcionalni izvoz komentara.
- ED-POB-58-SRV — Podržani Word komentari.
- ED-POB-169 — Uvoz mentorovih komentara.

## 17.6. Prošireno mentorstvo

- Kontrolne predaje.
- Dogovorene međufaze.
- Mentorski zahtjevi.
- Evidencija konzultacija.
- Dodjela mentora.
- Kapacitet mentora.
- Pripadajuća prava po studiju.
- Privatne bilješke nastavnika.
- Dogovoreni razgovori.
- Priprema obrane.

---

# 18. Predaja, dorada i vrednovanje

## 18.1. Predaja

- Pregled uvjeta predaje.
- Fakultetska pravila.
- Minimalni opseg.
- Razlikovanje upozorenja i blokade.
- Obvezne otvorene stavke.
- Izjava o autorstvu.
- Izjava o AI pomoći kada je primjenjiva.
- Izjava o ljudskoj pomoći kada je primjenjiva.
- Ponovno potvrđivanje nakon relevantne izmjene.
- Poslužiteljska provjera.
- Nepromjenjiva predana verzija.
- Potvrda.
- Ponovno preuzimanje potvrde.

## 18.2. Sukob potvrđene i novije lokalne verzije

Student mora imati jasnu informaciju:

- Koja je posljednja potvrđena verzija.
- Postoje li novije lokalne promjene.
- Koja će verzija biti predana.
- Može li prvo pokušati sinkronizaciju.
- Kako sačuvati novije promjene.

Nastavnik, potvrda i izvoz moraju odgovarati stvarno predanoj reviziji.

## 18.3. Dorada

- Nastavnik vraća rad uz obrazloženje.
- Student vidi potrebne radnje.
- Nastavlja uređivanje odgovarajuće verzije.
- Prethodna predaja ostaje sačuvana.
- Mentor vidi razliku.
- Nova predaja dobiva novu potvrdu.
- Sve predaje imaju jednoznačan redoslijed.

## 18.4. Rubrike

- Izrada rubrike.
- Studentski pregled prije početka rada.
- Kriteriji i razine.
- Obrazloženja.
- Povratne informacije.
- Pregled prethodnog stanja rubrike.
- Pristupačnost.
- Ispravne ovlasti.
- Sažetak procesa uz rubriku.

Posebno provjeriti OC-1, OC-89, OC-253 i OC-49.

## 18.5. Službeno ocjenjivanje

Za trenutačno odobreni prvi institucionalni tok službeni upis ocjene
obavlja se u Merlinu.

Ductura podržava odgovarajuće akademske povratne informacije,
mentorstvo i rubrike u potvrđenom opsegu.

Proces pisanja nije automatska formula za izračun ocjene.

---

# 19. F7 — Ductura Replay

Glavna prepoznatljiva funkcionalnost proizvoda.

## 19.1. Referentno stanje

| Pokazatelj | Broj |
|---|---:|
| Prihvaćeno | 127 |
| Zatvoreno prema registru | 46 |
| Djelomično | 63 |
| Nema evidentirane implementacije | 18 |
| Otvoreno | 81 |
| Kritično otvoreno | 63 |
| Sa serverskom oznakom | 77 |

109 od 127 stavki ima određeni evidentirani implementacijski temelj
ili je već izvan otvorenog reda.

To nije postotak stvarne dovršenosti Replaya.

Ne razvijati drugi reproduktor.

## 19.2. REPLAY-A — Vjerodostojnost

Prvi tehnički prioritet je paket R9.

Svih 18 otvorenih stavki R9 označeno je kritičnima.

| Red | ID | Funkcionalnost |
|---:|---|---|
| 1 | OS-1 | Odbijeno slanje bez gubitka rada |
| 2 | R-194 | Sprječavanje nedopuštenih stanja |
| 3 | R-203 | Neispravan zapis ne proizvodi zaključke |
| 4 | R-73 | Zaustavljanje nepodudarne rekonstrukcije |
| 5 | R-61 | Praznine i razine dokaza |
| 6 | R-143 | Objašnjenje prekida bez nagađanja |
| 7 | R-132 | Zakašnjele promjene i potpunost |
| 8 | R-169 | Vrijeme uređaja, servera i slijed |
| 9 | R-96 | Zaključavanje predane verzije |
| 10 | R-6 | Studentski dnevnik pristupa |
| 11 | R-153 | Ograničeni pristup |
| 12 | EF-183 | Minimalni opseg evidencije |
| 13 | R-49 | Obavijest o čuvanju |
| 14 | R-117 | Pravila zadržavanja |
| 15 | R-152 | Čuvanje tijekom postupka |
| 16 | GR-194 | Osporavanje zapisa |
| 17 | OC-85 | Potvrda osjetljive radnje |
| 18 | OC-245 | Razdvajanje vrsta prigovora |

## 19.3. REPLAY-B — Glavno korisničko iskustvo

R1, R2 i R3 imaju deset otvorenih stavki.

Svih deset ima djelomičan temelj.

- [ ] R-7 — Reprodukcija poglavlja.
- [ ] R-16 — Ključni akademski trenuci.
- [ ] OC-49 — Sažetak procesa uz rubriku.
- [ ] R-79 — Podrijetlo konkretnih promjena.
- [ ] R-145 — Pomoćni načini unosa.
- [ ] R-74 — Uključivanje pojedinih slojeva.
- [ ] R-150 — Ovisnosti akademskog sadržaja.
- [ ] R-97 — Jedinstvena stanja prijedloga.
- [ ] TEH-51 — Uvezeni i naknadno uređeni elementi.
- [ ] R-63 — Vježba obrane na odvojenoj kopiji.

## 19.4. REPLAY-C — Akademski kontekst

Pokriva 23 otvorene stavke R4–R7.

- Usporedba revizija.
- Usporedba sesija.
- Pregled obrisanog sadržaja.
- Vraćanje kao nova verzija.
- Alternativne verzije argumenta.
- Povijest izvora.
- Povijest citiranja.
- Komentari i mentorska dorada.
- Studentska objašnjenja.
- Pitanje uz konkretan trenutak.
- Priprema obrane.
- Odobreni postupci akademskog razgovora.

## 19.5. REPLAY-D — Institucionalna reprodukcija

Pokriva 30 otvorenih stavki R8, R10 i R11.

- Prijenosni dokaz.
- Provjera izvezenog paketa.
- Odabrani dijelovi evidencije.
- Podrška institucionalnom izlasku.
- Provjera podudarnosti predane verzije.
- Dodatne mogućnosti vremenske potvrde.
- Grupni Replay.
- Tehnički sadržaj.
- Pravila ustanove kroz vrijeme.
- Napredna objašnjenja.
- Arhivski paketi prema odobrenom opsegu.

## 19.6. Tri dubine pregledavanja

### Brzi pregled — približno 30 sekundi

- Početak rada.
- Razdoblje nastanka.
- Važne revizije.
- Razvoj opsega.
- Izvori.
- Mentorstvo.
- Predaja.
- Ograničenja evidencije.

### Prošireni pregled — približno dvije minute

- Vremenska crta.
- Poglavlja.
- Sesije.
- Promjene sadržaja.
- Komentari.
- Citati.
- Važne verzije.
- Usporedbe.

### Detaljna reprodukcija

- Pokretanje.
- Pauza.
- Brzina.
- Prethodni i sljedeći korak.
- Skok na datum.
- Skok na reviziju.
- Skok na događaj.
- Povijest poglavlja.
- Povijest odlomaka.
- Povijest pouzdano povezanih rečenica.
- Povezani izvori.
- Tehnički elementi.
- Obrisani sadržaj prema ovlastima.
- Granice pouzdane rekonstrukcije.
- Povratak u dokument.

## 19.7. Središnja demonstracija Ducture

Nastavnik otvara završni ili diplomski rad.

Odabire zaključak.

Klikne:

"Pokaži nastanak ovog odlomka."

Ductura prikazuje:

1. Prvo zabilježeno pojavljivanje.
2. Prethodne verzije.
3. Razvoj ključne tvrdnje.
4. Povezane izvore.
5. Promjene citiranja.
6. Mentorov komentar.
7. Studentski odgovor.
8. Naknadnu doradu.
9. Konačnu predanu verziju.
10. Ograničenja evidencije.

Student može pregledati iste relevantne činjenice u okviru ovlasti.

Nema postotka sumnje, automatske procjene autorstva ni presude.

---

# 20. Vjerodostojnost i transparentnost evidencije

## 20.1. Vrste informacija

| Kategorija | Značenje |
|---|---|
| Zabilježeno | Dostupno u evidenciji |
| Potvrđeno | Prošlo odgovarajuću provjeru |
| Samoprijavljeno | Korisnik je dostavio objašnjenje |
| Izvedeno | Izračunato iz dostupnih podataka |
| Nepotpuno | Postoji praznina u zapisu |
| Nepoznato | Nema dovoljno podataka |
| Nepodržano | Nema pouzdane rekonstrukcije |

## 20.2. Obvezno razdvojiti

- Uspješno spremljen sadržaj.
- Potvrđenu reviziju.
- Potpuno provjerenu rekonstrukciju.
- Djelomično provjerenu rekonstrukciju.
- Neprovedenu rekonstrukciju.
- Prihvaćenu predaju.

Jedno stanje ne prikazuje se kao drugo bez dokaza.

## 20.3. Pravila interpretacije

- Vrijeme aktivnosti nije ukupno vrijeme intelektualnog rada.
- Lijepljenje nije dokaz nepoštenja.
- Uvoz nije dokaz tuđeg autorstva.
- Diktiranje nije dokaz AI generiranja.
- Nepoznata povijest nije dokaz nedopuštenog ponašanja.
- Privremeni prekid nije automatski negativan signal.
- Redoslijed događaja ne dokazuje uzročnost.
- Nepotpun zapis ne smije stvarati automatski štetne zaključke.

## 20.4. Automatizirana vjernost Replaya

Za podržane promjene:

Početni dokument
→ niz potvrđenih promjena
→ konačno referentno stanje.

Zasebno:

Početni dokument
→ rekonstrukcija evidencije
→ rekonstruirano stanje.

Usporediti:

- Tekst.
- Strukturu.
- Identitete.
- Redoslijed.
- Citiranje.
- Reference.
- Fusnote.
- Oblikovanje.
- Podržane tablice.
- Podržane formule.
- Veze prema privicima.

Ako se rezultati razlikuju, ne prikazivati rekonstrukciju kao potpuno
pouzdanu.

---

# 21. F8 — Istodobno pisanje

Istodobno pisanje je odobreni aktivni razvoj.

Uključivanje u stvarno korištenje tek nakon prihvata IP-19.

## 21.1. Postojeći razvojni tragovi

- IP-5.
- IP-6.
- IP-13.
- IP-14.
- ARH-IP6.
- ARH-G3.

Prije novog rada provjeriti stvarno stanje odgovarajućih implementacija.

## 21.2. Ranija mjerenja IP-1

| Mjerenje | Rezultat |
|---|---:|
| Nasumični sudari V4 | 10002 bez utvrđene razlike |
| Nasumični sudari V5 | 10002 bez utvrđene razlike |
| Vidljivost do dvije sekunde do četiri autora | 99,8 % |
| Vidljivost do dvije sekunde šest autora | Najviše 94,4 % |
| Dosezanje 10000 segmenata | 40–60 minuta |
| Procijenjena pohrana sata intenzivnog pisanja | 1,5–2,1 GiB |
| P95 deset timova prije promjene | 5,6 s |
| P95 s predloženom promjenom | 2,1 s |

Ovo su rezultati ograničenih ranijih pokusa.

Ne predstavljaju trenutna zajamčena produkcijska svojstva.

## 21.3. Razvojni red

Zadržati specijalizirani plan IP-1 do IP-19, uključujući IP-12a.

Obvezno sačuvati ovisnosti IP-7 i IP-17 prije IP-8.

Posebno riješiti:

- Rast pohrane.
- Duljinu zapisa.
- Spremanje promjena.
- Učinkovitu rekonstrukciju.
- Paralelizam timova.
- Oporavak velikog rada.
- Istinite prikaze sukoba.
- Očuvanje individualnih izmjena.
- Ispravnu grupnu predaju.

## 21.4. Funkcionalni scenariji

- [ ] Dva autora u različitim odlomcima.
- [ ] Dva autora u istom odlomku.
- [ ] Četiri istodobna autora.
- [ ] Šest istodobnih autora.
- [ ] Deset paralelnih grupa u testnom okruženju.
- [ ] Izgubljeni odgovor.
- [ ] Ponovno slanje.
- [ ] Rad člana bez mreže.
- [ ] Povratak člana nakon prekida.
- [ ] Poništavanje vlastite izmjene.
- [ ] Zaštita tuđeg sadržaja.
- [ ] Brisanje zajedničkog odlomka.
- [ ] Istodobni unos izvora.
- [ ] Uređivanje složenog elementa.
- [ ] Odlazak nositelja grupe.
- [ ] Deaktivacija nositeljeva računa.
- [ ] Promjena članstva.
- [ ] Grupna predaja.
- [ ] Potvrde članovima.
- [ ] Grupni Replay.
- [ ] Mobilni sudionik.
- [ ] IP-19 završni prihvat.

## 21.5. Granice doprinosa

Prikazivati:

- Tko je dodao podržani sadržaj.
- Tko je izmijenio podržani sadržaj.
- Tko je dodao izvor.
- Tko je uredio tablicu.
- Tko je odgovorio na komentar.

Ne prikazivati automatski:

- Postotak intelektualnog doprinosa.
- Vrijednost pojedinog autora.
- Bodove truda.
- Rang članova.
- Ocjenu člana na temelju aktivnosti.

---

# 22. AI, Lekta i akademska pomoć

## 22.1. Razvojna odluka

Stabilizirati postojeće funkcionalnosti prije daljnjeg širenja.

## 22.2. Lekta

- [ ] Potvrditi posljednje uspješno izdanje.
- [ ] Provjeriti aktualni lekta-sinkron.
- [ ] Provjeriti serversko izdavanje.
- [ ] Uskladiti verzije.
- [ ] Popraviti potrebne lokalne prilagodbe.
- [ ] Potvrditi hrvatski jezik i dijakritiku.
- [ ] Provjeriti odbijanje prijedloga.
- [ ] Provjeriti prihvaćanje prijedloga.
- [ ] Potvrditi rad editora bez dostupne Lekte.

Ranije utvrđeni neuspješni workflowi zahtijevaju ponovnu provjeru,
a ne automatski zaključak da je korisnička funkcija neispravna.

## 22.3. Integrirani AI asistent

Razlikovati:

- Pravila ustanove.
- Pravila kolegija.
- Pravila zadatka.
- Dopuštene funkcije.
- Korisničku odluku.
- Izjavu o korištenju.
- Odobreni prijenos sadržaja.
- Ograničenja evidencije.

Za fazu A zadržati isključeni integrirani AI asistent prema
kanonskoj odluci.

Razvijena funkcionalnost nije automatsko odobrenje za produkciju.

## 22.4. Pomoć pri pisanju

- Pravopis.
- Jezična objašnjenja.
- Akademska terminologija.
- Objašnjenje strukture.
- Planiranje poglavlja.
- Pomoć pri organizaciji argumentacije.
- Prepoznavanje nepotpunih mjesta.
- Pomoć u radu s izvorima.
- Pregled svake izmjene prije primjene.

Ne generirati nedopušten sadržaj na razinama na kojima to pravila
ne dopuštaju.

## 22.5. Pomoćne tehnologije

- Diktiranje.
- Unos bez tipkovnice.
- Sastavljanje znakova.
- Čitači zaslona.
- Alternativni načini upravljanja.

Ne pripisivati negativnu namjeru načinu unosa.

Ne prikupljati dodatne podatke samo zato što je to tehnički moguće.

---

# 23. Mobilno iskustvo i pristupačnost

## 23.1. Mobilni akademski tok

Student mora moći:

- [ ] Prijaviti se.
- [ ] Otvoriti kolegij.
- [ ] Otvoriti zadatak.
- [ ] Započeti rad.
- [ ] Pisati s virtualnom tipkovnicom.
- [ ] Označiti tekst.
- [ ] Oblikovati tekst.
- [ ] Dodati izvor.
- [ ] Umetnuti citat.
- [ ] Umetnuti sliku.
- [ ] Pregledati komentar.
- [ ] Odgovoriti mentoru.
- [ ] Pregledati izmjene.
- [ ] Provjeriti stanje spremanja.
- [ ] Nastaviti nakon prekida.
- [ ] Ispuniti izjavu.
- [ ] Predati rad.
- [ ] Pregledati potvrdu.
- [ ] Otvoriti Replay.
- [ ] Sigurno se odjaviti.

## 23.2. Stvarni uređaji

- Android telefon.
- iPhone.
- Android tablet gdje je dostupan.
- iPad.
- Windows računalo.
- macOS računalo.

Popis podržanih preglednika objavljivati prema stvarnoj potvrdi.

## 23.3. Pristupačnost

Cilj projekta: WCAG 2.2 AA prema projektnoj specifikaciji.

- [ ] Tipkovnica.
- [ ] Vidljiv fokus.
- [ ] Pravilan redoslijed fokusa.
- [ ] Čitač zaslona.
- [ ] Kontrast.
- [ ] Povećanje prikaza na 200 %.
- [ ] Smanjeno kretanje.
- [ ] Veličina dodirnih površina.
- [ ] Razumljive poruke pogrešaka.
- [ ] Alternative povlačenju.
- [ ] Diktiranje.
- [ ] Pomoćni načini unosa.
- [ ] Pristupačan Replay.
- [ ] Pristupačne formule i tablice prema podržanom opsegu.

Automatizirani axe nije dovoljan za završni prihvat.

## 23.4. Nejasni korisnički zahtjevi

Posebnu ručnu provjeru provesti za:

- OC-89.
- ED-STUD-MOB-RED-STANJA.
- ED-STUD-MANJE-KONTROLA.
- ED-STUD-KONTROLE-IMENA.
- IDE-P6.
- OC-1.

---

# 24. F9 — Institucionalna spremnost

## 24.1. Administratorska arhitektura

Preglednik
→ Aplication_front
→ administratorski BFF
→ Aplication_server
→ Institution_server.

Zadržati postojeće razdvajanje odgovornosti.

## 24.2. Platformna administracija

- Prijava administratora.
- Odjava.
- Pregled ustanova.
- Otvaranje ustanove.
- Stanje zahtjeva.
- Povijest pokušaja.
- Kontrolirani ponovljeni pokušaj.
- Prvi administrator.
- Pregled operativne spremnosti.
- Evidentiranje administrativnih odluka.
- Zaštita osjetljivih radnji.

## 24.3. Administracija ustanove

- Konfiguracija ustanove.
- Upravljanje ulogama.
- Upravljanje kolegijima.
- Predlošci.
- Citatni stilovi.
- Pravila umjetne inteligencije.
- Pravila evidencije.
- Rokovi čuvanja.
- Upravljanje životnim ciklusom korisnika.
- Izlazak ustanove.

## 24.4. Prioritetni identitetski zahtjevi

- FAK-8-SRV — Pravi razlog nedostupnosti ustanove.
- FAK-8 — Razumljiva korisnička poruka.
- FAK-14-SRV — Zaštita od pogrešnog povezivanja računa.
- FAK-16-SRV — Prava studenta s više studija.
- TEH-167 — Očuvanje predanog rada.
- OC-253 — Granice asistentskih ovlasti.

## 24.5. Institucionalne integracije

- AAI@EduHr.
- Odobrene ISVU mogućnosti.
- Rezervna potvrda pripadnosti studiju.
- Uvoz podataka iz Merlina prema dostupnim uvjetima.
- Buduća LTI integracija prema odluci.
- Dodatne integracije nakon potvrde partnera.

Razlikovati identitet osobe, pripadnost ustanovi, studijski program,
kolegij, aktivne uloge i povijesne predaje.

---

# 25. Privatnost i sigurnost

Kontinuirana obveza svih razvojnih faza.

## 25.1. Registar obrade podataka

Za svaku kategoriju evidentirati:

- Naziv podatka.
- Svrhu.
- Izvor.
- Odgovornu osobu.
- Ovlaštene korisnike.
- Vidljivost.
- Lokaciju pohrane.
- Rok čuvanja.
- Postupak ispravka.
- Postupak brisanja.
- Mogućnost izvoza.
- Ograničenja interpretacije.

## 25.2. Razdvajanje podataka

Ne miješati:

- Privatne studentske bilješke.
- Privatne nastavničke bilješke.
- Objavljene komentare.
- Predane verzije.
- Procesne događaje.
- Izjave.
- Dnevnik pristupa.
- Operativne dijagnostičke podatke.

## 25.3. Evidentiranje procesa

- Uskladiti obavijest prije pisanja sa stvarnim ponašanjem.
- Potvrditi različite dopuštene postavke.
- Razlikovati uključeno, isključeno i nepoznato.
- Potvrditi rokove čuvanja.
- Provjeriti pomoćne načine unosa.
- Ne uvoditi automatski negativnu interpretaciju aktivnosti.
- Ne uključivati napredne individualne ili biometrijske analize
  bez zasebnih odobrenja i stručnih procjena.

## 25.4. Operativna sigurnost

- [ ] Matrica korisničkih ovlasti.
- [ ] Izolacija ustanova.
- [ ] Upravljanje životnim ciklusom računa.
- [ ] Zaštita administratorskih radnji.
- [ ] Upravljanje tajnama.
- [ ] Dokumentirani pristup produkciji.
- [ ] Evidencija administrativnih radnji.
- [ ] Postupak opoziva pristupa.
- [ ] Sigurnosne kopije.
- [ ] Oporavak podataka.
- [ ] Incidentni plan.
- [ ] Neovisna provjera.
- [ ] Zatvaranje blokirajućih nalaza.

## 25.5. Stvarni studentski podaci

Ne uvoditi stvarne studentske podatke prije potrebnih stručnih
procjena, institucionalnih odobrenja i izričitog odobrenja vlasnika.

Do tada koristiti sintetičke ustanove i akademske dokumente.

---

# 26. Performanse i skaliranje

## 26.1. Referentno mjerenje 29.12.2026.

- GitHub Actions: 52527456104.
- Dokument: 500 odlomaka.
- Početni broj riječi: 14502.
- Ponavljanja: 3.
- Izmjereno znakova: 360.
- Utipkano znakova: 360.
- Umjetno usporenje: 0 ms.

| Mjerenje | Izmjereni medijan | Normalizirani medijan |
|---|---:|---:|
| Otvaranje dokumenta | 1918 ms | 3963,4 ms |
| Unos P95 | 16,4 ms | 34,3 ms |
| Unos P50 | 11,9 ms | — |
| Obrada P95 | 9,5 ms | — |

## 26.2. Postojeći pragovi i ciljevi

| Pokazatelj | CI prag | Rezultat | Cilj |
|---|---:|---:|---:|
| Normalizirano otvaranje | 5315 ms | 3963,4 ms | 3000 ms |
| Normalizirani unos P95 | 93 ms | 34,3 ms | 50 ms |

Brzina tipkanja zadovoljava ambiciozniji predloženi cilj na
referentnom dokumentu.

Ne prepisivati jezgru editora radi dodatnog smanjivanja već dobrog
odziva bez dokazanog korisničkog problema.

Normalizirano otvaranje optimizirati prema izmjerenim uskim grlima.

## 26.3. Proširena matrica

| ID | Test |
|---|---|
| PERF-01 | Jedna stranica |
| PERF-02 | Seminarski rad 10–15 stranica |
| PERF-03 | Referentnih približno 15000 riječi |
| PERF-04 | 60 stranica |
| PERF-05 | 100 stranica |
| PERF-06 | 200 stranica |
| PERF-07 | 300 stranica |
| PERF-08 | 100 izvora |
| PERF-09 | 100 formula |
| PERF-10 | 50 tablica i slika |
| PERF-11 | 10000 segmenata povijesti |
| PERF-12 | Šest istodobnih autora |
| PERF-13 | Višesatno pisanje |
| PERF-14 | Slabiji mobilni uređaj |
| PERF-15 | Istodobne predaje pred istek roka |

Mjeriti:

- Otvaranje.
- Tipkanje.
- Pomicanje.
- Pretraživanje.
- Pohranu.
- Sinkronizaciju.
- Memoriju.
- Rast baze i pohrane.
- Izvoz.
- Predaju.
- Rekonstrukciju.
- Oporavak.

## 26.4. Predloženi ciljevi Replaya

| Pokazatelj | Cilj |
|---|---:|
| Prvi korisni prikaz sažetka | 2 s |
| Skok na učitani trenutak | 150 ms |
| Otvaranje povijesti odlomka | 300 ms |
| Povratak u dokument | 500 ms |

Pragove potvrditi mjerenjem na definiranim uređajima prije
uvođenja obveznih CI ograničenja.

---

# 27. Referentni akademski dokumenti

Koristiti jedan zajednički katalog za funkcionalne testove,
pouzdanost, izvoz, Replay, performanse i demonstracije.

| ID | Dokument | Glavni kriterij |
|---|---|---|
| DOC-01 | Kratki seminarski rad | Osnovni tok |
| DOC-02 | Seminarski rad s literaturom | Citiranje |
| DOC-03 | Završni rad | Struktura |
| DOC-04 | Diplomski rad | Cjeloviti ciklus |
| DOC-05 | Tehnički rad | Formule i tablice |
| DOC-06 | Rad sa 100 izvora | Bibliografija |
| DOC-07 | Rad sa 100 stranica | Performanse |
| DOC-08 | Duga povijest mentorstva | Komentari |
| DOC-09 | Rad bez mreže | Oporavak |
| DOC-10 | Grupni rad | Suradnja |
| DOC-11 | Diktirani rad | Pristupačnost |
| DOC-12 | Uvezeni DOCX | Uvoz |
| DOC-13 | Nepotpuna evidencija | Ograničenja Replaya |
| DOC-14 | Starija shema | Kompatibilnost |
| DOC-15 | Više predaja | Nepromjenjivost |
| DOC-16 | Prijenos iz Studija | Podrijetlo |

Svaki dokument ima:

- Sintetičke podatke.
- Početno stanje.
- Poznatu povijest.
- Očekivani konačni sadržaj.
- Očekivanu predaju.
- Očekivani PDF.
- Očekivani DOCX prema opsegu.
- Očekivani nastavnički prikaz.
- Očekivane rezultate privatnosti.
- Dokumentirana ograničenja.

## 27.1. Sintetičke ustanove

Ustanova A:

- Društvene znanosti.
- Tekstualni radovi.
- Velika bibliografija.
- Mentorstvo.

Ustanova B:

- Tehničke znanosti.
- Formule.
- Grafikoni.
- Grupno pisanje.

Ustanova C:

- Neutralni profil.
- Bez fakultetskih posebnosti.
- Provjera nepotpune konfiguracije.

Predloženi sintetički korisnici:

| Uloga | Broj |
|---|---:|
| Platformni administrator | 2 |
| Administratori ustanova | 3 |
| Nastavnici | 9 |
| Mentori | 6 |
| Studenti | 90 |

---

# 28. Pravilo cjelovitosti funkcionalnosti 3.0

Svaka nova ili proširena vrsta akademskog sadržaja mora proći sve
primjenjive korake životnog ciklusa.

| Korak | Provjera |
|---:|---|
| 1 | Umetanje |
| 2 | Uređivanje |
| 3 | Premještanje |
| 4 | Brisanje |
| 5 | Undo |
| 6 | Redo |
| 7 | Lokalno spremanje |
| 8 | Poslužiteljska sinkronizacija |
| 9 | Ponovno otvaranje |
| 10 | Oporavak nakon prekida |
| 11 | Mobilni prikaz |
| 12 | Pristupačnost |
| 13 | Komentiranje |
| 14 | Verzije |
| 15 | Evidencija |
| 16 | Replay |
| 17 | DOCX |
| 18 | PDF |
| 19 | Predaja |
| 20 | Nastavnički pregled |
| 21 | Dorada |
| 22 | Ponovna predaja |
| 23 | Kompatibilnost nakon nadogradnje |

Vrste sadržaja:

1. Odlomak.
2. Naslov.
3. Lista.
4. Poveznica.
5. Citat.
6. Izvor.
7. Fusnota.
8. Unakrsna referenca.
9. Tablica.
10. Slika.
11. Formula.
12. Grafikon.
13. Crtež.
14. Prilog.
15. Komentar.
16. Prijedlog izmjene.
17. Grupna promjena.
18. Uvezeni sadržaj.

Maksimalno 414 osnovnih kombinacija prije dodatnih uređaja i
inačica dokumenta.

Ne zahtijeva se ručna izvedba svih kombinacija za svaki PR.

Automatizirati ponovljive provjere i ciljano ispitivati izmijenjene
i kritične funkcionalnosti.

Neprimjenjive kombinacije moraju biti obrazložene.

Nijedna funkcionalnost nije završena samo zato što je dostupna
u alatnoj traci.

---

# 29. Dodatni proizvodi i repozitoriji

## 29.1. Ductura Studio

Zadržati postojeći samostalni proizvodni identitet.

Prioriteti:

- Lokalna pouzdanost.
- Objašnjenje lokalne pohrane.
- Spremanje projekta.
- Ponovno otvaranje.
- Izvoz.
- Prijenos prema akademskom editoru.
- Podrijetlo prenesenih elemenata.
- Replay podržanog prijenosa.

Iskoristiti postojeći PR #3849.

Ne povećavati broj novih specijaliziranih studija na račun
temeljnog institucionalnog toka.

## 29.2. Veritas

Odvojena istraživačka linija.

- Metapodaci.
- Podrijetlo izvora.
- Dostupnost sadržaja.
- Provjera pojedinih navoda.
- Ograničenja dostupnih podataka.
- Pomoć pri akademskom istraživanju.

Ne povezivati rezultate automatski s ocjenom.

## 29.3. Provjera podudarnosti

Odvojeno od osnovne produkcije do potrebnih odobrenja.

- Podudarnost nije automatski plagijat.
- Prikazati odgovarajući izvor.
- Razlikovati uredne citate.
- Prikazati ograničenja zbirke.
- Omogućiti nastavnički pregled.
- Omogućiti odgovarajuće studentsko objašnjenje.
- Bez automatskih sankcija.

## 29.4. Desktop Windows i macOS

Zadržati postojeće implementacije.

Potvrditi:

- Instalaciju.
- Pokretanje.
- Prijavu.
- Otvaranje odgovarajućeg rada.
- Spremanje.
- Duboke poveznice.
- Kompatibilnost.
- Ažuriranja.
- Oporavak nakon prekida.
- Deinstalaciju.

Obveznost pojedinog klijenta određuje se prema vlasničkoj odluci.

## 29.5. Pravila dodatnog razvoja

Dodatna linija smije napredovati samo kada:

- Ima odgovornog vlasnika.
- Ne blokira nužne provjere.
- Ne ugrožava rokove.
- Ne mijenja kritične datoteke bez koordinacije.
- Ima odobren opseg.
- Ne uvodi neodobrenu obradu podataka.

---

# 30. Postojeći PR-ovi i integracije

Ovo poglavlje predstavlja operativni presjek 29.12.2026.

Ne koristiti ga kao trajno stanje nakon novih promjena.

## 30.1. Stanje otvorenih PR-ova

| Repo | Otvoreno | Draft | Nije draft | CI prolaz | CI negativan |
|---|---:|---:|---:|---:|---:|
| WEB | 37 | 22 | 15 | 10 | 27 |
| SRV | 2 | 0 | 2 | 2 | 0 |
| PRE | 1 | 0 | 1 | 0 | 1 |
| ORG | 2 | 1 | 1 | 2 | 0 |
| UKUPNO | 42 | 23 | 19 | 14 | 28 |

- Kandidati za neovisni pregled: 12.
- Neuspješni PR-ovi koji nisu nacrti: 6.
- Potvrđeni Git konflikt: 1.
- Datoteke s preklapanjima: 38.

## 30.2. Trenutačne CI blokade

| PR | Nalaz | Sljedeća radnja |
|---|---|---|
| WEB #3845 | Checkout timeout | Ponoviti provjeru prije izmjene koda |
| WEB #3838 | Sistemski test 2/3 | Identificirati konkretan test |
| WEB #3701 | Nedostaje API operacija | Uskladiti sa SRV #2150 |
| WEB #3843 | Browser test 2/16 | Utvrditi assertion |
| WEB #3777 | Browser test 14/16 | Provjeriti integraciju |
| PRE #90 | Playwright verzija i slika | Uskladiti ovisnosti |

### WEB #3845

Run: 52515521775.

Neposredni uzrok je prekoračenje vremena tijekom checkouta,
a ne dokazano nepodudaranje API ugovora.

Ne mijenjati API na temelju samog naziva posla.

### WEB #3701 i SRV #2150

Potrebna operacija:

work.export-sheet-xlsx-verified.get

Redoslijed:

1. Neovisni pregled serverske implementacije.
2. Potvrda kompatibilnosti.
3. Odobrena serverska integracija.
4. Objava odgovarajućeg API ugovora.
5. Usklađivanje frontend ovisnosti.
6. Ponovno izvršavanje testova.
7. Potvrda XLSX korisničkog toka.

### PRE #90

Utvrđena razlika Playwright 1.66.1 prema slici 1.66.0.

Potvrditi službenu odgovarajuću sliku i njezin stvarni digest,
uskladiti konfiguraciju i ponoviti sve potrebne testove.

## 30.3. Integracijski PR #3777

Obuhvaća:

| PR | Funkcionalnost |
|---|---|
| #3752 | Privatna provjera autora i izdavača |
| #3754 | Izvadci poglavlja |
| #3759 | Pomoć kod praznih rezultata |
| #3761 | Privatna samoprocjena |
| #3765 | LaTeX tablice |
| #3774 | Osobni popis pogrešaka |
| #3771 | SI dimenzije |
| #3773 | Skraćeni naslovi popisa |

Potvrđeno:

- Osam izvornih PR-ova.
- 37 jedinstvenih izvornih datoteka.
- 37 datoteka integracijskog PR-a.
- Nula nedostajućih putanja.
- Nula dodatnih putanja.

Nije potvrđeno:

- Potpuna jednakost sadržaja.
- Ispravnost svih naknadnih integracijskih izmjena.
- Konačni prolaz CI-ja.

Ne popravljati svih osam grana neovisno prije provjere integracije.

Ne zatvarati izvorne grane prije dokazanog očuvanja potrebnih
promjena.

## 30.4. Predloženi red integracijskih pregleda

| Val | PR-ovi | Područje |
|---|---|---|
| 0 | V2 dokaz | Formalni prihvat |
| 1 | WEB #3844, #3848 | Komentari i usporedba |
| 2 | SRV #2188, WEB #3846 | Oznake podrijetla |
| 3 | WEB #3849, #3841 | Studio i akademski izvori |
| 4 | WEB #3847, #3828 | Transparentnost i odlomci |
| 5 | WEB #3840, #3842 | Tehnički elementi |
| 6 | WEB #3839 | A4 prikaz |
| 7 | SRV #2150, WEB #3701 | XLSX integracija |

Serverski #2150 pregledati ranije ako uklanja aktivnu razvojnu
blokadu.

Red pregleda nije automatsko odobrenje za spajanje.

## 30.5. Kritičnost promjena

Dodatno provjeriti efektivnu razinu rizika za:

- WEB #3799.
- WEB #3777.
- WEB #3775.
- WEB #3773.
- WEB #3765.

Oznaka Risk: standard ne smije ukloniti obvezni neovisni pregled
kritično označenog zadatka.

Efektivni rizik određuje najstroži primjenjivi zahtjev:

1. Oznaka PR-a.
2. Oznaka zadataka.
3. Promijenjeno područje.
4. Utjecaj na dokumente i podatke.
5. Organizacijska pravila.

## 30.6. Identifikacija zadataka

Prema ažuriranoj provjeri PR metapodataka:

- 39 PR-ova ima Task redak.
- 3 nemaju odgovarajući redak.
- 25 jedinstvenih otvorenih Task ID-eva potvrđeno je u oznakama.
- 6 otvorenih kritičnih Task ID-eva potvrđeno je u oznakama.

Razlikovati Task oznake od usputnog spominjanja V5, V8 ili V16.

---

# 31. F10 — Fakultetska proba i pilot

## 31.1. Razvojne prekretnice

- Tehnička proba.
- Demonstracija.
- Fakultetska proba.
- Institucionalni pilot.
- Komercijalni pilot.
- Produkcijsko izdanje.

Ove prekretnice nisu međusobno jednake.

## 31.2. A01–A10

Povijesni prolaz svih deset scenarija evidentiran je 23.11.2026.
na starijoj kombinaciji verzija.

Ne izgrađivati isti sustav ispočetka.

Provesti aktualnu regresijsku potvrdu.

| ID | Scenarij | Stanje nove revizije |
|---|---|---|
| A01 | Ulaz kroz Preloader | Osnovni prolaz |
| A02 | Otvaranje ustanove | INT-05, proširiti prihvat |
| A03 | Institucionalna prijava | Simulirana prijava potvrđena |
| A04 | Ekrani i ovlasti | Djelomično potvrđeno |
| A05 | Pisanje i sinkronizacija | Osnovni prolaz |
| A06 | Restart i trajnost | Izvršno potvrđeno |
| A07 | Prekid i jedna potvrda | Djelomično |
| A08 | Predaja | Osnovni scenarij |
| A09 | Izolacija | Dio slučajeva |
| A10 | Odjava | Potrebna aktualna potvrda |

## 31.3. Dodatni scenariji

### A01

- Mobilni odabir.
- iPad.
- Nedostupna odredišta.
- Povratak.
- Samo stvarno dostupni paketi.

### A02

- Ponovljeno otvaranje ustanove.
- Ispravno praćenje stanja.
- Oporavak nakon neuspjeha.
- Prvi administrator.

### A03

- Ispravna povratna adresa.
- Pripadnost ustanovi.
- Identitet.
- Aktivni status.
- Razlikovanje prijave i spremnosti ustanove.

### A04

- Studentski početni ekran.
- Nastavnički početni ekran.
- Administratorski početni ekran.
- Duboke poveznice.
- Pogreške i povratak.
- Pristup prema ulozi.

### A05

- Lokalna izmjena.
- Odgovarajuća transakcija.
- Odgovarajuća revizija.
- Zakašnjeli odgovor ne potvrđuje noviju izmjenu.

### A06

- Stvarno ponovno pokretanje.
- Svježi kontekst.
- Jednake četiri vrijednosti.
- Izvršni dokaz.

### A07

- Izgubljen odgovor.
- Čekanje potvrde.
- Jedna konačna potvrda.
- Oporavak pozadinske obrade.
- Normalan nastavak rada.

### A08

- Potvrđena starija verzija.
- Novija lokalna verzija.
- Jasna odluka o predaji.
- Ispravna nepromjenjiva predaja.
- Očuvanje novijeg sadržaja.
- Dosljedan prikaz i izvoz.
- Dvostruka predaja.

### A09

- Studenti.
- Nastavnici.
- Mentori.
- Administratori.
- Više ustanova.
- Promjena i ukidanje ovlasti.
- Odgovarajuća ograničenja API-ja i podataka.

### A10

- Više nesinkroniziranih radova.
- Dvije kartice.
- Sigurna odjava.
- Drugi korisnik.
- Povratak prvog korisnika.
- Kontrolirani oporavak.

## 31.4. Staging

Zadržati postojeći nedestruktivni staging smoke.

Odvojeno provesti odobreni izvršni E2E nad sintetičkom ustanovom.

Ne koristiti smoke koji uglavnom čita podatke kao dokaz punog
studentskog pisanja i predaje.

## 31.5. Kontrolna točka 15.01.2027.

- [ ] Aktualan ci-ok.
- [ ] Formalan V1.
- [ ] Formalan V2.
- [ ] A01–A10 na stvarnom odgovarajućem stogu.
- [ ] Identificirano i potvrđeno svih 40 nužnih stavki.
- [ ] Sistemske provjere obvezne prema pravilima.
- [ ] Nema poznatih P0 problema u nužnom toku.
- [ ] Potvrđena predaja.
- [ ] Potvrđeno mentorstvo.
- [ ] Potvrđen oporavak.
- [ ] Dokumentirane preostale blokade.
- [ ] Potrebne vlasničke odluke.

## 31.6. Kontrolna točka 22.02.2027.

- [ ] Potvrđene komponente kandidata izdanja.
- [ ] Demonstracijska ustanova.
- [ ] Prijava svih odobrenih uloga.
- [ ] Cijeli studentski tok.
- [ ] Cijeli nastavnički tok.
- [ ] Potrebna administracija.
- [ ] Akademski editor.
- [ ] Citiranje.
- [ ] DOCX i PDF.
- [ ] Mentorska dorada.
- [ ] Mobilni tok.
- [ ] Replay odlomka.
- [ ] Oporavak sintetičkih podataka.
- [ ] Pristupačnost.
- [ ] Dokumentacija.
- [ ] Operativna podrška.
- [ ] Popis otvorenih ograničenja.
- [ ] Odluka o institucionalnom pilotu.

Ako ne postoje potrebna odobrenja za stvarne podatke, proba ostaje
na sintetičkim podacima.

---

# 32. Razvojni kalendar

Raspored je prijedlog organizacije rada, ne jamstvo dovršetka.

## 29.12.2026. — 02.01.2027.

- Formalno evidentiranje V1 i V2.
- Identifikacija 40 obveznih stavki.
- Aktivni PR-ovi i kritične blokade.
- Integracijski paket #3777.
- Usklađivanje ugovora.
- Početak aktualne potvrde A01–A10.
- Priprema referentnih dokumenata.

## 03.01.2027. — 07.01.2027.

- Odbijeno slanje.
- Nepotvrđene promjene.
- V4/V5.
- Identiteti i ovlasti.
- Predaja točne revizije.
- Rubrika.
- A01–A06.
- Kritična evidencija.

## 08.01.2027. — 12.01.2027.

- A07–A10.
- Preostale nužne funkcionalnosti.
- Mentorstvo.
- Izjave.
- Dorade.
- Osnovni akademski izvozi.
- Mobilni tok.
- Pristupačnost.
- Odobrene staging provjere.

## 13.01.2027. — 15.01.2027.

- Zamrzavanje odgovarajuće kombinacije.
- Završni sistemski rezultati.
- Prihvat nužnog opsega.
- Dokumentiranje preostalih ograničenja.
- Vlasničke odluke.

## 16.01.2027. — 22.01.2027.

- Profesionalno akademsko pisanje.
- Stilovi.
- Naslovnica.
- Predlošci.
- Navigacija.
- Prikaz stranica.

## 23.01.2027. — 29.01.2027.

- Akademski izvori.
- Bibliografija.
- Tehnički sadržaj.
- Formule.
- Tablice.
- Slike.
- Profesionalni izvozi.

## 30.01.2027. — 05.02.2027.

- Mentorstvo.
- Pregled promjena.
- R1–R3.
- R9.
- Povijest odlomka.
- Poglavlja i izvori.
- Središnja demonstracija Replaya.

## 06.02.2027. — 12.02.2027.

- Premium korisničko iskustvo.
- Mobilni uređaji.
- Pristupačnost.
- Vizualna kvaliteta.
- Uklanjanje nepotrebne složenosti.
- Institucionalna spremnost.

## 13.02.2027. — 17.02.2027.

- Generalna proba.
- Referentni akademski dokumenti.
- Stvarni korisnički tokovi.
- Oporavak.
- Performanse.
- Upute.
- Demonstracijski scenarij.

## 18.02.2027. — 21.02.2027.

- Zamrzavanje kandidata.
- Samo dogovoreni nužni popravci.
- Završne provjere.
- Potvrda okruženja.
- Rezervni demonstracijski scenarij.
- Danielov pregled.

## 22.02.2027.

Fakultetska proba.

---

# 33. Organizacija razvojnih sesija

## 33.1. Glavne odgovornosti

| Sesija | Odgovornost |
|---|---|
| S01 | Orkestracija, razvojni red, V1/V2 i izdavanje |
| S02 | Vizualni editor i mobilne naredbe |
| S03 | Jezgra editora, V5 i kompatibilnost |
| S04 | Server, API, identiteti i ugovori |
| S05 | Podaci, revizije, oporavak i grupno pisanje |
| S06 | Dizajnerski sustav i UX |
| S07 | Poslovni tokovi, izvori, mentorstvo i rubrike |
| S08 | Arhitektura i neovisni inženjerski pregled |
| S09 | Privatnost, sigurnost i institucionalne kontrole |
| S10 | Sistemski testovi i referentni dokumenti |
| S11 | Vizualni QA, pristupačnost i stvarni uređaji |
| S12 | Replay, povijest i rekonstrukcija |

## 33.2. Podjela serverskih odgovornosti

| Domena | Odgovornost |
|---|---|
| Identitet i ovlasti | S04 |
| API ugovori | S04 |
| Revizije i trajnost | S05 |
| Grupna sinkronizacija | S05 |
| Model akademskog dokumenta | S03 uz S04 |
| Tehnički izvoz | S04 uz S03 |
| Replay ugovori | S12 uz S05 |
| Mentorstvo | S07 uz S04 |
| Neovisna potvrda | S08/S09 |

Svaki konkretan razvojni posao ima jednog odgovornog implementatora.

## 33.3. Pravila paralelnog razvoja

- Jedan aktivni vlasnik istog kritičnog modula.
- Jedna koordinirana promjena kanonskog dokumenta.
- Jedna koordinirana promjena lokalnog dnevnika.
- Jedna koordinirana promjena evidence-session.ts.
- Jedna koordinirana promjena glavnog Replay kontrolera.
- Najviše dva PR-a po odobrenom integracijskom valu.
- Ugovor i serverska podrška prije ovisnog klijenta.
- Neovisan pregled kritičnih promjena.
- Provjera točnog SHA prije spajanja.
- Bez integriranja u neispravnu bazu.
- Bez zaobilaženja postojećih pravila.
- Preloader posljednji kada izdanje zahtijeva usklađivanje.

Broj aktivnih sesija nije pokazatelj razvojne učinkovitosti.

---

# 34. Raspodjela razvojnog kapaciteta

## 34.1. Do 15.01.2027.

| Područje | Udio |
|---|---:|
| Pouzdanost i ugovori | 25 % |
| Preostali nužni zahtjevi probe | 20 % |
| Editor i kompatibilnost | 15 % |
| Replay i evidencija | 15 % |
| Sistemske provjere i integracija | 15 % |
| Sigurnost i institucionalna spremnost | 10 % |
| UKUPNO | 100 % |

## 34.2. Od 16.01. do 22.02.2027.

| Područje | Udio |
|---|---:|
| Akademski editor i izvori | 27 % |
| Replay i akademski kontekst | 23 % |
| Premium sučelje i mobilno iskustvo | 18 % |
| Mentorstvo | 9 % |
| Istodobno pisanje i skaliranje | 8 % |
| Sistemske provjere i izvoz | 8 % |
| Institucionalna spremnost | 7 % |
| UKUPNO | 100 % |

Raspodjela je prijedlog prioriteta kapaciteta.

Sigurnost, privatnost, pristupačnost i pouzdanost obvezni su
kriteriji svih područja.

---

# 35. Pravila razvoja i Definition of Done

## 35.1. Obvezna pravila za razvojne agente

Prije rada:

1. Pročitati aktualna organizacijska pravila.
2. Pronaći izvorni zadatak.
3. Provjeriti postojeću implementaciju.
4. Provjeriti postojeće PR-ove.
5. Provjeriti razvojne ovisnosti.
6. Potvrditi dopuštene datoteke.
7. Utvrditi način testiranja.
8. Identificirati kriterije prihvata.

Tijekom rada:

- Ne prepisivati postojeću kvalitetnu implementaciju bez razloga.
- Ne mijenjati nepovezana područja.
- Ne uvoditi nepotrebne ovisnosti.
- Ne oslabljivati provjere.
- Ne uklanjati neuspješne testove radi zelenog CI-ja.
- Ne stvarati dvostruke poslovne modele.
- Ne mijenjati povijesne predaje.
- Ne koristiti stvarne studentske podatke.
- Ne proširivati obradu podataka bez odobrenja.
- Ne mijenjati opseg proizvoda bez odluke vlasnika.
- Ne spajati samostalno protivno organizacijskim pravilima.

## 35.2. Standard razvojnog naloga

Task:
Naziv:
Izvorni zahtjev:
Paket:
Prioritet:
Rizik:
Repozitorij:
Grana:
Početni SHA:
Vlasnik:
Neovisni pregled:

Postojeće stanje:
Postojeći kod:
Postojeći PR:
Postojeći test:
Dokazani nedostatak:

Cilj:
Vrijednost korisniku:
Očekivano ponašanje:

Dopuštene izmjene:
Izvan opsega:
Ovisnosti:

Kriteriji prihvata:
Potrebni testovi:
Kompatibilnost:
Privatnost:
Pristupačnost:
Replay:
Izvoz:

Rezultat:
Završni SHA:
PR:
CI:
Neovisni pregled:
Staging:
Dokaz:
Ograničenja:
Odluka:

## 35.3. Statusi razvoja

REGISTRIRANO
→ INVENTURIRANO
→ SPECIFICIRANO
→ SPREMNO
→ U RAZVOJU
→ IMPLEMENTIRANO
→ TESTIRANO
→ PREGLEDANO
→ SPOJENO
→ INTEGRACIJSKI POTVRĐENO
→ STAGING POTVRĐENO GDJE JE POTREBNO
→ PRIHVAĆENO.

Dodatni statusi:

- BLOCKED
- PARTIAL
- DEFERRED
- REPLACED
- NOT_APPLICABLE
- REOPENED

MERGED nije isto što i ACCEPTED.

## 35.4. Definition of Done

Svaki zadatak mora zadovoljiti primjenjive kriterije:

- [ ] Pregledana postojeća implementacija.
- [ ] Nema nepotrebnog dupliciranja.
- [ ] Ispunjen izvorni zahtjev.
- [ ] Stvarno korisničko sučelje.
- [ ] Stvarna poslužiteljska integracija gdje je potrebna.
- [ ] Očuvanje podataka nakon ponovnog otvaranja.
- [ ] Nema poznate regresije spremanja.
- [ ] Nema poznate regresije kompatibilnosti.
- [ ] Tipkovnica.
- [ ] Minimalna podržana širina.
- [ ] Pristupačnost.
- [ ] Privatnost.
- [ ] Automatizirani test.
- [ ] CI.
- [ ] Neovisni pregled kada je obvezan.
- [ ] Replay podržanih promjena.
- [ ] Odgovarajući izvoz.
- [ ] Dokumentirana ograničenja.
- [ ] Izvršni dokaz.
- [ ] Potvrda staginga kada je potrebna.
- [ ] Vlasnički prihvat prema pravilima.

---

# 36. Mjerenje napretka i uspjeha

Ne koristiti jedan ukupni postotak dovršenosti proizvoda.

## 36.1. KPI-1 — Registarski napredak

193 / 1325 = 14,57 %.

Služi upravljanju popisom funkcionalnosti.

## 36.2. KPI-2 — Obuhvat evidentiranih temelja

636 / 1325 = 48,00 %.

Pokazuje broj stavki izvan otvorenog reda ili s evidentiranom
djelomičnom implementacijom.

Ne pokazuje dubinu kvalitete niti produkcijsku spremnost.

## 36.3. KPI-3 — Izvršni prihvat

| Pokazatelj | Rezultat referentne revizije |
|---|---:|
| VS-1 | 13/13 |
| Glavni sistemski scenariji | 5/5 |
| Četiri vrijednosti nakon restarta | 4/4 |
| Testirane integracijske glave | 3/3 |
| Zaštićene razvojne grane | 2/2 |

## 36.4. KPI-4 — Spremnost za probu

Izračunavati zasebno iz:

- V1.
- V2.
- A01–A10.
- Točnih 40 nužnih stavki.
- Potrebnih institucionalnih uvjeta.
- Otvorenih blokirajućih problema.

Nije dopušteno proizvoljno procjenjivati postotak prije pojedinačne
klasifikacije nužnih stavki.

## 36.5. KPI-5 — Vrijednost korisnicima

Predloženi studentski ciljevi:

| Pokazatelj | Cilj |
|---|---:|
| Samostalna prijava | 95 % |
| Samostalno započinjanje rada | 95 % |
| Ponovno otvaranje | 95 % |
| Umetanje prvog citata | 90 % |
| Samostalna predaja | 95 % |
| Razumijevanje spremanja | 95 % |
| Razumijevanje evidencije | 90 % |
| Želja za ponovnim korištenjem | 80 % |

Predloženi nastavnički ciljevi:

| Pokazatelj | Cilj |
|---|---:|
| Pronalaženje predaje | 95 % |
| Samostalno komentiranje | 95 % |
| Pronalaženje dorade | 90 % |
| Otvaranje povijesti odlomka | 90 % |
| Razumijevanje ograničenja Replaya | 90 % |

Dodatno mjeriti smanjenje vremena pregleda dorade.

Kod malog broja sudionika prikazivati i apsolutne brojeve.

## 36.6. Tehnički kriteriji prihvata

- Poznati gubitak potvrđeno sačuvanog rada: 0.
- Poznata tiha prepisivanja: 0.
- Pogrešno predane revizije: 0.
- Otvorene P0 greške u obveznom opsegu: 0.
- A01–A10: 10/10.
- Potvrđene nužne stavke: 40/40.
- Kritične prepreke pristupačnosti: 0.
- Nepotpuna evidencija predstavljena kao potpuna: 0.
- Vjernost potpune podržane evidencije na prihvatnom skupu: 100 %.
- Povrat sintetičke sigurnosne kopije: obvezan.
- Kritične promjene bez potrebnog pregleda: 0.

---

# 37. Registar rizika i vlasničkih odluka

## 37.1. Glavni rizici

| ID | Rizik | Vlasnik | Prioritet |
|---|---|---|---|
| RSK-01 | Gubitak rada | S03/S05 | P0 |
| RSK-02 | Neistinito spremanje | S03/S04 | P0 |
| RSK-03 | Pogrešna predana revizija | S04/S10 | P0 |
| RSK-04 | Pogrešan identitet | S04/S09 | P0 |
| RSK-05 | V4/V5 kompatibilnost | S03/S08 | P0 |
| RSK-06 | Netočna rekonstrukcija | S12 | P0 |
| RSK-07 | Nepotpuna evidencija kao potpuna | S12/S09 | P0 |
| RSK-08 | Neusklađeni ugovori | S04/S08 | P0 |
| RSK-09 | Neusklađene verzije | S01/S10 | P0 |
| RSK-10 | Prevelik broj paralelnih izmjena | S01 | P1 |
| RSK-11 | Dupliciran razvoj | S08 | P1 |
| RSK-12 | Nepovezane implementacije | S07 | P1 |
| RSK-13 | Složeno sučelje | S06 | P1 |
| RSK-14 | Neujednačen izvoz | S04/S10 | P1 |
| RSK-15 | Rast grupne pohrane | S05 | P1 |
| RSK-16 | Nedovoljna mobilna provjera | S11 | P1 |
| RSK-17 | Neusklađena kritičnost PR-a | S08/S09 | P1 |
| RSK-18 | Zastarjeli izvršni dokaz | S01 | P0 za prihvat |
| RSK-19 | Institucionalna odobrenja | Daniel/S09 | P0 za stvarne podatke |
| RSK-20 | Nedostatak zamjenika | Daniel | P1 |
| RSK-21 | Dodatni proizvodi usporavaju pilot | S01 | P1 |
| RSK-22 | Pogrešno mjerenje dovršenosti | S01 | P1 |

Rizik nije automatski potvrđena programska pogreška.

## 37.2. Evidentirane vlasničke odluke

| Oznaka | Odluka | Rok |
|---|---|---|
| C16 | Pravno mišljenje i neovisna sigurnosna provjera | 15.01.2027. |
| C23 | Operativni zamjenik | 15.01.2027. |
| C17 | Poslovna organizacija | 22.02.2027. |
| C1/C11 | Odgovor Srca | Nakon primitka |
| NF-6 | Rok čuvanja ključa pečaćene poruke | 22.02.2027. |
| D3 | Produkcijski računi i tajne | 22.02.2027. |
| D7 | DPIA i odgovarajuća odobrenja | 22.02.2027. |
| P-2/P-3/P-4 | Dopune temeljnih pravila | Prema odluci |

## 37.3. Dodatne odluke za potvrdu

- [ ] Fakultetski profil prve probe.
- [ ] Obveznost desktop aplikacija.
- [ ] Podržani preglednici.
- [ ] Referentni akademski dokumenti.
- [ ] Konačni vizualni prikaz editora.
- [ ] Konačni vizualni prikaz Replaya.
- [ ] Opseg tehničkog pisanja.
- [ ] Opseg grupnog rada.
- [ ] Pragovi oporavka nakon mjerenja.
- [ ] Uvjeti prelaska u komercijalni pilot.

Ne otvarati ponovno već donesenu vlasničku odluku bez stvarnog
razloga ili proturječja.

---

# 38. F11 — Razvoj nakon pilota

## 38.1. Prvih 30 dana

- Analiza stvarnih prepreka studenata.
- Analiza stvarnih prepreka nastavnika.
- Poboljšanje citiranja.
- Uklanjanje razloga za odlazak u druge aplikacije.
- Mobilni popravci.
- Poboljšanje mentorskog pregleda.
- Pojednostavljivanje Replaya.
- Dovršavanje odobrenih pilot-funkcionalnosti.
- Proširenje regresijskih testova.

## 38.2. Od 30 do 90 dana

- Dodatni fakultetski predlošci.
- Napredno upravljanje izvorima.
- Odobrene stručne statistike.
- Tehničke mogućnosti.
- Naprednija priprema obrane.
- Istodobno pisanje nakon IP-19.
- Proširena institucionalna administracija.
- Priprema druge ustanove.

## 38.3. Od 90 do 180 dana

- Komercijalni model.
- Institucionalni ugovorni paketi.
- Razvoj podrške.
- Dugoročna arhiva.
- Dodatne ustanove.
- Dodatni jezici.
- Proširena interoperabilnost.
- Samostalni dodatni proizvodi prema odobrenju.
- Mjerenje održivosti infrastrukturnih troškova.

## 38.4. Komercijalizacija

Prije određivanja konačnog modela cijena utvrditi:

- Stvarni trošak po korisniku.
- Pohranu po akademskom radu.
- Trošak dugih povijesti.
- Trošak istodobnog pisanja.
- Trošak podrške.
- Vrijeme uvođenja ustanove.
- Vrijednost uštede nastavničkog vremena.
- Zahtjeve za integracijama.
- Opseg potrebnog održavanja.

Komercijalizaciju temeljiti na potvrđenoj vrijednosti proizvoda,
ne na broju implementiranih funkcionalnosti.

---

# 39. Operativni razvojni red

Ovaj popis zamjenjuje prethodnih 25 poslova Master plana 4.0.

Već izvršene inventure ne otvarati kao novi razvoj.

| Red | Posao | Vlasnik | Prioritet |
|---:|---|---|---|
| 01 | Formalno evidentirati V1 | S01 | P0 |
| 02 | Dovršiti formalni postupak V2 | S01/S08 | P0 |
| 03 | Povezati 40 nužnih stavki s dokazima | S01/S10 | P0 |
| 04 | Uskladiti lokalni red s registrom | S01 | P0 |
| 05 | Potvrditi V5 dostupnost novih radova | S03/S04 | P0 |
| 06 | OS-1 odbijeno slanje | S03/S05 | P0 |
| 07 | Nepotvrđene promjene pri predaji | S04/S10 | P0 |
| 08 | A07 pozadinska potvrda | S05/S10 | P0 |
| 09 | A09 institucionalna izolacija | S09/S10 | P0 |
| 10 | A10 odjava i lokalna privatnost | S05/S10 | P0 |
| 11 | FAK-14-SRV identitet računa | S04/S09 | P0 |
| 12 | Očuvanje rada nakon promjene nositelja | S05/S09 | P0 |
| 13 | R-194 i R-203 neispravna evidencija | S12 | P0 |
| 14 | R-73 i R-61 vjernost Replaya | S12 | P0 |
| 15 | Dosljednost poruka predaje | S02/S07 | P1 |
| 16 | SRV #2150 i WEB #3701 | S04/S08 | P1 |
| 17 | WEB #3845 | S04 | P1 |
| 18 | Komentari i prijedlozi izmjena | S03/S07 | P1 |
| 19 | Integracija #3777 | S03/S08 | P1 |
| 20 | Razriješiti 8 nejasnih zadataka | S10/S11 | P1 |
| 21 | Stabilizacija Lekte | S04/S07 | P1 |
| 22 | Vizualne CI provjere | S11 | P1 |
| 23 | Profesionalno akademsko citiranje | S03/S07 | P1 |
| 24 | DOCX i PDF referentnog rada | S04/S10 | P1 |
| 25 | Mobilni studentski tok | S02/S11 | P1 |
| 26 | Pregled izmjena od zadnjeg čitanja | S07 | P1 |
| 27 | Dovršavanje R1–R3 | S12 | P1 |
| 28 | IP-7 i IP-17 | S05 | P1 |
| 29 | Povrat sintetičkih podataka | S05/S09 | P0 za pilot |
| 30 | Generalna proba A01–A10 | S10/S01 | P0 |

Ovo je razvojni red prioritetnih provjera i dovršavanja.

Ne znači da svih 30 poslova zahtijeva novu implementaciju.

Službeni popis nužnih stavki ima prednost pri konačnom
raspoređivanju rada.

## 39.1. Osam nejasnih stavki

| ID | Funkcionalnost | Vlasnik |
|---|---|---|
| TEH-167 | Rad nakon promjene računa | S05/S09 |
| OC-1 | Demonstracijska rubrika | S10 |
| OC-89 | Pristupačno ocjenjivanje | S11 |
| OC-253 | Granice ovlasti asistenta | S09 |
| ED-STUD-MOB-RED-STANJA | Mobilno spremanje | S11 |
| ED-STUD-MANJE-KONTROLA | Smanjenje kontrola | S06 |
| ED-STUD-KONTROLE-IMENA | Imena i dodirne površine | S11 |
| IDE-P6 | Povećanje na 200 % | S11 |

Cilj: NEJASNO 8 → 0.

Svaka stavka mora dobiti stvarno stanje uz dokaz.

## 39.2. Pravilo za svaku buduću razvojnu odluku

Prije otvaranja novog posla odgovoriti:

1. Postoji li već odgovarajuća implementacija?
2. Postoji li otvoreni PR?
3. Nedostaje li kod ili dokaz?
4. Koji korisnički problem rješavamo?
5. Olakšava li pisanje studentu?
6. Olakšava li pregled nastavniku?
7. Čuva li postojeće dokumente?
8. Može li ugroziti spremanje?
9. Može li pogrešno prikazati povijest?
10. Radi li na podržanim uređajima?
11. Je li obrada podataka opravdana?
12. Kako dokazujemo završetak?
13. Je li važnije od nedovršenih temeljnih funkcionalnosti?

---

# 40. Konačni kriterij uspjeha

## 40.1. Kontrolna točka A — Student vjeruje Ducturi

Student može pisati, spremati, prekinuti rad, nastaviti,
oporaviti sadržaj i razumjeti stanje dokumenta.

Trenutačno stanje:

Osnovni izvršni temelji potvrđeni.
Prošireni oporavak i rubni scenariji ostaju otvoreni.

## 40.2. Kontrolna točka B — Potpuni akademski rad

Student izrađuje cjelovit seminarski, završni ili diplomski rad
u Ducturi.

Koristi akademski predložak, poglavlja, izvore, bibliografiju,
tablice, slike, formule prema disciplini, fusnote i reference.

Predaje dokument i preuzima kvalitetan DOCX i PDF.

Trenutačno stanje:

Značajni implementacijski temelji postoje.
Potpuni prihvat referentnih radova još nije potvrđen.

## 40.3. Kontrolna točka C — Nastavnik štedi vrijeme

Nastavnik odmah pronalazi što zahtijeva njegov pregled, nastavlja
prethodno čitanje i pregledava samo relevantne novosti i dorade.

Trenutačno stanje:

Osnovni mentorski tok postoji.
Naprednu učinkovitost treba dokazati korisničkim mjerenjem.

## 40.4. Kontrolna točka D — Replay koji se pamti

Nastavnik odabire odlomak zaključka.

Ductura prikazuje njegova ranija stanja, povezane izvore,
komentare, dorade i predanu verziju.

Student može razumjeti isti proces.

Prikaz jasno razlikuje činjenice, objašnjenja i nepoznato.

Trenutačno stanje:

Vrlo značajan postojeći implementacijski temelj.
Potrebno profesionalno dovršavanje i dokazivanje vjernosti.

## 40.5. Kontrolna točka E — Odgovorna institucionalna uporaba

Ustanova može pouzdano upravljati:

- Korisnicima.
- Akademskim pravilima.
- Predajama.
- Ovlastima.
- Privatnošću.
- Oporavkom.
- Podrškom.
- Vlastitim podacima.
- Preuzimanjem i izlaskom iz sustava.

Trenutačno stanje:

Otvoreno za potpuni institucionalni prihvat.

---

# ZAVRŠNA STRATEŠKA ODLUKA

Ductura ne treba prvenstveno postati veća.

Treba postati pouzdanija, jednostavnija, vizualno dovršenija,
akademski sposobnija i dokazivo kvalitetna.

Razvoj se od ovog trenutka vodi prema stvarnim korisničkim
rezultatima, a ne proizvodnji najvećeg mogućeg broja commitova,
PR-ova ili novih razvojnih zahtjeva.

Glavna vrijednost Ducture jest povezivanje akademskog pisanja,
istraživanja, mentorstva, predaje i razumljive povijesti rada
u jedinstveno radno okruženje.

> Ductura mora biti toliko dobar alat za akademsko pisanje da bi
> ga student želio koristiti i kada ne bi postojala obveza
> evidentiranja nastanka rada.
>
> Replay mora biti toliko vjerodostojan i jednostavan da nastavnik
> može razumjeti razvoj rada bez nagađanja, automatskih presuda
> i nepotrebnog nadzora.

---

# REFERENTNI IZVORI I DOKAZI

## Centralna dokumentacija

- ductura/.github/docs/plan/PLAN.md
- ductura/.github/docs/plan/PLAN-MIGRACIJE.md
- ductura/.github/docs/plan/FAZA3-A01-A10.md
- ductura/.github/docs/plan/PLAN-REPRODUKCIJA-I-EDITOR.md
- ductura/.github/docs/plan/PRIJEDLOZI-2411.md
- ductura/.github/docs/plan/NOVE-FUNKCIJE-2.md
- ductura/.github/docs/plan/reprodukcija-i-editor/registar.jsonl
- ductura/.github/docs/plan/reprodukcija-i-editor/ISTODOBNO-PISANJE.md
- ductura/.github/scripts/plan-zadaci.mjs

## Referentni GitHub Actions rezultati

- WEB CI #10268 — run 52527456104.
- SRV CI #6430 — run 52517982773.
- WEB #3845 — run 52515521775.
- WEB #3838 — run 52515655768.
- WEB #3701 — run 52430420305.
- WEB #3843 — run 52514531408.
- WEB #3777 — run 52468086271.
- PRE #90 — run 52210466523.

## Lokalni revizijski izvještaji

- EXECUTION REPORT 001.
- EXECUTION REPORT 002.
- EXECUTION REPORT 003.
- EXECUTION REPORT 004.
- EXECUTION REPORT 004B.
- EXECUTION REPORT 005.
- EXECUTION REPORT 006.
- EXECUTION REPORT 007.

## Lokalni referentni direktorij

lokalni referentni direktorij revizije

## Kontrola verzije dokumenta

| Verzija | Opis |
|---|---|
| 2.0 | Proširena specifikacija proizvoda |
| 3.0 | Prva prilagodba pregledanom kodu |
| 4.0 | Objedinjeni strateški i razvojni plan |
| 5.0 | Plan prilagođen stvarnom registru i izvršnim dokazima |

---
