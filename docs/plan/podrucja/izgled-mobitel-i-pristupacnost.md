# Područje 5: izgled, mobitel i pristupačnost

Prenesene odluke, pravila i preostale stavke: [izgled-mobitel-i-pristupacnost-odluke.md](izgled-mobitel-i-pristupacnost-odluke.md).

Jedini plan za izgled svih zaslona, rad na telefonu i pristupačnost. Cilj, faze i vrata su u [PLAN.md](../PLAN.md).

## Cilj

Student i nastavnik mogu cijeli akademski tok obaviti na telefonu (responzivni web) i na računalu, a svi zasloni izgledaju i ponašaju se jednako. Cilj je WCAG 2.2 AA; usklađenost se ne tvrdi dok ne prođu ručne provjere i provjere s pomoćnom tehnologijom. (Izvor: [DIO 6](../MASTER-5-DIO-6-MOBILNO-PRISTUPACNOST.md), [pravila dizajna](../DIZAJN-PRAVILA.md).)

## Pravila

1. Izgled A (grafit, 26. 12.) vrijedi za studentske i nastavničke zaslone: jedna mirna podloga kao u editoru, naslov u Newsreaderu, redci s crtom od 1 px bez kartica, jedan glavni gumb po zaslonu, bijeli papir samo za studentov tekst, na uskom sve u jednom stupcu. Bočna traka i zaglavlje na mobitelu i editor ostaju kakvi jesu. ([izgled-a](../izgled-a/README.md))
2. Globalni standard v153, G81–G83 (30. 12.), za sve uloge i zaslone; „Moji zadaci” su uzorak za gustoću, poravnanje, pretraživanje, alatnu traku, dijaloge i fokus. ([DIZAJN-PRAVILA §7](../DIZAJN-PRAVILA.md#7-popisi-izbornici-i-dijalozi-u-aplikaciji))
3. G81, naglasak je plav: #55ACFF na tamnoj podlozi s tekstom #101923, #0066AD na svijetloj s bijelim tekstom, hover #83C3FF i #004E90. Ista zajednička vrijednost za glavnu radnju, odabir, ikone radnji i fokus. Promjena boje ne mijenja geometriju.
4. G82, napredak: poznat omjer boji se kontinuirano od sive preko plave do zelene, uz broj ili pristupačnu oznaku; nepoznat cilj ostaje neodređen.
5. G83, prvi ulazak: student otvara Moje zadatke u prikazu Popis na svim širinama; spremljeni odabir i početne stranice drugih uloga ostaju.
6. Zasad je odobrena samo tamna tema. Svijetli tokeni dodaju se kad se odobri; kontrast mora proći WCAG AA, a ako boja ne prolazi, mijenja se boja, ne provjera.
7. Liste i tablice: crte uvijek; na uskom redci, ne kartice. Izbornici u stranici guraju sadržaj, osim kontekstnih, alatnih traka, dijaloga, ladica i vodiča. Opasne radnje idu na kraj. ([DIZAJN-PRAVILA §3 i §5](../DIZAJN-PRAVILA.md))
8. Animacije po odabranom prototipu „Moji zadaci”; uvijek poštuju smanjeno kretanje. ([globalne animacije](../globalne-animacije/README.md))
9. Ikone bočne trake ostaju kakve jesu. ([IKONE](../IKONE.md))
10. Svi ID-evi zaslona su stabilni; novi zaslon dodaje se na kraj registra uz stvarni scenarij. ([ekrani](../ekrani/README.md), [registar](../ekrani/REGISTAR.md))
11. Pristupačnost radnog prostora: razdjelnik po obrascu WAI-ARIA „Window Splitter”, svako povlačenje ima zamjenu bez povlačenja, mete najmanje 44×44 px (24×24 px je donja granica po WCAG-u, v. „Otvoreno” 2), sve poštuje povećanje do 400 %. ([RADNI-PROSTOR §2](../RADNI-PROSTOR.md))
12. Interaktivni ekrani (26. 12.) bez bodova, znački, nizova dana i usporedbe studenata; grade se nakon osnovnih funkcija uređivača i reprodukcije. ([interaktivni ekrani](../interaktivni-ekrani/README.md))
13. Način unosa (diktiranje, čitač zaslona, pomoćna tehnologija, tipkanje na mobitelu) nikad nije znak nepoštenja; nema postotka umjetne inteligencije.

PR za sučelje opisuje zahvaćene zaslone i širine, tipkovnicu, čitač, kontrast i dodirne površine; editor, predaja, komentari, rubrika i Replay provjeravaju se na 390, 820 i 1440 px. Testovi se ne slabe. Vizualna promjena koja traži Danielovu provjeru ne spaja se bez nje.

## Namjerno ne radimo

- Nativni mobilni klijent za probu i prvi plaćeni pilot ne treba; desktop aplikacija ide poslije probe (web mora raditi u potvrđenim preglednicima).
- Mobitel nema siromašniji editor ni alate od računala.
- Na 400 px nema podjele zaslona ni razvlačenja.
- U ispitu i na zaključanom radu nema novih kartica ni izdvajanja u prozor.

## Redoslijed

Pravilo od 29. 12. 2026.: zadaci nemaju datumske rokove, radi se po redoslijedu, prioritetu, ovisnostima i valovima ([DIO 3](../MASTER-5-DIO-3-REPLAY-EVIDENCIJA.md)). Vanjski rokovi natječaja, konferencija i HZZ-a ostaju. Kao cilj ostaju i dvije točke: 15. 1. 2027. (tehnička provjera) i 22. 2. 2027. (proba pilota); drugih rokova nema (radna odluka orkestratora).

Prvo editor i reprodukcija (Danielova izmjena u PLAN.md): „izgled se doslovno može raditi na kraju svega”. Iznimka je izgled reprodukcije, koji se usklađuje sada. Započeti PR-ovi izgleda dovršavaju se, novi se ne otvaraju.

1. **Popis i matrica:** površine nužnog toka, širine, preglednici, uređaji (M01, M02).
2. **Temelj:** automatske provjere, kontrast, imena kontrola, fokus, mobilna početna (M03–M08, M22).
3. **Cijeli studentski tok na telefonu**, poruke stanja, povećanje 200 %, ručna provjera čitačem (M09–M12, M27).
4. **Zamrzavanje izgleda** pa mobilni editor, izvori, Lekta, komentari, ocjenjivanje, Replay, tablice i formule, diktiranje (M13–M21, M23–M26).
5. **Kvaliteta i uređaji** (M28–M32).
6. **Proba** i zapis prihvata; izjava o pristupačnosti i kontakt (M31, M33–M37).
7. **Poslije pilota:** neovisna provjera, paket za nabavu, odluka o mobilnom klijentu i desktopu (M38–M40).
8. **Završno vizualno uređivanje** (na kraju, s Danielom): zlatni naglasak koji je još samo u editoru i crni ili sivi dijalozi u tamnoj temi. Naglasak ostaje plav (G81). Vjerojatni uzrok dijaloga je u tokenima (`packages/ui/src/tokens/prototype.css`, primjena u `components/Dialog.module.css`, uz test `floating-glass.test.ts`); vizualno još nije potvrđen. Usporedba MAIN i NOVO je na grani `claude/design-studio-compare`.

## Popis zadataka

Puni opisi i ovisnosti: [DIO 6 §6](../MASTER-5-DIO-6-MOBILNO-PRISTUPACNOST.md). Kartice su u [ekrani-kartice.md](ekrani-kartice.md). Prijedlozi po zaslonima (oko 90 WEB/SRV zadataka, odobreni 19. 12.) su u [EKRANI-ZADACI](../EKRANI-ZADACI.md), studijski zaslon u [STUDIO-UGRADNJA](../STUDIO-UGRADNJA.md), radni prostor s karticama i podjelom zaslona u [RADNI-PROSTOR](../RADNI-PROSTOR.md), operaterski zasloni (prijedlog) u [OPERATER-EKRANI](../OPERATER-EKRANI.md), usporedba i paritet u [V3-VIZ](../V3-VIZ.md).

| ID | Zadatak |
|---|---|
| M01 | Popis površina nužnog toka i matrica provjere |
| M02 | Nejasne stavke (OC-89, ED-STUD-MOB-RED-STANJA, ED-STUD-MANJE-KONTROLA i druge) |
| M03 | Axe baza i vizualne CI provjere |
| M04 | Kontrast nužnog toka, obje teme i tema papira |
| M05 | Imena kontrola i dodirne površine (ED-STUD-KONTROLE-IMENA) |
| M06 | Tipkovnica, fokus i redoslijed (ED-STUD-VODIC-FOKUS) |
| M07 | Mobilna početna i manje kontrola (IDE-T8) |
| M08 | Mobilna stanja spremanja (R-51) |
| M09 | Studentski tok na telefonu od prijave do odjave |
| M10 | Poruke pogrešaka i stanja svake površine |
| M11 | Povećanje 200 % i veća slova (IDE-P6) |
| M12 | Proba mobilnog i pristupačnosti, popis kritičnih prepreka |
| M13 | Mobilni editor do kraja |
| M14 | Izvori, citiranje i bibliografija na telefonu |
| M15 | Lekta u mobilnom editoru |
| M16 | Komentari, prijedlozi i dorada na telefonu |
| M17 | Pristupačno ocjenjivanje i rubrika (OC-89, OC-1) |
| M18 | Pristupačan i mobilni Replay (R-24) |
| M19 | Tablice, slike, formule, grafikoni i crtež |
| M20 | Zamjene za povlačenje i složene geste |
| M21 | Diktiranje i pomoćni unos (DOC-11) |
| M22 | Smanjeno kretanje, teme i postavke prikaza |
| M23 | Performanse na slabijem telefonu (PERF-14) |
| M24 | Prekid, rad bez mreže i nastavak na telefonu |
| M25 | Grupni rad i mobilni sudionik |
| M26 | Javne stranice i pomoć na telefonu |
| M27 | Ručna provjera čitačem zaslona cijelog toka |
| M28 | Vizualna kvaliteta i uklanjanje složenosti |
| M29 | Matrica stvarnih uređaja |
| M30 | Referentni dokumenti na telefonu i s pomoćnom tehnologijom |
| M31 | Proba student i nastavnik na telefonu i računalu |
| M32 | Upute, demonstracijski i rezervni scenarij |
| M33 | Zamrzavanje kandidata i samo nužni popravci |
| M34 | Zapis prihvata za probu |
| M35 | Izjava o pristupačnosti i kontakt za prigovor (SIG-56) |
| M36 | Provjera sa studentima i nastavnicima, i korisnicima pomoćne tehnologije |
| M37 | Poštenje znaka po načinu unosa (SIG-75) |
| M38 | Neovisna provjera pristupačnosti |
| M39 | Odgovori za upitnik nabave |
| M40 | Mobilni klijent i desktop nakon prvog plaćenog pilota |

## Prihvat po poslu

Posao završava dokazom na stagingu. Dokaz sadrži verziju (SHA), ulogu, uređaj, sustav, preglednik, širinu i temu, pomoćnu tehnologiju, korake, doslovne snimke, izvještaj axe, ručni zapis tipkovnice, fokusa, čitača i dodira, nalaze po težini i preostalo ograničenje s vlasnikom. Kritična prepreka je sve što blokira potrebnu radnju; na kontrolnim točkama ih mora biti 0. Izjava o pristupačnosti (SIG-56, uz EN 301 549) dolazi tek uz provjereno stanje.

## Glavni rizici

- Loš tok na telefonu gura studenta u druge alate (M09, M13).
- Zelen axe bez ručne provjere daje lažan dojam (M03, M27).
- Netočno prikazano stanje spremanja (M08, M24) ili skrivena predaja (M09, M11).
- Replay radi samo na računalu (M18).
- Diktiranje se čita kao sumnjivo (M21, M37).
- Tvrdnje o preglednicima bez provjere (M01, M29, M39).
- Previše kontrola (M07, M28) i premalo kapaciteta.

## Otvoreno (odlučuje Daniel)

| # | Pitanje | Do kada | Izvor |
|---|---|---|---|
| 1 | Podržani preglednici i najmanje verzije | uz M01 | DIO 6 §10 |
| 2 | Ostaje li 44×44 px kao pravilo? Do odluke vrijedi iz pravila dizajna (mete najmanje 44×44 px); WCAG-ov prag 24×24 px je donja granica, a ispod nje je prepreka kritična | uz M05 | DIO 6 §10 |
| 3 | Dostupnost Android tableta i iPada za probu | uz M29 | DIO 6 §10 |
| 4 | Trošak vanjske provjere pristupačnosti | uz M38 | DIO 6 §10 |
| 5 | Kontakt za prigovor i rok odgovora | uz M35 | DIO 6 §10 |
| 6 | Mobilni klijent i desktop | nakon prvog plaćenog pilota | DIO 6 §10 |
| 7 | Zlatni naglasak i boja dijaloga | Završno vizualno uređivanje | zadatak orkestratora |

## Izvori koje ovaj plan zamjenjuje

[DIZAJN-PRAVILA](../DIZAJN-PRAVILA.md), [EKRANI-ZADACI](../EKRANI-ZADACI.md), [IKONE](../IKONE.md), [IZGLED-FIGMA](../IZGLED-FIGMA.md) i prilozi (inventar, stranice, uljepšavanje; odluke 27. i 28. 11., među njima „treba sve”), [DIO 6](../MASTER-5-DIO-6-MOBILNO-PRISTUPACNOST.md), [OPERATER-EKRANI](../OPERATER-EKRANI.md), [RADNI-PROSTOR](../RADNI-PROSTOR.md), [V3-VIZ](../V3-VIZ.md), [pristupačnost editora](../editor-istrazivanje/D-tijek-pristupacnost.md), mape `ekrani/`, `globalne-animacije/`, `ikone/`, `interaktivni-ekrani/`, `izgled-a/`, `usporedba-kartice/`, `verita-numeris-replikata/` (osim provjera) i predaje desnog panela u repozitoriju Ductus. Uzorci, prototipovi i ono o čemu ovisi kod ne brišu se. Popis i sudbina svake datoteke su u [POPIS-PLANOVA.md](../POPIS-PLANOVA.md). Stare datoteke ostaju dok `scripts/plan-pokrivenost.mjs` ne potvrdi da su njihovi zadaci i odluke preneseni.
