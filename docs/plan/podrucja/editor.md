# Područje 1: editor

Jedini plan za editor za pisanje. Cilj, faze i vrata su u [PLAN.md](../PLAN.md). Reprodukcija i evidencija imaju vlastito područje.

## Cilj

Student na mobitelu i računalu, bez izlaska u drugi alat: otvori zadatak, piše, citira, koristi Lektu uz oznaku prije slanja, odgovara na komentar, vidi rubriku i AI razinu, preda točnu verziju i vidi potvrdu; nastavnik vidi isti rad, komentare, rubriku i evidenciju. Test cijelog toka u CI-ju, pad blokira spajanje. Danielova provjera na telefonu prije 22. 2. 2027. (Izvor: `MASTER-5-DIO-2-EDITOR.md`, „Prihvat editora”.)

## Pravila

1. Prvo sučelje, editor vrhunski sa svim opcijama, reprodukcija vrhunska, sve ostalo dodaci. Gotovo je tek kad radi na stagingu i Daniel vidi na mobitelu; spojeno nije prihvaćeno. (Odluka vlasnika, `MASTER-5-DIO-2-EDITOR.md`.)
2. Bez AI postotka i presude; student vidi isti zapis kao nastavnik. (Isto.)
3. Jedan zadatak, jedan PR, zelen CI; neovisan pregled za prijavu, ovlasti, evidenciju, predaju i CI. (Isto.)
4. Kritično je sve što dira evidenciju, predaju, lijepljenje, povlačenje, sukob kartica, oporavak, diktat u tekst, prijavu, prava ili migracije: traži ODOBRENO na točnoj glavi. (`editor-istrazivanje/F-plan-zadataka.md` §1.)
5. Vizualni zadaci rade se lokalno i imaju snimke na 1440, 1250, 1050 i 400 px; izgled ostaje kao ogledni rad, dodaci idu u prozor. (Isto.)
6. Poslužiteljski dio postoji samo kad se mijenja ugovor, migracija, Word izvoz ili uvoz, ili dohvat DOI-ja; web ne počinje prije ugovora. (Isto.)
7. Motor ostaje postojeći Tiptap/ProseMirror. (PLAN.md, tehnološki temelji.)

## Namjerno ne radimo

Izvor: `REVIZIJA-EDITORI-WORD-LIBREOFFICE-LATEX-2026-12-29.md` §3.

- AI koji neograničeno piše tekst i gotove rečenice na razinama 0 do 2.
- Slanje teksta vanjskom AI-ju bez studentova znanja.
- Tiha mentorova izmjena studentova teksta (samo prijedlog koji student prihvati ili odbije).
- Službena ocjena u Ducturi (ostaje u Merlinu) i rangiranje studenata po sumnji ili ocjeni.
- OIB i drugi nepotrebni osobni podaci.
- Predložak koji krši pravila fakulteta i zatvoren format kao jedini izlaz.

## Rokovi

| Do | Sadržaj |
|---|---|
| 15. 1. 2027. | jezgra koja ne gubi rad: zadatak uz rad, struktura, outline, offline oporavak, povratak verzije, mobilni editor |
| 31. 1. | pisanje: kostur, bilješke, plan sesije, pomoć po AI razini, argument i izvor, provjera citata, Lekta u editoru |
| 15. 2. | revizija, prečaci, performanse, uvoz i izvoz, oznake izvora, tehničko pisanje |
| 22. 2. | komentari i nastavnik do kraja, generalna proba, zamrzavanje; proba na fakultetu |
| poslije 22. 2. | samo popravci i mjerena poboljšanja iz probe; nove opcije uz Danielovu odluku |

Preduvjet: 40 stavki i A01 do A10 iz [PLAN.md](../PLAN.md) do 15. 1. 2027.

## Popis zadataka

Jedini popis zadataka za područja 1 i 2 su kartice u `docs/plan/reprodukcija-i-editor/` (`RED.md` i `RED.jsonl`: ID, datoteke, gotovo kad, ovisi o, kritično, model, stanje). Mapu održava sesija „13 · Razrada zadataka”; ovdje se kartice ne prepisuju. Do spajanja te mape na main vrijedi dosadašnji `editor-istrazivanje/F-red.json`.

## Prihvat faze 1 po poslu (E01–E34)

Poslovi su iz `MASTER-5-DIO-2-EDITOR.md`; služe kao prihvat, a izvedba ide po karticama. Rok završava dokazom na stagingu. Brojevi WEB PR-ova i sesija (S01–S12) preneseni su iz izvora od 29. 12. i nisu ponovno provjereni.

| ID | Posao | Rok | Gotovo kad | Sesija |
|---|---|---|---|---|
| E01 | Zadatak uz rad: upute, rubrika, rok, minimum i AI razina vidljivi bez izlaska iz editora | 10.1. | Student na stagingu, mobilno i računalo, vidi svih pet podataka uz rad; test toka prolazi | S07, S06 |
| E02 | Struktura i naslovnica po fakultetu; veza računa prema fakultetu zapisana, AAI@EduHr se ne obećava kao gotov | 12.1. | Dva sintetička profila fakulteta daju točnu strukturu i naslovnicu; tekst ne tvrdi odobren AAI | S02, S04 |
| E03 | Outline, skok na poglavlje, broj riječi ukupno i po poglavlju | 12.1. | Rad s više poglavlja, skok točan, zbroj po poglavljima jednak ukupnom broju, mobilno radi | S03, S02 |
| E04 | Offline oporavak bez gubitka i bez duplikata | 13.1. | Prekid veze usred pisanja, povratak veze, tekst cijeli, nema duplih odlomaka, stanje spremanja istinito | S03, S05 |
| E05 | Povratak na stariju verziju kao nova verzija, WEB PR #3828 | 13.1. | Stara verzija vraćena kao nova, povijest nepromijenjena, predana verzija netaknuta | S03, S12 |
| E06 | Mobilni editor i pristupačnost tipkovnicom i čitačem, WEB PR #3687 dovršiti | 14.1. | Cijeli tok na 390 bez vodoravnog pomicanja, velike mete, natrag na vrh, automatska provjera bez kritičnih nalaza, Daniel provjerio na telefonu | S02, S11 |
| E07 | Kostur iz zadatka i rubrike, bez gotovog teksta | 20.1. | Kostur prati zadatak i kriterije, ne sadrži gotove rečenice, student ga može mijenjati | S07, S06 |
| E08 | Bilješke i izvori uz odlomak, samo studentu | 20.1. | Bilješka uz odlomak vidljiva samo studentu, mentor i drugi student je ne vide, test ovlasti prolazi | S03, S09 |
| E09 | Plan sesije i nastavak gdje je student stao | 22.1. | Ponovno otvaranje vraća na mjesto i plan sesije, bez gubitka stanja | S06, S03 |
| E10 | Pomoć kad student zapne, po AI razini, bez gotovih rečenica na razinama 0 do 2 | 24.1. | Svaka razina testirana, razina 0 bez pomoći, 1 Lekta, 2 prijedlozi bez pisanja teksta, 3 samo uz deklaraciju | S07, S08 |
| E11 | Argument, dokaz i stranica izvora, WEB PR #3845 popraviti | 24.1. | Tvrdnja povezana s dokazom i stranicom, contract-drift uzrok utvrđen, ugovor mijenjan samo uz dokaz | S07, S04 |
| E12 | Provjera izmišljenog citata prije predaje | 27.1. | Izmišljen citat označen prije predaje, pravi citat prolazi, poruka je savjet ili blokada prema pravilu kolegija | S07, S10 |
| E13 | Lekta u editoru: pravopis, dijakritike u stranim imenima uz čuvanje velikih slova, popravak označen prije slanja; Lekta #696 i #695, #704 provjeriti opseg | 29.1. | Popravak vidljiv prije slanja na poslužitelj, strana imena točna, student prihvaća ili odbija svaki popravak | S03, S07 |
| E14 | Revizija nakon komentara, prije i poslije, WEB PR #3848 spojiti i #3838 popraviti | 31.1. | Komentar, izmjena i usporedba prije i poslije vidljivi oboma, sistemski test zelen | S03, S07 |
| E15 | Prečaci kao Docs i Word, lijepljenje bez tuđeg formatiranja, evidencija zalijepljenog bloka, WEB PR #3843 popraviti | 3.2. | Prečaci rade, zalijepljen tekst čist, blok zapisan u evidenciji jednako za studenta i nastavnika | S03, S12 |
| E16 | Performanse na radu od 100 stranica, izmjereno | 5.2. | Mjerenje otvaranja i unosa na velikom radu zapisano s uređajem i verzijom, bez zastoja pri tipkanju | S03, S10 |
| E17 | Uvoz DOCX s evidencijom uvoza vidljivom nastavniku, WEB PR #3849 spojiti | 7.2. | Uvezen rad čitljiv, uvoz zapisan i vidljiv nastavniku i studentu, izvorni tekst nepromijenjen | S03, S12 |
| E18 | Izvoz DOCX, PDF i LaTeX vjeran oglednom radu, provjeren na pravim radovima, WEB PR #3841 spojiti | 9.2. | Sva tri izvoza uspoređena s oglednim radom na pravim primjerima, razlike zapisane | S02, S11 |
| E19 | Šest oznaka izvora na zapisu, web #3846 i server #2188 spojiti | 9.2. | Server prije klijenta, svih šest oznaka točno zapisano i prikazano, ugovor provjeren | S04, S12 |
| E20 | Tablice i graf iz tablice provjereni, natpis i izvor | 11.2. | Tablica i graf točni, natpis i izvor uz svaki, izvoz ih čuva | S02, S03 |
| E21 | Slike s natpisom i izvorom, slika bez izvora označena | 11.2. | Slika bez izvora označena prije predaje, s izvorom prolazi | S02, S07 |
| E22 | Vizualna formula s LaTeX-om iza nje, WEB PR #3840 | 13.2. | Formula se uređuje vizualno, LaTeX ostaje iza nje, izvoz točan, mobilno upotrebljivo | S03, S02 |
| E23 | Crtež povlačenjem, svaka promjena verzionirana | 15.2. | Crtež se mijenja povlačenjem, svaka promjena u povijesti kao i tekst | S03, S12 |
| E24 | Tehničke promjene u povijesti rada | 15.2. | Promjena tablice, slike, formule i crteža vidljiva u povijesti istim pravilima kao tekst | S12, S03 |
| E25 | Poravnanje i uvlake, WEB PR #3842 | 15.2. | Poravnanje i uvlake po oglednom radu na 390, 768 i 1440, izvoz vjeran | S02 |
| E26 | Komentari otvoren, riješen, zatvoren, povijest ostaje | 17.2. | Cijeli životni ciklus komentara testiran, zatvoren komentar i dalje čitljiv u povijesti | S07 |
| E27 | Prijedlog izmjene, student prihvaća ili odbija s razlogom | 17.2. | Prijedlog, prihvaćanje i odbijanje s razlogom vidljivi oboma, tekst se mijenja samo prihvaćanjem | S07, S03 |
| E28 | Draft checkpoint vidljiv oboma | 18.2. | Checkpoint spremljen, student i mentor vide istu verziju i vrijeme | S07, S05 |
| E29 | Red pregleda bez rangiranja studenata | 18.2. | Red pregleda po roku i statusu, bez poretka po sumnji ili ocjeni | S07, S06 |
| E30 | Rubrika do kraja, promjena ocjene uz dodatnu potvrdu i trag | 19.2. | Kriteriji studentu prije predaje, ocjena po kriteriju studentu, promjena traži dodatnu potvrdu i ostavlja trag; službena ocjena ostaje u Merlinu | S07, S09 |
| E31 | AI razine 0 do 3 u sučelju; pružatelja i trošak razine 3 odlučuje Daniel prije gradnje | 19.2. | Razina kolegija vidljiva i provedena u editoru; razina 3 ne radi bez Danielove odluke o pružatelju i trošku, uvijek s deklaracijom i ograničenjem | S07, Daniel |
| E32 | Tihi znak za velik zalijepljeni blok bez revizije, student vidi isti zapis i objašnjava, bez lažnih znakova na poštenim radovima | 20.2. | Pošteni testni radovi bez znaka, velik blok označen tiho, isti zapis oboma, razlog za razgovor, ne presuda, bez AI postotka | S12, S07 |
| E33 | Izvoz evidencije uz dodatnu potvrdu, trag u dnevniku | 20.2. | Izvoz traži dodatnu potvrdu, svaki izvoz u dnevniku pristupa koji student vidi | S09, S07 |
| E34 | Brisanje računa i zadržavanje predaje, WEB PR #3775 prije pravih podataka | 20.2. | Pravila zapisana i provedena, predaja zadržana prema pravilu, brisani račun ne otvara rad | S09, S04 |

Izlaz 22. 2. 2027.: jedan zapis s verzijama, testom cijelog toka, Danielovom provjerom na telefonu, rezultatom po poslu, P0 popisom, blokadama s vlasnikom i rokom i odlukom o probi. Bez jednog ukupnog postotka dovršenosti.

## Glavni rizici

Gubitak rada pri prekidu veze (E04); mobilni editor koji tjera studenta u Docs (E06); pomoć koja prekrši AI razinu (E10, E31); Lekta šalje tekst bez znanja studenta (E13); uvoz i lijepljenje prikriju podrijetlo (E15, E17, E19); lažan tihi znak (E32); izvoz nevjeran oglednom radu (E18, E25); tehnički elementi bez evidencije (E20–E24).

## Otvoreno (odlučuje Daniel)

| # | Pitanje | Do kada | Izvor |
|---|---|---|---|
| 1 | Pružatelj i trošak AI razine 3 | prije gradnje E31 | MASTER-5-DIO-2 |
| 2 | Prag tihog znaka i prihvatljiv broj lažnih znakova | prije pilota (E32) | MASTER-5-DIO-2 |
| 3 | Oblik izvoza evidencije | E33 | MASTER-5-DIO-2 |
| 4 | Koliko se čuvaju zapis i predaja | E34 | MASTER-5-DIO-2 |
| 5 | Fusnote kao P0 (pravo, humanistika) ili P1 | ovisi o pilot fakultetu | REVIZIJA §7 |
| 6 | Zotero uvoz za pilot ili poslije | — | REVIZIJA §7 |
| 7 | Ulazi li grupno istodobno pisanje u pilot (gradnju je vlasnik odobrio 24. 12.) | — | ISTODOBNO-PISANJE §10 |
| 8 | Faze rada: izvedene ili ih student bira | — | EDITOR-ISTRAZIVANJE §7 |
| 9 | MathLive i KaTeX za formule; vlastita SVG scena za crtež; DWG samo kao verzionirani prilog; bez živog Excel proračuna (preporuka istraživanja: da na sve) | prije E22 i E23 | TEHNICKO-PISANJE §15 |
| 10 | Granice veličine slike i uvoza, nakon mjerenja | — | TEHNICKO-PISANJE §15 |

Diktiranje na hrvatskom ne obećava se prije provjere na stvarnom uređaju (REVIZIJA §7).

## Izvori koje ovaj plan zamjenjuje

Popis i sudbina svake datoteke su u `POPIS-PLANOVA.md`. Stare datoteke ostaju dok `scripts/plan-pokrivenost.mjs` ne potvrdi da su njihovi zadaci i odluke preneseni.
