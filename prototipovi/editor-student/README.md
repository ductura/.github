# Ductura · studentski editor

[Privatni prototip](https://ductura-pisanje-7ae.danielrisavi77.chatgpt.site) · 13. prosinca 2026. · c974002c8eead089b9091c15bf010519beec7e0f

Student i mentor rade nad istim oglednim tekstom u jednoj kartici. Promjena uloge služi demonstraciji. Prikaz mentora u ovom primjeru nije povezan sa zasebnim ranijim prototipom ni s korisničkim računom u Ducturi.

## Pokretanje

Raspakiraj cijelu mapu. Za rad bez instalacije otvori `dist/index.html` u suvremenom pregledniku. Za provjeru veličina zaslona otvori `Provjera_prikaza.html` i odaberi dimenzije ili zakreni prikaz. Ako preglednik ograničava lokalne datoteke, iz raspakirane mape pokreni `python3 -m http.server 8080 --bind 127.0.0.1` i otvori [lokalni editor](http://127.0.0.1:8080/dist/). Za osnovne funkcije nema instalacije paketa ni ključeva.

Koristi izmišljene podatke i jednu otvorenu kopiju prototipa. Podaci ostaju u pohrani preglednika na toj adresi. Otvaranje na drugom uređaju ili iz ZIP-a započinje odvojeni primjer. Preglednik može ograničiti ili obrisati lokalnu pohranu. Izvezi dokument prije zatvaranja ako indikator upozorava na sukob ili nedostatak prostora. Diktiranje može uključiti vanjsku uslugu preglednika tek nakon izričitog pokretanja. Za čitanje naglas potreban je lokalni hrvatski glas.

## Pet minuta za isprobavanje

1. **Od pitanja do ispravka.** Uz uvod odaberi broj 1 i zatim *Doradi*. Dodaj rečenicu. Odaberi *Pošalji doradu* i kratko obrazloži izmjenu. Klikni oko u zaglavlju za prikaz mentora. U razgovoru odaberi *Pregledaj*, pročitaj označenu razliku i prihvati ili vrati na doradu.
2. **Druga varijanta.** Vrati se studentu i postavi kursor u odlomak. Otvori sve alate preko tri točke ili Ctrl/⌘ K. U alatu *Varijante odlomka* upiši drugu formulaciju. *Pitaj mentora o varijanti* otvara nacrt razgovora. Izvorni tekst ostaje na mjestu.
3. **Prilagodba fakultetu.** U mentorskom prikazu otvori *Upute nastavnika → Drugi fakultet ili studij*. Odaberi diplomski rad, upiši FPZ i otvori postavke. U dodatna poglavlja upiši „Podaci o raskrižju” i spremi. Vrati se studentu. Klikni naziv studija gore lijevo, zatim *Novi rad*. Upiši „Optimizacija rada raskrižja”, odaberi FPZ i proširi predložena poglavlja. Provjeri kako se tvoja uputa kombinira s predloškom projekta. Za usporedbu probaj „Usporedba izbornih sustava” uz FPZG, diplomsku Politologiju.
4. **Pisanje na mobitelu.** Dodirni *Piši*. Umetni navod tipkom @, dopuni stranicu i vrati se tekstu. Spusti tipkovnicu za *Sadržaj*, *Izvore*, *Mentora* i *Provjeru*. Tri točke vode do svih alata. U *Prilagodi panele* odaberi mobitel, promijeni redoslijed i spremi.
5. **Provjera i izvoz.** U *Pomoćniku* otvori prve rečenice, prijelaze i duljinu rečenica. U *Provjeri* pogledaj što nedostaje. Kroz *Izvoz rada* spremi DOCX ili ispiši PDF. Predaja na pregled čuva kopiju i ostavlja pisanje otvoreno. Završna predaja zaključava primjer. *Napravi radnu kopiju* stvara novi nacrt.

Za povratak na početni ogledni tekst koristi *Moji radovi → Otvori svježu kopiju primjera*. Postojeće radove time ne brišeš.

## Sadržaj paketa

- `ORKESTRATOR.md` vodi iz procjene u plan ugradnje.
- `ANALIZA.md` opisuje pregled izvornog koda i konkretne rizike.
- `MAPA_FUNKCIJA.csv` povezuje 67 statički imenovanih naredbi alatne trake i prototip. Pokazuje i djelomične izvedbe.
- `PROFILI.md` objašnjava izvor, opseg i ograničenja podataka Lekte.
- `PROVJERE.md` razlikuje lokalne testove, ručni prolazak kroz sučelje i neprovjerene scenarije.
- `dist` sadrži uređive izvore bez koraka gradnje, ikone Lucide, JSZip, lokalna pisma Instrument Sans i Newsreader te pripadajuće licence.
- `checks.cjs`, `provjeri_docx.py` i `test.log` služe za ponovljivu provjeru. `SHA256SUMS` sadrži kontrolne sažetke.

U ZIP-u nema produkcijskih vjerodajnica, korisničkih računa, stvarnih studentskih radova ili podataka upisanih tijekom probnog korištenja.
