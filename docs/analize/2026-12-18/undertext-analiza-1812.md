# Undertext: vlastita analiza orkestratora

Datum: 18. 12. 2026.
Podloga: dokument „Undertext: što Ductura može preuzeti”, javna dokumentacija Undertexta (seals, provenance, trust-model, Capture, PyPI 0.0.2) i stvarno stanje koda na `origin/main` (WEB d54ea45e, SRV c49346cb). Ništa nije implementirano ni upisano u `red.json`.

## 1. Zaključak u pet rečenica

1. Dokument dobro bira ideje, ali **podcjenjuje Ducturu**: pečat predaje, verzija metode, provjera izvan sučelja, dnevnik pristupa i ponovna predaja s povlačenjem **već postoje u kodu**, ne samo u specifikaciji.
2. Stvarna praznina je jedna velika i tri male. Velika je oznaka **dorađeno**: AI tekst koji je student promijenio, odvojeno od AI teksta prihvaćenog bez promjene. Male su model povjerenja na jednom mjestu, izvoz za žalbu ili reviziju i čuvanje podrijetla pri premještanju unutar dokumenta.
3. Dokument **proturječi dvjema Danielovim odlukama**. Postoci podrijetla ostaju („Ostavimo”, 18. 12.). AI razine nisu 0–3, nego ih od danas definira fakultet (AI-RAZINE-FAKULTET-SRV).
4. Undertext Capture za pilot ne treba. Naši AI pozivi idu preko našeg poslužitelja, pa potpisani zapis poziva možemo dati vlastitim Ed25519 ključem. Capture je beta 0.0.2, a način „Witnessed” šalje tekst i vjerodajnice tuđem notaru.
5. Undertext nije izravni konkurent za fakultet: nema kolegija, mentora, ocjenjivanja, rubrike ni AAI@EduHr. Potvrđuje naš smjer „proces umjesto detektora”.

## 2. Što dokument kaže i što je stvarno stanje

| Tvrdnja ili prijedlog dokumenta | Stvarno stanje u Ducturi | Ocjena |
|---|---|---|
| Pečat predaje je novost, sada samo „u specifikaciji” | **Postoji.** Predaja zatvara pakete evidencije (`20261026120000_submission_closes_package.sql`). Zapis predaje je odrezan na predanoj reviziji, sa svim segmentima u lancu i potpisom (`read_submission_record`). Potpisana potvrda v2 (`submission-receipt-v2.md`) ima javnu provjeru, PDF s QR kodom i stranicu `predaja/potvrda` | Ne graditi iznova. Najviše jedna čitljiva oznaka na potvrdi |
| Svaka ponovna predaja novi pečat, stari ostaje | **Postoji.** Svaki pokušaj je novi zapis s vlastitom potvrdom; ništa se ne briše (`20261201100100_submission_withdrawal.sql`) | Gotovo |
| Povlačenje mijenja status, ne briše trag | **Postoji.** Povlačenje ima vlastitu potpisanu potvrdu (`ductus-submission-withdrawal-receipt-v1`), dopušteno je samo prije roka, a nastavnik ga može isključiti | Gotovo, i bolje od Undertexta (njihovo „withdrawn” samo kaže da je povučeno) |
| Verzija metode u zapisu | **Postoji.** `evidenceSchema` v2/v3/v4 po segmentu i imenovani formati (`ductura-evidence-chain-v1`, `evidence-export.v1`, `checkpoint.v2`, `ai-transfer-v1`) | Gotovo. Nedostaje samo da se verzija vidi na potvrdi |
| Provjera izvan sučelja, javnim ključem | **Postoji.** `scripts/evidence-verify` (četiri načina, bez mreže i baze), `evidencija-rada.zip` i `prenosivi-zapis.zip` | Gotovo |
| Dnevnik pristupa, student vidi tko je otvorio rad | **Postoji.** `audit_access_log`, `read_my_access_log` i studentska stranica `dnevnik-pristupa` | Gotovo |
| Izvoz samo tog rada i kolegija | **Djelomično.** Izvoz evidencije daje samo vlastiti rad studenta (tuđi daje 404, i nastavniku) | Nedostaje izvoz za žalbu ili reviziju (nastavnik ili ustanova, uz zapis u dnevnik) |
| Promptovi se ne izvoze automatski | **Već tako.** U `evidencija-rada.zip` su samo id-evi i hashevi prijenosa. Razgovori idu uz deklaraciju studenta i prikazuju se prije potvrde | Gotovo |
| Oznaka dorađeno | **Nedostaje.** Postoje `ai-transfer` i `assistant_match` (≥ 8 riječi zaredom i dalje jednako odgovoru). Prepravak ispod praga se ne označava, a `applied-suggestion` i `own-variant` su rezervirani i nisu dopušteni | **Najvrjednije za preuzeti** |
| Odbijeni AI prijedlozi ostaju u evidenciji | **Nedostaje.** Stanje `rejected` u shemi asistenta znači odbijen zahtjev, ne studentovu odluku | Treba odluku (privatnost, vidi 4.2) |
| Lekta kao vlastita oznaka „alat” | **Naručeno danas** (EVID-LEKTA-IZVOR-SRV/WEB) | U tijeku |
| Diktiranje i pomoćna tehnologija kao pošten unos | **Djelomično.** `composition` i `keyless-input` postoje, a diktiranje nema vlastiti izvor | Prvo izmjeriti u LAB-EDITORA-PROTO (točka 5 već mjeri diktiranje) |
| Model povjerenja napisan pošteno | **Djelomično.** Rečenice o granicama su raspršene: `procitaj-me.txt` u izvozu, README za `evidence-verify` i pokoji tekst u sučelju | Jedan tekst na jednom mjestu |
| Tuđi agent ne ulazi u rad | **Već tako.** Nema MCP-a ni vanjskog agenta; jedini vanjski ulaz je Word dodatak | Gotovo |
| „AI razine 0 do 3 po kolegiju” | **Netočno.** Danas su tri pravila (zabranjeno, djelomično dopušteno, potaknuto) s katalogom svrha, a od 18. 12. razine definira fakultet | Prevesti sve „razina 2 i 3” u „razine fakulteta koje dopuštaju AI” |
| „Ductura je odlučila bez postotaka” | **Netočno.** Daniel 18. 12.: `OriginShare.percent` ostaje | Ne preuzeti tu tvrdnju. Vidi 4.4 |

## 3. Što Undertext radi bolje i vrijedi preuzeti

### 3.1. Dorađeno (najvažnije)

Undertextovo pravilo: AI rečenica postaje „shaped” čim čovjek promijeni neku od njezinih riječi, i ostaje to dok promjena traje. Premještanje, oblikovanje i prihvaćanje bez promjene to nisu.

Moja ocjena:
- **Ideja je dobra:** razlikuje „uzeo i ostavio” od „uzeo i prepravio”, a to nastavniku najviše treba.
- **Njihovo pravilo je preslabo:** jedna promijenjena riječ preoblikuje cijelu rečenicu. Dokument to spominje kao rizik, ali nudi samo „nastavnik vidi reprodukciju”.
- **Naš prijedlog:** oznaka po rasponu znakova, ne po rečenici. Unutar AI rečenice nepromijenjeni dijelovi ostaju „AI bez promjene”, a samo promijenjene riječi postaju studentove. Prikaz pokazuje rečenicu kao „dorađeno” samo ako je promijenjen stvaran dio (prag se mjeri u Labu, ne izmišlja). Sitna kozmetička promjena tako ne pere cijelu rečenicu.
- **Tehnički temelj već imamo:** `ai-transfer` s hashom, `origin_segments` i rezervirani `own-variant`. Treba novo pravilo praćenja raspona nakon prijenosa, a ne novi sustav.
- `assistant_match` (≥ 8 riječi) ostaje kao druga linija za tekst koji je ušao mimo prijenosa (prepisan rukom iz našeg asistenta).

### 3.2. Premještanje unutar dokumenta i poništavanje čuvaju podrijetlo

Kod Undertexta kopiranje i izrezivanje unutar istog dokumenta te „poništi” čuvaju izvorno podrijetlo. Dokument to ne spominje, a za nas je to **najveći rizik lažnog „vanjskog”**. Imamo izvore `cut`, `drop` i `paste`, ali nije izmjereno označava li se premještanje vlastitog odlomka kao zalijepljeno. Student koji preslaguje vlastiti rad ne smije dobiti oznaku vanjskog teksta.

Preporuka: dodati u LAB-EDITORA-PROTO, točka 5:
- izrezivanje i lijepljenje vlastitog odlomka;
- povlačenje mišem;
- poništavanje i ponavljanje;
- kopija iz drugog vlastitog rada istog studenta.

### 3.3. Što pečat ne zna

Njihov model povjerenja ima tri jasne rečenice:
- ideje se ne vide, a prepisivanje rukom je tipkanje;
- što se dogodilo izvan editora ne znaju;
- identitet jamči platforma, ne oni.

To je zaštita od prevelikih tvrdnji prema fakultetu, ministarstvu i u eventualnom sporu. Rečenica iz dokumenta je dobra i preuzeo bih je gotovo doslovno, uz jednu dopunu: „Oznake podrijetla su činjenica o načinu unosa, ne ocjena i ne presuda.”

### 3.4. Jedna čitljiva oznaka predaje

Imamo jači pečat od Undertexta, ali ga nastavnik vidi kao tehničku potvrdu. Kratka oznaka na potvrdi i u pregledu rada pomaže: datum, kratki kod potvrde, razina fakulteta, deklaracija da ili ne, verzija metode. Mali -LOGIKA posao nad postojećom potvrdom, bez nove sheme.

## 4. Gdje se ne slažem s dokumentom

### 4.1. Capture nije prioritet ni za Lab

Dokument predlaže prototip Capture ideje u Labu. Ja bih to spustio na kraj reda:

- Naši AI pozivi prolaze kroz naš poslužitelj. Zapis poziva (model, vrijeme, hash upita i odgovora) možemo potpisati vlastitim Ed25519 ključem, kao i ostalu evidenciju. To pokriva spor „što je sustav predložio”.
- TLSNotary dodaje samo jedno: dokaz da **ni naš poslužitelj** nije lagao o odgovoru pružatelja. To je važno tek ako Ductura postane strana u sporu. Za pilot je to preskupo u složenosti.
- Capture je beta 0.0.2. Formati se mogu mijenjati, a paket na PyPI-ju nema provenance ni Trusted Publishing.
- Način „Witnessed” šalje tekst i vjerodajnice operatoru notara, što je za studentske podatke neprihvatljivo.

Preporuka: ako išta, onda mali zadatak „potpisani zapis AI poziva” u postojećem lancu evidencije, a Capture tek nakon pilota.

### 4.2. Odbijeni prijedlozi: oprez

Dokument kaže da odbijeni prijedlozi ostaju u evidenciji jer pokazuju studentovu odluku. Naš asistent nije inline prijedlog nego razgovor s prijenosom, pa je „odbijeno” zapravo „pročitao, nije prenio”. Bilježenje toga znači čuvanje razgovora koji nisu ušli u rad. To je više osobnih podataka i nadzor razmišljanja, a ne rada. Razgovori ionako idu uz deklaraciju.

Preporuka: ne bilježiti odbijene razgovore u evidenciju. Bilježiti samo ono što je ušlo u tekst (prenesen i dorađen ili nedorađen). To je Danielova odluka.

### 4.3. Broj promptova i sesija

Dokument ga dopušta kao kontekst u vremenskoj crti. Slažem se samo uz uvjet da se nikad ne prikazuje kao brojka uz rad i da ne ulazi u potvrdu. Undertext ga stavlja u jednu rečenicu uz rad, a upravo to ne treba.

### 4.4. Postoci

Dokument postotke odbacuje kao „odluku Ducture”, a Daniel je danas odlučio da `OriginShare.percent` ostaje. Undertext pokazuje kako to izgleda: postoci u javnoj rečenici uz rad, uz izričitu napomenu da „nema ukupne ocjene”. Pouka za nas nije ukloniti postotke, nego **gdje se prikazuju**: ne u kratkoj oznaci predaje, nego u pregledu podrijetla, uz tekst modela povjerenja. Ne otvaram novu odluku; samo bilježim proturječje dokumenta.

### 4.5. Javna provjera potvrde

Undertextovi pečati su prema zadanim postavkama javni svakome s poveznicom. Mi imamo javnu provjeru potvrde (`public_receipt_verification`). Treba potvrditi da javna provjera otkriva samo valjanost i vrijeme, a ne ime studenta, naslov ni sadržaj. Ovo nije nalaz nego provjera. Ako nešto nađe, ide privatno u `sigurnosni-nalazi`.

## 5. Što ne preuzeti

Slažem se s dokumentom:
- tuđi editor u iframeu;
- vlastiti agent studenta (MCP);
- Turnstile kao dokaz čovjeka;
- obavezni sigurnosni ključ za seminar;
- mjera truda;
- javna kratka poveznica na rad;
- SDK kao temelj pilota (podaci izvan EU nisu provjereni, a ključ platforme može pokrenuti sesiju kao bilo tko).

Pouke za budući Ductura API (nakon plaćenog pilota) su dobre i ostaju samo bilješka:
- kratki token po radu i ulozi;
- tajna samo na poslužitelju;
- zapis koji je ključ pokrenuo sesiju.

## 6. Licenca

- `undertext-capture` 0.0.2: MIT, dopušteno po §6, uz obavijest o autorskim pravima. Rano je i beta, a provenance paketa nema.
- Editor, platforma i editor SDK nemaju navedenu licencu. Ne kopirati ništa.
- Ništa od ovoga ne treba za predložene zadatke.

## 7. Prijedlog zadataka (čeka Danielovo „da”, nije upisano)

| ID | Repo / tko | Kritično | Što |
|---|---|---|---|
| EVID-DORADA-SRV | SRV, Poslužitelj | da | Ugovor i shema za raspone AI teksta: bez promjene ili dorađeno. Prag mjeri Lab. Koristi `ai-transfer` i `own-variant` |
| EVID-DORADA-WEB | WEB, Lab-editor | da | Bilježnik prati raspone nakon prijenosa, a prikaz i reprodukcija pokazuju oznaku (vizual lokalno, 4 širine) |
| LAB-EDITORA-PROTO, dopuna točke 5 | Lab | ne | Premještanje, povlačenje, poništavanje i kopija iz vlastitog rada čuvaju podrijetlo, plus mjerenje praga dorade |
| DOK-MODEL-POVJERENJA | .github docs i tekst u WEB-u (-LOGIKA) | ne | Jedan tekst o tome što evidencija dokazuje i što ne, isti u sučelju, `procitaj-me.txt` i ugovoru |
| PREDAJA-OZNAKA-LOGIKA | WEB | da (predaja) | Kratka oznaka na potvrdi: kod, razina fakulteta, deklaracija i verzija metode; bez postotaka |
| EVID-IZVOZ-ZALBA | SRV, Poslužitelj | da | Izvoz za žalbu ili reviziju: jedan rad, ovlašteni, zapis u dnevnik, razgovori samo uz dodatnu potvrdu. Uz PRAVO-INCIDENT-POSTUPAK |
| LAB-PROVJERA-JAVNE-POTVRDE | Lab-sigurnost | ne | Provjera da javna provjera potvrde ne otkriva osobne podatke |
| (kasnije) EVID-AI-POZIV-POTPIS | SRV | da | Potpisani zapis AI poziva u postojećem lancu; Capture tek nakon pilota |

Danielove odluke:
1. Odbijene razgovore ne bilježiti (moja preporuka) ili bilježiti?
2. Koji od prijedloga iz tablice upisati sada?
