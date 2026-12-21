# Ductura Studio: ocjena i plan

- Datum: 21. 12. 2026.
- Status: vlasnik je 21. 12. 2026. odobrio početak faze 1 („Može, nastavi sa svime”). Faze 2 do 5 i ideje su prijedlog.
- Kôd: `ductura/studio`. Zadatak i odluke o paketima: [STUDIO-V12-CONNECT.md](STUDIO-V12-CONNECT.md). U sukobu vrijede odluke ondje.

Temelj je dobar i sadržaj je bogat, ali Studio još nije spreman za korisnike. Automatski testovi ne pokrivaju Safari, na mobitelu ima grešaka, a povezivanje uređaja je prenaporno. Zato prvo ide pouzdanost na svim uređajima, zatim jednostavno povezivanje, a tek onda nove funkcije.

## Je li dosad napravljeno dobro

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

## Greške nađene 21. 12. 2026.

Provjereno u Chromiumu na širini od 390 px. Automatski testovi nisu uhvatili nijednu.

1. **Strojarstvo:** gumb za napredne alate gotovo je cijeli izvan lijevog ruba, a zadnji alat izvan desnog. Traka se ne može pomaknuti prstom.
2. **Arhitektura:** ista greška u manjoj mjeri. Oba krajnja gumba su odrezana.
3. **Likovna umjetnost:** natpis „Motiv” prelazi preko susjednog gumba.
4. **Glazba:** natpis „Sintetizator” izlazi iz svojeg gumba.
5. **Matematika:** okvir s formulom prekriva dio krivulje.
6. **Ostali studiji:** uređivanje se otvara malom ikonom bez natpisa. Na računalu piše „Napredno”, na mobitelu ništa.

## Povezani uređaji

Cilj: jednom skeniraj QR kod i rad je na drugom uređaju. Sve bez poslužitelja, prema odluci u [STUDIO-V12-CONNECT.md](STUDIO-V12-CONNECT.md) §1.1.

**Danas:** na jednom uređaju kopiraš dugi kod, preneseš ga na drugi, ondje dobiješ odgovor i vratiš ga natrag. Za QR prijenos treba dodatak Ductura Connect na računalu; njegov kôd nije nađen u dostupnim repozitorijima. Povezivanje s datotekom radi samo u Chromeu i Edgeu na računalu.

**Treba biti:**

- **QR u samoj aplikaciji.** Jedan uređaj pokaže kod, drugi ga snimi kamerom, pa obrnuto. Nema kopiranja.
- **Šalju se samo promjene.** Danas se svaki put šalje cijeli rad.
- **Jasno stanje na svakom radu:** „Isto na oba uređaja”, „Noviji na mobitelu” ili „Postoje dvije verzije”.
- **Dvije verzije se nikad ne brišu.** Student ih usporedi i odabere što ostaje.
- **Kopija u studentov oblak.** Šifrirana datoteka u iCloudu, Google Driveu ili OneDriveu, za uređaje koji nisu na istoj mreži. Samo na studentov klik (odluka 21. 12. 2026.).

**Granica:** bez poslužitelja nema potpuno automatskog usklađivanja u pozadini. Oba uređaja moraju biti otvorena i na istoj mreži. Neke fakultetske mreže blokiraju vezu među uređajima, pa ondje ostaje šifrirana datoteka.

## Plan po fazama

Sljedeća faza počinje tek kad je prethodna potvrđena. Razdvajanje koda ide usporedno, onoliko koliko treba za nove funkcije.

### Faza 1: radi svugdje (u tijeku)

- [ ] Popraviti šest grešaka iz ovog dokumenta.
- [ ] Dodati Safari (WebKit) i Firefox u automatske testove.
- [ ] Dodati test koji na svim širinama traži odrezane i preklopljene gumbe.
- [ ] Objaviti Studio na adresi `ductura-studio.org`, da se može instalirati na mobitel, tablet i računalo (čeka domenu).
- [ ] Uz objavu navesti što nije provjereno na stvarnim uređajima (iPad s olovkom, Android tablet). To potvrđuju prvi studenti na svojim uređajima; ne čeka se posudba.

**Gotovo kad:** svih 12 studija radi u tri preglednika, a Studio se može otvoriti i instalirati s `ductura-studio.org`.

### Faza 2: povezani uređaji

- [ ] Uparivanje QR kodom u samoj aplikaciji.
- [ ] Stanje usklađenosti na svakom radu i slanje samo promjena.
- [ ] Usporedba dviju verzija i odabir.
- [ ] Spremanje šifrirane kopije u studentov iCloud, Google Drive ili OneDrive, na klik, i otvaranje te kopije na drugom uređaju.
- [ ] Jednostavniji ekran „Moji uređaji”: tri jasna gumba umjesto odlomaka teksta.

**Gotovo kad:** netko tko Studio vidi prvi put prebaci rad s mobitela na računalo za manje od minute, bez uputa.

### Faza 3: svakodnevna bilježnica

- [ ] PDF kao podloga po kojoj se piše.
- [ ] Odabir rukopisa zaokruživanjem, pa pomicanje, bojanje i promjena veličine.
- [ ] Ravnanje nacrtanih oblika.
- [ ] Svijetla tema.

**Gotovo kad:** student može cijelo predavanje voditi bilješke u Studiju, bez druge aplikacije.

### Faza 4: ono što drugi nemaju

Funkcije iz popisa ideja, jedna po jedna. Svaka prvo ide na probu kod nekoliko studenata, a ostaje samo ako je koriste.

### Faza 5: pilot i trgovine

- [ ] Cijeli put od Studija do Ducture na stvarnom radu. Uvoz odabranih blokova već je spojen u glavnoj aplikaciji i na serveru.
- [ ] Izjava o privatnosti s pravnom provjerom i izjava o pristupačnosti.
- [ ] App Store i Google Play, engleski jezik.

## Nove ideje (PRIJEDLOG)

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

Za početak se preporučuju **zvuk uz rukopis** i **kartice iz bilješki**: korisni su svim studentima i ne traže drugi uređaj.

## Odluke vlasnika

- [x] **Redoslijed:** faza 1 prije novih funkcija (odobreno 21. 12. 2026.).
- [x] **Uređaji za probu:** ne nabavljaju se posebno; studenti koriste Studio na svojim uređajima (21. 12. 2026.).
- [x] **Adresa:** `ductura-studio.org` (21. 12. 2026.). Dovoljno je mjesto za obične datoteke. Radovi su vezani uz adresu, pa se ona nakon prvih korisnika ne mijenja bez prijenosa radova.
- [ ] **Prijava:** vlasnik je 21. 12. 2026. spomenuo prijavu studenata preko AAI-ja. Treba potvrditi vrijedi li za cijeli Studio ili, kao dosad, samo za slanje u Ducturu. Do potvrde vrijedi [STUDIO-V12-CONNECT.md](STUDIO-V12-CONNECT.md) (rad bez prijave).
- [x] **Kopija u osobni oblak:** da, šifrirana datoteka u studentov iCloud, Drive ili OneDrive, samo na klik (21. 12. 2026.). Ductura pritom nema ni poslužitelj ni trošak.
- [x] **Vlastiti poslužitelj za usklađivanje:** ne sada. Vlasnik ga može ponovno razmotriti kad tvrtka naraste (21. 12. 2026.). Uvjet: korisnik ne smije moći neograničeno stvarati trošak Ducturi, pa bi prije gradnje trebalo odrediti ograničenje po korisniku i ukupni mjesečni limit.
- [ ] **Ductura Connect:** gdje je kôd dodatka za računalo? Ako ga nema, QR u aplikaciji može ga zamijeniti za prijenos među uređajima.
