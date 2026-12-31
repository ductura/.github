# Provjera podudarnosti s izvorima: analiza tri dokumenta, provjera tvrdnji i prijedlog (PRIJEDLOG)

Zadatak: izravni Danielov nalog sesiji LAB-SIGURNOST, 12. 12. 2026. („zapiši to sve u plan na .github repo i provedi svoje istraživanje da ga dopuniš, provjeriš i vidiš je li sve dobro”). Nema zadatka u `red.json`. Ovo je samo dokument, bez koda.

Ulaz su tri Danielova dokumenta od 12. 12. 2026.: istraživačka analiza „Kako konkurirati Turnitinu u Hrvatskoj” (PDF, 12 str.), tablica „Pohrana i hardver” i tablica „Hrvatski pilot model”. Dokumenti nisu u repou. Ovdje je sažetak, provjera i prijedlog.

Analiza je prijedlog, a odluke iz §6.1 Daniel je potvrdio 12. 12. 2026. Zadatke u `red.json` upisuje orkestrator.

## 0. Okvir: D-260 je već odlučen

Daniel je 4. 11. 2026. odlučio D-260 (`docs/ductus/DECISIONS.md`):

- **Mjesto.** Provjera podudarnosti je dodatni dio Ducture, gradi se u valu 2, nakon pilota. Ništa se ne gradi dok vlasnik ne upiše tekst Ustava v1.6.
- **Izvori.** Postoje četiri vrste: (a) zadana literatura i studentova bibliografija, (b) otvoreni hrvatski repozitoriji (Hrčak, Dabar), (c) drugi radovi predani u Ducturi, (d) web.
- **Prikaz.** Izvještaj ima postotak podudarnosti. To je iznimka samo za ovaj izvještaj.
- **Pravila koja ostaju.**
  - Izvještaj nije tvrdnja o autorstvu, a zaključak donosi čovjek.
  - Student vidi isti izvještaj kao nastavnik.
  - Izvještaj ne blokira predaju i ne pokreće sankciju.
- **Semantika.** Semantička usporedba i usporedba parafraza AI modelom traže novu odluku.
- **Pohrana (t. 5).**
  - Za zadanu literaturu pohranjuju se samo otisci (hashirani n-grami), ne tekst.
  - Repozitorij bez dozvole za indeksiranje se ne koristi.
  - Pretraga weba čeka ugovor o obradi.
- **Naziv i pokretanje.**
  - U sučelju se zove „Provjera podudarnosti” i „postotak podudarnosti”.
  - Predstavlja se kao dodatak koji zamjenjuje zasebnu pretplatu na Turnitin.
  - Student pokreće provjeru prije i nakon predaje, a nastavnik samo nakon predaje.

Dokumenti iz ulaza zato ne otvaraju pitanje „Ductura ili poseban projekt”: to je odlučeno. Oni daju tehniku, brojke i put do vala 2. Gdje predlažu nešto što D-260 ne dopušta, to je ovdje označeno kao otvorena vlasnička odluka (§6). Prvi usmeni odgovor sesije Danielu (12. 12.) nastao je prije čitanja D-260. Preporuka „poseban projekt” ovdje je ispravljena u „poseban servis unutar Ducture” (§5).

## 1. Što već postoji

| Što | Gdje | Odnos prema provjeri podudarnosti |
|---|---|---|
| Doslovno preklapanje s izvorima koje je student priložio | WEB `packages/lekta/src/analysis/source-overlap.ts` (n-grami riječi, zadano n=8, po odlomku) i `source-cross-check.ts` | Najbliži postojeći dio. Samo doslovno, samo priloženi izvori, informativni sloj bez ocjene. Komentar sam kaže da nije „Turnitin-razina”. |
| Usporedba s odgovorima pomoćnika (ED-13) | SRV `server/domain/ai-match`, `server/contracts/routes/assistant-match.ts` i migracije `assistant_match*` | Oblik nalaza (odlomak, broj riječi, „Objasni, ako želiš”, „ništa ne govori o autorstvu”) je predložak za nalaz podudarnosti. |
| Stilovi citiranja | `domain/citation` (NOVE-FUNKCIJE val 20: hrvatski stilovi) | Temelj za provjeru citata (§5, dio A). |
| Trag pisanja i zaštita unosa | WEB editor i Lab | Nastavnik u pregledu vidi nastanak rada. Nalaz podudarnosti stoji uz njega, ne umjesto njega. |

## 2. Sažetak dokumenata

### 2.1 Istraživačka analiza (PDF)

- **Preporuka.**
  - Krenuti u Hrvatskoj s hrvatskim i engleskim izvorima.
  - Prvi proizvod mentoru pokazuje odakle sporni odlomak dolazi, je li izvor naveden i što još treba provjeriti.
- **Metoda u tri sloja.**
  - Doslovno: otisci od 5 riječi uz winnowing, obrnuto kazalo, BM25.
  - Kontekst citata: je li podudarni odlomak označen i naveden u literaturi.
  - Parafraza: BGE-M3 vektori.
- **Pokus na izmišljenoj rečenici.** Zamjena jedne riječi („veći” u „manji”) ostavlja 1 od 3 otiska, a parafraza i prijevod 0. Zato doslovni sloj sam nije dovoljan.
- **Izvori.** Hrčak i Dabar te zatvorene zbirke (izdavači) samo uz ugovor.
- **Pravno.**
  - GDPR čl. 28 (izvršitelj obrade).
  - ZAPSP čl. 187 i 188 (rudarenje teksta i podataka).
  - EU AI akt.
- **Mjerenje.**
  - Zaključani testni skup od 600 slučajeva.
  - Ciljevi: ≥ 95 % izvora pronađeno, ≤ 5 % lažnih upozorenja na uredne citate, mentor 20 % brži.
- **Trošak.**
  - (iznos je u privatnoj mapi cijene) za 12 tjedana, raspon (iznos je u privatnoj mapi cijene).
  - Prva faza: (iznos je u privatnoj mapi cijene) i 2 tjedna, za odluku o nastavku i provjeru pristupa izvorima.
- **Sam dokument kaže** da su izravna usporedba s Turnitinom, pristup zatvorenim zbirkama i suglasnost ustanova neprovjereni.

### 2.2 Pohrana i hardver (tablica)

- **Pretpostavke.**
  - Decimalne jedinice.
  - 16 B po otisku (8 B sažetak, 4 B dokument, 4 B položaj).
  - 50 odlomaka s vektorom po dokumentu, 1024 dimenzije, 2 B po dimenziji (FP16).
  - Graf HNSW s 4 B po poveznici i 20 % dodatka.
- **Za 500.000 dokumenata.**
  - ~1,57 TB glavnog diska i ~3,13 TB sigurnosnih kopija.
  - 232,8 GB bez PDF-ova.
  - 55,04 GB vektora i grafa u RAM-u.
- **Razine hardvera.**

| Dokumenata | Jezgre | RAM | Disk | Napomena |
|---|---|---|---|---|
| 10.000 | 4–8 | 16 GB | 60–100 GB SSD | bez GPU-a |
| 100.000 | 8–12 | 32–64 GB | 1 TB NVMe | |
| 500.000 | 16 | 128 GB | 2–4 TB NVMe | |
| 1.000.000 | 24–32 | 256 GB | 4–8 TB NVMe | |

- **Uzorak.** 63 PDF-a iz Hrčka, prosječno 1,37 MB. Sam dokument kaže da uzorak nije reprezentativan za studentske radove.

### 2.3 Hrvatski pilot model (tablica)

- **Listovi.** Pilot, Kapacitet i Održivost. List Usporedba je prazan.
- **Održivost.**
  - (iznos je u privatnoj mapi cijene) godišnje.
  - Pri (iznos je u privatnoj mapi cijene) po ugovoru broj ugovora za pokriće (iznos je u privatnoj mapi cijene).

### 2.4 Provjera računa

Sesija je preračunala sve formule u obje tablice i one su međusobno dosljedne. Provjereno je i ovo:

- 1,92 GB i 10,24 GB iz PDF-a odnose se na 100.000 dokumenata:
  - 100.000 × 6.000 riječi × 0,2 × 16 B = 1,92 GB;
  - 100.000 × 50 = 5 M vektora, a 5 M × 1024 × 2 B = 10,24 GB.
- 55 GB iz tablice odnosi se na 500.000 dokumenata, odnosno 25 M vektora, u FP16.

Prijavljena „nedosljednost 5 M prema 25 M” nije greška, jer se odnosi na dva različita scenarija. 128 GB RAM-a za 500.000 dokumenata vrijedi uz FP16 ili kvantizaciju. Uz FP32 vektore u RAM-u to ne bi bilo dovoljno (§3.2).

## 3. Provjera tvrdnji (12. 12. 2026.)

Oznake: **potvrđeno** (pročitan izvor), **djelomično**, **netočno**, **nije nađeno**, **iz sjećanja** (navod istraživača bez otvorenog izvora, treba provjeriti prije citiranja).

### 3.1 Tržište i pravo

| Tvrdnja | Ocjena | Ispravak ili napomena | Izvor |
|---|---|---|---|
| Srce je u listopadu 2025. potpisalo ugovor za Turnitin u okviru četverogodišnjeg sporazuma, s neograničenim provjerama po upisanom studentu preko AAI@EduHr | potvrđeno, uz napomenu | Ugovor je sklopljen u okviru **drugog** četverogodišnjeg sporazuma. Licencija se kupuje po godinama (popis ugovora navodi 2025./2026.). Financira je Ministarstvo od 2019./2020. Status za 2026./2027. nije javan. | Srce, Izvješće o radu 2025.; Đurđević i dr. 2026. |
| 442.084 provjerena rada u 2024./2025.; 64 od 69 ustanova dopušta studentu samoprovjeru | potvrđeno | | isto |
| Đurđević, Kučina Softić, Stipić (2026.), VBH 69(3), 127–152, DOI 10.30754/vbh.69.3.1977 | potvrđeno | Pregledni rad autora iz Srca. Integracija s Merlinom nije bila moguća. Merlin je jedna Moodle instanca za više od 100 ustanova, od kojih neke nemaju pravo na licenciju, pa se Turnitin preporučuje kao zasebna web aplikacija. Do 2023./2024. ustanove su birale između PlagScana i Turnitina. PlagScan je ispao kad ga je Turnitin preuzeo 2021. Srce bilježi da korisnici traže prepoznavanje AI teksta na hrvatskom. | hrcak.srce.hr/file/511182 |
| Hrčak: 567 časopisa, 318.777 otvorenih radova, OAI-PMH, obavijest prije rudarenja | potvrđeno | Za indeksiranje i rudarenje (bez objave) treba prethodna obavijest na adresu Hrčka: naziv pružatelja, učestalost, svrha i IP. Treba i navod „HRČAK” s poveznicom na zapis. | hrcak.srce.hr/en/politike |
| Dabar: 329.009 objekata, 184.809 otvorenih; politika dopušta indeksiranje cijelog teksta | djelomično | Brojke su potvrđene (185 repozitorija). Metapodaci su CC0, osim e-pošte, OIB-a, JMBG-a i JMBAG-a. **Središnja dozvola za indeksiranje cijelog teksta nije potvrđena.** Nađena je samo u politici pojedinog repozitorija (npr. RITEH: indeksiranje da, posluživanje teksta ne). Dozvolu treba provjeriti po repozitoriju, kako i D-260 t. 5 (b) traži. | Srce 2025.; dabar.srce.hr/en/politike-repozitorija |
| Merlin prelazi na Moodle 5.2 za 2026./2027. | netočno ili nije nađeno | Izvješće 2025. navodi Moodle **5.0** za 2025./2026. Za 5.2 nije nađen izvor. Moodle Plagiarism API i dalje postoji (moodledev.io). Merlin najavljuje AI asistenta od jeseni 2026. | Srce 2025. |
| ZAPSP (NN 111/2021) čl. 187 i 188 | potvrđeno | Čl. 187: rudarenje za znanstveno istraživanje (istraživačke organizacije i ustanove kulturne baštine), uz zakonit pristup. Čl. 188: rudarenje za bilo koju svrhu, uključujući komercijalnu, osim ako je nositelj prava to pridržao. Za djela na mreži pridržaj mora biti strojno čitljiv. Kopije se čuvaju samo dok traje svrha. **Ductura kao komercijalni dodatak spada pod čl. 188, ne 187.** | narodne-novine.nn.hr, NN 111/2021 |
| EU AI akt: provjera podudarnosti nije visokorizična | potvrđeno | AI Act Service Desk: provjera zadaće prema bazi postojećeg sadržaja nije visokorizična, jer ne spada pod Prilog III. t. 3 (d) (nema nadzora tijekom ispita). Stranica to ne izvodi iz čl. 6 (3). Rokovi obveza za Prilog III. nisu provjereni (izvori se razilaze zbog digitalnog omnibusa). | ai-act-service-desk.ec.europa.eu, obrazovanje |
| Konkurencija: Plag.hr, Copyleaks, Turnitin Translated Matching, Turnitin AI za hrvatski, Clarity | djelomično | **Plag.hr** vodi litavska tvrtka (Lingua intellegens UAB), nije PlagScan. Ima besplatan nastavnički račun do 20 dokumenata mjesečno. **Copyleaks** ima hrvatski samo kao jezik rezultata, ne kao jezik izvornog dokumenta. **Turnitin Translated Matching** navodi hrvatski, ali ga ustanova mora uključiti. **Turnitin AI** ne podržava hrvatski (dodani su arapski, nizozemski, njemački i turski, hrvatski nije). **Clarity** (snimka pisanja) je u probi 2026. | docs.copyleaks.com; stranice Turnitina; Srce |
| Foltýnek i dr. (2020.), IJETHE 17, čl. 46: 15 sustava, 8 jezika | potvrđeno | Jezici: češki, engleski, njemački, talijanski, latvijski, slovački, španjolski i turski. **Hrvatski nije uključen.** Rezultati su lošiji za slavenske jezike, parafraza je slaba svugdje, a prijevod gotovo nitko ne hvata. Stariju hrvatsku usporedbu daje Birkić i dr. (2016.). | doi.org/10.1186/s41239-020-00192-4 |

Što dokumenti propuštaju:

- **Nacionalna licencija pokriva samo javne ustanove.** Privatna visoka učilišta su moguć prvi segment.
- **Javne cijene nema.** Nije nađen ni natječaj u EOJN-u.
- **Status licencije nakon 2025./2026. nije javan.**

### 3.2 Tehnika

| Tvrdnja | Ocjena | Ispravak ili napomena |
|---|---|---|
| Winnowing: k = 5 riječi, w = 9, prag t = w + k − 1 = 13 riječi, gustoća 2/(w+1) = 0,2 | iz sjećanja, formule su standardne | Schleimer, Wilkerson, Aiken, SIGMOD 2003, doi.org/10.1145/872757.872770. Prije citiranja provjeriti u radu. |
| 1,92 GB otisaka i 10,24 GB vektora | potvrđeno računom | Vidi §2.4. |
| BGE-M3: 1024 dimenzije, do 8192 tokena, guste, rijetke i višestruke (ColBERT) reprezentacije, MIT licencija | djelomično | Model card na Hugging Faceu potvrđuje sve navedeno i „više od 100 jezika”. Hrvatski nije izričito naveden. Rad je arXiv 2402.03216. Mjesto objave (Findings of ACL 2024) je iz sjećanja. |
| Qdrant: memorija ≈ broj vektora × dimenzija × 4 B × 1,5 | iz sjećanja | Formula je za FP32 u RAM-u. Graf iz tablice (50 × 16 × 2 × 4 B × 1,2 = 7.680 B po dokumentu) je razuman, jer osnovni sloj HNSW-a ima 2m poveznica. Za 500.000 dokumenata uz FP32 u RAM-u to bi bilo 25 M × 1024 × 4 B × 1,5 ≈ 154 GB. To je iznad 128 GB, pa se oslanja na FP16 ili kvantizaciju ili vektore na disku. |
| 500.000 dokumenata: 16 jezgri, 128 GB, 2–4 TB NVMe; 10.000 dokumenata bez GPU-a | djelomično | Za doslovni sloj vrijedi. **Ugrađivanje 25 M odlomaka BGE-M3 modelom na CPU-u nije realno kao redovni posao.** Procjena (nije mjereno): 5–20 odlomaka u sekundi na 16 jezgri, dakle 2–4 tjedna za cijeli korpus. Na jednom GPU-u razreda L4 ili A100 to je 150–500 odlomaka u sekundi, odnosno 14–46 sati. Jedan rad (~50 odlomaka) traži ~3–10 s na CPU-u. Tablica ne modelira CPU vrijeme ni istodobne provjere u roku predaje. |
| Mjerenje po PAN/CLEF 2014 | potvrđeno | PAN 2014 ima dva zadatka, dohvat izvora i poravnanje teksta. Mjere su preciznost, odziv, granularnost i plagdet = F1 / log2(1 + granularnost). Najbolji plagdet 2014. bio je 0,878. Mjere troška pretrage (upiti, preuzimanja) su iz sjećanja. |
| Hrvatski jezik | potvrđeno | Bogata morfologija traži lematizaciju (CLASSLA-Stanza `hr`, F1 ≈ 98 za leme; licenciju modela provjeriti) i indeksiranje lema uz izvorne oblike. Treba i normalizacija teksta pisanog bez dijakritika (č, ć, đ, š, ž u c, s, z, dj). BERTić je jak model za BCMS, ali nije model za rečenične vektore. |

Tehnički zaključci:

1. **Prvi stupanj je jeftin.** Otisci i BM25 nad lemama dohvaćaju kandidate.
2. **Semantički model tek nad kandidatima.** BGE-M3 ide samo nad top-N kandidata, ne nad cijelim korpusom. Tako otpada ugrađivanje 25 M odlomaka, a i to tek uz novu odluku (§6, O-2).
3. **Gotovi dijelovi umjesto gradnje od nule.**
   - Doslovni sloj: OpenSearch, Elasticsearch ili Tantivy.
   - Vektori: Qdrant ili pgvector (pgvector je dovoljan do ~5 M vektora).
   - Vespa je jača za hibrid, ali teža za pogon.
   - JPlag je samo za kod.

## 4. Slabe točke dokumenata

1. **Srce i Turnitin.** Javne ustanove imaju besplatnu neograničenu licenciju koju plaća Ministarstvo, pod drugim četverogodišnjim sporazumom. Pozicioniranje iz D-260 t. 6 (b) („da ne moraju plaćati Turnitin”) za javne ustanove zato ne vrijedi dok licencija traje. Vrijedi za privatna učilišta i za ono što Turnitin ne radi dobro na hrvatskom (citati, hrvatski izvori, kontekst citata). Ovo je pitanje za Daniela (O-5), ne zaključak.
2. **Prava na korpus.**
   - Hrčak traži obavijest, a Dabar dozvolu po repozitoriju.
   - Zatvorene zbirke traže ugovor.
   - Komercijalna svrha spada pod čl. 188, uz poštivanje pridržaja.
   - Tablica od 1,57 TB pretpostavlja da se čuvaju cijeli tekstovi i PDF-ovi. D-260 t. 5 (a) za zadanu literaturu dopušta samo otiske, pa se pohrana mora preračunati po vrsti izvora.
3. **Ništa nije izmjereno.** Nema mjerenja na stvarnim hrvatskim radovima ni usporedbe s Turnitinom. Brzina i opterećenje u roku predaje nisu modelirani.
4. **Parafraza i prijevod.** Treći sloj je najvrjedniji, ali je izvan D-260 bez nove odluke.

## 5. Prijedlog

### A. Provjera citata (bez vanjskih izvora)

**Što radi.**
- Provjerava navode u tekstu prema popisu literature: navod bez unosa, unos bez navoda i neusklađen stil.
- Provjerava pravilo broja stranice za doslovni citat (FPZG).
- Daje studentu provjeru prije predaje.

**Oblik nalaza.** Isti kao ED-13: odlomak, opis, „ništa ne govori o autorstvu”, bez postotka.

**Zašto prvi.**
- Ne treba korpus, ugovor o obradi ni vanjski servis.
- Gradi se na `domain/citation` i `packages/lekta`.
- To je i sloj „kontekst citata” iz PDF-a, koji Turnitin na hrvatskom ne radi.

**Otvoreno (O-1).** Je li to dio D-260 t. 2 (a), dakle val 2 i čeka Ustav v1.6, ili zasebna funkcija pisanja koja može ranije.

### B. Mehanizam podudarnosti kao poseban servis unutar Ducture

Proizvodno je to dodatak Ducture (D-260 t. 1), ali se tehnički gradi kao odvojen servis:

- **Repo i pogon.**
  - Ima vlastiti repo, pogon i proračun.
  - Teški indeksi ne ulaze u WEB ni SRV vlak ni CI.
- **Veza s Ducturom.**
  - Ugovor (ruta u SRV-u) prema servisu.
  - SRV šalje tekst predanog rada i prima nalaze: odlomak, izvor i je li citiran.
- **Izvori redom D-260 t. 2.**
  1. Zadana literatura i bibliografija: samo otisci.
  2. Hrčak: nakon obavijesti.
  3. Dabar: samo repozitoriji s dozvolom.
  4. Radovi u Ducturi: nakon pravne osnove i FPZG-a.
  5. Web: tek uz ugovor o obradi.
- **Slojevi.**
  - Doslovni sloj: otisci i BM25 nad lemama.
  - Semantički sloj: tek uz odluku O-2.

### C. Prikaz u Ducturi

- **Gdje.** Nalazi stoje u nastavničkom pregledu rada, uz povijest pisanja, i u istom izvještaju za studenta (pravilo 5).
- **Tko vidi što.** Nastavnik ne vidi studentove provjere prije predaje (D-260 t. 6 (c)).
- **Merlin.** Integracija je zasebna i nije prioritet, jer ni Srce nije uspjelo zbog jedne instance za više od 100 ustanova.

### D. Mjerenje u Labu

- **Testni skup.**
  - Zaključani skup od 600 slučajeva iz PDF-a, s izmišljenim tekstovima i javnim izvorima, ide u Lab istraživanje (`istrazivanje/`).
  - Mjere su po PAN 2014 i ciljevi iz §2.1.
  - Skup nikad ne sadrži stvarne studentske radove.
- **Što ne ulazi.**
  - Prepoznavanje AI teksta ostaje izvan, jer je signal, a ne presuda.
  - Ne gradi se alat koji tekst čini neprepoznatljivim.

### E. Redoslijed i vrata

| Korak | Uvjet | Trošak (iz dokumenata) |
|---|---|---|
| 0. Odluke O-1 do O-6 | Daniel | — |
| 1. Provjera citata (A) | O-1 | unutar postojećeg rada |
| 2. Prva faza mehanizma: pristup izvorima (obavijest Hrčku, popis repozitorija Dabra s dozvolom), mjerenje doslovnog sloja na 600 slučajeva | O-3, O-4; dvije ustanove potvrde interes | (iznos je u privatnoj mapi cijene), 2 tjedna |
| 3. Odluka o nastavku | rezultat koraka 2 prema ciljevima | — |
| 4. Puna gradnja (B i C) | Ustav v1.6, val 2, pravno mišljenje, DPIA | (iznos je u privatnoj mapi cijene) ((iznos je u privatnoj mapi cijene)), 12 tjedana |

## 6. Otvorene vlasničke odluke

| Oznaka | Pitanje | Zašto |
|---|---|---|
| O-1 | Je li provjera citata (A) dio D-260 (val 2) ili zasebna funkcija koja može ranije? | Ne treba vanjske izvore ni postotak. |
| O-2 | Smije li semantički sloj (BGE-M3) za parafraze i prijevod? | D-260 t. 4: semantička usporedba AI modelom traži novu odluku. |
| O-3 | Pohrana po vrsti izvora: samo otisci svugdje, ili cijeli tekst za otvorene repozitorije? | D-260 t. 5 (a) i tablica od 1,57 TB pretpostavljaju različito. |
| O-4 | Mehanizam kao zasebni servis i repo (B), s vlastitim proračunom? | Odvaja teški pogon od vlaka. Proizvodno ostaje dodatak Ducture. |
| O-5 | Pozicioniranje uz Srčevu nacionalnu licenciju: prvo privatna učilišta i hrvatski citati, ili čekati kraj licencije? | D-260 t. 6 (b) pretpostavlja da ustanove plaćaju Turnitin, a javne ga ne plaćaju. |
| O-6 | Prva faza od (iznos je u privatnoj mapi cijene): kad i uz koje dvije ustanove? | Poslovna odluka. |

### 6.1 Preporuka za svaku odluku (istraživanje 12. 12. 2026.)

Preporuke je napisala sesija LAB-SIGURNOST. **Daniel ih je potvrdio sve 12. 12. 2026.** (u istoj sesiji: „Potvrđujem se.”, odgovor na „potvrđujem sve”). O-1 do O-6 su time ODLUČENO, a u `docs/ductus/DECISIONS.md` ih upisuje orkestrator, kao dopunu D-260. Pravna mjesta nisu pravni savjet i idu u pravno mišljenje (D-55). Iz O-1 slijedi zadatak provjere citata, koji orkestrator upisuje u `red.json`.

**O-1: provjera citata odmah, kao zasebna funkcija pisanja, izvan D-260.**
- **Zašto nije D-260.** D-260 blokira postotak, vanjske izvore i usporedbu tipa Turnitin. Provjera citata nema ništa od toga.
- **Što je već odlučeno.**
  - D-25: citiranje i bibliografija iz zajedničkog paketa s Lektom.
  - D-32: student dobiva sve funkcije pisanja, uključujući citiranje i bibliografiju.
  - D-48: postojanje DOI-ja i URL-a, „bez suda o studentu”.
  - `docs/PRODUCT.md` §10 kao funkciju navodi „usklađivanje citata i bibliografije”.
- **Što već postoji u kodu.**
  - SRV: `server/domain/citation/` i `bibliography-import/`, ugovor `citation-check-v1`.
  - WEB: `packages/lekta/src/citations/` (`author-year.ts`, `parse-reference.ts`, `faculty-styles.ts`), profil `fpzg.json` i `host/editor/bibliography/`.
- **Uvjeti.**
  - Deterministička pravila iz profila fakulteta (pravila 12 i 13).
  - Bez postotka (pravilo 2).
  - Isti prikaz za studenta i nastavnika (pravilo 5).
  - Bez riječi iz Rječnika.
  - Nikakav tekst ne ide vanjskom servisu.
- **Prvi korak.** Orkestrator upisuje zadatak u `red.json`. Prije gradnje treba provjeriti što od „navod bez unosa / unos bez navoda / stranica uz doslovni citat” `author-year.ts` već radi.

**O-2: semantički sloj ne sada; kasnije samo kao drugi stupanj i najprije za prijevod.**
- **Zašto ne sada.**
  - Nema objavljenih mjera točnosti BGE-M3 na hrvatskom.
  - MIRACL od slavenskih jezika ima samo ruski.
  - Češki rad COSTRA (arXiv 1912.01673, 2506.20203) pokazuje da rečenični vektori nasjedaju na površinsku sličnost.
  - Sličnost po značenju ne kaže zašto su tekstovi slični. Ista tema i uobičajene fraze izgledaju kao preuzimanje, pa bi nalaz postao prešutna presuda (pravilo 1).
  - Čestina prijevoda s engleskog kao stvarnog problema u Hrvatskoj nije dokazana. Jači pokretač je pisanje uz ChatGPT, a njega ovaj alat ne hvata.
- **Kad da.** Kad u Lab istraživanju postoji označen hrvatski testni skup s mjerenom preciznošću. Skup treba imati ispravno parafrazirano i citirano, uobičajene fraze struke i parove hrvatski–engleski. Polazište je korpus parafraza iz doktorata T. Vrbaneca (Sveučilište u Rijeci).
- **Kako.**
  - Samo kao drugi stupanj nad doslovnim kandidatima, nikad kao samostalni detektor.
  - Prvi slučaj je prijevod, jer ga doslovni sloj po definiciji ne može uhvatiti, a Turnitin ga nudi.
  - Za prijevod doslovni kandidati ne postoje, jer prevedeni odlomak i engleski izvor nemaju zajedničkih riječi, pa ih otisci i BM25 (§3.2) ne mogu dohvatiti. Zato prijevod dobiva vlastiti, međujezični prvi stupanj. U prvoj verziji to je usporedba vektorima nad cijelom zadanom literaturom (izvor (a)), koja je dovoljno mala da se cijela usporedi. Međujezični dohvat nad Hrčkom, Dabrom i webom (npr. strojni prijevod upita ili višejezični rijetki indeks) ne obećava se. On traži zasebno mjerenje i novu odluku.
  - Prikaz je „moguća sličnost po značenju”, uz izvorni odlomak usporedno.
  - Model radi lokalno i ne trenira se na radovima.
  - AI akt to ne čini visokorizičnim (Service Desk), ali se upisuje u DPIA.

**O-3: pohrana po vrsti izvora.**

| Izvor | Što se čuva | Koliko | Osnova |
|---|---|---|---|
| (a) Zadana literatura | Samo otisci s tajnim ključem (HMAC), metapodaci i pokazivač na nastavnikov primjerak. Odlomak za prikaz se čita iz nastavnikova primjerka u trenutku prikaza. | dok traje kolegij | ZAPSP čl. 188 (rudarenje), uz poštivanje pridržaja; D-260 t. 5 (a) |
| (b) Hrčak, Dabar | Otisci za sve; cijeli tekst samo gdje je licencija CC (BY, BY-NC ili slična). Bez licencije ili kad je nejasna, samo otisci. Prikaz je kratki odlomak, poveznica na zapis i navod „HRČAK”. | do ponovnog dohvata | politika Hrčka (obavijest prije dohvata), licencija rada, čl. 188 |
| (c) Radovi u Ducturi | Šifrirani cijeli tekst i otisci, samo unutar iste ustanove (ne dijeli se među ustanovama). Završni i diplomski radovi u Dabru su već javni i vode se kao (b). | rok po D-30, određuje fakultet | fakultet je voditelj obrade (čl. 6 (1) (e) GDPR-a, javni zadatak), Ductura izvršitelj (čl. 28); D-260 t. 5 (c) |
| (d) Web | Otisci i kratki odlomak, koji se briše nakon provjere. Poštuje se robots.txt i strojno čitljiv pridržaj rudarenja. | samo dok traje provjera | čl. 188; i dalje čeka ugovor o obradi (D-260 t. 5 (d)) |

- **Zašto otisci s ključem.** Obični hash kratkih n-grama riječi može se obrnuti pogađanjem iz rječnika, pa sam hash nije zaštita. Otisak s tajnim ključem jest.
- **Što pravnik treba reći.** Dva otvorena pitanja: je li otisak „umnožavanje” i je li provjera podudarnosti „rudarenje teksta”. Tumačenja nema ni u praksi ni u literaturi.
- **Tablica pohrane.** Prema ovom modelu tablica od 1,57 TB se smanjuje, jer se PDF-ovi i cijeli tekstovi bez licencije ne čuvaju.

**O-4: da, poseban servis i repo, ali tek od koraka 4.**
- **Koraci 1 do 3.**
  - Provjera citata ide u postojeći WEB/SRV.
  - Mjerenje doslovnog sloja ide u Lab istraživanje.
  - Za to novi repo ne treba.
- **Od pune gradnje.**
  - Vlastiti repo, pogon i CI.
  - SRV prema njemu ima ugovor: šalje tekst predanog rada, prima nalaze (odlomak, izvor, je li citiran).
  - Podaci ostaju u EU, a načela prava i RLS-a ista su kao u SRV-u.
- **Zašto.**
  - Indeksi od stotina GB i periodični dohvat korpusa ne smiju ulaziti u WEB/SRV vlak ni usporiti CI.
  - Sastav i ritam izdanja su drugačiji.
  - Proizvodno ostaje dodatak Ducture (D-260 t. 1).

**O-5: ne natjecati se s besplatnim Turnitinom; dopuna za javne ustanove i puna provjera za privatna učilišta.**
- **Stanje.**
  - Javne ustanove imaju Turnitin besplatno, a plaća ga Ministarstvo.
  - Privatna učilišta nemaju nacionalnu licenciju. To je oko 10 % studenata: AZVO 2024./2025. daje zbroj privatnih redaka od oko 14.900 od 154.601, što je izračun sesije i treba ga potvrditi tablicom DZS-a. Primjeri su Algebra 2.312, Libertas 2.143, VERN' 1.460, ZŠEM 663 i Effectus 308.
- **Prijedlog.**
  - **Svima, u sklopu Ducture:** provjera citata, hrvatski izvori i kontekst citata uz povijest pisanja, kao dopuna Turnitinu, a ne zamjena.
  - **Puna provjera podudarnosti:** prvo privatnim učilištima.
  - **Kasnije:** regija sa sličnim jezicima. Srbija ima samo tanku licenciju iThenticate po bodovima, uz zastoje u nabavi.
  - **Javnim ustanovama:** tek s izmjerenim rezultatima, kad se licencija obnavlja (kupuje se po godinama).
- **Što to mijenja.** Mijenja se tekst pozicioniranja iz D-260 t. 6 (b) („da ne moraju plaćati Turnitin”). To traži Danielovu dopunu odluke.
- **Cijene.** Javnih cijena nema. Orijentir iz drugih zemalja je ~(iznos je u privatnoj mapi cijene) po studentu godišnje, i to je neprovjereno za Hrvatsku.

**O-6: prvu fazu ne plaćati sada od (iznos je u privatnoj mapi cijene); napraviti je gotovo bez troška, a platiti samo pravno mišljenje.**
- **Što ne košta.**
  - Obavijest Hrčku.
  - Čitanje Pravilnika sustava Dabar i popis repozitorija s dozvolom.
  - Testni skup od 600 slučajeva s izmišljenim tekstovima i javnim izvorima u Lab istraživanju.
  - Mjerenje doslovnog sloja na otvorenom softveru (OpenSearch ili Tantivy).
  - To je rad sesija, ne vanjski trošak.
- **Što se plaća.** Pravno mišljenje o autorskom pravu (O-3 i D-55, potrebno ionako).
- **Dvije ustanove.**
  - FPZG kao akademski partner: već je pilot (D-29) i ima pravilo citiranja koje Ductura već modelira.
  - Jedno privatno učilište s mnogo završnih radova kao prvi kupac. Algebra i Libertas su najveći. Prvo ih treba pitati što danas koriste.
- **Novac.**
  - Prvo provjeriti inovacijske vaučere za MSP (eufondovi.gov.hr).
  - Proof of Concept HAMAG-BICRO-a ((iznos je u privatnoj mapi cijene)) je prespor za dvotjedni korak, ali je primjeren za punu gradnju.
  - Prije bilo kakvog troška pitati Srce (antiplagijati@srce.hr) o planu licencije nakon 2025./2026.

## 7. Izvori

- Srce, Izvješće o radu 2025. (srce.unizg.hr, Izvještaji o radu).
- Đurđević, A., Kučina Softić, S., Stipić, D. (2026.). Vjesnik bibliotekara Hrvatske 69(3), 127–152. doi:10.30754/vbh.69.3.1977.
- Hrčak, politike: hrcak.srce.hr/en/politike. Dabar, politike repozitorija: dabar.srce.hr/en/politike-repozitorija.
- Zakon o autorskom pravu i srodnim pravima, NN 111/2021, čl. 187 i 188.
- EU AI Act Service Desk, Education and vocational training.
- Foltýnek, T. i dr. (2020.). Testing of support tools for plagiarism detection. IJETHE 17, 46. doi:10.1186/s41239-020-00192-4.
- Schleimer, S., Wilkerson, D., Aiken, A. (2003.). Winnowing. SIGMOD. doi:10.1145/872757.872770.
- Chen, J. i dr. (2024.). BGE M3-Embedding. arXiv:2402.03216. Model card: huggingface.co/BAAI/bge-m3.
- Potthast, M. i dr. (2014.). Overview of PAN 2014. CEUR-WS Vol-1180.
- Ljubešić, N., Lauc, D. (2021.). BERTić. arXiv:2104.09243. CLASSLA-Stanza.
- docs.copyleaks.com; stranice pomoći Turnitina (Translated Matching, AI writing).
