# Plan skripti i automatizacije za uštedu tokena

> Pravilo od 29.12.2026.: zadaci nemaju datumske rokove, radi se po redoslijedu, prioritetu, ovisnostima i valovima. Vanjski rokovi natječaja, konferencija i HZZ-a ostaju.

Datum: 29.12.2026.
Izvor: MASTER-5-OPERATIVNI-RED-ZADATAKA.md, 467 zadataka, 126 u prvom valu, 217 u drugom valu, 124 poslije.

Cilj: model ne radi mehanički posao. Skripta skuplja, broji, uspoređuje i provjerava. Model dobiva samo sažetak i sporne slučajeve.

## Pravilo

1. Determinističko prvo, Python ili Node skripta, bez modela.
2. Jeftin model samo za čišćenje i razvrstavanje, Haiku low.
3. Jak model samo za odluku, plan i recenziju kritičnog.
4. Svaka skripta ima ulaz, izlaz JSON ili Markdown, test i zapis verzije.
5. Skripta nikad ne spaja PR, ne šalje mail, ne briše i ne mijenja produkciju sama.

## Skripte po području

### 1. Operativni red i napredak

| Skripta | Radi | Ulaz | Izlaz | Ušteda | Rizik |
|---|---|---|---|---|---|
| red-parse.py | Raščlanjuje operativni red u zadatke | Markdown tablice | JSON zadataka | Model ne čita 637 redaka svaki put | Promjena oblika tablice, test oblika |
| red-status.py | Spaja zadatke s PR stanjem | JSON zadataka, GitHub API | Stanje po valu, blokade | Nema ručnog pregleda 467 zadataka | GitHub ograničenje upita, predmemorija |
| red-duplikati.py | Nalazi preklapanja C16, C23, DPIA i slično | JSON zadataka | Popis parova | Nema dvostrukog rada | Lažni par, čovjek potvrđuje |
| red-dnevni.py | Dnevni popis po sesiji i modelu | JSON, datum | Markdown po sesiji | Orkestrator ne slaže ručno | Kriv rok, izvor je red |

### 2. GitHub i PR valovi

| Skripta | Radi | Ulaz | Izlaz | Ušteda | Rizik |
|---|---|---|---|---|---|
| pr-stanje.mjs | Otvoreni PR, CI, sukobi, recenzije | Repozitoriji | Sažetak valova | Model vidi samo crvene i blokirane | Token pristupa, samo čitanje |
| pr-diff-sazetak.mjs | Datoteke, redci, područja u PR-u | Broj PR-a | Kratak sažetak | Recenzija ne čita cijeli diff | Sažetak sakrije bitno, kritično čita cijelo |
| pr-ovisnosti.py | Redoslijed server prije klijenta | PR popis, ugovor | Graf ovisnosti | Nema ručnog slaganja valova | Kriva ovisnost, provjera ugovora |
| ci-uzrok.mjs | Iz CI loga izvlači test i assertion | Log | Jedan uzrok po padu | Model ne čita tisuće redaka loga | Log nedostupan, javiti pošteno |

### 3. Staging i dokaz

| Skripta | Radi | Ulaz | Izlaz | Ušteda | Rizik |
|---|---|---|---|---|---|
| staging-sha.mjs | SHA weba i servera na stagingu | Staging adrese | SHA par i vrijeme | Nema nagađanja koja je verzija | Staging ne izlaže SHA, dodati endpoint |
| dokaz-paket.py | Slaže dokaz zadatka | SHA, testovi, slike | Markdown dokaz | Svaki zadatak isti oblik | Slika nije dokaz sama, treba test |
| e2e-izbor.mjs | Bira E2E testove po promijenjenim datotekama | Diff | Popis testova | Ne vrti se sve svaki put | Propušten test, noćni puni prolaz |
| mobilno-snimke.mjs | Snimke na 390, 768, 1440 | Rute | Slike i popis preljeva | Daniel ne traži ručno | Sintetički podaci samo |

### 4. Editor, Replay i evidencija

| Skripta | Radi | Ulaz | Izlaz | Ušteda | Rizik |
|---|---|---|---|---|---|
| replay-vjernost.py | Rekonstrukcija jednaka snimci | Zlatni logovi | Prolaz ili prva razlika | Model ne uspoređuje logove | Zlatni log zastario, verzija |
| log-rupe.py | Rupe, duplikati, redoslijed događaja | Log | Popis rupa | Mehanička provjera bez modela | Nepotpuna evidencija nije krivnja |
| performanse.mjs | Otvaranje i unos na velikom radu | Ogledni rad | Medijan i P95 | Brojke bez ručnog mjerenja | Uređaj mijenja brojku, zapisati uređaj |
| pristupacnost.mjs | axe provjera ruta | Rute | Kritični nalazi | Model vidi samo kritično | Automatska provjera nije cijela pristupačnost |

### 5. Citiranje, Lekta i činjenice

| Skripta | Radi | Ulaz | Izlaz | Ušteda | Rizik |
|---|---|---|---|---|---|
| citatnice.py | Citatnice prema literaturi | Rad | Nedostaje, necitirano, kriv oblik | 60 posto provjere bez modela | Pravila fakulteta kao paket |
| referenca-dohvat.py | Crossref, OpenAlex, Hrčak provjera | Referenca | Postoji, detalji, povlačenje | Jeftin dohvat, predmemorija | Hrčak 2 sekunde, NC izvan komercijalnog |
| tablice-provjera.py | Zbrojevi, postoci, indeksi, p vrijednosti | Tablice rada | Krive brojke | Računanje bez modela | Zaokruživanje, prag tolerancije |
| tvrdnje-izvlacenje.py | Rečenice s brojkama i citatom | Rad | Popis tvrdnji za jak model | Jak model vidi samo sporno | Izvlačenje propusti tvrdnju |

### 6. Dokumenti, mapa i registar

| Skripta | Radi | Ulaz | Izlaz | Ušteda | Rizik |
|---|---|---|---|---|---|
| dokumenti-indeks.py | Indeks Ductura dokumenata | Mapa datoteka | README i mapa podaci | Nema ručnog upisivanja | Duplikati, provjera poveznica |
| poveznice-provjera.py | Mrtve poveznice u dokumentima | Markdown | Popis mrtvih | Mehanički | Vanjska stranica privremeno pala |
| registar-usporedba.py | Sheet prema lokalnom popisu | Izvoz Sheet | Razlike | Model ne čita cijeli registar | Osobni podaci, samo lokalno |
| mail-sažetak.py | Novi odgovori po pošiljatelju | Gmail pretraga | Popis novih | Bez čitanja svega | Ne šalje ništa, samo popis |

### 7. Trošak i tokeni

| Skripta | Radi | Ulaz | Izlaz | Ušteda | Rizik |
|---|---|---|---|---|---|
| tokeni-izvjestaj.py | Tokeni po sesiji, modelu, zadatku | Zapisi sesija | Tablica troška | Vidi se gdje curi | Zapisi nepotpuni, označiti |
| kontekst-sazetak.py | Sažima duge dokumente u kartice | Dokument | Kartica s poveznicom na izvor | Model ne čita sve svaki put | Sažetak izgubi detalj, izvor ostaje |
| predmemorija-dohvata.py | Keš Crossref, GitHub, web | Upit | Odgovor iz keša | Nema ponovnog dohvata | Zastario podatak, rok keša |

## Redoslijed gradnje

1. Tjedan u prvom valu: red-parse, red-status, pr-stanje, ci-uzrok, staging-sha, dokaz-paket. Najveća ušteda odmah, operativni red i PR valovi.
2. Do drugi val: replay-vjernost, log-rupe, citatnice, referenca-dohvat, tablice-provjera, mobilno-snimke, pristupacnost.
3. Poslije: tvrdnje-izvlacenje s jakim modelom samo za sporno, tokeni-izvjestaj, registar i mail sažeci.

## Mjerenje uštede

Svaka skripta bilježi koliko je redaka, PR-ova ili referenci obradila i koliko je spornih poslala modelu. Cilj: model vidi najviše 10 posto stavki, ostalo prolazi deterministički ili pada s jasnim razlogom.

## Što skripta ne radi

Ne odlučuje o cijeni, pravu, slanju, spajanju kritičnog PR-a, ocjeni studenta ni sumnji. To ostaje Daniel, mentor i jak model kao recenzija, s dokazom skripte uz odluku.
