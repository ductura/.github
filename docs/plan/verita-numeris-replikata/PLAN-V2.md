# Verita, Numeris i Replikata: plan v2

**Verzija 2.0, 12. prosinca 2026. Status: prijedlog.**

Ovaj dokument zamjenjuje v1 (12. 12. 2026., 27 stavki, 54–100 osoba-dana). Nije nalog za rad. Posao ulazi samo kroz `red.json`, preko orkestratora (`red-uredi.mjs`, zatim NALOG). Oznake stavki vrijede samo unutar ovog plana. Linear je samo trag.

## 1. Što se promijenilo prema v1

| Promjena | Razlog |
|---|---|
| 27 stavki postalo je 48 | Velike stavke razdvojene su po repou i na jedan PR (V01, V02, V04, V05, V08, N02, N07, R03, R06). Dodane su stavke koje v1 nema (Z00, Z04–Z07b, N00, X01, X02, P00). |
| Svaka stavka ima repo, vlasnika, Risk i procjenu od/najvjerojatnije/do | V1 nema rizik, vlasnika ni najvjerojatniju procjenu. Osam stavki v1 imalo je repo samo „Ductura”. |
| Uvjet F4 uklonjen | Daniel ga je ukinuo 10. 12. 2026. Z00 ga uklanja iz plana i tragova. |
| Dodani pravni temelj i zaštita podataka (Z04) te uvjeti kataloga (Z05) | V1 ih spominje usput, bez stavke. |
| Dodana pravila otiska (Z06) i zastavice po modulu (Z07a, Z07b) | NFC i NFD daju različit otisak. Isključenje po modulu v1 traži, ali ga nitko ne gradi. |
| Ispravljeno postojeće stanje | Provjera citata nema pozivatelja u WEB-u. Postoje tri rječnika ishoda, a ne dva. N06 izračun već postoji. Pojedinosti u odjeljku 4. |
| Ažurirani vanjski izvori | Crossref limiti od 1. 12. 2025., RO-Crate 1.3, ZAPSP čl. 187 i 188. Pojedinosti u odjeljku 6. |
| Dodano zajedničko pravilo prihvata | Vrijedi za svaku PR stavku (odjeljak 7). |
| Zbrojevi računani skriptom | Brojke u odjeljku 8 dolaze iz `stavke-v2.json`, ne napamet. |
| Dodana rezerva od 20 % | Za pregled kritičnih PR-ova i čekanje CI-ja. Navedena je zasebno, izvan zbroja. |
| Ispravke dokumenta | Nedefinirane oznake, neprovjerljiv izvor U1, trag DAN-1524 i R05 (odjeljak 11). |

## 2. Odluka i smještaj

Sva tri modula ulaze u Ducturu kao jedan proizvod. Svaki modul ima svoju zastavicu, zadano isključenu (Z07a, Z07b).

| Modul | Gdje živi logika | Gdje ga korisnik nalazi | Napomena |
|---|---|---|---|
| Verita | Lekta. Logika služi i Lekti i Ducturi. | Lekta uz bibliografiju; Ductura uz izvor | Ductura logiku dobiva kroz pin `272ea0f` i adapter izvan pina (`packages/lekta/ductura/adapteri.ts`). Pin se ne prepravlja ručno. |
| Numeris | Samo Ductura (SRV i WEB) | Ductura uz statističku analizu i označenu brojku | Gradi na postojećoj stranici analize. |
| Replikata | Samo Ductura (SRV i WEB) | Ductura uz pokretanje analize, radnja „Ponovi izračun” | Dokazuje ponovljivost izračuna, ne neovisnu replikaciju istraživanja (Z03). |

Zasebni proizvodi dolaze tek nakon dokaza, kroz P02 i P03. Do tada nema treće prijave, nove baze, novih poslužitelja ni zasebne cijene.

Izvorni PDF uz v1 uspoređuje četiri mogućnosti: sve u Lekti, sve u Ducturi, tri aplikacije i dva postojeća proizvoda. V2 zadržava ishod v1: dva postojeća ulaza (Lekta i Ductura), bez treće aplikacije.

## 3. Pravila koja vrijede za cijeli plan

- Posao samo iz `red.json`. Jedan zadatak je jedan PR. Jedan vlasnik po datoteci i grani.
- Kritično (Risk: critical) traži neovisni pregled ODOBRENO na točnom headu prije spajanja. U ovom planu to su N05 (stanje dokumenta i dnevnik pisanja) i X01 (sigurnosni pregled).
- Sigurnosni nalazi idu samo privatnim kanalom. Ovaj dokument ih ne sadrži.
- Samo sintetički podaci. Nikad stvarni studentski radovi ni podaci.
- Svi tekstovi za korisnika su na hrvatskom, u `locales`.

## 4. Postojeće stanje

Revizije: SRV `origin/main` 36fca23d (ista kao u v1). WEB `origin/main` 7133af60 (v1 je čitao 4bd37d4; datoteke W1–W9 postoje i presude vrijede na novom mainu). Lekta master 562b979 (ista kao u v1). Sve ispod utvrđeno je čitanjem koda 12. 12. 2026. Testovi nisu pokretani.

### 4.1 Što iz v1 ostaje točno

- L3 je stari prijedlog i nije izveden (Lekta `docs/design/citation-existence-verification.md:3`).
- L1 ima provjeru na zahtjev i oznaku povučenog rada. Oznaka se čita samo iz `updated-by` i samo uz found (Lekta `src/citations/verify-existence.ts`). G1 (Lekta PR #309) to dokumentira.
- L2 traži znakove i brojke u tekstu, a ne matematičku vezu (Lekta `src/analysis/source-claim-check.ts:1-11`).
- Pin `272ea0f` ima 418 datoteka: 415 Lektinih i 3 nove iz zakrpe (WEB `packages/lekta/LEKTA-PIN.json:3-4`, `packages/lekta/ductura/pin.test.ts:21,27`).
- Lekta master je 11 commita ispred pina i mijenja 15 datoteka. Presjek s datotekama pina je prazan. Razlika je danas bezopasna, ali raste (X02).
- W7 i W8 pokrivaju lokalnu usporedbu navoda: `checkQuote` (`packages/app/src/host/editor/stem/quote-check.ts:78`) i `judgeQuote` (`src/components/editor/sources/proofs/quote-match.ts:40`). Rade samo na uređaju.
- V15 ima tri analize (frequencies, descriptive, correlation), sve u inačici 1.0.0 (SRV `server/domain/analysis/registry.ts:25-41`).
- Zastavica analize je zadano isključena. Lokalna iznimka traži `DUCTUS_ANALYSIS_LOCAL=1`, development, fake-oidc i nepostavljen `DUCTURA_DEPLOYMENT`; inače 404 (SRV `server/http/analysis/index.ts:36,38-56`).
- Izračun vraća inačicu, `datasetSha256`, `resultSha256`, `rowCount` i `result`, i ništa ne sprema (SRV `server/domain/analysis/run.ts:19-26,166-175`).
- Granice V15: 500 redaka, 12 stupaca, 64 znaka u ćeliji, 131 072 B tijela, 50 kategorija, prazno je `null`, prazan tekst daje `cell_empty_text` (SRV `server/domain/analysis/dataset.ts:8-14,166-167`).
- Otisci iz zajedničkog primjera (odjeljak 5) podudaraju se: provjereno stvarnim `runAnalysis` i neovisnom JCS implementacijom.
- G3 (WEB #1941) i G4 (SRV #1493) spojeni su kroz vlak. Stanje CLOSED znači squash kroz vlak, ne odbijanje.

### 4.2 Ispravke i dopune prema v1

| Nalaz | Dokaz | Što mijenja |
|---|---|---|
| Provjera citata nema pozivatelja u WEB-u. `postaviDucturaAdaptere` postoji samo u `packages/lekta/ductura/*`, `README.md:47` i komentaru `dict/pogon.ts:37`. Jedina iznimka izvan paketa je popis izuzeća u `src/client/no-direct-api.test.ts`. Ugrađena Lekta zato daje `unchecked` (`adapteri.test.ts:105-115`). | WEB grep, 12. 12. 2026. | V01 nije popravak greške koju korisnici vide, nego preduvjet za prvo uključenje (V01a). |
| Četiri razlike WEB–SRV: (1) SRV šalje HTTP 200 s `not-found`, adapter postavlja `ok` za svaki 2xx, a čitač za DOI pretvara `res.ok` u found; (2) SRV šalje polje `retraction`, a čitač traži `message.updated-by`; (3) adapter šalje `query.bibliographic`, `rows` i `select`, a `referenceQuery` je zatvoren, pa bi SRV vratio 422 koji čitač pretvara u `unchecked`; (4) ugovor vraća `candidate`, a čitač traži `message` ili `message.items`. | (1) SRV `server/http/citation-check.ts:104`, WEB `packages/lekta/ductura/adapteri.ts:69-77`, `packages/lekta/src/citations/verify-existence.ts:250-262`; (2) SRV `server/contracts/routes/citation-check.ts:31-36,51-62`, WEB `verify-existence.ts:50-58,255-257`; (3) WEB `adapteri.ts:36-55`, SRV `server/contracts/routes/citation-check.ts:15-21,46`, WEB `verify-existence.ts:271`; (4) SRV `server/contracts/routes/citation-check.ts:80-92`, `server/http/citation-check.ts:101-102`, WEB `packages/lekta/src/citations/bibliography-enrichment.ts:129-132`, `PRILAGODBE.patch:213-260` | V01c i V02a. Popravak ide u adapter, ne u čitač u pinu. |
| W4 daje lažnu sigurnost. `laznaRuta` glumi rutu koja vraća sirovi Crossref, a ne SRV oblik. Test zato prolazi unatoč četirima razlikama. | WEB `packages/lekta/ductura/adapteri.test.ts:61-73` | V01c: test na stvarnom obliku ugovora, mora pasti na današnjem kodu. |
| Postoji druga ruta: `student.work-sources.existence`, `POST /api/v1/student/assignments/{assignmentId}/sources/{sourceId}/existence`. Radi samo za spremljen izvor bez DOI-ja i ISBN-a. Ishodi: `found`, `probable`, `not_found`, `not_indexed`, `unchecked`, `has_identifier`. Nema povlačenja ni dopune. Ima ista vrata kao provjera citata. Ni nju WEB ne poziva. | SRV `server/contracts/routes/student-sources.ts:233-271`, `server/http/work-sources/existence.ts:58-130` | Postoje tri rječnika ishoda (Lekta, citations, work-sources), a ne dva. V02b ih usklađuje. |
| 429 nedostaje u ugovoru. Popis ERRORS nema 429, a ruta ga šalje za vlastito ograničenje (1 poziv u sekundi, `server/http/crossref-gate.ts`). Crossrefov 429 i 503 postaju 503 bez Retry-After. | SRV `server/contracts/routes/citation-check.ts:23-29`, `server/http/citation-check.ts:95-97`, `server/source-lookup/citation-check.ts:352-355,372-376` | V01b. |
| Povlačenje se uzima samo uz podudaran DOI. Povučen rad nađen po naslovu nikad nije označen. Lekta za pogodak po naslovu traži točan identitet. | SRV `server/source-lookup/citation-check.ts:414-415`; Lekta `verify-existence.ts:213-217` | V04b i novi slučaj u V08a. |
| Izračun za N06 već postoji. Uzoračka devijacija dijeli s n−1; za konstantan niz ili n<3 r je null; nedostajuće vrijednosti brišu se po parovima. WEB već prikazuje opisnu statistiku i korelaciju. | SRV `server/domain/analysis/descriptive.ts:108`, `correlation.ts:1,9-13,26-28`; WEB `ResultView.tsx`, `format.ts` | N06 je samo veza s brojem u radu. Procjena smanjena s 3–5 na 1–2 dana. |
| WEB stranica analize već postoji: učitavanje CSV-a, prepoznavanje vrsta, odabir analize, primjeri i rezultat. | WEB `packages/app/src/host/analysis/**`; rute `packages/app/app/(host)/student/statisticka-analiza/page.tsx` i `.../nastavnik/statisticka-analiza/page.tsx` | Numeris i Replikata grade na njoj, ne na novom ekranu (N02b, R02). |
| Katalog ne vraća `maxColumnNameLength`. WEB granicu drži upisanu (`MAX_COLUMN_NAME_LENGTH = 40`). | SRV `server/http/analysis/index.ts:73-91`; WEB `packages/app/src/host/analysis/api/limits.ts` | N01: katalog vraća sve granice koje WEB koristi. |
| Granice koje v1 ne navodi: najveća apsolutna vrijednost broja 1e15, −0 postaje 0, duljina u kodnim točkama, tablica bez redaka daje `no_rows`, ime stupca do 40 znakova, najviše 12 varijabli. | SRV `dataset.ts:21`, `dataset.ts:163`, `dataset.ts:8-14`, `registry.ts` | N01, Z06. |
| Zaokruživanje u kodu je `Number(x.toFixed(6))`, a ne „polovice naviše” iz v1. | SRV `descriptive.ts:20-25` | N03: pravilo usporedbe uskladiti s kodom ili ga izričito promijeniti. |
| Poredak frekvencija: po broju silazno, kod jednakog broja po hrvatskoj abecedi. | SRV `frequencies.ts:132-134` | N03: kategorije se uparuju po vrijednosti, ne po položaju. |
| Zahtjev analize ima zatvorene ključeve. Nepoznata inačica daje `unknown_analysis_version`. | SRV `run.ts:51,133`, `run.ts:143-144` | R01: opis analize mora biti zaseban format. |
| Zakrpa mijenja `titleScore` u dopuni. Ductura i Lekta već danas daju različit `score` za isti naslov. | WEB `PRILAGODBE.patch:238-250` | V08a: razlika se unaprijed označava. |

## 5. Tokovi i zajednički primjer

### 5.1 Verita

Korisnik bira provjeru bibliografije. Najprije vidi lokalna upozorenja. Zatim odlučuje želi li provjeru u katalogu i vidi koji podaci odlaze s uređaja. Odabire sporni navod. Uz njega dobiva usporedni prikaz polja, obavijest o naknadnim izmjenama i mjesto doslovnog navoda, kad postoji odgovarajući izvor.

| Os provjere | Pozitivan rezultat | Granica zaključka |
|---|---|---|
| Identifikator | Katalog vraća isti normalizirani DOI | Naslov i autori mogu se razlikovati. |
| Podaci o izdanju | Vidljivo je koja se polja slažu i koja su izostala | Pretraživanje po sličnom naslovu daje kandidata. |
| Naknadna obavijest | Vrsta i izvor objave vezani su uz isti rad | Odsutnost obavijesti ne jamči da rad nije povučen. |
| Doslovni navod | Poklapanje u čitljivom izvorniku i mjesto | Podudaranje s bilješkom ne potvrđuje mjesto u izvorniku. |
| Obuhvat | Navedene su provjerene stranice i katalog | Sken bez teksta ili neprovjerene stranice ograničavaju zaključak. |

Uz izvor uvijek stoje „Što je provjereno” i „Što još mogu provjeriti”. Za domaće publikacije bez rezultata nudi se ručni pregled Hrčka, Dabra ili izdavača. Novi automatizirani izvor uvodi se tek nakon provjere prava, pokrivenosti i postupanja s pogreškama (Z05).

### 5.2 Numeris

Korisnik odabire vlastiti rezultat V15 i označava vrijednost u konkretnoj verziji rada. Bira kategoriju i nazivnik. Prije potvrde vidi brojnik, nazivnik, izostavljene vrijednosti, jedinicu i pravilo prikaza. Klik na brojku ponovno prikazuje račun. Kad se promijeni ulaz, sustav traži obnovu provjere.

- Prva isporuka obuhvaća samo povezani broj i poznate stupce.
- Udio među valjanim odgovorima je broj pojavljivanja podijeljen s `n`. Udio u svim redcima ima nazivnik `rowCount`.
- Prije veze s V15 dolazi jeftina provjera bez podataka (N00): je li postotak ostvariv uz zadani n, jesu li t, df i p usklađeni.
- U prvom prototipu veza postoji samo u sesiji. U dnevnik pisanja ništa se ne upisuje tiho (N05).

### 5.3 Replikata

Korisnik uz završen izračun odabire „Spremi opis analize”. Pregledava što izlazi. U novoj sesiji učitava opis i odvojeno pribavlja dopušteni skup. Sustav provjerava inačicu, ulaz i izbor varijabli. Tek zatim izvršava postupak i uspoređuje rezultat. V1 ne izvodi korisnički kod.

| Uvjet | Ishod |
|---|---|
| Datoteka nije dostupna | „Za ponavljanje odaberite skup podataka.” |
| Razlikuju se ulaz ili parametri | „Podaci ili odabir varijabli razlikuju se.” Novi izračun je zasebna usporedba. |
| Nema tražene inačice | „Ova inačica analize nije dostupna.” Bez tihe zamjene. |
| Isti ulaz, postupak i rezultat nakon izvršenja | „Izračun je ponovljen s istim rezultatom.” |
| Isti ulaz i postupak, rezultat se razlikuje | Prikazati odstupanje i tražiti tehničku provjeru. |
| Ponovljen rezultat, druga tvrdnja u radu | Replikata potvrđuje izračun. Numeris prikazuje razliku u tekstu. |

Opis analize je zaseban format, ne dio zahtjeva V15. Za izvoz se cilja RO-Crate 1.3 i profil Process Run Crate (R01). Ponovljiv izračun ne potvrđuje istinitost ulaznih podataka ni ispravnost metode.

### 5.4 Zajednički primjer

Svi su brojevi izmišljeni. U izvornom izvještaju ankete na tiskanoj stranici 7 piše „Šest od osam valjanih odgovora bilo je potvrdno.” Ispred prve tiskane stranice su dvije nenumerirane stranice, pa je to u PDF-u deveta stranica. Student uz izvor povezuje navod i u rezultatima označava „60 % valjanih odgovora bilo je potvrdno.”

1. Verita razlikuje tiskanu stranicu 7 od PDF stranice 9. Ako preslikavanje nije poznato, traži uvid, bez automatskog upozorenja da je broj pogrešan.
2. Numeris pokazuje 6 / 8 = 75 % i 6 / 10 = 60 %. Uz osnovicu valjanih odgovora navedeni iznos je 15 postotnih bodova niži.
3. Replikata ponavlja tablicu učestalosti. Promjena jednog odgovora iz Da u Ne daje 5 / 8 = 62,5 %. Sama zamjena redoslijeda redaka mijenja ulazni otisak, iako sažetak ostaje isti.
4. Ako se uklone svi odgovori, udio među valjanima nije definiran. Ne prikazuje se 0 %.

**Ulaz za lokalnu provjeru V15**, bez pristupa stvarnom studentskom radu

```json
{"analysisId":"frequencies","analysisVersion":"1.0.0","variables":["odgovor"],"columns":[{"name":"odgovor","kind":"category"}],"rows":[["Da"],["Da"],["Da"],["Da"],["Da"],["Da"],["Ne"],["Ne"],[null],[null]]}
```

**Očekivano polje rezultata**, izračunano odvojeno od Ducturina koda

```json
{"kind":"frequencies","columns":[{"name":"odgovor","n":8,"missing":2,"values":[{"value":"Da","count":6,"share":0.75},{"value":"Ne","count":2,"share":0.25}],"otherCount":0}]}
```

Za ovaj ograničeni kontrolni primjer izračunati su otisci deterministički poredanog JSON-a. Ugovor koristi SHA-256 nad JCS zapisom objekta `{dataset: {columns, rows}, variables}` i zasebno nad objektom `result`. Inačica metode provjerava se i zasebno. U v2 su otisci provjereni stvarnim SRV `runAnalysis` i neovisnom JCS implementacijom; podudaraju se (odjeljak 4.1).

| Inačica ulaza | datasetSha256 | resultSha256 |
|---|---|---|
| Izvorni | `49021a0010be18dac242bb3ed73187e8517fe2d120bf5805b55cd7900a48d109` | `1c6d313af5888d8249e1e47bea30a2b7324ff6f6add764d826ddd11fdd59835d` |
| Redci obrnutim redom | `731df60f449f41b23fb08cd401dba02ea6c8b300297f92b15acc82d1c77098ca` | `1c6d313af5888d8249e1e47bea30a2b7324ff6f6add764d826ddd11fdd59835d` |
| Prvi Da postaje Ne | `7ab4d9b602702343b6846f0594d51b71db4df0b7ec1589abd49a009c89bf5764` | `9425a8abb9848a228ab827946d513b07e0404b13444d8dad06ca921f70235a16` |

Otisak ne jamči tko je stvorio datoteku. Ako netko izmijeni i datoteku i opis, podudaranje samo po sebi nije potvrda izvornosti. Ne proglašavati ovakav opis potpisanim dokazom. Sam otisak također može otkriti informaciju o malom ili lako predvidivom skupu. Podliježe istom pregledu svrhe i primatelja.

### 5.5 Pravilo otiska: NFC i brojevi (Z06)

- RFC 8785 (JCS) ne normalizira Unicode. „č” kao jedan znak (NFC) i „c” s kombinirajućim znakom (NFD) daju različit SHA-256. U hrvatskim DOCX i XLSX datotekama mogu se pojaviti oba oblika.
- Prijedlog: ulaz se normalizira u NFC prije kanonizacije, ili se izričito odluči da ne, s razlogom. Odluka je izvan RFC-a i mora prethoditi prvom otisku u Numerisu i Replikati.
- Brojevi: −0 postaje 0, najveća apsolutna vrijednost je 1e15 (SRV `dataset.ts`). Serijalizacija brojeva prema odjeljku RFC 8785 o brojevima (vanjski izvještaj ga pamti kao §3.2.2.3, uz oznaku [Z]).
- Postojeći vektori u ovom primjeru i u SRV zlatnim primjerima su samo ASCII. Zato ne provjeravaju pravilo NFC. Z06 dodaje vektore s dijakritikom u oba oblika.

## 6. Vanjske činjenice

Oznake: [P] provjereno u primarnom izvoru ili živim pozivom javnog API-ja 12. 12. 2026.; [S] sekundarni izvor; [Z] zaključak, nije provjereno. Nijedan podatak o projektu nije poslan vani.

### 6.1 Crossref

| Činjenica | Oznaka | Stavka |
|---|---|---|
| Ograničenja od 1. 12. 2025.: javni bazen DOI 5/s, upiti 1/s, istodobnost 1; polite bazen (uz `mailto`) DOI 10/s, upiti 3/s, istodobnost 3; Plus 150/s uz API ključ. | [P] | Z05, V01b |
| Zaglavlja `x-rate-limit-limit`, `x-rate-limit-interval`, `x-concurrency-limit` potvrđena živo. | [P] | V01b |
| Dokumentacija ne spominje `Retry-After`. Uz 429 kaže samo da treba pričekati i smanjiti brzinu. | [P] | V01b |
| `select` ne radi na `/works/{doi}`: vraća HTTP 400 `parameter-not-allowed`. Radi samo na popisnim rutama. | [P] | V02a |
| Nepostojeći DOI vraća HTTP 404. HTTP 200 s `not-found` je odluka Ducturina omotača, ne Crossrefa. | [P] | V01b, V01c |
| `updated-by` je na zapisu izvornog rada. Element nosi `type` (viđeni `retraction`, `correction`) i `source` (`publisher` ili `retraction-watch`). `relation` je prazan na testiranom radu. `update-to` stoji na zapisu obavijesti. | [P] | V04a, V04b |
| Kategorije Retraction Watch CSV-a razlikuju se od tipova ažuriranja u Crossrefovoj shemi. Treba tablica preslikavanja. | [P] | V04a |
| Retraction Watch CSV postoji u GitLabu i ažurira se svaki radni dan. Licencija nije potvrđena. | [P], licencija nepotvrđena | Z05 |
| Labs API za RW oznake ukinut je za nove podatke. | [P] | nema |
| `mailto` služi samo tehničkom rješavanju problema. Treba generička adresa službe, ne osobna. | [P] | Z04 |
| Upit po naslovu uvijek vraća rangiranu listu, i za besmislen upit. Treba prag i provjera više polja. | [Z] | V03, V04b |

### 6.2 DataCite

- Javni API vraća samo DOI-je u stanju Findable [P]. DOI u stanju draft ili registered izgleda kao nepostojeći; to se ne smije prikazati kao dokaz nepostojanja [Z].

### 6.3 RO-Crate

- RO-Crate 1.2 je Recommendation od 4. 6. 2025. RO-Crate 1.3 je Recommendation od 22. 6. 2026. i navodi 1.2 kao prethodnu [P]. V1 cilja 1.2 i u tome je zastario.
- Profili izvođenja Process Run Crate, Workflow Run Crate i Provenance Run Crate (WRROC) postoje kao zasebni profili. Spominje se Process Run Crate 0.6. Status profila nije izričito naveden [P za postojanje].
- Process Run Crate opisuje jedno pokretanje programa s ulazima i izlazima, pa je najbliži Replikati [Z].

### 6.4 Hrčak i Dabar

- Oba imaju OAI-PMH (živi Identify) [P]. Hrčak: formati `oai_dc`, `mods`, `oai_openaire`. Dabar: uz to i `oai_datacite`.
- Uvjeti automatiziranog pristupa i licencija metapodataka nisu pronađeni. Tekst Pravilnika Dabra nije pročitan [P, negativan nalaz].
- OAI-PMH je protokol za skupni dohvat, ne za pretragu po naslovu [Z]. Prije bilo kakvog povezivanja treba upit SRCE-u (Z05).

### 6.5 Postojeći alati (prior art)

| Alat | Što radi | Pouka za plan | Oznaka |
|---|---|---|---|
| Zotero i Retraction Watch | Klijent preuzima RW podatke i provjerava biblioteku lokalno, bez slanja sadržaja | Lokalna kopija RW podataka može biti zadani put za povlačenja, uz potvrđenu licenciju | [S] |
| statcheck | Preračunava p iz statistike i stupnjeva slobode; u validaciji otkrivao oko 60 % prijavljenih statistika | Provjera bez podataka (N00) | [S] |
| GRIM, GRIMMER, R paket scrutiny | Provjerava je li srednja vrijednost ili postotak moguć uz zadani n | Provjera bez podataka (N00) | [S] |
| CODECHECK | Neovisno izvođenje računanja; ishod je certifikat s opsegom; nije replikacija | Replikata dokazuje ponovljivost izračuna, ne replikaciju (Z03, R05) | [S] |
| OpenAlex | Od 13. 2. 2026. traži API ključ | Moguć drugi izvor; trošak ključa uzeti u obzir | [S] |

### 6.6 Pravo i zaštita podataka

Ovo nije pravni savjet. Odluku donosi Daniel (Z04).

- Direktiva (EU) 2019/790: čl. 3 je iznimka za rudarenje teksta i podataka (TDM) u znanstvene svrhe za istraživačke organizacije. Čl. 4 je opća iznimka, uz uvjet da nositelj nije pridržao pravo. Čl. 7(1) proglašava ništetnima ugovorne odredbe protivne čl. 3, 5 i 6, ali ne i čl. 4 [P].
- ZAPSP (NN 111/21): čl. 187 provodi znanstveni TDM za znanstvene organizacije. Čl. 188 je TDM u druge svrhe, samo ako prava nisu izričito pridržana i uz zadržavanje rezultata koliko treba za svrhu [P].
- Usporedba navoda s tuđim tekstom (V05) je TDM-radnja. Ako uslugu pruža sveučilište, najčvršći je čl. 187. Ako je pruža Ductura kao komercijalni servis, kandidat je samo čl. 188 [Z].
- GDPR: popis literature otkriva temu nepredanog rada. Upit katalogu treba minimizirati. Korisnik prije mrežne provjere vidi što odlazi. Prijenos prema Crossrefu i DataCiteu izvan EGP-a nije potvrđen. DPIA se preporučuje za nove obrade [Z].

## 7. Stavke

### 7.1 Zajedničko pravilo prihvata

Vrijedi za svaku PR stavku, uz njezin vlastiti prihvat:

- `ci-ok` zelen na zadnjem headu;
- testovi uz kod;
- samo sintetički podaci (domena `.invalid`);
- hrvatski tekstovi u `locales`;
- promjena ugovora znači podizanje `API_VERSION`, `contracts:generate` i `contracts:breaking`;
- za sučelje: axe bez nalaza, rad tipkovnicom, uski zaslon, ishod ne samo bojom, snimke na 1440, 1250, 1050 i 400 px;
- modul radi samo uz uključenu zastavicu (Z07a, Z07b), a test isključenja vraća dosadašnji tok.

Za stavke iz v1 prvo se navodi prihvat i kontrolni primjer iz v1 (list Prihvat radne tablice), zatim dopuna iz v2. Kad je stavka v1 razdvojena, tekst v1 stoji kod prve nove stavke.

### 7.2 Stavke po cjelinama

#### Odluke

##### Z00 Upisati plan u red.json i ukloniti uvjet F4

| Polje | Vrijednost |
|---|---|
| Repo | Ductus (_raspored) |
| Vlasnik | Orkestrator |
| Risk | low |
| Od / naj / do | 0,5 / 0,5 / 1 |
| Ovisi o | ništa |
| Linear trag | DAN-1589, DAN-1590 |
| PR | ne |
| Iz v1 | nova stavka |

Zašto: Posao dolazi samo iz red.json; Daniel je 10. 12. ukinuo uvjet 'tek nakon F4', a plan i DAN-1589/1590 ga još nose.

Prihvat: Svaka PR stavka ima zapis u red.json (red-uredi.mjs) s vlasnikom, repoom i Risk; F4 uklonjen iz plana i tragova; Linear samo kao trag.

Kontrolni primjer: nije zadan u ulazu; vrijedi provjera ispod.

Provjera: node proturjecja.mjs bez novih nalaza; brojke.mjs vidi nove stavke

##### Z01 Razgraničiti postojeće zadatke i nove potrebe

| Polje | Vrijednost |
|---|---|
| Repo | .github (docs/plan) |
| Vlasnik | Orkestrator |
| Risk | low |
| Od / naj / do | 1 / 1 / 2 |
| Ovisi o | Z00 |
| Linear trag | DAN-1579, DAN-1591 |
| PR | da |
| Iz v1 | Z01 |

Zašto: Bez promjene sadržaja; dodan preduvjet Z00, uklonjena provjera F4.

Prihvat iz v1 (Z01): Za svaku razliku postoji postojeći zadatak ili obrazložen prijedlog. Ne udvostručuju se već obuhvaćeni R1, R2 ili V15.

Kontrolni primjer ili granica iz v1 (Z01): Isti opis pod drugim nazivom ne prolazi kao novi zadatak. Potvrditi uvjete F4, Q-11 i opseg pilota.

Dopuna prihvata u v2: Kao u v1, bez uvjeta F4. Za drugu rutu provjere postojanja (student.work-sources.existence) zapisano što pokriva.

Napomena v2: dopuna prihvata ima prednost. Uvjet F4 iz kontrolnog primjera v1 više ne vrijedi (Z00); Q-11 i opseg pilota i dalje treba potvrditi.

Provjera: pregled dokumenta

##### Z02 Ograničiti zajedničku uporabu Lektine logike (ADR) i pravilo podizanja pina

| Polje | Vrijednost |
|---|---|
| Repo | .github (docs/plan) |
| Vlasnik | Orkestrator + Daniel |
| Risk | low |
| Od / naj / do | 1 / 1,5 / 2 |
| Ovisi o | Z01 |
| Linear trag | DAN-1591, DAN-1579 |
| PR | da |
| Iz v1 | Z02 |

Zašto: Dodano: tko i kada podiže LEKTA-PIN (272ea0f), kako se mjeri razlika prema Lekta masteru (danas 11 commita, presjek s pinom 0) i gdje živi prijevod SRV ishoda (adapter izvan pina).

Prihvat iz v1 (Z02): Zabilježena su dva puta, nastavak s utvrđenom verzijom te moguće izdvajanje nakon odluke. Poznato je tko mijenja izvornik i kako se utvrđuje odstupanje.

Kontrolni primjer ili granica iz v1 (Z02): Bez odluke o novoj distribuciji ostaje postojeća granica. Nema novog repozitorija ni objave paketa.

Dopuna prihvata u v2: Kao u v1 + zapisano pravilo podizanja pina i mjesto prijevoda (adapter, ne čitač u pinu).

Provjera: pregled dokumenta

##### Z03 Dogovoriti što pojedini nalaz dokazuje

| Polje | Vrijednost |
|---|---|
| Repo | .github (docs/plan) |
| Vlasnik | Orkestrator |
| Risk | low |
| Od / naj / do | 2 / 2 / 3 |
| Ovisi o | Z01 |
| Linear trag | DAN-1579 |
| PR | da |
| Iz v1 | Z03 |

Zašto: Dodano izričito: Replikata dokazuje ponovljivost izračuna (isti ulaz, ista inačica, isti otisak), ne neovisnu replikaciju istraživanja.

Prihvat iz v1 (Z03): Tri primjera razdvajaju nesklad, nedostatak podataka i tehnički prekid. Niti jedan ne mijenja dokument, prava, predaju ili ocjenu.

Kontrolni primjer ili granica iz v1 (Z03): Kad nedostaje izvor ili je dozvola nepoznata, rezultat ostaje neprovjeren. Nema zbirne ocjene osobe.

Dopuna prihvata u v2: Kao u v1 + rečenica o granici Replikate u tekstu za korisnika.

Provjera: pregled dokumenta

##### Z04 Pravni temelj i zaštita podataka (TDM, prijenos izvan EGP-a, DPIA)

| Polje | Vrijednost |
|---|---|
| Repo | .github (docs/plan) |
| Vlasnik | Daniel |
| Risk | standard |
| Od / naj / do | 2 / 3 / 5 |
| Ovisi o | Z01 |
| Linear trag | nema |
| PR | ne |
| Iz v1 | nova stavka |

Zašto: Plan ga nema kao stavku. Popis literature otkriva temu nepredanog rada; usporedba navoda s tuđim tekstom (V05) je TDM; ZAPSP čl. 187 vrijedi za znanstvene organizacije, inače čl. 188 uz mogući pridržaj prava. Prijenos prema Crossrefu/DataCiteu izvan EGP-a nije potvrđen.

Prihvat: Zapisana odluka: tko je pružatelj usluge i koji članak vrijedi; minimizacija polja upita; generička mailto adresa; upozorenje korisniku prije mrežne provjere; DPIA za Veritu, Numeris (veza broja) i Replikatu (nazivi varijabli u izvozu). Nije pravni savjet agenta.

Kontrolni primjer: nije zadan u ulazu; vrijedi provjera ispod.

Provjera: Danielova odluka zapisana u docs/plan

##### Z05 Katalozi: licenca, uvjeti i ograničenja poziva

| Polje | Vrijednost |
|---|---|
| Repo | .github (docs/plan) |
| Vlasnik | Orkestrator + Daniel |
| Risk | low |
| Od / naj / do | 1 / 1 / 2 |
| Ovisi o | Z01 |
| Linear trag | nema |
| PR | ne |
| Iz v1 | nova stavka |

Zašto: Plan §10 traži provjeru prava i troška kataloga, ali nema stavku. Crossref limiti promijenjeni 1. 12. 2025.; licenca Retraction Watch CSV-a nepotvrđena; Hrčak i Dabar imaju OAI-PMH bez objavljenih uvjeta automatiziranog pristupa.

Prihvat: Potvrđena licenca RW CSV-a (gitlab.com/crossref/retraction-watch-data); zapisani limiti Crossrefa (javni 5/s DOI, 1/s upit, istodobnost 1; polite 10/s, 3/s, 3); upit SRCE-u (kontakt iz OAI Identify odgovora) poslan uz Danielovo odobrenje i odgovor zapisan.

Kontrolni primjer: nije zadan u ulazu; vrijedi provjera ispod.

Provjera: zapis u docs/plan

##### Z06 Pravila otiska: NFC, brojevi i vektori s dijakritikom

| Polje | Vrijednost |
|---|---|
| Repo | SRV |
| Vlasnik | Poslužitelj |
| Risk | standard |
| Od / naj / do | 1 / 1 / 2 |
| Ovisi o | Z03 |
| Linear trag | DAN-1524 |
| PR | da |
| Iz v1 | nova stavka |

Zašto: Č/ć/š/ž/đ u NFC i NFD daju različit SHA-256; RFC 8785 ne normalizira. Postojeći vektori su samo ASCII. Odluka mora prethoditi prvom otisku u Numerisu i Replikati.

Prihvat: Dokumentirano: ulaz se normalizira u NFC prije JCS-a (ili izričito ne, s razlogom); pravila brojeva po RFC 8785 §3.2.2.3 (−0 → 0, granica 1e15). Novi zlatni vektori s dijakritikom u oba oblika daju isti otisak.

Kontrolni primjer: nije zadan u ulazu; vrijedi provjera ispod.

Provjera: pnpm vitest run server/domain/analysis (fingerprint, golden)

##### Z07a Zastavice po modulu na poslužitelju (zadano isključeno)

| Polje | Vrijednost |
|---|---|
| Repo | SRV |
| Vlasnik | Poslužitelj |
| Risk | standard |
| Od / naj / do | 1 / 1 / 2 |
| Ovisi o | Z02 |
| Linear trag | nema |
| PR | da |
| Iz v1 | nova stavka |

Zašto: Plan §6 traži isključenje po modulu i povratak na dosadašnji prikaz, ali nijedna stavka ga ne gradi (spominje se samo u P01).

Prihvat: Tri zastavice (verita, numeris, replikata), zadano isključene, izvan development okruženja bez iznimke; isključen modul vraća 404 kao danas analiza.

Kontrolni primjer: nije zadan u ulazu; vrijedi provjera ispod.

Provjera: testovi rute za uključeno/isključeno; contracts:breaking

##### Z07b Zastavice po modulu u WEB-u i test isključenja

| Polje | Vrijednost |
|---|---|
| Repo | WEB |
| Vlasnik | Graditelj |
| Risk | standard |
| Od / naj / do | 1 / 1 / 2 |
| Ovisi o | Z07a |
| Linear trag | nema |
| PR | da |
| Iz v1 | nova stavka |

Zašto: Isto kao Z07a, strana klijenta.

Prihvat: Isključen modul ne prikazuje ništa novo; e2e test isključenja prolazi na dosadašnjem toku.

Kontrolni primjer: nije zadan u ulazu; vrijedi provjera ispod.

Provjera: vitest + e2e test isključenja

#### Verita

##### V01a Karta stvarnog toka provjere citata (nalaz: nije spojeno)

| Polje | Vrijednost |
|---|---|
| Repo | .github (docs/plan) |
| Vlasnik | Orkestrator |
| Risk | low |
| Od / naj / do | 0,5 / 0,5 / 1 |
| Ovisi o | Z02, Z03 |
| Linear trag | DAN-406, DAN-1590 |
| PR | da |
| Iz v1 | V01 |

Zašto: Dio V01 je već dokazan čitanjem koda 12. 12.: postaviDucturaAdaptere se poziva samo u packages/lekta/ductura/*, nijedan zaslon WEB-a ne zove rute citations ni work-sources existence. V01 time nije popravak greške koju korisnici vide, nego preduvjet za prvo uključenje.

Prihvat iz v1 (V01): Dokazati aktivnu putanju ili zapisati da nije spojena. HTTP 200 s verdict=not-found ostaje bez pogotka, candidate=null ostaje bez dopune, a dokazano povlačenje ne nestaje.

Kontrolni primjer ili granica iz v1 (V01): 403, 422, 429, 503 i otkazivanje nikad ne postaju potvrda. Ako pozivatelja nema, nema dokaza o produkcijskoj pogrešci.

Dopuna prihvata u v2: Karta s putanjama (WEB adapteri.ts, verify-existence.ts, bibliography-enrichment.ts; SRV citation-check.ts, work-sources/existence.ts) i popisom četiriju razlika WEB–SRV.

Provjera: pregled dokumenta

##### V01b SRV: 429 u ugovoru, Crossrefov 429/503 i 404, x-rate-limit

| Polje | Vrijednost |
|---|---|
| Repo | SRV |
| Vlasnik | Poslužitelj |
| Risk | standard |
| Od / naj / do | 1 / 1,5 / 2 |
| Ovisi o | V01a, Z05 |
| Linear trag | DAN-406 |
| PR | da |
| Iz v1 | V01 |

Zašto: Ugovor citation-check nema 429 u ERRORS iako ga poslužitelj šalje (vlastiti limit). Crossrefov 429/503 postaje 503 bez Retry-After; Crossref ne šalje Retry-After nego x-rate-limit-limit/interval i x-concurrency-limit. Nepostojeći DOI Crossref vraća 404.

Prihvat iz v1 (V01): vidi V01a.

Dopuna prihvata u v2: 429 u ugovoru s Retry-After; Crossrefova ograničenja poštuju se iz x-rate-limit-* zaglavlja s rastućim čekanjem; 404 i not-found razlikovani u testu; nijedan od 403, 422, 429, 503 ni otkazivanje ne postaje potvrda.

Provjera: vitest server/source-lookup + server/http/citation-check; contracts:breaking

##### V01c WEB: test W4 na stvarnom obliku SRV ugovora

| Polje | Vrijednost |
|---|---|
| Repo | WEB |
| Vlasnik | Graditelj |
| Risk | standard |
| Od / naj / do | 1 / 1 / 2 |
| Ovisi o | V01a |
| Linear trag | DAN-406, DAN-1590 |
| PR | da |
| Iz v1 | V01 |

Zašto: adapteri.test.ts:61-73 glumi sirovi Crossref, pa prolazi unatoč četirima razlikama. Test mora pasti dok se razlike ne poprave (V02a).

**Isti PR kao V02a.** V01c i V02a idu u jedan PR, jer se svaki PR spaja samo uz zeleni `ci-ok` na točnom headu, a sam test bez popravka adaptera bio bi crven. U PR-u se prvo commita test i u opisu se pokaže da pada na baznoj reviziji, a zatim se dodaje popravak adaptera, s kojim je head zelen. V01c se ne spaja zasebno.

Prihvat iz v1 (V01): vidi V01a.

Dopuna prihvata u v2: Lažna ruta vraća oblik iz SRV ugovora (vektori iz server/contracts/vectors). Četiri slučaja: 200+not-found ne postaje found; retraction ne nestaje; zatvoren upit ne daje 422→unchecked; candidate se čita. Test pada na baznoj reviziji (dokaz u opisu PR-a) i prolazi na headu istog PR-a uz V02a, a zatim ostaje u repou.

Provjera: vitest packages/lekta/ductura/adapteri.test.ts

##### V02a WEB adapter: prijevod SRV ishoda u Lektin oblik

| Polje | Vrijednost |
|---|---|
| Repo | WEB |
| Vlasnik | Graditelj |
| Risk | standard |
| Od / naj / do | 2 / 2 / 3 |
| Ovisi o | V01b (V01c ide u isti PR) |
| Linear trag | DAN-406, DAN-1590 |
| PR | da |
| Iz v1 | V02 |

Zašto: Popravak ide u adapter (izvan pina), ne u čitač u pinu, da se ne dodaje nova prilagodba. Šalju se strukturirana polja reference umjesto query.bibliographic/rows/select (select ionako ne radi na /works/{doi}).

Prihvat iz v1 (V02): Isti scenariji prolaze na lokalnom sučelju i API-ju. Evidentirati odstupanja od izvornog Lektina toka. Ako su već usklađeni, preskočiti zahvat i zadržati test.

Kontrolni primjer ili granica iz v1 (V02): Nema izravnog poziva Crossrefu iz Ducturina preglednika. Nepoznat oblik odgovora se odbija. Bez promjene sigurnosnih ograničenja.

Dopuna prihvata u v2: test iz V01c u istom PR-u pada na baznoj reviziji, a zelen je na headu; nepoznat oblik odgovora se odbija; nema izravnog poziva Crossrefu iz preglednika; PRILAGODBE.patch nepromijenjen.

Provjera: vitest packages/lekta/ductura; pin.test.ts (418 datoteka)

##### V02b Jedan rječnik ishoda za Lektu, citations i work-sources

| Polje | Vrijednost |
|---|---|
| Repo | SRV |
| Vlasnik | Poslužitelj |
| Risk | standard |
| Od / naj / do | 1 / 1,5 / 2 |
| Ovisi o | V01b |
| Linear trag | DAN-1590 |
| PR | da |
| Iz v1 | V02 |

Zašto: Postoje tri rječnika: Lekta (found/not-found/unchecked), citations (verdict, retraction, candidate) i work-sources existence (found, probable, not_found, not_indexed, unchecked, has_identifier). Plan vidi samo dva.

Prihvat iz v1 (V02): vidi V02a.

Dopuna prihvata u v2: Dokumentirana tablica preslikavanja triju rječnika; ugovori upućuju na nju; ništa se ne lomi (contracts:breaking).

Provjera: contracts:breaking; vitest server/contracts

##### V03 Odvojiti identifikator od bibliografskih polja

| Polje | Vrijednost |
|---|---|
| Repo | Lekta |
| Vlasnik | Lekta (Daniel) |
| Risk | standard |
| Od / naj / do | 2 / 3 / 4 |
| Ovisi o | Z03 |
| Linear trag | DAN-18 |
| PR | da |
| Iz v1 | V03 |

Zašto: Bez promjene; vlasnik određen.

Prihvat iz v1 (V03): Postojeći DOI s drugim naslovom ne potvrđuje cijeli navod. Različite godine mrežnog i tiskanog izdanja idu na uvid dok se ne utvrdi izdanje.

Kontrolni primjer ili granica iz v1 (V03): Č i ć se ne stapaju. Više podjednakih kandidata, nepotpun autor ili drugačiji DOI ne dobivaju potvrdu identiteta.

Dopuna prihvata u v2: Kao u v1.

Provjera: Lekta testovi src/citations

##### V04a Lekta: vrste obavijesti (povlačenje, djelomično, zabrinutost, ispravak)

| Polje | Vrijednost |
|---|---|
| Repo | Lekta |
| Vlasnik | Lekta (Daniel) |
| Risk | standard |
| Od / naj / do | 1 / 1,5 / 2 |
| Ovisi o | V03, V02b |
| Linear trag | DAN-18 |
| PR | da |
| Iz v1 | V04 |

Zašto: V04 je bio 'Lekta i Ductura zasebno' u jednoj stavci; razdvojeno po repou. Crossref updated-by nosi type (retraction, correction…) i source (retraction-watch, publisher); relation je prazan.

Prihvat iz v1 (V04): Samo pouzdano povezanoj referenci pridružuje se obavijest. Razlog ručne provjere vidljiv je za domaći rad bez pogotka i nedostupan katalog.

Kontrolni primjer ili granica iz v1 (V04): Bez obavijesti ne piše da rad sigurno nije povučen. Stari nalaz ne prelazi na uređeni navod. Zasebna izmjena samo u projektu u kojem nedostatak postoji.

Dopuna prihvata u v2: Kao u v1 za Lektu; obavijest se čita iz updated-by.type i source, ne iz relation.

Provjera: Lekta testovi verify-existence

##### V04b SRV: povlačenje po naslovu bez DOI-ja i vrste obavijesti

| Polje | Vrijednost |
|---|---|
| Repo | SRV |
| Vlasnik | Poslužitelj |
| Risk | standard |
| Od / naj / do | 1 / 1,5 / 2 |
| Ovisi o | V02b |
| Linear trag | DAN-1590 |
| PR | da |
| Iz v1 | V04 |

Zašto: SRV uzima povlačenje samo kad se DOI podudara (server/source-lookup/citation-check.ts:414-415); povučen rad nađen po naslovu nikad nije označen.

Prihvat iz v1 (V04): vidi V04a.

Dopuna prihvata u v2: Pouzdano povezan kandidat po naslovu nosi obavijest; vrste razlikovane; bez obavijesti ne piše da rad sigurno nije povučen.

Provjera: vitest server/source-lookup; contracts:breaking

##### V05a WEB: mapa stranica (PDF stranica i tiskana oznaka)

| Polje | Vrijednost |
|---|---|
| Repo | WEB |
| Vlasnik | Lab-editor |
| Risk | standard |
| Od / naj / do | 1 / 2 / 3 |
| Ovisi o | Z02, Z03, Z04 |
| Linear trag | DAN-441, DAN-1589 |
| PR | da |
| Iz v1 | V05 |

Zašto: V05 (3–5 dana) je prevelik za jedan PR; razdvojeno na mapu stranica i provjeru navoda. Ovisi o pravnoj odluci Z04 (TDM).

Prihvat iz v1 (V05): Izvorni tekst daje točno mjesto. Pogrešna stranica pokazuje opaženu razliku. Slične riječi i bilješka nisu potvrda navoda u izvorniku.

Kontrolni primjer ili granica iz v1 (V05): Sken bez teksta, tekst na dvije stranice izvan podržanog opsega i nepotpuna pretraga ne daju konačnu negativnu tvrdnju. Sačuvati brojke, negacije i znak minus.

Dopuna prihvata u v2: Razlikuje stranicu PDF-a, tiskanu oznaku, isječak i bilješku; zapisuje koje su stranice čitljive.

Provjera: vitest editor stem (quote-check)

##### V05b WEB: provjera doslovnog navoda nad mapom stranica

| Polje | Vrijednost |
|---|---|
| Repo | WEB |
| Vlasnik | Lab-editor |
| Risk | standard |
| Od / naj / do | 2 / 2 / 3 |
| Ovisi o | V05a |
| Linear trag | DAN-441, DAN-1589 |
| PR | da |
| Iz v1 | V05 |

Zašto: Drugi dio V05; usklađuje checkQuote (editor/stem/quote-check.ts:78) i judgeQuote (sources/proofs/quote-match.ts:40).

Prihvat iz v1 (V05): vidi V05a.

Dopuna prihvata u v2: Kao u v1 (točno mjesto, pogrešna stranica pokazuje razliku, sken bez teksta ne daje negativnu tvrdnju; brojke, negacije i minus sačuvani).

Provjera: vitest quote-check, quote-match

##### V06 Prikazati razlikovna polja uz bibliografiju u Lekti

| Polje | Vrijednost |
|---|---|
| Repo | Lekta |
| Vlasnik | Lekta (Daniel) |
| Risk | standard |
| Od / naj / do | 2 / 3 / 4 |
| Ovisi o | V04a |
| Linear trag | DAN-18 |
| PR | da |
| Iz v1 | V06 |

Zašto: Uklonjen suvišni preduvjet V03 (tranzitivno kroz V04a); dodani kriteriji pristupačnosti.

Prihvat iz v1 (V06): U korisničkoj provjeri moguće je pronaći sporni naslov bez prelaska u novi program. DOCX, rečenice i popis literature ostaju neizmijenjeni.

Kontrolni primjer ili granica iz v1 (V06): Bez odluke korisnika nijedan podatak ne izlazi s uređaja. Nedostupna mreža ne prekida lokalni pregled oblika.

Dopuna prihvata u v2: Kao u v1 + pristupačnost.

Provjera: Lekta testovi + axe

##### V07 Prikazati provjeru uz izvor u Ducturi

| Polje | Vrijednost |
|---|---|
| Repo | WEB |
| Vlasnik | Graditelj (funkcija) + Design Studio (vizual) |
| Risk | standard |
| Od / naj / do | 2 / 3 / 4 |
| Ovisi o | V02a, V04b, V05b, Z07b, Z04, Z05, X01 |
| Linear trag | DAN-459, DAN-441, DAN-1590 |
| PR | da |
| Iz v1 | V07 |

Zašto: Prvo stvarno uključenje Verite; zato traži zastavicu, pravnu odluku, uvjete kataloga i sigurnosni pregled.

Prihvat iz v1 (V07): Student može do mjesta provjere i ponoviti je nakon promjene. Ako usluga nije dopuštena, vidljiva je lokalna provjera s točnim ograničenjem.

Kontrolni primjer ili granica iz v1 (V07): Ishod iz stare revizije ne prikazuje se na novoj. Nema nove vidljivosti nastavniku, promjene predaje ili ručnog prepisivanja Lektina izvornika.

Dopuna prihvata u v2: Kao u v1 + pristupačnost i snimke na 4 širine; prije mrežne provjere korisnik vidi što izlazi s uređaja.

Provjera: vitest + e2e + axe

##### V08a Zajednički skup od 60 sintetičkih slučajeva

| Polje | Vrijednost |
|---|---|
| Repo | WEB |
| Vlasnik | Graditelj |
| Risk | low |
| Od / naj / do | 1 / 1,5 / 2 |
| Ovisi o | V06, V07 |
| Linear trag | DAN-18, DAN-441, DAN-1590 |
| PR | da |
| Iz v1 | V08 |

Zašto: V08 (dvije aplikacije, 60 slučajeva) razdvojen na skup podataka i dva izvođača. Dodani slučajevi: povučen rad nađen po naslovu bez DOI-ja; naslovi s dijakritikom; poznata razlika titleScore između Ducture (PRILAGODBE.patch:238-250) i Lekte unaprijed označena.

Prihvat iz v1 (V08): U primjenjivom presjeku rezultate usporediti s neovisno označenim očekivanjima. Zapisati pokrivenost po vrsti, svako odstupanje i trajanje.

Kontrolni primjer ili granica iz v1 (V08): Nula lažnih potvrda na zaključanom skupu. Zasebno izvijestiti koliko je primjera ostalo neprovjereno. Nema tvrdnje o općoj točnosti.

Dopuna prihvata u v2: 60 slučajeva, po 10 za identitet, različita polja, više kandidata, obavijesti, prekide i doslovne navode; očekivanja označena neovisno o kodu.

Provjera: validacija skupa (shema)

##### V08b Izvođač skupa u Ducturi

| Polje | Vrijednost |
|---|---|
| Repo | WEB |
| Vlasnik | Graditelj |
| Risk | low |
| Od / naj / do | 1 / 1 / 2 |
| Ovisi o | V08a |
| Linear trag | DAN-1590 |
| PR | da |
| Iz v1 | V08 |

Zašto: Vidi V08a.

Prihvat iz v1 (V08): vidi V08a.

Dopuna prihvata u v2: Nula lažnih potvrda; broj neprovjerenih zasebno; trajanje zapisano.

Provjera: vitest izvođač

##### V08c Izvođač skupa u Lekti

| Polje | Vrijednost |
|---|---|
| Repo | Lekta |
| Vlasnik | Lekta (Daniel) |
| Risk | low |
| Od / naj / do | 1 / 1 / 2 |
| Ovisi o | V08a |
| Linear trag | DAN-18 |
| PR | da |
| Iz v1 | V08 |

Zašto: Vidi V08a.

Prihvat iz v1 (V08): vidi V08a.

Dopuna prihvata u v2: Kao V08b.

Provjera: Lekta testovi

#### Numeris

##### N00 Provjera brojki bez podataka (postotak↔n, p↔t i df)

| Polje | Vrijednost |
|---|---|
| Repo | SRV |
| Vlasnik | Poslužitelj |
| Risk | standard |
| Od / naj / do | 2 / 2 / 3 |
| Ovisi o | Z03, Z06 |
| Linear trag | DAN-1524 |
| PR | da |
| Iz v1 | nova stavka |

Zašto: Novo, prijedlog. Alati statcheck, GRIM/GRIMMER i R paket scrutiny pokazuju da se dio nemogućih brojki otkriva iz samog teksta, bez studentovih podataka. Jeftin prvi korak prije veze s V15.

Prihvat: Za zadan postotak i n kaže je li postotak ostvariv; za t, df i p kaže jesu li usklađeni; nedovoljno podataka nije nalaz. Nema ocjene osobe.

Kontrolni primjer: nije zadan u ulazu; vrijedi provjera ispod.

Provjera: vitest server/domain (novi modul) + zlatni primjeri

##### N01 Granice analize V15 i katalog bez upisanih brojki

| Polje | Vrijednost |
|---|---|
| Repo | SRV |
| Vlasnik | Poslužitelj |
| Risk | standard |
| Od / naj / do | 1 / 1 / 2 |
| Ovisi o | Z03, Z06 |
| Linear trag | DAN-1524 |
| PR | da |
| Iz v1 | N01 |

Zašto: Dopunjeno granicama koje plan propušta: 1e15, −0 → 0, kodne točke, no_rows, ime stupca do 40 znakova, najviše 12 varijabli. Katalog ne vraća maxColumnNameLength pa ga WEB drži upisanog (packages/app/src/host/analysis/api/limits.ts).

Prihvat iz v1 (N01): Na primjeru 10 redaka dokazati 8 odgovora, 2 praznine i 6 odgovora Da. Dokumentirati ograničenja podataka i ponašanje isključene usluge.

Kontrolni primjer ili granica iz v1 (N01): Nepostojeća verzija dobiva odbijanje. Isključena analiza ostaje nedostupna, bez samostalnog uključivanja ili zamjenskog izračuna.

Dopuna prihvata u v2: Kao u v1 + katalog vraća sve granice koje WEB koristi.

Provjera: vitest server/domain/analysis; contracts:breaking

##### N02a Model veze broja i rezultata (tip i ugovor)

| Polje | Vrijednost |
|---|---|
| Repo | WEB |
| Vlasnik | Lab-editor |
| Risk | standard |
| Od / naj / do | 1 / 1,5 / 2 |
| Ovisi o | N01 |
| Linear trag | DAN-1524 |
| PR | da |
| Iz v1 | N02 |

Zašto: N02 (3–5 dana) razdvojen na model veze i označavanje u editoru.

Prihvat iz v1 (N02): Dva ista broja na istom odlomku mogu upućivati na dvije različite vrijednosti. Korisnik vidi točno koju je odabrao.

Kontrolni primjer ili granica iz v1 (N02): Preseljenje bez jednoznačnog sidra traži novo povezivanje. Ne pogađati značenje slobodne rečenice ni automatski mijenjati sadržaj.

Dopuna prihvata u v2: Veza sadrži identitet mjesta u reviziji, inačicu analize, varijablu, kategoriju, osnovicu i jedinicu.

Provjera: vitest

##### N02b Označavanje broja u editoru

| Polje | Vrijednost |
|---|---|
| Repo | WEB |
| Vlasnik | Lab-editor |
| Risk | standard |
| Od / naj / do | 2 / 2 / 3 |
| Ovisi o | N02a, Z07b |
| Linear trag | DAN-1524 |
| PR | da |
| Iz v1 | N02 |

Zašto: Vidi N02a. Gradi na postojećoj stranici analize (packages/app/src/host/analysis/**).

Prihvat iz v1 (N02): vidi N02a.

Dopuna prihvata u v2: Kao u v1 (dva ista broja na istom odlomku, preseljenje bez sidra traži novo povezivanje).

Provjera: vitest + e2e + axe

##### N03 Provjeriti nazivnik, jedinicu i zaokruživanje

| Polje | Vrijednost |
|---|---|
| Repo | WEB |
| Vlasnik | Graditelj |
| Risk | standard |
| Od / naj / do | 2 / 3 / 4 |
| Ovisi o | N01 |
| Linear trag | DAN-1524 |
| PR | da |
| Iz v1 | N03 |

Zašto: Repo određen. Kategorije se uparuju po vrijednosti, ne po položaju: kod jednakog broja poredak je po hrvatskoj abecedi (frequencies.ts:132-134). Pravilo zaokruživanja usklađeno s kodom (Number(toFixed(6))) ili izričito promijenjeno.

Prihvat iz v1 (N03): Za 6 od 8 rezultat je 75 %, za 6 od 10 je 60 %. Za 2 od 3 na jednu decimalu prihvatiti 66,7 %. Prikazati osnovicu i broj izostavljenih redaka.

Kontrolni primjer ili granica iz v1 (N03): Nula u nazivniku, nepoznata jedinica i pojedinačna vrijednost skrivena u skupini ostalo ne dobivaju broj. Postotak i postotni bodovi ostaju različiti.

Dopuna prihvata u v2: Kao u v1 + uparivanje po vrijednosti.

Provjera: vitest

##### N04 Pokazati račun i razliku na mjestu tvrdnje

| Polje | Vrijednost |
|---|---|
| Repo | WEB |
| Vlasnik | Lab-editor + Design Studio |
| Risk | standard |
| Od / naj / do | 2 / 3 / 4 |
| Ovisi o | N02b, N03 |
| Linear trag | DAN-1524 |
| PR | da |
| Iz v1 | N04 |

Zašto: Vlasnik određen; pristupačnost.

Prihvat iz v1 (N04): Broj 60 % povezan s valjanim odgovorima pokazuje očekivanih 75 % i razliku od 15 postotnih bodova. Odabir svih redaka objašnjava zašto 60 % može biti točno.

Kontrolni primjer ili granica iz v1 (N04): Ista vrijednost u drugoj ćeliji ne može preuzeti račun. Slika grafikona i slobodni Excel izrazi ostaju izvan provjere.

Dopuna prihvata u v2: Kao u v1 + pristupačnost i snimke.

Provjera: vitest + e2e + axe

##### N05 Označiti zastarjele rezultate nakon izmjene

| Polje | Vrijednost |
|---|---|
| Repo | WEB |
| Vlasnik | Lab-editor |
| Risk | critical |
| Od / naj / do | 2 / 3 / 4 |
| Ovisi o | N04 |
| Linear trag | DAN-1524 |
| PR | da |
| Iz v1 | N05 |

Zašto: Dotiče stanje dokumenta i dnevnik pisanja (evidencija), pa je kritično i traži neovisni pregled.

Prihvat iz v1 (N05): Izmjena podatka ili osnovice uklanja staru potvrdu. Zahvaćene vrijednosti mogu se ponovno provjeriti, a izvorni tekst korisnik uređuje sam.

Kontrolni primjer ili granica iz v1 (N05): Kasni odgovor, poništi i ponovi, zatvaranje sesije i brisanje odlomka ne vraćaju zastarjeli nalaz. Nema tihog upisa u dnevnik pisanja.

Dopuna prihvata u v2: Kao u v1; dokaz da u dnevnik pisanja ništa ne ulazi tiho.

Provjera: vitest + e2e; neovisni pregled ODOBRENO

##### N06 Povezati sredinu, sd i korelaciju s brojem u radu

| Polje | Vrijednost |
|---|---|
| Repo | WEB |
| Vlasnik | Graditelj |
| Risk | standard |
| Od / naj / do | 1 / 1,5 / 2 |
| Ovisi o | N05 |
| Linear trag | DAN-1524 |
| PR | da |
| Iz v1 | N06 |

Zašto: Izračun već postoji u V15 1.0.0 (descriptive.ts:108, correlation.ts) i prikaz u WEB-u (ResultView.tsx). Ostaje samo veza s brojem u radu; procjena smanjena s 3–5 na 1–2.

Prihvat iz v1 (N06): Za 1, 2, 3 sredina je 2, a uzoračka devijacija 1. Za dva proporcionalna rastuća niza r iznosi 1. Razlikovati uzorak od populacije.

Kontrolni primjer ili granica iz v1 (N06): Konstantan niz nema definiran r. Nedovoljan broj parova nije nula. Ne računati p-vrijednost ili ponderiranje bez odobrene metode.

Dopuna prihvata u v2: Kao u v1 (1,2,3 → 2 i 1; konstantan niz nema r).

Provjera: vitest

##### N07a Zaključan skup od 40 brojčanih primjera

| Polje | Vrijednost |
|---|---|
| Repo | SRV |
| Vlasnik | Poslužitelj |
| Risk | low |
| Od / naj / do | 1 / 1 / 2 |
| Ovisi o | N05, N06 |
| Linear trag | DAN-1524 |
| PR | da |
| Iz v1 | N07 |

Zašto: N07 razdvojen na skup i izvođač; očekivanja računa neovisna implementacija, ne produkcijska funkcija.

Prihvat iz v1 (N07): Sve podržane vrijednosti i svi namjerno nedefinirani slučajevi daju unaprijed očekivani ishod. U izvještaju je vidljiv broj nepovezanih tvrdnji.

Kontrolni primjer ili granica iz v1 (N07): Izmjena jednog brojila, stupca, jedinice ili para mora promijeniti nalaz kad se mijenja matematika. Provjeriti da isključenje vraća postojeći tok.

Dopuna prihvata u v2: 40 primjera, po 10 za osnovice, prikaz, opisne mjere i korelacije; promjene revizije.

Provjera: validacija skupa

##### N07b Izvođač neovisne brojčane provjere

| Polje | Vrijednost |
|---|---|
| Repo | WEB |
| Vlasnik | Graditelj |
| Risk | low |
| Od / naj / do | 1 / 1 / 2 |
| Ovisi o | N07a |
| Linear trag | DAN-1524 |
| PR | da |
| Iz v1 | N07 |

Zašto: Vidi N07a.

Prihvat iz v1 (N07): vidi N07a.

Dopuna prihvata u v2: Kao u v1; test isključenja vraća postojeći tok.

Provjera: vitest + e2e

#### Replikata

##### R01 Format opisa analize (zaseban od zahtjeva; RO-Crate 1.3)

| Polje | Vrijednost |
|---|---|
| Repo | SRV |
| Vlasnik | Poslužitelj |
| Risk | standard |
| Od / naj / do | 2 / 2 / 3 |
| Ovisi o | N01, Z06 |
| Linear trag | DAN-1524, DAN-1540, DAN-1558 |
| PR | da |
| Iz v1 | R01 |

Zašto: Zahtjev analize ima zatvorene ključeve (run.ts:51,133), pa opis mora biti zaseban format. RO-Crate 1.3 je Recommendation od 22. 6. 2026. (plan cilja 1.2); profil Process Run Crate je najbliži Replikati. Repo određen (bio Ductus).

Prihvat iz v1 (R01): Opis ima verziju sheme, identitet i verziju analize, uređene varijable, definiciju izračuna, otiske i uvjete ponavljanja. Sadrži samo podatke potrebne za odabranu svrhu.

Kontrolni primjer ili granica iz v1 (R01): Bez datoteke rezultat je nedostupan za ponavljanje. Nazivi varijabli mogu biti osjetljivi. Bez dopuštenja nema izvoza ni priključivanja predaji.

Dopuna prihvata u v2: Kao u v1 + preslikavanje na RO-Crate 1.3 / Process Run Crate zapisano; nepoznata inačica daje unknown_analysis_version.

Provjera: vitest + contracts:breaking

##### R02 Lokalni izvoz opisa i ponovni odabir ulaza

| Polje | Vrijednost |
|---|---|
| Repo | WEB |
| Vlasnik | Graditelj |
| Risk | standard |
| Od / naj / do | 2 / 3 / 4 |
| Ovisi o | R01, N04, Z04, Z07b |
| Linear trag | DAN-1524 |
| PR | da |
| Iz v1 | R02 |

Zašto: Dodana ovisnost o Z04: nazivi varijabli u izvozu mogu biti osjetljivi. Gradi na postojećoj stranici analize.

Prihvat iz v1 (R02): Opis ne sadrži izvorne retke, PDF, citate, identifikatore osobe, putanje ili tajne. Ulaz se ponovno čita po poznatom pravilu i uspoređuje prije izračuna.

Kontrolni primjer ili granica iz v1 (R02): Nedostajući ulaz, promijenjen redoslijed i drugačije varijable imaju zasebno objašnjenje. Nema nevidljivog dohvaćanja izvana.

Dopuna prihvata u v2: Kao u v1.

Provjera: vitest + e2e + axe

##### R03a SRV: ponovni izračun iz opisa s istom inačicom

| Polje | Vrijednost |
|---|---|
| Repo | SRV |
| Vlasnik | Poslužitelj |
| Risk | standard |
| Od / naj / do | 2 / 2 / 3 |
| Ovisi o | R01 |
| Linear trag | DAN-1524 |
| PR | da |
| Iz v1 | R03 |

Zašto: R03 (bez repoa, 3–5 dana) razdvojen na rutu i poziv.

Prihvat iz v1 (R03): Nova sesija na dopuštenom lokalnom stogu bez prethodnog stanja daje isti otisak rezultata za isti ulaz. Zabilježiti razliku između provjere paketa i ponovljenog izračuna.

Kontrolni primjer ili granica iz v1 (R03): Bez mrežne rute ili stare verzije nema ponavljanja. Nema zamjene novijim algoritmom. Nepoznata uputa, skripta ili makro ne smiju se pokrenuti.

Dopuna prihvata u v2: Ista inačica daje isti otisak; stara ili nepoznata inačica bez zamjene novijom; nepoznata skripta se ne pokreće.

Provjera: vitest + pg integracija; contracts:breaking

##### R03b WEB: pokretanje ponavljanja u novoj sesiji

| Polje | Vrijednost |
|---|---|
| Repo | WEB |
| Vlasnik | Graditelj |
| Risk | standard |
| Od / naj / do | 1 / 1 / 2 |
| Ovisi o | R03a, R02, N05 |
| Linear trag | DAN-1524 |
| PR | da |
| Iz v1 | R03 |

Zašto: Vidi R03a.

Prihvat iz v1 (R03): vidi R03a.

Dopuna prihvata u v2: Nova sesija bez prethodnog stanja daje isti otisak.

Provjera: e2e

##### R04 Objasniti što se promijenilo

| Polje | Vrijednost |
|---|---|
| Repo | WEB |
| Vlasnik | Graditelj |
| Risk | standard |
| Od / naj / do | 2 / 2 / 3 |
| Ovisi o | R03b |
| Linear trag | DAN-1524 |
| PR | da |
| Iz v1 | R04 |

Zašto: Repo određen; pristupačnost.

Prihvat iz v1 (R04): Drukčiji redoslijed redaka s istim zbrojem označava drukčiji ulaz. Isti izračun i promijenjen broj u tekstu daju dvije odvojene poruke.

Kontrolni primjer ili granica iz v1 (R04): Naknadno izmijenjen očekivani rezultat ne dobiva potvrdu izvornosti. Ne izjednačiti podudaranje dvaju otisaka s vjerodostojnošću istraživanja.

Dopuna prihvata u v2: Kao u v1.

Provjera: vitest + axe

##### R05 Čitljiv sažetak za drugog istraživača

| Polje | Vrijednost |
|---|---|
| Repo | WEB |
| Vlasnik | Design Studio + Graditelj |
| Risk | standard |
| Od / naj / do | 2 / 3 / 4 |
| Ovisi o | R04 |
| Linear trag | DAN-1524, DAN-1540, DAN-1558 |
| PR | da |
| Iz v1 | R05 |

Zašto: Dodan DAN-1524 u trag (Preklapanja ga ionako navode); snimke na 4 širine; sažetak izričito kaže da je riječ o ponovljivosti izračuna, ne o neovisnoj replikaciji.

Prihvat iz v1 (R05): Čitatelj može objasniti što je ponovljeno i što tek mora pribaviti. Sažetak nastaje iz istih činjenica kao prikaz rezultata.

Kontrolni primjer ili granica iz v1 (R05): Zabranjena datoteka, skrivena ćelija ili neprovjerena dozvola ne ulaze u izvoz. Ne dodaje se polje u redoviti paket predaje.

Dopuna prihvata u v2: Kao u v1 + rečenica o granici + snimke.

Provjera: e2e + axe + snimke

##### R06a 24 paketa za ponavljanje (12 valjanih, 12 izmijenjenih)

| Polje | Vrijednost |
|---|---|
| Repo | SRV |
| Vlasnik | Poslužitelj |
| Risk | low |
| Od / naj / do | 1 / 1 / 2 |
| Ovisi o | R05, N07b |
| Linear trag | DAN-1524 |
| PR | da |
| Iz v1 | R06 |

Zašto: R06 razdvojen na skup i izvođač; čiste sesije u CI-ju, ne na laptopu od 16 GB.

Prihvat iz v1 (R06): Svih 12 ponovljivih slučajeva podudara se. Svih 12 kontrola dobiva očekivani razlog odstupanja ili nedostupnosti. Ponovno pokretanje je stvarno izvršeno.

Kontrolni primjer ili granica iz v1 (R06): Ne preuzimati očekivani rezultat kao stvarni. Datoteka s većim opsegom nego što je dopušteno ne obrađuje se djelomično pod oznakom potpunosti.

Dopuna prihvata u v2: Kao u v1.

Provjera: validacija skupa

##### R06b Izvođač u dvije čiste sesije (CI)

| Polje | Vrijednost |
|---|---|
| Repo | WEB |
| Vlasnik | Graditelj |
| Risk | low |
| Od / naj / do | 1 / 1,5 / 2 |
| Ovisi o | R06a |
| Linear trag | DAN-1524 |
| PR | da |
| Iz v1 | R06 |

Zašto: Vidi R06a.

Prihvat iz v1 (R06): vidi R06a.

Dopuna prihvata u v2: 12/12 podudaranja i 12/12 očekivanih razloga; ponovno pokretanje stvarno izvršeno.

Provjera: CI posao

#### Zajedničko

##### X01 Sigurnosni pregled Verite prije uključenja

| Polje | Vrijednost |
|---|---|
| Repo | privatno (sigurnosni-nalazi) |
| Vlasnik | Orkestrator (neovisni pregled) |
| Risk | critical |
| Od / naj / do | 1 / 1 / 2 |
| Ovisi o | V02a, V04b |
| Linear trag | nema |
| PR | ne |
| Iz v1 | nova stavka |

Zašto: Plan §6 spominje tragove upita u zapisnicima i ograničenja, ali nema stavku. Nalazi idu samo u privatni ductura/sigurnosni-nalazi.

Prihvat: Pregled obavljen; nalazi (ako ih ima) zapisani privatno i riješeni prije V07.

Kontrolni primjer: nije zadan u ulazu; vrijedi provjera ispod.

Provjera: zapis u sigurnosni-nalazi

##### X02 Održavanje Lekta pina u WEB-u

| Polje | Vrijednost |
|---|---|
| Repo | WEB |
| Vlasnik | Graditelj |
| Risk | standard |
| Od / naj / do | 1 / 1 / 2 |
| Ovisi o | Z02 |
| Linear trag | DAN-1591 |
| PR | da |
| Iz v1 | nova stavka |

Zašto: Plan nema stavku za usklađivanje pina 272ea0f s Lekta masterom. Danas je razlika bezopasna (11 commita, presjek s pinom 0), ali raste.

Prihvat: Skripta ili CI provjera javlja kad Lekta master promijeni datoteku iz pina; postupak podizanja zapisan (Z02).

Kontrolni primjer: nije zadan u ulazu; vrijedi provjera ispod.

Provjera: vitest packages/lekta/ductura/pin.test.ts

#### Odluka o širenju

##### P00 Rana mala proba Verite (2–3 korisnika)

| Polje | Vrijednost |
|---|---|
| Repo | proizvod |
| Vlasnik | Daniel |
| Risk | low |
| Od / naj / do | 1 / 1 / 2 |
| Ovisi o | V07 |
| Linear trag | nema |
| PR | ne |
| Iz v1 | nova stavka |

Zašto: U v1 korisnici dolaze tek na kraju (P02, n=6). Rana proba nakon prvog uključenja smanjuje rizik da se gradi krivo.

Prihvat: Zbirni ishodi bez sadržaja radova; čitaju li ljudi rezultat kao presudu.

Kontrolni primjer: nije zadan u ulazu; vrijedi provjera ispod.

Provjera: zapis u docs/plan

##### P01 Isprobati tri cjeline na jednom radu

| Polje | Vrijednost |
|---|---|
| Repo | WEB + SRV (stog) |
| Vlasnik | Graditelj |
| Risk | standard |
| Od / naj / do | 2 / 3 / 4 |
| Ovisi o | V08b, R06b |
| Linear trag | nema |
| PR | ne |
| Iz v1 | P01 |

Zašto: Uklonjen suvišni preduvjet N07 (tranzitivno kroz R06); vlasnik određen; provjera isključenja svakog modula.

Prihvat iz v1 (P01): Student dovršava zadatak bez nove prijave. Tri zasebna ishoda ne mogu se zloupotrijebiti kao jedna ocjena. Prekid bilo kojeg modula ne onemogućuje pisanje ili predaju.

Kontrolni primjer ili granica iz v1 (P01): Provjeriti drugog korisnika, drugi rad i drugu ustanovu. Bez pristupa tuđim podacima, novog dijeljenja ili izmjene zaključanog dokumenta.

Dopuna prihvata u v2: Kao u v1.

Provjera: prolaz na lokalnom stogu, zapis

##### P02 Izmjeriti korist od svakog modula

| Polje | Vrijednost |
|---|---|
| Repo | proizvod |
| Vlasnik | Daniel |
| Risk | low |
| Od / naj / do | 2 / 3 / 4 |
| Ovisi o | P01, P00 |
| Linear trag | nema |
| PR | ne |
| Iz v1 | P02 |

Zašto: Procjena ne uključuje regrutaciju ni etičko odobrenje; to je izričito izvan procjene.

Prihvat iz v1 (P02): Razdvojiti vrijeme, pogreške, razumijevanje neprovjerenih tvrdnji i broj dovršenih zadataka. Uzorak služi odluci o daljnjoj probi, ne tvrdnji o tržištu.

Kontrolni primjer ili granica iz v1 (P02): Ako se gubi točnost ili ljudi čitaju rezultat kao presudu, izmijeniti tok i ponoviti probu. Ne kontaktirati institucije bez odobrenja.

Dopuna prihvata u v2: Kao u v1.

Provjera: zapis

##### P03 Odlučiti što zaslužuje samostalan proizvod

| Polje | Vrijednost |
|---|---|
| Repo | proizvod |
| Vlasnik | Daniel |
| Risk | low |
| Od / naj / do | 1 / 1,5 / 2 |
| Ovisi o | P02 |
| Linear trag | nema |
| PR | ne |
| Iz v1 | P03 |

Zašto: Dodano: prikupljanje dokaza o kupcu i trošku podrške kao dio prihvata.

Prihvat iz v1 (P03): Za svaku cjelinu donijeti zasebnu odluku o zadržavanju, proširenju ili odvajanju, s razlozima i uvjetima ponovne procjene.

Kontrolni primjer ili granica iz v1 (P03): Bez potvrđenog kupca, zasebnog toka i prihvatljivog troška podrške zadržati modul. Ne otvarati novu infrastrukturu po automatizmu.

Dopuna prihvata u v2: Kao u v1 + popis dokaza (potvrđen kupac, zaseban tok, trošak podrške).

Provjera: Danielova odluka

## 8. Zbrojevi

Brojke u ovom odjeljku izračunala je skripta iz `stavke-v2.json` (procjene u osoba-danima). Nisu upisane ručno. Kritični put pretpostavlja neograničen broj pisaca; stvarno trajanje ovisi o opterećenju vlasnika (8.2).

### 8.1 Po cjelini, kritični put i usporedba s v1

| Cjelina | Stavki | PR stavki | Kritičnih | Od | Najvjerojatnije | Do |
|---|---|---|---|---|---|---|
| Odluke | 9 | 6 | 0 | 10,5 | 12 | 21 |
| Verita | 15 | 15 | 0 | 19,5 | 26 | 38 |
| Numeris | 10 | 10 | 1 | 15 | 19 | 28 |
| Replikata | 8 | 8 | 0 | 13 | 15,5 | 23 |
| Zajedničko | 2 | 1 | 1 | 2 | 2 | 4 |
| Odluka o širenju | 4 | 0 | 0 | 6 | 8,5 | 12 |
| **Ukupno** | **48** | **40** | **2** | **66** | **83** | **126** |

Kritični put (najdulji lanac ovisnosti, neograničen broj pisaca):

| Težina | Duljina (dana) | Lanac |
|---|---|---|
| Do | 46 | Z00, Z01, Z03, Z06, N01, N02a, N02b, N04, R02, R03b, R04, R05, R06a, R06b, P01, P02, P03 |
| Od | 24,5 | Z00, Z01, Z03, Z06, N01, N02a, N02b, N04, R02, R03b, R04, R05, R06a, R06b, P01, P02, P03 |
| Najvjerojatnije | 31 | Z00, Z01, Z03, Z06, N01, N02a, N02b, N04, R02, R03b, R04, R05, R06a, R06b, P01, P02, P03 |

Isti lanac kao po „do” zbrojen po „od” i „naj”: 24,5 / 31 / 46 dana.

Najdulji lanac Verite (do V08b): od 12, naj 15, do 23 dana; lanac po „do”: Z00, Z01, Z03, V01a, V01b, V02b, V04b, X01, V07, V08a, V08b.

Usporedba s v1:

| | Stavki | Od | Najvjerojatnije | Do | Kritični put (od–do) |
|---|---|---|---|---|---|
| v1 | 27 | 54 | nema | 100 | 25–46 |
| v2 | 48 | 66 | 83 | 126 | 24,5–46 |
| Razlika | +21 | +12 | | +26 | |

Rezerva +20 % za pregled kritičnih PR-ova i čekanje CI-ja. Izvan je zbroja i navodi se zasebno:

| | Od | Najvjerojatnije | Do |
|---|---|---|---|
| Zbroj stavki | 66 | 83 | 126 |
| Rezerva (20 %) | 13,2 | 16,6 | 25,2 |
| Zbroj s rezervom | 79,2 | 99,6 | 151,2 |

Stavke bez zalihe po „do” (na nekom najduljem lancu): Z00, Z01, Z03, Z06, N01, N02a, N02b, N04, N05, R02, R03b, R04, R05, R06a, R06b, P01, P02, P03. Izvan prikazanog lanca: N05.

Stavke bez zalihe po „od” (na nekom najduljem lancu): Z00, Z01, Z03, Z06, N01, N02a, N02b, N04, N05, R02, R03b, R04, R05, R06a, R06b, P01, P02, P03. Izvan prikazanog lanca: N05.

Stavke bez zalihe po „naj” (na nekom najduljem lancu): Z00, Z01, Z03, Z06, N01, N02a, N02b, N04, N05, R02, R03b, R04, R05, R06a, R06b, P01, P02, P03. Izvan prikazanog lanca: N05.

N05 nema zalihe iako nije u prikazanom lancu: N04, N05, R03b jednako je dug kao N04, R02, R03b. N05 je jedina kritična PR stavka na tom dijelu puta i traži ODOBRENO neovisnog pregleda. Čekanje na pregled zato izravno produljuje cijeli plan. To je glavni razlog za rezervu od 20 %, koja je izvan zbroja.

### 8.2 Opterećenje po vlasniku

| Vlasnik | Stavki | Od / naj / do | Stavke |
|---|---|---|---|
| Graditelj | 14 | 19 / 23,5 / 36 | Z07b, V01c, V02a, V08a, V08b, N03, N06, N07b, R02, R03b, R04, R06b, X02, P01 |
| Poslužitelj | 11 | 14 / 15,5 / 25 | Z06, Z07a, V01b, V02b, V04b, N00, N01, N07a, R01, R03a, R06a |
| Lab-editor | 5 | 8 / 10,5 / 15 | V05a, V05b, N02a, N02b, N05 |
| Daniel | 4 | 6 / 8,5 / 13 | Z04, P00, P02, P03 |
| Lekta (Daniel) | 4 | 6 / 8,5 / 12 | V03, V04a, V06, V08c |
| Orkestrator | 4 | 4 / 4 / 7 | Z00, Z01, Z03, V01a |
| Design Studio + Graditelj | 1 | 2 / 3 / 4 | R05 |
| Graditelj (funkcija) + Design Studio (vizual) | 1 | 2 / 3 / 4 | V07 |
| Lab-editor + Design Studio | 1 | 2 / 3 / 4 | N04 |
| Orkestrator + Daniel | 2 | 2 / 2,5 / 4 | Z02, Z05 |
| Orkestrator (neovisni pregled) | 1 | 1 / 1 / 2 | X01 |
| **Ukupno** | **48** | **66 / 83 / 126** | |

Parovi (V07, N04, R05) imaju vlastiti redak. Graditelj uz svojih 14 stavki sudjeluje i u V07 i R05, Lab-editor u N04, a Design Studio u sva tri para. Daniel nosi Z04, P00, P02, P03 i stavke Lekte, a sudjeluje u Z02 i Z05.

Uska grla su Graditelj i Daniel. Daniel samo u vlastitim stavkama i stavkama Lekte nosi 17 najvjerojatnijih dana (8,5 i 8,5), bez udjela u Z02 i Z05. Ako jedan vlasnik radi stavke serijski, njegov zbroj može biti dulji od kritičnog puta. Tada vrijedi veći od ta dva broja.

## 9. Valovi

Val je razina u grafu ovisnosti. Stavke istog vala mogu početi istodobno, ako im vlasnici nisu isti. Najraniji početak računat je po najvjerojatnijoj procjeni.

| Val | Stavke (vlasnik) | Najraniji početak, naj (dan) |
|---|---|---|
| 1 | Z00 (Orkestrator) | 0 |
| 2 | Z01 (Orkestrator) | 0,5 |
| 3 | Z04 (Daniel); Z03 (Orkestrator); Z02 (Orkestrator + Daniel); Z05 (Orkestrator + Daniel) | 1,5 |
| 4 | X02 (Graditelj); V05a (Lab-editor); V03 (Lekta (Daniel)); V01a (Orkestrator); Z06 (Poslužitelj); Z07a (Poslužitelj) | 3; 3,5; 4,5 |
| 5 | V01c (Graditelj); Z07b (Graditelj); V05b (Lab-editor); N00 (Poslužitelj); N01 (Poslužitelj); V01b (Poslužitelj) | 4; 4,5; 6,5 |
| 6 | N03 (Graditelj); V02a (Graditelj); N02a (Lab-editor); R01 (Poslužitelj); V02b (Poslužitelj) | 5,5 |
| 7 | N02b (Lab-editor); V04a (Lekta (Daniel)); R03a (Poslužitelj); V04b (Poslužitelj) | 7; 7,5 |
| 8 | N04 (Lab-editor + Design Studio); V06 (Lekta (Daniel)); X01 (Orkestrator (neovisni pregled)) | 8,5; 9 |
| 9 | R02 (Graditelj); V07 (Graditelj (funkcija) + Design Studio (vizual)); N05 (Lab-editor) | 9,5; 12 |
| 10 | P00 (Daniel); N06 (Graditelj); R03b (Graditelj); V08a (Graditelj) | 12,5; 15 |
| 11 | R04 (Graditelj); V08b (Graditelj); V08c (Lekta (Daniel)); N07a (Poslužitelj) | 14; 16; 16,5 |
| 12 | R05 (Design Studio + Graditelj); N07b (Graditelj) | 17,5; 18 |
| 13 | R06a (Poslužitelj) | 21 |
| 14 | R06b (Graditelj) | 22 |
| 15 | P01 (Graditelj) | 23,5 |
| 16 | P02 (Daniel) | 26,5 |
| 17 | P03 (Daniel) | 29,5 |

### 9.1 Pravila za valove

- Jedan vlasnik po datoteci i grani. Stavke istog vlasnika u istom valu idu jedna za drugom, ne istodobno.
- Lokalno vrijede granice RAM-a (najmanje 2 GB slobodno na laptopu). Teški posao ide paralelno samo uz dovoljno slobodnog RAM-a. Pisci u oblaku: najviše 10 istodobno.
- Poznati sukobi datoteka, koji se rade serijski bez obzira na val:
  - V01c i V02a mijenjaju adapter (`packages/lekta/ductura/adapteri*`) i idu u jedan PR;
  - V01b, V02b i V04b mijenjaju SRV `server/http/citation-check.ts` i `server/source-lookup/citation-check.ts`.
- Kritična stavka (N05) ulazi u vlak tek uz ODOBRENO na točnom headu. X01 mora biti gotov, a nalazi riješeni, prije V07.
- Dok jedna stavka čeka CI ili pregled, vlasnik radi sljedeću neovisnu stavku iz istog ili idućeg vala.

### 9.2 Kada zastati

Proba (P00, P01, P02) staje ako se dogodi bilo što od ovoga:

- nestane upozorenje o povlačenju rada koji je povučen;
- neprovjeren slučaj dobije potvrdu;
- otkrije se privatni podatak.

Tada se ispravlja uzorak ili kod i proba se ponavlja. Ishod se ne prikazuje kao uspjeh.

## 10. Otvorena pitanja za Daniela

| Br. | Pitanje | Stavka | Zašto sada |
|---|---|---|---|
| 1 | Pravni temelj: tko je pružatelj usluge (sveučilište ili Ductura) i vrijedi li ZAPSP čl. 187 ili čl. 188? Treba li DPIA za sva tri modula? Smije li upit katalogu ići izvan EGP-a? | Z04 | Bez odluke V05 i mrežna provjera ne smiju u probu. Ovaj plan nije pravni savjet. |
| 2 | Koji katalozi i pod kojim uvjetima: Crossref javni ili polite bazen, generička `mailto` adresa službe, OpenAlex uz API ključ ili ne? | Z05 | Ograničenja Crossrefa promijenjena su 1. 12. 2025. |
| 3 | Smije li se koristiti Retraction Watch CSV (lokalna kopija za povlačenja)? Licencija nije potvrđena. | Z05, V04a | Lokalna kopija ne šalje ništa o radu. Bez licencije ostaje samo živi Crossref. |
| 4 | Smije li se poslati upit SRCE-u o uvjetima OAI-PMH pristupa i licenciji metapodataka Hrčka i Dabra (kontakt iz OAI Identify odgovora)? | Z05 | Vanjska radnja traži Danielovo odobrenje. |
| 5 | Rana mala proba Verite s 2 do 3 korisnika (P00): da ili ne, i tko su sudionici? | P00 | V1 dovodi korisnike tek na kraju (P02). |
| 6 | Potvrda da uvjet F4 više ne vrijedi za ovaj plan (Daniel, 10. 12. 2026.) te kako se razumiju Q-11 i opseg pilota. | Z00, Z01 | V1 na više mjesta traži „provjeru uvjeta F4”. |

## 11. Ispravke dokumenta

### 11.1 Oznake

| Oznaka | Značenje | Izvor |
|---|---|---|
| T98 | Oznaka povučenog rada iz Crossrefa i Retraction Watcha u Lekti | Naslov DAN-18 (Done, Lekta PR #309) |
| Q-11 | Nedefinirano u v1, autor treba dopuniti. Spominje se uz DAN-1591 i Z01. | v1 §2 |
| F4 | Uvjet „tek nakon F4”. Daniel ga je ukinuo 10. 12. 2026. Z00 ga uklanja. | v1 §2, Z01, DAN-1579 |
| V15 | Statistička analiza u Ducturi (frequencies, descriptive, correlation, inačica 1.0.0) | SRV `server/domain/analysis/**`, WEB `packages/app/src/host/analysis/**` |
| ZN-0 | Upis odluka O-1 do O-6 | Naslov DAN-1579 |
| ZN-10 | Normalizator navoda za R2 | Naslov DAN-1589 |
| ZN-11 | Točan ishod R1 u M57 | Naslov DAN-1590 |
| ZN-12 | ADR paket provjera izvora | Naslov DAN-1591 |
| ZN-* ostalo | Nedefinirano u v1, autor treba dopuniti. | nema |
| INT-34 | Zadatak spojen nakon INT-33; trag je DAN-1524 | DAN-1524 |
| M57 | DOI i ISBN u bibliografskom zapisu | Naslov DAN-406 |
| M87 | Iz naslova DAN-441 („PDF izvori u bilježnici, provjera doslovnog citata”); podjela između M87 i A-03 je naslućena | Naslov DAN-441 |
| V11 | Proširenje literature | Naslov DAN-459 |
| A-03 | Iz istog naslova DAN-441; podjela između M87 i A-03 je naslućena | Naslov DAN-441 |
| R1, R2 | Nedefinirano u v1, autor treba dopuniti. Iz naslova DAN-1589 i DAN-1590 naslućuje se da je R2 ugovor normalizatora navoda, a R1 ishod provjere. | Naslovi DAN-1589, DAN-1590 |
| O1, O2 | Izvori v1: O1 pilot bez novih funkcija, O2 širi servis poslije pilota | v1 §2, §11 |
| O3–O6 | Nedefinirano u v1, autor treba dopuniti. Ne miješati s odlukama O-1 do O-6 iz ZN-0. | nema |
| C-39–C-41, N-5 | Nedefinirano u v1, autor treba dopuniti. Pojavljuju se samo kroz U1. | U1 |

### 11.2 Izvor U1

U1 je „radni tekst” Ustava Ducture v1.11 od 24. 11. 2026., čl. C-39 do C-41 i N-5. Poveznica je privatna poveznica, uklonjena. Izvor je neprovjerljiv. Pravila Ducture navode kao mjerodavan Product Constitution v1.3. Dok se U1 ne uskladi s kanonskim ustavom i ne pohrani u repo, nijedna stavka ovog plana ne oslanja se na U1.

### 11.3 DAN-1524 i R05

- V1 u Preklapanjima navodi DAN-1524 za N01–N07 i R01–R06, a stavka R05 u tragu nema DAN-1524. V2 je R05 dodao DAN-1524.
- DAN-1524 (INT-34) je zatvoren (Done). Zatvoren je uz sedam tadašnjih padova V15, a G2 bilježi kasniji uspješan lokalni prolaz. U v2 je samo povijesni trag. Nove stavke ne smiju se zatvarati kroz njega.

### 11.4 Ostalo iz pregleda v1

- Redundantni preduvjeti iz v1: V06 → V03, R01 → Z03 i P01 → N07 uklonjeni su jer slijede iz drugih ovisnosti. N07a i dalje izričito navodi N05; to ne mijenja kritični put.
- „Mapa toka” nije bila stavka. U v2 je to V01a.
- Replikata se u tekstu sučelja nikad ne naziva replikacijom. Dokazuje ponovljivost izračuna (Z03, R05).
- Granice V15 čitaju se iz kataloga, ne iz tvrdo upisanih brojki (N01).

## 12. Izvori

### 12.1 Ocjena izvora iz v1

| Oznaka | Izvor | Ocjena 12. 12. 2026. |
|---|---|---|
| X1 | Crossref REST API, uvod | Tvrdnje plana su uglavnom točne, ali ih ova stranica (2020.) ne pokriva. Dodati stranicu o pristupu i ograničenjima i swagger. |
| X2 | Crossref Retraction Watch | Točno. |
| X3 | DataCite REST API | Točno. |
| X4 | RFC 8785, §3.2.3 | Točno. §3.2.3 je sortiranje svojstava. Za brojeve dodati odjeljak o serijalizaciji brojeva. Svi otisci iz primjera (pet različitih vrijednosti) neovisno reproducirani. |
| X5 | RO-Crate 1.2 | Zastarjelo. Aktualan je RO-Crate 1.3. |
| X6 | RO-Crate metapodaci JSON-LD | Zastarjelo, isti razlog. |
| U1 | Radni tekst Ustava v1.11 | Neprovjerljiv, privatna poveznica, uklonjena (11.2). |

### 12.2 Novi javni izvori (dohvat 12. 12. 2026.)

- Crossref pristup i ograničenja: https://crossref.org/documentation/retrieve-metadata/rest-api/access-and-authentication/
- Crossref najava promjene ograničenja (na snazi od 1. 12. 2025.): https://crossref.org/blog/announcing-changes-to-rest-api-rate-limits/
- Crossref Retraction Watch: https://crossref.org/documentation/retrieve-metadata/retraction-watch/
- Crossref swagger: https://api.crossref.org/swagger-docs
- Crossref privatnost: https://www.crossref.org/operations-and-sustainability/privacy/
- Ukidanje RW oznaka u Labs API-ju: https://community.crossref.org/t/deprecating-retraction-watch-annotations-in-the-labs-api/15884
- Retraction Watch podaci: https://gitlab.com/crossref/retraction-watch-data
- DataCite REST API: https://support.datacite.org/docs/rest-api
- RO-Crate 1.3: https://www.researchobject.org/ro-crate/specification/1.3/
- RO-Crate 1.2: https://www.researchobject.org/ro-crate/specification/1.2/
- Workflow Run Crate (WRROC): https://www.researchobject.org/workflow-run-crate/
- RFC 8785: https://www.rfc-editor.org/rfc/rfc8785.html
- Hrčak, interoperabilnost: https://hrcak.srce.hr/interoperabilnost
- Hrčak OAI-PMH: https://hrcak.srce.hr/oai/?verb=Identify
- Dabar OAI-PMH: https://dabar.srce.hr/oai/?verb=Identify
- Pravilnik sustava Dabar: https://wiki.srce.hr/download/attachments/163286513/Pravilnik%20sustava%20Dabar.pdf
- Direktiva (EU) 2019/790: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32019L0790
- ZAPSP, NN 111/21: https://narodne-novine.nn.hr/clanci/sluzbeni/2021_10_111_1941.html
- Zotero i Retraction Watch: https://www.zotero.org/blog/retracted-item-notification/
- statcheck: https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7540394/
- scrutiny (GRIM, GRIMMER, DEBIT): https://cran.r-project.org/web/packages/scrutiny/scrutiny.pdf
- CODECHECK: https://www.utwente.nl/en/itc/research/way-of-working/open-science/codecheck/
- OpenAlex, autentikacija: https://developers.openalex.org/api-reference/authentication
- Radovi o izmišljenim citatima: https://arxiv.org/abs/2602.15871 i https://arxiv.org/pdf/2607.22693

### 12.3 Interni izvori

Revizije pregledane 12. 12. 2026.: Ductus d65b9dbd, .github b7647539, Lekta 562b979c (pin u WEB-u 272ea0f), WEB 7133af60, SRV 36fca23d. Putanje u odjeljku 4 odnose se na te revizije. Linear se navodi samo oznakama DAN-xxx.

### 12.4 Ograničenja

- Testovi nisu pokretani. Stanje koda utvrđeno je čitanjem.
- Nisu pročitani: tekst Pravilnika Dabra, odjeljak RFC 8785 o brojevima, popis promjena RO-Crate 1.3.
- Interni izvori v1 (Linear, privatni repozitoriji, U1) provjereni su samo koliko je navedeno u odjeljcima 4 i 11.
