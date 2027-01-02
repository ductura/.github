# Poboljšanja arhitekture Ducture

Razrada [područja 8](posluzitelj-infrastruktura-i-ci.md) za [PLAN.md](../PLAN.md) §§3–7 i 12, s područjima 1, 2, 4, 5 i 6. Veze na postojeće provjere su INT-10 / DAN-887, A01–A10 i ED-43 / SRV-ED43-DORADA-POSALJI. Oznake AR su lokalne oznake koraka. Red prioriteta iz §5 ostaje na snazi. Ovaj prilog ne odobrava implementaciju, migraciju ni objavu proizvoda.

**Polazište 2. 1. 2027.** Plan 7cc103d56a74c10dac463e45529ad388f9edd67c, WEB 8dbfca6807bfaa12ba0594710a18b3637097d0fa, server c61c55df310c013fbdba75b170e7395cc91748c7. Prije provedbe ponoviti mjerenja na novim glavama i vezati izvještaj uz SHA. Broj uvoza mjeri povezanost. Brzinu i ispravnost treba izmjeriti zasebno.

[Izvedba svih 21 zadatka](arhitektura-zadaci.md) obuhvaća radne korake, provjere i očekivane dokaze. Napredak se bilježi samo ovdje.

## Redoslijed i paralelni rad

```mermaid
flowchart TD
  A["AR0 · Polazište"] --> B["AR1 · API"]
  A --> C["AR2 · Predaja"]
  B --> D["AR3 · Jezgra editora"]
  C --> D
  B --> E["AR4 · Uloge"]
  D --> F["AR5 · Komponente"]
  E --> F
  F --> G["AR6 · Provjera cjeline"]
```

AR1 i AR2 počinju paralelno. Pokuse prekida provesti na postojećem toku, a izmjene sučelja za ED-43 tek nakon usklađenog ugovora. AR4 može krenuti čim prođe AR1. AR3 čeka i AR2. Pri izmjeni iste datoteke prvi PR zaključuje vlasnik područja, drugi se ponovno provjerava na novoj osnovi. Svaki redak je zasebna jedinica provjere. Unutar faze radi redom.

## AR0 · Polazište
Prioritet: P0
Nositelj: Orkestrator i QA
Preduvjeti: —
Cilj: Dobiti ponovljive rezultate prije bilo koje izmjene. Sačuvati usporedivu probu na istim podacima.

- [x] AR0.1 Zabilježiti pune SHA za WEB, server i Preloader, verzije klijenta, OpenAPI i zaključanih paketa. Provjeriti V1 i postojeći dokaz V2. Ako nedostaje, prijaviti blokadu i pokrenuti postojeću provjeru. [Dokaz · V1 i V2 na 55b80e81](https://github.com/ductura/Institution_front_web_chrome/actions/runs/53314595400)
- [x] AR0.2 Na izmišljenom radu pripremiti studenta, mentora i nepovezanog korisnika. Snimiti tok pisanja, predaje, pregleda, dorade i ponovne predaje te očekivane ovlasti za svaki korak. [Dokaz · stvarni stog](https://github.com/ductura/Institution_front_web_chrome/actions/runs/53330716890/job/165160391919)
- [x] AR0.3 Izvesti popis operacija, rubova uvoza i ciklusa. Na računalu, tabletu i mobitelu mjeriti hladno otvaranje, prvu izmjenu i reprodukciju po 20 puta uz isti dokument, mrežu i verziju preglednika. [Dokaz · 60 pokušaja na 55b80e81](arhitektura-ar0-uzorci-55b80e81.csv)

Prihvat: Priloženi su manifest, provjere V1 i V2, sirova mjerenja, medijan i p95 po uređaju te očekivani rezultati. Nedostupne provjere ostaju otvorene.
Povrat: Ako se glave ili uvjeti promijene, ponoviti usporedbu na istoj osnovi i sačuvati prijašnji izvještaj.

**Provjera AR0 od 2. 1. 2027.** U izvođenjima 53246846386, 53247055206, 53247241572 i 53247827251 prošla su sva četiri dijela sistemskih testova. Svaki je koristio server `dc56faeb519dec3b9216d08b213ae7a9b72a4e1c`. Nakon promjene servera na `3b1a0b7854ce8016d1f154c6a8d95a73162b15a2` za V2 treba uskladiti sve tri revizije. U prvom pokušaju CI-ja 53247913999 na novom serveru pala je provjera povrata dvaju privitaka. Prije prihvata provjeriti i ponovljivost povrata.

U izvođenju 53247055206 na WEB-u `772326e5aa504829914f4ced9558f470fb35bcda` sačuvano je po 20 pokušaja za tri veličine prikaza u Chromiumu 161.0.8219.4. To su emulacije. Za novi presjek treba potvrditi i prijelaz s početnog teksta na prvu vidljivu promjenu pri reprodukciji. Povijesne vrijednosti u milisekundama prikazuju medijan i p95.

| Prikaz | Hladno otvaranje | Prva izmjena | Reprodukcija |
|---|---:|---:|---:|
| 1440 × 900 | 2910,55 / 3106,50 | 29,35 / 33,10 | 961,15 / 967,00 |
| 820 × 1180 | 2242,90 / 2462,90 | 30,45 / 49,00 | 950,50 / 957,00 |
| 390 × 844 | 2188,55 / 2383,50 | 26,45 / 33,30 | 946,10 / 955,20 |

**AR0.3 · Lokalni stog.** WEB `096f82c2803a7ccc858ef52571cdc70d6e4d4a39`, server `59a7ab208ea32af08ba8b8c3b06fe43463f7ea34`, Preloader `eeb56e6d8d2eb68875cb0a6df42172c8bad2ccbc`. QA je s lokalnim proširenjem testa reprodukcije u Chromiumu 161.0.8219.4 na istoj mreži i istom oglednom radu provjerio vidljivost prvog znaka i stvarni pomak teksta. [Sirovi uzorci](arhitektura-ar0-uzorci.csv) sadrže 60 valjanih pokušaja i 15 neuspjelih pokušaja prije ponavljanja. Sva tri prikaza su emulirana. Opterećenje stroja mijenjalo se tijekom provjere. Ovaj presjek ne dokazuje ubrzanje ni prolaz fizičkih uređaja.

| Prikaz | Hladno otvaranje | Prva izmjena | Reprodukcija |
|---|---:|---:|---:|
| 1440 × 900 | 7829,4 / 12057,1 | 77,65 / 557,5 | 1106,0 / 1261,2 |
| 820 × 1180 | 6790,35 / 10789,2 | 62,8 / 126,5 | 1013,55 / 1256,9 |
| 390 × 844 | 7143,65 / 11395,3 | 54,35 / 128 | 998,55 / 1787,9 |

Vrijednosti su medijan i p95 u milisekundama. U svakom retku je 20 valjanih pokušaja. U zasebnom presjeku WEB-a `f9a95cf5a1e8eb2a2d5ff52b501686fb39b9930f` uz isti server i Preloader, [INT-10](https://github.com/ductura/Institution_front_web_chrome/actions/runs/53256932746) prošao je 16 provjera.

Prethodni WEB `58533c6f724725dd0b979e2ce7dc6a0c233dcdeb` ima zasebne [uzorke](arhitektura-ar0-uzorci-58533c6f.csv), [mjerenje](https://github.com/ductura/Institution_front_web_chrome/actions/runs/53269458750) i [INT-10](https://github.com/ductura/Institution_front_web_chrome/actions/runs/53269415141). Promjena reprodukcije u WEB #4384 zahtijevala je novu provjeru.

Za WEB `832e33d6` sačuvane su serije uz [SRV 8314576b](arhitektura-ar0-uzorci-832e33d6.csv) i [SRV a855cc58](arhitektura-ar0-uzorci-832e33d6-a855cc58.csv).

**AR0.1 · Ponovljena provjera.** WEB `55b80e81de60fdc9fab2aa0524c5a06f48b37d2d`, SRV `a855cc5809182e278529506c61870c7baf3abb7c` i Preloader `eeb56e6d8d2eb68875cb0a6df42172c8bad2ccbc`. [INT-10](https://github.com/ductura/Institution_front_web_chrome/actions/runs/53314595400) prošao je sva četiri dijela. Na sve tri grane main obvezni ci-ok je prošao. Lokalni Node 24.22.3 i pnpm 10.33.0. OpenAPI servera 1.673.0 i klijentski paket 3.3.0. Artefakt 18473255616 potvrđuje 16 prolaza i podudaranje dokumenta, revizije, teksta i otiska u čistom kontekstu nakon ponovnog pokretanja poslužitelja. Zamjena bilo koje revizije poništila je dokaz. [WEB #4383](https://github.com/ductura/Institution_front_web_chrome/pull/4383) čeka zajednički pregled nakon AR0.2.

**AR0.2 · Provjera na predloženim izmjenama.** WEB `396e379b26bb5fd64c63cbc548e69add44e26fab`, SRV `c99d2d45cfd59b8753bf2c7e1e6d952b55b8381f` i gornji Preloader. Nakon neovisnog pregleda dodane su provjere početnog stanja i ponovne prijave. U testu dorade potvrđeno je svih 15 kombinacija pet prijelaza i triju uloga. Opažanja su privatna. Promjene još čekaju spajanje.

Vlasnik je odobrio da izvoz ustanove trajno izostavi razgovore i prijedloge vezane uz imenovano dijeljenje nacrta. Izuzeće vrijedi i nakon opoziva. Obični razgovori i nepovezane stavke plana ostaju u izvozu. U [SRV #2384](https://github.com/ductura/Institution_server/pull/2384) prošle su sve 172 provjere izvoza. [Zajednički stog AR0 i AR2](https://github.com/ductura/Institution_front_web_chrome/actions/runs/53330802166) prošao je svih 49 provjera na WEB `ff597222` i SRV `aacc842b`. Na toj je osnovi prošlo još 519 provjera u sedam povezanih SQL datoteka.

**AR0.3 · Mjerenje u CI-ju.** [Izvođenje 53314599707](https://github.com/ductura/Institution_front_web_chrome/actions/runs/53314599707) koristi gornji SRV i Preloader. QA revizija WEB-a `b69bb80c0ce6a5f50850ba51e28ba79ae8935f74` razlikuje se od gornje revizije samo u testu reprodukcije. U artefaktu 18471979220 ima 60 valjanih pokušaja, neuspjelih 0. Svaki je počeo u svježem kontekstu s istim oglednim dokumentom. Provjeren je vidljivi unos znaka. Od klika za reprodukciju bilježi se prijelaz s početnog lista na prvi tekst prije sljedeće izmjene. Brojevi su medijan i p95 u milisekundama. Svaki redak ima 20 pokušaja u Chromiumu 161.0.8219.4 na lokalnom stogu GitHub Actions. Sva tri prikaza su emulirana. Fizički uređaji ostaju neprovjereni.

| Prikaz | Hladno otvaranje | Prva izmjena | Reprodukcija |
|---|---:|---:|---:|
| 1440 × 900 | 1962,55 / 2041,7 | 29,55 / 41,8 | 945,6 / 949,4 |
| 820 × 1180 | 1613,7 / 1844,2 | 24,5 / 32,4 | 933,75 / 936,8 |
| 390 × 844 | 1667,1 / 1813,8 | 24,05 / 28,9 | 930,7 / 933,8 |

Različita okruženja ne daju osnovu za postotak ubrzanja. Na istom WEB-u analiza 9029 datoteka nalazi 30 917 usmjerenih parova i 55 višestrukih jako povezanih komponenti. Bez uvoza koji služe samo tipovima ostaje 27 291 parova i osam takvih komponenti. Za 60 doslovnih putanja i 23 izraza odredište nije razriješeno. Prije prihvata ponovno provjeriti sve tri glave i obvezne provjere.

## AR1 · API ugovori
Prioritet: P0
Nositelj: Server, WEB i CI
Preduvjeti: AR0
Cilj: Razjasniti 76 operacija izvan dva klijentska opisa. U presjeku je 1.024 serverskih operacija, paket 3.3.0 ima 427, dopuna 947, preklapanje 426. Razlika ne dokazuje kvar.

- [ ] AR1.1 Spojiti openapi/v1.json, objavljeni klijentski paket i src/client/migration-contracts.generated.json po operationId. Provjeriti i metodu te putanju. Svaku razliku označiti kao WEB, interni servis, drugi klijent ili povučenu operaciju uz vlasnika, razlog i potrošača.
- [ ] AR1.2 Za preklapanja usporediti parametre, obvezna i nullable polja, tipove tijela, statusne kodove i pogreške. Prvo pokriti spremanje, potvrdu primitka, predaju i doradu. Za razlike odrediti kompatibilni prijelaz i red izdanja servera i WEB-a.
- [ ] AR1.3 Generirati izvještaj u CI-ju. Dokazati pad na uklonjenom obveznom polju odgovora i promjeni metode. Nakon prelaska potrošača na objavljeni paket uklanjati dopune po skupinama, uz test starog i novog klijenta.

Prihvat: Svaka operacija ima klasifikaciju. Nema neobjašnjenih razlika ni novih neodobrenih lomova ugovora. Uz PR priložiti izvještaj po ID-u i rezultate pozitivnih i negativnih testova.
Povrat: Vratiti zadnju kompatibilnu verziju klijenta i dopunu za pogođenu skupinu. Zadržati podršku za postojeće klijente i provjeru u CI-ju.

**AR1.1 · U radu.** Na revizijama iz AR0.1 OpenAPI 1.673.0 opisuje 1 027 operacija. Paket 3.3.0 ima 427, dopuna 951, a 426 je u oba izvora. Za 75 operacija izvan njih pregled je potvrdio šest izravnih poziva i 17 dokumentiranih slučajeva. Za 52 još treba utvrditi tko ih poziva. Dodatni izvori objašnjavaju namjenu njih 25. Pozivi iz simulatora ne potvrđuju uporabu u podržanom klijentu. Sve 52 ostaju u ugovoru.

## AR2 · Predaja i oporavak
Prioritet: P0
Nositelj: WEB, server i integracijski QA
Preduvjeti: AR0
Cilj: Dokazati da se pri prekidu veze ne gube nacrti, ne udvostručuju predaje i ne pojavljuje lažna potvrda.

- [x] AR2.1 Zapisati prijelaze lokalni nacrt → čeka slanje → poslano bez potvrde → potvrđeno ili sukob. Povezati identifikator pokušaja, reviziju rada i primitak. Zadržati lokalne podatke dok potvrda nije provjerena.
- [x] AR2.2 Prekinuti vezu prije slanja, nakon upisa prije odgovora te tijekom ponavljanja. Ponoviti dvoklik, osvježavanje, restart servera i istek prijave. Isti pokušaj mora vratiti isti primitak. Različit sadržaj pod istim ključem mora biti odbijen.
- [x] AR2.3 Izmijeniti rad na dva uređaja, vratiti staru karticu na mrežu i provjeriti sukob. Mentor vraća rad na doradu. Sačuvati prethodnu predaju, otvoriti novu reviziju, provjeriti pristup tuđem radu i ponoviti u svježoj sesiji.

Prihvat: Za svaki scenarij priložiti broj upisa, reviziju, primitak i rezultat nakon ponovnog otvaranja. Nula izgubljenih nacrta, dvostrukih predaja i potvrda prije primitka. INT-10 prolazi na stvarnom stogu.
Povrat: Zaustaviti automatska ponavljanja za sporne stavke, zadržati red slanja i obje revizije. Prvo uskladiti stanje s poslužiteljem pa vratiti prethodni tok.

**AR2.1 · Provjereno na predloženim izmjenama.** [SRV #2386](https://github.com/ductura/Institution_server/pull/2386) i [WEB #4394](https://github.com/ductura/Institution_front_web_chrome/pull/4394) razlikuju pokušaje za istu reviziju. Poslužitelj se uvodi prvi. Klijent bez zaglavlja zadržava dosadašnje ponašanje. [Provjera stoga](https://github.com/ductura/Institution_front_web_chrome/actions/runs/53313534143) povezuje WEB `607bd558` i SRV `5dfaac74`. Prošlo je svih 48 provjera. Odgođena potvrda ne smije označiti noviju verziju predanom ni ukloniti lokalni nacrt.

**AR2.2 · Provjereno na predloženim izmjenama.** [SRV #2387](https://github.com/ductura/Institution_server/pull/2387) i [WEB #4399](https://github.com/ductura/Institution_front_web_chrome/pull/4399) dodaju provjere prekida, ponovnog slanja i promjene računa. [Stog](https://github.com/ductura/Institution_front_web_chrome/actions/runs/53312844099) koristi WEB `51026657` i SRV `8fdee6ce`. Prošlo je svih 49 provjera. Prije upisa bilo je nula zahtjeva, nakon oporavka jedan zahtjev i jedna predaja. U zasebnom testu ponovnog pokretanja primitak je ostao jednak uz očuvano spremište. Pri gubitku izvornog segmenta čitanje potvrde uspjelo je, a ponovljeno slanje vratilo je HTTP 503.

**AR2.3 · Provjereno na predloženim izmjenama.** [WEB #4400](https://github.com/ductura/Institution_front_web_chrome/pull/4400) provjerava dvije izvanmrežne izmjene, izbor verzije, predaju nakon dorade i izvorni komentar. [Provjera revizija](https://github.com/ductura/Institution_front_web_chrome/actions/runs/53312697197) potvrđuje 46 od 46 provjera na zasebnom paru WEB `ef3b94b4` i SRV `6c05cb99`. Nakon nove prijave komentar ostaje na prvoj predaji, a stara kartica ne može prepisati drugu. Ugovor dorade ostaje neizmijenjen.

## AR3 · Jezgra editora
Prioritet: P1
Nositelj: Tim editora i WEB
Preduvjeti: AR1, AR2
Cilj: Odvojiti mrežni klijent od packages/editor-core/src/sync/runner/evidence-transport.ts uz očuvane potvrde, prekide i ponavljanje.

- [ ] AR3.1 Testovima zabilježiti ponašanje browserTransport za uspjeh, istek, prekid, sukob i nevaljanu potvrdu. Odrediti koje pogreške dopuštaju novi pokušaj.
- [ ] AR3.2 U jezgri definirati usko tipizirano sučelje za slanje i primitak. Stvarni klijent povezati pri pokretanju WEB-a. U testovima koristiti zamjenski prijenos bez preglednika. Jedan pokušaj smije imati samo jedan stvarni upis.
- [ ] AR3.3 Prebaciti pozivatelje pojedinačno, ponoviti matricu AR2 i uvesti provjeru zabranjenih izravnih uvoza iz src/client. Provjeriti otkazivanje pri zatvaranju i ponovno pokretanje sinkronizacije.

Prihvat: Nula izravnih veza jezgre prema src/client. Isti testovi ugovora prolaze za oba prijenosa. Izvještaj AR2 i provjera granice priloženi su PR-u.
Povrat: Vratiti vezu na prethodni prijenos u sastavljanju aplikacije. Sačuvati format reda slanja, revizije i identifikatore pokušaja.

## AR4 · Granice uloga
Prioritet: P1
Nositelj: WEB i provjera ovlasti
Preduvjeti: AR1
Cilj: Razriješiti šest uvoza iz studentskog prema nastavničkom dijelu i 26 u obrnutom smjeru iz početnog presjeka. Sačuvati posebne ovlasti uloga.

- [ ] AR4.1 Za svaki rub u packages/app/src/host/student i teacher označiti zajednički model, prikaz, akciju ili iznimku. Odvojiti tipove od izvršnog koda i pronaći stvarne cikluse.
- [ ] AR4.2 Prvo premjestiti čiste funkcije za rokove i reprodukciju u zajednički modul bez povratnog uvoza. Podatke i dopuštene akcije proslijediti iz odgovarajuće uloge. Provjeru pristupa zadržati na serveru.
- [ ] AR4.3 Testirati vlastiti rad, dodijeljeni i nedodijeljeni kolegij, anonimnu recenziju te izravni URL i API kao student, mentor i administrator. U CI-ju zabraniti nove veze među ulogama i povratni uvoz iz zajedničkog modula.

Prihvat: Priložiti graf prije i poslije i matricu pristupa. Nema neodobrenih rubova, novih ciklusa ni dostupnosti tuđih podataka. Svaka preostala iznimka ima vlasnika, razlog i datum provjere.
Povrat: Vratiti izdvojeni modul po jednom PR-u i prijašnje pozive prikaza. Kod odstupanja ovlasti odmah zaustaviti uvođenje zahvaćene akcije.

## AR5 · Velike komponente
Prioritet: P2
Nositelj: WEB i QA za performanse
Preduvjeti: AR3, AR4
Cilj: Utvrditi što stvarno utječe na otvaranje i unos. Polazište broja povezanih datoteka je StudentToolbar.tsx 170, WorkEditorPage.tsx 126 i ReplayPage.tsx 117.

- [ ] AR5.1 Usporediti statičke i dinamičke uvoze s mrežnim zapisom, veličinom početnog JavaScripta i dugim zadacima glavne dretve. Odabrati jednu mjerljivu zapreku po komponenti.
- [ ] AR5.2 Razdvojiti naredbe i prikaz alatne trake, zatim životni ciklus dokumenta i kontrole reprodukcije u zasebnim PR-ovima. Odgoditi samo rijetko korištene dijaloge koji imaju izmjerenu cijenu. Očuvati fokus, tipkovnicu, poništavanje i reprodukciju.
- [ ] AR5.3 Ponoviti AR0.3 na sva tri uređaja, s kratkim i dugim radom, hladnim i toplim otvaranjem. Provjeriti dodir, rotaciju, prvi unos, promjenu sesije i rad bez mreže. Usporediti i pogreške učitavanja odgođenog dijela.

Prihvat: Predloženi prag za optimizaciju je barem 10 % bolji ciljani p95 i najviše 5 % usporenja ostalih mjera po uređaju. Potvrditi prag nakon AR0. Uz nestabilan rezultat ponoviti seriju. Bez dobitka zadržati jednostavniju varijantu.
Povrat: Vratiti posljednju izdvojenu komponentu ili sinkrono učitavanje zahvaćenog dijaloga. Ponoviti test prvog unosa i fokusa.

## AR6 · Završna provjera
Prioritet: Provjera
Nositelj: Orkestrator i neovisni pregled
Preduvjeti: AR5
Cilj: Dokazati zajednički rad svih pet promjena na aktualnim revizijama bez promjene opsega pilota.

- [ ] AR6.1 Ponoviti A01–A10 na stvarnom stogu, provjeriti V1–V3 prema PLAN.md i priložiti vs-run.json s tri aktualna SHA-a, četiri jednake vrijednosti u novom kontekstu i ok postavljenim na true za V2.
- [ ] AR6.2 U izdvojenom okruženju uvježbati povrat klijenta nakon predaje i nastavak s neispražnjenim redom. Provjeriti kompatibilnost potvrda, očuvanje predaje i zabranu pristupa tuđem radu.
- [ ] AR6.3 Prikupiti poveznice na PR-ove, CI, usporedbe i neovisne preglede. Zabilježiti preostale rizike, vlasnike i odluke. Za V4 tražiti potvrdu po broju PR-a, Preloader zadnji ako je mijenjan.

Prihvat: Svih pet područja ima dokaz na odgovarajućim SHA-ovima, ponovljivu probu povrata i evidentiranu odluku. Nedostupan uređaj ili preskočena provjera nije prolaz.
Povrat: Zaustaviti red spajanja na prvoj regresiji, vratiti zadnju kompatibilnu kombinaciju po obrnutom redoslijedu ovisnosti i ponoviti V2.

## Evidencija

Kvačicu dodati tek uz dokaz u istom retku, primjerice poveznicu na izvještaj s revizijom, uređajem, rezultatom i pregledateljem. Bez stvarnih radova, osobnih podataka i pristupnih ključeva. Pri regresiji ukloniti kvačicu i povezati popravak. Broj kvačica opisuje samo provedbu ovog priloga. Samo spajanje dokumenta ne potvrđuje izvršenje.
