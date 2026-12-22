# J. Lekta u editoru: stanje, popravci i nove provjere (23. 12. 2026.)

Zahtjev korisnika: popraviti ono u čemu je Lekta slaba, prenijeti u editor sve korisno što još nije u njemu i dodati nove provjere koje pomažu pri pisanju. Zadaci ED-POB-163 do 181 su u `F-plan-zadataka.md`, odjeljak 10d. Zadaci u Lekti, L5 do L10, su u `../LEKTA-MOTOR.md`.

**Kako je provjereno.** Pročitan je kod na web `main` (`d6e0828`). Gramatika, stil, brojke i cijela provjera pokrenuti su na izmišljenim rečenicama i jednom izmišljenom radu, izvan preglednika. Sučelje nije isprobano, a učestalost lažnih nalaza na pravim radovima nije mjerena.

## Što već radi u editoru

| Mjesto | Što student dobiva |
|---|---|
| Dok piše | pravopis; navodnici i crtice; podcrtani razgovorni izrazi, prejake tvrdnje, tvrdnje bez izvora, duge rečenice, kratice |
| Kartica „Provjere” | gramatika i stil, ista mjera s drukčijom brojkom, navođenje i popis literature |
| „Provjeri rad” | cijela Lektina provjera spremljenog rada prema pravilima fakulteta |
| Literatura | postoji li izvor u Crossrefu i je li članak povučen |
| Uvoz | popravak oblika uvezenog Worda, ako ga je fakultet uključio |
| Zasebne stranice „Lektini alati” | izvještaj, popravak, usporedba verzija, usporedba s vlastitim izvorima, naslovnica, izjava |

## Slaba mjesta

| Proba | Rezultat | Zadatak |
|---|---|---|
| „neznam”, „da li je”, „moramo da kažemo”, „u vezi toga”, „od strane”, „najoptimalnije”, „vjerovatno” | pronađeno | |
| „s obzirom na rezultate mogli bi zaključiti”, „djeca je išla”, „zbog toga jer”, „sa ispitanicima”, „impakt”, zarez u „pet poglavlja, i svako” | nije pronađeno | L5, L6, POB-164 |
| „120 ispitanika” i „95 ispitanika” u istom radu | nije pronađeno | L7, POB-165 |
| Savjet o prvom licu | svima piše „Upute FPZG-a” | POB-163 |
| Nalazi cijele provjere | na odlomak vode tri vrste nalaza, ostale stoje „za cijeli rad” | L8, POB-166 |
| Popis razgovornih izraza | editor ima svoj kraći popis, a Lektina provjera stila se ne prikazuje | L9, POB-167 |

Neke od tih rečenica ne može sigurno riješiti samo jedno pravilo. „Mogli bi” je ispravno za treće lice, pa se nalaz smije javiti samo kad rečenica pokazuje da pisac govori o sebi. Zato vrijedi: bolje propustiti nego krivo upozoriti.

## Iz Lekte u editor

| Što | Danas | Zadatak |
|---|---|---|
| Usporedba s vlastitim izvorima | zasebna stranica, bez PDF-a | POB-168 |
| Mentorovi komentari iz Worda | pri uvozu u editor samo se prebroje; čita ih zasebna stranica | POB-169 |
| Domaći izvori (Hrčak, Dabar) | Lekta zna, u Ducturi je isključeno jer nema rute | POB-170 |
| Napredak kroz verzije | zasebna stranica, uz ručno učitavanje datoteka | POB-171 |
| Provjera stila | ne prikazuje se | POB-167 |

## Nove provjere i pomoć

| Ideja | Primjer za studenta | Zadatak |
|---|---|---|
| Obećano i napravljeno | „U uvodu najavljuješ tri cilja. U zaključku su spomenuta dva.” | POB-172 |
| Sažetak prema radu | „U sažetku je 120 ispitanika, u metodologiji 95.” | POB-173 |
| Čist zaključak | „Ovaj izvor prvi se put pojavljuje u zaključku.” | POB-174 |
| Tablica bez objašnjenja | „Tablica 2 je spomenuta, ali tekst ne kaže što pokazuje.” | POB-175 |
| Ravnoteža izvora | „Osam od deset navoda u poglavlju je iz istog izvora.” | POB-176 |
| Citat iz druge ruke | navod „citirano u” u stilu fakulteta | POB-177 |
| Moje česte greške | „Ovo ti se ponavlja. Evo zašto i kako se piše.” | POB-178 |
| Popravi u 15 minuta | najprije sigurni i mali ispravci | POB-179 |
| Isto lice i vrijeme | „Ovdje prelaziš iz ‚analizirano je’ u ‚analizirali smo’.” | POB-180 |
| Što mentor traži | uz komentar „argumentiraj” stoji što to znači | POB-181 |

## Pravila za sve

1. Logika provjere piše se jednom, u Lekti; editor je preuzima (`../LEKTA-MOTOR.md`, pravila 1 i 2). Iznimka su prikaz, redoslijed nalaza i pohrana na uređaju.
2. Nalaz je savjet. Ne zaustavlja predaju, ne ulazi u ocjenu i ne govori tko je pisao tekst.
3. Nijedna provjera ne piše umjesto studenta. „Popravi” smije mijenjati samo oblik ili jasnu jezičnu grešku.
4. Tekst rada ostaje na uređaju. Mrežno ide samo upit o izvoru (autor, naslov, DOI, godina).
5. „Moje česte greške” i napredak vidi samo student.
6. Svaka se vrsta nalaza može isključiti, a označen „nije greška” ne vraća se.
7. Nova vrsta nalaza ne podcrtava se u tekstu dok na oglednom skupu ne zadovolji prag iz L5.
8. Provjere rade u pozadini i ne usporavaju tipkanje (ED-POB-18).

## Redoslijed

1. POB-163 može odmah.
2. U Lekti L5, L7 i L8, zatim POB-164 do 166; L9 i L6 idu uz njih.
3. POB-168, 169 i 171, jer većina koda već postoji.
4. L10, zatim POB-172 do 176 i 180.
5. POB-178, 179 i 181.
6. POB-170 i 177 kad Poslužitelj ima ugovor.

## Otvoreno

- POB-170: hoće li domaći izvori dolaziti iz Lektina popisa ili izravnim upitom. O tome ovise uvjeti korištenja i migracija.
