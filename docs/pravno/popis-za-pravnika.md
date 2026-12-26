# Popis pitanja za pravnika (po tome što blokira pilot)

> **Ovo nije pravno mišljenje ni pravni savjet.** Dokument je popis pitanja koja pravnik treba zatvoriti, sa činjenicama iz koda i dokumenata uz svako pitanje. Ništa ovdje ne odlučuje ni jedno pitanje. **Odluke o DPIA i o pravnom mišljenju donosi samo Daniel (§6).** Navodi propisa su pokazivači za pravnika, ne tumačenje; gdje ih nisam mogao provjeriti, piše „provjeriti”.

Zadatak: PRAV-SOURCE-LOOKUP (`prav-source-lookup`). Stanje činjenica: Institution_server `main` @ `1557795`, Ductus `main` @ `fb3095c`, 19. 12. 2026. Osnova: Ductus `docs/privacy/` 01–05, `docs/DECISIONS.md` (D-29, D-257, D-260), kod SRV-a i `docs/privacy/09-popis-podobradivaca.md` u SRV-u. Povjerljivi dokumenti nisu korišteni.

## 0. Kako čitati

- **Redoslijed** je po tome što blokira: **A** blokira prve stvarne studente, **B** blokira pojedine dijelove pilota ili val 2, **C** je nakon pilota. Unutar skupine redom od onoga što prvo zaustavlja.
- Oznake stanja: **u kodu** (kod to radi), **isključeno** (kod postoji, ali ga okolina ne uključuje), **planirano** (samo dokument), **nije u repou** (navedeno u nalogu, repo ne potvrđuje).
- Uz svako pitanje: *Činjenice* (s izvorom), *Pitanje pravniku*, *Odlučuje* i *Što blokira*. Odluku o stvarnim studentima, DPIA i mišljenju ne donosi pravnik ni pisac, nego Daniel (§6), a pravnu osnovu i DPIA vodi fakultet kao voditelj obrade (D-29, ČEKA FPZG).
- Pravnik **ne vidi** repozitorij; činjenice su prepisane ovdje. Zahtjeve za pristup traži vlasnik.

## 1. Sažetak: što prvo

| # | Tema | Skupina | Stanje u kodu | Prvi korak |
| --- | --- | --- | --- | --- |
| A1 | Podizvršitelji i prijenos u SAD | A | Render i dio ostalih u kodu ili konfiguraciji; OpenAI u produkciji isključen | popis i DPA po dobavljaču |
| A2 | Izvorni opseg: upiti na Crossref i Open Library | A | isključeno izvan lokalnog razvoja do DPIA | uvjeti korištenja i je li upit osobni podatak |
| A3 | Kolačić uređaja | A | u kodu | nužan ili traži pristanak |
| A4 | Prilozi istraživanja: treće osobe | A | u kodu | pravna osnova i obavijest ispitanicima |
| A5 | Zakon o pristupačnosti i izjava | A | izjava nije izrađena | je li ustanova obveznik |
| A6 | Licenca nad tekstom rada u uvjetima korištenja | A | uvjeti se verzioniraju; tekst licence nije potvrđen | što student daje Ducturi |
| B1 | Isječci izvora (source-proofs) i službene naslovnice | B | u kodu | autorsko pravo na isječak |
| B2 | Učitavanje cijelog izvora (PDF), varijante a, b, c | B | (a) u kodu; (b), (c) ne | koju varijantu smijemo graditi |
| B3 | Pohrana završnih radova u repozitorij ustanove | B | nije građeno | tko je voditelj i na kojoj osnovi |
| C1 | Provjera podudarnosti (D-260) | C | nije građena | autorsko pravo i korpus drugih radova |
| C2 | Učenje modela: odluke korisnika i dobrovoljni pristanak za radove | C | nije građeno; učenje na radovima zabranjeno (C-38, D-260) | je li pristanak studenta valjana osnova |

## A. Blokira prve stvarne studente

### A1. Podizvršitelji koji su u kodu ili konfiguraciji, a nisu u Ductus `04`

*Činjenice.* Ductus `docs/privacy/04` navodi UpCloud, Scaleway, AWS KMS, Neon, TSA, GlitchTip/Sentry i neodabranog AI pružatelja. Kod i konfiguracija SRV-a govore nešto drugo (`docs/privacy/09-popis-podobradivaca.md` u SRV-u, preslika stanja iz koda):

| Subjekt | Što radi | Stanje | Izvor |
| --- | --- | --- | --- |
| Render | web usluga, worker, tri baze PostgreSQL, cron sigurnosne kopije; regija Frankfurt | u konfiguraciji | `render.yaml`, `render.staging.yaml` |
| OpenAI (`api.openai.com` i `eu.api.openai.com`) | pomoćnik u čitanju; zadano EU adresa, američka samo ako `OPENAI_BASE_URL` navodi točno nju; `store: false`, ali zapisi za zlouporabe do 30 dana i nulta retencija ovise o računu | **isključeno u produkciji** (`PRODUCTION_ASSISTANT_PROVIDER = null`) | `server/external/assistant/openai-assistant.ts`, `server/http/assistant/index.ts:606` |
| Google (FCM) | adresa za web push; kod dopušta krajnju točku na `fcm.googleapis.com` (uz Mozillu, Apple i Windows) | popis dopuštenih hostova; slanje „će” raditi worker | `server/domain/push/subscription.ts` |
| Google (Drive) | učitavanje spremljenih verzija jedne datoteke koju student izabere; opseg `drive.file`, bez refresh tokena | u kodu | `server/external/cloud-drive/drive.ts` |
| Microsoft (Graph) | isto za OneDrive i SharePoint; opsezi `Files.Read.All` i `User.Read` | u kodu | `server/external/cloud-drive/drive.ts` |
| Cloudflare R2 | predložena S3-kompatibilna pohrana odsječaka i kopija | **nije u repou kao korištena**; navedena u nalogu | SRV `docs/privacy/09` §2 i §4 |
| Cloudflare (DNS) | DNS za `ductura.org` | u dokumentu o pogonu | SRV `docs/pogon/eposta-dns.md` |
| Zoho (Mail, EU) | e-pošta domene (MX, SPF); slanje iz aplikacije **nije izgrađeno** | pošta domene, ne podatak iz aplikacije | SRV `docs/pogon/eposta-dns.md`, `docs/pogon/posta.md` |
| Crossref i Open Library (Internet Archive) | upiti DOI i ISBN | isključeno izvan lokalnog razvoja (A2) | `server/source-lookup/*` |
| Vercel | front (rub) | u konfiguraciji, prema `09` | SRV `docs/privacy/09` §2 |
| AWS KMS | potpis digesta; staging `eu-north-1` | u konfiguraciji | SRV `docs/privacy/09` §2 |

Nijedan potpisan DPA, SCC ni dokaz DPF certifikacije nije u repou (SRV `docs/privacy/09` §1 i §4).

*Pitanje pravniku (po svakom retku):*
1. Je li subjekt podizvršitelj, zajednički voditelj ili samostalni primatelj (čl. 4., 26. i 28. GDPR-a)? Za Google Drive i Microsoft Graph: podatke dohvaća student svojim računom, a Ductura ne dobiva identitet; mijenja li to ulogu?
2. Treba li pisano odobrenje fakulteta (čl. 28. st. 2.) i kako se obavještava o promjeni popisa?
3. Obrada u EU regiji, a matica izvan EGP-a (Render, OpenAI, Google, Microsoft, Cloudflare, Vercel, AWS): vrijedi li prijenos preko pristupa osoblja? Koji mehanizam: DPF (Odluka Komisije (EU) 2023/1795, provjeriti status svakog dobavljača), SCC ili izuzeće (poglavlje V. GDPR-a, presuda C-311/18)?
4. Je li potrebna procjena prijenosa (TIA) po dobavljaču?
5. Evidencija aktivnosti obrade (čl. 30.): treba li novi redak po toku, a tko je vodi (fakultet za sebe, operater za sebe)?
6. DPIA: ulaze li svi ti tokovi u jednu DPIA (D-257) ili je dio izvan opsega?
7. Obavijest o privatnosti (čl. 13. i 14.): treba li imenovati primatelje ili kategorije?

*Odlučuje:* pravnik i fakultet (čl. 28.); odabir dobavljača je vlasnikov (D-08, PRIJEDLOG). *Što blokira:* svaki dobavljač kojem teku stvarni podaci studenata. Popis iz `04` valja uskladiti sa stvarnim stanjem (Render umjesto UpClouda): to je zadatak orkestratora, ne pravnika.

### A2. Izvorni opseg: DOI i ISBN upiti prema Crossrefu i Open Libraryju

*Činjenice.*
- **Što se šalje.** DOI na `api.crossref.org/works/{doi}`, ISBN na `openlibrary.org/api/books`, slobodni tekst pretrage i reference (naslov, autori, godina, izdanje) na `api.crossref.org/works?query.bibliographic=…` (`server/source-lookup/catalogue.ts`, `search.ts`, `citation-check.ts`; rute `server/http/source-lookup.ts`, `source-search.ts`, `work-sources/check.ts`, `work-sources/existence.ts`).
- **Što se ne šalje.** Identitet studenta, sesija i tekst rada; poziv ide s poslužitelja, pa katalog vidi IP adresu poslužitelja i kontakt operatera. Student upisuje DOI, ISBN ili podatke reference; može upisati bilo što, uključujući i ime ili naslov koji otkriva temu rada.
- **User-Agent i kontakt.** `User-Agent: Ductura (<kontakt>)`; kontakt je `SOURCE_LOOKUP_CONTACT`, mora biti ispravna adresa e-pošte (`server/http/source-lookup.ts:17,25–33`). Adresa operatera je službena adresa, ne osobna (README `server/source-lookup`).
- **Ograničenja u kodu.** Fiksne HTTPS adrese, bez preusmjeravanja, jedan poziv u sekundi po katalogu i procesu, rok 7 s; predmemorija u memoriji (ISBN do 256 ishoda 15 minuta, provjera referenci sat vremena) (README, `catalogue.ts:15–18`, `citation-check.ts`).
- **Uključenost.** Sve četiri rute rade samo uz `NODE_ENV=development` i `DUCTUS_AUTH_PROVIDER=fake-oidc` „do DPIA” (D-201, D-232); u produkciji nema vanjskog poziva (`source-lookup.ts:24–31`, `source-search.ts:27`, `work-sources/check.ts:34–45`, `existence.ts:64–75`).
- **Uvjeti pružatelja (provjereno 19. 12. 2026. na javnim stranicama):** Crossref: javni pristup bez prijave; „polite” pristup traži e-poštu u `mailto` parametru ili zaglavlju i daje veća ograničenja; javni DOI upit 5/s, upit s filtrima 1/s, „polite” 10/s odnosno 3/s, istodobnih zahtjeva 1 odnosno 3; preporuka je predmemorija, identifikacija i uzmicanje pri sporim odgovorima ([Crossref, pristup i ograničenja](https://www.crossref.org/documentation/retrieve-metadata/rest-api/access-and-authentication/)). Open Library: API „nije namijenjen kao pozadinski sustav za masovne podatke ni kao promet velike komercijalne infrastrukture”; za masovni pristup mjesečni dump ili kontakt s Internet Archiveom ([Open Library, API](https://openlibrary.org/developers/api)). Točan tekst uvjeta o komercijalnoj uporabi, o zahtjevu za User-Agent i o licenci pojedinih polja nisam mogao potvrditi iz oblaka: **provjeriti**.
- Kod već šalje „polite” oblik (kontakt u User-Agentu), ali ne šalje `mailto` parametar; je li to dovoljno za „polite” pool, nije provjereno.

*Pitanje pravniku:*
1. **Uvjeti korištenja.** Smije li komercijalni operater (Ductura je usluga za koju se plaća, D-199) koristiti Crossref REST API i Open Library API u produkciji? Koji uvjeti vrijede za metapodatke (licenca polja, naslovnice) i za ponovno prikazivanje studentu? Treba li Crossref Metadata Plus ili ugovor s Internet Archiveom?
2. **Ograničenja upita.** Je li jedan poziv u sekundi po procesu dovoljno kad je više instanci ili radnika? Tko odgovara kad katalog blokira operatera?
3. **User-Agent i kontakt.** Mora li kontakt biti zajednička adresa operatera, i smije li se navesti pravna osoba operatera prije nego je osnovana (D-194 t. 3)?
4. **Je li sam upit osobni podatak?** DOI i ISBN su identifikatori djela; slobodan tekst pretrage i reference mogu sadržavati ime autora (osobni podatak autora, obično javno objavljen) ili, u iznimnom slučaju, nešto o studentu. Kataloga ne zanima identitet studenta, ali vidi IP adresu poslužitelja i vrijeme. Treba li to evidentirati kao obradu, i koja je osnova?
5. **DPIA i evidencija obrade:** ulazi li to u DPIA (D-257 ga navodi izričito: „DOI/ISBN upiti”) i u evidenciju (čl. 30.)? Treba li novi redak u obavijesti o privatnosti?
6. **Prijenos u SAD.** Crossref je neprofitna organizacija u SAD-u (provjeriti sjedište i infrastrukturu), a Open Library vodi Internet Archive (SAD). Je li to prijenos osobnih podataka kad se šalje samo identifikator djela i IP poslužitelja? Treba li DPF/SCC, ili je dovoljna procjena da osobnih podataka nema?
7. **Predmemorija.** Smije li poslužitelj pamtiti odgovore (autori, naslovi) i koliko dugo?

*Odlučuje:* pravnik (uvjeti, osnova), fakultet (DPIA), Daniel (uključivanje). *Što blokira:* uključivanje Brzog izvora, provjere postojanja reference i pretrage u produkciji. Bez toga su isključeni po D-232.

### A3. Kolačić uređaja (`device_cookie`)

*Činjenice.* `__Host-ductura-device`: slučajna 256-bitna vrijednost koju poslužitelj izdaje pri uspješnoj prijavi i potvrđuje pri svakoj sljedećoj; u bazi je samo njezin SHA-256 (`identity.device`); služi za označavanje sesija po uređaju (popis otvorenih sesija); `HttpOnly; Secure; SameSite=Lax`, 400 dana; odjava ga ne briše „jer kaže koji je preglednik, a ne tko je prijavljen” (`server/session/device-cookie.ts`). Kolačić sesije je zaseban. Uvjeti korištenja i politika kolačića kao verzionirani tekstovi su odluka D-301 (bilježi se prihvat).

*Pitanje pravniku:*
1. Je li kolačić „nužan” za uslugu koju je korisnik izričito zatražio (izuzeće iz čl. 5. st. 3. Direktive 2002/58/EZ; hrvatski Zakon o elektroničkim komunikacijama, članak o pohrani informacija na terminalnoj opremi, **provjeriti broj članka**), ili traži prethodni pristanak? Argument za nužnost: sigurnost prijave i prikaz otvorenih sesija. Argument protiv: trajanje 400 dana i svrha izvan jedne sesije.
2. Ako je nužan: što mora stajati u politici kolačića i obavijesti? Je li dovoljna obavijest bez bannera?
3. Ako traži pristanak: kako se traži od studenta u obveznom alatu (D-04, D-79), kad privola nije osnova (D-29)?
4. Je li trajanje 400 dana razmjerno ili ga skratiti?
5. Je li vrijednost uređaja osobni podatak (povezana s računom)? Utječe li to na rok čuvanja (D-30)?

*Odlučuje:* pravnik. *Što blokira:* tekst politike kolačića i, ako treba pristanak, sučelje; do tada ne gradi se ništa novo na kolačiću.

### A4. Prilozi istraživanja (research-attachments-v1): podaci ispitanika kao trećih osoba

*Činjenice.* Student rada uz rad može priložiti skup podataka, upitnik ili kod s opisom; najviše 50 datoteka i 200 MiB po radu; datoteke i opisi su samo za dodavanje; čita ih student i čitatelj rada; upis ide kroz RPC; odbijanja daju jedan odgovor „nije pronađeno” (C-23) (`server/database/research-attachments/research-attachments.ts`; migracija `20261222230000`, SRV-PRILOZI-ISTR). Sadržaj datoteke koji student prilaže ne provjerava se (kao ni drugdje u sustavu, osim vrste i veličine).

*Pitanje pravniku:*
1. Skup podataka s odgovorima ispitanika (ankete, intervjui, bilješke) sadrži podatke trećih osoba koje ne poznaju Ducturu. Tko je voditelj obrade tih podataka (student, mentor, fakultet), a koja je Ductura (izvršitelj fakulteta, ili samostalni voditelj)? 
2. Čl. 14. GDPR-a: treba li ispitanike obavještavati i tko; vrijedi li izuzeće za znanstvena istraživanja (čl. 89., čl. 14. st. 5. točka (b))? Treba li etičko povjerenstvo prije prilaganja?
3. Može li fakultet **zabraniti** prilaganje stvarnih podataka ispitanika i dopustiti samo anonimizirane skupove? Gdje se to kaže (uvjeti korištenja, zadatak, upozorenje pri prilaganju)?
4. Posebne kategorije (čl. 9.), maloljetnici, zdravstveni podaci: treba li upozorenje i zabrana?
5. Rok čuvanja (D-30 PRIJEDLOG) i pravo na brisanje: prilozi su „samo za dodavanje”; kako se ispituje zahtjev ispitanika za brisanjem?
6. Pristup čitatelja (mentor, nastavnik): je li dovoljno da su ograničeni na čitatelje rada?

*Odlučuje:* pravnik i fakultet. *Što blokira:* uključivanje priloga istraživanja sa stvarnim studentima (u demu s izmišljenim podacima radi).

### A5. Zakonska obveza pristupačnosti za javni sektor i izjava o pristupačnosti

*Činjenice.* Cilj je WCAG 2.2 AA (D-248, D-266 t. 3); izjava o pristupačnosti piše se u obliku koji traži hrvatski propis, uz poziv na EN 301 549 (D-276, NQ01). Izjava još nije izrađena; ručna provjera pristupačnosti vodi se kao PIL-A11Y-RUCNO (zadatak orkestratora; stanje nije provjereno u ovom zadatku).

*Pitanje pravniku:*
1. Primjenjuje li se Zakon o pristupačnosti mrežnih stranica i programskih rješenja za pokretne uređaje tijela javnog sektora (NN 17/2019; Direktiva (EU) 2016/2102) na Ducturu? Obveznik je tijelo javnog sektora (fakultet), a Ductura je alat koji ono koristi: je li obveznik fakultet, operater ili obojica, i je li Ductura „mrežno mjesto” ili „mobilna aplikacija” u smislu zakona (**provjeriti definicije**)?
2. Što mora sadržavati izjava, tko je potpisuje i gdje se objavljuje (na mrežnom mjestu fakulteta, na Ducturi, ili oboje)? Postoji li obvezan obrazac?
3. Mehanizam povratnih informacija i žalbe (obavezan po Direktivi) i tko ga prima.
4. Izuzeća (nerazmjerno opterećenje, sadržaj trećih strana): primjenjuju li se na sadržaj koji student upisuje, i na uređivač?
5. Rok: od kada vrijedi i je li pilot s malim brojem studenata obuhvaćen?
6. Koja ocjena sukladnosti je dovoljna (samoprocjena ili vanjski pregled) i vrijedi li ručni pregled iz PIL-A11Y-RUCNO kao dokaz?

*Odlučuje:* pravnik i fakultet. *Što blokira:* objavu izjave i pilot ako je fakultet obveznik prije stavljanja alata u uporabu (provjeriti).

### A6. Licenca nad tekstom rada u uvjetima korištenja

*Činjenice.* Uvjeti korištenja i politika privatnosti kao verzionirani tekstovi, uz zapis tko ih je prihvatio, odluka je D-301 (Ductus `DECISIONS.md`). Što student **daje** Ducturi nad svojim tekstom: Ductura ne smije koristiti radove za treniranje modela (D-260 t. 4); čuva tekst kao evidenciju nastanka, rekonstrukciju i verzije; izvozi ga studentu; prikazuje ga nastavniku i mentoru. Tekst licence nije potvrđen u repozitoriju koji sam mogao čitati.

*Pitanje pravniku:*
1. Treba li studentski rad (autorsko djelo, NN 111/21) uopće licenciju prema Ducturi, ili je dovoljna obrada „radi izvršenja usluge” (čl. 6. st. 1. GDPR-a ne zamjenjuje autorsko pravo)?
2. Ako treba: opseg (samo pohrana, prikaz i prijenos nastavniku; bez prava objave, bez treniranja, bez korištenja u korpusu osim D-260 t. 5 (c)), trajanje, ukidanje, i je li dovoljna „ograničena licenca za pružanje usluge”.
3. Tko je ugovorna strana (student, fakultet, operater) i vrijedi li pravilo fakulteta o pravima na završne radove?
4. Kako se licenca odnosi na rad nastao uz AI pomoćnika i na dijelove koje student nije sam napisao (lijepljenje)?
5. Treba li posebna izjava u uvjetima da se radovi **ne** koriste za treniranje (D-260 t. 4) i za usporedbu s drugim radovima prije odluke iz C1?

*Odlučuje:* pravnik i fakultet; tekst uvjeta u repo upisuje orkestrator (ne mijenja ga pisac). *Što blokira:* prihvat uvjeta pri prvoj prijavi stvarnog studenta.

## B. Blokira pojedine dijelove pilota ili val 2

### B1. Isječci izvora (source-proofs) i službene naslovnice i izjave u Lekta paketima

*Činjenice.*
- **Isječci izvora.** Student uz izvor u radu prilaže JPEG isječak stranice s brojem stranice i bilješkom, do 1 MiB; cijeli PDF se odbija (415/422); isječak vide student i čitatelj rada; `cache-control: private, no-store`; student ga može ukloniti (meko uklanjanje, revizijski trag) (`server/http/source-proofs/index.ts`, README, SRV-1102, SRV-ED-IZVOR-POTVRDA-UKLONI).
- **Lekta paketi.** Pravila akademskog pisanja, uključujući službene naslovnice i izjave, dolaze iz repozitorija Lekta (D-25) i u Ductusu se samo čitaju i prikazuju s verzijom paketa. Lektina dozvola od 2. 11. 2026. (`docs/lekta/RIGHTSSCOPE.md` §6a) pokriva samo FPZG; proširenje na ostala učilišta traži posebnu dozvolu (D-309, uz D-217 i D-224). Sadržaj `RIGHTSSCOPE.md` nisam čitao u ovom zadatku.

*Pitanje pravniku:*
1. Je li JPEG isječak jedne stranice zaštićenog izvora (udžbenik, članak) dopušteno korištenje (citat, čl. 183. ZAPSP-a **provjeriti broj**, ili privatno kopiranje) kad ga student sprema za osobnu dokumentaciju, a čitatelj rada ga vidi?
2. Razlikuje li se pravni položaj kad isječak vidi samo student u odnosu na nastavnika i mentora?
3. Treba li upozorenje studentu pri prilaganju i postupak uklanjanja na zahtjev nositelja prava?
4. Smije li Ductura prikazivati službene naslovnice i obrasce izjava fakulteta, kakve daje Lekta (dozvola samo FPZG): treba li pisana dozvola svakog fakulteta za njihov logotip i oblik naslovnice (žig, znak)?
5. Je li potreban izričit ugovor o licenci s Lektom za Lekta pakete u komercijalnoj usluzi (vlasnik Lekte i Ductura je ista osoba, ali operater će biti pravna osoba, D-194 t. 3)?

*Odlučuje:* pravnik, FPZG za naslovnice. *Što blokira:* prikaz naslovnica izvan FPZG-a; isječke ne zaustavlja ništa u kodu, ali uključivanje sa stvarnim studentima ovisi o odgovoru.

### B2. Učitavanje cijelog izvora (PDF): tri varijante

*Činjenice.* Danas poslužitelj odbija cijeli PDF u rutama za isječke (JPEG ≤ 1 MiB). Postoji čitanje PDF-a za **uvoz** studentova vlastitog teksta (`server/import/pdf`, ograničenja po `docs/adr/import-contract.md`: do 500 stranica), što je zasebna stvar od učitavanja tuđeg izvora. Varijante iz naloga:

- **(a) PDF ostaje samo na uređaju studenta, na poslužitelj ide samo isječak.** To već postoji (isječak JPEG ≤ 1 MiB). Pitanja: je li izrada isječka u pregledniku i slanje isto što i B1; treba li ikakva dodatna obavijest? Nitko osim studenta nije primatelj cijelog izvora.
- **(b) Privatno učitavanje uz jamstvo prava i postupak uklanjanja.** Student učitava cijeli PDF, vidi ga samo on (i čitatelj rada?), uz izjavu da ima pravo; uklanjanje na zahtjev. Pitanja: je li izjava studenta dovoljna; je li poslužiteljska pohrana tuđeg djela „pohrana na zahtjev korisnika” (odgovornost posrednika, Zakon o elektroničkoj trgovini, Direktiva 2000/31/EZ čl. 14, uz **čl. 17. Direktive (EU) 2019/790**, **provjeriti**); tko je „davatelj usluge dijeljenja sadržaja”; treba li postupak „obavijesti i uklanjanja”; rok čuvanja.
- **(c) Dijeljenje i zajednička knjižnica.** Izvor koji učita jedan student vide drugi. Bez licence nositelja prava to nije čisto: javno priopćavanje i umnožavanje; ne bi se gradilo bez licence ili licence fakulteta (npr. knjižnica fakulteta). Tražim izričit odgovor pravnika: je li ikakva varijanta dijeljenja moguća bez licence (npr. dijeljenje samo vlastitog isječka unutar iste grupe).

*Pitanje pravniku (zajedničko):* koju varijantu smijemo graditi u pilotu (preporuka za razgovor: (a), jer je izgrađena i ne zahtijeva nove odluke), koju tek uz uvjete, a koju ne. Za (b) i (c): tko je odgovoran ako student učita zaštićeno djelo (student, fakultet, operater), što mora stajati u uvjetima i kako se vodi evidencija zahtjeva nositelja prava.

*Odlučuje:* pravnik i Daniel (granica opsega). *Što blokira:* (b) i (c) ništa nije izgrađeno i ne smiju se graditi dok pravnik ne odgovori; (a) ništa.

### B3. Pohrana završnih radova u repozitorij ustanove

*Činjenice.* Ductus je alat za pisanje i evidenciju, ne repozitorij ustanove. Pohrana završnih radova u repozitorij (npr. Dabar, D-260 t. 2 (b) ih spominje kao izvor usporedbe) nije izgrađena; nisam našao odluku ni zadatak koji je gradi. Predaja iz Ductura u repozitorij ustanove, ako postoji, bila bi izvoz ili ručni prijenos.

*Pitanje pravniku:*
1. Tko je voditelj obrade za završni rad kad se pohranjuje u repozitorij ustanove (ustanova, ne operater), i koju ulogu ima Ductura (samo izvor datoteke)?
2. Smije li Ductura izravno slati rad u repozitorij ili samo omogućiti izvoz koji student ili fakultet sami prenose?
3. Obveza javne objave završnih radova (Zakon o visokom obrazovanju i znanstvenoj djelatnosti, pravilnik Dabar, **provjeriti**): utječe li ona na to što Ductura smije čuvati i koliko dugo (D-30)?
4. Licenca i embargo, studentova izjava o autorstvu i pristanak na objavu: tko ih prikuplja?
5. Evidencija nastanka rada (klasa 27 i dalje) ostaje u Ducturi; smije li se vezati uz pohranjeni rad?

*Odlučuje:* fakultet i pravnik. *Što blokira:* izgradnju bilo kakvog izvoza prema repozitoriju; pilot ne blokira.

## C. Nakon pilota

### C1. Provjera podudarnosti (D-260)

*Činjenice.* Odluka D-260 (4. 11. 2026.): dodatak za usporedbu predanog rada s izvorima, gradi se u valu 2, nakon pilota; **pet uvjeta (t. 5) čekaju pravno mišljenje (D-55), DPIA (D-257) i FPZG (D-29, D-30)**: (a) za zadanu literaturu pohranjuju se samo otisci teksta (hashirani n-grami), ne tekst; (b) repozitorij bez dozvole za indeksiranje se ne koristi; (c) usporedba s drugim radovima u Ducturi treba pravnu osnovu, a nastavnik vidi samo podudarni odlomak, kolegij i akademsku godinu; (d) pretraga weba šalje odlomke studentskog rada vanjskom pružatelju (novi podizvršitelj, do ispunjenja uvjeta se ne uključuje). Postotak (b) smije se prikazivati samo za izvore iz D-260 t. 5 (Ustav v1.6 C-6).

*Pitanje pravniku:*
1. Je li pohrana hashiranih n-grama zaštićene literature „umnožavanje”? Pokriva li ga izuzeće za tekstualno i podatkovno rudarenje (čl. 3. i 4. Direktive (EU) 2019/790; hrvatska provedba u ZAPSP-u, **provjeriti**), i uz koje uvjete (rezervacija prava, pristup djelu)?
2. Pravna osnova usporedbe predanog studentskog rada s radovima drugih studenata (čl. 6. st. 1. GDPR-a; C-23; D-29), obavijest studentu prije početka rada (pravilo 6 iz PRODUCT §5), rok čuvanja i zahtjev za brisanjem.
3. Prijenos odlomaka vanjskom pružatelju pretrage (podizvršitelj, prijenos u SAD, ugovor o obradi).
4. Smije li se postotak podudarnosti prikazati studentu i nastavniku bez prava na prigovor, i što pravnik traži uz oznaku „nije dokaz autorstva”.

*Čitanje kataloga Hrčka i Dabra* (samo metapodaci: naslov, autori, godina, licenca, poveznica). Isključeno je do ovog mišljenja.

- **Hrčak:** puno čitanje je oko 3.200 zahtjeva (100 zapisa po odgovoru), najviše jednom mjesečno, uz najmanje 5 s razmaka, dakle najmanje oko 4,5 sata. Uz to čitanje promjena najviše jednom dnevno.
- **Dabar:** katalog je 24. 12. 2026. javio 275.977 zapisa. Uz isti broj zapisa po odgovoru to je oko 2.800 zahtjeva, ali broj po odgovoru i razmak treba potvrditi prije uključivanja.
- **Politike Hrčka:** metapodaci se smiju koristiti u bilo kojem mediju bez prethodne dozvole, uz poveznicu na stranicu ili izvorni zapis i uz naveden izvor „Hrčak - Portal hrvatskih znanstvenih i stručnih časopisa”. Za preuzimanje cijelih radova traže prethodnu obavijest s nazivom servisa, učestalošću, načinom korištenja i IP adresama ([politike](https://hrcak.srce.hr/politike), pročitano 24. 12. 2026.).

*Pitanje pravniku:*
5. Pokriva li ta odredba redovito čitanje cijelog kataloga ovog opsega i trajno čuvanje popisa u komercijalnoj usluzi, i s obzirom na pravo proizvođača baze podataka?
6. Treba li za taj opseg prethodni dogovor s portalom?
7. Na kojoj se osnovi obrađuju imena autora u popisu i kako se provodi njihov zahtjev za uklanjanje, i u već izrađenim izvještajima?

*Odlučuje:* pravnik, Daniel, FPZG. *Što blokira:* val 2; pilot ne.

### C2. Učenje modela iz odluka korisnika i, uz pristanak, iz radova

*Činjenice.*
- **Danas:** modeli se ne uče na studentskim radovima (C-38, D-260). Prvi vlastiti model učio je samo na javnim radovima s licencom CC BY i na izmišljenim primjerima i nije pušten.
- **Nacrt ugovora:** točka 2.1 [priloga pilot-ugovoru](prilog-pilot-ugovoru-tocke.md) zabranjuje korištenje radova i evidencije nastanka za učenje, i kad su podaci anonimizirani ili agregirani. Točka 2.2 dopušta iznimku samo uz prethodnu pisanu suglasnost fakulteta za opisanu svrhu, opseg i trajanje.
- **Prijedlog 1, učenje iz odluka (RAZ-9):** bilježi se samo oznaka predloška ili pravila, inačica i ishod (prihvaćeno, izmijenjeno, odbačeno), bez teksta rada i bez osobe.
- **Prijedlog 2, učenje na radovima (RAZ-8):** samo uz zaseban, dobrovoljan pristanak studenta, isključen dok ga student sam ne uključi, bez utjecaja na ocjenu i bez znanja nastavnika o izboru. Nije odlučeno; čeka ovo mišljenje, DPIA i Danielov „da”. Opis je u [RAZUMIJEVANJE-RADA-ML](../plan/RAZUMIJEVANJE-RADA-ML.md) §6.

*Pitanje pravniku:*
1. Jesu li zapisi iz prijedloga 1 anonimni ili osobni podaci, osobito u maloj grupi ili kod jednog mentora? Ako su osobni, koja je osnova i tko je voditelj obrade?
2. Spadaju li ti zapisi pod zabranu iz točke 2.1 nacrta priloga? Ako da, kako točku izmijeniti, a da zaštita radova ostane ista?
3. Može li pristanak studenta za prijedlog 2 biti slobodan (čl. 4. t. 11. i čl. 7. GDPR-a) uz odnos studenta i fakulteta? Koji uvjeti to osiguravaju i treba li uz pristanak i suglasnost fakulteta?
4. Tko je voditelj obrade za učenje modela, fakultet ili Ductura, i smije li izvršitelj obrade podatke koristiti za poboljšanje vlastitog proizvoda (čl. 28. GDPR-a)?
5. Što znači povlačenje pristanka nakon što je model naučen: je li dovoljno izbaciti rad iz skupa i iz sljedećeg učenja, ili treba ponovno učiti model? Može li se sam model smatrati osobnim podatkom?
6. Koju licencu student daje na tekst (uz A6) i kako se postupa s tuđim navodima, podacima ispitanika (uz A4), komentarima mentora i grupnim radom u kojem ne pristanu svi autori?
7. Koje obveze iz Uredbe (EU) 2024/1689 (AI Act) vrijede za model koji predlaže pitanja i ne ulazi u ocjenu? Mijenja li ih učenje na studentskim radovima?

*Odlučuje:* pravnik, fakultet (DPIA i suglasnost), Daniel. *Što blokira:* RAZ-8 u cijelosti i RAZ-9 na stvarnim podacima; pilot ne.

## 2. Sve što pravnik treba dobiti od vlasnika

- Popis dobavljača s državom sjedišta i matice za svaku stavku iz A1 (Ductus `04` označava da država nije u dokumentima).
- Potpisane ili nacrte DPA-ova i status DPF certifikacije po dobavljaču (nisu u repou).
- Tekst uvjeta korištenja i politike privatnosti kakav trenutno stoji u repozitoriju `docs/pravno/` (politika privatnosti, ugovor o obradi, evidencija aktivnosti obrade, DPIA ulaz) kao polazište.
- Točan tekst uvjeta Crossrefa i Open Libraryja (komercijalna uporaba, User-Agent) koji nisam mogao potvrditi iz oblaka.
- Odgovor FPZG-a na pitanja iz Ductus `05` t. 2–6 (voditelj obrade, DPO, podizvršitelji, rokovi).

## 3. Što nisam provjerio ili je nesklad

- **Cloudflare R2 i Zoho** navedeni su u nalogu, ali kod aplikacije ih ne koristi: R2 je samo prijedlog u SRV `docs/privacy/09` (§2, §4), Zoho je e-pošta domene (MX, SPF), a slanje iz aplikacije nije građeno. Redovi u A1 to označavaju; ako je vlasnik u međuvremenu nešto uveo, popis treba ispraviti.
- **Ductus `04` i SRV `09` nisu usklađeni** (UpCloud, Scaleway i AWS prema `04`; Render, Vercel i S3-kompatibilna pohrana prema kodu). Usklađivanje Ductusovih dokumenata radi orkestrator, ne ovaj zadatak.
- **Navodi propisa** (broj članka ZEK-a o kolačićima, čl. 183. ZAPSP-a, definicije u zakonu o pristupačnosti, Zakon o visokom obrazovanju) nisu provjereni na izvornom tekstu; označeni su „provjeriti”.
- **Uvjeti Open Libraryja** (User-Agent, komercijalna uporaba, licenca polja) i Crossrefova politika o `mailto` parametru uz User-Agent nisu potvrđeni u cijelosti.
- **Stanje PIL-A11Y-RUCNO** i sadržaj `docs/lekta/RIGHTSSCOPE.md` nisu čitani; navedeno je samo ono što stoji u Ductus `DECISIONS.md`.
- Dokument ne mijenja kod ni konfiguraciju i ne uvodi nijednu odluku; odluke o DPIA i mišljenju donosi Daniel (§6).
