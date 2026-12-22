# Ductura Master Plan 2.0

**Datum presjeka:** 20. 12. 2026. (Europe/Zagreb) · **Status:** prijedlog izvršne koordinacije, objavljen kroz PR.
**Cilj:** dovršiti postojeći odobreni opseg što brže, uz dokazivu funkcionalnost, osobito na mobitelu, bez paralelnog zadiranja u isti kod.

Ovaj dokument je objedinjeni izvršni indeks, ne drugi kanonski plan ni drugi red zadataka. Odluke vlasnika imaju prednost, zatim [PLAN.md](PLAN.md), [PLAN-MIGRACIJE.md](PLAN-MIGRACIJE.md) i pojedini odobreni planovi, uz novije odluke iz [pravila sesija](../pravila/CLAUDE.md). Izvršni red ostaje lokalni `_raspored/red.json`; stavke se u njega unose kroz orkestratora, s postojećim ID-em. Ne zamjenjujemo ga neprovjerenom kopijom niti dupliciramo zadatke. Oznake MP služe samo grupiranju i ne aktiviraju nov proizvodni opseg. Staging i produkcija ostaju ugašeni/neizmijenjeni; ne naručujemo plaćene usluge ni fizičke testove. Novi izgled i novi raspored idu na vlasnikov lokalni pregled, prema pravilima sesija.

## 1. Izvršna osnovica i granice pouzdanosti

[STANJE.md](STANJE.md) je snimka od 25.–26. 11., ne aktualan popis. Lokalni `red.json`, vlasništvo radnih stabala i aktivne rezervacije nisu bili dostupni zbog limita Desktop Commandera. Ne proglašavamo nijednu fazu potpuno završenom samo zato što je pojedini PR spojen. GitHub snapshot je vremenski ograničen i uspoređuje se prije svakog naloga.

| Repo | main pri prvom presjeku (20. 12.) | Otvoreni PR-ovi | Dokaz |
|---|---|---:|---|
| WEB [Institution_front_web_chrome](https://github.com/ductura/Institution_front_web_chrome) | `fd92cd7cb83989097a56513579ba4bd3132795da` | 32 (25 nacrta; 29 prema mainu) | [CI #50658781272](https://github.com/ductura/Institution_front_web_chrome/actions/runs/50658781272) u redu pri presjeku; stariji zeleni run nije potvrda najnovijeg maina |
| SRV [Institution_server](https://github.com/ductura/Institution_server) | `bab681d88ca89f82d35f0a9387c90f2e4b4f3539` | 10 (6 nacrta) | [CI #50650859879](https://github.com/ductura/Institution_server/actions/runs/50650859879) i [PDF/A #50650859851](https://github.com/ductura/Institution_server/actions/runs/50650859851) PASS; [automatsko izdanje](https://github.com/ductura/Institution_server/actions/runs/50650859848) FAIL na komentaru, odvojeno od CI-ja |
| [Preloader](https://github.com/ductura/Preloader) | `8d3399e1ee72145f2e047ab4c6a12b319f9beb81` | 1 | [CI #49938639436](https://github.com/ductura/Preloader/actions/runs/49938639436) PASS |
| [.github](https://github.com/ductura/.github) | `c433f1a5d0cb063adf4328874918e90f363e9f85` | 11 | [self-test #50576941029](https://github.com/ductura/.github/actions/runs/50576941029) PASS |

Ovo je presjek četiri repoa, ne zbroj svih repoa ili svih zadataka. Potvrđeno spojeni WEB #2663 (sva poglavlja kod studenta), #2628–2633 (studentske faze 6–7), #2609 (Nastava i zajedničke animacije), #2635/#2636/#2643 (dijelovi Worda), #2649–2651 (mentor/predaja) i #2652 (obavijesti). SRV #1850 izvoz v5, #1817 test izvoza mentora, #1827 Studio uvoz. WEB #2403 uključuje ADM-ROK-1, ADM-PRG-1 i OPR-TOP-1; vlak #2539 uključuje STE-STA-1, STE-KOD-1, STE-DNP-1, STE-UPS-1 i STE-NOV-4; vlak #2612 uključuje NTE-UPU-1. Pratiti parent vlak i sadržaj, jer sam pojedinačni zatvoreni PR nije dovoljan dokaz. To su dokazi pojedinih spajanja, ne potvrda pariteta cijelog proizvoda.

### Semantika statusa

- **SPOJENO:** konkretan PR, merge SHA i datum na ciljnoj grani; ne podrazumijeva stvarni sistemski test.
- **RADI / OTVOREN PR:** vlasnik ili grana već postoje; nova sesija radi samo QA ili drugu nerelevantnu putanju.
- **SPREMNO ZA TRIJAŽU:** preduvjeti se provjere, rezervira se putanja, potvrdi izvorni ID i tek onda piše kod. Nije automatska dozvola za spajanje.
- **BLOK / ČEKA ODLUKU:** nedostaje ugovor, potvrda, vlasnik, vanjski uvjet ili prihvat.
- **PRIJEDLOG:** ne ulazi u produkcijski opseg bez odgovarajuće odluke.
- **NEPROVJERENO:** nema aktualnog dokaza; nikad ne pretvarati u SPOJENO.

## 2. Glavni kritični put (prioritet, ne zabrana paralelnog rada)

1. **MP-00 – osnovica:** svježi main, trijaža red.json, postojeći PR-ovi i rezervacije. Crveni obvezni CI se rješava prije spajanja; ne pokretati novu kopiju rada.
2. **MP-01 – pouzdanost i paritet:** A01–A10 (lokalni stvarni stog), studentski i nastavnički editor prema oglednom radu i potvrđenim prototipovima; spremanje, mrežni prekid, predaja/dorada, reprodukcija iz istih događaja. Svaka samostalna funkcija koja nije blokirana može ići u paralelnom valu.
3. **MP-02 – dokument kao jedna jezgra:** izvoz, profil fakulteta, Lekta, Word, naredbe, sadržaj i ugovori. Ne izmišljati drugu shemu dokumenta, traku naredbi ili motor reprodukcije.
4. **MP-03 – dovršetak ekrana:** student/nastavnik, zatim ovlašteni admin/operater. Parovi UI–SRV idu ugovor → klijent → sistemski test; ponovna uporaba zajedničkih komponenti.
5. **MP-04 – napredne funkcije:** već odobreni dijelovi prema svojim ovisnostima (Studio, akademski alati, analitika). RAD čeka njegova izričita vrata; pravno ili vlasnički uvjetovani prijedlozi ostaju BLOK. **Ne vraćamo ukinutu opću zabranu poslije F4** (pravila §8, 10. 12.); pojedina posebna vrata ostaju.
6. **MP-05 – pilot:** proba stvarnog toka planirana 22. 2. 2027.; 15. 1. 2027. kontrolna točka iz kanonskog plana. Ne smanjujemo potvrđeni pilot opseg. Pilot za stvarne podatke, infrastruktura, pravna mišljenja i vanjske integracije imaju zasebne odluke; ne uključujemo staging. Na svakoj kontrolnoj točki izmjeriti stvarnu propusnost i ažurirati procjenu, ne obećavati datum za neprocijenjeni backlog.

## 3. Registar radnih cjelina i ovisnosti

Svaku cjelinu orkestrator razlaže na već postojeće task ID-eve. Za svaku pojedinačnu stavku u stvarnom redu bilježi: izvor/ID, prioritet, odgovornu sesiju i repo, točan opseg putanja, rezervaciju i ovisnosti, granu/PR/head SHA, kriterije prihvata (mobitel gdje je relevantno), testove i neovisni pregled ako je kritično, status s dokazom. Ako ID ili status nije dokaziv, zapisati NEPROVJERENO, ne generirati duplikat. Tablice su operativna karta, ne zbroj zaostalih zadataka.

| MP | Prioritet / vlasnik | Izvorni zadaci i referenca | Ovisnost i prihvat | Stanje / trag |
|---|---|---|---|---|
| 00-A | P0 Orkestrator + Graditelj | [PLAN](PLAN.md), [STANJE](STANJE.md), [F4 WEB](valovi-f4-web.md), [F4 SRV](valovi-f4-srv.md), [osnovica](OSNOVICA-FAZE-1.md) | osvježen red, točni SHA, odvojeni statusi CI/merge/sistem; popis sukoba | NEPROVJERENO lokalni red; GitHub snimka gore |
| 00-B | P0 platforma | [.github#94](https://github.com/ductura/.github/issues/94), [#46](https://github.com/ductura/.github/issues/46), [#98](https://github.com/ductura/.github/pull/98) | bez slabljenja obveznih provjera; kritični workflow ima neovisan pregled | #94 već pokriven na mainu: tests-table.yml poziva tests-table-self-test.mjs, self-test.yml koristi reusable, test pokriva fixture; ne implementirati ponovno ([14 fixture poslova i oba ci-ok](https://github.com/ductura/.github/actions/runs/50576941029)); #98 otvoren, ne oživljavati paralelno |
| 01-A | P0 Lab-editor + obl. logika | ED-OGL-11..27, ED-STUD, NAR-1..10 [EDITOR-STUDENT-PLAN](EDITOR-STUDENT-PLAN.md), [editor-dorada](editor-dorada.md), [V3-VIZ](V3-VIZ.md) | isti dokument, sva poglavlja, svi alati iz oglednog; lokalno vizualni paritet; ne mijenjati evidenciju u vizualnom zadatku | #2663 spojeno; #2665, #2444/2445, #2522, #2295/2296, #2443 otvoreno |
| 01-B | P0 Editor-nastavnik + NAS | ED mentor, komentari, prijedlozi, dorada, pregled predaje; ED-42/43 iz [PLAN](PLAN.md) i [editor-dorada](editor-dorada.md) | točna verzija rada; pripadnost, dozvole, idempotentne radnje; mobilna traka/dijalozi i izvor komentara | #2667/2668, #2577 otvoreno; #2649/2650 spojeni |
| 01-C | P0 Lab + Graditelj | REP-1..6 i TEMA-1; [reprodukcija](../prototip/reprodukcija/README.md), P-D7, val 9 | jedan motor: cijeli rad, sesija, odlomak, rečenica; restore/suggestion kao zabilježeni događaj; zadnja potvrđena revizija; 1→2→1, pause/resume, dugi rad, bez gubitka odabira | WEB #2624/2625 otvoreni; najprije QA i integracija |
| 01-D | P0 Poslužitelj + Graditelj + STD/NAS | A01–A10, [FAZA3](FAZA3-A01-A10.md), P-D1..8, INT, valovi 1–5/8 [PLAN-MIGRACIJE](PLAN-MIGRACIJE.md) | lokalno dokazati save→potpis→predaja→nastavnik→dorada→ponovna predaja; A01–A10 na aktualnoj trojci SHA (Preloader sistem.yml ima stare zadane refove, stoga eksplicitno zadati sva tri SHA), potpis potvrđene revizije; negativni scenariji i oporavak | stari prolazi nisu dokaz trenutnih glava; ne uključivati stvarne podatke |
| 02-A | P0/P1 editor-core, SRV | Word 1.0, ED-FAK val 1/3/4, export/shematski dio, [PLAN-MIGRACIJE](PLAN-MIGRACIJE.md) | jedinstveni model stranice/profila (font, margine, numeriranje od Uvoda); DOCX/PDF iz iste revizije, slike/tablice/fusnote/reference i prijelomi; bez gubitka unosa | WEB #2635/2636/#2643, SRV #1850 spojeni; SRV #1824/#1830 nacrti, provjeriti zastarjelost |
| 02-B | P1 Lab-editor + Lekta + SRV | D0..12, L1..4, A1..3, E1..8, N1..10, P1/P2/P4, S1..5 [LEKTA-MOTOR](LEKTA-MOTOR.md) | D0 puna provjera izvoza, D1/L4; L2 adapteri → L1 zajednička jezgra; L3 pravila paralelno s L1; D2 nakon L1, D3 nakon L3; D4/D5/P1/P2/P4, D7/D10/D8/D6/D9/D11/D12; nalazi vode na mjesto u radu; FPZG prvi | #2544 otvoren; pin i profil provjeriti; ne kopirati motore, ne paliti Lekta staging |
| 02-C | P1 editor-core + SRV | ED-FAK-01..10 – 36 praznina/10 prioritetnih zadataka; [PR #209](https://github.com/ductura/.github/pull/209) | nakon ED-OGL-11..27: val 1 izvoz/citatni stilovi/CSL; 2 vrste izvora/DOI/ISBN; 3 STEM, jedinstvena shema; 4 odjeljci/RTL/jezik; 5 humanistika/niše. Točno mapiranje ED-FAK ID-eva iz lokalnog reda, ne izmišljati na temelju broja praznine | dokumentacija #209 otvorena, ne znači implementirano |
| 02-D | P1/P2 editor-core + Lab-editor | ED-KRUG-01, ED-POB-01..61, ED-NOV-01..21 (82 WEB + 29 SRV zadataka u F-red.json, 17 kritičnih) iz [#209](https://github.com/ductura/.github/pull/209); 125 idejnih redaka u [EDITOR-IDEJE](EDITOR-IDEJE.md) | val 6 interakcija/mobitel, 7 paste/recovery/perf; 8 Lekta prije predaje nakon FAK1; 9 izvori nakon FAK1/2; 10 bogati sadržaj nakon FAK3/5; 11 izvoz/mentor nakon FAK1/4; 12 studij pisanja nakon FAK3/5; 13 niše nakon FAK5. 186 prijedloga: 161 pokriven novim zadacima, 25 već drugim; bez dvostrukog brojanja. Prvo paritet + registar naredbi | NEPROVJERENO pojedinačne implementacije; ne otvarati prije provjere postojećih zadataka |
| 03-A | P1 STD/NAS/DS/SRV | [EKRANI-ZADACI](EKRANI-ZADACI.md): NTE-*, STE-*, PAR-*, STU-TIJEK-* (oko 90 uključujući Studio) | val 1 nastavnik A (9), val 3 student A (11) paralelno; val 2 parovi SRV→WEB obje uloge; val 4 tijek/materijali; val 5 15 kritičnih; val 6 29 B/C prema pilotu. Zasebni dizajn/LOGIKA i test touch | WEB #2659–2662/#2664 studentski; #2666/#2669 nastavnički; #2628–2633 i #2609 spojeni |
| 03-B | P1/P2 SRV/PIS/DS | 97 zadataka (38 kritičnih) [ULOGE-ZADACI](ULOGE-ZADACI.md), [OPERATER-EKRANI](OPERATER-EKRANI.md) | V1 12 bez SRV; V2 37 SRV-first parova; V3 26 kritičnih; V4 20 PLT-* iza PLT-ULO-1-SRV, 12 kritičnih; vanjski nadzor/konfiguracija i vlasničke odluke zadržani. OPR/ADM duplikate spojiti po ruti | #2402 (OPR-VER-1) otvoren; ne ponavljati. Ne širiti ovlasti/promatrati stvarne podatke |
| 03-C | P1 DS (isključivi UI vlasnik) | DIZ-POKRET-1..6 [globalne animacije](globalne-animacije/README.md), [DIZAJN-PRAVILA](DIZAJN-PRAVILA.md), [Figma](IZGLED-FIGMA.md), [inventar](IZGLED-FIGMA-INVENTAR.md), [ikone](IKONE.md) | koristiti kanonske prototipove; 111 predložaka ruta; animacija ne prikriva greške, ne prekriva sadržaj i poštuje reduced-motion; na mobilnom očuvati sidebar, scroll i odabir | #2609 spojeno, opseg pojedinih ruta NEPROVJEREN; bez paralelnog redizajna |
| 04-A | P1/P2 LE/NAS/STD/DS/SRV | S1..S7 [STUDIO-UGRADNJA](STUDIO-UGRADNJA.md), 60 radnji | S1–3/5 neovisno gdje mogu; S4 prijenos teksta s evidencijom kritično; S6 tema; S7 bilježnica i pohrana SRV. Postojeći Studio, ne ponovna izgradnja | #1840 SRV otvoren; #1827 uvoz spojen |
| 04-B | P2 Studio Connect/SRV/LE | [STUDIO-V12-CONNECT](STUDIO-V12-CONNECT.md): paketi 0→3→6/5→1→2→4→3b→7/8 | zasebna lokalna Studio aplikacija; most .ductura, samo paket 3 u pilotu; ručni uvoz s tragom izvora, idempotencija, iPad olovka nakon odobrenja; nikad nadzor računala | razlikovati od ugrađenog Studija S1..7; ne proglašavati sve pakete dovršenima |
| 04-C | P2 DS/PIS/LE/SRV | RAD-0, RAD-UI/BOK/PLO/KAR/POD/PRO/SPR/ED/ZAD/VRT/PEEK/RUB/ISP/QA [RADNI-PROSTOR](RADNI-PROSTOR.md) | 21 zadatak/R0–R9; **HOLD do vrata 3 za ovaj plan**; R0→R1/R2; SRV ugovor prije računa/rasporeda; jedan editor piše, ostali čitaju; mobilno bez split/resize, liste i ladice | ne mijenjati sidebar bez lokalne potvrde; nema novog zadatka dok vrata nisu potvrđena |
| 04-D | P2 SRV/NAS/DS | [analitika](ANALITIKA-USTANOVA-ISTR.md), [zbirno](ANALITIKA-ZBIRNO-PROVJERA.md), [radni red](ANALITIKA-NASTAVNIK-RED-PROVJERA.md) | koristiti postojeće rute i komponente: WEB-ANALITIKA-ZBIRNO-MONTIRANJE / NASTAVNIK-RED; ostali SRV/izvještaji/ploče tek uz potrebnu odluku; zbirno i minimalno, bez rangiranja, nedostupno nije nula | PRIJEDLOZI i preduvjeti provjeriti; ne kopirati postojeću ploču NTE-PLO |
| 04-E | P2 Orkestrator/Graditelj/SRV/LE/Lekta | [Verita, Numeris, Replikata v2](verita-numeris-replikata/PLAN-V2.md): 48 stavki, 40 PR-ova, Z/V/N/R/X/P; [nalozi](verita-numeris-replikata/README.md) | Z00→Z01→Z03→Z06→N01→N02a/b→N04→R02→R03b→R04→R05→R06a/b→P01/02/03; paralelno ostali slobodni koraci; 83 osoba-dana najvjerojatnije i kritični put 31 dan iz plana, ne nova procjena. Z04 pravna odluka; bez tvrdnji autorstva | PRIJEDLOG / provjeri odluku i lokalni red; ne duplirati Lektu ni citate |
| 04-F | P1/P2 poslužitelj/graditelj | [NOVE-FUNKCIJE](NOVE-FUNKCIJE.md), NF-1..7, val 17/19/20, [praznine](PRAZNINE-2511.md), [prijedlozi](PRIJEDLOZI-2411.md), [2611](PRIJEDLOZI-2611.md) | rubrika vidljiva unaprijed; dnevnik prakse, recenzija i moderiranje; HR alati, pristupačnost; vanjske usluge/novi opseg prema odluci. P-D1..8 isti temelj predaje i obavijesti | pojedinačni statusi provjeriti; ne dodavati automatsko ocjenjivanje |
| 04-G | P3 odgovarajući vlasnik | val 13 prezentacije, 14 tablice, 15 statistika, 16 rad od teme do Dabra, 18 upitnici, 21 fakultetski paketi, 22 ISVU/Studomat iz [PLAN-MIGRACIJE](PLAN-MIGRACIJE.md) | odobreni red i dokumentKind/ugovori, ista predaja/trag, uvjeti novih repoa i vanjskih servisa; bez novih repoa/produkcijskih integracija bez provjere odluke | NEPROVJERENO; neki dijelovi već implementirani, ne kreirati od nule |
| 05-A | P0 Graditelj/Poslužitelj/vlasnik | [POGON-PROBA-POVRATA](POGON-PROBA-POVRATA.md), [PRODUKCIJA-INFRA](PRODUKCIJA-INFRA.md), [STAGING-KONFIG](STAGING-KONFIG.md), [nadzor](../ops/NADZOR-PRIJEDLOG.md), ISTR [ISTRAZIVANJE](ISTRAZIVANJE-2511.md) | lokalni backup/restore na sintetičkim podacima, mjerenja, dizanje praga po dokazu; status i dokumentacija, bez deploya/staginga | staging namjerno ugašen; troškovi i vanjske odluke BLOK |
| 05-B | Vlasnički/pravni uvjet | [DPIA](DPIA-OBRADE.md), [P-1](P-1.md), nacrti #48–50/#63, [podudarnost](PROVJERA-PODUDARNOSTI-ISTR.md), [razumijevanje](RAZUMIJEVANJE-RADA-ML.md), [MCP](AGENT-MCP.md), [vremenski žig](ISTR-2-TSA.md) | poštovati izvorni opseg, privatnost, pravno mišljenje i eksplicitne uvjete; bez AI detektora/automatske sankcije; ne uvoditi nadzor, rizične sigurnosne funkcije ili stvarne osobne podatke | ČEKA gdje nije potvrđen vlasnički/pravni uvjet; ne pokretati implementaciju ovih dijelova ovim nalogom |

## 4. Prvi val: raditi postojećim vlasnicima, ne stvarati duplikate

| Red | PR / područje | Prihvat | Ovisnost i rezervacija |
|---|---|---|---|
| W01 | WEB #2659/#2661 (studentske 8/9 i mobilni unos) | ciljani testovi, mobilni povratak i očuvan unos; provjera aktualnog head CI | postojeći vlasnik; QA bez izmjena njihovih grana |
| W02 | WEB #2660/#2662/#2664 (mobilna pretraga, podsjetnici, performanse) | mobilni cilj dodira i povratni scroll, vrijeme ne smije degradirati | #2662 nakon #2515 na osam zajedničkih obavijesnih putanja; #2664 konflikt #2443 HomePage |
| W03 | WEB #2665 → #2668 | poglavlja/komentari, čitanje i izravne radnje u živom i predanom radu | zajednički RightPanel; #2668 također #2296 teacher-student-sync |
| W04 | WEB #2667 → #2577 | Studio dijalog na mobilnom viewportu, mentor usporedba predaja/dorada | ReviewDialogs u oba; #2577/#2668 StudioFrame i studio.module.css; osvježiti i ponoviti CI |
| W05 | WEB #2624 → #2625 | ispravno otvaranje zadnje potvrđene izmjene; brzi pregled, vrijeme čitanja, povrat | #2624/#2522 work-history.spec; test nakon novih putanja, jedan motor |
| W06 | WEB #2544, #2295/#2296 | Lekta nalaz→točno mjesto, dodir tablice/formule/lista, oporavak | provjera kolizije #2296 vs #2668, ne preuzimati otvorenu granu |
| W07 | WEB #2669/#2666 | nastavnički link čita samo, čitljiv mobilni unos; postojeći fizički test samo uz odobrenje | ne pokretati naplatne testove, namjenski vlasnik |
| W08 | WEB #2512, #2444/#2445/#2443, #2469/#2522, #2434 | postojeći PR, popraviti konkretni neprolaz ili prvo riješiti konflikt; #2444 slike i alt tekst kroz jednu shemu | ne ponavljati NAR/ED-OGL; #2512 perf ne dira trajnu evidenciju; provjeriti head |
| S01 | SRV #1824/#1830 naspram #1850 | usporediti DOCX/PDF zahtjev i stvarni izlaz; ne proglašavati stare nacrte nepotrebnima bez dokaza | samo Poslužitelj; #1830 ima nestandardnu bazu |
| S02 | SRV #1840, Studio notebook; #1829 AI razine | ugovor prije klijenta, potvrditi odobreni opseg; #1840 iza postojećih ugovora | #1829/1795 ne aktiviraju AI u stvarnim podacima; #1746/1530/511 ostaju u nadležnim redovima/odlukama |
| G01 | .github #94 / #98 | #94 zatvoriti tek kad vlasnik potvrdi dokaz; #98 ne paralelizirati isti workflow | .github CI kritičan; ne mijenjati gate, niti spajati bez neovisnog odobrenja |

### Neovisni QA i prvi izvršeni koraci ovog kruga

- WEB #2659 (head b2bcc71f) i #2661 (ed9dc48a): ciljani DOM testovi i ci-ok bili su zeleni na pregledanim headovima, pregled diffova nije našao neposrednu blokadu. Safari/rotacija/dodir/mreža ostaju fizički nepotvrđeni. Dnevnik prakse #2661: slučaj isteka prakse nakon izgubljene potvrde može onemogućiti "Provjeri zapis"; vlasniku vratiti nalaz prije spajanja. Nacrt se čuva u memoriji tijekom posjeta; ne tvrditi trajni offline oporavak ni dokaz točno-jednom POST-a. Stari headovi nisu automatski odobrenje aktualne grane.
- [SRV #1851](https://github.com/ductura/Institution_server/pull/1851) — dokumentacijski draft (DAN-1535 follow-up) zamjenjuje zastarjelu fiksnu API verziju/broj operacija poveznicama na izvore istine. Jedna datoteka, bez preklopa s deset prethodno otvorenih PR-ova; [CI #50660618643](https://github.com/ductura/Institution_server/actions/runs/50660618643) u redu pri presjeku. SRV #762 je već pokriven #1204, bez novog PR-a. Bez spajanja.
- Analitika: stvarni `/nastavnik/moji-kolegiji/[courseId]/zbirni-pregled` već montira CourseAggregatePage; `/ustanova/koristenje-sustava` također postoji. Test navigacije i mobilnog prikaza na postojećoj ruti (skriveni zbir kad je manje od 5, ne nula), tek nakon rezervacije NAS; ne stvarati novi ekran i ne mijenjati zajednički routes.ts.
- #47/DAN-1117 kanonske labele: pripremljena lokalna ispravka i 372/372 testova, ali nije objavljena niti su stvarne labele mijenjane; čeka izričitu dozvolu opsega. Ne zaobilaziti blokadu.

### Presjek sukoba i pravilo rezervacije

- Jedan vlasnik po datoteci/grani. Prije PR-a: pronađi isti ID/title u red.json/PR-ovima, provjeri otvorene putanje i aktualni main, javi ORK na koordinaciji [Ductus #2077](https://github.com/danielrisavi77-create/Ductus/issues/2077), rezerviraj opseg. Ako lokalni red nije dostupan, ne dodijeli nov proizvodni posao u području aktivne sesije — samo izolirana provjera ili mali, dokumentirano slobodan zadatak.
- #2665/#2668: `RightPanel.tsx`; #2667/#2577: `ReviewDialogs.tsx`; #2577/#2668: `StudioFrame.tsx`, studio.module.css; #2668/#2296: teacher-student-sync.spec.ts; #2515/#2662: obavijesti/UI; #2443/#2664: HomePage; #1429/#2659: SignedInHost; #2522/#2624: work-history.spec; #1221/#2372: lockfile/manifest. Uvijek nova provjera, ne slijepo oslanjanje na snimku.
- **Editor:** ED-OGL/NAR/ED-POB dijele traku, shell i registar naredbi; jedan registar (NAR-8/ED-KRUG/POB-01,04). Word i ED-FAK/POB dijele shemu i izvoz; Lekta D0/D2 i POB-20..25 dijele jezgru nalaza; REP i entry-points dijele motor. Jedan vlasnik po zajedničkoj komponenti.
- **SRV:** Poslužitelj vlasnik svih ugovora/migracija, uz najviše jednog dodatnog pisca za migraciju prema odobrenim pravilima. WEB šalje BLOK s točnim nedostajućim poljem, ne stvara paralelni izmišljeni API.
- **UI:** Design Studio jedini mijenja packages/ui i tokene; lokalni Lab-editor ili Editor-nastavnik za vlastiti editor. Oblak radi samo funkcionalnu logiku bez novog izgleda. Ako se logika i izgled dodiruju, najprije spojiti logiku. Korisnički sidebar ostaje postojeći dok vlasnik ne potvrdi drugačije.
- **Ostalo:** ne duplicirati nastavnički radni red s analitikom, ugrađeni Studio s V12 Connect, istraživačke provjere s Lektom ili većinom ED-FAK. Prije upisa novog zadatka traži postojeću funkciju/PR.

## 5. Raspodjela i rad bez praznog hoda

Projekt dopušta do 40 cloud pisaca ukupno (SRV do 12, WEB do 40); to je gornja granica, ne ciljani broj otvorenih PR-ova. Predloženi kapacitet: 10 SRV; 8 editor/Word logika; 4 student; 4 nastavnik; 3 replay; 3 Lekta; 4 Studio/administracija; 4 neovisni QA/pregled = 40, tek kada postoje slobodni i provjereni zadaci. Stvarni broj se prilagođava CI redu, RAM-u i aktivnim vlasnicima. Ovaj ChatGPT krug ima sedam mjesta (koordinator + šest agenata), nije pokretanje 40 pisaca na računalima.

- Orkestrator (LJ desktop) drži red, rezervacije, pregled i vlakove. Graditelj (LJ) stvarni stog, integracija, QA; ne dvije teške naredbe kad nema resursa.
- Lab-editor i Editor-nastavnik (4E laptop) vlastiti odobreni editor izgled/mješovite zadatke; Design Studio (4E) jedini zajednički UI. Poslužitelj u oblaku, Studentska/Nastavnička u oblaku samo logika. Lab dokazna provjera prema pravilima. Nema pokretanja dodatne trajne sesije na istim putanjama.
- Jedan zadatak = jedan mali PR, jasni ne-ulazi, ciljani lokalni test; teži full CI na integracijskom vlaku prema pravilima. Nekritični mogu paralelno ako se ne dodiruju; kritični traže neovisni ODOBRENO na točnom headu. Ne zaobilaziti gate, ne mijenjati ili zatvarati tuđe PR-ove bez koordinacije.
- Dok CI čeka, agent priprema sljedeći slobodni zadatak ili QA. Mjeriti lead time, čekanje CI-ja, broj ponovljenih radova, broj stvarno spojenih validiranih zadataka; ne optimizirati samo broj PR-ova.
- Koristiti vlasnikov aktualni nalog: **bez staginga, produkcije, novih naplatnih koraka, novih vanjskih integracija ili fizičkih testova bez posebnog odobrenja**.

## 6. Mobilni prihvat (obvezan za dodirnute tokove)

Aplikacija za stvarni rad, ne samo snimka. Na 1440/1250/1050/400 px dokaz prije/poslije prema ulogama, plus realne 390 i 320/360 px gdje je relevantno. U editoru 16 px čitljiv tekst do 640 px, bez horizontalnog pomicanja samog lista; ciljevi dodira 44×44 gdje je moguće, bez preklopa sustavske tipkovnice; odgovarajuća pristupačnost, tipkovnica, Escape/fokus, reduced-motion. Novi izgled zahtijeva lokalni pregled; popravci prema iznimci od 19. 12. imaju lokalne snimke.

| Tok | Dokaz prihvata |
|---|---|
| Student editor | otvori rad, sva poglavlja, upis i oblikovanje, tipkovnica, rotacija, zatvaranje/otvaranje, izgubljena potvrda, refresh; kursor i nespremljen unos ostaju; stanje "na uređaju" nije server potvrda |
| Mentor | otvori živ/predan rad, sve verzije i komentari, usporedba, otvaranje/zatvaranje dijaloga bez odsijecanja, povrat na izvor, očuvan scroll; čita samo dopuštenu reviziju |
| Reprodukcija | 1→2→1, play/pause, odlomak/rečenica/cijeli rad, duga sesija bez umjetnog rezanja; traka i kontrola se ne gube, sinkronizirana boja i trag |
| Predaja/dorada | lokalno→potvrđeno→predaja→nastavnik→dorada→ponovna predaja; dvostruki klik i offline/retry nemaju dvostruki ishod; jasne poruke i potvrda |
| Moji zadaci/kolegiji | pretrage/filtri/plan, kalendar bez točkica, datum otvara obvezu, povratak na istu poziciju, širenje sadržaja bez prekrivanja; postavke i tema očuvane |
| Izvoz/Lekta | isti sadržaj/revizija/profil u PDF-u i Wordu, hrvatsko pismo, odabrani nalaz→točno mjesto, pregled ispisa na telefonu; dokument i navigacija nisu izgubljeni |
| Pristupačnost | axe + ručni hod tipkovnicom, fokus i čitač zaslona; bez horizontalnog scrolla izvan namjenski široke tablice, povrat fokusa iz dijaloga |

Fizički iPhone 15/Safari prema posebnom odobrenju; emulaciju, programsku provjeru i fizički uređaj obvezno navesti odvojeno. Bez naplate BrowserStacka i bez staginga. Ne smatrati e2e screenshot dokazom fizičkog uređaja.

## 7. Sistemska vrata i završna definicija

A01 Preloader/odredište, A02 provisioning, A03 prijava/spremnost, A04 ekran i uloge, A05 potvrda spremanja, A06 restart i čisti kontekst, A07 izgubljen odgovor i idempotencija, A08 predaja iste potvrđene revizije, A09 ovlasti i izolacija, A10 dvije kartice/odjava/lokalni dnevnik. Koristiti sintetičke podatke i lokalni stvarni stog; evidentirati tri SHA-a, rezultat, datume i artefakte; slučaj koji nije ispitan označiti NEPROVJERENO. Za pravne, sigurnosne i produkcijske aktivnosti ostaviti vlasničku odluku, ne pokretati ih ovim planom.

Gotovo za konkretni zadatak znači: izvorni ID, ugovor i prihvat; rezervacija i diff ograničen na opseg; test koji pada bez relevantnog popravka; nema regresije; aktualan zeleni obvezni CI; neovisni pregled kritičnog; provjere mobitela ako je UI; merge SHA i, gdje primjenjivo, sistemski dokaz. SPOJENO nije sinonim za spremno za pilot.

## 8. Održavanje i pokretanje

1. Orkestrator sinkronizira ovaj indeks s postojećim redom tek kad je pristup omogućen: mapirati ID, ne stvarati drugi backlog. Vlasnici potvrđuju rezervacije prije početka; neobjavljeni lokalni rad ostaje nepoznat.
2. Na svaki novi nalog provjeriti PR/head i vlasništvo. Prioritet: P0 blokade, zatim odobreni neovisni P1; P2/P3 uz zadana vrata. U novoj grani prvo test, zatim minimalni kod, dokumentirati dokaz i pokrenuti CI. Za već otvoren PR samo vlasnik nastavlja izmjene.
3. Jednom po integracijskom valu ažurirati postojeći generirani STANJE (ne ručno izmišljati statistiku) i pratiti promjene statusa. Dnevno na koordinaciji javiti samo ID, vlasnik, repo/PR, head, status, blok i sljedeći slobodni nalog.
4. Na kontrolnoj točki 15. 1. i prije veljačke probe izmjeriti preostali posao po stvarnim statusima, testovima i ovisnostima. Ne spajati plan, proizvodni kod ili vanjske odluke izvan mjerodavnog odobrenja.

### Indeks ostalih izvora

[README](README.md) · [PLAN-ARHIVA](PLAN-ARHIVA.md) (povijest) · [VELIKE-IDEJE](VELIKE-IDEJE.md) (ideje nisu nalog) · [LEKTA-PORUKA-FAKULTETIMA](LEKTA-PORUKA-FAKULTETIMA.md) (nacrt komunikacije) · [IZGLED-FIGMA-STRANICE](IZGLED-FIGMA-STRANICE.md) · [IZGLED-FIGMA-ULJEPSAVANJE](IZGLED-FIGMA-ULJEPSAVANJE.md) · [prototipovi/plan](../../prototipovi/plan/PLAN-VALOVA.md) (povijesne oznake i ovisnosti) · [ENGINEERING_SYSTEM](../ductus/ENGINEERING_SYSTEM.md).
