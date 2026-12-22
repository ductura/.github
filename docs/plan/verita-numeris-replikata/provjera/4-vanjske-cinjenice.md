# Vanjska provjera plana "Verita, Numeris i Replikata" (12. 12. 2026.)

Oznake: **[P]** = provjereno u primarnom izvoru (dokumentacija, specifikacija ili živi odgovor API-ja, dohvaćeno 12. 12. 2026.); **[S]** = sekundarni izvor (blog, forum, sažetak pretrage); **[Z]** = zaključak ili znanje izvan dohvaćenih izvora, nije provjereno. Pretraga je išla samo generičkim tehničkim upitima. Nijedan podatak o projektu nije poslan vani. Živi pozivi išli su samo na javne API-je s generičkim User-Agentom.

Plan sam ima samo jedan veći nedostatak koji se tiče vanjskih izvora: popis izvora X1–X6 je tanak (šest poveznica), a gotovo sve konkretne tvrdnje o Crossrefu (`query.bibliographic`, `rows`, `select`, 429/503, Retry-After) ne stoje ni na jednoj od tih stranica. Detalji niže.

## Sažetak (najvažnije)

1. **Crossref `message.updated-by` je točan** [P, živi test]. Za Wakefieldov rad (DOI 10.1016/S0140-6736(97)11096-0) jednostruki zapis ima `updated-by` s dva elementa (`type: correction` i `type: retraction`, `source: retraction-watch`, polja `DOI, type, label, source, updated{date-parts,date-time,timestamp}, record-id`). `relation` je prazan `{}`. Na obavijesti stoji `update-to` (potvrđeno živo na primjeru obavijesti s tipom `retraction`, izvori `retraction-watch` i `publisher`). Retraction Watch je u produkcijskom API-ju od siječnja 2025. [S/P]
2. **Zamka za V01: `select` ne radi na ruti jednog rada.** `GET /works/{doi}?select=...` vraća HTTP 400 `parameter-not-allowed` [P, živi test 12. 12. 2026.]. `select` radi samo na popisnim rutama (`/works?...`). Plan u §3 govori o `query.bibliographic`, `rows` i `select` (to je popisna ruta, u redu), ali adapter za provjeru DOI-ja ne smije slati `select` na `/works/{doi}`.
3. **Ograničenja poziva su se promijenila 1. 12. 2025.** i u planu nisu navedena: javni bazen 5 zahtjeva/s (DOI) i 1/s (upiti), istodobnost 1; polite bazen 10/s (DOI) i 3/s (upiti), istodobnost 3 [P]. Zaglavlja `x-rate-limit-limit`, `x-rate-limit-interval`, `x-concurrency-limit` potvrđena živo [P]. **Crossrefova dokumentacija ne spominje `Retry-After`** [P]; plan ga traži ("Uvažiti Retry-After"), što je dobra praksa, ali ne smije se graditi na pretpostavci da ga Crossref šalje. Treba čitati `x-rate-limit-*` i imati eksponencijalni backoff.
4. **DataCite tvrdnja X3 je točna** [P]: "The Public API only returns DOIs in Findable state, excluding draft records and Registered DOIs."
5. **RO-Crate 1.2 postoji, ali nije najnovija** [P]: 1.2 je Recommendation, objavljen 2025-06-04; **1.3 je Recommendation, objavljen 2026-06-22**. Plan citira samo 1.2 (X5, X6). Za izvoz u kasnijoj fazi treba ciljati 1.3 ili izričito obrazložiti ostanak na 1.2.
6. **RFC 8785**: opis je u osnovi točan [P], ali X4 cilja §3.2.3 (sortiranje svojstava). Serijalizacija brojeva je zasebni odjeljak (3.2.2.3 [Z]); za Replikatu je to važnije od sortiranja. **Svih pet SHA-256 vrijednosti iz tablice u §5 plana neovisno sam izračunao i podudaraju se** (vidi §4).
7. **Hrčak i Dabar imaju OAI-PMH** [P, živi Identify]. Uvjeti za automatizirani pristup i licencija metapodataka **nisu pronađeni** (nepotvrđeno).
8. **Pravni dio**: hrvatski ZAPSP (NN 111/21) čl. 187 (znanstveni TDM) i čl. 188 (TDM u druge svrhe, uz pridržaj prava) provedbe su čl. 3 i 4 Direktive 2019/790 [P]. Plan o njima ništa ne kaže; usporedba navoda s tuđim izvorom je upravo TDM-radnja. Vidi §7.

---

## 1. Crossref REST API

| Tvrdnja iz plana / pitanje | Nalaz | Izvor, datum | Status |
|---|---|---|---|
| Zapis rada ima `message.updated-by` za povlačenja i ispravke | Da. Struktura elementa: `DOI, type, label, source, updated, record-id`. `type` viđeni: `retraction`, `correction`. `source`: `publisher` ili `retraction-watch`. | Živi poziv `https://api.crossref.org/works/10.1016/S0140-6736(97)11096-0`, 12. 12. 2026.; https://www.crossref.org/documentation/retrieve-metadata/retraction-watch/ (zadnje ažurirano 2025-01-19) | [P] |
| `update-to` | Nalazi se na zapisu **obavijesti** (DOI rada koji se mijenja). `updated-by` je na zapisu **izvornog rada** (DOI obavijesti). Živi primjer: obavijest 10.1177/17588359211061903 ima `update-to` na 10.1177/1758835919874651 s dvije tvrdnje (RW i izdavač). | isto + živi poziv `api.crossref.org/works?filter=update-type:retraction&rows=1&select=DOI,update-to` | [P] |
| `relation` | Za testirani rad prazan. Dokumentacija ga ne navodi za retrakcije. Ne temeljiti detekciju na `relation`. | živi poziv | [P] (negativan nalaz na jednom primjeru) |
| Filter | `filter=update-type:retraction` dokumentiran i radi. `is-update`/`has-update` nisu u dokumentaciji koju sam dohvatio; nisam ih potvrdio. | https://www.crossref.org/documentation/retrieve-metadata/retraction-watch/ | [P] |
| Vrste obavijesti | Crossrefova dokumentacija upozorava da se kategorije RW CSV-a (`Retraction`, `Correction`, `Expression of concern`, `Reinstatement`) razlikuju od tipova ažuriranja u Crossref shemi. Plan V04 traži razlikovanje povlačenja, djelomičnog povlačenja, izraza zabrinutosti i ispravka. Treba napraviti tablicu preslikavanja, ne pretpostaviti jednakost naziva. | isto | [P] |
| Dvostruke tvrdnje | Živi primjer ima dvije tvrdnje za isti par (RW i izdavač). Forum navodi slučaj duplog zapisa za jedan rad. Adapter mora deduplicirati po (DOI obavijesti, tip). | https://community.crossref.org/t/api-retraction-status-not-confirmed-at-retractiondatabase-org/15831 | [S] |
| Labs API | Stariji Labs endpoint za RW anotacije je ukinut za nove podatke; preporuka je produkcijski API. Labs primjer koristi `updated-by`. | https://community.crossref.org/t/deprecating-retraction-watch-annotations-in-the-labs-api/15884 | [P] |
| Retraction Watch skup podataka | CSV u GitLabu `crossref/retraction-watch-data`, README kaže "generated on 2026-12-11", ažurira se svaki radni dan. Crossref je preuzeo bazu u rujnu 2023. **Licenciju skupa nisam uspio potvrditi** (README i dokumentacija je ne navode u dohvaćenom dijelu). | https://gitlab.com/crossref/retraction-watch-data ; https://www.crossref.org/documentation/retrieve-metadata/retraction-watch/ | [P] za postojanje i učestalost; licencija **nepotvrđena** |
| `query.bibliographic` | Postoji: "query bibliographic information, useful for citation look up" (naslov, autori, ISSN, godina). Živo radi (Wakefield upit vraća Wakefieldov rad s `score`). | https://api.crossref.org/swagger-docs ; živi poziv | [P] |
| `rows` | Popisne rute vraćaju do 1000 stavki po zahtjevu. | swagger-docs | [P] |
| `select` | Popis polja odvojen zarezima (`^\w+(,\w+)*$`); `updated-by` i `update-to` su dopuštena polja na popisnim rutama. **Na `/works/{doi}` vraća 400.** | swagger-docs; živi poziv 12. 12. 2026. | [P] |
| `mailto` / polite bazen | `mailto=` u upitu daje polite bazen. Živi test s `mailto`: zaglavlja `3 / 1s`, `x-concurrency-limit: 3` (upit); bez njega, jednostruki DOI: `5 / 1s`, `x-concurrency-limit: 1`. Crossref kaže da e-mail koristi samo za tehničko rješavanje problema i ne dijeli ga. Za osjetljive slučajeve javni bazen je sadržajno identičan. | https://crossref.org/documentation/retrieve-metadata/rest-api/access-and-authentication/ (ažurirano 2025-10-16); https://www.crossref.org/operations-and-sustainability/privacy/ | [P] |
| Ograničenja od 1. 12. 2025. | Javni: DOI 5/s, upiti 1/s, istodobnost 1. Polite: DOI 10/s (istodobnost 3), upiti 3/s (istodobnost 3). Plus: 150/s, bez ograničenja istodobnosti, uz API ključ. | https://crossref.org/blog/announcing-changes-to-rest-api-rate-limits/ (2025-11-05); stranica access-and-authentication | [P] |
| 429 | "If you exceed the rate limits, you will receive a 429 HTTP response. In this case, wait a short while and try your request again at a lower rate or with fewer simultaneous requests." **`Retry-After` se ne spominje.** | access-and-authentication | [P] |
| 503 / status | Crossref status stranica bilježi incidente "slow response" na javnom i Plus bazenu. Plan V01 pravilno 503 tretira kao prekid, ne kao "nepostojeće". | https://status.crossref.org/ | [S] |
| Ime zaglavlja za Plus ključ | Izvori se razilaze (`crossref-api-key` u novoj dokumentaciji, `Crossref-Plus-API-Token` u starom README-u). Nije potrebno ako se ostaje u polite bazenu. | pretraga | [S], nepotvrđeno |

Primjedba uz plan §3 tablicu ("DOI bez pogotka"): Crossref za nepostojeći DOI vraća **HTTP 404** [P, živo: `/works/10.9999/notexist` → 404]. Plan opisuje to kao 200 s `not-found` na strani Ducturina poslužitelja, što je odluka njihova omotača, ne Crossrefa. Zato je rizik "izvorni čitač uspješan HTTP tumači kao found" realan samo za sloj između, a ne za izravni Crossref odgovor. Preporuka za V01: test mora obuhvatiti i izvorno 404 i omotani 200 s `verdict`.

Upit po naslovu ne smije se tretirati kao potvrda: `query.bibliographic` uvijek vraća rangiranu listu s `score`, i za besmislen upit. Treba prag i provjera više polja. [Z]

## 2. DataCite (X3)

- "The Public API only returns DOIs in Findable state, excluding draft records and Registered DOIs." Javni API je bez autentikacije. https://support.datacite.org/docs/rest-api (dohvaćeno 12. 12. 2026.) [P]
- Živi poziv `https://api.datacite.org/dois?...` vraća rezultate bez ključa (12. 12. 2026.) [P].
- Posljedica: DOI u stanju `draft`/`registered` izgleda kao "nepostojeći", a ne kao "neobjavljen". Adapter ne smije to prikazati kao dokaz nepostojanja. [Z]
- Hrčak i Dabar nude `oai_datacite` format (vidi §5), što je alternativni put za hrvatske skupove podataka. [P]

## 3. RO-Crate (X5, X6)

- RO-Crate Metadata Specification **1.2**: status Recommendation, objavljen 2025-06-04, permalink https://w3id.org/ro/crate/1.2 [P] (https://www.researchobject.org/ro-crate/specification/1.2/).
- **1.3**: status Recommendation, objavljen 2026-06-22, https://w3id.org/ro/crate/1.3, navodi 1.2 kao prethodnu [P] (https://www.researchobject.org/ro-crate/specification/1.3/). Popis razlika (changelog) nisam pročitao. **Plan je u tom dijelu zastario.**
- Obuhvat 1.2: struktura paketa, metapodaci u JSON-LD-u, korijenski i podatkovni entiteti, kontekstualni entiteti, provenijencija, profili, tijekovi rada i skripte [P]. Sama specifikacija **ne definira izvršavanje** niti usporedbu rezultata; to potvrđuje i plan ("Standard za opis paketa sam ne izvodi analizu").
- Profili izvođenja: **Process Run Crate**, **Workflow Run Crate**, **Provenance Run Crate** (zajednički naziv WRROC). Postoje kao zasebni profili, ne dio osnovne specifikacije. Na stranici https://www.researchobject.org/workflow-run-crate/ spominje se verzija Process Run Crate 0.6; **status/verzije svih triju profila nisu izričito navedeni** na dohvaćenoj stranici [P za postojanje, nepotvrđeno za status]. Plan o profilima ne govori (traži samo "RO-Crate 1.2"); za Replikatu je upravo Process Run Crate relevantan jer opisuje jedno pokretanje programa s ulazima i izlazima.
- Tvrdnja "ponovljivi izračun ne potvrđuje istinitost ulaznih podataka" i "otisak ne jamči tko je stvorio datoteku" su točne i nisu u sukobu s ničim. [Z]

## 4. RFC 8785 (JCS) i provjera hash tablice (X4)

- RFC 8785, lipanj 2020., **Informational**, Independent Submission (ne Standards Track). https://www.rfc-editor.org/rfc/rfc8785.html [P]. Plan ga ne naziva standardom, ali "ugovor koristi JCS" treba voditi kao "informativni RFC".
- §3.2.3 = sortiranje svojstava: rekurzivno, po UTF-16 jedinicama koda kao neoznačenim cijelim brojevima, neovisno o lokalizaciji; **redoslijed elemenata niza se ne mijenja**; izlaz u UTF-8 [P]. Ulaz mora biti I-JSON (nema duplikata imena); brojevi moraju stati u IEEE 754 double; NaN i Infinity su pogreška; za veće brojeve RFC preporuča nizove znakova [P].
- Brojevi se serijaliziraju prema ECMAScript 7.1.12.1 (u RFC-u zasebni odjeljak o brojevima; ja ga pamtim kao 3.2.2.3 [Z]). Zamke: cijeli brojevi iznad 2^53 gube preciznost; `1.0` i `1` isto; `-0` postaje `0`; floatovi iz Pythona/R-a moraju se serijalizirati istim algoritmom (najkraći round-trip prikaz). [Z] Za Replikatu: bilježiti brojke kao brojače (cijeli brojevi) i niz za udio, ili uvijek ići preko provjerene JCS biblioteke u svakom jeziku.
- **Unicode:** JCS **ne normalizira** nizove [P]. Dakle "č" kao jedan znak (NFC) i "c" + kombinirajući karon (NFD) daju različit hash, a u hrvatskim DOCX/XLSX datotekama oba se oblika mogu pojaviti. Preporuka [Z]: odlučiti i zapisati normalizaciju (npr. NFC) **prije** kanonizacije, kao dio pravila u manifestu; to je odluka izvan RFC-a. Sortiranje po UTF-16 jedinicama (ne po bajtovima UTF-8) razlikuje se za znakove izvan BMP-a; za č/ć/š/ž/đ nema razlike.
- **Neovisna provjera hash tablice iz plana §5.** Izračunao sam SHA-256 nad UTF-8 kanonskim JSON-om (sortirani ključevi, bez razmaka; za ove vrijednosti, samo ASCII stringovi, cijeli brojevi, `null`, 0.75/0.25/0.625/0.375, rezultat je identičan JCS-u). Svih pet vrijednosti podudara se s planom:
  - izvorni ulaz: `49021a00…8d109` ✔
  - redci obrnuti: `731df60f…098ca` ✔
  - prvi Da → Ne: `7ab4d9b6…89bf5764` ✔
  - rezultat izvorni: `1c6d313a…9835d` ✔
  - rezultat nakon izmjene (Da 5, Ne 3, share 0.625/0.375): `9425a8ab…35a16` ✔
  
  [P, vlastiti izračun 12. 12. 2026.; nije izvršena Ducturina aplikacija]. Napomena: tablica pretpostavlja da `rows` dolazi kao polje polja i da se `columns` iz ulaza kopira nepromijenjen; to je u skladu s planom.
- Napomena o primjeru u planu: promjena "Da" u "Ne" zaista daje 5/8 = 62,5 % (taj primjer u planu je točan).

## 5. Hrčak i Dabar

- **Hrčak**: OAI-PMH sučelje postoji od 2006. Živi `Identify` (12. 12. 2026.): `baseURL https://hrcak.srce.hr/oai/`, protokol 2.0, `earliestDatestamp 2005-12-01`, `granularity YYYY-MM-DD`, kontakt hrcak@srce.hr. Formati (`ListMetadataFormats`): `oai_dc`, `mods`, `oai_openaire` [P]. Stranica https://hrcak.srce.hr/interoperabilnost samo opisuje OAI-PMH i KBART popis časopisa (`/kbart`); **ne navodi uvjete uporabe, ograničenja poziva ni licenciju metapodataka** [P, negativan nalaz]. Posebnog JSON/REST API-ja nisam našao.
- **Dabar**: `https://dabar.srce.hr/oai/` odgovara na `Identify` (12. 12. 2026.); formati `oai_dc`, `mods`, `oai_openaire`, `oai_datacite`; skupovi uključuju `driver` (Open Access DRIVERset) [P]. Svaki zapis dostupan je preko OAI-PMH sučelja pojedinog repozitorija [S: radovi na hrcak.srce.hr/file/…]. Pravilnik sustava Dabar (listopad 2021., https://wiki.srce.hr/download/attachments/163286513/Pravilnik%20sustava%20Dabar.pdf) postoji, ali **tekst nisam uspio pročitati** (PDF bez izdvojivog teksta), pa **uvjeti za automatizirani pristup i ponovnu uporabu nisu provjereni**. Preporuka: pitati SRCE (kontakt iz Identify odgovora) izričito o (a) ograničenju poziva, (b) licenciji metapodataka (CC0?), (c) tretmanu punog teksta studentskih radova (u Dabru je dostupnost punog teksta po radu uvjetovana odabirom autora [Z]).
- ZZDiVO/ZVDO obveza javne objave završnih radova (spominje se u izvorima uz čl. 40) znači da se metapodaci završnih radova nalaze u Dabru [S, nepotvrđen točan članak].
- Posljedica za Veritu: OAI-PMH je **harvest** protokol (selektivni dohvat po datumu/skupu), ne protokol za pretragu po naslovu. Provjera "postoji li ovaj naslov u Hrčku" zahtijeva ili lokalni indeks (a to je zbirka metapodataka, što plan §6 zabranjuje za PDF-ove, ali ne nužno za metapodatke) ili OpenAIRE/CORE/Crossref posredno. Hrčak izdavači često imaju Crossref DOI, pa je Crossref prvi pokus. [Z]

## 6. Provjera svake oznake X u planu

| Oznaka | Što plan tvrdi | Što izvor kaže | Ocjena |
|---|---|---|---|
| X1 Crossref REST API | Podrijetlo i dohvat metapodataka; uz njega u §3 stoje `query.bibliographic`, `rows`, `select` | Stranica https://www.crossref.org/documentation/retrieve-metadata/rest-api/ je kratka uvodna (zadnje ažurirano 2020-04-08), ne navodi rate limite, bazene, 429, `select` ni `query.bibliographic`. Te tvrdnje stoje u swagger dokumentaciji i na stranici access-and-authentication. | Tvrdnje u planu točne, ali **citirani izvor ih ne pokriva**. Dodati izvore: https://crossref.org/documentation/retrieve-metadata/rest-api/access-and-authentication/ i https://api.crossref.org/swagger-docs |
| X2 Crossref Retraction Watch | Različite vrste naknadnih obavijesti | Potvrđeno: `update-to`/`updated-by`, `source` (`publisher`/`retraction-watch`), razlika kategorija RW i Crossrefove sheme (zadnje ažurirano 2025-01-19). | Točno |
| X3 DataCite | Javni API samo Findable | Potvrđeno doslovno. | Točno |
| X4 RFC 8785 §3.2.3 | JCS za otiske, osobito §3.2.3 | §3.2.3 = sortiranje svojstava. Hash tablica iz plana reproducirana. | Točno, ali za pravila brojeva treba citirati i odjeljak o serijalizaciji brojeva |
| X5 RO-Crate 1.2 | Specifikacija 1.2 | Postoji (2025-06-04), ali **1.3 objavljen 2026-06-22** | **Zastarjelo** |
| X6 RO-Crate metadata JSON-LD | isto | postoji u 1.2; 1.3 ima analogne stranice | Zastarjelo (isti razlog) |

Izvori S1–S11, W*, L*, G*, D*, O*, U1 su interni/privatni repozitoriji i radni tekst (U1 je poveznica na chatgpt.com biblioteku koja traži prijavu); **njih nisam mogao provjeriti** i izvan su zadatka. Primjedba: U1 je navedeni kao jedini izvor ustavnih odredbi, a vanjska poveznica zahtijeva privatni račun; dugoročno nije pouzdan izvor.

## 7. GDPR i autorsko pravo

**Što je provjereno [P]**
- Direktiva (EU) 2019/790 čl. 2(2): TDM = "any automated analytical technique aimed at analysing text and data in digital form". Čl. 3: iznimka za istraživačke organizacije i ustanove kulturne baštine za radove kojima zakonito pristupaju, u svrhu znanstvenog istraživanja, uz sigurno pohranjivanje kopija. Čl. 4: opća iznimka, uvjetovana time da nositelj prava nije izričito pridržao pravo "na odgovarajući način" (strojno čitljivo za sadržaj online). Čl. 7(1): ugovorne odredbe protivne čl. 3, 5 i 6 su ništetne (**ne i čl. 4**, tj. opt-out i ugovor mogu isključiti čl. 4). https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32019L0790
- Hrvatski ZAPSP (NN 111/21, https://narodne-novine.nn.hr/clanci/sluzbeni/2021_10_111_1941.html): **čl. 187** (rudarenje teksta i podataka za potrebe znanstvenog istraživanja: znanstvene organizacije = sveučilište, uključujući knjižnice, institut, sastavnica, bolnica s istraživanjima itd.; ugovorne odredbe protivne članku ništetne) i **čl. 188** ("Rudarenje teksta i podataka u druge svrhe": dopušteno bez odobrenja i naknade, ali rezultati se zadržavaju samo koliko treba za svrhu; samo za zakonito dostupna djela i **ako prava nisu izričito pridržana** na primjeren način, npr. strojno čitljivim sredstvima ili uvjetima korištenja stranice).
- Crossrefova politika privatnosti: e-mail iz `mailto` služi samo tehničkom rješavanju problema. https://www.crossref.org/operations-and-sustainability/privacy/

**Što iz toga slijedi [Z, nije pravni savjet]**
1. **Provjera doslovnog navoda protiv izvora** (V05) čita cijeli tekst tuđeg djela (PDF koji student ima). To je analiza teksta i spada u definiciju TDM-a. Je li iznimka dostupna? Čl. 187 vrijedi za "znanstvenu organizaciju"; ako uslugu pokreće sveučilište ili radi za njega, to je najčvršći temelj; ako ju kao komercijalni servis pruža Ductura, treba pravnu analizu (čl. 188 je tada jedini kandidat i podložan je opt-outu izdavača, npr. u uvjetima uporabe ili strojno čitljivom oznakom). Postoji i alternativa: obrada koju korisnik sam pokreće nad datotekom koju **zakonito posjeduje**, lokalno na njegovu uređaju, bez zadržavanja (plan to već preferira: "obrada na uređaju"). Drugi pravni temelj (pravo citiranja) pokriva autorovo navođenje u radu, ne pohranu izvornika u servisu; čl. citiranja nisam dohvatio (nepotvrđeno).
2. **Zadržavanje**: čl. 188(2) ZAPSP-a ograničava zadržavanje rezultata na onoliko koliko je potrebno. Plan već zabranjuje zbirku PDF-ova; uskladiti rokove brisanja snimki izvora s tim.
3. **GDPR**: bibliografski podaci (imena autora, naslov rada) su osobni podaci kada se odnose na identificirane autore, a **popis literature studentskog rada otkriva i temu rada samog studenta**, što uz IP adresu i mailto postaje povezano s osobom. Slanje reference Crossrefu: (a) minimizirati (samo DOI ili naslov+prvi autor+godina, bez identifikatora studenta); (b) pravni temelj i obavijest korisniku prije poziva (plan to već traži: "vidi koji podaci odlaze"); (c) Crossref je neprofitna organizacija u SAD-u (Lynnfield, MA) [Z: sjedište nisam provjeravao]: za **prijenos izvan EGP-a** treba provjeriti mehanizam (EU-US Data Privacy Framework certifikacija Crossrefa ili standardne ugovorne klauzule); **ne postoji potvrda iz dohvaćenih izvora**; (d) pozivi idu s poslužitelja, a ne iz preglednika, pa vanjski servis vidi IP poslužitelja, ne studenta. To je dobar dizajn jer smanjuje izloženost, a plan ga već ima (V02: "Nema izravnog poziva Crossrefu iz Ducturina preglednika"). (e) `mailto` u polite bazenu treba biti **generička adresa službe**, ne osobna adresa. (f) DPIA: plan to spominje; za nove obrade je preporučljivo.
4. Dohvat HR metapodataka iz Hrčka/Dabra: moguća pravila ponovne uporabe i ograničenja poziva nisu provjerena (§5).

## 8. Dodatna istraživanja: postojeći alati i što iz njih naučiti

Većina ove tablice nije provjerena u primarnim izvorima u ovoj sesiji; oznake pokazuju što jest.

### Verita
| Alat / izvor | Što radi / što naučiti | Status |
|---|---|---|
| **Zotero + Retraction Watch** | Od Zotero 5.0.67 provjerava biblioteku prema RW bazi; klijent preuzima podatke i provjerava lokalno, **bez slanja sadržaja biblioteke**; traka s upozorenjem, upozorenje pri citiranju, mapa "Retracted Items"; ne javlja "cause for concern" bez formalne retrakcije; RW baza kasnije od Crossrefa u nekim slučajevima. https://www.zotero.org/blog/retracted-item-notification/ | [S] |
| **Model "lokalna provjera"** | Isti obrazac je dostupan Veriti: preuzeti dnevni RW CSV (GitLab, ažuriran svaki radni dan) i provjeravati DOI lokalno, bez slanja podataka o studentskom radu vani. To znatno rješava GDPR/privatnost iz §7 za retrakcije. Procjena troška: CSV je reda veličine desetaka MB [Z, veličina nije provjerena]. | [P] za postojanje CSV-a; [Z] za prijedlog |
| Radovi o provjeri halucinacijskih citata (2026.): CheckIfExist (arXiv 2602.15871), HalluCiteChecker (2604.26835), CiteCheck (2605.27700), pregledni rad "Detecting Hallucinated and Suspicious Citations: What Current Tools Can and Cannot Do" (arXiv 2607.22693) | Svi provjeravaju proti više izvora (Crossref, Semantic Scholar, OpenAlex); pregledni rad zaključuje da trebaju transparentni, višeizvorni sustavi. Pouka: provjera protiv **jednog** kataloga (samo Crossref) daje lažne "nije pronađeno" za domaće radove; plan V03/V04 to već priznaje (domaće publikacije, ručni pregled). Prijedlog: dodati OpenAlex kao drugi izvor za pokrivenost. | [S] (sažeci iz pretrage) |
| **OpenAlex** | **Polite bazen ukinut**; od 13. veljače (2026.) potreban API ključ; besplatan ključ daje veći proračun (izvori navode ~1 USD/dan s ključem vs 0,10 USD/dan bez); najviše 100 zahtjeva/s. Provjeriti trenutni račun na https://developers.openalex.org/api-reference/rate-limits. Plan ne spominje OpenAlex. | [S], brojke nepotvrđene |
| **scite, Edifix, Recite, Semantic Scholar, CORE, Unpaywall** | Pretraga nije dala primarne izvore. Znanje iz memorije: scite daje "smart citations" (podržava/osporava/spominje), komercijalan; Edifix je alat za stiliziranje i provjeru popisa literature uz Crossref (komercijalan, uredništva); Recite je alat za provjeru podudaranja citata i popisa; Semantic Scholar ima besplatan API s ključem i uvjetima; Unpaywall traži e-mail parametar; CORE nudi API za otvoreni pristup tekstu. | [Z], **nije provjereno** |

### Numeris
| Alat | Što radi / pouka | Status |
|---|---|---|
| **statcheck** | Izvlači statistike u APA obliku (t, F, χ², r, z), preračunava p iz statistike i stupnjeva slobode, dojavljuje neskladnosti; u validaciji Nuijten i sur. (2017) otkrivao oko 60 % prijavljenih statistika; ne ide dobro s korekcijama (Greenhouse-Geisser, Bonferroni). https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7540394/ | [S] |
| **GRIM** (Brown i Heathers 2017) | provjerava je li prijavljena srednja vrijednost/postotak moguć za cjelobrojne podatke uz zadani n. **Relevantno za primjer 6/8 u planu:** GRIM je upravo test "može li se ovaj postotak dobiti s ovim n", pa ga je jeftino dodati kao provjeru **bez ikakvih podataka**. | [S] |
| **GRIMMER**, **SPRITE**, **DEBIT** | GRIMMER proširuje GRIM na standardne devijacije; SPRITE rekonstruira moguće skupove podataka iz srednje vrijednosti/SD/n; DEBIT je analogan za binarne podatke. R paket `scrutiny` implementira GRIM, GRIMMER i DEBIT. https://cran.r-project.org/web/packages/scrutiny/scrutiny.pdf | [S] |
| Pouka za plan | Plan Numerisa provjerava broj protiv **vlastitog izračuna iz priloženih podataka** (jača provjera) i uvodi eksplicitnu osnovicu (nazivnik). Ni statcheck ni GRIM to ne rade; statcheck/GRIM su "provjere unutarnje konzistentnosti" i rade kad **podataka nema**. Dodati jedan korak "bez podataka": GRIM-stil provjera postotak↔n i statcheck-stil p↔t,df za brojke koje student nije povezao s analizom. Kao nezavisno računalo za provjere koristi se i PSPP (postoji skill `replikacija-pspp` u okolini). | [Z] |
| Zamke statcheck pristupa | zaokruživanje, jednostrani testovi, lokalizirani decimalni zarez ("62,5 %" u hrvatskom), format DOCX tablica. Plan N03 dotiče zaokruživanje, ali ne decimalni zarez i raspon "62,5 %" / "62.5%". | [Z] |

### Replikata
| Alat | Što radi / pouka | Status |
|---|---|---|
| **CODECHECK** (Nüst i Eglen, 2021.) | Neovisno izvođenje računanja iza članka; ishod je **certifikat** pohranjen na Zenodu uz značku; minimum je ponovno stvaranje jedne ključne slike ili tablice; nije replikacija (ne odgovara na istraživačko pitanje drugom metodom). Pouka: terminologija "Replikata" može zavarati; precizniji pojam je "ponovljivo izračunavanje" (reproducibility), a CODECHECK je dobar model za izlaz (certifikat s opsegom). https://www.utwente.nl/en/itc/research/way-of-working/open-science/codecheck/ | [S] |
| Code Ocean, Whole Tale, ReproZip, Binder, Popper | Pretraga nije dala primarne izvore. Znanje iz memorije: Code Ocean i Whole Tale kapsuliraju kod, podatke i okruženje u izvršivu "kapsulu"; ReproZip pakira okruženje praćenjem sistemskih poziva; Binder gradi okruženje iz repozitorija; Popper je konvencija za reproducibilne tijekove (CI). **Svi pokreću korisnički kod**, što V1 Replikate namjerno ne radi (plan: "V1 ne izvodi korisnički kod"); to je razumna granica, jer sandbox za korisnički kod je velik sigurnosni trošak. | [Z], **nije provjereno** |
| Preporuka | Za kasniju fazu: manifest uskladiti s **Process Run Crate** (RO-Crate profil za jedno pokretanje programa) umjesto izmišljanja vlastitog formata, i upisati verziju metode kao `softwareVersion`. Kratko: izbjeći vlastiti format ako postoji profil koji već pokriva potrebna polja. | [Z] |

## 9. Što izgleda zastarjelo, pogrešno ili nedovoljno

1. **RO-Crate 1.2 nije najnovija** (1.3, 2026-06-22) [P].
2. **Crossrefova ograničenja** u planu nisu navedena; od 1. 12. 2025. vrijede nove brojke [P]. Plan V01 u kontrolnom primjeru pretpostavlja `Retry-After`, koji Crossrefova dokumentacija ne obećava [P, negativan nalaz]. Čitati i `x-rate-limit-*` i `x-concurrency-limit`.
3. **`select` na `/works/{doi}` ne postoji** [P, živo]; adapteri za pojedinačni DOI moraju parsirati puni zapis.
4. **404 vs 200**: izvorni Crossref za nepostojeći DOI daje 404 [P, živo]; samo omotač vraća 200 s `verdict`. Testovi moraju pokrivati oba sloja.
5. **Labs API za RW** ukinut za nove podatke; plan ga ne koristi (dobro) [S].
6. **OpenAlex** (kandidat za drugi izvor) promijenio je pristup (ključ obavezan; polite bazen ukinut) [S]. Kod isplativosti uzeti trošak ključa u obzir.
7. **Crossref REST stranica (X1)** stara je (2020.), ne dokazuje plan; zamijeniti izvorima iz §1.
8. **Hrčak/Dabar kao "provjera"**: OAI-PMH nema pretragu po naslovu; plan §10 predlaže "usporediti pokrivenost desetaka označenih hrvatskih zapisa" — dobar pokus, ali treba reći kojim sučeljem (npr. lokalni harvest po skupovima ili Crossref/OpenAIRE).
9. **GDPR/TDM nije u planu** osim usputnih napomena (ocjena učinka, "dopušteni postupak"); dodati zasebnu odluku Z-razine: pravni temelj za V05 (čl. 187/188 ZAPSP, opt-out, zadržavanje) i prijenos izvan EGP-a za Crossref/DataCite.
10. **RW licencija** i uvjeti ponovne uporabe CSV-a nisu potvrđeni; provjeriti prije ugradnje lokalne kopije.
11. Dvije tvrdnje u planu o izvornom 404/Crossref ponašanju (HTTP 200 + `not-found`) opisuju **Ducturin sloj**; to je interno i izvan vanjske provjere.

## 10. Preporuke (poredane po koristi)

1. U V01 dodati automatski test: `/works/{doi}` bez `select`; `select` samo na `/works?`. Testirati 404, 429, 503 i `x-concurrency-limit` s lažnim Crossrefom.
2. Povlačenja: uz živu provjeru razmotriti **lokalnu RW kopiju** (dnevni CSV iz GitLaba, [P] da postoji) kao zadani put (nulta izloženost podataka o radu; isti princip kao Zotero), a živi Crossref kao dopuna. Prije toga potvrditi licenciju.
3. Dodati u Numeris korak "bez podataka" (GRIM/statcheck-stil) kao jeftinu prvu razinu.
4. Replikata: odlučiti normalizaciju Unicodea (NFC) i pravilo brojeva prije prvog hasha i zapisati u manifest; za izvoz ciljati RO-Crate 1.3 + Process Run Crate profil (potvrditi status profila).
5. Pravni dodatak: Z-odluka s pitanjima za pravnu službu: čl. 187/188 ZAPSP za V05, opt-out izdavača, prijenos izvan EGP-a, generička `mailto` adresa, rok zadržavanja.
6. Pitati SRCE o uvjetima OAI-PMH pristupa i licenciji metapodataka Hrčka i Dabra prije bilo kojeg automatskog povezivanja.

## 11. Izvori (poveznice, datum dohvata 12. 12. 2026. ako nije drukčije)

- Crossref uvod u REST API (zadnje ažurirano 2020-04-08): https://www.crossref.org/documentation/retrieve-metadata/rest-api/
- Crossref pristup i ograničenja (2025-10-16): https://crossref.org/documentation/retrieve-metadata/rest-api/access-and-authentication/
- Crossref najava promjene ograničenja (2025-11-05, na snazi od 2025-12-01): https://crossref.org/blog/announcing-changes-to-rest-api-rate-limits/
- Crossref Retraction Watch (2025-01-19): https://crossref.org/documentation/retrieve-metadata/retraction-watch/
- Crossref Labs deprecation: https://community.crossref.org/t/deprecating-retraction-watch-annotations-in-the-labs-api/15884
- Crossref swagger: https://api.crossref.org/swagger-docs
- Crossref privatnost: https://www.crossref.org/operations-and-sustainability/privacy/
- Retraction Watch podaci (GitLab, README od 2026-12-11): https://gitlab.com/crossref/retraction-watch-data
- Crossref živi pozivi (12. 12. 2026.): `api.crossref.org/works/10.1016/S0140-6736(97)11096-0`, `api.crossref.org/works?query.bibliographic=...`, `api.crossref.org/works?filter=update-type:retraction&rows=1&select=DOI,update-to`
- DataCite REST API: https://support.datacite.org/docs/rest-api
- RO-Crate 1.2: https://www.researchobject.org/ro-crate/specification/1.2/ ; 1.3: https://www.researchobject.org/ro-crate/specification/1.3/ ; WRROC: https://www.researchobject.org/workflow-run-crate/
- RFC 8785: https://www.rfc-editor.org/rfc/rfc8785.html
- Hrčak: https://hrcak.srce.hr/interoperabilnost ; OAI: https://hrcak.srce.hr/oai/?verb=Identify
- Dabar: https://dabar.srce.hr/oai/?verb=Identify ; Pravilnik: https://wiki.srce.hr/download/attachments/163286513/Pravilnik%20sustava%20Dabar.pdf
- Direktiva 2019/790: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32019L0790
- ZAPSP NN 111/21 (čl. 187, 188): https://narodne-novine.nn.hr/clanci/sluzbeni/2021_10_111_1941.html
- Zotero i RW: https://www.zotero.org/blog/retracted-item-notification/
- statcheck: https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7540394/ ; scrutiny (GRIM/GRIMMER/DEBIT): https://cran.r-project.org/web/packages/scrutiny/scrutiny.pdf
- CODECHECK: https://www.utwente.nl/en/itc/research/way-of-working/open-science/codecheck/
- OpenAlex: https://developers.openalex.org/api-reference/authentication
- Radovi o halucinacijskim citatima: https://arxiv.org/abs/2602.15871 ; https://arxiv.org/pdf/2607.22693

## 12. Ograničenja ove provjere

- Sažetke WebFetch alata pravio je manji model; ključne tvrdnje (updated-by, rate limit, 1.3) potvrđene su dodatno živim pozivima ili drugim stranicama gdje je to bilo moguće. Stranice RO-Crate 1.2/1.3 i RFC 8785 oslanjaju se na te sažetke.
- Nisu pročitani: tekst Pravilnika Dabra (PDF), članak ZAPSP-a o pravu citiranja, odjeljak o brojevima u RFC-u, changelog RO-Crate 1.3, stranice scite/Edifix/Recite/Code Ocean/Whole Tale/ReproZip/Binder/Popper, Semantic Scholar i Unpaywall uvjeti.
- Interni izvori plana (Linear, privatni GitHub repozitoriji, U1) nisu provjeravani.
- Ništa u repozitoriju nije mijenjano.
