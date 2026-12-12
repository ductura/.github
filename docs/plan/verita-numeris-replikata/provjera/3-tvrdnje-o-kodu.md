# Provjera tvrdnji plana (Verita, Numeris, Replikata) o kodu

Provjerene revizije:
- **SRV** origin/main = 36fca23d. Ista je kao u planu.
- **WEB** origin/main = 7133af60. Plan je pregledao 4bd37d4.
- **Lekta** master = 562b979. Ista je kao u planu. Čitana je preko `gh api`.

Ništa nisam mijenjao i nisam pokretao testove ni buildove. Otiske sam izračunao skriptom u scratchpadu na dva načina: stvarnim SRV `runAnalysis` i neovisnom JCS implementacijom.

## 1. Tvrdnje

| # | Tvrdnja plana | Presuda | Dokaz | Objašnjenje |
|---|---|---|---|---|
| 1 | L3 je stari prijedlog, „nije izvedeno” (§2) | TOČNO | Lekta `docs/design/citation-existence-verification.md:3` | Piše „Status: prijedlog (nije implementirano)”. |
| 2 | L1 ima provjeru na zahtjev i oznaku povučenog rada | TOČNO | Lekta `src/citations/verify-existence.ts:29-73,140-146,249-260` | Oznaka povlačenja čita se samo iz `updated-by` i samo uz found. |
| 3 | G1 dokumentira oznaku povlačenja | TOČNO | Lekta PR #309, spojen 5. 10. 2026. | Naslov: „T98 … iz Crossref updated-by, samo uz found”. |
| 4 | L2 traži znakove i brojke, a ne matematičku vezu | TOČNO | Lekta `src/analysis/source-claim-check.ts:1-11` | Traži podniz nakon normalizacije razmaka i sam priznaje lažne pozitive. |
| 5 | W1: pin 272ea0f… i 418 datoteka | TOČNO | WEB `packages/lekta/LEKTA-PIN.json:3-4`; `packages/lekta/ductura/pin.test.ts:21,27` | 418 = 415 Lektinih datoteka + 3 nove iz zakrpe (`src/integration/ductura-adapteri.ts`, `src/integration/katedra-capture.ts`, `src/report/pricing.ts`). U stablu je izbrojeno točno 418 datoteka u `src`, `tests` i `data`. |
| 6 | Master Lekte je druga revizija, razlike treba provjeriti | TOČNO; presjek je 0 | `gh` compare 272ea0f...562b979; skripta u scratchpadu | Master je 11 commita ispred pina i mijenja 15 datoteka: CI, `supabase/migrations/0213`, `0214`, katedra testove i helpere. Presjek tih 15 putanja s 415 `izvor` zapisa i 19 prilagodbi je prazan. |
| 7 | W7 i W8 postoje i pokrivaju lokalnu usporedbu navoda | TOČNO | WEB `packages/app/src/host/editor/stem/quote-check.ts:1-6,78` (`checkQuote`); `src/components/editor/sources/proofs/quote-match.ts:40` (`judgeQuote`) | Radi samo na uređaju. Pragovi: navod 15 znakova, doseg 60, bilješka 20; najmanje 8 slova i 20 znakova teksta; udjeli 0,6 i 0,7. |
| 8 | S5–S11 i W9 pokrivaju izvedbu i prikaz osnovnih analiza | TOČNO | SRV `server/domain/analysis/registry.ts:25-41`; WEB `packages/app/src/host/analysis/result/ResultView.tsx:57-68,147-150` | Postoje tri analize, sve u verziji 1.0.0. Prikaz pokazuje inačicu, rowCount, oba otiska s kopiranjem i otherCount. |
| 9 | G2 bilježi uspješnu lokalnu V15 | TOČNO | ductura/.github PR #129, spojen 28. 11., tijelo r. 8 | „V15 analiza prolazi (katalog 200, pokreti 200, 422, 401)”. |
| 10 | Zastavica je zadano isključena; postoji lokalna iznimka | TOČNO | SRV `server/http/analysis/index.ts:36,38-56`; `server/http/analysis/README.md:5,9-11` | Iznimka traži `DUCTUS_ANALYSIS_LOCAL=1`, development, fake-oidc i nepostavljen `DUCTURA_DEPLOYMENT`. Inače vraća 404 `not_found` (r. 126, 154). |
| 11 | Izračun vraća inačicu i oba otiska | TOČNO | SRV `server/domain/analysis/run.ts:19-26,166-175`; `fingerprint.ts:24-31` | Vraća `{analysisId, analysisVersion, datasetSha256, resultSha256, rowCount, result}` i ništa ne sprema. |
| 12 | HTTP 200 s `not-found` izvorni čitač može pročitati kao found | TOČNO (utvrđeno čitanjem koda) | SRV `server/http/citation-check.ts:104`; WEB `packages/lekta/ductura/adapteri.ts:69-77`; WEB `packages/lekta/src/citations/verify-existence.ts:250-262` | Adapter postavlja `ok` za svaki 2xx odgovor, a čitač za DOI pretvara `res.ok` u found. PRILAGODBE ne mijenjaju čitanje: diraju samo uvoz, izvor `fetchImpl` i rok u `verifyReferences` (`PRILAGODBE.patch:281-354`). |
| 13 | Server šalje `retraction`, a čitač traži `message.updated-by` | TOČNO (utvrđeno čitanjem koda) | SRV `server/contracts/routes/citation-check.ts:31-36,51-62`; WEB `.../verify-existence.ts:50-58,255-257` | SRV tijelo nema `message`, pa se oznaka povlačenja kroz adapter gubi. |
| 14 | Prijenos šalje `query.bibliographic/rows/select`, a ugovor očekuje polja | TOČNO (utvrđeno čitanjem koda) | WEB `adapteri.ts:36-55`; SRV `server/contracts/routes/citation-check.ts:15-21,46` | `referenceQuery` je zatvoren, pa bi stvarni SRV vratio 422. Čitač to pretvara u `unchecked` (WEB `verify-existence.ts:271`). Nije pokrenuto. |
| 15 | Ugovor vraća `candidate`, a čitač traži `message`/`message.items` | TOČNO (utvrđeno čitanjem koda) | SRV `server/contracts/routes/citation-check.ts:80-92`; `server/http/citation-check.ts:101-102`; WEB `packages/lekta/src/citations/bibliography-enrichment.ts:129-132` | Kroz adapter bi dopuna ostala prazna. Zakrpa za ovu datoteku (`PRILAGODBE.patch:213-260`) mijenja samo prijenos i `titleScore`. |
| 16 | „Katalog ograničava pozive: 429 ili 503” | TOČNO (Retry-After je zahtjev plana, a ne tvrdnja o kodu) | SRV `server/http/citation-check.ts:95-100`; `server/source-lookup/citation-check.ts:352-355,372-376`; `server/contracts/routes/citation-check.ts:23-29,45` | 429 s Retry-After vraća samo vlastito ograničenje poslužitelja (1 poziv u sekundi, `server/http/crossref-gate.ts`). Crossrefov 429 i 503 postaju 503 `unavailable` bez Retry-After. Popis ERRORS u ugovoru nema 429. |
| 17 | Test ugrađenog paketa glumi izvorni Crossref (W4) | TOČNO | WEB `packages/lekta/ductura/adapteri.test.ts:61-73` | Lažna „Ductura ruta” vraća sirovi Crossrefov status i tijelo. Test zato prolazi unatoč razlikama iz r. 12–15. |
| 18 | „Bez dokaza da sadašnji korisnik prolazi tim putem” | TOČNO | WEB grep: `postaviDucturaAdaptere` postoji samo u `packages/lekta/ductura/*`, `README.md:47` i komentaru `dict/pogon.ts:37`. Izvan `packages/lekta` nijedna datoteka (bez generiranih) ne spominje `citations.verify-existence`, `citations.enrich`, `CITATI_OPERACIJE` ni `ductura-adapteri`; jedina iznimka je popis izuzeća u `src/client/no-direct-api.test.ts`. | Nema aktivnog pozivatelja. Ugrađena Lekta bez adaptera vraća `unchecked` (`adapteri.test.ts:105-115`). |
| 19 | §10: provjera citata radi samo uz development, fake-oidc, kontakt i demo studenta | TOČNO | SRV `server/http/citation-check.ts:58-64,83-88` | Inače 503 `unavailable`; kriva ustanova ili uloga daje 403. |
| 20 | N01/§4: granice 500/12/64/131 072, prazno = `null`, 50 kategorija | TOČNO | SRV `server/domain/analysis/dataset.ts:8-14,166-167`; `frequencies.ts:10` | Prazan tekst se odbija s `cell_empty_text`. |
| 21 | Udio = count/n; udio u svim redcima je posebna vrijednost s nazivnikom rowCount | TOČNO | SRV `frequencies.ts:15,141`; `run.ts:166-175` | `share` je zaokružen na 6 decimala. |
| 22 | „Za polovice predlaže se zaokruživanje naviše” | Prijedlog, nije tvrdnja o kodu | SRV `descriptive.ts:20-25` | Kod koristi `Number(x.toFixed(6))`: binarni toFixed, ne pravilo polovica naviše. Pravilo usporedbe to mora razlikovati. |
| 23 | N06: sredina, uzoračka devijacija i Pearson „kad ih verzija podržava” | TOČNO (već postoje u 1.0.0) | SRV `descriptive.ts:108` (dijeli s n−1); `correlation.ts:1,9-13,26-28` | Prihvat N06 kod već ispunjava: za 1, 2, 3 sredina je 2 a sd 1; za proporcionalne nizove r je 1; za konstantan niz ili n<3 r je null; nedostajuće vrijednosti brišu se po parovima. |
| 24 | §5 kontrolni primjer i otisci | TOČNO | Skripta: stvarni `runAnalysis` i neovisni JCS | Svi otisci iz §5 se podudaraju. Za inačicu „prvi Da postaje Ne”: Da 5 (0,625), Ne 3 (0,375), n 8, missing 2, rowCount 10. Prihvat N01 (8 odgovora, 2 praznine, 6 Da) vrijedi za izvorni primjer. |
| 25 | S11: zlatni primjeri postoje | TOČNO | SRV `server/domain/analysis/golden/versions.json`, `golden/croatian-frequencies.json`, `golden.test.ts` | Primjeri već nose otiske. |
| 26 | S4: provjera izvora bez identifikatora | TOČNO | SRV `server/domain/sources/README.md:1-12` | Plan je navodi, ali je ne ucrtava u kartu tokova (vidi 2a). |
| 27 | G3 (WEB #1941) i G4 (SRV #1493) | TOČNO; oba su spojena kroz vlak | Oba PR-a su CLOSED. WEB `cfe65d70` „VLAK web: #1941 (#1989)”; SRV `b670649d` „VLAK srv: #1493 … (#1512)” | CLOSED ovdje znači squash kroz vlak, a ne odbijanje. |
| 28 | DAN-*, O1, O2, U1, G5, Z01–Z03, Q-11, F4 | NE MOGU PROVJERITI | Linear, privatni dokumenti, ChatGPT poveznica | Izvan opsega provjere koda. Napomena: po memoriji sesije Daniel je 10. 12. ukinuo pravilo „tek nakon F4”, a plan (§2, ZN-0) ga još navodi kao uvjet. To treba potvrditi. |

## 2. Što plan propušta ili ne izvodi do kraja (s utjecajem na zadatke)

**a) S4 je naveden, ali nedostaje u karti tokova (V01, V02, V07).**
Ruta `student.work-sources.existence.post` vodi na `POST /api/v1/student/assignments/{assignmentId}/sources/{sourceId}/existence` (SRV `server/contracts/routes/student-sources.ts:233-271`, `server/http/work-sources/existence.ts:58-130`). Ruta:
- radi samo nad **spremljenim izvorom rada bez DOI-ja i ISBN-a**; za izvor s identifikatorom vraća `has_identifier` i ništa ne šalje;
- vraća ishode `found`, `probable`, `not_found`, `not_indexed`, `unchecked` i `matchedTitle`;
- nema povlačenja ni dopune;
- ima ista vrata kao provjera citata: development, fake-oidc, kontakt i demo student; bez njih 503, inače 403;
- šalje 429 s Retry-After.

Za DOI ruta upućuje na rutu za provjeru (`citations.verify-existence.get`). Dakle ne zamjenjuje Crossref proxy, nego ga dopunjuje. Ishode imenuje drugačije (`probable`/`not_found` umjesto `weak`/`not-found`).

Karta iz §3 i V02 moraju obuhvatiti obje rute i dva rječnika ishoda. U WEB aplikaciji nisam našao pozivatelja ni te rute. Ovo ne smanjuje V01 samo po sebi, ali V02 („jedan način čitanja”) postaje usklađivanje triju rječnika: Lekta, citations i work-sources.

**b) Nijedna putanja provjere citata nema aktivnog pozivatelja u WEB-u (V01, V07).**
- Ugrađena Lekta zato danas uvijek daje `unchecked`.
- V01 time nije popravak pogreške koju korisnici vide. To je preduvjet za uključenje.
- Prihvat V01 „ili zapisati da nije spojena” već je ispunjen ovim nalazom. Ostaje dokaz s pravim HTTP slojem.

**c) W4 daje lažnu sigurnost (V01).**
`laznaRuta` (`adapteri.test.ts:61-73`) glumi rutu koja vraća sirovi Crossref, a ne SRV oblik:
- verdict s HTTP 200;
- `candidate`;
- 422 za nepoznati ključ upita.

Popravak mora zamijeniti ili dopuniti tu lažnu rutu stvarnim oblikom ugovora. Inače test ostaje zelen i uz pogrešan spoj.

**d) Gdje se može popraviti (V02).**
- `verify-existence.ts` i `bibliography-enrichment.ts` već su u PRILAGODBAMA.
- `ductura/adapteri.ts` nije u pinu.
- Plan zabranjuje ručno prepravljanje preuzetih datoteka. Zato se prevođenje SRV ishoda u Lektin oblik najmanje kosi s pravilima pina ako ide u adapter. Promjena čitača tražila bi novu prilagodbu i provjeru `pin.test.ts`.
- Usput: zakrpa mijenja i ponašanje `titleScore` u dopuni (`PRILAGODBE.patch:238-250`). Ductura i Lekta zato već danas daju različit `score` za isti naslov. Za V08 („iste primjere u obje aplikacije”) to treba unaprijed označiti.

**e) Ugovor i kod nisu usklađeni oko 429 (V01, V04).**
- Popis ERRORS (`server/contracts/routes/citation-check.ts:23-29`) nema 429, iako ga ruta vraća (`server/http/citation-check.ts:95-97`).
- Crossrefovo ograničenje stiže kao 503 bez Retry-After.
- Usklađivanje je mali zaseban SRV zadatak. Promjena ugovora traži provjeru `contracts:breaking`.

**f) Retraction po naslovu (V04, V08).**
- SRV uzima povlačenje samo kad se DOI podudara (`server/source-lookup/citation-check.ts:414-415`).
- Lekta za pogodak po naslovu traži točan identitet (`verify-existence.ts:213-217`).
- Kontrolni skup treba slučaj „povučen rad nađen po naslovu, bez DOI-ja u referenci”.

**g) Dodatne granice V15 koje plan ne navodi (N01, N02).**
- Najveća apsolutna vrijednost broja je 1e15 (`dataset.ts:21`).
- −0 postaje 0 (`dataset.ts:163`).
- Duljina se broji u kodnim točkama.
- Tablica bez redaka daje `no_rows`.
- Ime stupca ima najviše 40 znakova (`dataset.ts:8-14`), ne smije se ponavljati i ne smije biti ime iz prototipa (`dataset.ts`, provjera stupaca).
- Najviše je 12 varijabli (`MAX_VARIABLES`, `registry.ts`).
- Katalog **ne** vraća `maxColumnNameLength` (`server/http/analysis/index.ts:73-91`). WEB ga zato drži upisanog (`packages/app/src/host/analysis/api/limits.ts`, `MAX_COLUMN_NAME_LENGTH = 40`). Zahtjev „uvijek čitati objavljeni katalog” za tu granicu nije ispunjiv bez male SRV izmjene.

**h) Poredak frekvencija (N03).**
Poredak je po broju silazno, a kod jednakog broja po hrvatskoj abecedi (`frequencies.ts:132-134`). Pravilo usporedbe treba uparivati kategorije po vrijednosti, a ne po položaju.

**i) N06 je u velikom dijelu povezivanje sučelja.**
Prihvat N06 je u kodu već ispunjen (r. 23 tablice), a WEB već prikazuje opisnu statistiku i korelacijsku matricu (`ResultView.tsx`, `format.ts`). Procjena od 3 do 5 dana vjerojatno se odnosi samo na vezu s brojkom u radu (N02–N05), a ne na izračun.

**j) Replikata (R01–R03).**
- Plan točno navodi da `datasetSha256` obuhvaća `{dataset:{columns,rows}, variables}` i da se mijenja s poretkom redaka (§5, potvrđeno izračunom).
- Uz to: zahtjev ima zatvorene ključeve (`run.ts:51,133`), a nepoznata verzija daje `unknown_analysis_version` (`run.ts:143-144`). To potvrđuje da se u V15 ne smiju dodavati polja i da opis mora biti zaseban format.
- Gumba ni formata „opis analize” u WEB-u nema.

**k) WEB V15 je već cijela stranica (N02, R02).**
Postoje učitavanje CSV-a, prepoznavanje vrsta, odabir analize, primjeri i rezultat (`packages/app/src/host/analysis/**`). Rute su `packages/app/app/(host)/student/statisticka-analiza/page.tsx` i `.../nastavnik/statisticka-analiza/page.tsx`. Numeris i Replikata grade na postojećoj stranici, a ne na novom ekranu.

**l) WEB main se pomaknuo** s 4bd37d4 na 7133af60. Datoteke W1–W9 postoje, a gornje presude vrijede na novom mainu.
