# Studio: plan i AI za crteže

Prilog planu [poslije-pilota.md](poslije-pilota.md). Prijenos cijelog teksta iz `STUDIO-PLAN.md` i `STUDIO-AI-CRTEZI.md` (promijenjene su samo razine naslova i relativne poveznice). Status stavki je onaj naveden u tekstu; redoslijed rada određuje [PLAN.md](../PLAN.md).

## Iz STUDIO-PLAN.md

- Datum: 21. 12. 2026.
- Status: vlasnik je 21. 12. 2026. odobrio početak faze 1 („Može, nastavi sa svime”), a istog dana i usporednu gradnju studija po fakultetima (niže). Ostatak faza 2 do 5 i ideje su prijedlog.
- Kôd: `ductura/studio`. Zadatak i odluke o paketima: [STUDIO-V12-CONNECT.md](../STUDIO-V12-CONNECT.md). U sukobu vrijede odluke ondje.

Temelj je dobar i sadržaj je bogat, ali Studio još nije spreman za korisnike. Automatski testovi ne pokrivaju Safari, na mobitelu ima grešaka, a povezivanje uređaja je prenaporno. Zato prvo ide pouzdanost na svim uređajima, zatim jednostavno povezivanje, a tek onda nove funkcije.

### Je li dosad napravljeno dobro

Tehnički da, za korisnika tek djelomično. Stanje na dan 21. 12. 2026.:

| Područje | Ocjena | Zašto |
| --- | --- | --- |
| Čuvanje radova | Dobro | Radovi se spremaju na uređaj, postoje oporavak i šifrirana kopija, a 13 testnih scenarija pohrane prolazi. |
| Privatnost i sigurnost | Dobro | Aplikacija ništa ne šalje na mrežu. Zadnja mjesta koja slažu HTML iz nizova upravo se prepisuju. |
| Izgled | Dobro | Ujednačen je na mobitelu, tabletu i računalu. |
| Sadržaj studija | Dobro za skicu i učenje | Svih 12 studija otvara se bez greške na sve tri veličine zaslona. Ne zamjenjuju AutoCAD, Blender ni profesionalne programe. |
| Kôd i testovi | Dobro | Prolazi 262 jedinična testa, a testovi u pregledniku vrte se na svakom PR-u. Razdvajanje velikih datoteka je na pola puta. |
| Rad na mobitelu | Treba popraviti | Alatne trake u nekim studijima su odrezane ili se preklapaju (niže). |
| iPhone i iPad | Nije dokazano | Automatski testovi rade samo u Chromiumu. Provjere s Apple Pencilom nije bilo jer nema iPada. |
| Povezani uređaji | Slabo | Radi, ali traži ručno kopiranje dugih kodova. |
| Dostupnost | Nedostaje | Aplikacija nije objavljena na stalnoj adresi, pa je nitko ne može instalirati. |

### Greške nađene 21. 12. 2026.

Provjereno u Chromiumu na širini od 390 px. Automatski testovi nisu uhvatili nijednu.

1. **Strojarstvo:** gumb za napredne alate gotovo je cijeli izvan lijevog ruba, a zadnji alat izvan desnog. Traka se ne može pomaknuti prstom.
2. **Arhitektura:** ista greška u manjoj mjeri. Oba krajnja gumba su odrezana.
3. **Likovna umjetnost:** natpis „Motiv” prelazi preko susjednog gumba.
4. **Glazba:** natpis „Sintetizator” izlazi iz svojeg gumba.
5. **Matematika:** okvir s formulom prekriva dio krivulje.
6. **Ostali studiji:** uređivanje se otvara malom ikonom bez natpisa. Na računalu piše „Napredno”, na mobitelu ništa.

### Povezani uređaji

Cilj: jednom skeniraj QR kod i rad je na drugom uređaju. Sve bez poslužitelja, prema odluci u [STUDIO-V12-CONNECT.md](../STUDIO-V12-CONNECT.md) §1.1.

**Danas:** na jednom uređaju kopiraš dugi kod, preneseš ga na drugi, ondje dobiješ odgovor i vratiš ga natrag. Za QR prijenos treba dodatak Ductura Connect na računalu; njegov kôd nije nađen u dostupnim repozitorijima. Povezivanje s datotekom radi samo u Chromeu i Edgeu na računalu.

**Treba biti:**

- **QR u samoj aplikaciji.** Jedan uređaj pokaže kod, drugi ga snimi kamerom, pa obrnuto. Nema kopiranja.
- **Šalju se samo promjene.** Danas se svaki put šalje cijeli rad.
- **Jasno stanje na svakom radu:** „Isto na oba uređaja”, „Noviji na mobitelu” ili „Postoje dvije verzije”.
- **Dvije verzije se nikad ne brišu.** Student ih usporedi i odabere što ostaje.
- **Kopija u studentov oblak.** Šifrirana datoteka u iCloudu, Google Driveu ili OneDriveu, za uređaje koji nisu na istoj mreži. Samo na studentov klik (odluka 21. 12. 2026.).

**Granica:** bez poslužitelja nema potpuno automatskog usklađivanja u pozadini. Oba uređaja moraju biti otvorena i na istoj mreži. Neke fakultetske mreže blokiraju vezu među uređajima, pa ondje ostaje šifrirana datoteka.

### Plan po fazama

Sljedeća faza počinje tek kad je prethodna potvrđena. Razdvajanje koda ide usporedno, onoliko koliko treba za nove funkcije.

#### Faza 1: radi svugdje (u tijeku)

- [x] Popraviti šest grešaka iz ovog dokumenta (studio #154).
- [ ] Dodati Safari (WebKit) i Firefox u automatske testove (studio #149, u tijeku).
- [x] Dodati test koji na svim širinama traži odrezane i preklopljene gumbe (studio #154).
- [x] Objaviti Studio na adresi `studio.ductura.org`, da se može instalirati na mobitel, tablet i računalo (prva objava 21. 12. 2026.).
- [ ] Proći popis ručnih provjera na iPhoneu, iPadu s olovkom i Android tabletu. Uređaje nabavlja vlasnik kad se dođe do tog koraka; dotad se ne tvrdi da je na njima provjereno.

**Gotovo kad:** svih 12 studija radi u tri preglednika, Studio se može otvoriti i instalirati s `studio.ductura.org`, a na stvarnim uređajima nema otvorene greške koja sprječava rad.

#### Faza 2: povezani uređaji

- [ ] Uparivanje QR kodom u samoj aplikaciji.
- [ ] Stanje usklađenosti na svakom radu i slanje samo promjena.
- [ ] Usporedba dviju verzija i odabir.
- [ ] Spremanje šifrirane kopije u studentov iCloud, Google Drive ili OneDrive, na klik, i otvaranje te kopije na drugom uređaju.
- [ ] Jednostavniji ekran „Moji uređaji”: tri jasna gumba umjesto odlomaka teksta.

**Gotovo kad:** netko tko Studio vidi prvi put prebaci rad s mobitela na računalo za manje od minute, bez uputa.

#### Faza 3: svakodnevna bilježnica

- [ ] PDF kao podloga po kojoj se piše (u tijeku).
- [ ] Odabir rukopisa zaokruživanjem, pa pomicanje, bojanje i promjena veličine.
- [ ] Ravnanje nacrtanih oblika.
- [ ] Svijetla tema.

**Gotovo kad:** student može cijelo predavanje voditi bilješke u Studiju, bez druge aplikacije.

#### Faza 4: ono što drugi nemaju

Funkcije iz popisa ideja, jedna po jedna. Svaka prvo ide na probu kod nekoliko studenata, a ostaje samo ako je koriste.

#### Faza 5: pilot i trgovine

- [ ] Cijeli put od Studija do Ducture na stvarnom radu. Uvoz odabranih blokova već je spojen u glavnoj aplikaciji i na serveru.
- [ ] Izjava o privatnosti s pravnom provjerom i izjava o pristupačnosti.
- [ ] App Store i Google Play, engleski jezik.

### Studiji po fakultetima

Cilj vlasnika (21. 12. 2026.): student svakog fakulteta može u Studiju riješiti zadatke svojih kolegija. Studio ne obećava zamjenu za cijeli AutoCAD, SPSS ili MATLAB, nego ono što kolegij traži, bez instalacije i s vidljivim postupkom.

Istraživanje s izvorima i popisom onoga što nije potvrđeno:

- [Tehnički i prirodoslovni fakulteti](../STUDIO-FAKULTETI-TEHNIKA.md)
- [Društveni, humanistički, biomedicinski i umjetnički fakulteti](../STUDIO-FAKULTETI-OSTALI.md)

| Red | Što se gradi | Za koga | Stanje 21. 12. 2026. |
| --- | --- | --- | --- |
| 1 | Statistika, jača Matematika, pisanje po PDF-u | gotovo svi | u izradi |
| 2 | Statika: grede, okviri i rešetke s postupkom | građevina, strojarstvo, arhitektura, rudarstvo | u izradi |
| 3 | Izvoz crteža u DXF, uvoz i izvoz STL-a | tehnički fakulteti | u izradi |
| 4 | Tablica s formulama i XLSX datotekama, zatim računovodstvo | svi, posebno ekonomija | nakon Statistike, zbog zajedničkog modela podataka |
| 5 | Obrasci i dijagrami: podnesak, plan njege, priprema za sat, genogram, UML | pravo, sestrinstvo, nastavnički studiji, socijalni rad, informatika | sljedeće |
| 6 | Python i SQL koji se pokreću u pregledniku | računarstvo, informatika, PMF, strojarstvo | odobreno |
| 7 | Poluvodiči i logika, kemija, karte, notno crtovlje | pojedini fakulteti | kasnije |

Brojevi studenata u istraživanju dijelom su gruba procjena i služe samo za redoslijed, ne za objavu. Prije ponude fakultetu kojem program nije potvrđen treba pitati nastavnika ili studenta.

### Nove ideje (PRIJEDLOG)

Tri već imaju početak: predlošci zadataka, provjera znanja u studiju Medicina i izvoz videa u studiju Film.

| Ideja | Što student dobiva | Težina |
| --- | --- | --- |
| Zvuk uz rukopis | Snimi predavanje i piši. Dodirni bilješku i čuješ što se tada govorilo. Za snimanje treba dopuštenje predavača. | Srednja |
| Mobitel kao kamera | Slikaj ploču mobitelom, a slika se pojavi u bilješci na tabletu. Traži fazu 2. | Srednja |
| Kartice iz bilješki | Prekrij dio skice ili pojam i ponavljaj ga za ispit. Danas provjera znanja postoji samo u Medicini. | Mala |
| Snimka objašnjenja | Reprodukcija crtanja s vlastitim glasom, izvezena kao video. | Srednja |
| Prikaz na projektoru | Računalo prikazuje, a tablet crta i upravlja. Traži fazu 2. | Srednja |
| Pokretanje koda | JavaScript i Python rade u studiju Programiranje, i bez interneta nakon prvog preuzimanja. | Velika |
| Veza među studijima | Izmijeniš izračun u Ekonomiji, a graf u bilješci sam se osvježi. | Velika |
| Predlošci po kolegiju | Laboratorijski izvještaj, tlocrt ili analiza partiture, uz postojeće predloške zadataka. | Mala |
| Pretraga rukopisa | Upišeš riječ i nađeš je u rukom pisanim bilješkama. Prvo provjeriti radi li dovoljno dobro na hrvatskom i bez interneta. | Velika |

Vlasnik je 22. 12. 2026. odobrio gradnju ovim redom:

1. **Bogatiji tekst** (u izradi): boje, označivač, obojeni okviri, tablice, formule, slike uz tekst i predlošci. Bilježnica ne postaje kopija Worda; sam rad piše se u Ducturi.
2. **Zvuk uz bilješke** (u izradi).
3. **„Gdje sam pogriješio?”** (u izradi): student upiše svoj postupak, a Studio računanjem, bez AI-ja, pokaže prvi korak koji ne slijedi.
4. **AI za crteže:** u izradi prema [STUDIO-AI-CRTEZI.md](../STUDIO-AI-CRTEZI.md).
5. **Veza među studijima** i **kartice iz bilješki**, nakon Tablice i bogatijeg teksta o kojima ovise.

### Odluke vlasnika

- [x] **Redoslijed:** faza 1 prije novih funkcija (odobreno 21. 12. 2026.).
- [x] **Uređaji za probu:** nabavlja ih vlasnik kad dođe na red ručna provjera (21. 12. 2026.).
- [x] **Adresa:** `studio.ductura.org`, besplatna poddomena umjesto kupnje `ductura-studio.org` (21. 12. 2026., kasnija odluka istog dana). Datoteke su na GitHub Pagesu, bez poslužitelja i bez troška. Radovi su vezani uz adresu, pa se ona nakon prvih korisnika ne mijenja bez prijenosa radova.
- [x] **Prijava:** Studio ostaje bez prijave; AAI@EduHr služi samo za slanje rada u Ducturu (potvrđeno 21. 12. 2026.).
- [x] **Kopija u osobni oblak:** da, šifrirana datoteka u studentov iCloud, Drive ili OneDrive, samo na klik (21. 12. 2026.). Ductura pritom nema ni poslužitelj ni trošak.
- [x] **Vlastiti poslužitelj za usklađivanje:** ne sada. Vlasnik ga može ponovno razmotriti kad tvrtka naraste (21. 12. 2026.). Uvjet: korisnik ne smije moći neograničeno stvarati trošak Ducturi, pa bi prije gradnje trebalo odrediti ograničenje po korisniku i ukupni mjesečni limit.
- [x] **Python u Studiju:** da, kao neobavezan dodatak koji se jednom preuzme i zatim radi bez interneta. Za to se sigurnosno pravilo stranice (CSP) proširuje samo dopuštenjem za WebAssembly (21. 12. 2026.).
- [x] **Fusnote i literatura:** ostaju u Ducturi, koja već ima kôd za citate; Studio ih samo prenosi i ne gradi vlastite (21. 12. 2026.).
- [x] **AI u Studiju:** smjer prihvaćen za crteže, uz vidljivu oznaku i dopuštenje nastavnika; za pisanje ga Studio ne nudi (22. 12. 2026.). Nastavnik vidi i upit; bez pravila u zadatku funkcija radi uz oznaku. Pojedinosti su u [STUDIO-AI-CRTEZI.md](../STUDIO-AI-CRTEZI.md).
- [ ] **Ductura Connect:** gdje je kôd dodatka za računalo? Ako ga nema, QR u aplikaciji može ga zamijeniti za prijenos među uređajima.

## Iz STUDIO-AI-CRTEZI.md

- Datum: 22. 12. 2026.
- Status: vlasnik je 22. 12. 2026. prihvatio smjer („može sve”) i oba prijedloga s kraja dokumenta („Da, vrijede oba prijedloga”). Gradnja je u tijeku.
- Vezano: [STUDIO-PLAN.md](../STUDIO-PLAN.md), [STUDIO-V12-CONNECT.md](../STUDIO-V12-CONNECT.md) (paket 8), Ductus `docs/PRODUCT.md` §5 i §8.

Student opiše crtež, AI alat koji već koristi složi prvu verziju, a Studio je pretvori u crtež koji se može uređivati. Studio pritom ništa ne šalje na internet i nitko ne plaća dodatno. U povijesti ostaje zapisano da je početak crteža došao iz AI alata.

### Kako radi

1. Student odabere vrstu crteža i opiše što želi, npr. „električna shema s baterijom od 9 V i dva otpornika”.
2. Studio složi upit i kopira ga na klik.
3. Student ga zalijepi u svoj ChatGPT, Claude ili drugi alat i kopira odgovor.
4. Odgovor zalijepi u Studio. Studio ga provjeri i prikaže crtež prije umetanja.
5. Crtež se umeće kao obični elementi: student ih pomiče, ispravlja i briše. To nije slika.

Upit traži odgovor u zatvorenom zapisu (popis elemenata s mjerama), ne kao program ni kao HTML. Studio odbija sve što nije na popisu dopuštenih elemenata, jer je zalijepljeni odgovor nepouzdan unos.

### Što prvo

| Red | Crtež | Zašto |
| --- | --- | --- |
| 1 | Dijagram toka, organigram, mentalna mapa, vremenska crta | Koristi gotovo svima, a crtanje ovdje nije ono što se uči. |
| 2 | Električna shema i shema nosača | Studio može provjeriti rezultat računom, pa se greška AI-ja vidi. |
| 3 | Tlocrt i jednostavan tehnički crtež | Mjere moraju biti točne, a crtanje je često baš ono što se ocjenjuje. |

### Što nastavnik vidi

- U povijesti crteža stoji korak **„navedeno: iz AI alata”**, s nazivom alata koji je student upisao, upitom i vremenom. Student prije slanja vidi što se šalje. To je studentova izjava. Studio ne vidi razgovor i ne može potvrditi koji je alat korišten.
- Svaka promjena nakon umetanja bilježi se kao i svako drugo crtanje.
- Slika ili datoteka napravljena drugdje ima samo oznaku „uvezeno”. Studio ne pogađa je li je napravio AI i ne prikazuje postotke.

**Granica:** student može nacrtati nešto pomoću AI-ja izvan Studija i to precrtati ili uvesti. Studio to ne može otkriti i ne smije tvrditi da može.

### Tko odlučuje

- Dopuštenje daje nastavnik za svaki zadatak. Studio je bez prijave, pa sam ne zna pravila kolegija: student ih vidi u Ducturi, a zadatak ih može prenijeti u Studio kroz paket.
- Izvan zadatka, za vlastite bilješke, student AI crtež koristi slobodno.
- Zadatak ne smije zahtijevati AI (Ductus `docs/PRODUCT.md` §8).

### Pisanje

Studio ne nudi AI za pisanje. U Ducturi AI pomoćnik za tekst ostaje prema postojećim odlukama: samo ako ga zadatak dopušta, uz zapis što je preneseno u rad.

### Što nije u prvoj verziji

- **Prijava AI računom u Studiju.** Obične pretplate uglavnom se ne mogu koristiti iz tuđe aplikacije, a ključ za programski pristup student plaća zasebno. Uz to bi Studio morao slati podatke na internet, što danas ne radi.
- **Izravna veza s AI alatom na računalu.** Predviđena je u paketu 8 (lokalni MCP) i može doći kasnije.

### Odluke vlasnika (22. 12. 2026.)

- [x] **Upit:** uz oznaku „navedeno: iz AI alata” sprema se i upit koji je Studio složio. Nastavnik ga vidi u poslanom radu, a student prije slanja vidi što se šalje.
- [x] **Zadatak bez pravila o AI-ju:** funkcija radi, a uz crtež uvijek stoji oznaka.
