# Ductura · kanonski plan razvoja

**Verzija 5.0 · jedini izvor za razvoj je `ductura/.github:main/docs/plan/PLAN.md`.**

Na početku i pri nastavku rada pročitaj ovaj plan na aktualnom `main`. Zabilježi puni SHA, dio plana, ID zadatka i dokaz koji treba prikupiti. Priloge čitaj na istoj reviziji. Ako se revizija promijenila, provjeri razliku prije nastavka. Bez pristupa planu ne preuzimaj prioritete iz snimke.

- Za sve postojeće i buduće ekrane svih uloga obvezni su Sky Blue i uzor Moji zadaci (v153, G81–G83). Zajednički izgled i ponašanje u WEB-u i prototipu uređuje [§7 pravila dizajna](DIZAJN-PRAVILA.md#7-popisi-izbornici-i-dijalozi-u-aplikaciji). Posebni planovi ekrana dopunjuju ga samo razlikama. Red provedbe ostaje isti.

Uvod (§1–12) određuje kako primijeniti [razradu Mastera 5.0](RAZRADA-5.0.md) iz PR-a #336. Oznake poglavlja 1–40 u tehničkim prilozima odnose se na razradu. Datirane procjene, statusi i prijedlozi u njoj ostaju referentni presjeci. [Živo stanje](STANJE.md) i dokaze provjeri prije dodjele.

## Planovi po područjima

Svako područje ima jedan plan. Cilj, faze, vrata, odluke i red posla ostaju u ovoj datoteci, a pojedinosti su u planu područja. Stariji dokumenti i [razrada Mastera 5.0](RAZRADA-5.0.md) ostaju dok se ne provjeri da je sve preneseno; ako se s planom područja razlikuju, razliku navedi i ne rješavaj je sam (§12).

| Područje | Plan |
|---:|---|
| 1 | [Editor](podrucja/editor.md) |
| 2 | [Reprodukcija i evidencija](podrucja/reprodukcija-i-evidencija.md) |
| 3 | [Izvori, citiranje i Lekta](podrucja/izvori-citiranje-i-lekta.md) |
| 4 | [Predaja, mentorstvo i ocjenjivanje](podrucja/predaja-mentorstvo-i-ocjenjivanje.md) |
| 5 | [Izgled, mobitel i pristupačnost](podrucja/izgled-mobitel-i-pristupacnost.md) |
| 6 | [Prijava, uloge, ustanove i ISVU](podrucja/prijava-uloge-ustanove-i-isvu.md) |
| 7 | [Sigurnost, privatnost i pravo](podrucja/sigurnost-privatnost-i-pravo.md) |
| 8 | [Poslužitelj, infrastruktura i CI](podrucja/posluzitelj-infrastruktura-i-ci.md) |
| 9 | [Pilot, prodaja, tvrtka i novac](podrucja/pilot-prodaja-i-tvrtka.md) |
| 10 | [Poslije pilota](podrucja/poslije-pilota.md) |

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
