# Dopune glavnom redu

[Profili izvođača](MASTER-5-IZVEDBA.md) vrijede u sva tri načina rada. Ovo su provjere pokrivenosti i specifikacije za buduću izvedbu. Svaki red prvo se povezuje s postojećim zadatkom. Ako je dokaz potpun, nema novog posla. Ako je djelomičan, otvara se samo razlika. Bez automatskog povećanja opsega pilota.

## Copilot i 32 stavke iz #334

Oznake R-01 do R-32 ovdje označavaju nalaz Copilotova audita. Čuvati ključ COP, nikada spajati po samom broju nalaza. Redom provjeriti ugovor i nasljeđivanje pravila, prepoznavanje, sadržaj paketa, sučelje pa održavanje. Prije prve faze posebno provjeriti COP-1.13, COP-1.14 i COP-1.15. Mjerodavni kriterij i vlasnik nalaze se u odgovarajućem poglavlju izvornog plana. Za D i H odluku zadržava imenovani vlasnik.

| Stavka | Profil | Provjera | Nalaz |
|---|---|---|---|
| [COP-1.13](copilot-faze/FAZA-1-PLAN.md) | B | Vrste radova izvan četiri | COP/R-01 |
| [COP-1.14](copilot-faze/FAZA-1-PLAN.md) | B | Engleski radovi na hrvatskim fakultetima | COP/R-06 |
| [COP-1.15](copilot-faze/FAZA-1-PLAN.md) | K | Sukob pravila fakulteta i Copilota, redoslijed prednosti | COP/R-22 |
| [COP-1.16](copilot-faze/FAZA-1-PLAN.md) | B | Održavanje mape 135 prefiksa | COP/R-31 |
| [COP-2.14](copilot-faze/FAZA-2-PLAN.md) | B | Miješani jezik i citati na stranom jeziku | COP/R-10 |
| [COP-2.15](copilot-faze/FAZA-2-PLAN.md) | V | Performanse na jeftinom mobitelu i budžet veličine paketa | COP/R-14 |
| [COP-2.16](copilot-faze/FAZA-2-PLAN.md) | B | Rad bez poglavlja i vrlo kratak rad | COP/R-23 |
| [COP-2.17](copilot-faze/FAZA-2-PLAN.md) | B | Više metodologija u jednom radu | COP/R-24 |
| [COP-2.18](copilot-faze/FAZA-2-PLAN.md) | H | Testni radovi, pravi uzorci | COP/R-32 |
| [COP-3.24](copilot-faze/FAZA-3-PLAN.md) | B | Sva polja NN 3/2024 izvan 6 pilot-polja, valovi s vlasnikom i budžetom | COP/R-02 |
| [COP-3.25](copilot-faze/FAZA-3-PLAN.md) | D | Tko piše i održava pravila, model autorstva | COP/R-03 |
| [COP-3.26](copilot-faze/FAZA-3-PLAN.md) | B | Jezici osim hrvatskog i engleskog | COP/R-09 |
| [COP-3.27](copilot-faze/FAZA-3-PLAN.md) | K | Verzije i migracije pravila, preimenovanje ruleId | COP/R-16 |
| [COP-3.28](copilot-faze/FAZA-3-PLAN.md) | B | Lažni alarmi po polju, prag po paketu | COP/R-18 |
| [COP-3.29](copilot-faze/FAZA-3-PLAN.md) | D | Natjecanje s AI alatima, usporedba za prodaju | COP/R-21 |
| [COP-3.30](copilot-faze/FAZA-3-PLAN.md) | B | Umjetničko područje bez teksta | COP/R-25 |
| [COP-3.31](copilot-faze/FAZA-3-PLAN.md) | B | Doktorski rad i izvorni znanstveni doprinos | COP/R-26 |
| [COP-4.8](copilot-faze/FAZA-4-PLAN.md) | D | Pravna odgovornost za savjet, ograda u kartici i uvjetima | COP/R-04 |
| [COP-4.9](copilot-faze/FAZA-4-PLAN.md) | H | Testiranje s pravim studentima | COP/R-05 |
| [COP-4.10](copilot-faze/FAZA-4-PLAN.md) | U | Što ako student ignorira sve, gašenje po radu | COP/R-08 |
| [COP-4.11](copilot-faze/FAZA-4-PLAN.md) | K | Grupni rad | COP/R-11 |
| [COP-4.12](copilot-faze/FAZA-4-PLAN.md) | V | Pristupačnost izvan osnova | COP/R-12 |
| [COP-4.13](copilot-faze/FAZA-4-PLAN.md) | U | Offline i slaba mreža, pad workera ili IndexedDB | COP/R-13 |
| [COP-4.14](copilot-faze/FAZA-4-PLAN.md) | D | GDPR i DPIA za lokalnu pohranu | COP/R-19 |
| [COP-4.15](copilot-faze/FAZA-4-PLAN.md) | U | Izvoz i ispis smjernica | COP/R-28 |
| [COP-4.16](copilot-faze/FAZA-4-PLAN.md) | V | Tamna tema i veličina slova | COP/R-29 |
| [COP-5.13](copilot-faze/FAZA-5-PLAN.md) | H | Cijena i prodajna vrijednost fakultetu, Danielova odluka | COP/R-07 |
| [COP-5.14](copilot-faze/FAZA-5-PLAN.md) | K | Sigurnost paketa izvan potpisa, opoziv i granice regexa | COP/R-15 |
| [COP-5.15](copilot-faze/FAZA-5-PLAN.md) | K | Mjerenje kvalitete u produkciji | COP/R-17 |
| [COP-5.16](copilot-faze/FAZA-5-PLAN.md) | K | AAI i ISVU veza, podaci zadatka ispred klasifikacije | COP/R-20 |
| [COP-5.17](copilot-faze/FAZA-5-PLAN.md) | D | Plagijat i AI detekcija, zapisana granica | COP/R-27 |
| [COP-5.18](copilot-faze/FAZA-5-PLAN.md) | D | Statistika za fakultet bez osobe | COP/R-30 |

## Automatizacija iz #345

Plan sadrži 27 naziva. Prije izrade usporediti s postojećim naredbama iz #320 i dnevnim stanjem iz plana. Prednost ima proširenje postojećeg alata. Redoslijed izrade je A, B pa C. X ostaje izvan izvršenja za aplikaciju. Profil određuje tko bi gradio ili dopunio alat. Redovni prolaz je deterministički i troši nula modelskih poziva. Izlaz koji nedostaje označiti kao nepoznat. Sva imena su planska, dostupnost nije potvrđena.

| Alat | Red / profil | Ulaz → izlaz | Obvezna provjera |
|---|---|---|---|
| `red-parse.py` | A / B | Markdown tablice → JSON zadataka | 467 izvora, 467 različitih ključeva, ciklus i nepoznat ID zaustavljaju odabir |
| `red-status.py` | A / B | JSON zadataka, GitHub API → Stanje po valu, blokade | Spojen bez dokaza ostaje nepotvrđen |
| `red-duplikati.py` | A / B | JSON zadataka → Popis parova | Sličan naslov vraća kandidata, nikad samostalno zatvaranje |
| `red-dnevni.py` | A / B | JSON, datum → Markdown po sesiji | Isti ulaz daje isti poredak i izostavlja rezervirane stavke |
| `pr-stanje.mjs` | A / K | Repozitoriji → Sažetak valova | Promjena SHA poništava rezultat pregleda |
| `pr-diff-sazetak.mjs` | A / B | Broj PR-a → Kratak sažetak | Promjena kritične putanje uvijek traži puni pregled |
| `pr-ovisnosti.py` | A / K | PR popis, ugovor → Graf ovisnosti | Istodobna promjena iste datoteke isključuje paralelan rad |
| `ci-uzrok.mjs` | A / B | Log → Jedan uzrok po padu | Jednak potpis greške daje jedan nalaz bez tajni |
| `staging-sha.mjs` | B / K | Staging adrese → SHA par i vrijeme | Različita verzija bilo koje komponente blokira ponovnu uporabu dokaza |
| `dokaz-paket.py` | A / K | SHA, testovi, slike → Markdown dokaz | Nedostajući uređaj ili rezultat ostaje vidljiv |
| `e2e-izbor.mjs` | B / B | Diff → Popis testova | Izbor lokalnih testova ne smanjuje obvezni CI |
| `mobilno-snimke.mjs` | B / V | Rute → Slike i popis preljeva | Isti scenarij na 390, 768 i 1440, uz evidenciju stvarnog uređaja zasebno |
| `replay-vjernost.py` | B / K | Zlatni logovi → Prolaz ili prva razlika | Usporediti i sadržaj i formatiranje na međuverziji i kraju |
| `log-rupe.py` | B / K | Log → Popis rupa | Umetnuti rupu, duplikat i obrnuti redoslijed u sintetički zapis |
| `performanse.mjs` | B / B | Ogledni rad → Medijan i P95 | Mjeriti hladni i topli početak, p50 i p95 na istom radu |
| `pristupacnost.mjs` | B / V | Rute → Kritični nalazi | Priložiti ručni fokus i čitač zaslona uz automatizirani nalaz |
| `citatnice.py` | B / B | Rad → Nedostaje, necitirano, kriv oblik | Isti autor i godina ne smiju spojiti različite radove |
| `referenca-dohvat.py` | C / B | Referenca → Postoji, detalji, povlačenje | Nedostupan katalog nije nepostojeći izvor |
| `tablice-provjera.py` | B / B | Tablice rada → Krive brojke | Prazno polje, decimalni zarez, postotak i zaokruživanje |
| `tvrdnje-izvlacenje.py` | C / B | Rad → Popis tvrdnji za jak model | Kandidat nije presuda, student može odbaciti nalaz |
| `dokumenti-indeks.py` | B / B | Mapa datoteka → README i mapa podaci | Čuvati putanju, naslov, verziju i vlasnika |
| `poveznice-provjera.py` | B / B | Markdown → Popis mrtvih | Provjeriti i sidro, prolazni kvar prijaviti odvojeno |
| `registar-usporedba.py` | C / B | Izvoz Sheet → Razlike | Razlika je izvještaj, bez tihog prepisivanja |
| `mail-sažetak.py` | X / H | Gmail pretraga → Popis novih | Izvan ovog opsega, bez pristupa pošti |
| `tokeni-izvjestaj.py` | A / B | Zapisi sesija → Tablica troška | Nepoznato korištenje nikad se ne broji kao nula |
| `kontekst-sazetak.py` | A / B | Dokument → Kartica s poveznicom na izvor | Usporediti sažetak s izvornim uvjetima i iznimkama |
| `predmemorija-dohvata.py` | C / B | Upit → Odgovor iz keša | Promjena verzije ili dozvole poništava zapis, bez studentskog sadržaja |

## Revizija editora iz #342

Oznake su lokalne oznake provjere. Ciljni ID je mjesto za usporedbu opsega. Ne znači da je tražena funkcija već predviđena u cijelosti. P0 provjeriti prije probe, P1 predložiti za pilot, P2 nakon pilota. Kad ciljni ID ima kasniji val, izdvojiti odluku o najmanjem potrebnom dijelu bez tihog pomicanja cijele stavke.

| Oznaka | Veza / profil | Primjer prihvata |
|---|---|---|
| P0.1 | E03, E18 / U | Umetanje poglavlja i promjena natpisa osvježavaju sadržaj te popise slika, tablica i jednadžbi. |
| P0.2 | E03, E21, E22 / U | Premještanje cilja mijenja broj križne reference. Brisanje pokazuje prekinutu vezu. |
| P0.3 | E18, C09 / U | Fusnota i završna bilješka ostaju povezane nakon prelamanja, ponovnog otvaranja i izvoza. |
| P0.4 | E02, E18 / U | Primjena fakultetskog predloška čuva tekst, naslovnicu i početak numeracije. |
| P0.5 | E21, E22, 6-M19 / V | Čitač dobiva alternativu slike i formulu. Prije predaje student vidi što nedostaje. |
| P0.6 | E20 / U | Višestranična tablica ponavlja zaglavlje, sortiranje ne odvaja ćelije od retka, izvoz čuva natpis i izvor. |
| P0.7 | E04, 6-M24 / K | Nakon prekida i ponovnog otvaranja na telefonu ostaje točno jedna kopija svih promjena. |
| P1.1 | C05, C22 / B | Isti zapis iz Zotera i Mendeleyja prepoznaje se uz potvrdu korisnika. CSL profil određuje izgled. |
| P1.2 | E26, E27, 5-M11 / U | Odgovor, spominjanje, obavijest i prijedlog ostaju uz točan odlomak. Provjera pristupa ide K. |
| P1.3 | E03, E05 / U | Imenovana verzija vraća se kao nova, a cilj riječi prati odabrano poglavlje i sesiju. |
| P1.4 | E20 / U | Promjena ćelije odmah osvježava graf. Poništavanje vraća obje vrijednosti. |
| P1.5 | E18, 6-M27 / V | Provjeriti redoslijed čitanja, oznake i tablice. Ne navoditi PDF/UA sukladnost bez provjere. |
| P1.6 | G-IP, 6-M25 / K | Samo dopušteni tim piše istodobno. Poništavanje i povrat nakon prekida čuvaju tuđi rad. |
| P1.7 | E02, E18 / U | Prebacivanje iz čistog pisanja u konačni oblik ne mijenja sadržaj. |
| P2.1 | E03, E05 / U | Promjena redoslijeda kartica, snimka poglavlja i povrat iz fokusa čuvaju odabir. |
| P2.2 | E22, 6-M21 / V | Prije umetanja korisnik potvrđuje hrvatski diktat i prepoznatu rukopisnu formulu. |
| P2.3 | E18 / B | EPUB i ODT proći na istom radu s više poglavlja. Nerazriješena poveznica mora biti vidljiva. |

## Šest odluka iz #343

| Ideja | Veza / profil | Najmanji zasebni dokaz |
|---|---|---|
| 2 · Tvrdnja i dokaz | E11, E12 / U | Odlomak pokazuje povezani izvor. Izostanak dokaza otvara provjeru koju student može odbaciti. |
| 5 · Zastoj | 3-R05, 5-M39 / K | Mentor vidi objašnjiv razlog za razgovor. Prekid veze ili rupa u evidenciji ne postaju zaključak o studentu. |
| 6 · Stranica PDF-a | E11, C09 / B | Klik otvara točnu stranicu priložene verzije. Ako nema pouzdanog rezultata, ponuditi ručni odabir. |
| 7 · Izračuni | E20 / B | Pogrešan postotak pokazuje ćelije i nazivnik. Ispravan zaokruženi rezultat ostaje bez upozorenja. |
| 8 · Drugi fakultet | E02, C22 / U | Prikazati razlike prije primjene na kopiju. Izvornik i predana verzija ostaju isti. |
| 10 · Provjera predaje | M5-10, SP11 / K | Izmjena jednog znaka proizvodi novu verziju. Ranija potvrda ostaje vezana samo uz izvornu predaju. |

Za 1, 3, 4 i 9 izvor traži prihvat postojećega. Pronaći točan izvorni opis i dokaz prije dodjele. Broj ideje bez opisa nije dovoljan za gradnju.
