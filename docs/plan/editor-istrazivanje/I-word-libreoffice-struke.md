# I. Sve iz Worda i LibreOfficea za akademsko pisanje, za sve struke (23. 12. 2026.)

Zahtjev korisnika: editor ima sve što Word i LibreOffice imaju, a treba za akademski rad, za sve vrste radova, i lako se koristi. Literatura ide sama po pravilima fakulteta. Zadaci ED-POB-103 do 162 su u `F-plan-zadataka.md`, odjeljak 10c. Lektor je namjerno izostavljen i dolazi u zasebnom krugu.

**Kako je uspoređeno.** Popis za LibreOffice Writer su nazivi u izbornicima Uređivanje, Umetanje, Oblikovanje, Tablica i Alati te na karticama znaka i odlomka u službenoj pomoći. Za Word su pročitani sažeci službenih uputa o natpisima, popisima, kazalu, bilješkama, podcrtavanju, tijeku teksta i odjeljcima; ostalo o Wordu je opće znanje. Stanje editora je pročitano iz koda na web `main` (`d6e0828`). Nijedna funkcija nije isprobana u Wordu ni u LibreOfficeu.

## Literatura

Što već radi:

- Popis se slaže sam i nikad se ne upisuje rukom. Pri stilovima autor-godina ide po hrvatskoj abecedi, a pri brojčanima po prvom navodu. Red je provjeren pokretanjem: Cvitan, Čačić, Ćosić, Dujić, Džaja, Đurić, Lučić, Ljubić, Zorić, Žanić.
- Stil dolazi od ustanove, a podaci se dohvaćaju po DOI-ju, ISBN-u ili naslovu.

Što nedostaje:

| Danas | Treba | Zadatak |
|---|---|---|
| Treba pritisnuti „Dohvati podatke”, provjeriti i spremiti | Upiši ili zalijepi, podaci dođu sami, jedna potvrda | POB-105 |
| Čitanje cijele zalijepljene reference napisano je (`quick-citation`), ali nije ugrađeno | Ugraditi ga | POB-105 |
| Novi izvor nije u popisu dok nije naveden u tekstu, a razlog se ne vidi | Vidi se na svom mjestu, označen kao još nenaveden | POB-106 |
| Popis zna pet stilova. Lekta ima 71 potvrđen stil za 61 fakultet | Jedan izvor stilova za navod, fusnotu i popis | POB-107 |
| Kad stil nije dostupan, popis se crta u stilu FPZG-a uz napomenu | Jasan izbor, bez tuđeg stila | POB-107 |
| Samo jedan popis | Skupine kad ih fakultet traži (propisi, presude, mrežni izvori) | POB-108 |

## Word i LibreOffice: što imamo

| Funkcija | Word | LibreOffice | Editor danas | Zadatak |
|---|---|---|---|---|
| Podcrtavanje različitih oblika i boja | da | da | jedno obično, gdje ga poslužitelj podržava | POB-113 |
| Boja slova; marker | da | da | samo marker | POB-114, 115 |
| Kapitalke, razmak slova | da | da | nema; velika i mala slova postoje | POB-116 |
| Kopiranje oblikovanja | da | da | nema | POB-100 |
| Stilovi odlomka | da | da | naslovi, citat, popisi, okviri | POB-117 |
| Prored, razmaci, viseća uvlaka, obrub | da | da | poravnanje i uvlaka | POB-118 |
| Drži uz sljedeći, usamljeni redci | da | da | nema kao izbor | POB-119 |
| Oblici i brojevi popisa | da | da | točke i brojevi, razine | POB-120 |
| Tabulatori, vodoravna crta | da | da | nema | POB-121 |
| Rastavljanje riječi | da | da | nema | POB-122 |
| Odjeljci, zaglavlje i podnožje | da | da | po profilu fakulteta | ED-FAK-09, POB-123 |
| Stupci, brojevi redaka | da | da | brojevi samo u kodu | POB-124 |
| Tekstni okvir | da | da | okvir u tijeku teksta | POB-125 |
| Unakrsne reference | da | da | poglavlja, tablice, slike, formule, kod, okviri; broj se mijenja sam | POB-40, 41, 126 do 128 |
| Natpisi, popis slika i tablica | da | da | da | POB-43, 129 |
| Fusnote i krajnje bilješke | da | da | fusnote; bilješke na kraju samo u Wordu | POB-38, 39, 74 |
| Kazalo | da | da | iz pojmovnika | POB-131 |
| Popis pravnih izvora | da | kroz kazala | nema | POB-129 |
| Polja | da | da | nema | POB-132 |
| Automatski ispravci i vlastite kratice | da | da | hrvatski navodnici i tipografija | POB-133 |
| Napredno traženje, „Idi na” | da | da | traži i zamijeni, veličina slova, cijela riječ | POB-134 |
| Sortiranje teksta i tablice | da | da | nema | POB-88, 135 |
| Računi u tablici | da | da | samo u zasebnoj proračunskoj tablici | POB-139 |
| Zaglavlje tablice na svakoj stranici | da | da | nema | POB-137 |
| Grafikoni | da | da | stupčasti i linijski, kao slika | POB-140 |
| Oblici i dijagrami | da | da | nema | POB-144 |
| Izrezivanje i oznake na slici | da | djelomično | izrez nije ugrađen | POB-93, 142 |
| Praćene izmjene, usporedba | da | da | prijedlozi u komentarima, usporedba teksta | POB-54, 55, 73 |
| Provjera pristupačnosti | da | da | nema | ED-NOV-01, POB-160 |
| Zacrnjivanje osobnih podataka | dodatkom | da | nema | ED-NOV-04, POB-142 |
| Oznaka „NACRT” | da | da | nema | POB-161 |

## Po strukama

| Struka | Već ima | Dobiva |
|---|---|---|
| Matematika i fizika | formule, teoremi, jedinice | ED-FAK-08, POB-47, 95, 145, 146 |
| Programiranje | kod sa sedam jezika, pokretanje, uvoz ipynb | ED-FAK-07, POB-144, 147, 148 |
| Arhitektura i građevina | kartica Crteži s verzijama (DWG, DXF, SVG, PDF, PNG) | POB-141, 142, 149, 150 |
| Strojarstvo i elektrotehnika | formule, jedinice, crteži | POB-140, 142, 149, 152, ED-NOV-08 |
| Kemija, biologija, farmacija | kemijske jednadžbe | POB-141, 142, 151 |
| Medicina i zdravstvo | tablice, Vancouver | POB-137, 144, 156, ED-NOV-07 |
| Društvene znanosti i ekonomija | proračunska tablica sa statistikom | POB-139, 140, 153, 154 |
| Pravo | navodi u fusnotama | ED-FAK-04, POB-108, 129, 155 |
| Jezici i književnost | oznaka jezika, posebni znakovi | ED-FAK-10, POB-124, 157, 158 |
| Povijest i filozofija | fusnote | ED-FAK-03, 05, POB-131, 144, 158 |
| Umjetnost i dizajn | slike s izvorom | POB-141, 143, 150 |
| Glazba | slika | POB-159 |

## Lako za korištenje

1. Mnogo alata ne smije značiti mnogo gumba. Traka se ne širi: krug, „+” i „/” prvo nude ono što struka treba (POB-103), a ostalo je u „Svi alati”.
2. Tko zna Word, nađe alat pod Wordovim imenom (POB-104).
3. Vrijednosti koje traži fakultet već su postavljene. Student ih mijenja samo kad to želi, a odstupanje se označi.
4. Svaki alat radi po pravilu „jedna radnja, dva puta” iz `H-izravno-uredivanje.md`.

## Redoslijed

1. Literatura: POB-105, 106 i 107.
2. Lakoća: POB-103 i 104.
3. Reference i tablice: POB-126, 128, 136 i 137.
4. Boje i oblik teksta: POB-113 do 125, kao jedan paket promjena zapisa rada.
5. Po strukama: POB-139 i 142 do 159.

Nova polja u zapisu rada (35 poslužiteljskih zadataka, većina kritična) treba skupiti u što manje izdanja ugovora. Redoslijed određuje Poslužitelj.

## Što se namjerno ne preuzima

- Slobodan izbor fonta i istodobno pisanje više osoba: ranije odluke u `F-plan-zadataka.md`, odjeljak 10a.
- Skupna pisma i omotnice, makronaredbe, ukrasna slova (WordArt, Fontwork), ukrasni inicijali i ugrađeni objekti drugih programa: ne trebaju akademskom radu ili su sigurnosni rizik.
- Rječnik sinonima, prijevod i pravopis: pripadaju krugu o lektoru.

## Izvori

- LibreOffice pomoć: [Umetanje](https://help.libreoffice.org/7.6/en-US/text/swriter/main0104.html), [Oblikovanje](https://help.libreoffice.org/7.6/en-US/text/swriter/main0105.html), [Alati](https://help.libreoffice.org/7.6/en-US/text/swriter/main0106.html), [Tablica](https://help.libreoffice.org/latest/en-US/text/swriter/main0110.html), [učinci fonta](https://help.libreoffice.org/latest/en-US/text/shared/01/05020200.html), [tijek teksta](https://help.libreoffice.org/latest/en-US/text/swriter/01/05030200.html)
- Microsoft: [natpisi](https://support.microsoft.com/en-us/word/add-format-or-delete-captions-in-word), [kazalo](https://support.microsoft.com/en-us/office/create-and-update-an-index-cc502c71-a605-41fd-9a02-cda9d14bf073), [popis pravnih izvora](https://support.microsoft.com/en-us/word/create-a-table-of-authorities), [podcrtavanje](https://support.microsoft.com/en-us/word/underline-text-or-spaces), [tekst na okupu](https://support.microsoft.com/en-us/word/keep-text-together-in-word), [rastavljanje riječi](https://support.microsoft.com/en-us/word/control-hyphenation), [odjeljci](https://support.microsoft.com/en-us/word/use-section-breaks-to-change-the-layout-or-formatting-in-one-section-of-your-word-document)
