# H. Rad izravno na listu i krug na klik (23. 12. 2026.)

Zahtjev korisnika: tablice i sve ostalo u radu pomiču se mišem, na klik se otvara krug s izborom, a svaka postojeća mogućnost može se mijenjati na samom listu. Alat i prozor ostaju kao drugi put. Zadaci su u `F-plan-zadataka.md`, odjeljak 10b (ED-POB-76 do 102). Stanje je iz čitanja koda na `main` (web `d6e0828`), a odbijeno pomicanje tablice provjereno je i pokretanjem.

## Načelo: jedna radnja, dva puta

1. Sve što se može mijenjati, može se mijenjati **na listu** (klik, povlačenje, krug) i **u alatu** (traka, prozor, paleta).
2. Oba puta zovu istu naredbu. Nema druge kopije pravila, pa je rezultat uvijek isti.
3. Na listu stoji ono što se mijenja često i vidi odmah. Prozor ima sve, i do njega vodi „Svi alati” ili „Otvori u prozoru”, s već upisanim podacima.
4. Radnja smije imati samo jedan put ako je razlog upisan (niže). To čuva test iz ED-POB-76.
5. Svaki rad mišem ima i put tipkovnicom i dodirom. Ctrl+Z ga vraća u jednom koraku, a Esc ga prekida.
6. Premještanje se u povijesti rada bilježi kao premještanje, a zalijepljeno i ispušteno ostaje označeno kao takvo.

## Kako se otvara krug

| Put | Što se događa | Stanje |
|---|---|---|
| Klik na ručku uz blok ili na „+” | Krug za taj blok ili za umetanje | novo, ED-POB-77 |
| Shift i desni klik bilo gdje u tekstu | Krug za mjesto pod mišem | odluka 19. 12., ED-KRUG-01 |
| Dugi pritisak na dodirnom zaslonu | Isto | odluka 19. 12., ED-KRUG-01 |
| Prečac i stavka „Kružni alati” u desnom kliku | Isto | prečac je otvoren (F, odjeljak 13) |

Obični lijevi klik u tekst i dalje samo postavlja kursor; kad bi otvarao krug, smetao bi pisanju. Zato jedan klik otvara krug na ručki i na „+”, gdje ne može smetati.

## Što krug nudi

Šesta radnja je uvijek „Svi alati”. „▸” znači da radnja otvara drugi krug (ED-POB-78).

| Mjesto | Pet radnji |
|---|---|
| Prazan redak ili „+” | Tablica ▸ (mreža), Slika, Formula, Popis ▸, Okvir ▸ |
| Odabrani tekst | Podebljano, Kurziv, Citiraj, Komentar, Pretvori u ▸ |
| Odlomak (ručka) | Pretvori u ▸, Poravnanje ▸, Dupliciraj, Na Policu, Obriši |
| Naslov | Razina ▸, Pomakni poglavlje ▸, Referenca na naslov, Dupliciraj, Obriši |
| Popis | Oblik ▸, Razina ▸, Dupliciraj, Pretvori u ▸, Obriši |
| Tablica | Redak ▸, Stupac ▸, Boja ▸, Grafikon, Obriši |
| Više ćelija | Spoji, Boja ▸, Zbroj ▸, Kopiraj, Isprazni |
| Slika | Širina ▸, Poravnanje ▸, Izreži, Zamijeni, Obriši |
| Formula | Uredi, U retku ili zasebno, Kopiraj, Referenca, Obriši |
| Kod | Jezik ▸, Natpis, Kopiraj, Referenca, Obriši |
| Okvir | Vrsta ▸, Referenca, Dupliciraj, Izvadi iz okvira, Obriši |
| Navod | Stranica, Drugi izvor, Otvori izvor, U fusnotu, Ukloni |
| Fusnota | Uredi, Dodaj navod, Vrati u tekst, Idi na tekst ili bilješku, Obriši |
| Više blokova | Pomakni ▸, Dupliciraj, Na Policu, Komentar, Obriši |
| Nastavnik, odabrani tekst | Komentar, Privatna bilješka, Zatraži potvrdu, Predložak ▸, Kopiraj |

Radnja koja se na tom mjestu ne može izvesti ostaje na svom mjestu, siva i s razlogom, da se raspored ne mijenja. Ako naredba još ne postoji (npr. navod u fusnoti, ED-POB-38), krug je ne prikazuje dok ne bude gotova. U zaključanom radu student nema krug, kao ni izbornik desnog klika. „Zalijepi” nije u krugu, jer bi time ED-KRUG-01 postao kritičan.

## Alati: na listu i u prozoru

| Alat | Danas | Na listu dobiva | U prozoru ostaje | Zadatak |
|---|---|---|---|---|
| Umetanje tablice | prozor, lijepljenje | mreža u krugu | upis broja redaka i stupaca | POB-80 |
| Uređivanje tablice | tekst ćelije na listu, ostalo u prozoru | redci, stupci, širine, boje, sortiranje, obrubi | sve | POB-85 do 90 |
| Naslov i izvor tablice | prozor | klik na tekst | isto | POB-94 |
| Slika | prozor; širina povlačenjem | ispuštanje, Ctrl+V, izrez, zamjena, potpis | sve | POB-91 do 94 |
| Formula | dvoklik otvara prozor | malo polje uz formulu | graditelj formula | POB-95 |
| Kod | tekst na listu, jezik i natpis u prozoru | jezik i natpis klikom | isto | POB-94, 97 |
| Okvir i jezik teksta | prozor | vrsta okvira klikom | oboje | POB-97 |
| Fusnota | prozor | mali prozor uz broj | isto | POB-96 |
| Navod | `@` i prozor | izvor i stranica uz navod | cijela literatura | POB-96 |
| Poveznica i referenca | prozor | mali prozor uz mjesto | isto | POB-96 |
| Naslovi i popisi | traka i prečaci | klik na broj ili znak | traka | POB-97 |
| Sadržaj i popisi | prozor | klik na sadržaj | isto | POB-98 |
| Grafikon | iz tablice, kao slika | vrsta, osvježi, uredi tablicu | isto | POB-98 |
| Poglavlja | povlačenje i tipke u ploči | ručka na naslovu | ploča | POB-13, 82 |
| Literatura, Polica, prilozi | ploča | povlačenje na list | ploča | POB-84 |
| Oblik teksta | traka, izbornik nad odabirom | krug, kopiranje oblikovanja | traka | POB-77, 100 |

**Samo u prozoru, s razlogom:** izvoz, predaja i usporedba verzija (tiču se cijelog rada i traže potvrdu), format stranice (određuje ga fakultet), postavke čitanja i prikaza (ne mijenjaju rad), te nalazi pravopisa kao popis (nalaz na mjestu pokriva ED-POB-21).

## Redoslijed

1. ED-POB-76, 81, 82 i 77: zajednički popis radnji, pomicanje svih blokova i krug na ručki.
2. ED-POB-85, 86 i 87: ćelije, redci i stupci mišem te lijepljenje iz Excela.
3. ED-POB-91 i 93: slike povlačenjem, Ctrl+V i izrezivanje.
4. ED-POB-78, 80 i 94 do 97: drugi krug i uređivanje na mjestu.
5. Ostalo.

## Granice

- Rad v4 ostaje v4. Što traži novo polje (obrubi, prijelom retka), radi samo u v5, a u starijem radu krug to kaže.
- Kurziv i formula u ćeliji, zaglavlje koje se ponavlja, bilješka ispod tablice i podslike i dalje nemaju zadatak (F, odjeljak 11).
- Zašto slike iz Worda nekad ne stignu do preglednika, treba provjeriti prije ED-POB-92.
- Izgled kruga i ručke radi se lokalno i Daniel ga vidi prije PR-a, kao u `E-kruzni-izbornik.md`.
