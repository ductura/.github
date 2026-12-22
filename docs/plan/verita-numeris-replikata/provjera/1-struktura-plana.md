# Izvještaj: plan "Verita, Numeris i Replikata" (MD 558 redaka + PDF 11 str.)

Pročitano u cijelosti: MD (redci 1–558) i svih 11 stranica PDF-a. Hashove iz §5 sam ponovno izračunao (skripta `scratchpad\h.mjs`, Node, vlastiti JCS: ključevi sortirani, SHA-256 nad UTF-8). Sva šest hashova se poklapaju s dokumentom (vidi D.4). Ništa drugo nisam provjeravao u kodu ni na webu.

---
## A. Struktura MD plana

Zaglavlje (r.1–5): "Prijedlog razrade za orkestratora · 12. prosinca 2026. · verzija 1.0". Oznake Z01–P03 "vrijede samo unutar ovog plana", nisu Linear zadaci, rezervacije ni odobrenja; novi rad odvojiti od pilota.

**§1 Što bih odlučio.** Tablica: Verita (Lekta uz bibliografiju + Ductura uz izvor; autor prije predaje; poslije usluga za uredništva/knjižnice), Numeris (Ductura uz statističku analizu; autor empirijskog rada; poslije provjera u Wordu/Excelu), Replikata (Ductura, radnja "Ponovi izračun"; istraživač; poslije preglednik paketa za časopise). Dva ulaza (Lekta i Ductura), bez treće prijave, zajedničkog profila, nove baze ili poslužitelja; nazivi radni, u navigaciji "Provjeri izvore", "Provjeri brojku", "Ponovi izračun". Komercijalno: Verita u postojeću ponudu; Numeris+Replikata testirati kao istraživački dodatak za ustanove; cijena, javni API i ugovori čekaju stvarne korisnike.

**§2 Što već postoji.** Lekta: L3 (stariji prijedlog, "nije izvedeno") vs. L1 (provjera na zahtjev), DAN-18 i G1 (povučeni rad); ne pokretati drugi T98; L2 traži znakove/brojke u tekstu, ne dokazuje matematičku vezu. Verzija Lekte u Ducturi: W1 → commit `272ea0f90c42d4eb30b48f08d725f1b821b3a49d`, 418 datoteka; master Lekte ima drugu reviziju ("razlog za provjeru razlika, ne dokaz kvara"), W2 pravila sinkronizacije. Ductura: W7/W8 već pokrivaju dio DAN-441/DAN-1589; opis putanje u DAN-1589 razlikuje se od koda. Numeris: S5–S11, W9; DAN-1524 zatvoren uz "sedam tadašnjih padova V15", G2 bilježi uspješne lokalne provjere, "to nisu novi rezultati testova"; zastavica zadano isključena, postoji ograničena lokalna iznimka. Replikata: izračun već vraća inačicu, otisak podataka i otisak rezultata; novo je postupak ponovnog sastavljanja ulaza. Opseg: O1 pilot bez novih funkcija; O2 širi servis poslije pilota; Q-11 iz DAN-1591; ZN-0 traži provjeru uvjeta F4. Granice: U1 je pročišćeni radni tekst, formalno zaključavanje nepotvrđeno.

**§3 Prvi postupak za orkestratora.** 4 koraka: (1) usporediti Z01–Z03 s odlukama/DAN-1591, ne otvarati paralelne zapise; (2) karta stvarnog toka DOI/naslov/dopuna (pozivatelj, ulaz, HTTP odgovor, tumačenje, prikaz); (3) V01 kao lokalni test sa stvarnim klijentom i poslužiteljem, lažnim Crossrefom; **prvi paket Z01–Z03+V01 = 6–11 radnih dana**; (4) izlaz = odluka o granici, matrica ishoda, popis razlika. Potpoglavlje "Zašto je V01 prvi": tablica 5 rizika (DOI bez pogotka: HTTP 200 + `not-found` može se pročitati kao `found`; povlačenje: poslužitelj šalje `retraction`, izvorni čitač traži `message.updated-by`; naslov: prijenos šalje `query.bibliographic`, `rows`, `select`, ugovor očekuje odvojena polja; dopuna: ugovor vraća `candidate`, čitač traži `message`/`message.items`; limit: 429/503, poštovati Retry-After). Rizik utvrđen čitanjem koda, bez dokaza da korisnik tim putem prolazi. "Preferirana granica": Lekta zadržava svoj pristup, Ductura jednu tipiziranu operaciju sa strukturiranom referencom; ne prenositi neobrađeni odgovor kroz drugi tumač, ne prepravljati ručno preuzete datoteke.

**§4 Tri korisnička postupka.**
- *Verita*: najprije lokalna upozorenja, pa izbor mrežne provjere uz prikaz koji podaci odlaze; usporedni prikaz polja; tablica 5 osi (identifikator, podaci o izdanju, naknadna obavijest, doslovni navod, obuhvat) s "granicom zaključka". Uvijek "Što je provjereno" / "Što još mogu provjeriti". Domaće publikacije: ručni pregled Hrčka, Dabra ili izdavača. Mogući idući korak DataCite (samo Findable) [X3].
- *Numeris*: označi vrijednost u verziji rada, odabir kategorije i nazivnika, prikaz brojnika/nazivnika/izostavljenih; prva isporuka samo povezani broj i poznati stupci; ograničenja V15 (500 redaka, 12 stupaca, 64 znaka, 131 072 B; `null`; kategorije skraćene nakon 50); udio među valjanima = pojavljivanja/`n`, udio u svim redcima = nazivnik `rowCount`; sirovi cjelobrojni brojači, jedno zaokruživanje, polovice naviše; sredina, uzoračka devijacija, Pearson tek kad ih verzija podržava; veza samo u sesiji u prvom prototipu; ne upisivati u evidenciju pisanja.
- *Replikata*: "Spremi opis analize", nova sesija, odvojeno pribavljanje skupa, provjera inačice/ulaza/varijabli, tek onda izvršenje i usporedba. Minimalni opis v1 (shema, naziv i inačica analize, poredak varijabli, shema ulaza, pravila izostavljanja/prikaza, otisak podataka, otisak rezultata, opcionalna oznaka vrijednosti); ne dodavati polja u V15 zahtjev. Tablica 6 uvjeta→ishod (npr. "Izračun je ponovljen s istim rezultatom."). V1 ne izvodi korisnički kod; kasnije eventualno RO-Crate 1.2 [X5–X6].

**§5 Zajednički primjer.** Anketa: tiskana str. 7 = PDF str. 9 (dvije nenumerirane); "Šest od osam valjanih…"; student piše 60 %. Tri koraka (Verita str. mapiranje; Numeris 6/8=75 %, 6/10=60 %, 15 postotnih bodova; Replikata 5/8=62,5 %, obrnuti redoslijed mijenja ulazni otisak). JSON ulaz (10 redaka, 2 `null`), JSON očekivani rezultat, tablica 3 inačice × dva SHA-256 (JCS, RFC 8785 [X4]); napomene da otisak ne jamči autorstvo i može otkriti informaciju o malom skupu.

**§6 Zajednička pravila.** Tablica 9 pravila: što se dijeli; jedinica provjere (navod/brojka/pokretanje + revizija, obuhvat, pravilo, snimka ili otisak, vrijeme, razlog); kad je rezultat ponovljiv (živi katalog = nova provjera); tko vidi (autor; mentor/izvoz zasebna odluka); što se šalje (minimalna polja, pregledati i zapisnike poslužitelja); čuvanje (lokalno privremeno, bez zbirke PDF-ova); isključenje (povratak na dosadašnji prikaz); korisnički prikaz (tipkovnica, čitač zaslona, uski zaslon, ne samo bojom); izvan opsega (autorstvo, rangiranje, ocjenjivanje, namjera, treniranje, prepravljanje, automatska vanjska pohrana, kombinirani postotak pouzdanosti).

**§7 Redoslijed i procjena.** Prvo Z01–Z03+V01, pa jedna referenca kroz tok, pa jedan postotak + ponavljanje frekvencija; sredina/korelacija poslije. Tablica: Odluke 3 st. 4–7; Verita 8 st. 17–32; Numeris 7 st. 15–28; Replikata 6 st. 13–23; Odluka o širenju 3 st. 5–10; **Ukupno 27 st. 54–100 dana**. Isključeno: čekanje prava, vanjske recenzije, odobrenja, dostupnost korisnika, produkcija, infrastruktura; "nije ponuda ni procjena na temelju izmjerene brzine tima".

**§8 Povezivanje s Linearom** (statusi 12. 12. 2026.): DAN-18 Done (T98, PR #309) → V03, V04, V06, V08; DAN-406 Backlog → V01, V02; DAN-459 Backlog → V07; DAN-441 Backlog → V05, V07, V08; DAN-1579 Backlog (ZN-0) → Z01–Z03; DAN-1589 Backlog (ZN-10) → V05; DAN-1590 Backlog (ZN-11) → V01, V02, V04, V07, V08; DAN-1591 Backlog (ZN-12) → Z01, Z02; DAN-1524 Done (INT-34) → N01–N07, R01–R06; DAN-1540 i DAN-1558 Backlog → R01, R05.

**§9 Radne stavke.** Predložak opisa (razlog, ulaz, granica, koraci, prihvat, negativna provjera, veza; nepotvrđeno = NEPROVJERENO). Svaka stavka ima polja: područje/uloga, preduvjeti, postojeći trag, prihvat, kontrolni primjer, planski rad.

| Šifra | Naziv | Područje/uloga | Preduvjeti | Dani | Prihvat (sažetak) |
|---|---|---|---|---|---|
| Z01 | Razgraničiti postojeće zadatke i nove potrebe | Ductus · Analiza proizvoda | – | 1–2 | za svaku razliku postojeći zadatak ili obrazložen prijedlog; ne udvostručavati R1, R2, V15 |
| Z02 | Ograničiti zajedničku uporabu Lektine logike | Ductus · Arhitektura i vlasnik | Z01 | 1–2 | dva puta (utvrđena verzija / moguće izdvajanje); poznato tko mijenja izvornik i kako se utvrđuje odstupanje; bez novog repozitorija |
| Z03 | Dogovoriti što nalaz dokazuje | Ductus · Domena i privatnost | Z01 | 2–3 | tri primjera razdvajaju nesklad, nedostatak podataka i tehnički prekid; nema zbirne ocjene osobe |
| V01 | Dokazati kako se klijent i poslužitelj sporazumijevaju | WEB+SRV · Integracija i QA | Z02, Z03 | 2–4 | 200+`not-found` ostaje bez pogotka; `candidate=null` bez dopune; 403/422/429/503/otkazivanje nikad potvrda |
| V02 | Jedan način čitanja rezultata | WEB+SRV · API i sučelje | V01 | 2–4 | isti scenariji prolaze na sučelju i API-ju; ako već usklađeno, preskočiti zahvat; nema izravnog Crossref poziva iz preglednika |
| V03 | Odvojiti identifikator od bibliografskih polja | Lekta · Bibliografska pravila | Z03 | 2–4 | postojeći DOI s drugim naslovom ne potvrđuje navod; Č i ć se ne stapaju |
| V04 | Povlačenje, izostanak zapisa, prekid | Lekta i Ductura zasebno · Domena i QA | V02, V03 | 2–3 | bez obavijesti ne piše "sigurno nije povučen"; stari nalaz ne prelazi na uređeni navod |
| V05 | Mjesto doslovnog navoda u izvoru | WEB · Obrada izvora | Z02, Z03 | 3–5 | usporediti R2 s judgeQuote/checkQuote; sken bez teksta nema konačnu negaciju; sačuvati brojke, negacije, minus |
| V06 | Razlikovna polja uz bibliografiju u Lekti | Lekta · Sučelje | V03, V04 | 2–4 | bez odluke korisnika ništa ne izlazi s uređaja; DOCX ostaje neizmijenjen |
| V07 | Provjera uz izvor u Ducturi | WEB · Sučelje | V04, V05 | 2–4 | ishod stare revizije ne prikazuje se na novoj; nema nove vidljivosti nastavniku |
| V08 | Obje aplikacije na istom skupu | Oba projekta · Neovisna provjera | V06, V07 | 2–4 | ≥60 sintetičkih (6×10); nula lažnih potvrda; izvijestiti neprovjerene |
| N01 | Granice analize V15 | SRV · Domena i QA | Z03 | 1–2 | 10 redaka: 8 odgovora, 2 praznine, 6 Da; nepostojeća verzija odbijena; isključena usluga ostaje isključena |
| N02 | Povezati broj s rezultatom | WEB · Editor i domena | N01 | 3–5 | dva ista broja u odlomku → dvije različite vrijednosti; preseljenje bez sidra traži novo povezivanje |
| N03 | Nazivnik, jedinica, zaokruživanje | Ductura · Numerička pravila | N01 | 2–4 | 6/8=75 %, 6/10=60 %, 2/3→66,7 %; nula u nazivniku/nepoznata jedinica/skupina "ostalo" bez broja |
| N04 | Račun i razlika na mjestu tvrdnje | WEB · Sučelje | N02, N03 | 2–4 | 60 % uz valjane pokazuje 75 % i razliku 15 p.b. |
| N05 | Označiti zastarjele rezultate | WEB · Stanje dokumenta | N04 | 2–4 | izmjena podatka/osnovice uklanja potvrdu; nema tihog upisa u dnevnik pisanja |
| N06 | Sredina i korelacija | Ductura · Statistika i sučelje | N05 | 3–5 | (1,2,3): sredina 2, SD 1; proporcionalni nizovi r=1; konstantan niz bez r; nedovoljno parova nije nula; bez p-vrijednosti/pondera |
| N07 | Neovisna brojčana provjera | Ductura · Neovisna provjera | N05, N06 | 2–4 | ≥40 primjera (4×10), očekivanja izračunata odvojeno; promjena brojača mora promijeniti nalaz |
| R01 | Zapis za ponavljanje analize | Ductus · Arhitektura i privatnost | N01, Z03 | 2–3 | manifest: verzija sheme, identitet/verzija analize, uređene varijable, definicija izračuna, otisci, uvjeti; samo nužni podaci |
| R02 | Lokalni opis i ponovni odabir ulaza | WEB · Sučelje i podaci | R01, N04 | 2–4 | opis bez redaka, PDF-a, citata, identifikatora osobe, putanja, tajni; izvoz samo na izričit zahtjev |
| R03 | Ponoviti postupak u novoj sesiji | Ductura · Izvršavanje i API | R02, N05 | 3–5 | nova sesija na lokalnom stogu daje isti otisak rezultata; bez mrežne rute/stare verzije nema ponavljanja; makro/skripta se ne pokreće |
| R04 | Objasniti što se promijenilo | Ductura · Domena i sučelje | R03 | 2–3 | četiri usporedbe (ulaz, verzija, izlaz, tvrdnja); drugi redoslijed redaka = drukčiji ulaz |
| R05 | Čitljiv sažetak za drugog istraživača | Ductura · Dizajn izvještaja | R04 | 2–4 | sažetak iz istih činjenica kao prikaz; bez nove uloge/poveznice za dijeljenje |
| R06 | Ponoviti primjere u čistom okruženju | Ductura · Neovisna provjera | R05, N07 | 2–4 | 12 valjanih (4 po metodi) + 12 izmijenjenih, dvije čiste sesije; 12/12 podudaranja, 12/12 očekivanih razloga |
| P01 | Isprobati tri cjeline na jednom radu | Ductura · Proizvod i QA | V08, N07, R06 | 2–4 | student dovršava bez nove prijave; prekid modula ne onemogućuje pisanje/predaju; drugi korisnik/rad/ustanova |
| P02 | Izmjeriti korist svakog modula | Proizvod · Istraživanje korisnika | P01 | 2–4 | 6 korisnika, zamijenjen redoslijed ručno/potpomognuto; zbirni ishodi bez sadržaja radova |
| P03 | Što zaslužuje samostalan proizvod | Proizvod · Vlasnik proizvoda | P02 | 1–2 | zasebna odluka po cjelini (zadržati/proširiti/odvojiti); bez kupca, toka i troška podrške zadržati modul |

Redoslijed ovisnosti: Z01 → Z02, Z03 → V01 → V02 → (V03 uz Z03) → V04 → V06 / V05 → V07 → V08; Z03 → N01 → N02, N03 → N04 → N05 → N06 → N07; N01+Z03 → R01 → R02 (+N04) → R03 (+N05) → R04 → R05 → R06 (+N07); V08+N07+R06 → P01 → P02 → P03.

**§10 Kada razmotriti odvajanje.** Provjera koristi (6 korisnika, 3 ručno/3 uz modul, ≥5/6 samostalno dovrši i ispravno objasni, cilj ≥25 % niže medijalno vrijeme uz jednaku ili bolju točnost, bez zaključaka o tržištu). Pragovi: Verita ≥2 neovisna uredništva/izdavača plaćaju serijsku provjeru; Numeris ≥2 organizacije, odobreni DOCX/XLSX primjeri; Replikata ≥2 vanjske skupine neovisno ponove izračun, platforma tek uz ugovorenog korisnika i odgovornosti za obradu podataka. Računica prihoda/troška (uključiti podršku, održavanje, prodaju, obradu podataka, povrat razvoja, izgubljeni prihod, bez dvostrukog brojanja kupca). "Što dolazi poslije prve verzije" (izvan 54–100 dana): tablica po modulu (Verita: pokus s desetcima označenih hrvatskih zapisa po vrsti građe, mjeriti i pogrešna povezivanja; preduvjet prava kataloga, limiti, cijena. Numeris: jedna XLSX tablica ↔ jedna ćelija u DOCX; razlikovati upisanu vrijednost, spremljeni rezultat formule i dokazano izračunanu; Replikata: prenosiv opis + dva sintetička paketa). "Granica prve odluke": prihvaćanje smještaja ne određuje raspored; mrežna provjera citata ograničena na razvojni način s lažnim pružateljem identiteta, kontaktom za katalog i studentom demonstracijske ustanove; statistika zasebna lokalna iznimka; pravi studenti i druga okruženja izvan prijedloga; ponovno provjeriti uvjete, uključujući ocjenu učinka na zaštitu podataka (DPIA) kad je plan predviđa.

**§11 Izvori i granice provjere.** Nisu obavljeni testovi aplikacija, provjera produkcije, formalni neovisni pregled ni provjera svih zadataka. 5 repozitorija s commitima (vidi B) i popis D1–X6.

---
## B. Šifre izvora i referenci

**Repo revizije (§11):** Ductus main `d65b9dbd…0bf5805b…` (pun: `d65b9dbdb8336fd70b5afc57845900af08f70bc5`); ductura/.github main `b7647539f8b4d60eabb44e0790e245970080dde1`; Lekta master `562b979c1dbf787aaa5f0210d6278eb0e58e6123`; Institution_front_web_chrome main `4bd37d4f4506f11f9b5675af26d22c0b59c9b034`; Institution_server main `36fca23d4fb21d885f27d7a7b458f759b16de802`.

| Šifra | Što je (po popisu §11) |
|---|---|
| D1 | Ductus AGENTS.md (upute i mjerodavni izvori) |
| D2 | Ductus docs/PRODUCT.md (plan i granice proizvoda) |
| O1 | .github docs/plan/PLAN.md, opseg pilota i odnos s Lektom, §1 i §6c–6e |
| O2 | .github docs/plan/PLAN-MIGRACIJE.md, val 15 i uvjeti daljnjeg razvoja |
| L1 | Lekta src/citations/verify-existence.ts |
| L2 | Lekta src/analysis/source-claim-check.ts |
| L3 | Lekta docs/design/citation-existence-verification.md (stariji prijedlog) |
| W1 | WEB packages/lekta/LEKTA-PIN.json |
| W2 | WEB packages/lekta/README.md (ugradnja, pravila sinkronizacije) |
| W3 | WEB packages/lekta/ductura/adapteri.ts |
| W4 | WEB .../adapteri.test.ts |
| W5 | WEB packages/lekta/src/citations/verify-existence.ts |
| W6 | WEB .../bibliography-enrichment.ts |
| W7 | WEB packages/app/src/host/editor/stem/quote-check.ts |
| W8 | WEB src/components/editor/sources/proofs/quote-match.ts |
| W9 | WEB packages/app/src/host/analysis/result/ResultView.tsx |
| S1 | SRV server/contracts/routes/citation-check.ts |
| S2 | SRV server/http/citation-check.ts (HTTP odgovori, ograničenja poziva) |
| S3 | SRV server/source-lookup/citation-check.ts |
| S4 | SRV server/domain/sources/README.md |
| S5 | SRV server/http/analysis/README.md (zastavica V15, lokalna iznimka) |
| S6 | SRV server/domain/analysis/registry.ts |
| S7 | SRV .../run.ts |
| S8 | SRV .../fingerprint.ts |
| S9 | SRV .../frequencies.ts |
| S10 | SRV .../dataset.ts (ograničenja ulaza) |
| S11 | SRV .../golden.test.ts |
| G1 | Lekta PR #309 (oznaka povučenog rada) |
| G2 | PR #129 u ductura/.github ("novija lokalna provjera V15") |
| G3 | WEB PR #1941 (podrijetlo paketa i prilagodbe) |
| G4 | SRV PR #1493 (kontekst rada na provjeri navoda) |
| G5 | Linear dokument "Protokol koordinacije agenata Ductus i Lekta" |
| U1 | "Radni tekst": Ustav Ducture v1.11, 24. 11. 2026., čl. C-39 do C-41 i N-5 (privatna chatgpt.com poveznica) |
| X1 | Crossref REST API dokumentacija |
| X2 | Crossref Retraction Watch |
| X3 | DataCite REST API (Findable) |
| X4 | RFC 8785 JCS §3.2.3 |
| X5 | RO-Crate 1.2 specifikacija |
| X6 | RO-Crate 1.2 metadata (JSON-LD) |

**Korišteno u tekstu, ali bez definicije u popisu:**
- **T98**: samo kroz naslov DAN-18 ("t98-crossref-retraction-watch…"); nikad objašnjeno.
- **Q-11**: spominje se u §2 (DAN-1591) i Z01; nigdje definirano.
- **F4**: "uvjeti F4" (§2, Z01, tablica DAN-1579); nigdje definirano.
- **V15** (statistički servis/analiza), **R1, R2** (Z01, V05 "ugovor R2"), **ZN-0/ZN-10/11/12**, **INT-34**, **M57, M87, V11, A-03**, **O3–O6** (iz naslova DAN-1579 "o-1-do-o-6"): samo se naslućuju iz naslova Linear zadataka ili uopće nisu objašnjeni; V15 je u tekstu nazvan "ugrađena mala izvedba V15" i "vanjski servis" bez definicije.
- **C-39 do C-41, N-5**: samo kroz U1.
- **DAN-xxx**: definirani su u §8 (18, 406, 459, 441, 1579, 1589, 1590, 1591, 1524, 1540, 1558); svi se koriste u §9. Svi su iz §8 upotrijebljeni.
- **Definirano, a nikad citirano u tijelu teksta:** D1, D2, S4, G3, G4, G5, X1, X2 (u tijelu se pojavljuju samo X3, X4, X5–X6; S4 nigdje; S6 i S10 samo preko raspona "S5–S11"; S1–S3, W3–W6 preko raspona). L3 i L2 korišteni su u §2. G2 korišten (§2, §8). Nijedna šifra iz tijela teksta (S, W, G1, G2, L, O, U1, X3–X6) nema nedostajuću definiciju.
- PDF koristi samo imenovane poveznice ("Lekta #309", "PR #129", "Ugrađeni paket", "JCS", "Istraživački paket"…) bez URL-ova vidljivih iz prikaza; ne mogu potvrditi kamo vode.

---
## C. Provjerljive činjenice i brojke

| # | Tvrdnja | Gdje |
|---|---|---|
| 1 | W1 → commit `272ea0f90c42d4eb30b48f08d725f1b821b3a49d`, **418 datoteka** (i PDF str. 3 "Ugrađeni paket s 418 datoteka") | §2 |
| 2 | Pregledani Lekta master ima drugu reviziju (562b979…) | §2, §11 |
| 3 | DAN-1524 zatvoren uz **sedam** padova V15; G2 (#129) bilježi uspješan lokalni prolaz; komentar od **26. 11.** | §2, §8 |
| 4 | Zastavica V15 u pregledanom izvoru zadano isključena; postoji ograničena lokalna iznimka (S5) | §2, §10 |
| 5 | Izračun V15 već vraća inačicu, otisak podataka, otisak rezultata (S7, S8) | §2 |
| 6 | Poslužitelj šalje HTTP 200 + ishod `not-found` | §3 tablica |
| 7 | Polje `retraction` (poslužitelj) vs `message.updated-by` (Lekta čitač, Crossref) | §3 |
| 8 | Prijenos šalje `query.bibliographic`, `rows`, `select`; ugovor očekuje odvojena polja | §3 |
| 9 | Ugovor vraća `candidate`; čitač traži `message` / `message.items` | §3, V01 |
| 10 | 429/503, **Retry-After**; V01: 403, 422, 429, 503 | §3, V01 |
| 11 | Funkcije/datoteke: `judgeQuote`, `checkQuote` (V05) | V05 |
| 12 | V15 ograničenja: **500 redaka, 12 stupaca, 64 znaka, 131 072 bajta**, frekvencije skraćene nakon **50** kategorija, prazno = `null` | §4 |
| 13 | Polje `rowCount`; udio = brojač/`n` | §4 |
| 14 | Zaokruživanje polovica pozitivnih udjela naviše (prijedlog; "Ne mijenjati V15 algoritam ili njegov otisak") | §4 |
| 15 | DataCite javni API prikazuje samo zapise u stanju **Findable** [X3] | §4 |
| 16 | RO-Crate **1.2** [X5–X6]; RFC 8785 **§3.2.3** [X4] | §4, §5, §11 |
| 17 | Ulaz V15: `analysisId:"frequencies"`, `analysisVersion:"1.0.0"`, `variables`, `columns[{name,kind:"category"}]`, `rows` | §5 |
| 18 | Izlaz: `kind:"frequencies"`, `columns[{name,n,missing,values[{value,count,share}],otherCount}]` | §5 |
| 19 | SHA-256 nad JCS zapisom `{dataset:{columns,rows},variables}` (dataset) i nad objektom `result` (rezultat); "inačica metode provjerava se zasebno" | §5 |
| 20 | Šest hashova u tablici (vidi D.4) | §5 |
| 21 | Statusi DAN zadataka 12. 12. 2026. (Done: 18, 1524; ostali Backlog); PR #309, #129 | §8 |
| 22 | Mrežna provjera citata ograničena na razvojni način s lažnim IdP-om, postavljenim kontaktom za katalog, studentom demonstracijske ustanove (S2, S5) | §10 |
| 23 | Brojke "Planski rad", 54–100, 6–11, 27 stavki (vidi D) | §3, §7, §9 |
| 24 | V08: ≥60 slučajeva (6×10); N07: ≥40 (4×10); R06: 12+12 (4 po metodi) | §9 |
| 25 | N06: sredina (1,2,3)=2, uzoračka SD=1; Pearson r=1 za proporcionalne rastuće nizove | N06 |
| 26 | N03: 2/3 → 66,7 % na jednu decimalu | N03 |
| 27 | Pragovi odvajanja: 6 korisnika, ≥5/6, ≥25 % niže medijalno vrijeme, ≥2 uredništva/organizacije/skupine | §10, PDF 10–11 |
| 28 | "Tiskana str. 7 = PDF str. 9", dvije nenumerirane stranice | §5, PDF 8 |
| 29 | U1: Ustav Ducture **v1.11**, 24. 11. 2026., čl. C-39–C-41, N-5 | §2, §11 |
| 30 | Linear naslovi zadataka (t98, m57, v11, m87, zn-0/10/11/12, int-34) i Hrčak/Dabar kao domaći izvori | §8, §4 |
| 31 | Crossref: `message.updated-by`, `query.bibliographic`, `rows`, `select` kao stvarni Crossref API elementi (nisam provjeravao izvan dokumenta; poznato iz Crossrefove dokumentacije) | §3 |

---
## D. Unutarnja konzistentnost i aritmetika

**D.1 Zbrojevi (provjereno).**
- Odluke: Z01 1–2 + Z02 1–2 + Z03 2–3 = **4–7** ✓.
- Verita: min 2+2+2+2+3+2+2+2 = **17**; max 4+4+4+3+5+4+4+4 = **32** ✓.
- Numeris: min 1+3+2+2+2+3+2 = **15**; max 2+5+4+4+4+5+4 = **28** ✓.
- Replikata: min 2+2+3+2+2+2 = **13**; max 3+4+5+3+4+4 = **23** ✓.
- Odluka o širenju: min 2+2+1 = **5**; max 4+4+2 = **10** ✓.
- Ukupno min 4+17+15+13+5 = **54**; max 7+32+28+23+10 = **100** ✓; stavke 3+8+7+6+3 = **27** ✓.
- Prvi paket Z01+Z02+Z03+V01: min 1+1+2+2 = **6**, max 2+2+3+4 = **11** ✓ (§3 i PDF).
- Napomena: zbrajanje svih minimuma/maksimuma pretpostavlja jednu osobu i **sekvencijalan rad**; plan to kaže ("radni dani jedne osobe"), ali ne računa kalendarski kritični put.

**D.2 Kriteriji i skupovi.** V08: "najmanje 60… po 10 za identitet, različita polja, više kandidata, obavijesti, prekide i doslovne navode" = 6 skupina ✓ (PDF: "60 primjera u 6 skupina"). N07: "najmanje 40, po 10 za osnovice, prikaz, opisne mjere i korelacije" = 4 ✓ (PDF "40 u 4 skupine"). R06: 12 valjanih "po 4 po metodi" = 3 metode (frekvencije, opisne mjere, korelacija; podudara se s N06); 12 izmijenjenih ✓.

**D.3 Radni primjer.** 6 Da + 2 Ne + 2 null = 10 ✓; 6/8 = 75 % ✓; 6/10 = 60 % ✓; razlika 75 − 60 = **15 postotnih bodova** ✓ (a nije 15 %); 5/8 = 62,5 % ✓; tiskana str. 7 + 2 nenumerirane = PDF str. 9 ✓ (uz pretpostavku da su obje nenumerirane stranice ispred tiskane str. 1 i broje se u PDF-u; plan to tako piše). Napomena: u PDF-u opis 02 ("U rečenici o valjanim odgovorima upotrijebljen je pogrešan nazivnik") može se pročitati kao da je pogrešna rečenica iz izvornog izvještaja, a zapravo je pogrešna studentova tvrdnja (izvorni navod "Šest od osam valjanih" je točan); MD to jasno razlikuje.

**D.4 Hashovi.** Ponovno izračunani (JCS, SHA-256) i **svih šest se poklapa** s tablicom u §5: dataset izvornik `49021a00…d109`, obrnuti `731df60f…98ca`, izmijenjeni `7ab4d9b6…5764`; result izvornik/obrnuti `1c6d313a…835d` (isti ✓), izmijenjeni (5/3, share 0,625/0,375) `9425a8ab…5a16` ✓. Pretpostavke koje sam morao zauzeti: ključevi sortirani, `null` u rows, brojevi 0.75/0.625 kao JSON brojevi, `otherCount:0`. Time je potvrđena samo konzistentnost dokumenta s RFC 8785 za ovaj ASCII ulaz, ne ponašanje Ducturina koda (plan to sam kaže).

**D.5 Moguće proturječnosti / napetosti.**
1. §1 "Zadržati dva ulaza… ne uvoditi novu bazu ili poslužitelje" vs. §4 R03 "nova sesija na lokalnom stogu" i opis spremanja/otisaka; nije kontradikcija, ali nepopisano gdje se opis trajno čuva (R02 samo "lokalni izvoz").
2. §2 kaže "Aktualni cilj i dokaz ispunjenja uvjeta F4 utvrđuju se prije rada", a §10 "Granica prve odluke" govori o ograničenju na razvojni način s lažnim IdP-om; Z01–Z03 (dokumentacija) nisu zapriječene, ali V01+ ovise o nerazjašnjenom uvjetu.
3. §4 Numeris: "Ne mijenjati V15 algoritam ili njegov otisak" vs. N03 "Za udio koristiti brojač i nazivnik uz jedno konačno zaokruživanje" i pravilo "polovice naviše": jasno je da se to odnosi na prikaz, ali plan nigdje ne kaže gdje se pravilo implementira (klijent ili SRV), što može dirati V15 otisak.
4. R01 "Ductus · Arhitektura i privatnost" i Z01–Z03 "Ductus" kao područje: u Ducturinim pravilima Ductus je samo koordinacijski repo; Z-stavke kao dokumentacija ondje su prirodne, ali R01 definira format koji će se implementirati u WEB/SRV.
5. §3 točka 3 označava V01 kao "prvi tehnički korak" s Z02, Z03 kao preduvjetima, a Z02 (arhitektura/licenca/izdavanje) nema veze s ispitivanjem klijent–poslužitelj; preduvjet je umjetan i produžuje kritični put (V01 bi mogao krenuti odmah). Plan tvrdi da je rizik "utvrđen čitanjem" a istodobno ga čini zavisnim od odluka.
6. §7 "Ovisnosti su tehnički preduvjeti, a redoslijed proizvoda preporuka": Z03 je tehnički preduvjet za V01 i N01 po tablici, no tekst kaže da se V01 ne ovisi o Z01 ("bez unutarnjeg preduvjeta" samo Z01).
7. §6 "Što se šalje": "Za V15 razlikovati račun na ovlaštenom poslužitelju od obrade na uređaju", ali §10 "Granica": V15 ima samo ograničenu lokalnu iznimku; svaki "račun na ovlaštenom poslužitelju" ovisi o O2/Q-11 koje plan ne rješava.
8. PDF kaže "Cilj je 25 % manje medijalno vrijeme uz jednaku ili bolju točnost" kao cilj, a MD §10 dodaje "Kod ručnog vremena nula nema smislenog relativnog poboljšanja" (relativno poboljšanje nedefinirano za nulu); PDF to izostavlja.
9. P02 kaže "predložiti šest korisnika", §10 "Predložiti šest korisnika, tri počinju ručno i tri uz modul", a P02 kaže "zamijene redoslijed ručne i potpomognute provjere": isto, ali P02 ima 2–4 dana za pripremu, provedbu i analizu probe sa šest ljudi, što je vrlo malo (vidi F).

---
## E. MD naspram PDF-a

PDF (11 str.) je **sažeti, grafički oblikovani "Prijedlog za odluku"** iz istog izvora (isti datum 12. 12. 2026., isti brojevi 54–100, 6–11, 27, isti skupovi 60/40/12+12, ista praga 6 korisnika/≥5/≥25 %), a MD je detaljna razrada za orkestratora. Nije različit dokument, ali nije ni kopija.

Što PDF ima, a MD (u istom obliku) nema:
- Naslovnica "Tri modula u dvije postojeće aplikacije…" i preporuka (Verita: Lekta i Ductura; Numeris: Ductura; Replikata: Ductura). MD to ima kao tablicu §1.
- Str. 1 "Odakle krenuti": prvo provjeriti kako se rezultat iz kataloga prenosi iz Ducturina poslužitelja u ugrađenu Lektu (MD to opisuje opširnije u §3).
- Str. 2 tablica opcija ("Sve u Lekti / Sve u Ductura / Tri aplikacije / Dva postojeća proizvoda") s prednostima i posljedicama; **MD nema ovu usporedbu alternativa**, samo ishod ("zadržati dva ulaza"). Također "U Lekti otvara pregled literature…, U Ducturi otvara izvor…" i "Novu naplatu razmotriti nakon probe".
- Str. 3 tablica "Što već imamo / Što bi bilo novo" po područjima; kratki "Zašto se dokumenti ponekad razlikuju".
- Str. 5 samo 4 slučaja (DOI bez zapisa, povučeni rad, naslov bez DOI-ja, nedostupan katalog); MD ima 5 u §3 (uz "Dopuna" i sa tehničkim imenima polja).
- **Str. 8 treći red primjera "Ukloni sve odgovore": "Udio među valjanima nije definiran… Ne prikazivati 0 %"**: u MD §5 nema tog primjera (MD ima 3 koraka: str. 7/9, 6/8 i 6/10, 5/8 i obrnuti redoslijed); MD ga nagoviješta samo u N03 ("Nula u nazivniku… ne dobivaju broj") i u §4 Numeris ("Vrijednost bez nazivnika ostaje nedefinirana" je u PDF str. 6, ne u MD).
- Str. 9 koristi naziv cjeline "Proba i odluka" (MD: "Odluka o širenju") i dodaje "Na kraju se može pokazati" stupac.
- Str. 10 "Kada zastati" (nestane upozorenje o povlačenju / neprovjeren slučaj dobije potvrdu / otkrije se privatni podatak → ispraviti uzorak, ponoviti probu) i "Tko vidi rezultate"; MD to nema u istom obliku (najbliže: kontrolni primjer P02 i tablica §6 "Tko vidi rezultat").
- Str. 11 spominje "prateći dokument sadrži opise 27 stavki, izvore po reviziji i primjer očekivanih rezultata. U radnoj tablici mogu se mijenjati procjene i simulirati anketa" (i str. 6 "Primjer je dostupan i na listu Anketa u radnoj tablici"; str. 8 "Radna tablica s izračunom i kontrolne vrijednosti u tehničkom planu"): **radna tablica (xlsx) nije među dostavljenim dokumentima**.
- Podnožje str. 11: "Bez izmjena koda, organizacije rada ili produkcijskih postavki".

Što MD ima, a PDF nema: sve šifre zadataka s prihvatom, kontrolnim primjerima i ovisnostima (§9), Linear povezivanje (§8), JSON primjer ulaza/izlaza i svih šest SHA-256 (§5), pravila zajednička izvedbi (§6), raspodjelu procjene po stavci, tablicu 9 pravila, "Što dolazi poslije prve verzije", sve izvore D1–X6 s revizijama, upozorenja o V15 ograničenjima (500/12/64/131 072/50), Retry-After, RO-Crate/JCS/DataCite pojedinosti, U1/Q-11/F4 napomene.

Sitne razlike u sadržaju: PDF: "za fakultete", MD: "za ustanove"; PDF Verita str. 4 usporedba "naslov, autore, izdanje, godinu i časopis", MD V03 "DOI, naslov, autorski niz, godinu i izdanje" (časopis izostavljen); PDF str. 7 Replikata ima samo 5 uvjeta (MD 6, MD dodaje "Ponovljen rezultat, druga tvrdnja u radu"; PDF to pokriva na str. 8 trećim retkom i u R04); PDF navodi "Zajednička proba" (3 koraka) bez §5 hashova; PDF ne spominje da je zasebni Numeris prag vezan za "odobrene DOCX/XLSX primjere" (str. 11 samo "svoje odobrene primjere"). Brojke se nigdje ne razilaze.

---
## F. Moje slabosti, praznine i rizici (s prijedlozima)

1. **Nepostojeći vlasnik i odgovornost.** Polje "predložena uloga" je funkcija (npr. "Analiza proizvoda"), ne osoba/sesija; "nositelj" se potvrđuje tek "prije provedbe". *Prijedlog:* uz svaku stavku imenovati vlasnika (sesiju/osobu) i recenzenta, prije prihvata plana.
2. **Rad dolazi iz Linear-a, a ne iz `red.json`.** Ducturino pravilo (CLAUDE.md §1): posao dolazi samo iz `red.json` preko orkestratora; plan govori o Linearu i "primijeniti važeći protokol". *Prijedlog:* dodati korak "prevesti u `red.json` kroz `red-uredi.mjs`" i potvrditi vezu s DAN zadacima.
3. **Uvjet F4 je zastario.** Plan na više mjesta traži "provjeru uvjeta F4" (§2, Z01 kontrolni primjer, DAN-1579, naslovi "nakon F4"). Prema memoriji sesije (Daniel, 10. 12.) "F4 više ne vrijedi: zadaci iz red.json odmah". *Prijedlog:* ažurirati plan i Linear naslove ili izričito zabilježiti da je uvjet ukinut; inače Z01 stoji na uvjetu koji ne postoji.
4. **Nedefinirani pojmovi i šifre** (T98, Q-11, F4, V15, R1/R2, ZN-*, INT-34, M57…): čitatelj bez konteksta ne može ocijeniti pokrivenost. *Prijedlog:* dodati rječnik u Prilog.
5. **Referenca na ustav u nepristupačnom privatnom izvoru, uz nesklad verzija.** U1 = "Ustav Ducture v1.11" preko chatgpt.com poveznice; Ducturina pravila (CLAUDE.md §1) navode "Product Constitution **v1.3**". Plan sam kaže da formalno zaključavanje nije potvrđeno. *Prijedlog:* usporediti s kanonskim ustavom u repou i navesti koji je mjerodavan; pozvati se na nepristupačan izvor samo uz kopiju u repou.
6. **Nerealne ili preuske procjene.** (a) P02 "izmjeriti korist": priprema, 6 sudionika, mjerenje i analiza u 2–4 dana jedne osobe; (b) V08 (60 sintetičkih slučajeva s neovisnim oznakama, dva programa) 2–4 dana; (c) R06 (24 paketa, dvije čiste sesije) 2–4; (d) N02 (sidra u editoru, preseljenje, sesija) 3–5; (e) V05 (PDF stranice vs. tiskane oznake) 3–5. Zbroj dopušta samo "planski rad", bez rezerve, pregleda, ispravaka nalaza recenzenta i integracije. Procjena je izričito "nije temeljena na izmjerenoj brzini". *Prijedlog:* dodati ±faktor/rezervu i mjeriti prvi paket (V01) za kalibraciju prije obvezivanja na ostatak; odvojiti kalendarsko vrijeme od radnih dana (recenzija, CI, vlak).
7. **Nema korisničkog istraživanja prije gradnje.** Jedina provjera korisnika dolazi tek u P02, nakon cijele gradnje (P01 → P02). Pretpostavka "autor želi provjeru prije predaje" nije provjerena. *Prijedlog:* 5–6 kratkih razgovora ili prototip-testa prije N02/V06 (ili premjestiti dio P02 na početak).
8. **P02 i uzorak od 6 korisnika.** Prag "≥5 od 6" i "25 %" nemaju statističku težinu (plan to priznaje), a jedan neuspjeh (4/6) odlučuje; sudionici i zamjenski zadaci nisu određeni, nema pristanka/zaštite podataka sudionika. *Prijedlog:* predefinirati zadatke, rekrutaciju, obrazac pristanka i što se radi s graničnim ishodom.
9. **Privatnost i pravo.** Plan spominje DPIA ("ocjenu učinka… kada je predviđena planom") ali ne određuje tko je radi ni kada; otisci (hash) malih skupova mogu otkriti informaciju (plan to kaže, bez mitigacije); nazivi varijabli mogu biti osjetljivi (R01); upiti prema Crossrefu mogu otkriti naslove nepredanih radova, a "pregledati tragove upita u zapisnicima poslužitelja" nije zadatak. Pravni okvir (ugovor s Crossrefom/politika pristojne uporabe, korištenje DOI-ja bez naše kontakt e-adrese, GDPR obrada) nije zadatak. *Prijedlog:* dodati stavku "DPIA/pravna provjera" u Z-skupinu i zadatak "pregled zapisnika" u V01/V02.
10. **Zavisnost o neispunjenim uvjetima.** Mrežna provjera citata radi samo u razvojnom načinu s lažnim IdP-om; V15 zadano isključen; stvarni korisnici izvan opsega. Zato V07, N04, R03 i P01–P02 ("student bez nove prijave", "drugi korisnik/ustanova") ne mogu se u okviru granice dokazati na stvarnom tijeku. *Prijedlog:* izričito podijeliti plan na "dokaz u razvojnom načinu" i "uvođenje" i navesti tko odobrava prijelaz.
11. **Kritični put i ovisnosti.** V01 ovisi o Z02 (arhitektura/licenca), što nema tehničke veze (D.5-5); P01 čeka V08+N07+R06 (sve ostalo), pa ne postoji ranija integracijska proba. *Prijedlog:* V01 pokrenuti paralelno s Z01 (to je ionako "dokazni" rad) i uvesti rani "tanki sloj" P01 nakon prve reference.
12. **Dvostruki projekti i vlasnici.** Više stavki je "Lekta i Ductura zasebno"/"oba projekta"; plan kaže da zadatak jednog projekta ne odobrava pisanje u drugom, ali ne određuje tko usklađuje (Z02 "tko mijenja izvornik" je prihvat, ne zadatak). Sinkronizacija LEKTA-PIN, razlika revizija ("master ima drugu reviziju") nije zadatak. *Prijedlog:* dodati stavku "usklađivanje Lekta pina" ili izričito pripisati W2 pravilu.
13. **Nedostaje mjerljiv kriterij za "Verita" kvalitetu osim "nula lažnih potvrda".** V08 traži nula lažnih potvrda na zaključanom skupu od 60 (10 po skupini), ali ne definira prag za lažna odbijanja/neprovjerene ni minimalnu pokrivenost; sintetički skup ne mjeri stvarni hrvatski korpus (to ostaje u "poslije"). *Prijedlog:* dodati ciljnu pokrivenost i kriterij neprovjerenih te barem mali stvarni (javni) uzorak.
14. **Replikata: rizik lažnog dojma ponovljivosti.** Ponavljanje na istoj V15 implementaciji i istom stogu dokazuje determinizam, ne neovisnost ("Ponovljen izračun ne potvrđuje kako su podaci prikupljeni ili je li metoda prikladna"). R06 uspoređuje "dvije čiste sesije" iste aplikacije; plan to djelomice priznaje (R03 "zabilježiti razliku između provjere paketa i ponovljenog izračuna"). *Prijedlog:* jasno imenovati proizvod kao "provjeru determinizma" i nikad kao "replikaciju" u tekstu sučelja; testirati ponašanje pri promjeni verzije biblioteke (plutajuća točka, sortiranje).
15. **Format/ugovor otisaka nije zaključen.** Primjer koristi JCS nad `{dataset:{columns,rows},variables}`; plan sam kaže da su to "očekivanja za test", a ne izvršena provjera aplikacije; JCS ne definira ponašanje za velike brojeve/plutajuće vrijednosti izvan ASCII primjera, a stvarni V15 možda hasha drukčije. *Prijedlog:* N01/R01 neka kao prihvat imaju "otisak aplikacije == otisak iz ovog dokumenta za 3 vektora" ili dokumentirano odstupanje; dodati više vektora (Unicode č/ć, nule, prazni nizovi, `-0`, velike decimale).
16. **Ograničenja V15 navedena kao brojke, a plan sam kaže "uvijek čitati objavljeni katalog".** 500/12/64/131 072/50 mogu zastarjeti. *Prijedlog:* u test uvesti čitanje iz kataloga/ugovora umjesto tvrdih vrijednosti; označiti u planu kao NEPROVJERENO dok nisu potvrđena u kodu.
17. **Nepotpuni pristupačnost i jezik.** §6 traži tipkovnicu, čitač zaslona, uski zaslon, "ne samo bojom", ali nijedna stavka nema izričiti pristupačni kriterij (axe, ručni test), niti plan za tekstove (HR jezik, UX copy je tek par primjera). *Prijedlog:* dodati u prihvat svake sučeljne stavke (V06, V07, N04, R05) provjeru pristupačnosti i pregled teksta.
18. **Nepostojeća radna tablica.** PDF poziva se na xlsx "Radna tablica" s procjenama/anketom koja nije priložena; brojke se ne mogu reproducirati. *Prijedlog:* priložiti ili ukloniti sve reference.
19. **Statusi i poveznice zastarijevaju.** Statusi Linear zadataka očitani su 12. 12.; revizije su zaključane, ali master Lekte već odstupa od pina. *Prijedlog:* dodati "datum isteka valjanosti" plana i ponovno očitavanje prije Z01.
20. **Komercijalni dio bez podataka.** Cijene, kupci i prag "dva uredništva" su pretpostavke (plan to kaže), ali P03 nema ulaz (tko prikuplja dokaz o potražnji). *Prijedlog:* dodati zadatak razgovora s potencijalnim kupcima ili izričito izvan opsega.
21. **Ne postoji plan povlačenja/isključenja u koracima.** §6 "Isključenje" je načelo; samo N01 i N07 testiraju "isključenje vraća postojeći tok", a Verita (V01–V08) i Replikata nemaju zaseban test kill-switcha. *Prijedlog:* dodati prihvat "zastavica isključuje modul" svakoj cjelini.
22. **Mali detalji:** šifra G2 ("Ductura #129") upućuje na PR u repou `ductura/.github`, što je neobično za "lokalnu provjeru V15"; provjeriti da je poveznica ispravna. D1, D2, S4, G3–G5, X1–X2 su navedeni bez oslonca u tekstu (suvišni ili nedostaje citiranje).

Sve gore izvedeno je iz tekstova dokumenata; ništa nisam provjeravao u kodu ni Linearu osim aritmetike i hashova.
