# Što je provjereno

Prototip `c974002c8eead089b9091c15bf010519beec7e0f` na grani `main` zasebnog privatnog projekta. Provjere su autorske i lokalne. Nema formalne neovisne recenzije ili produkcijskog CI-ja.

## Ponovi iz raspakirane mape

Potrebni su Node.js za testove logike te Python 3 za čitanje zapisa dokumenta. Editor se otvara i bez tih alata.

```sh
node checks.cjs dist provjera.docx
python3 provjeri_docx.py provjera.docx
```

`test.log` daje rezultate nad datotekama ove predaje. Provjere uključuju sintaksu skripti, podatke profila, FPZG i FPZ, pravilo za odabir teme, razdvajanje nastavničkih uputa, sastav oglednog rada, veze odlomaka, pojednostavnjeni uvoz izvora, zabranu uređivanja pri zaključavanju i prepoznavanje sukoba revizija. Test nad 499 × 7 kombinacija provjerava postojanje uvoda i zaključka te izostanak duplikata normaliziranih ključeva uz dodanu metodologiju. Ne prosuđuje akademsku prikladnost svake strukture.

Zasebna provjera otvara ZIP zapise generiranog DOCX-a, parsira XML, razrješava veze te provjerava stil, A4, prored, sliku, tablicu, fusnotu i numeraciju stranice nad umjetnim ulazom. U radnom okruženju dodatno su provjereni čitanje kroz python-docx, dimenzije tablice, slika i masni tekst.

## Ručno provjereni scenariji tijekom izrade

| Prolazak kroz prototip | Zapažanje |
|---|---|
| Računalo, tablet i uski prozor | Pregledani su rasporedi od 320, 390 i 430 px, prikazi od 768 i 1024 px te stolni prikaz od 1363 px. Pri prvom prolasku desna mobilna ploča nasljeđivala je nultu širinu stupca. Nakon ispravka potvrđena je stvarna širina ploče od 320 i 430 px. |
| Pisanje i navod | Unesen je ogledni tekst, dodan povezani navod van Detha s oglednom oznakom stranice i nakon ponovnog otvaranja potvrđeni tekst i navod. U prozoru 390 × 407 provjereni su novi red, upis i poništavanje. |
| FPZG | Pregledano je pet automatskih parametara uz zasebnu oznaku za margine. Uputa nastavnika i dodatno poglavlje pojavili su se u novom usporednom radu. |
| FPZ | Na upit FPZ ostaje odgovarajući diplomski profil. Ogledni projekt dobio je nastavnikov dodatak i tematske podnaslove. |
| Dvije uloge | Mentor je komentirao naslov i odlomak. Student je poslao izmjenu s razlogom. U prikazu mentora vidljiva je dodana rečenica. Prihvat je promijenio stanje razgovora u riješeno. |
| Pisanje i pomoćnik | Provjereni su prihvat prijedloga, prikaz samo komentara uvoda, kretanje između izmjena, usporedba duljine dviju rečenica i nacrt pitanja o alternativnom odlomku. |
| Predaje i izvoz | Provjerene su lokalna predaja na pregled i završna predaja. U dva DOCX-a preuzeta kroz sučelje pročitani su naslovi i tekst FPZ primjera te tablica 3 × 3, fusnota s hrvatskim slovima, Times New Roman 12 pt i prored 1,5 u FPZG primjeru. U tekstu drugog izvoza nisu pronađeni provjeravani ogledni komentari. |

Pregledi su obavljani u fazama izrade, uključujući osnovnu verziju `fc2bd28a2b640ab445433490086643a2323d03e5` i nastavak s dodatnim naredbama. Završne tekstualne izmjene i oznake brojeva obuhvaćene su posljednjom lokalnom provjerom paketa. Nije ponovljen svaki ručni scenarij nakon svake izmjene.

## NEPROVJERENO

Fizički iPhone i Android s izvornim tipkovnicama, mobilna diktacija i glasovi, VoiceOver i TalkBack, različita izdanja Microsoft Worda, dugotrajno uređivanje veoma velikog rada i potpuna kompatibilnost složenih DOCX dokumenata. Primjer nema mrežnu sinkronizaciju, provjeru stvarnih ovlasti ili isporuku poruka drugoj osobi. Uloga se mijenja u istom primjeru. Pojednostavnjena reprodukcija koristi poslane kopije. Za stvarno evidentiranje i oporavak vrijede postojeći sustavi Ducture.
