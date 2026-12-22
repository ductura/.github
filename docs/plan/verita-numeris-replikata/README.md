# Verita, Numeris i Replikata: stranica za orkestratora

Verzija 2, 12. 12. 2026. Status: **PRIJEDLOG**. Ništa od ovoga nije posao dok ne uđe u `red.json` kroz `red-uredi.mjs`. Ova stranica je ulaz za orkestratora: odluka, nalozi, redoslijed i što čeka Daniela. Pojedinosti su u datotekama ispod.

| Datoteka | Što je u njoj |
|---|---|
| [PLAN-V2.md](PLAN-V2.md) | Dorađeni plan: postojeće stanje, tokovi, vanjske činjenice, sve stavke s punim prihvatom, zbrojevi, izvori |
| [Razrada_zadataka_v2.xlsx](Razrada_zadataka_v2.xlsx) | Tablica: Pregled (formule), Stavke, Prihvat, Ovisnosti (kritični put), Promjene v1→v2, Preklapanja, Anketa |
| [provjera/1-struktura-plana.md](provjera/1-struktura-plana.md) | Provjera strukture izvornog plana: aritmetika, otisci, nedosljednosti |
| [provjera/2-tablica-zadataka.md](provjera/2-tablica-zadataka.md) | Provjera izvorne tablice: formule, rasponi, što nedostaje |
| [provjera/3-tvrdnje-o-kodu.md](provjera/3-tvrdnje-o-kodu.md) | 28 tvrdnji plana o kodu WEB, SRV i Lekta, provjerenih na stvarnim commitovima |
| [provjera/4-vanjske-cinjenice.md](provjera/4-vanjske-cinjenice.md) | Crossref, RO-Crate, Hrčak i Dabar, srodni alati, pravo; [P] provjereno, [Z] zaključak |

Izvorni plan (v1) imao je 27 stavki i 54–100 osoba-dana. Arhitekturu i otiske provjerili smo i točni su. Mijenjamo provedbu: vlasnike, veličinu PR-a, ulaz kroz `red.json` i stavke koje su nedostajale.

## 1. Odluka u jednoj rečenici

Sva tri modula ulaze u **Ducturu kao jedan proizvod**, svaki iza svoje zastavice (zadano isključeno). **Verita** logika ostaje u **Lekti** i služi oba proizvoda; Ductura je dobiva kroz pin i adapter. **Numeris** i **Replikata** su samo Ductura (SRV i WEB). O zasebnim proizvodima odlučuje se tek nakon dokaza iz probe (P02, P03).

## 2. Zašto v2 (što je v1 propustio)

1. **Nije bilo vlasnika.** Svaka stavka sada ima jednu sesiju vlasnika (§2 zajedničkih pravila) i repo.
2. **Posao je išao kroz Linear.** Kod nas posao dolazi samo iz `red.json`; Linear ostaje trag (Z00).
3. **Uvjet „tek nakon F4” je zastario.** Daniel ga je ukinuo 10. 12. (Z00).
4. **Stavke su bile prevelike za jedan PR** i miješale SRV i WEB. Razbijene su po repou (npr. V01 → V01a/b/c, R03 → R03a/b).
5. **Nedostajale su stavke** za ugovor i 429, pravila NFC i brojeva prije prvog otiska, zastavice po modulu, pravni pregled (TDM, DPIA), izbor kataloga i licence, sigurnosni pregled, ranu probu Verite i održavanje pina Lekte.
6. **Procjene su bile preuske** za kritične PR-ove s neovisnim pregledom. Raspon je sada 66–126 osoba-dana uz rezervu od 20 % izvan zbroja.
7. **Izvori:** U1 se poziva na „Ustav v1.11” preko privatne poveznice (uklonjena). Kanon je Ustav v1.3; U1 se ne smije koristiti kao izvor dok autor ne da javni tekst.

## 3. Nalazi koje je provjera otkrila (stanje koda, 12. 12.)

Ovo je razlog da Verita počinje popravkom veze WEB i SRV, a ne novim sučeljem.

| # | Nalaz | Posljedica | Stavka |
|---|---|---|---|
| 1 | Provjera citata u WEB-u nema aktivnog pozivatelja | Korisnik je danas ne vidi; „postojeći tok” ne radi kraj-do-kraja | V01a, V01c |
| 2 | Test W4 prolazi, a WEB i SRV se razlikuju u četiri točke | Lažna sigurnost: test ne gleda stvarni ugovor | V01c, V02a, V02b |
| 3 | Postoji druga ruta za postojanje izvora | Dva puta do istog odgovora, dva rječnika ishoda | V02b |
| 4 | Ugovor ne opisuje 429 | Klijent ne zna čekati; Crossref ne šalje Retry-After nego x-rate-limit-* | V01b |
| 5 | Povučen rad nađen po naslovu se ne označava | Povlačenje se vidi samo uz DOI | V04a, V04b |
| 6 | Izračun za N06 već postoji, kao i stranica analize u WEB-u | N06 smanjen na 1–2 dana | N06 |
| 7 | Katalog nema najveću duljinu imena stupca | Numeris ne može provjeriti granice bez nje | N01 |
| 8 | Nema pravila NFC i zapisa brojeva prije prvog otiska | Isti tekst s drugim zapisom daje drugi otisak | Z06 |
| 9 | Ocjena sličnosti naslova razlikuje se između Ducture i Lekte | Ista referenca, dva ishoda | V03 |
| 10 | Vanjsko: Crossref limiti promijenjeni 1. 12. 2025.; `select` ne radi na `/works/{doi}`; nepostojeći DOI daje 404; RO-Crate je na 1.3 | Plan v1 se oslanjao na stare podatke | V01b, R01, Z05 |

Sigurnosni dio provjere nije ovdje. Ide samo privatnim kanalom, a u planu ga nosi stavka X01.

## 4. Pravila koja vrijede za svaki nalog iz ovog plana

- Jedan zadatak = jedan PR; grana iz svježeg `origin/main`; u `main` spaja orkestrator uz `ci-ok` na točnom headu.
- **Risk:** stavke označene `critical` (evidencija i trag pisanja, migracije, prava, sigurnost) traže ODOBRENO neovisnog pregleda. `osjetljivo.mjs` evidenciju ne prepoznaje, pa u PR obavezno ide `Risk: critical`.
- Samo sintetički podaci (`.invalid` domena), nikad stvarni radovi ni osobni podaci.
- Tekst sučelja samo kroz `locales/`, na hrvatskom; novi ključ mijenja brojeve u testu skenera.
- Promjena ugovora: povećanje `API_VERSION`, vektor zdravlja, `pnpm contracts:generate` i `pnpm contracts:breaking`.
- Nova tablica: RLS i retci u pgTAP matrici (oba broja: popis i plan).
- Sučelje: axe, tipkovnica, uzak zaslon, ne samo boja, snimke 1440/1250/1050/400; vizual ide Design Studiju.
- Svaki modul iza zastavice (Z07a SRV, Z07b WEB) s testom da isključen modul vraća dosadašnji prikaz.
- Vanjski pozivi samo prema izvorima iz Z05, uz poštivanje limita i bez slanja teksta rada.

## 5. Što orkestrator radi sada

1. **Z00:** upiši stavke ispod u `red.json` kroz `red-uredi.mjs` (vlasnik, repo, Risk, ovisnosti). Iz DAN-1589 i DAN-1590 ukloni „nakon F4”.
2. **Pitaj Daniela** pitanja iz §6. Do odgovora ne pokreći stavke koje o njima ovise (Z04 → V05a, V07, R02; Z05 → V01b, V07).
3. **Pokreni val 3 paralelno** čim su Z01–Z03 zapisane: Z06 i Z07a (Poslužitelj), V01a (ti), X02 (Graditelj); V03 je Lekta i ide uz Daniela. V05a (Lab-editor) čeka još i Z04.
4. **Kritični put prati na lancu Numeris → Replikata** (§7). Verita nije na kritičnom putu, pa je zgodna za punjenje praznih slotova.
5. Brojke napretka uzimaj iz `brojke.mjs`, ne iz ove stranice.

## 6. Otvorena pitanja za Daniela

| Pitanje | Zašto | Blokira |
|---|---|---|
| Pravni pregled: TDM (ZAPSP čl. 187 i 188, Direktiva 2019/790), prijenos izvan EGP-a, DPIA za izvoz manifesta | Vanjski katalozi i izvoz opisa analize | Z04 → V05a, V07, R02 |
| Koje kataloge i uz koje licence (Crossref, Retraction Watch kao lokalni CSV, Hrčak i Dabar preko OAI-PMH) | Trošak, limiti i uvjeti | Z05 → V01b, V07 |
| Upit SRCE-u za Hrčak i Dabar (limiti, dopuštenje) | Prije prvog skupnog poziva | Z05 |
| Rana proba Verite s 2–3 korisnika (P00) | Dokaz vrijednosti prije punog sučelja | P00 |
| Potvrda da F4 više ne vrijedi i za ove stavke | Upisano u Z00 | Z00 |
| Smije li Lekta stavke (V03, V04a, V06, V08c) raditi ista sesija ili Daniel određuje vlasnika | Lekta nije Ductura repo | V03 i dalje |

## 7. Brojke, valovi i nalozi

<!-- generirano: gradi_stranicu.py iz stavke-v2.json; 48 stavki -->

**Zbroj:** 48 stavki, od toga 40 PR-ova; 66 / 83 / 126 osoba-dana (od / najvjerojatnije / do), bez rezerve od 20 %.
- Kritični put (od): 24,5 dana: Z00 → Z01 → Z03 → Z06 → N01 → N02a → N02b → N04 → R02 → R03b → R04 → R05 → R06a → R06b → P01 → P02 → P03
- Kritični put (najvjerojatnije): 31 dana: Z00 → Z01 → Z03 → Z06 → N01 → N02a → N02b → N04 → R02 → R03b → R04 → R05 → R06a → R06b → P01 → P02 → P03
- Kritični put (do): 46 dana: Z00 → Z01 → Z03 → Z06 → N01 → N02a → N02b → N04 → R02 → R03b → R04 → R05 → R06a → R06b → P01 → P02 → P03

### Valovi (po dubini ovisnosti)

Val n smije početi kad su gotovi preduvjeti iz ranijih valova. Ovo je gruba podjela po dubini ovisnosti; PLAN-V2.md §9 daje valove po najranijem početku i poznate sukobe datoteka (V01c i V02a isti adapter; V01b, V02b i V04b iste SRV datoteke), pa te stavke ne daji dvama piscima istodobno. Unutar vala stavke različitih vlasnika idu paralelno; isti vlasnik radi svoje redom.

| Val | Stavke (vlasnik) |
|---|---|
| 0 | Z00 (Orkestrator) |
| 1 | Z01 (Orkestrator) |
| 2 | Z02 (Orkestrator + Daniel), Z03 (Orkestrator), Z04 (Daniel), Z05 (Orkestrator + Daniel) |
| 3 | Z06 (Poslužitelj), Z07a (Poslužitelj), V01a (Orkestrator), V03 (Lekta (Daniel)), V05a (Lab-editor), X02 (Graditelj) |
| 4 | Z07b (Graditelj), V01b (Poslužitelj), V01c (Graditelj), V05b (Lab-editor), N00 (Poslužitelj), N01 (Poslužitelj) |
| 5 | V02a (Graditelj), V02b (Poslužitelj), N02a (Lab-editor), N03 (Graditelj), R01 (Poslužitelj) |
| 6 | V04a (Lekta (Daniel)), V04b (Poslužitelj), N02b (Lab-editor), R03a (Poslužitelj) |
| 7 | V06 (Lekta (Daniel)), N04 (Lab-editor + Design Studio), X01 (Orkestrator (neovisni pregled)) |
| 8 | V07 (Graditelj (funkcija) + Design Studio (vizual)), N05 (Lab-editor), R02 (Graditelj) |
| 9 | V08a (Graditelj), N06 (Graditelj), R03b (Graditelj), P00 (Daniel) |
| 10 | V08b (Graditelj), V08c (Lekta (Daniel)), N07a (Poslužitelj), R04 (Graditelj) |
| 11 | N07b (Graditelj), R05 (Design Studio + Graditelj) |
| 12 | R06a (Poslužitelj) |
| 13 | R06b (Graditelj) |
| 14 | P01 (Graditelj) |
| 15 | P02 (Daniel) |
| 16 | P03 (Daniel) |

### Nalozi spremni za red.json

Svaki redak je jedan zadatak. PR = da znači jedan PR; ne znači odluku ili dokument bez proizvodnog koda. Puni prihvat i kontrolni primjer su u [planu v2](PLAN-V2.md) i u listu Prihvat tablice.

| Oznaka | Naslov | Repo | Vlasnik | Risk | Dana (od/naj/do) | Ovisi o | PR | Prihvat (sažeto) |
|---|---|---|---|---|---|---|---|---|
| Z00 | Upisati plan u red.json i ukloniti uvjet F4 | Ductus (_raspored) | Orkestrator | low | 0,5/0,5/1 | - | ne | Svaka PR stavka ima zapis u red.json (red-uredi.mjs) s vlasnikom, repoom i Risk; F4 uklonjen iz plana i tragova; Linear samo kao trag. |
| Z01 | Razgraničiti postojeće zadatke i nove potrebe | .github (docs/plan) | Orkestrator | low | 1/1/2 | Z00 | da | Kao u v1, bez uvjeta F4. Za drugu rutu provjere postojanja (student.work-sources.existence) zapisano što pokriva. |
| Z02 | Ograničiti zajedničku uporabu Lektine logike (ADR) i pravilo podizanja pina | .github (docs/plan) | Orkestrator + Daniel | low | 1/1,5/2 | Z01 | da | Kao u v1 + zapisano pravilo podizanja pina i mjesto prijevoda (adapter, ne čitač u pinu). |
| Z03 | Dogovoriti što pojedini nalaz dokazuje | .github (docs/plan) | Orkestrator | low | 2/2/3 | Z01 | da | Kao u v1 + rečenica o granici Replikate u tekstu za korisnika. |
| Z04 | Pravni temelj i zaštita podataka (TDM, prijenos izvan EGP-a, DPIA) | .github (docs/plan) | Daniel | standard | 2/3/5 | Z01 | ne | Zapisana odluka: tko je pružatelj usluge i koji članak vrijedi; minimizacija polja upita; generička mailto adresa; upozorenje korisniku prije mrežne provjere; DPIA za Veritu, Numeris (veza broja) i Replikatu (nazivi varijabli u izvozu). Nije pravni savjet agenta. |
| Z05 | Katalozi: licenca, uvjeti i ograničenja poziva | .github (docs/plan) | Orkestrator + Daniel | low | 1/1/2 | Z01 | ne | Potvrđena licenca RW CSV-a (gitlab.com/crossref/retraction-watch-data); zapisani limiti Crossrefa (javni 5/s DOI, 1/s upit, istodobnost 1; polite 10/s, 3/s, 3); upit SRCE-u (hrcak@srce.hr) poslan uz Danielovo odobrenje i odgovor zapisan. |
| Z06 | Pravila otiska: NFC, brojevi i vektori s dijakritikom | SRV | Poslužitelj | standard | 1/1/2 | Z03 | da | Dokumentirano: ulaz se normalizira u NFC prije JCS-a (ili izričito ne, s razlogom); pravila brojeva po RFC 8785 §3.2.2.3 (−0 → 0, granica 1e15). Novi zlatni vektori s dijakritikom u oba oblika daju isti otisak. |
| Z07a | Zastavice po modulu na poslužitelju (zadano isključeno) | SRV | Poslužitelj | standard | 1/1/2 | Z02 | da | Tri zastavice (verita, numeris, replikata), zadano isključene, izvan development okruženja bez iznimke; isključen modul vraća 404 kao danas analiza. |
| Z07b | Zastavice po modulu u WEB-u i test isključenja | WEB | Graditelj | standard | 1/1/2 | Z07a | da | Isključen modul ne prikazuje ništa novo; e2e test isključenja prolazi na dosadašnjem toku. |
| V01a | Karta stvarnog toka provjere citata (nalaz: nije spojeno) | .github (docs/plan) | Orkestrator | low | 0,5/0,5/1 | Z02, Z03 | da | Karta s putanjama (WEB adapteri.ts, verify-existence.ts, bibliography-enrichment.ts; SRV citation-check.ts, work-sources/existence.ts) i popisom četiriju razlika WEB–SRV. |
| V01b | SRV: 429 u ugovoru, Crossrefov 429/503 i 404, x-rate-limit | SRV | Poslužitelj | standard | 1/1,5/2 | V01a, Z05 | da | 429 u ugovoru s Retry-After; Crossrefova ograničenja poštuju se iz x-rate-limit-* zaglavlja s rastućim čekanjem; 404 i not-found razlikovani u testu; nijedan od 403, 422, 429, 503 ni otkazivanje ne postaje potvrda. |
| V01c | WEB: test W4 na stvarnom obliku SRV ugovora | WEB | Graditelj | standard | 1/1/2 | V01a | da | Lažna ruta vraća oblik iz SRV ugovora (vektori iz server/contracts/vectors). Četiri slučaja: 200+not-found ne postaje found; retraction ne nestaje; zatvoren upit ne daje 422→unchecked; candidate se čita. Test pada na trenutnom kodu (dokaz u PR-u) i ostaje u repou. |
| V02a | WEB adapter: prijevod SRV ishoda u Lektin oblik | WEB | Graditelj | standard | 2/2/3 | V01b, V01c | da | V01c zelen; nepoznat oblik odgovora se odbija; nema izravnog poziva Crossrefu iz preglednika; PRILAGODBE.patch nepromijenjen. |
| V02b | Jedan rječnik ishoda za Lektu, citations i work-sources | SRV | Poslužitelj | standard | 1/1,5/2 | V01b | da | Dokumentirana tablica preslikavanja triju rječnika; ugovori upućuju na nju; ništa se ne lomi (contracts:breaking). |
| V03 | Odvojiti identifikator od bibliografskih polja | Lekta | Lekta (Daniel) | standard | 2/3/4 | Z03 | da | Kao u v1. |
| V04a | Lekta: vrste obavijesti (povlačenje, djelomično, zabrinutost, ispravak) | Lekta | Lekta (Daniel) | standard | 1/1,5/2 | V03, V02b | da | Kao u v1 za Lektu; obavijest se čita iz updated-by.type i source, ne iz relation. |
| V04b | SRV: povlačenje po naslovu bez DOI-ja i vrste obavijesti | SRV | Poslužitelj | standard | 1/1,5/2 | V02b | da | Pouzdano povezan kandidat po naslovu nosi obavijest; vrste razlikovane; bez obavijesti ne piše da rad sigurno nije povučen. |
| V05a | WEB: mapa stranica (PDF stranica i tiskana oznaka) | WEB | Lab-editor | standard | 1/2/3 | Z02, Z03, Z04 | da | Razlikuje stranicu PDF-a, tiskanu oznaku, isječak i bilješku; zapisuje koje su stranice čitljive. |
| V05b | WEB: provjera doslovnog navoda nad mapom stranica | WEB | Lab-editor | standard | 2/2/3 | V05a | da | Kao u v1 (točno mjesto, pogrešna stranica pokazuje razliku, sken bez teksta ne daje negativnu tvrdnju; brojke, negacije i minus sačuvani). |
| V06 | Prikazati razlikovna polja uz bibliografiju u Lekti | Lekta | Lekta (Daniel) | standard | 2/3/4 | V04a | da | Kao u v1 + pristupačnost. |
| V07 | Prikazati provjeru uz izvor u Ducturi | WEB | Graditelj (funkcija) + Design Studio (vizual) | standard | 2/3/4 | V02a, V04b, V05b, Z07b, Z04, Z05, X01 | da | Kao u v1 + pristupačnost i snimke na 4 širine; prije mrežne provjere korisnik vidi što izlazi s uređaja. |
| V08a | Zajednički skup od 60 sintetičkih slučajeva | WEB | Graditelj | low | 1/1,5/2 | V06, V07 | da | 60 slučajeva, po 10 za identitet, različita polja, više kandidata, obavijesti, prekide i doslovne navode; očekivanja označena neovisno o kodu. |
| V08b | Izvođač skupa u Ducturi | WEB | Graditelj | low | 1/1/2 | V08a | da | Nula lažnih potvrda; broj neprovjerenih zasebno; trajanje zapisano. |
| V08c | Izvođač skupa u Lekti | Lekta | Lekta (Daniel) | low | 1/1/2 | V08a | da | Kao V08b. |
| N00 | Provjera brojki bez podataka (postotak↔n, p↔t i df) | SRV | Poslužitelj | standard | 2/2/3 | Z03, Z06 | da | Za zadan postotak i n kaže je li postotak ostvariv; za t, df i p kaže jesu li usklađeni; nedovoljno podataka nije nalaz. Nema ocjene osobe. |
| N01 | Granice analize V15 i katalog bez upisanih brojki | SRV | Poslužitelj | standard | 1/1/2 | Z03, Z06 | da | Kao u v1 + katalog vraća sve granice koje WEB koristi. |
| N02a | Model veze broja i rezultata (tip i ugovor) | WEB | Lab-editor | standard | 1/1,5/2 | N01 | da | Veza sadrži identitet mjesta u reviziji, inačicu analize, varijablu, kategoriju, osnovicu i jedinicu. |
| N02b | Označavanje broja u editoru | WEB | Lab-editor | standard | 2/2/3 | N02a, Z07b | da | Kao u v1 (dva ista broja na istom odlomku, preseljenje bez sidra traži novo povezivanje). |
| N03 | Provjeriti nazivnik, jedinicu i zaokruživanje | WEB | Graditelj | standard | 2/3/4 | N01 | da | Kao u v1 + uparivanje po vrijednosti. |
| N04 | Pokazati račun i razliku na mjestu tvrdnje | WEB | Lab-editor + Design Studio | standard | 2/3/4 | N02b, N03 | da | Kao u v1 + pristupačnost i snimke. |
| N05 | Označiti zastarjele rezultate nakon izmjene | WEB | Lab-editor | critical | 2/3/4 | N04 | da | Kao u v1; dokaz da u dnevnik pisanja ništa ne ulazi tiho. |
| N06 | Povezati sredinu, sd i korelaciju s brojem u radu | WEB | Graditelj | standard | 1/1,5/2 | N05 | da | Kao u v1 (1,2,3 → 2 i 1; konstantan niz nema r). |
| N07a | Zaključan skup od 40 brojčanih primjera | SRV | Poslužitelj | low | 1/1/2 | N05, N06 | da | 40 primjera, po 10 za osnovice, prikaz, opisne mjere i korelacije; promjene revizije. |
| N07b | Izvođač neovisne brojčane provjere | WEB | Graditelj | low | 1/1/2 | N07a | da | Kao u v1; test isključenja vraća postojeći tok. |
| R01 | Format opisa analize (zaseban od zahtjeva; RO-Crate 1.3) | SRV | Poslužitelj | standard | 2/2/3 | N01, Z06 | da | Kao u v1 + preslikavanje na RO-Crate 1.3 / Process Run Crate zapisano; nepoznata inačica daje unknown_analysis_version. |
| R02 | Lokalni izvoz opisa i ponovni odabir ulaza | WEB | Graditelj | standard | 2/3/4 | R01, N04, Z04, Z07b | da | Kao u v1. |
| R03a | SRV: ponovni izračun iz opisa s istom inačicom | SRV | Poslužitelj | standard | 2/2/3 | R01 | da | Ista inačica daje isti otisak; stara ili nepoznata inačica bez zamjene novijom; nepoznata skripta se ne pokreće. |
| R03b | WEB: pokretanje ponavljanja u novoj sesiji | WEB | Graditelj | standard | 1/1/2 | R03a, R02, N05 | da | Nova sesija bez prethodnog stanja daje isti otisak. |
| R04 | Objasniti što se promijenilo | WEB | Graditelj | standard | 2/2/3 | R03b | da | Kao u v1. |
| R05 | Čitljiv sažetak za drugog istraživača | WEB | Design Studio + Graditelj | standard | 2/3/4 | R04 | da | Kao u v1 + rečenica o granici + snimke. |
| R06a | 24 paketa za ponavljanje (12 valjanih, 12 izmijenjenih) | SRV | Poslužitelj | low | 1/1/2 | R05, N07b | da | Kao u v1. |
| R06b | Izvođač u dvije čiste sesije (CI) | WEB | Graditelj | low | 1/1,5/2 | R06a | da | 12/12 podudaranja i 12/12 očekivanih razloga; ponovno pokretanje stvarno izvršeno. |
| X01 | Sigurnosni pregled Verite prije uključenja | privatno (sigurnosni-nalazi) | Orkestrator (neovisni pregled) | critical | 1/1/2 | V02a, V04b | ne | Pregled obavljen; nalazi (ako ih ima) zapisani privatno i riješeni prije V07. |
| X02 | Održavanje Lekta pina u WEB-u | WEB | Graditelj | standard | 1/1/2 | Z02 | da | Skripta ili CI provjera javlja kad Lekta master promijeni datoteku iz pina; postupak podizanja zapisan (Z02). |
| P00 | Rana mala proba Verite (2–3 korisnika) | proizvod | Daniel | low | 1/1/2 | V07 | ne | Zbirni ishodi bez sadržaja radova; čitaju li ljudi rezultat kao presudu. |
| P01 | Isprobati tri cjeline na jednom radu | WEB + SRV (stog) | Graditelj | standard | 2/3/4 | V08b, R06b | ne | Kao u v1. |
| P02 | Izmjeriti korist od svakog modula | proizvod | Daniel | low | 2/3/4 | P01, P00 | ne | Kao u v1. |
| P03 | Odlučiti što zaslužuje samostalan proizvod | proizvod | Daniel | low | 1/1,5/2 | P02 | ne | Kao u v1 + popis dokaza (potvrđen kupac, zaseban tok, trošak podrške). |

### Opterećenje po vlasniku

Stavka s više vlasnika broji se puni iznos svakom (zato je zbroj veći od ukupnog).

| Vlasnik | Stavki | od | naj | do |
|---|---|---|---|---|
| Graditelj | 16 | 23 | 29,5 | 44 |
| Poslužitelj | 11 | 14 | 15,5 | 25 |
| Lab-editor | 6 | 10 | 13,5 | 19 |
| Daniel | 6 | 8 | 11 | 17 |
| Design Studio | 3 | 6 | 9 | 12 |
| Lekta | 4 | 6 | 8,5 | 12 |
| Orkestrator | 7 | 7 | 7,5 | 13 |
