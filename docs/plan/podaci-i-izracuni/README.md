# Podaci i izračuni u radu

Zamisao je odobrio Daniel 26. 12. 2026.: „Može, upiši u plan i napravi uzorak. Ali ne želim njima ništa plaćati, nego da mi napravimo to za obrazovanje što oni nude ovako”. Izgled je odobrio istog dana: „Ali mi se sviđa izgled, ideja je top, baš mi se sviđa”. Izrada počinje nakon 22. 2. 2027., nakon osnovnih funkcija uređivača i reprodukcije.

[Uzorak](uzorak.html) se otvara u pregledniku i radi na klik. Podaci u njemu su izmišljeni. **Izgled je odobren.**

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

## Uvoz podataka

Daniel, 26. 12. 2026.: „da li se može recimo uvesti podaci preko CSV, recimo iz Excelice ili iz Google ankete, znači pomoću toga, kada može biti automatizirano”.

| Put | Kako radi | Kada |
| --- | --- | --- |
| Datoteka CSV ili `.xlsx` | Student odabere datoteku, a ona se čita na uređaju. Google Forms i Excel izvoze takve datoteke. | prva verzija |
| Novi izvoz iste ankete | Student učita noviju datoteku. Aplikacija prepozna iste stupce, pokaže koliko je odgovora novo i ponudi „Obnovi” za sve brojke. | prva verzija |
| Povezana Google tablica | Student jednom poveže tablicu s odgovorima iz Google Formsa. „Provjeri nove odgovore” povuče nove retke, a brojke se mijenjaju tek uz „Obnovi”. | drugi korak, vlastiti uzorak |

Čitač CSV-a i `.xlsx`-a već postoji u `packages/app/src/host/editor/sheet-import/` (hrvatski zapis, decimalni zarez, Windows-1250) i ponovno se koristi. Za ankete treba:

- veće ograničenje od sadašnjih 200 redaka, 26 stupaca i 3000 ćelija, koje vrijedi za tablicu u radu; anketa se ne sprema u nju
- prepoznavanje vrste stupca (broj, izbor, više odgovora u jednoj ćeliji, ljestvica od 1 do 5, slobodan tekst, vrijeme ispunjavanja), koju student potvrđuje
- prijedlog da se pri uvozu izostave ime, e-adresa i drugi stupci koji otkrivaju ispitanika.

Povezana Google tablica koristi [Google Sheets API, koji se ne naplaćuje](https://developers.google.com/workspace/sheets/api/limits), i dopuštenje [`drive.file`](https://developers.google.com/workspace/sheets/api/scopes), samo za datoteku koju student odabere. Prije izrade treba riješiti Googleovu provjeru aplikacije, DPIA i isprobati da preglednik čita tablicu izravno, bez našeg poslužitelja. Javna poveznica na tablicu ne nudi se, jer bi odgovori ispitanika bili dostupni svakome tko je ima.

## Dopune

Svih osam odobrio je Daniel 26. 12. 2026.: „Može sve”. Sve su u [uzorku](uzorak.html). Rade se nakon prve verzije, istim redom.

Slike: čišćenje podataka ([1440](student-ciscenje-1440.png), [390](student-ciscenje-390.png)), hipoteze ([1440](student-hipoteze-1440.png), [390](student-hipoteze-390.png)), primjer za nastavu ([1440](nastavnik-primjer-1440.png), [390](nastavnik-primjer-390.png)).

1. **Čišćenje podataka:** dvostruki i prazni odgovori te nemoguće vrijednosti (npr. 250 sati tjedno). Student odlučuje, a svaka izmjena ostaje zapisana.
2. **Pomoć pri odabiru postupka:** student kaže što želi usporediti, a aplikacija ponudi postupak, objasni zašto i upozori kad uvjeti nisu ispunjeni.
3. **Ljestvice od 1 do 5:** zbrajanje više tvrdnji u jednu ocjenu, okretanje obrnuto postavljenih i provjera mjere li isto (Cronbachov alfa).
4. **Hipoteze:** uz svaku hipotezu stoji izračun koji je provjerava; vidi se koja još nema rezultat. Zaključak piše student.
5. **Opis uzorka:** tablica ispitanika (spol, dob, godina studija) jednim klikom.
6. **Otvoreni odgovori:** student ih razvrstava u teme, a aplikacija broji koliko se puta koja pojavljuje.
7. **Prilog radu:** upitnik, opis varijabli i postupaka slože se sami.
8. **Primjer za nastavu:** nastavnik podijeli iste podatke cijeloj grupi i vidi tko je do čega došao, bez usporedbe među studentima.

## Kasniji koraci

Svaki korak dobiva vlastiti uzorak i odobrenje.

1. **Vježbe bez instalacije:** cijela grupa otvara isto okruženje za Python ili R u pregledniku.
2. **Provjera zadataka iz programiranja:** program se pokreće na pripremljenim primjerima, a student vidi koji ne prolaze.
3. **Pomoćnik koji računa:** brojka u odgovoru dolazi iz izvedenog izračuna i ima isti zapis kao svaka druga.

## Uvjeti i otvorena pitanja

- Vezanje brojke uz podatke mijenja dokument, a prilaganje podataka mijenja predaju. Oboje je kritično i traži neovisni pregled.
- Nastavnikova provjera traži da student podatke priloži. Prije toga treba odgovor iz DPIA-e o podacima ispitanika, rok čuvanja i uklanjanje imena i drugih osobnih podataka.
- Nastavnik u primjeru za nastavu vidi studente abecedno, bez poretka i ocjene. Student ne vidi rezultate drugih.
- Podaci promijenjeni nakon predaje ne mijenjaju predani rad.
- Svaki postupak ima test prema neovisno izračunatim vrijednostima. U uzorku se Welchov t-test i hi-kvadrat na oglednim podacima podudaraju sa SciPyjem, a Cronbachov alfa s NumPyjem.
- Za kasnije korake otvorena je licenca: Pyodide je pod MPL-om, koji sadašnje pravilo o licencama ne propušta. Izvođenje koda traži i izmjenu CSP-a za WebAssembly. Oboje se rješava prije izrade.
