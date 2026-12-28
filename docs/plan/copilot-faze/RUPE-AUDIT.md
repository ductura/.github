# Ductura Copilot, audit rupa u planovima Faza 1 do 5

Datum: 2026-12-28
Pregledano: copilot-faza-1-plan do copilot-faza-5-plan, ukupno 2081 redak
Metoda: svaka rupa ima gdje u planu fali, važnost i prijedlog zadatka s ID i fazom. Važnost visoka znači blokira pilot ili prodaju, srednja znači boli u prvoj godini, niska znači kasnije.

## Sažetak

Planovi su jaki u ugovoru, jezgri, paketima, sučelju i poslužitelju. Rupe su uglavnom izvan koda: vrste radova izvan četiri, jezici, tko piše i održava pravila, pravna odgovornost, test s pravim studentima, cijena i razlog da fakultet plati, te što se događa kad student sve ignorira. Pokrivenost fakulteta je riješena krovno, ali dubinska polja izvan 6 pilot-polja nemaju vlasnika, rok ni budžet.

## Visoka važnost

### R-01 Vrste radova izvan četiri
Gdje fali: dodatak o vrsti rada u Fazama 1 do 3 ima samo seminar, završni, diplomski, doktorski, ostalo. Nema specijalističkog rada, eseja, podneska, stručnog izvještaja, projektnog rada, prikaza slučaja, recenzije, prijevoda s komentarom, umjetničkog rada s obrazloženjem, laboratorijskog izvještaja ni grupnog rada.
Zašto važno: fakulteti zadaju upravo te oblike, a pravila za diplomski rad na eseju stvaraju lažne alarme.
Prijedlog: COP-1.13, Faza 1, popis vrsta radova iz Lekta paketa i pravilnika fakulteta, WorkTypeId proširiti prije zaključavanja tipova u COP-1.5.

### R-02 Sva polja NN 3/2024 izvan 6 pilot-polja
Gdje fali: Faza 3 odjeljak 9 ima valove po broju fakulteta, ali bez popisa svih polja, bez vlasnika, roka i budžeta po valu. Medicina, građevina, elektrotehnika, poljoprivreda, veterina, farmacija, pedagogija, sociologija, filologija i ostala polja nemaju ni skeleton pravila izvan krovnog paketa.
Zašto važno: prodajna tvrdnja svi fakulteti pada na prvom pitanju dekana medicine ili građevine.
Prijedlog: COP-3.24, Faza 3, tablica svih polja NN 3/2024 s brojem fakulteta iz mape 135 prefiksa, redoslijedom valova i procjenom sati po polju.

### R-03 Tko piše i održava pravila
Gdje fali: Faza 3 kaže kako se pravilo piše, ne tko ga stručno piše i provjerava. Oko 302 pravila ne može napisati jedna osoba bez struke. Nema recenzenta po polju, nema godišnjeg pregleda, nema postupka kad se propis ili norma promijeni.
Zašto važno: krivo pravilo u pravu ili medicini šteti više nego nikakvo pravilo.
Prijedlog: COP-3.25, Faza 3, model autorstva: autor, stručni recenzent, datum pregleda, izvor, rok sljedećeg pregleda u svakom paketu.

### R-04 Pravna odgovornost za savjet
Gdje fali: nijedna faza ne kaže što ako student slijedi smjernicu i rad mu bude odbijen, ili smjernica proturječi uputi mentora. Nema ograde u sučelju da su upute fakulteta i mentora iznad Copilota.
Zašto važno: prvi spor s fakultetom.
Prijedlog: COP-4.8, Faza 4, tekst ograde u kartici i u uvjetima, pravna provjera prije pilota.

### R-05 Testiranje s pravim studentima
Gdje fali: Faza 2 ima 30 izmišljenih radova, Faza 4 E2E testove. Nema testa s pravim studentima, ni broja, ni privole, ni kriterija prolaza.
Zašto važno: izmišljeni radovi ne pokazuju buku ni razumijevanje kartica.
Prijedlog: COP-4.9, Faza 4, pilot test s najmanje 10 studenata iz 3 polja, mjerenje razumijevanja i prigušivanja, privola i GDPR osnova.

### R-06 Engleski radovi na hrvatskim fakultetima
Gdje fali: planovi pretpostavljaju hrvatski tekst, stemovi i whyHr. Studiji na engleskom i radovi na engleskom nisu spomenuti.
Zašto važno: dio fakulteta prodaje studije na engleskom, tamo Copilot šuti ili griješi.
Prijedlog: COP-1.14, Faza 1, jezik rada kao dimenzija, languageId hr i en u ugovoru, engleski stemovi tek u valu Faze 3.

### R-07 Cijena i prodajna vrijednost fakultetu
Gdje fali: nijedna faza ne kaže je li Copilot uključen u cijenu Ducture, dodatak ili besplatan, ni koju rečenicu prodaje nosi.
Zašto važno: bez toga se gradi funkcija bez kupca.
Prijedlog: COP-5.13, Faza 5, odluka o pakiranju i cijeni prije poslužiteljske konfiguracije, jer konfiguracija po kolegiju ima smisla samo ako se prodaje.

### R-08 Što ako student ignorira sve
Gdje fali: plan ima prigušivanje i max 3 kartice, nema odgovora na potpuno ignoriranje ni na isključivanje cijelog Copilota.
Zašto važno: ako se ne može ugasiti, studenti ga mrze, ako se ugasi zauvijek, fakultet pita zašto plaća.
Prijedlog: COP-4.10, Faza 4, gašenje po radu jednim klikom, tiho podsjećanje samo pred predaju, bez kažnjavanja i bez dojave mentoru.

## Srednja važnost

### R-09 Jezici osim hrvatskog i engleskog
Gdje fali: njemački, talijanski i manjinski jezici, radovi na jeziku struke.
Prijedlog: COP-3.26, Faza 3, samo detekcija jezika i tiho povlačenje na general, bez pravila, dok nema potražnje.

### R-10 Miješani jezik i citati na stranom jeziku
Gdje fali: Faza 2 ignorira citate, ali ne kaže za duge citate i tuđe odlomke u klasifikaciji.
Prijedlog: COP-2.14, Faza 2, prag udjela citata i isključenje iz bodovanja.

### R-11 Grupni rad
Gdje fali: nijedna faza ne kaže čiji je odabir područja i prigušivanje u grupnom radu.
Prijedlog: COP-4.11, Faza 4, odabir po radu, prigušivanje po studentu, bez postotka doprinosa.

### R-12 Pristupačnost izvan osnova
Gdje fali: COP-4.7 ima aria-expanded i fokus, nema čitača zaslona na hrvatskom, kontrasta kartica ni smanjenog kretanja.
Prijedlog: COP-4.12, Faza 4, provjera s čitačem zaslona i kontrastom prije pilota.

### R-13 Offline i slaba mreža
Gdje fali: Faza 5 ima rad bez mreže za pakete, Faza 4 ne kaže ponašanje kad worker ili IndexedDB ne radi.
Prijedlog: COP-4.13, Faza 4, tiho gašenje bez greške studentu, test s ugašenim IndexedDB.

### R-14 Performanse na jeftinom mobitelu
Gdje fali: Faza 2 ima ciljeve mjerenja, bez uređaja i bez granice veličine paketa pravila.
Prijedlog: COP-2.15, Faza 2, mjerenje na jeftinom Androidu, budžet veličine svih paketa u kilobajtima.

### R-15 Sigurnost paketa izvan potpisa
Gdje fali: Faza 5 ima potpis i hash, nema opoziva paketa, ni što ako je paket zlonamjeran regexom koji visi.
Prijedlog: COP-5.14, Faza 5, opoziv verzije, granice regexa i vremena evaluacije u validatoru Faze 1.

### R-16 Verzije i migracije pravila
Gdje fali: semver postoji, migracija prigušenih ruleId kad se pravilo preimenuje ili ukine ne postoji.
Prijedlog: COP-3.27, Faza 3, pravilo preimenovanja s aliasom i test migracije lokalne pohrane.

### R-17 Mjerenje kvalitete u produkciji
Gdje fali: Faza 3 mjeri na testnom skupu, u produkciji samo opcionalni RAZ-9 brojači.
Prijedlog: COP-5.15, Faza 5, kvartalni izvještaj prigušivanja po pravilu i ukidanje pravila s visokim prigušivanjem.

### R-18 Lažni alarmi po polju
Gdje fali: prag 2 na 100 je ukupan, ne po polju ni po vrsti rada.
Prijedlog: COP-3.28, Faza 3, prag po paketu, paket koji probije prag ne izlazi.

### R-19 GDPR i DPIA za lokalnu pohranu
Gdje fali: Faza 5 spominje DPIA za server, lokalni IndexedDB i sinkronizacija odabira nemaju pravnu osnovu ni rok brisanja.
Prijedlog: COP-4.14, Faza 4, zapis obrade i brisanje odabira s brisanjem rada.

### R-20 AAI i ISVU veza
Gdje fali: plan ne kaže dolazi li područje i vrsta rada iz AAI računa, ISVU kolegija ili zadatka, iako to uklanja nagađanje.
Prijedlog: COP-5.16, Faza 5, prednost podataka zadatka i kolegija nad klasifikacijom, AAI samo za ustanovu, bez OIB.

### R-21 Natjecanje s AI alatima
Gdje fali: plan uspoređuje Vale i textlint, ne ChatGPT i Grammarly koje student već koristi.
Prijedlog: COP-3.29, Faza 3, prodajna i funkcijska usporedba: Copilot ne piše tekst, radi offline, zna pravila fakulteta, AI alat to ne zna.

### R-22 Sukob pravila fakulteta i Copilota
Gdje fali: Faza 5 gasi pravilo po kolegiju, ali sukob krovnog pravila i pravilnika fakulteta u Fazama 1 do 4 nije riješen.
Prijedlog: COP-1.15, Faza 1, redoslijed prednosti: zadatak, fakultet, polje, područje, general.

### R-23 Rad bez poglavlja i vrlo kratak rad
Gdje fali: detectPhase pretpostavlja strukturu, esej od 800 riječi bez poglavlja nije opisan.
Prijedlog: COP-2.16, Faza 2, ponašanje za rad bez naslova i ispod praga riječi.

### R-24 Više metodologija u jednom radu
Gdje fali: COP-2.6 vraća jednu metodologiju, miješane metode su česte.
Prijedlog: COP-2.17, Faza 2, najviše dvije metodologije s redoslijedom.

## Niska važnost

### R-25 Umjetničko područje bez teksta
Gdje fali: krovni paket umjetnicko ima pravila, ali rad je često izvedba ili portfolio.
Prijedlog: COP-3.30, Faza 3, samo obrazloženje i dokumentacija izvedbe.

### R-26 Doktorski rad i izvorni znanstveni doprinos
Gdje fali: pravila za doktorski ne razlikuju monografiju i rad po člancima.
Prijedlog: COP-3.31, Faza 3, podvrsta doktorskog u valu.

### R-27 Plagijat i AI detekcija, granica
Gdje fali: plan kaže bez postotka, ali prodajni razgovor će tražiti detekciju.
Prijedlog: COP-5.17, Faza 5, zapisana granica i odgovor za prodaju, bez funkcije.

### R-28 Izvoz i ispis smjernica
Gdje fali: student ne može izvesti popis smjernica za konzultacije.
Prijedlog: COP-4.15, Faza 4, kopiranje popisa u tekst.

### R-29 Tamna tema i veličina slova
Gdje fali: COP-4.7 ne spominje temu editora.
Prijedlog: COP-4.16, Faza 4, kartica prati temu editora.

### R-30 Statistika za fakultet bez osobe
Gdje fali: RAZ-9 je opcionalan, fakultet će tražiti dokaz koristi.
Prijedlog: COP-5.18, Faza 5, zbirni izvještaj po kolegiju s najmanjim brojem studenata.

### R-31 Održavanje mape 135 prefiksa
Gdje fali: mapa se radi jednom, fakulteti se spajaju i mijenjaju naziv.
Prijedlog: COP-1.16, Faza 1, godišnja provjera mape skriptom.

### R-32 Testni radovi, pravi uzorci
Gdje fali: 30 izmišljenih radova, nema plana za dopuštene prave radove iz repozitorija.
Prijedlog: COP-2.18, Faza 2, uzorci samo uz dopuštenje i anonimizaciju.

## Broj rupa po važnosti

Visoka: 8, R-01 do R-08.
Srednja: 16, R-09 do R-24.
Niska: 8, R-25 do R-32.
Ukupno: 32 rupe.

## Redoslijed zatvaranja

Prije koda Faze 1: R-01, R-06, R-22.
Prije Faze 3 pravila: R-02, R-03, R-18.
Prije pilota: R-04, R-05, R-08, R-19.
Prije prodaje: R-07, R-21.
