# Neodlučene ideje (nisu odluka ni zadatak)

Prilog planu [poslije-pilota.md](poslije-pilota.md). Prijenos cijelog teksta iz `copilot-faze/NOVE-IDEJE.md` i `copilot-faze/USPOREDBA-INTERNET.md` (promijenjene su samo razine naslova i relativne poveznice). Status stavki je onaj naveden u tekstu; redoslijed rada određuje [PLAN.md](../PLAN.md).

Sve u ovom prilogu je **neodlučeno**.

## Iz copilot-faze/NOVE-IDEJE.md

Rangirano po vrijednosti za studenta i fakultet. Sve deterministički, bez AI-ja, samo student, hrvatski fakulteti i vrste radova od eseja do doktorskog i podnesaka. Ideje nisu ponavljanje zadataka iz planova faza 1 do 5.

### 1. Upute kolegija kao paket pravila

- Što: Student učita ili fakultet objavi upute zadatka, Copilot ih pretvara u provjerljivu listu: opseg, poglavlja, citiranje, rok, prilozi.
- Zašto student i fakultet: Student ne promaši formalni zahtjev, fakultet dobije manje vraćenih radova zbog forme.
- Kako deterministički: Deterministički predložak polja i regex ekstrakcija brojeva i datuma iz uputa, student potvrđuje svako polje prije aktivacije, bez slobodnog tumačenja.
- Faza: 1 i 5
- Trud: M
- Rizik: Loše pročitane upute, zato potvrda studenta i prikaz izvornog retka uz svako pravilo.

### 2. Mod kratkih radova: esej, osvrt, podnesak, seminar

- Što: Zasebni profili za esej, kritički osvrt, stručni podnesak, izvještaj s prakse i kratki seminar, s vlastitom strukturom i opsegom.
- Zašto student i fakultet: Većina studentskih radova nije završni rad, fakultet pokriva svakodnevnu nastavu, ne samo diplomiranje.
- Kako deterministički: Vrsta rada bira paket očekivanih dijelova, pragova riječi i pravila, klasifikacija teme radi isto.
- Faza: 1 i 3
- Trud: M
- Rizik: Previše profila odjednom, krenuti s esejem i seminarom.

### 3. Specijalistički i stručni rad kao vrsta

- Što: Profil za specijalistički završni, stručni i projektni rad na veleučilištima, s naglaskom na primjenu, praksu i poslovni slučaj.
- Zašto student i fakultet: Veleučilišta i stručni studiji nisu kopija sveučilišnog diplomskog, prodaja izvan sveučilišta.
- Kako deterministički: Vrsta rada plus krovno područje, pravila o opisu organizacije, primjeni i mjerljivom rezultatu.
- Faza: 1 i 3
- Trud: S
- Rizik: Razlike među veleučilištima, pravila držati općima dok nema paketa ustanove.

### 4. Priprema obrane iz vlastitog rada

- Što: Deterministička pitanja za obranu složena iz naslova poglavlja, hipoteza, metode, tablica i zaključka, s vezom na mjesto u radu.
- Zašto student i fakultet: Student vježba obranu na svom tekstu, fakultet dobije bolje pripremljene obrane bez dodatnog mentorskog posla.
- Kako deterministički: Predlošci pitanja po vrsti poglavlja i metodologiji, popunjeni naslovima i pojmovima iz rada, bez generiranja odgovora.
- Faza: 4
- Trud: M
- Rizik: Pitanja mogu zvučati općenito, svako mora nositi sidro na konkretno poglavlje.

### 5. Kontrola citata i literature u oba smjera

- Što: Svaki citat u tekstu ima unos u literaturi i svaki unos je citiran, godina i autor se podudaraju, DOI i URL imaju ispravan oblik.
- Zašto student i fakultet: Najčešća formalna pogreška nestaje prije predaje, mentor ne troši vrijeme na popis literature.
- Kako deterministički: Regex i normalizacija prezimena i godina, usporedba skupova, provjera oblika DOI bez mrežnog poziva.
- Faza: 2 i 3
- Trud: M
- Rizik: Različiti stilovi citiranja, pravilo mora znati stil iz paketa fakulteta.

### 6. Starost i vrsta izvora

- Što: Upozorenje kad je literatura stara za temu koja traži svježe podatke ili kad prevladavaju mrežne stranice bez autora.
- Zašto student i fakultet: Student uči birati izvore, fakultet vidi kvalitetu literature prije ocjene.
- Kako deterministički: Godine iz popisa literature, prag po području, brojanje vrsta izvora po oznakama u unosu.
- Faza: 3
- Trud: S
- Rizik: Povijest i pravo smiju imati stare izvore, prag po području i vrsti rada.

### 7. Brojevi u tekstu protiv tablica

- Što: Isti broj u tekstu, tablici i sažetku mora biti jednak, postoci se zbrajaju, uzorak u metodi jednak uzorku u rezultatima.
- Zašto student i fakultet: Hvata pogreške koje mentor primijeti tek na obrani.
- Kako deterministički: Ekstrakcija brojeva s kontekstom i jedinicama, usporedba po oznakama, tolerancija zaokruživanja.
- Faza: 2 i 3
- Trud: L
- Rizik: Lažni alarmi na sličnim brojevima, prikazati oba mjesta i pustiti studenta da potvrdi.

### 8. Etika istraživanja i privola

- Što: Provjera ima li rad s ljudima privolu, anonimizaciju, odobrenje etičkog povjerenstva i opis pohrane podataka.
- Zašto student i fakultet: Fakultet smanjuje etičke propuste, student ne otkrije na kraju da mu fali odobrenje.
- Kako deterministički: Signali metodologije s ljudima aktiviraju listu, traže se ključne fraze u metodi i prilozima.
- Faza: 3
- Trud: S
- Rizik: Pravilo je podsjetnik, ne pravna ocjena, tako ga i napisati.

### 9. Plan pisanja unatrag od roka

- Što: Od roka predaje Copilot slaže datume za okvir, metodu, rezultate, doradu i provjeru, po vrsti rada i opsegu.
- Zašto student i fakultet: Student kreće na vrijeme, fakultet dobije manje kašnjenja i molbi za produljenje.
- Kako deterministički: Fiksni udjeli vremena po fazi i vrsti rada, kalendarski izračun, bez praćenja brzine tipkanja.
- Faza: 4
- Trud: S
- Rizik: Plan ne smije postati nadzor, samo studentov podsjetnik koji može mijenjati.

### 10. Glosar i dosljednost pojmova

- Što: Student definira ključne pojmove, Copilot javlja kad se isti pojam piše drugim nazivom ili kratica nije objašnjena.
- Zašto student i fakultet: Rad zvuči stručno i dosljedno, posebno u pravu, medicini i tehnici.
- Kako deterministički: Popis pojmova i kratica iz rada, traženje varijanti po korijenu riječi, prvo pojavljivanje kratice.
- Faza: 2 i 3
- Trud: M
- Rizik: Sinonimi su nekad namjerni, prigušivanje pravila po pojmu.

### 11. Engleski sažetak i ključne riječi

- Što: Provjera ima li sažetak na engleskom iste dijelove kao hrvatski, broj ključnih riječi i prijevod ključnih pojmova iz glosara.
- Zašto student i fakultet: Fakulteti traže engleski sažetak, student ga često napiše zadnji i loše.
- Kako deterministički: Usporedba duljine, broja rečenica i prisutnosti brojeva i pojmova, bez prevođenja umjesto studenta.
- Faza: 3
- Trud: S
- Rizik: Ne ocjenjivati kvalitetu prijevoda, samo potpunost.

### 12. Pristupačnost dokumenta

- Što: Naslovi u pravom redoslijedu, slike imaju opis, tablice imaju zaglavlje, boja nije jedini nositelj značenja.
- Zašto student i fakultet: Fakultet ispunjava pristupačnost, student s čitačem zaslona može čitati tuđe i svoje radove.
- Kako deterministički: Provjera strukture dokumenta i atributa slika i tablica, pravila bez sadržaja teksta.
- Faza: 2 i 4
- Trud: M
- Rizik: Ovisi o modelu dokumenta editora, za provjeru što editor sprema.

### 13. Slike, tablice i autorska prava

- Što: Svaka slika i tablica ima broj, naslov i izvor, tuđa slika ima naveden izvor i dopuštenje ili licencu.
- Zašto student i fakultet: Manje problema s preuzetim slikama, mentor vidi podrijetlo materijala.
- Kako deterministički: Brojanje objekata, traženje naslova i izvora uz objekt, lista za potvrdu podrijetla.
- Faza: 2 i 3
- Trud: M
- Rizik: Vlastite slike ne trebaju izvor, student označava podrijetlo.

### 14. Odgovor na mentorske komentare

- Što: Kad mentor ostavi komentare, Copilot slaže listu dorada po poglavljima i provjerava je li svaki komentar dobio izmjenu ili odgovor.
- Zašto student i fakultet: Dorada postaje vidljiva i potpuna, mentor ne ponavlja iste primjedbe.
- Kako deterministički: Komentari se vežu na sidra, status se mijenja kad se tekst na sidru promijeni ili student napiše odgovor.
- Faza: 4 i 5
- Trud: L
- Rizik: Diranje u mentorski tok traži odluku Daniela i provjeru pravila proizvoda.

### 15. Izjava o korištenju AI-ja po pravilima kolegija

- Što: Copilot pomaže studentu ispuniti deklaraciju prema razini AI-ja dopuštenoj na kolegiju, bez procjene je li AI korišten.
- Zašto student i fakultet: Fakultet dobije uredne deklaracije, student zna što smije prijaviti i kako.
- Kako deterministički: Predložak deklaracije po razini 0 do 3, student sam bira i upisuje, Copilot provjerava potpunost polja.
- Faza: 4 i 5
- Trud: S
- Rizik: Ne smije zvučati kao provjera istinitosti deklaracije.

### 16. Usporedba s oglednim radom fakulteta

- Što: Studentov rad uspoređuje se s oglednim radom ustanove po strukturi, opsegu poglavlja i obveznim dijelovima.
- Zašto student i fakultet: Student vidi kako izgleda dobar rad na svom fakultetu, fakultet standardizira očekivanja.
- Kako deterministički: Usporedba naslova, redoslijeda i udjela riječi po poglavlju, bez kopiranja sadržaja oglednog rada.
- Faza: 3 i 5
- Trud: M
- Rizik: Ogledni rad mora dati fakultet, bez njega funkcija miruje.

### 17. Statističko izvještavanje po području

- Što: Provjera ima li rezultat test, vrijednost, stupnjeve slobode, p vrijednost i veličinu učinka, po obliku područja.
- Zašto student i fakultet: Psihologija, medicina i ekonomija dobivaju uredne rezultate, manje vraćanja na doradu.
- Kako deterministički: Regex obrasci statističkih zapisa po paketu područja, lista nedostajućih dijelova.
- Faza: 3
- Trud: M
- Rizik: Obrasci se razlikuju po časopisu i fakultetu, paket mora nositi stil.

### 18. Jedinice, norme i oznake u tehnici

- Što: SI jedinice, razmak između broja i jedinice, norme navedene s oznakom i godinom, simboli definirani u popisu oznaka.
- Zašto student i fakultet: Tehnički fakulteti dobivaju uredne proračune, student izbjegava sitne bodovne gubitke.
- Kako deterministički: Popis jedinica i normi po području, provjera oblika i prvog definiranja simbola.
- Faza: 3
- Trud: M
- Rizik: Popis simbola editor mora znati prepoznati, inače samo podsjetnik.

### 19. Pravni podnesak i poslovni dokument

- Što: Profili za pravni podnesak, poslovni plan, projektni prijedlog i izvještaj, s obveznim dijelovima i formalnim elementima.
- Zašto student i fakultet: Ductura izlazi iz seminarskog rada u stručnu praksu, novi kupci izvan fakulteta.
- Kako deterministički: Vrsta dokumenta bira strukturu i formalna pravila, sadržaj ostaje studentov.
- Faza: 3
- Trud: M
- Rizik: Pravni sadržaj ne smije se ocjenjivati, samo forma i potpunost.

### 20. Grupni rad bez ocjenjivanja doprinosa

- Što: Lista dijelova grupnog rada, tko je preuzeo koji dio i je li svaki dio spojen u cjelinu, bez postotka doprinosa.
- Zašto student i fakultet: Grupe završavaju cjelovit rad, nastavnik vidi strukturu, ne rangira studente.
- Kako deterministički: Popis dijelova i statusa koji grupa sama vodi, provjera spojeva i ujednačenog citiranja.
- Faza: 4
- Trud: M
- Rizik: Ne smije postati nadzor pojedinca, status vodi grupa.

### 21. Provjera prije predaje u jednom prolazu

- Što: Završna lista prije predaje: forma, literatura, prilozi, izjave, naziv datoteke, opseg, sažetak, ključne riječi.
- Zašto student i fakultet: Student predaje mirno, referada vraća manje radova.
- Kako deterministički: Sva aktivna pravila faze pred_predaju u jednoj listi s vezama na mjesta u radu.
- Faza: 4
- Trud: S
- Rizik: Lista ne smije blokirati predaju bez odluke fakulteta.

### 22. Paket fakulteta koji radi offline

- Što: Student jednom preuzme paket svog fakulteta i kolegija, Copilot radi bez mreže s istom verzijom do kraja semestra.
- Zašto student i fakultet: Radi u domu, vlaku i na terenu, fakultet zna koju verziju pravila student ima.
- Kako deterministički: Potpisani paket s rokom, lokalna pohrana, prikaz verzije uz svaku karticu.
- Faza: 5
- Trud: M
- Rizik: Zastarjela pravila, rok valjanosti i jasna oznaka verzije.

### 23. Pravilo s citatom izvora

- Što: Svako pravilo fakulteta nosi citat iz pravilnika ili uputa i poveznicu na izvor, student vidi odakle pravilo dolazi.
- Zašto student i fakultet: Povjerenje u smjernice, fakultet brani pravila jer su njegova.
- Kako deterministički: Polja izvora u paketu, validator traži izvor za pravila ustanove.
- Faza: 1 i 5
- Trud: S
- Rizik: Izvori se mijenjaju, provjera poveznica u održavanju paketa.

### 24. Napredak kroz verzije bez nadzora

- Što: Student vidi vlastiti napredak po poglavljima kroz verzije, što je dovršeno i što je ostalo, bez usporedbe s drugima.
- Zašto student i fakultet: Motivacija i planiranje, fakultet ne dobiva podatke o studentu.
- Kako deterministički: Usporedba strukture i opsega poglavlja među verzijama koje student već ima u Ducturi.
- Faza: 4
- Trud: M
- Rizik: Ne prikazivati brzinu ni vrijeme pisanja, samo dovršenost dijelova.

## Iz copilot-faze/USPOREDBA-INTERNET.md

Datum provjere: 28. 12. 2026.
Opseg: deterministicki akademski pomocnik bez AI, usporeden s linterima, akademskim asistentima, platformama za pisanje i GitHub projektima.
Napomena o izvorima: cijene i funkcije preuzete su iz izvora navedenih uz svaki alat. Dio cijena dolazi iz sekundarnih pregleda koji navode datum provjere na sluzbenim stranicama, pa ih prije poslovne odluke treba ponovno provjeriti kod prodavatelja. Gdje licenca ili cijena nije nadena u pronadenom izvoru, to pise izricito.

### 1. Kratki zakljucak

Nijedan pronadeni alat ne radi tocno ono sto planira Ductura Copilot: deterministicke smjernice po hrvatskom znanstvenom podrucju i polju, metodologiji, vrsti rada i fazi pisanja, lokalno u pregledniku, bez AI, s objasnjenjem svake kartice i bez postotka ili ocjene.

Najblizi su u dijelovima:
- Vale i textlint: deterministicka pravila kao datoteke, paketi i presetovi.
- EQUATOR, PRISMA i STROBE: kontrolne liste po metodologiji.
- Academic Phrasebank: funkcije poglavlja i akademske fraze po dijelu rada.
- Cadmus i Turnitin Clarity: pisanje unutar platforme, upute uz zadatak, proces i povratna informacija.
- Thesis Desk i ThesisForge na GitHubu: struktura disertacije, validacijska pravila, matrica uskladenosti i provjera citata.
- Zotero: izvori, citiranje i bibliografija kao zaseban sloj.
- Paperpal, Writefull, Grammarly, Scribbr i LanguageTool Premium: jaki u jeziku i zavrsnoj provjeri, ali AI ili ljudska usluga, engleski u sredistu i tekst ide na server.

Ductura je u planu bolja u hrvatskom kontekstu, pokrivenosti fakulteta, privatnosti i objasnjivosti. Slabija je u zrelosti, jezicnoj kvaliteti za engleski, bazama izvora, integracijama, broju korisnika i dokazu da pravila rade na stvarnim radovima.

### 2. Alati jedan po jedan

#### 2.1 Vale

Izvor: https://github.com/vale-cli/vale

- Sto radi: markup-aware linter za prozu. Pravila su YAML datoteke u stilskim paketima, na primjer Microsoft i Google stil. Parsira Markdown, AsciiDoc, reStructuredText i HTML, pravilo moze ciljati naslove, liste i celije tablice, a kod, URL i ogradeni blokovi preskacu se prije pravila. Radi offline, bez racuna i bez slanja teksta.
- Deterministicki ili AI: deterministicki. Nema vlastita misljenja, provodi tvoj stil.
- Cijena ili licenca: u pronadenom izvoru cijena nije navedena. Instalacija je besplatna kroz brew, choco, winget, snap, pacman, apt i Docker. Licencu u pronadenom isjecku nisam potvrdio, za provjeru u repozitoriju prije ugradnje koda.
- Sto preuzeti: pravila kao citljive datoteke, paketi po podrucju, opsezi pravila po elementu dokumenta, preskakanje koda, citata i literature, vokabular dopustenih pojmova, razine upozorenja, popravak vezan uz pravilo gdje je siguran, rad offline.
- Sto ne preuzeti: engleske stilske pakete kao sadrzaj za hrvatske radove, CLI iskustvo za studenta, pravila samo na razini recenice.
- Ductura bolja ili slabija: bolja u strukturi rada, disciplini, metodologiji, vrsti rada i hrvatskim izvorima. Slabija jer Vale vec ima zreo motor, pakete, editore i CI uporabu, a Ductura tek planira motor.

#### 2.2 textlint

Izvori: https://github.com/textlint/textlint/wiki/Collection-of-textlint-rule i https://github.com/topics/textlint

- Sto radi: pluggable linter za prirodni jezik u JavaScript i TypeScript svijetu. Pravila i presetovi po jeziku i namjeni. Pronaden je i preset za japanske inzenjerske akademske radove s pravilima za SI jedinice, sinonime i interpunkciju, na adresi iz rezultata pretrage za kn1cht preset.
- Deterministicki ili AI: jezgra i vecina pravila deterministicki. Pojedina pravila mogu zvati vanjske servise, to se kod nas mora zabraniti validatorom.
- Cijena ili licenca: preset za japanske inzenjerske radove u rezultatu nosi MIT licencu. Za sam textlint licencu u pronadenim isjeccima nisam potvrdio.
- Sto preuzeti: preset kao jedinica isporuke, svako pravilo zasebno testirljivo, filter pravila koja iskljucuju blokove, pravilo za SI jedinice kao uzor za tehnicke pakete, zbirka pravila kao katalog.
- Sto ne preuzeti: ovisnost o npm ekosustavu u studentskom pregledniku bez provjere velicine, japanska i engleska pravila kao sadrzaj, pravila koja zovu vanjski API.
- Ductura bolja ili slabija: bolja u akademskoj strukturi i hrvatskoj taksonomiji. Slabija u broju gotovih pravila i zrelosti ekosustava.

#### 2.3 LanguageTool

Izvori: https://www.gappsy.com/tools/languagetool/ i https://www.exploreai.directory/open-source-alternatives/languagetool

- Sto radi: provjera pravopisa, gramatike, interpunkcije i stila u vise od 30 jezika i dijalekata. Jezgra je otvorenog koda i moze se vrtjeti kao vlastiti server. Premium dodaje vise provjera, dulji tekst, timske rjecnike i AI preformuliranje.
- Deterministicki ili AI: mijesano. Otvorena jezgra je pravila i rjecnici. Hosted Premium ima AI pravila i AI preformuliranje koja nisu u otvorenoj jezgri.
- Cijena ili licenca: jezgra LGPL 2.1 ili kasnija. Premium u izvorima 19,90 EUR mjesecno ili 59,89 EUR godisnje, americke cijene 24,90 USD mjesecno i 69,90 USD godisnje. Cijene su iz sekundarnih pregleda iz prosinca 2026.
- Sto preuzeti: ideju otvorene jezgre i placenog sloja, vlastiti server kao opciju privatnosti, osobni i timski rjecnik, jasnu granicu sto je pravilo a sto AI.
- Sto ne preuzeti: LGPL kod u Ducturu bez pravne provjere, jer Ductura pravilo je samo permisivne licence. Ne preuzeti AI preformuliranje. Ne oslanjati se na hrvatsku pokrivenost bez testa, u izvorima hrvatski nije istaknut medu jakim jezicima.
- Ductura bolja ili slabija: bolja u strukturi rada i disciplini. Slabija u gramatici i pravopisu za velike jezike, posebno engleski i njemacki. Za hrvatski jezik Lekta je nas sloj, LanguageTool nije zamjena.

#### 2.4 Academic Phrasebank

Izvori: https://elminogroup.org/media/books/files/academic-phrasebank-navigable-pdf-2023-5nbsped-9781315166148.pdf i https://enter.scholay.com/en/news/08cd4a0effbc7352b8ee126ebebaef0b/

- Sto radi: resurs Sveucilista u Manchesteru. Fraze akademskog engleskog slozene po glavnim dijelovima rada i po komunikacijskim funkcijama. Dijelovi: uvod, literatura, metode, rezultati, rasprava, zakljucak. Funkcije: oprez, kritika, klasifikacija, usporedba, definiranje, trendovi, kolicine, uzrocnost, primjeri, prijelazi.
- Deterministicki ili AI: ni jedno ni drugo, staticki referentni resurs. Ne prati sto student pise.
- Cijena ili licenca: web resurs i PDF izdanje, u izvoru pise autorsko pravo Sveucilista u Manchesteru 2023. Sadrzaj se ne smije kopirati u pakete bez dopustenja.
- Sto preuzeti: taksonomiju funkcija poglavlja, podnaslove kao kontrolnu listu sto poglavlje mora postici, oprez u tvrdnjama kao zasebnu vrstu smjernice, primjere formulacija napisane izvorno na hrvatskom.
- Sto ne preuzeti: engleske fraze kao gotove recenice za umetanje, kopiranje teksta, poticanje da student lijepi fraze bez razumijevanja.
- Ductura bolja ili slabija: bolja jer kartica dolazi uz konkretno poglavlje i okidac u radu. Slabija jer Phrasebank ima dokazanu uporabu i korpus od 100 poslijediplomskih disertacija u Manchesteru, a nasi primjeri tek nastaju.

#### 2.5 EQUATOR, PRISMA 2020 i STROBE

Izvor: https://www.cannabishub.eu/api/v1/assets/91ba1d5c-462b-4dcb-a2ab-a757a7e06eb5

- Sto radi: EQUATOR okuplja smjernice za izvjestavanje istrazivanja. STROBE lista za opservacijske studije trazi dizajn u naslovu i sazetku, pozadinu, ciljeve i hipoteze, postavke, kriterije ukljucenja, varijable, velicinu uzorka, statisticke metode, broj sudionika po fazama i dijagram toka. Uz svaku stavku upisuje se gdje je u radu opisana ili razlog zasto nije.
- Deterministicki ili AI: deterministicka kontrolna lista. Covjek ili softver provjerava postoji li stavka i gdje.
- Cijena ili licenca: u pronadenom izvoru STROBE lista je pod Creative Commons Attribution licencom. Za PRISMA u ovom pregledu nisam otvorio zaseban izvor, pa uvjete uporabe treba provjeriti prije preuzimanja stavki doslovno.
- Sto preuzeti: stavku s mjestom u radu, razlog neizvjestavanja kao valjan odgovor, dijagram toka sudionika ili izvora, listu po metodologiji a ne po disciplini, citiranje smjernice u metodi.
- Sto ne preuzeti: biomedicinske stavke u drustvene i tehnicke pakete, duge liste odjednom studentu, zahtjev da svaka stavka mora postojati bez obzira na vrstu rada.
- Ductura bolja ili slabija: bolja jer listu moze prikazati tiho uz poglavlje i povezati s okidacem. Slabija jer EQUATOR liste imaju medunarodni konsenzus i citiranost, nase metodoloske liste tek treba graditi i provjeriti s nastavnicima.

#### 2.6 Turnitin Clarity

Izvori: https://guides.turnitin.com/hc/en-us/articles/37195716344205-Introduction-to-the-Clarity-Assignment i https://guides.turnitin.com/hc/en-us/articles/36917529868429-AI-Tools-with-Turnitin-Clarity

- Sto radi: prostor za pisanje unutar Turnitina. Student pise od eseja do refleksije, upute zadatka su uz tekst, nastavnik nakon predaje dobiva Writing Report s vremenskom crtom procesa, signalima i aktivnosti AI chata. Opcionalni AI asistent, gramaticka provjera i provjera citata po stilu koji nastavnik odabere. Povezani visedijelni zadaci kao kontrolne tocke.
- Deterministicki ili AI: mijesano. Proces i verzije su evidencija. Pomoc studentu je AI chat, AI gramatika i provjera citata. Uz to postoje Similarity i AI Writing izvjestaji ovisno o licenci.
- Cijena ili licenca: placeni dodatak uz Turnitin Feedback Studio, licencira se ustanovi. Javna cijena u izvorima nije navedena.
- Sto preuzeti: upute zadatka uz tekst, visedijelne kontrolne tocke, razine pomoci koje nastavnik ukljucuje po zadatku, slozenost odgovora po razini studenta kao ideju za ton smjernice, provjeru citata po odabranom stilu.
- Sto ne preuzeti: AI chat koji pise prijedloge recenica, AI postotak, signale kao sumnju, nadzor procesa kao svrhu Copilota. Copilot ostaje studentov alat.
- Ductura bolja ili slabija: bolja u deterministickoj pomoci bez AI, hrvatskim pravilima i privatnosti lokalnog racunanja. Slabija u prodaji ustanovama, LMS integracijama, bazama slicnosti i zrelosti editora.

#### 2.7 Cadmus

Izvori: https://cadmus.io/product/marking-feedback/ i https://support.cadmus.io/students/group-assessments-quick-start-guide i https://support.cadmus.io/teachers/providing-draft-feedback

- Sto radi: platforma za ocjenjivanje od stvaranja zadatka do analize. Scaffolded pisanje s predloscima po disciplini i modulima akademskih vjestina, draft kontrolne tocke s povratnom informacijom prije konacne predaje, grupni rad s poveljom, plocom zadataka, zajednickim pisanjem, komentarima, vrsnjackom i samoprocjenom, rubrike, moderacija i analitika procesa.
- Deterministicki ili AI: mijesano. Struktura, predlosci, rubrike i tijek su deterministicki. Ocjenjivanje ima AI modele prilagodljive standardima ustanove.
- Cijena ili licenca: javna cijena u pronadenim izvorima nije navedena, prodaje se ustanovama.
- Sto preuzeti: predlozak po disciplini kao pocetna struktura, draft kontrolne tocke, grupna povelja i ploca zadataka za grupne radove, educative nudges uz poglavlje, povratna informacija prije konacne predaje.
- Sto ne preuzeti: AI ocjenjivanje, analitiku angazmana kao ocjenu studenta, cijelu platformu za ocjenjivanje u Copilot opseg.
- Ductura bolja ili slabija: bolja u hrvatskim fakultetskim pravilima i deterministickim smjernicama. Slabija u grupnom radu, rubrikama u uporabi, moderaciji i dokazanoj prodaji sveucilistima.

#### 2.8 Scribbr

Izvori: https://techpilot.ai/tools/scribbr/ i https://kinescope.com/edtech-map/scribbr

- Sto radi: besplatni generator citata, gramaticka provjera, AI detektor i parafraziranje, placena provjera plagijata po dokumentu i ljudska lektura i uredjivanje s pracenim promjenama. Dodaci: provjera strukture, jasnoce, formatiranje i uredjivanje citata.
- Deterministicki ili AI: mijesano. Generator citata je deterministicko formatiranje iz metapodataka. Detektor, parafraziranje i AI lektor su AI. Lektura je ljudska usluga.
- Cijena ili licenca: provjera plagijata 19,95 USD do 7.499 rijeci, 29,95 USD do 49.999, 39,95 USD iznad. Ljudska lektura od 0,017 USD po rijeci za 7 dana u izvoru. Cijene provjerene u izvorima u listopadu i studenome 2026.
- Sto preuzeti: besplatni sloj koji dovodi studenta, generator citata iz DOI, ISBN i URL, provjeru strukture i jasnoce kao zasebne kartice, pracene promjene kao nacin prikaza prijedloga.
- Sto ne preuzeti: AI detektor, parafraziranje, ljudsku lekturu kao proizvod, slanje cijelog rada vanjskoj usluzi kao zadani tijek.
- Ductura bolja ili slabija: bolja u pisanju unutar sustava fakulteta i hrvatskim pravilima. Slabija u prometu, bazi znanja, citatnim stilovima i prepoznatljivosti kod studenata.

#### 2.9 Paperpal

Izvor: https://medaiverdict.com/tools/paperpal

- Sto radi: akademski asistent u Wordu, Google Docs i Overleafu. Gramatika i dosljednost, parafraziranje, prijevod, provjera plagijata i AI teksta, provjera referenci, generator citata s vise od 10.000 stilova, journal fit i provjere prije slanja u casopis, pitanja nad bazom radova i razgovor s PDF datotekama.
- Deterministicki ili AI: AI u sredistu. Dio provjera referenci i dosljednosti moze biti pravilan, ali proizvod se prodaje kao AI asistent.
- Cijena ili licenca: besplatno 200 gramatickih ispravaka mjesecno. Prime 12 USD mjesecno uz godisnje placanje ili 25 USD mjesecno. Pro 29 USD mjesecno uz godisnje placanje ili 59 USD mjesecno. Izvor navodi provjeru 5. 11. 2026.
- Sto preuzeti: provjeru referenci kao zasebnu karticu, dosljednost pojmova i jedinica kroz dokument, provjeru prije predaje kao zavrsni prolaz, rad tamo gdje student vec pise kao opomenu da editor mora biti dobar.
- Sto ne preuzeti: parafraziranje, AI detektor, razgovor s radovima, journal fit za studentske radove, slanje teksta na server.
- Ductura bolja ili slabija: bolja u fakultetskim pravilima i privatnosti. Slabija u engleskoj akademskoj gramatici, bazama radova i integracijama s Wordom i Overleafom.

#### 2.10 Writefull

Izvor: https://the64th.com/what-is-writefull/

- Sto radi: pomoc za akademski engleski u Wordu, Overleafu i webu. Jezikna provjera, parafraziranje, sazimanje, naslov i sazetak, LaTeX pomoc za tablice, jednadzbe i greske.
- Deterministicki ili AI: AI modeli, ukljucujuci GPT opcije u izvorima. Engleski je jezik modela.
- Cijena ili licenca: besplatno s dnevnom kvotom. Premium 21 USD mjesecno, 51 USD tromjesecno, 150 USD godisnje. Cijene u izvoru provjerene 25. 12. 2026.
- Sto preuzeti: pomoc unutar LaTeX i tehnickog pisanja, provjeru naslova i sazetka kao zasebne kartice, blokiranje prijedloga koje student ne zeli vise vidjeti, sto je slicno nasem prigusivanju pravila.
- Sto ne preuzeti: generiranje naslova i sazetka, parafraziranje, engleski model za hrvatski tekst.
- Ductura bolja ili slabija: bolja u hrvatskom i strukturi rada. Slabija u engleskom akademskom jeziku i LaTeX iskustvu.

#### 2.11 Grammarly

Izvor: https://the64th.com/grammarly/

- Sto radi: provjera pravopisa, gramatike i tona, prepisivanje recenica, AI generiranje iz upita, provjera plagijata i AI teksta u placenom planu, stilski vodic i timske funkcije.
- Deterministicki ili AI: AI usluga. Dio osnovnih provjera moze biti pravilan, proizvod je AI asistent.
- Cijena ili licenca: besplatno s 100 AI upita mjesecno. Pro 144 USD godisnje po clanu, 30 USD mjesecno, 60 USD tromjesecno. Enterprise po ponudi. Izvor navodi provjeru 5. 11. 2026.
- Sto preuzeti: prisutnost tamo gdje se pise, stilski vodic ustanove kao konfiguraciju, trenutnu i tihu povratnu informaciju, jasne granice besplatnog i placenog sloja kao poslovni uzor.
- Sto ne preuzeti: prepisivanje, generiranje, ton kao ocjenu, AI detektor, slanje teksta van.
- Ductura bolja ili slabija: bolja u akademskoj strukturi i hrvatskom kontekstu. Slabija u distribuciji, jezicnoj kvaliteti za engleski i navici korisnika.

#### 2.12 Zotero

Izvori: https://www.gappsy.com/tools/zotero/ i https://www.exploreai.directory/open-source-alternatives/zotero

- Sto radi: upravljanje izvorima. Prikupljanje iz preglednika, knjiznica, PDF biljeske, citiranje u Wordu, LibreOfficeu i Google Docs, vise od 9.000 citatnih stilova u jednom izvoru i vise od 10.000 u drugom, izvoz BibTeX, RIS i CSL JSON.
- Deterministicki ili AI: deterministicki. Metapodaci, stilovi i formatiranje.
- Cijena ili licenca: besplatan i otvorenog koda, AGPL 3.0. Sinkronizacija 300 MB besplatno, placena pohrana od 20 USD godisnje za 2 GB u izvoru.
- Sto preuzeti: uvoz i izvoz BibTeX, RIS i CSL JSON, provjeru da svaki citat u tekstu ima izvor u popisu i obrnuto, DOI i ISBN kao kljuc provjere, otvoren izvoz bez zakljucavanja studenta.
- Sto ne preuzeti: AGPL kod u Ducturu bez pravne provjere, gradnju pune knjiznice izvora u Copilotu, sinkronizaciju PDF datoteka kao obvezu.
- Ductura bolja ili slabija: bolja jer citat moze provjeriti uz poglavlje i pravilo fakulteta. Slabija u knjiznici izvora, stilovima i navici istrazivaca.

#### 2.13 GitHub projekti

##### Thesis Desk

Izvor: https://dev.to/ahmedawe2026svg/building-thesis-desk-a-free-zero-dependency-web-app-to-organize-a-phd-dissertation-3j5d

- Sto radi: besplatna web aplikacija bez ovisnosti za doktorsku disertaciju. Kostur 7 dijelova i 48 odjeljaka, pracenje napretka, vise od 25 validacijskih pravila, dnevnik literature kao strukturirane kartice, APA 7 popis, provjera referenci preko Crossref i OpenAlex ukljucujuci povucene radove, matrica uskladenosti ciljeva, pitanja, hipoteza, metoda i nalaza.
- Deterministicki ili AI: vecinom deterministicki i lokalno u pregledniku. Auto-generator iz OpenAlexa sklapa nacrt literature i autor ga oznacava kao pomoc za nacrt, to kod nas ne ide.
- Cijena ili licenca: MIT u izvoru, besplatno.
- Sto preuzeti: matricu uskladenosti kao međupoglavnu provjeru, karticu studije za literaturu, provjeru postojanja i povlacenja citiranog rada, kostur po vrsti rada, rad bez servera.
- Sto ne preuzeti: auto-generator nacrta, samo APA 7, samo doktorska razina.
- Ductura bolja ili slabija: bolja u vise vrsta radova i hrvatskim fakultetima. Slabija jer Thesis Desk vec ima radecu aplikaciju i provjeru referenci, mi imamo plan.

##### ThesisForge

Izvor: http://github.com:443/abhiverse01/thesisforge-app

- Sto radi: generator LaTeX teze u pregledniku, 5 predlozaka za preddiplomski, diplomski, doktorski, istrazivacki izvjestaj i konferencijski rad, carobnjak u 6 koraka, Monaco editor, BibTeX upravitelj, graf citata.
- Deterministicki ili AI: autor pise AI panel, ali opisane provjere su algoritmi u Web Workeru: 23 provjere strukture, argumenta, citata, jezika i stila, pasiv, prijelazi, akronimi, TF-IDF kljucne rijeci, deduplikacija referenci.
- Cijena ili licenca: besplatno u pregledniku prema opisu. Licenca u pronadenom isjecku nije potvrdena.
- Sto preuzeti: predlozak po vrsti rada, akronim definiran pri prvom pojavljivanju, graf citata u tekstu prema popisu, deduplikaciju referenci, kljucne rijeci usporedene s tekstom, worker s debounceom.
- Sto ne preuzeti: generiranje cijele teze, ocjenu potpunosti kao postotak, LaTeX kao jedini izlaz.
- Ductura bolja ili slabija: bolja u hrvatskom i fakultetskim pravilima. Slabija u tehnickom i LaTeX dijelu i gotovom proizvodu.

##### Ostali GitHub tragovi

Izvori: https://github.com/agustinohalim/academic-writing-skills i https://github.com/writing-resources/awesome-scientific-writing i https://pypi.org/project/alcyone-prose-lint/0.1.2/

- academic-writing-skills: Claude Code dodatak s deterministickim provjerama referenci preko Crossref i OpenAlex, povucenih radova, ponovnog racunanja p vrijednosti i audita teze kao lanca problem, cilj, zakljucak i citati prema popisu. AI dio ne preuzimamo, deterministicke provjere jesu uzor.
- awesome-scientific-writing: popis alata, medu njima LanguageCheck za LaTeX, proselint, textidote, write-good, Vale i textlint. Koristan kao katalog, ne kao dokaz kvalitete.
- alcyone-prose-lint: deterministicki CLI bez ovisnosti za Markdown i LaTeX, hvata placeholdere TODO i TBD i pomak brojcanih vrijednosti prema osnovnoj verziji. Uzor za provjeru da se broj u doradi nije tiho promijenio.

### 3. Rupe kod nas prema njima

| Rupa | Tko to vec ima | Prijedlog za Ductura Copilot | Faza |
|---|---|---|---|
| Vrsta rada nije puna dimenzija, fale specijalisticki, esej, podnesak, seminarski kratki, zavrsni, diplomski, doktorski | ThesisForge predlosci, Cadmus formati, Scribbr razine | WorkTypeId prosiriti na esej, seminar, podnesak, specijalisticki, zavrsni, diplomski, doktorski, ostalo. Svaki paket pravila i ocekivana poglavlja po vrsti. Kratki rad ne dobiva pravila disertacije. | 1 i 3 |
| Provjera postojanja citiranog rada i povlacenja | Thesis Desk, academic-writing-skills | Kartica provjere izvora preko DOI, Crossref i OpenAlex tek uz pristanak i mrezu, ili lokalno samo oblik DOI i veza citat popis. Bez mreze u Fazama 1 do 4 ostaje oblik i dosljednost. | 3 i 5 |
| Matrica uskladenosti cilj pitanje hipoteza metoda nalaz zakljucak | Thesis Desk | Međupoglavna provjera kao tablica u kartici, svaki redak skok na mjesto u radu. | 2 i 3 |
| Akronimi, pojmovi i jedinice kroz dokument | ThesisForge, Vale vokabular, Paperpal dosljednost | Pravila consistency za akronim pri prvom pojavljivanju, pojam, jedinicu i oznaku tablice i slike. | 2 i 3 |
| Graf citata i deduplikacija referenci | ThesisForge, Zotero | Citat bez popisa, popis bez citata, dupli izvor, isti DOI dva puta. Izvoz BibTeX i CSL JSON. | 3 i 4 |
| Funkcije poglavlja i oprez u tvrdnjama | Academic Phrasebank | Hrvatski primjeri formulacija po funkciji, bez kopiranja engleskih fraza, kartica opreza kad tvrdnja nema izvor ili ogranicenje. | 3 |
| Metodoloska lista sa mjestom u radu i razlogom neizvjestavanja | EQUATOR, STROBE, PRISMA | Svaka stavka liste ima stanje nadeno, nije nadeno, ne primjenjuje se, s razlogom studenta lokalno. | 3 i 4 |
| Draft kontrolne tocke i grupni rad | Cadmus, Clarity visedijelni zadaci | Copilot kartice po kontrolnoj tocki zadatka i grupna povelja izvan Copilota, Copilot samo smjernice po dijelu koji student pise. | 4 i 5 |
| Upute zadatka i rubrika uz tekst | Clarity, Cadmus | Smjernica smije citirati uputu zadatka i kriterij rubrike koji je studentu vec vidljiv, bez ocjene i bez predvidanja ocjene. | 4 i 5 |
| Engleski jezik i LaTeX | Writefull, Paperpal, Grammarly | Ne graditi engleski model. Za rad na engleskom Copilot daje strukturu i disciplinu, jezik ostaje Lekti i postojecim provjerama. LaTeX pravila samo oblik, formule i jedinice. | 3 |
| Besplatni sloj i navika studenta | Scribbr, Grammarly, Zotero | Besplatna provjera strukture izvan fakulteta kao ulaz, bez slanja teksta, s jasnom granicom prema placenom fakultetskom sustavu. Odluka Daniela, ne tehnicka pretpostavka. | poslovna odluka |
| Dokaz kvalitete na stvarnim radovima | svi zreli alati | Pilot mjerenje s nastavnicima, lazni alarmi, prihvacene i prigusene kartice bez teksta rada, objava rezultata po disciplini. | pilot |
| Pristupacnost i mobitel kao dokaz, ne plan | Grammarly i Cadmus u uporabi | Test s citacem zaslona i studentima na mobitelu prije pilota, ne samo provjera sirine. | 4 |
| Pravila ustanove kao stilski vodic | Vale paketi, Grammarly stilski vodic, Clarity postavke nastavnika | Fakultet bira paket, iskljucuje pravilo i dodaje pojam u vokabular. Slobodno pisanje pravila u sucelju tek kasnije uz validator. | 5 |

### 4. Sto ne smijemo preuzeti

- AI detektor i AI postotak.
- Parafraziranje i prepisivanje recenica umjesto studenta.
- Generiranje naslova, sazetka, poglavlja ili cijele teze.
- Ocjenu potpunosti ili kvalitete kao postotak.
- Analitiku angazmana, brzine tipkanja i pauza kao pomoc.
- Kopiranje Phrasebank, PRISMA ili fakultetskih tekstova bez dopustenja.
- LGPL i AGPL kod u proizvod bez pravne provjere i Danielove odluke.
- Slanje teksta rada vanjskom servisu kao zadani tijek.

### 5. Prijedlog redoslijeda

1. Faza 1: WorkTypeId sa svim vrstama radova, ukljucujuci esej, podnesak i specijalisticki, mapa fakulteta, validator.
2. Faza 2: matrica uskladenosti, consistency pravila, graf citata kao podaci, deterministicki izlaz.
3. Faza 3: paketi po podrucju i pilot polju, funkcije poglavlja na hrvatskom, metodoloske liste sa stanjem stavke.
4. Faza 4: kartice uz uputu zadatka, kontrolne tocke, mobitel i pristupacnost s pravim studentima.
5. Faza 5: konfiguracija ustanove, vokabular pojmova, provjera izvora preko DOI uz pristanak, sinkronizacija odabira ako Daniel odluci.
6. Pilot: mjerenje laznim alarmima i korisnoscu po disciplini prije sirenja na sva polja.
