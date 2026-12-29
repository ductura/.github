# Ductura Copilot, zatvaranje propusta, dio A

Datum: 2026-12-29. Daniel odobrio. Grana feat/copilot-zatvaranje-a, PR bez spajanja.
Izvori: pilot provjera, audit rupa i vrste radova od 2026-12-28 u
workspace/ductura/funkcije/.

## 1. Jedna taksonomija vrsta radova

Kanonska: 8 glavnih vrsta s 33 podvrste iz vrste-radova dokumenta odjeljak 6,
strojno taxonomy/vrste-radova.json. Shema je već nosila taj oblik u
requiredFor i workTypes, validator ga sada provjerava i semantički.

Zastarjele tri, označene u workspace dokumentima, popis gdje je što bilo:

| Zastarjeli oblik | Gdje je bio |
| --- | --- |
| 5 vrijednosti: seminar, zavrsni, diplomski, doktorski, ostalo | copilot-faza-1-plan, dodatak vrsta rada kao dimenzija; copilot-faza-2-plan, dodatak vrsta rada u jezgri; copilot-rupe-audit R-01 kao opis rupe |
| 8 ravnih vrijednosti: esej, seminar, podnesak, specijalisticki, zavrsni, diplomski, doktorski, ostalo | copilot-usporedba-internet, tablica rupa i prijedlog redoslijeda |
| 8 glavnih sa skraćenim popisima, oko 21 podvrsta | copilot-faza-1-plan, dodatak sve vrste radova i sve discipline |

U ductura/.github docs/plan/ isti dodaci žive u copilot-faze planovima i
DUCTURA-COPILOT.md; ovaj dokument i taxonomy/vrste-radova.json su uputa na
kanonsku, a oznake zastarjelosti u tim datotekama upisuju se istim tekstom
kao u workspace dokumentima kad se grana otvori. Podnesak postoji dvaput
namjerno: kratki_kolegijski/podnesak_osvrt i pravni_akt/podnesak.
Specijalistički ima dvije podvrste.

## 2. NN 3/2024 provjereno u službenom tekstu

Izvor: Pravilnik o znanstvenim i interdisciplinarnim područjima, poljima i
granama te umjetničkom području, poljima i granama, Narodne novine 3/2024,
članak 69: https://narodne-novine.nn.hr/clanci/sluzbeni/2024_01_3_69.html
Provjereno 2026-12-29, članci 2, 3, 5, 6 i 7.

taxonomy/nn-3-2024.json sada nosi svih 66 polja: prirodne 1.01 do 1.08,
tehničke 2.01 do 2.16, biomedicina 3.01 do 3.06, biotehničke 4.01 do 4.07,
društvene 5.01 do 5.14, humanističke 6.01 do 6.11, interdisciplinarno
7.01 do 7.04. Pilot polja potvrđena: economics 5.01, law 5.02,
psychology 5.07 (stari NN 118/2009 bio je 5.06), mechanical 2.11,
history 6.04, computing 2.09. Napomena za provjeru uklonjena.

Ispravak: umjetničko područje nema jednu oznaku oblika x.yy. Članci 5 i 6
dijele ga na 10 dijelova s poljima unutar dijela, na primjer kazališna
umjetnost 1.01 Gluma, što se sudara s prirodnim znanostima. Zato paket
umjetnicko ne nosi nnFieldCode, a dijelovi su popisani u taksonomiji.
Shema nnFieldCode obrazac je sada 1 do 7, validator odbija kod koji ne
postoji u taksonomiji i kod koji ne pripada području paketa.

## 3. Nejasni Lekta prefiksi, zatvoreno 2026-12-29

Svih 26 nejasnih prefiksa iz taxonomy/lekta-prefiksi-mapa.json provjereno je
po sluzbenom izvoru ustanove, izvor je upisan u mapu (JSON i MD).
Dodijeljeno podrucju, 5: evtos humanisticke (Evandeosko teolosko
veleuciliste, studij teologije), mvi humanisticke (protestantska teologija),
mapu umjetnicko (Muzicka akademija u Puli), vkjs drustvene (kriminalistika,
sigurnosne i obrambene znanosti), sociologija.json drustvene.
Ostaje general s razlogom, 21: iv, mev, more, oss, sois, unidu, unin, unisb,
unizd, veleknin, veleri, vevu, vhzk, vuka, vuv, vvg jer ustanova pokriva
vise podrucja pa student bira podrucje, i citati, izjave, naslovnice, radno,
trgovacko jer nisu ustanova nego pomocni paketi Lekte.
Nejasno: 0. Zbrojevi po podrucju preračunati u sazetku mape, validator
provjerava broj redaka, duplikate i podrucja.

## 4. Validator, puna provjera sheme

validate.py provjerava svaku ključnu riječ sheme koju paketi koriste, plus
anyOf, allOf, not, if/then/else, number i null tip, maxLength, maxItems,
uniqueItems, exclusive granice, multipleOf, patternProperties,
propertyNames i contains. Nepoznata ključna riječ u shemi je pad, pa se
shema ne može proširiti izvan validatora. Semantika: zabranjeni pojmovi,
whyHr, primjeri, kanonske vrste radova, NN kod i područje, ISCED-F,
languageId, countryId, extends lanci i hijerarhija, jedinstvenost,
granice predicate dubine 6 i 64 čvora.

Negativni primjeri: tests/pad/ ima 22 kategorije, svaka lomi jednu stvar.
Dokaz: python3 tests/run-tests.py daje PROLAZ za 1 pozitivan i PAD s
razlogom za svih 22. Svih 19 paketa Faze 3, 302 pravila, prolazi novi
validator s --provjeri-extends.

## 5. ISCED-F, languageId, svjetska arhitektura

Shema i tipovi nose countryId, languageId hr/en, iscedFCode i iscedFNote
uz nacionalnu nnFieldCode. Tipovi su u svijet.ts, types.ts ih uvozi.
Preslikavanje je u taxonomy/isced-f.json, izvor ISCED-F 2013, široka polja
provjerena na Eurostatu:
https://ec.europa.eu/eurostat/statistics-explained/index.php?title=International_Standard_Classification_of_Education_(ISCED)

Ispravci prema manifestu Faze 3: drustvene više nema jednu oznaku 03, jer
društvene znanosti padaju u 03, 04 i 01 po polju; interdisciplinarno više
nema 03; umjetnicko je 021, uže polje Arts, ne cijelo 02. Pilot polja:
economics 0311, law 0421, psychology 0313, mechanical 0715, history 0222,
computing 0613. Područja: prirodne 05, tehnicke 07, biomedicina 09,
biotehnicke 08, humanisticke 02. Ispravljene kopije 19 paketa s novim
poljima i preračunatim hashovima pripremljene su uz ovaj izvještaj u
workspace paketu, za primjenu na grani Faze 3, PR #333, ne na mainu, da se
Faza 3 ne duplicira u ovoj grani.

PR #332, svjetska arhitektura: CI zelen 10 od 10 checkova, provjereno
2026-12-29, spajanje po Danielovu odobrenju.

## Što ostaje

1. Oznake zastarjelosti u docs/plan/ planovima u repozitoriju, istim
   tekstom kao u workspace dokumentima.
2. Ogledni paketi examples/ s novim poljima countryId, languageId i
   iscedFCode.
3. types.ts uvozi svijet.ts i DisciplinePack nosi countryId, languageId,
   iscedFCode i iscedFNote, uskladjeno sa shemom u ovoj grani.
