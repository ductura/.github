# Područje 10: poslije pilota


Razrada: [Neodlučene ideje (nisu odluka ni zadatak)](ideje-neodlucene.md).

Razrada: [Copilot: arhitektura](copilot-razrada.md).

Razrada: [Studio: plan i AI za crteže](studio-razrada.md).
Prenesene odluke, pravila i preostale stavke: [poslije-pilota-odluke.md](poslije-pilota-odluke.md).

Popisi novih funkcija i Danielove odluke o njima: [nove-funkcije-razrada.md](nove-funkcije-razrada.md).

Jedini plan za ideje i radove koji počinju poslije pilota: Ductus Copilot, Studio, podudarnost, razumijevanje rada, grupni rad, istodobno pisanje i platno. Cilj, faze i vrata su u [PLAN.md](../PLAN.md).

## Cilj

Ništa iz ovog područja ne usporava pilot; ideje su na jednom mjestu i biraju se prema podacima iz pilota.

## Pravila

1. Posao iz ovog područja počinje poslije pilota, osim ako Daniel izričito odluči drukčije.
2. Sustav ne ocjenjuje, ne kažnjava i ne optužuje; o radu odlučuje nastavnik.
3. Naglasak ostaje plav i alatna traka puna; zlatna boja i crni prozori idu u „Završno vizualno uređivanje”.
4. Nova vanjska obrada podataka ili nova ovisnost traži pravnu i sigurnosnu provjeru prije izrade.

## Namjerno ne radimo

- Automatsko označavanje rada kao prijevare ni postotak „napisano programom” kao dokaz.
- Nove velike module prije nego pilot pokaže potrebu.

## Redoslijed

Zadaci nemaju datumske rokove: radi se po redoslijedu, prioritetu, ovisnostima i valovima. Kao cilj ostaju dvije točke: 15. 1. 2027. (tehnička provjera) i 22. 2. 2027. (proba pilota); drugih rokova nema (radna odluka orkestratora). Vanjski vremenski žig dolazi poslije pilota.

Poredak: nalazi iz pilota → izbor nekoliko smjerova → razrada i odluka → izrada.

## Popis zadataka

Ovo je popis mogućeg posla, ne obveza. Plan je ulaz: razrada, uvjeti i kriteriji prihvata ostaju u navedenim dokumentima i čitaju se ondje.

### [AGENT-MCP · Korisnikov AI agent spojen na Ducturu](../AGENT-MCP.md)

Poglavlja: 1. Cilj; 2. Granica (predložena tvrda granica); 3. Alati po ulozi (faza 1: samo čitanje); 4. Sigurnost; 5. Privatnost (ZA DPO); 6. Odluke i otvorena pitanja; 7. Što se ne gradi; 8. Zadaci (nakon F4).

### [Ductura Copilot: deterministički akademski pomoćnik prilagođen temi rada](../DUCTURA-COPILOT.md)

Poglavlja: 1. Svrha i temeljna načela; 2. Što već postoji u našem kodu (osnova bez prepisivanja); 3. Usporedba sa sličnim rješenjima i što preuzimamo; 4. Arhitektura Ductura Copilot Enginea; 5. Detaljan plan po fazama; 6. Mjerenje kvalitete i kriteriji prihvata (#3688).

### [Poboljšanja editora: ideje za poslije prijenosa](../EDITOR-IDEJE.md)

Poglavlja: 1. Studentska strana; 2. Nastavnik i mentor; 3. Nove funkcije; 4. Brzina i optimizacija; 5. Prikaz i vizualizacija; 6. Pristupačnost; 7. Akademsko pisanje i izvori; 8. Ustanova i administracija; 9. Mobitel i rad u pokretu; 10. Nadogradnje onoga što je ušlo u PR #1424; 11. Kvaliteta i pouzdanost (iz iskustva ovog PR-a); Otvorena pitanja za Daniela.

### [Grupni rad za Ducturu: doprinos po autoru bez postotka presude, verzije](../GRUPNI-RAD-ISTRAZIVANJE-2026-12-24.md)

Poglavlja: 1. Sažetak; 2. Stanje danas: 17 posto; 3. Zašto je ovo prodajno važno; 4. Što tržište već ima; 5. Načela: doprinos bez postotka presude; 6. Model: grupa, dijelovi, događaji, verzije; 7. Tok za studenta; 8. Tok za nastavnika i kartica doprinosa; 9. Uloge doprinosa: CRediT prilagođen studentima; 10. Peer evaluacija bez presude; 11. Modeli ocjene; 12. Rubni slučajevi; 13. Privatnost, sigurnost, spor; 14. Tehnika: prvo asinkrono, pa živo; 15. Faze i uvjeti gotovo; 16. Numerirane jedinstvene funkcije grupnog rada; 17. Proširenje u krugovima: GR-49 do GR-124; 18. Testiranje: zlatni grupni radovi; 19. Rizici; 20. Odluke za Daniela; 21. Izvori.

### [Ideje kojih nema nitko, prilog Master planu 5.0](../IDEJE-NITKO-NEMA-2026-12-29.md)

Danielove odluke 29.12.2026. Dodaju se ideje kojih nema izričito u kodu ni planu ili su samo djelomične: 2 tvrdnja nosi dokaz, 5 mentor vidi zastoj, 6 citiranje nalazi točnu stranicu u priloženom PDF-u izvora, 7 tablica provjerava zbrojeve postoke i zaključak, 8 prilagodba rada pravilima drugog fakulteta, 10 zapis provjere vezan uz hash točne verzije predaje. Ideje 1, 3, 4 i 9 već su u planovima, treba ih prihvatiti na stagingu. Provjera uživo dok se piše, miran nalaz, ispravak odmah, bez AI postotka i presude.


### [Provjera podudarnosti: plan po fazama (ZADATAK)](../PLAN-PODUDARNOST.md)

Poglavlja: Dvije staze; Pregled; Faza 0: temelj (gotovo); Faza 1: hrvatska zbirka (u tijeku); Faza 2: brzina i točnost (u tijeku); Faza 2b: bolji agent; Faza 3: cijela provjera na jednom računalu; Faza 4: regija; Faza 5: prijevodi s engleskog; Faza 6: svjetska znanost; Faza 7: usporedba s Turnitinom; Faza 8: ugradnja u Ducturu (čeka uvjete); Faza 9: stalni rad; Odluke koje čekaju Daniela; Kako se plan održava.

### [Provjera podudarnosti s izvorima: analiza tri dokumenta, provjera tvrdnji i prijedlog (PRIJEDLOG)](../istrazivanja/PROVJERA-PODUDARNOSTI-ISTR.md)

Poglavlja: 0. Okvir: D-260 je već odlučen; 1. Što već postoji; 2. Sažetak dokumenata; 3. Provjera tvrdnji (12. 12. 2026.); 4. Slabe točke dokumenata; 5. Prijedlog; 6. Otvorene vlasničke odluke; 7. Izvori.

### [Razumijevanje rada bez slanja AI-ju: uloge rečenica i pitanja za obranu](../RAZUMIJEVANJE-RADA-ML.md)

Poglavlja: 1. Što vlasnik traži; 2. Što već postoji (stanje 18. 12. 2026.); 3. Granice koje se ne mijenjaju bez nove odluke; 4. Predložena arhitektura; 5. Faze; 6. Odluke (18. 12. 2026., vlasnik prepustio Studentskoj).

### [AI za crteže u Studiju](../STUDIO-AI-CRTEZI.md)

Poglavlja: Kako radi; Što prvo; Što nastavnik vidi; Tko odlučuje; Pisanje; Što nije u prvoj verziji; Odluke vlasnika (22. 12. 2026.).

### [Što studio treba za društvene, humanističke, biomedicinske i umjetničke fakultete](../STUDIO-FAKULTETI-OSTALI.md)

Poglavlja: Kako čitati; Što studiji danas stvarno mogu; 1. Tablica po fakultetima; 2. Deset najboljih dopuna; 3. Što ne pokušavati i što ponuditi umjesto toga; Što nije potvrđeno.

### [Tehnički i prirodoslovni fakulteti: programi u nastavi i što Studiju nedostaje](../STUDIO-FAKULTETI-TEHNIKA.md)

Poglavlja: 0. Što Studio danas stvarno može (pročitano iz koda); 1. Tablica po fakultetima; 2. Deset najboljih dodataka; 3. Što ne pokušavati i što ponuditi umjesto toga; 4. Granice ovog istraživanja.

### [Ductura Studio: ocjena i plan](../STUDIO-PLAN.md)

Poglavlja: Je li dosad napravljeno dobro; Greške nađene 21. 12. 2026.; Povezani uređaji; Plan po fazama; Studiji po fakultetima; Nove ideje (PRIJEDLOG); Odluke vlasnika.

### [Studio (60 radnji): kako ga ugraditi u aplikaciju bez prepisivanja (19. 12. 2026.)](../STUDIO-UGRADNJA.md)

Poglavlja: 1. Što već postoji; 2. Načelo ugradnje; 3. Gdje se Studio nalazi; 4. Kako izgleda; 5. Što je osjetljivo (kritično); 6. Redoslijed (malo koda); 7. Što je na ductura/.github.

### [Ductura Studio V12 · Connect](../STUDIO-V12-CONNECT.md)

Poglavlja: 1. Odluka vlasnika; 2. Arhitektura; 3. Pravila za sve pakete; 4. Paket 0 · Temelj Studija kao samostalne aplikacije; 5. Paketi po dijelovima; 6. Skice; 7. Redoslijed spajanja; 8. Što V12 ne obećava; 9. Definicija gotovog za V12; 10. Vlasnička radnja izvan V12.

### [Velike ideje: Lekta i Ductura (V1 do V50)](../VELIKE-IDEJE.md)

Poglavlja: A. Standard i tvrtka; B. Distribucija i nova tržišta; C. Fakulteti: zašto plaćaju; D. Studenti: zašto ostaju; Preporuka.

### [Ductura Copilot, arhitektura za svaki fakultet na svijetu](../copilot-faze/ARHITEKTURA-SVIJET.md)

Poglavlja: Slojevi; Što se mijenja po zemlji; Kako se replicira; Pravila arhitekture od sada.

### [Ductura Copilot, Faza 1: detaljan plan izvedbe](../copilot-faze/FAZA-1-PLAN.md)

- COP-1.1 Inventura PR-a #330 i zaključavanje putanja
- COP-1.2 Taksonomija NN 3/2024 i nnFieldCode za sva imenovana polja
- COP-1.3 Mapa svih 135 prefiksa Lekta paketa
- COP-1.4 Ručna provjera nejasnih prefiksa i pravilo za daljnje valove
- COP-1.5 Zaključavanje TypeScript ugovora tipova
- COP-1.6 JSON Schema za pakete pravila
- COP-1.7 Validacijska skripta bez AI ovisnosti
- COP-1.8 Ogledni paketi za preostalih 5 pilot-polja i krovna područja
- COP-1.9 Sidro anchor usklađeno sa sentence-roles-v1
- COP-1.10 Testni primjeri za shemu i validator
- COP-1.11 Dokumentacija, verzije i pravila promjene
- COP-1.12 Završna provjera Faze 1
- COP-1.13 Vrste radova izvan četiri (R-01)
- COP-1.14 Engleski radovi na hrvatskim fakultetima (R-06)
- COP-1.15 Sukob pravila fakulteta i Copilota, redoslijed prednosti (R-22)
- COP-1.16 Održavanje mape 135 prefiksa (R-31)

### [Ductura Copilot, Faza 2: čista deterministička jezgra, MVP engine](../copilot-faze/FAZA-2-PLAN.md)

- COP-2.1 Ugovor, mapa i testna konvencija
- COP-2.2 Kanonski izlaz i determinističnost
- COP-2.3 extractFeatures
- COP-2.4 Inkrementalni cache po bloku
- COP-2.5 classifyDisciplines
- COP-2.6 detectMethodology
- COP-2.7 detectPhase
- COP-2.8 Tumač deklarativnih uvjeta
- COP-2.9 evaluateRules
- COP-2.10 rankAndFilter i runCopilot
- COP-2.11 Testni skup od najmanje 30 radova
- COP-2.12 Web Worker i protokol
- COP-2.13 Završna provjera jezgre
- COP-2.14 Miješani jezik i citati na stranom jeziku (R-10)
- COP-2.15 Performanse na jeftinom mobitelu i budžet veličine paketa (R-14)
- COP-2.16 Rad bez poglavlja i vrlo kratak rad (R-23)
- COP-2.17 Više metodologija u jednom radu (R-24)
- COP-2.18 Testni radovi, pravi uzorci (R-32)

### [Ductura Copilot, Faza 3: pocetna verzionirana baza pravila v1](../copilot-faze/FAZA-3-PLAN.md)

- COP-3.1 Infrastruktura paketa i manifest
- COP-3.2 Paket general v1
- COP-3.3 Krovni paket prirodne
- COP-3.4 Krovni paket tehnicke
- COP-3.5 Krovni paket biomedicina
- COP-3.6 Krovni paket biotehnicke
- COP-3.7 Krovni paket drustvene
- COP-3.8 Krovni paket humanisticke
- COP-3.9 Krovni paket umjetnicko
- COP-3.10 Krovni paket interdisciplinarno
- COP-3.11 Pilot-polje economics 5.01
- COP-3.12 Pilot-polje law 5.02
- COP-3.13 Pilot-polje psychology 5.07
- COP-3.14 Pilot-polje mechanical 2.11
- COP-3.15 Pilot-polje history 6.04
- COP-3.16 Pilot-polje computing 2.09
- COP-3.17 Metodologija literature_review
- COP-3.18 Metodologija survey_quantitative
- COP-3.19 Metodologija qualitative_interview
- COP-3.20 Metodologija engineering_design
- COP-3.21 Nasljedivanje, deduplikacija i redoslijed prikaza
- COP-3.22 Mjerenje na testnom skupu Faze 2
- COP-3.23 Izdanje v1, semver i hashevi
- COP-3.24 Sva polja NN 3/2024 izvan 6 pilot-polja, valovi s vlasnikom i budžetom (R-02)
- COP-3.25 Tko piše i održava pravila, model autorstva (R-03)
- COP-3.26 Jezici osim hrvatskog i engleskog (R-09)
- COP-3.27 Verzije i migracije pravila, preimenovanje ruleId (R-16)
- COP-3.28 Lažni alarmi po polju, prag po paketu (R-18)
- COP-3.29 Natjecanje s AI alatima, usporedba za prodaju (R-21)
- COP-3.30 Umjetničko područje bez teksta (R-25)
- COP-3.31 Doktorski rad i izvorni znanstveni doprinos (R-26)

### [Ductura Copilot, Faza 4: integracija u editor (desktop i mobitel)](../copilot-faze/FAZA-4-PLAN.md)

- COP-4.1 Adapter iz dokumenta editora u CopilotInput
- COP-4.2 Asinkroni hook useCopilot nad Web Workerom
- COP-4.3 Lokalna pohrana odabira i prigušenih pravila
- COP-4.4 Kartica Smjernice za temu u postojećem panelu
- COP-4.5 Ručni odabir i potvrda područja i metodologije
- COP-4.6 Akcije na kartici
- COP-4.7 Mobitel, pristupačnost i završni testovi
- COP-4.8 Pravna odgovornost za savjet, ograda u kartici i uvjetima (R-04)
- COP-4.9 Testiranje s pravim studentima (R-05)
- COP-4.10 Što ako student ignorira sve, gašenje po radu (R-08)
- COP-4.11 Grupni rad (R-11)
- COP-4.12 Pristupačnost izvan osnova (R-12)
- COP-4.13 Offline i slaba mreža, pad workera ili IndexedDB (R-13)
- COP-4.14 GDPR i DPIA za lokalnu pohranu (R-19)
- COP-4.15 Izvoz i ispis smjernica (R-28)
- COP-4.16 Tamna tema i veličina slova (R-29)

### [Ductura Copilot, Faza 5: konfiguracija ustanove na poslužitelju](../copilot-faze/FAZA-5-PLAN.md)

- COP-5.1 Provjera postojećeg stanja i zaključavanje ugovora
- COP-5.2 Model podataka konfiguracije
- COP-5.3 Objavljivanje paketa pravila
- COP-5.4 Potpis, hash i ključevi
- COP-5.5 Ruta za dohvat paketa i konfiguracije za studenta
- COP-5.6 Klijentska provjera, pohrana i rad bez mreže
- COP-5.7 Primjena konfiguracije u motoru i sučelju studenta
- COP-5.8 Rute za upis konfiguracije
- COP-5.9 Sučelje za administratora i nastavnika
- COP-5.10 Opcionalno zbirno bilježenje ruleId, RAZ-9
- COP-5.11 Sigurnost, zloupotreba i otpornost
- COP-5.12 Dokumentacija, staging provjera i priprema za pilot
- COP-5.13 Cijena i prodajna vrijednost fakultetu, Danielova odluka (R-07)
- COP-5.14 Sigurnost paketa izvan potpisa, opoziv i granice regexa (R-15)
- COP-5.15 Mjerenje kvalitete u produkciji (R-17)
- COP-5.16 AAI i ISVU veza, podaci zadatka ispred klasifikacije (R-20)
- COP-5.17 Plagijat i AI detekcija, zapisana granica (R-27)
- COP-5.18 Statistika za fakultet bez osobe (R-30)

### [Ductura Copilot, nove ideje 2026-12-28](../copilot-faze/NOVE-IDEJE.md)

Poglavlja: 1. Upute kolegija kao paket pravila; 2. Mod kratkih radova: esej, osvrt, podnesak, seminar; 3. Specijalistički i stručni rad kao vrsta; 4. Priprema obrane iz vlastitog rada; 5. Kontrola citata i literature u oba smjera; 6. Starost i vrsta izvora; 7. Brojevi u tekstu protiv tablica; 8. Etika istraživanja i privola; 9. Plan pisanja unatrag od roka; 10. Glosar i dosljednost pojmova; 11. Engleski sažetak i ključne riječi; 12. Pristupačnost dokumenta; 13. Slike, tablice i autorska prava; 14. Odgovor na mentorske komentare; 15. Izjava o korištenju AI-ja po pravilima kolegija; 16. Usporedba s oglednim radom fakulteta; 17. Statističko izvještavanje po području; 18. Jedinice, norme i oznake u tehnici; 19. Pravni podnesak i poslovni dokument; 20. Grupni rad bez ocjenjivanja doprinosa; 21. Provjera prije predaje u jednom prolazu; 22. Paket fakulteta koji radi offline; 23. Pravilo s citatom izvora; 24. Napredak kroz verzije bez nadzora.

### [Ductura Copilot, audit rupa u planovima Faza 1 do 5](../copilot-faze/RUPE-AUDIT.md)

Poglavlja: Sažetak; Visoka važnost; Srednja važnost; Niska važnost; Broj rupa po važnosti; Redoslijed zatvaranja.

### [Ductura Copilot, usporedba s alatima na internetu i GitHubu](../copilot-faze/USPOREDBA-INTERNET.md)

Poglavlja: 1. Kratki zakljucak; 2. Alati jedan po jedan; 3. Rupe kod nas prema njima; 4. Sto ne smijemo preuzeti; 5. Prijedlog redoslijeda.

### [Ductura Copilot, vrste studentskih i akademskih radova u Hrvatskoj](../copilot-faze/VRSTE-RADOVA-HR.md)

Poglavlja: 1. Kratki radovi na kolegiju; 2. Radovi koji završavaju studij; 3. Znanstveni i stručni radovi za objavu; 4. Praktični i projektni radovi; 5. Prikazni i umjetnički radovi; 6. Predložena WorkTypeId taksonomija u 2 razine; 7. Izvori.

### [Provjera Faze 1, 2026-12-28](../copilot-v1/PROVJERA-FAZE-1.md)


### [Ductura Copilot v1 — ugovor Faze 1 (#3688)](../copilot-v1/README.md)

Poglavlja: Zašto 2-razinska taksonomija (umjesto samo „6 disciplina”)?; Napomena o oznakama NN 3/2024; Faza 1 dovrsena 2026-12-28.

### [Ductura Copilot, zatvaranje propusta, dio A](../copilot-v1/ZATVARANJE-A.md)

Poglavlja: 1. Jedna taksonomija vrsta radova; 2. NN 3/2024 provjereno u službenom tekstu; 3. Nejasni Lekta prefiksi, zatvoreno 2026-12-29; 4. Validator, puna provjera sheme; 5. ISCED-F, languageId, svjetska arhitektura; Što ostaje.

### [Sidro anchor](../copilot-v1/anchor.md)


### [Mapa prefiksa Lekta paketa](../copilot-v1/taxonomy/lekta-prefiksi-mapa.md)


### [Ideje i prijedlozi](../ideje/README.md)


### [Podaci i izračuni u radu](../podaci-i-izracuni/README.md)

Poglavlja: Pravila; Prva verzija; Uvoz podataka; Dopune; Kasniji koraci; Uvjeti i otvorena pitanja.

## Prihvat po poslu

- Izabrani smjer ima podatke iz pilota koji ga opravdavaju i pisanu odluku prije izrade.

## Glavni rizici

- Ideje se počnu raditi prije pilota i pojedu vrijeme.
- Izvori se međusobno razlikuju; vrijedi zadnja izričita Danielova odluka.

## Otvoreno (odlučuje Daniel)

1. Koji smjerovi idu prvi poslije pilota.

## Izvori koje ovaj plan zamjenjuje

Nijedan: dokumenti iz popisa zadataka ostaju kao razrada. Brisanje nekoga od njih traži da se prije toga njegov sadržaj prenese ovamo.

## Ostaje na svom mjestu

Ovisno o kodu, prototipu ili drugom repozitoriju:

- `docs/plan/copilot-v1/discipline-pack.schema.json`: ostaje: ovise skripte i testovi.
- `docs/plan/copilot-v1/taxonomy/isced-f.json`: ostaje: ovise skripte i testovi.
- `docs/plan/copilot-v1/taxonomy/lekta-prefiksi-mapa.json`: ostaje: ovise skripte i testovi.
- `docs/plan/copilot-v1/taxonomy/nn-3-2024.json`: ostaje: ovise skripte i testovi.
- `docs/plan/copilot-v1/taxonomy/vrste-radova.json`: ostaje: ovise skripte i testovi.
- `docs/plan/podaci-i-izracuni/uzorak.html`: ostaje: odobreni prototip.
- `docs/plan/reprodukcija-i-editor/ISTODOBNO-PISANJE.md`: ostaje: kartice su u tijeku; poslije postaju popis zadataka područja 1 i 2.
- `docs/plan/ED-YJS-PLAN.md`: drugi repozitorij.
- `docs/nalazi/ip-1-istodobno-pisanje.md`: drugi repozitorij.
- `docs/nalazi/ip-6-dohvat-promjena.md`: drugi repozitorij.
- `docs/PLAN-PLATNO.md`: drugi repozitorij.

Paketi podataka Copilota (ovise skripte i testovi):

- `docs/plan/copilot-v1/examples/`: 7 datoteka
- `docs/plan/copilot-v1/examples/podrucja/`: 8 datoteka
- `docs/plan/copilot-v1/paketi/`: 43 datoteka
- `docs/plan/copilot-v1/tests/`: 2 datoteka
- `docs/plan/copilot-v1/tests/pad/`: 22 datoteka
