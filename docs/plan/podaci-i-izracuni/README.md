# Podaci i izračuni u radu

Zamisao je odobrio Daniel 26. 12. 2026.: „Može, upiši u plan i napravi uzorak. Ali ne želim njima ništa plaćati, nego da mi napravimo to za obrazovanje što oni nude ovako”. Izrada počinje nakon 22. 2. 2027., nakon osnovnih funkcija uređivača i reprodukcije, i tek kad Daniel odobri izgled.

[Uzorak](uzorak.html) se otvara u pregledniku i radi na klik. Podaci u njemu su izmišljeni. **Izgled još nije odobren.**

## Pravila

- Gradimo sami. Nema vanjske plaćene usluge za izvođenje koda ni zasebnog poslužitelja za izračune.
- Izračun se izvodi u pregledniku. Podaci ispitanika ne napuštaju uređaj dok ih student sam ne priloži radu.
- Aplikacija računa i objašnjava postupak. Zaključak piše student, a rezultat se ne predstavlja kao istina (TEH-70).
- Uz svaku umetnutu brojku ostaje zapis: podaci, stupci, postupak, broj izostavljenih odgovora i verzija izračuna.
- Razlika u brojci je pitanje za razgovor, a ne ocjena ni optužba.

## Prva verzija

| Dio | Za koga | Što radi | Slike |
| --- | --- | --- | --- |
| Izračun u radu | student | Učita anketu, odabere pitanje običnim riječima te dobije tablicu, grafikon i brojke koje umetne u rad. Dodir na brojku pokazuje kako je nastala. Kad se podaci promijene, rad to javi i nudi „Obnovi”. | [1440](student-izracun-1440.png), [390](student-izracun-390.png) |
| Provjera brojki | nastavnik | Jednim klikom ponovi izračune iz priloženih podataka i vidi koje se brojke podudaraju. Uz brojku koja se razlikuje može studentu poslati pitanje. | [1440](nastavnik-provjera-1440.png), [390](nastavnik-provjera-390.png) |

Prva verzija nadograđuje ono što u WEB-u već postoji:

- `packages/app/src/host/editor/sheet-stats/` u pregledniku računa t-test, Welchov t-test i hi-kvadrat.
- `packages/app/src/host/analysis/` je stranica `/student/statisticka-analiza`, isključena zastavicom. Računa na poslužitelju.

Dva puta spajaju se u jedan zaslon, kako traži točka 2b u [NOVE-FUNKCIJE-2](../NOVE-FUNKCIJE-2.md). Uz to idu STE-STA-1 i STE-STA-2 iz [EKRANI-ZADACI](../EKRANI-ZADACI.md), N1 i N5 iz [LEKTA-MOTOR](../LEKTA-MOTOR.md) te TEH-70, TEH-85 i TEH-162 iz [TEHNICKI-RADOVI](../reprodukcija-i-editor/TEHNICKI-RADOVI.md).

## Kasniji koraci

Svaki korak dobiva vlastiti uzorak i odobrenje.

1. **Vježbe bez instalacije:** cijela grupa otvara isto okruženje za Python ili R u pregledniku.
2. **Provjera zadataka iz programiranja:** program se pokreće na pripremljenim primjerima, a student vidi koji ne prolaze.
3. **Pomoćnik koji računa:** brojka u odgovoru dolazi iz izvedenog izračuna i ima isti zapis kao svaka druga.

## Uvjeti i otvorena pitanja

- Vezanje brojke uz podatke mijenja dokument, a prilaganje podataka mijenja predaju. Oboje je kritično i traži neovisni pregled.
- Nastavnikova provjera traži da student podatke priloži. Prije toga treba odgovor iz DPIA-e o podacima ispitanika, rok čuvanja i uklanjanje imena i drugih osobnih podataka.
- Podaci promijenjeni nakon predaje ne mijenjaju predani rad.
- Svaki postupak ima test prema neovisno izračunatim vrijednostima. U uzorku se Welchov t-test i hi-kvadrat na oglednim podacima podudaraju sa SciPyjem.
- Za kasnije korake otvorena je licenca: Pyodide je pod MPL-om, koji sadašnje pravilo o licencama ne propušta. Izvođenje koda traži i izmjenu CSP-a za WebAssembly. Oboje se rješava prije izrade.
