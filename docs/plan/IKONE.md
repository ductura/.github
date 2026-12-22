# Ikone: katalog i izbor po dijelu aplikacije

Katalog: [ikone/Ductura-ikone-A-Z.pdf](ikone/Ductura-ikone-A-Z.pdf) (62 stranice, izrađen iz WEB repoa na `057e73c1`).
Svaka skupina ima izvornik i 26 stilova (A–Z). Popis stilova je na stranici 61, a licence na stranici 62.

## Pravila (Daniel 6. 12.)

1. **Ikone trake ostaju kakve jesu.** Linijske ikone bočne trake (katalog str. 28–44) se ne mijenjaju.
2. **Glavni dio aplikacije bira iz kataloga.** Za svaki dio aplikacije bira se izvornik ili jedno slovo stila. Izbor se upisuje u tablicu niže i tek onda ide u kod, jedan dio po PR-u.
3. **Ikone u glavnom dijelu su blago animirane.**
   - Pojava: pretapanje uz zamućenje od oko 4 px i skaliranje od 0,8 do 1, najviše 300 ms, nakon kartice kojoj pripada.
   - Pod mišem i fokusom: mali pomak (podizanje do 2 px, nagib do 6°, skaliranje do 1,08), prijelazom (`transition`), da se može prekinuti.
   - Bez beskrajnih petlji. Pokret ne nosi značenje sam (DIZAJN-PRAVILA §1/10).
   - Uz `prefers-reduced-motion: reduce` ikona stoji mirno.
4. Kontrast ikone prema podlozi je najmanje 3 : 1 u svijetloj i tamnoj temi.

## Izbor po dijelu aplikacije

„Izvornik” je trenutno stanje u kodu. Promjenu izbora upisuje Daniel ili Design Studio po Danielovoj odluci.

| Dio aplikacije | Skupina (ključ) | Str. | Izbor |
| --- | --- | --- | --- |
| Moji zadaci: kartica zadatka | bez ikone | – | Kalendarski list roka umjesto ikone (Daniel 6. 12.) |
| Moji zadaci: kartica kolegija | Kolegiji (`courses`) | 1 | Izvornik |
| Moji radovi | Moji radovi (`works`) | 1 | Izvornik |
| Radni prostor | Radni prostor (`workspace`) | 2 | Izvornik |
| Upis kolegija | Dodaj / upiši (`enroll`), Ključ za upis (`key`) | 2, 6 | Izvornik |
| Brzi put | Brzi put (`fast`) | 2 | Izvornik |
| Korisnici i mentorstvo | Korisnici (`people`), Mentorstvo (`mentor`) | 3, 7 | Izvornik |
| Zbirni pregled | Zbirni pregled (`summary`) | 3 | Izvornik |
| Ustanova i pravila | Ustanova (`institution`), Pravila (`rules`) | 3, 4 | Izvornik |
| Arhiva i čuvanje | Arhiva (`archive`), Čuvanje podataka (`hourglass`) | 4, 6 | Izvornik |
| Upitnici i dnevnik prakse | Upitnici (`questionnaire`), Dnevnik prakse (`journal`) | 5, 6 | Izvornik |
| Obavijesti i kalendar | Obavijesti (`bell`), Kalendar (`calendar`), Predano (`submitted`) | 12, 13 | Izvornik |
| Moja prava i izvoz podataka | Moja prava (`rights`), Izvoz osobnih podataka (`personExport`) | 7 | Izvornik |
| Dodatne kontrole (rok, vrsta rada, traži) | `due`, `workType`, `search` i ostale | 53–60 | Izvornik |

Editor (`Alati editora`, `Alatna traka editora`, str. 14–23) i javna naslovnica (str. 45–52) slijede svoja pravila: editor prototip piksel po piksel (CLAUDE.md §6), naslovnica svoj koncept. Za njih se izbor upisuje samo uz Danielovu odluku.

## Licence

Crteži potječu iz Phosphor Icons (MIT), Lucide (ISC) i Feather (MIT). Tekstovi licenci su na stranici 62 kataloga i ostaju uz svaku upotrebu.
