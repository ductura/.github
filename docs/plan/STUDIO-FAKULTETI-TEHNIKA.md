# Tehnički i prirodoslovni fakulteti: programi u nastavi i što Studiju nedostaje

Istraženo 21. 12. 2026. Bez izmjena koda. Studio statistike, jača matematika i pisanje po PDF-u već se rade, pa nisu među prijedlozima.

**Oznake dokaza**
- **[P]** potvrđeno: otvorio sam službeni dokument i u njemu našao naziv programa uz kolegij ("str." je stranica PDF-a).
- **[L]** program se spominje samo u literaturi kolegija. To je trag, ne dokaz da se koristi na vježbama.
- **[T]** samo isječak iz tražilice; dokument nisam uspio otvoriti (403 ili 404).
- **[S]** fakultet ima program na popisu softvera ili opreme, ali nije vezan uz kolegij.
- **[N]** nije potvrđeno.

**Studenti** su svi upisani na Sveučilištu u Zagrebu 2022./2023., svih razina, prema [godišnjem izvješću](https://www.unizg.hr/fileadmin/rektorat/O_Sveucilistu/Dokumenti_javnost/Dokumenti/Strateski_dokumenti/Izvjesca/novo_GEP_UNIZG_2022-2023_web.pdf), tablica "Svi studenti". Za druga sveučilišta nisam našao brojke po fakultetu, pa su stvarni dosezi veći.

## 0. Što Studio danas stvarno može (pročitano iz koda)

| Studio | Može | Ne može |
| --- | --- | --- |
| Matematika (`fields10.js`) | 6 vrsta funkcija s klizačima, nultočke pravca i parabole, skice, LaTeX jednadžbe | upisati vlastitu funkciju, derivacije, matrice, račun (radi se zasebno) |
| Programiranje (`fields10.js`) | do 12 datoteka, bojanje, uvoz i izvoz, IPYNB | **ništa ne izvršava**; piše i u samom sučelju |
| Elektrotehnika (`signals10.js`) | do 28 dijelova: naponski i strujni izvor, sklopka, R, žarulja, C, L; istosmjerno stanje, jedna frekvencija, Bodeov prikaz, prijelazna pojava, SPICE netlista (.cir), program u C-u | dioda, tranzistor, operacijsko pojačalo, digitalni sklopovi, izvor koji se mijenja u vremenu, uvoz netliste, tiskana pločica |
| Tehničko crtanje, plošno (`profiles.js`, `mesh.js`) | pravac, pravokutnik, kružnica, kota, hvatanje krajeva, središta i sjecišta, kut po 15°, točna duljina, SVG, izvlačenje u 3D i OBJ | odreži, produlji, paralela, zaobljenje, šrafura, blokovi, slojevi, sastavnica, **DXF ovog crteža** |
| Tehničko crtanje, sklop (`engineering10.js`) | jedan zadani sklop (osovina, čahura, do 7 prstenova), ISO 286 dosjedi, presjek, OBJ i DXF tog sklopa | vlastiti dio, drugi sklop, proračun čvrstoće |
| Arhitektura (`engineering10.js`, `profiles.js`) | crtanje zidova, prostorija i vrata, površine, mjerilo, 3D zidova; obilazak **jednog zadanog tlocrta** do 4 etaže | vlastiti tlocrt u obilasku, krov, presjek, pročelje, IFC, DXF |
| Grafički dizajn (`visualarts10.js`) | 6 vrsta objekata, 7 formata, mreža, SVG u milimetrima, više stranica, ispis | Bezierove krivulje, uvoz slike, CMYK, dodatak za obrez, prijelom dugog teksta |
| Modni dizajn (`fields10.js`) | 4 mjere kroja, krojni arak SVG u mm, ispis na A4 | gradiranje veličina, vlastiti kroj, DXF za rezač |
| Ekonomija (`fields10.js`) | tablica s 4 zadana stupca i do 36 redaka, graf, CSV | **vlastite formule i stupci**, XLSX |
| 3D pregled (`mesh.js`) | čita i piše OBJ (40 000 vrhova, 32 000 ploha), računa ploču, vazu i zidove | STL, STEP, sklapanje tijela |

Napomena: `bridge10.js` prepoznaje nastavke DWG, DXF, RVT, IFC, STL, PSD i XLSX samo po imenu i bilježi otisak datoteke. **Sadržaj tih datoteka se nigdje ne otvara.**

## 1. Tablica po fakultetima

| Fakultet (studenti) | Programi u nastavi | Tipičan zadatak | Studio danas | Što nedostaje |
| --- | --- | --- | --- | --- |
| **Elektrotehnika i računarstvo** | | | | |
| FER Zagreb (4040) | [P] VHDL: [Digital Logic](https://www.fer.unizg.hr/en/course/endiglog). [T] MATLAB i Simulink: [laboratorij 2](https://www.fer.unizg.hr/en/course/loeace2). [N] LTspice | sklop s tranzistorom, tablica istine, program s testovima | djelomično | poluvodiči, digitalna logika, izvršavanje koda |
| FESB Split | [P] MATLAB i LabVIEW: Automatska regulacija 1, str. 32; MATLAB: Električne mreže, str. 75; AutoCAD: Inženjerska grafika, str. 135, sve u [EIT 2026](https://data.fesb.unist.hr/documents/public/110_HRV_2026.pdf). [P] Simulink, Electronics Workbench i Protel: CAD u automatici, str. 21 i 22, [Automatika 2024](https://data.fesb.unist.hr/documents/public/210_HRV_2024.pdf). [P] Python, str. 83, MySQL, str. 89, UML u Visiju, str. 95: [Računarstvo 2024](https://data.fesb.unist.hr/documents/public/120_HRV_2024.pdf) | sinteza regulatora, tokovi snaga, shema i pločica | djelomično | regulacija, poluvodiči, SQL, UML |
| RITEH Rijeka | [P] Matlab: automatika; Python: Osnove robotike, str. 61; VHDL: Digitalna elektronika, str. 7: [Elektrotehnika](https://riteh.uniri.hr/wp-content/uploads/TFR_SPS_Elektrotehnika_2024_RG-ET-srpanj-2026.pdf). [P] UML i Python: [Računarstvo](https://riteh.uniri.hr/wp-content/uploads/20250513-SPS-RA-Studijski-program-2024.pdf), str. 33 i 35 | numerička metoda u Pythonu, regulacijski krug | djelomično | izvršavanje koda, regulacija |
| FERIT Osijek | [L] AutoCAD, Python, Arduino, MATLAB: [izvedbeni plan 2023./2024.](https://www.ferit.unios.hr/2021/dokumenti/680/Izvedbeni%20plan%20nastave%202023_2024.pdf). [N] LTspice, Multisim | mjerenja i sklopovi | djelomično | kao FER |
| **Informatika** | | | | |
| FOI Varaždin (2606) | [P] SQL, str. 64, UML, str. 47, Excel, str. 114 i 142, Python kao kolegij, str. 9: [ITDP](https://www.foi.unizg.hr/sites/default/files/ITDP_v1.3_predmeti.pdf). [P] Excel u Teoriji odlučivanja, str. 230: [Informatika, diplomski](https://www.foi.hr/sites/default/files/DS_INF_predmeti_v1.4.pdf). Camunda i Visual Paradigm samo u [završnim radovima](https://repozitorij.foi.unizg.hr/islandora/object/foi:8435/datastream/PDF/view) [T] | model podataka pa SQL, dijagram klasa, proces | ne | SQL, dijagrami, tablice |
| Informatika Rijeka | [P] BPMN i UML, str. 100, Wireshark i Packet Tracer, str. 113 i 114, Python i LaTeX, str. 21: [plan 2025./2026.](https://www.inf.uniri.hr/images/nastava/izvedbeni/2025_2026/01_Izvedbeni_program_2025-2026_PDS.pdf) | analiza procesa, mreže | ne | isto; mreže ostaju vani |
| FIPU i Tehnički fakultet Pula | [P] SQL, str. 12 i 13, Python i Jupyter, str. 55: [Informatika](https://studiraj.unipu.hr/media/filer_public/42/3e/423e8bf3-07ae-4a37-9e10-69f78d024e5e/fipu-preddiplomski-book.pdf). [S] MATLAB i Inventor: [letak fakulteta](https://tfpu.unipu.hr/images/50031840/tfpu%20deplijan2-1.pdf) | SQL zadatak, bilježnica | ne | izvršavanje koda i SQL |
| **Strojarstvo i brodogradnja** | | | | |
| FSB Zagreb (2805) | Kolegij "Konstruiranje pomoću računala, CAD" [P]: [pregled 2024.](https://fsb.unizg.hr/atlantis/web/sites/fsbonline/content/362/676/2024/Konstruiranje_i_mehanicka_analiza_2024_V1.pdf). [N] koji je program | nacrt dijela, sklop, proračun vratila | djelomično | alati za uređivanje nacrta, vlastiti 3D dio, statika |
| FESB, strojarstvo i brodogradnja | [P] SolidWorks, str. 26 i 95, AutoCAD, str. 57, MATLAB i Simulink, str. 21: [Strojarstvo 2026](https://data.fesb.unist.hr/documents/public/130_HRV_2026.pdf). [P] AutoCAD, str. 47; [L] Creo, str. 53: [Brodogradnja 2026](https://data.fesb.unist.hr/documents/public/140_HRV_2026.pdf) | nacrt s tolerancijama, zavarena konstrukcija | djelomično | isto |
| RITEH, strojarstvo | [P] Python: Računarske metode, str. 81; [L] Inventor, str. 30: [Strojarstvo](https://riteh.uniri.hr/media/filer_public/53/47/53471ef3-c06a-439a-b1c3-bcf54e4e4a58/tfr_psvst_strojarstva_2021.pdf) | numerički zadatak, nacrt | djelomično | isto |
| Slavonski Brod | [P] SolidWorks: [CAD](https://teho.unisb.hr/wp-content/uploads/predmeti/Racunalom-podrzan-dizajn-CAD.pdf); AutoCAD: [tehničko crtanje](https://teho.unisb.hr/wp-content/uploads/predmeti/TCRG.pdf) | skica, dio, sklop | djelomično | isto |
| Stručni studiji Split | [P] AutoCAD: [Tehničko crtanje i CAD](https://www.oss.unist.hr/Portals/0/adam/Programs/CNS7zAkECEanony0OsNPSg/Document/SKS002%20Tehnicko%20crtanje%20i%20CAD.pdf); Inventor: [CAD II](https://www.oss.unist.hr/Portals/0/adam/Programs/adK_WYvmpEW8Eci2-Md-kQ/Document/SKS018%20IP_CAD%20II.pdf) | nacrt jednostavnog dijela | djelomično | isto |
| **Građevina, arhitektura, geodezija** | | | | |
| Građevinski Zagreb (1447) | [P] CAD alat i Revit na vježbama, str. 23, Matlab ili Octave, R i QGIS, str. 195 i 196, Sofistik, str. 248, MS Project, str. 353: [Plava knjiga 2024](https://www.grad.unizg.hr/images/50016040/Plava_knjiga_2024_4.pdf). [P] HEC-RAS, str. 152, EPANET i SWMM, str. 167: [starije izdanje](https://www.grad.unizg.hr/images/50012373/handbook5_18velj.pdf). [T] SCIA: [Visoke građevine](https://www.grad.unizg.hr/_download/repository/Visoke_gradjevine_-_skripta_predavanja_i_vjezbi.pdf) | dijagrami unutarnjih sila, inženjerski nacrt, plan gradnje | djelomično | statika, uređivanje nacrta, mrežni plan |
| GrAFOS Osijek | [P] AutoCAD kao dio ispita, str. 14 i 15, Autodesk Robot i SCIA, str. 42, Excel, str. 19, MATLAB, str. 145: [prijediplomski](https://www.gfos.unios.hr/download/studijski-program-hr-2026-od-2023-2024-1.pdf). [P] Civil 3D, str. 87, Python, str. 101; [L] QGIS u kolegiju GIS, str. 94: [diplomski](https://www.gfos.unios.hr/download/studijski-program-hr-2026.pdf) | crtanje po predlošku, okvir, trasa | djelomično | isto |
| Građevinski Rijeka | [P] AutoCAD: [Računalni programi](https://gradri.uniri.hr/wp-content/uploads/2023/10/RP_STP_izvedbeni_2023_24.pdf); Excel: [Informatika u inženjerstvu](https://gradri.uniri.hr/wp-content/uploads/2025/04/IPN_Informatika_u_inzenjerstvu_23_24.pdf) | nacrt s kotama, tablica s IF i LOOKUP | djelomično | nacrti, tablice |
| Arhitektonski Zagreb (1144) | [T] stranica katedre opisuje rad u 3D prostoru i BIM: [katedra](https://www.arhitekt.unizg.hr/en/about/org/section-of-computer-aided-architectural-design,21.html). [N] ArchiCAD, Revit, Rhino | tlocrt, presjek, pročelje, plakat projekta | djelomično | presjek i pročelje iz modela, DXF, vlastiti tlocrt u 3D |
| FGAG Split | [N] program nije potvrđen | isto | djelomično | isto |
| Geodetski Zagreb (590) | [N] po kolegiju; [L] trag: radionica u Pythonu i R-u, [godišnjak](https://www.geof.unizg.hr/wp-content/uploads/2025/12/Geodetski-fakultet-Godisnjak-24-25.pdf), str. 3 | poligonski vlak, transformacija koordinata, karta | ne | geodetski računi, karta, HTRS96/TM |
| Sveučilište Sjever, geodezija | Kolegiji GIS i WEB GIS [P]: [brošura](https://www.unin.hr/wp-content/uploads/Bro%C5%A1ura-2023_VZ_preddipl.pdf), str. 14 i 16. [N] program | isto | ne | isto |
| **Zemlja i sirovine** | | | | |
| RGN Zagreb (611) | [S] Petrel, Eclipse, Surfer, AutoCAD, QGIS, ArcGIS, Plaxis, Rhino: [popis softvera](https://www.rgn.unizg.hr/en/research/software/list-of-software) | karta s izolinijama, profil, stup bušotine | ne | izolinije, profil, stereografska projekcija |
| PMF Geologija | GIS [P], bez imena programa: [Računalni programi u geologiji](https://www.pmf.unizg.hr/geol/predmet/rpug) | geološka karta i profil | ne | isto |
| Geografija: PMF Zagreb, Zadar | [P] AutoCAD: [PMF](https://www.pmf.unizg.hr/geog/en/course/boditap); ArcGIS Pro, str. 144, SPSS, str. 96: [plan 2025./2026.](https://www.pmf.unizg.hr/images/50021106/Izvedbeni%20plan%202025.-2026.%20-%20s%20vrednovanjem%20-%2009.07.2025.%20(1).pdf). [P] QGIS: [Zadar, GIS I](https://www.unizd.hr/Portals/6/Izvedbeni%20plan%20-%20GIS%20I%202021-2022%20D.pdf) | tematska karta, slojevi, geoprocesiranje | ne | mala karta |
| **Kemija, hrana, materijali** | | | | |
| FKIT Zagreb (1206) | [P] CHEMCAD i Aspen HYSYS: [Chemical plant design I](https://www.fkit.unizg.hr/en/course/pro1); MATLAB i Simulink: [kolegij](https://www.fkit.unizg.hr/en/course/mat) | bilanca tvari, model reaktora, shema procesa | ne | kinetika, blokovski model, procesna shema |
| PBF Zagreb (1141) | [T] Excel, XLStat i R: [Modelling in Food Engineering](https://pbf.unizg.hr/en/course/mupi); na otvorenoj stranici programe nisam našao | rast mikroorganizama, obrada mjerenja | ne | tablice, kinetika |
| PMF Kemija | [P] Excel i Word: [Računalni praktikum 1](https://www.chem.pmf.hr/_download/repository/Prijediplomski_Kemija_Informacijski_paket_2526.pdf), str. 77. [T] ChemSketch: [praktikum 2](https://www.chem.pmf.hr/_download/repository/RP2-Chemsketch2025.pdf) | strukturna formula, krivulja titracije | ne | crtanje molekula, tablice |
| Metalurški Sisak (142) | [P] Thermo-Calc i PANDAT, str. 219: [diplomski](https://www.simet.unizg.hr/sites/default/files/prilozeno/DS_programa%20predmeta.pdf). [P] SolidWorks, AutoCAD, CATIA, str. 62: [Ljevarstvo 2026](https://www.simet.unizg.hr/sites/default/files/prilozeno/Ljevarstvo_revidirano_program%20predmeta.pdf) | fazni dijagram, 3D model odljevka | ne | pravilo poluge, 3D dio |
| **Promet, grafika, tekstil** | | | | |
| FPZ Zagreb (1595) | [P] VISSIM, VISUM i Matlab: [Traffic Simulation](https://www.fpz.unizg.hr/isvu/2020-en/pred47711.html); Synchro i CORSIM: [osnove simulacija](https://www.fpz.unizg.hr/isvu/2020-en/pred214594.html) (popis iz 2019./2020.). [L] AutoCAD: [Engineering Graphics](https://www.fpz.unizg.hr/isvu/2020-en/pred19129.html) | nacrt raskrižja, kapacitet, raspored | djelomično | nacrti, mreže i optimizacija |
| Grafički Zagreb (860) | [P] samo na doktorskom: PostScript, str. 21: [plan 2026.](https://www.grf.unizg.hr/wp-content/uploads/2026/07/Plan_program_od-01.10.2026.-1.pdf). [N] InDesign, Illustrator i Photoshop na nižim razinama | knjižni prijelom, vektorski znak, priprema za tisak | djelomično | krivulje, prijelom, CMYK i obrez |
| Tekstilno-tehnološki Zagreb (489) | CAD/CAM konstrukcija odjeće [P], bez imena programa: [kolegij](https://www.ttf.unizg.hr/en/computer-clothing-construction/582). [T] Lectra Modaris i Optitex u [završnim radovima](https://repozitorij.ttf.unizg.hr/islandora/object/ttf:1174/datastream/PDF/view) | konstrukcija i gradiranje kroja | djelomično | gradiranje, točke i krivulje kroja |
| **Šume i polja** | | | | |
| Šumarstvo i drvna tehnologija (851) | [P] AutoCAD, 2D i izometrija, str. 20: [Drvna tehnologija](https://www.sumfak.unizg.hr/site/assets/files/4949/syllabus_ug_wt.pdf); ArcGIS i QGIS, str. 49: [Šumarstvo](https://www.sumfak.unizg.hr/site/assets/files/4964/syllabus_ug_f.pdf) | nacrt namještaja, karta sastojina | djelomično | nacrti, karta, krojna lista |
| Agronomski (1577) | [P] QGIS: [Daljinska istraživanja](https://www.agr.unizg.hr/pdf/course/hr/706); SAS i R: [kolegij](https://www.agr.unizg.hr/pdf/course/hr/336); AutoCAD: [osnove](https://www.agr.unizg.hr/pdf/course/hr/903); ArcGIS: [krajobraz](https://www.agr.unizg.hr/pdf/course/hr/631) | plan krajobraza, analiza pokusa | djelomično | karta, nacrti, simboli biljaka |
| **Prirodoslovlje** | | | | |
| PMF Zagreb, matematika (cijeli PMF 4267) | [P] Mathematica: [Mathematical software](https://www.pmf.unizg.hr/math/en/course/matsof), trenutačno se ne upisuje. [T] C++ i praktikumi | račun, dokaz, program | djelomično | izvršavanje koda (ostalo se već radi) |
| Matematika Rijeka | [P] LaTeX i računalna algebra: [stariji program](https://arhiva.math.uniri.hr/files/nastavni_programi/m_preddiplomski_program(1).pdf), str. 45 | tekst s formulama | djelomično | cijeli dokument u LaTeXu |
| Fizika: PMF Zagreb, Rijeka | [P] Mathematica, Maple ili Sage kao mogućnosti: [PMF](https://www.pmf.unizg.hr/phy/en/course/simpro); Excel i Mathematica: [Rijeka](https://www.phy.uniri.hr/~vlabinac/files/oepuf/dokumenti/obrada_eksperimentalnih_podataka_u_fizici_ECTS_3.pdf); račun pogrešaka i grafovi: [praktikum](https://phy.uniri.hr/wp-content/uploads/2025/09/Fizicki-praktikum-I-izvedbeni-2025.pdf) | obrada mjerenja s pogreškom | ne | uglavnom pokriva statistika koja se radi |
| PMF Biologija | [P] R: [Data Analysis](https://www.pmf.unizg.hr/biol/en/course/daibr). [T] BLAST i MEGA: [filogenetika](https://www.chem.pmf.hr/_download/repository/05%20-%20MOLEKULARNA%20FILOGENETIKA%5B1%5D.pdf) | poravnanje, stablo, analiza | ne | poravnanje i stablo iz FASTA datoteke |
| **Pomorstvo** | | | | |
| Pomorski Rijeka | [P] Excel i Just Basic, str. 9 i 10: [Primjena računala](https://www.pfri.uniri.hr/web/hr/dokumenti/Studijski_programi/izvedbeni_2025-2026/opis_kolegija/pds/Opis%20kolegija-BS-PDS.pdf); stabilnost i trim, str. 33 i 34: [nautika](https://pfri.uniri.hr/web/hr/dokumenti/Studijski_programi/izvedbeni_2024-2025/NTPP/2023.IZVEDBENI.PLAN.NASTAVE-SKUPNO.PDS.NTPP.Final.pdf). [T] ECDIS | stabilnost, plan putovanja, plotiranje radara | ne | stabilnost, ortodroma, plot |
| Pomorski Split, Zadar, Dubrovnik | [N] dokumenti nedostupni ili nisu nađeni | isto | ne | isto |

**Što se vidi iz tablice.** AutoCAD je potvrđen na najviše različitih studija (građevina, strojarstvo, elektrotehnika, drvo, agronomija, geografija). Excel je najširi preko struka. Python i MATLAB pokrivaju gotovo svu tehniku. SPICE programi su, suprotno očekivanju, potvrđeni samo kroz Electronics Workbench na FESB-u.

## 2. Deset najboljih dodataka

Ocjena = doseg × izvedivost. Doseg je zbroj **svih** studenata zagrebačkih fakulteta na kojima se takav zadatak radi (potvrđeno ili vjerojatno), pa je to gornja granica, ne broj polaznika kolegija. Izvedivost (0 do 1) moja je procjena koliko studentskog zadatka preglednik bez poslužitelja riješi do kraja. Poredak je važniji od samih brojki.

| # | Dodatak | Doseg | Izvedivost | Ocjena | Veličina |
| --- | --- | --- | --- | --- | --- |
| 1 | Tablični kalkulator s XLSX | 25 371 | 0,85 | 21 600 | L |
| 2 | Python i SQL koji se izvršavaju | 15 165 | 0,85 | 12 900 | L |
| 3 | 2D nacrt s DXF uvozom i izvozom | 10 620 | 0,70 | 7 400 | L |
| 4 | Statika greda, okvira i rešetki | 6 007 | 0,85 | 5 100 | M |
| 5 | Regulacija i blokovski modeli | 8 051 | 0,60 | 4 800 | L |
| 6 | Karta i geodetski računi | 5 076 | 0,70 | 3 600 | L |
| 7 | Poluvodiči i digitalna logika | 4 040 | 0,80 | 3 200 | L |
| 8 | Dijagrami UML, ER i BPMN | 2 606 | 0,90 | 2 300 | M |
| 9 | Kemija: molekule, titracija, kinetika | 2 347 | 0,80 | 1 900 | M |
| 10 | Vlastiti 3D dio i STL | 3 949 | 0,40 | 1 600 | L |

Doseg po stavci: 1 svih 16 fakulteta iz tablice; 2 FER, PMF, FOI, FSB, Građevinski; 3 Građevinski, Arhitektonski, FSB, FPZ, Šumarski, Agronomski, RGN, Geodetski; 4 Građevinski, Arhitektonski, FSB, RGN; 5 FER, FSB, FKIT; 6 Geodetski, Agronomski, Šumarski, RGN, Građevinski (bez geografije, jer PMF nije raščlanjen); 7 FER; 8 FOI; 9 FKIT i PBF (bez kemije na PMF-u); 10 FSB i Arhitektonski.

### 1. Tablični kalkulator s XLSX (L)
- **Zadaci:** troškovnik, laboratorijska tablica s grafom, tablica s IF, COUNTIF i LOOKUP (Rijeka), analiza osjetljivosti (FOI).
- **Treba:** slobodne ćelije i formule s relativnim i apsolutnim adresama, 60 do 80 funkcija s hrvatskim i engleskim imenima, decimalni zarez, uvjetno oblikovanje, grafovi, stožerna tablica, traženje cilja, čitanje i pisanje XLSX, ulaz u bilješku i Word.
- **Veza:** ista tablica treba hraniti studio statistike koji se radi. Prije koda dogovoriti jedan zajednički model podataka.
- **Ostaje nemoguće:** VBA makroi, Power Query i potpuna vjernost složenog oblikovanja, jer je to zatvoreno ponašanje Excela.

### 2. Python i SQL koji se izvršavaju (L)
- **Zadaci:** program s petljom i datotekom, numerička metoda s grafom (RITEH, GrAFOS), upiti SELECT, JOIN i GROUP BY nad vlastitom bazom (FOI, Pula).
- **Treba:** Pyodide (Python u WebAssemblyju) i SQLite u radniku, gumb Pokreni i Zaustavi, ispis, unos, numpy, pandas i matplotlib, testovi zadatka, otvaranje IPYNB, uvoz CSV u bazu.
- **Izvedba:** paket se preuzima jednom i ostaje na uređaju. Današnja samostalna datoteka ima oko 1 MB, a ovo je višestruko veće, pa mora biti neobavezno i izvan te datoteke. Treba proširiti i sigurnosno pravilo stranice (CSP) za WebAssembly.
- **Ostaje nemoguće:** mrežni i sistemski programi, neki paketi s vlastitim prevedenim kodom, veliki modeli. MATLAB kod se ne izvršava; ponuditi tablicu "MATLAB pa numpy". Za C i C++ prevoditelj u pregledniku moguć je, ali težak, pa ga ne bih stavio u prvu verziju.

### 3. 2D nacrt s DXF uvozom i izvozom (L)
- **Zadaci:** crtanje po predlošku (ispit na GrAFOS-u), radionički nacrt s tolerancijama (FESB), nacrt namještaja, raskrižje, tlocrt s kotama.
- **Treba:** odreži, produlji, paralela, zaobljenje, zrcaljenje, niz, polilinija i luk, šrafura, slojevi, vrste i debljine crta, blokovi (vijak, vrata, biljka), stilovi kota, okvir i sastavnica, ispis u mjerilu, unos koordinata tipkovnicom, izometrijska mreža.
- **Prvi brzi korak (S):** DXF izvoz postojećeg plošnog crteža. Pisač DXF-a već postoji, ali samo za sklop.
- **Ostaje nemoguće:** pouzdano otvaranje i pisanje DWG-a. Format je zatvoren, a poznata slobodna knjižnica ima GPL licencu koju treba pravno provjeriti. Dinamički blokovi i LISP dodaci također ne.

### 4. Statika greda, okvira i rešetki (M)
- **Zadaci:** reakcije, dijagrami N, V i M, progib, sile u štapovima, Gerberov nosač, težište i moment tromosti presjeka, naprezanje pri savijanju. To je točno sadržaj Plave knjige, str. 44, i Mehanike 1 na FESB-u, str. 77.
- **Treba:** crtanje štapova i oslonaca, sile i kontinuirano opterećenje, metoda pomaka za ravninske štapove, dijagrami s vrijednostima, prikaz ravnotežnih jednadžbi korak po korak, izvoz u rad.
- **Zašto je jako:** mali linearni sustav, trenutačan odgovor, a postupak se vidi, što SCIA i Robot ne daju.
- **Ostaje nemoguće:** dokaz nosivosti po Eurokodu za stvarnu građevinu. Uz rezultat mora stajati da služi za učenje.

### 5. Regulacija i blokovski modeli (L)
- **Zadaci:** odziv na skok, Bode, Nyquist, geometrijsko mjesto korijena, PID (FESB, str. 32), diferencijalne jednadžbe blokovima, model spremnika ili reaktora (FKIT).
- **Treba:** prijenosne funkcije, tridesetak blokova (zbrajalo, pojačanje, integrator, kašnjenje, zasićenje, izvori, osciloskop), rješavači s promjenjivim korakom, petlje, izvoz u Python i CSV.
- **Ostaje nemoguće:** otvaranje složenih SLX modela, plaćeni alatni paketi, rad s uređajem u stvarnom vremenu. LabVIEW s mjernom karticom isto ne.

### 6. Karta i geodetski računi (L)
- **Zadaci:** učitati slojeve, izrezati, okružiti pojasom, razvrstati i ispisati tematsku kartu (Zadar, GIS I); poligonski vlak, nivelman, površina iz koordinata, HTRS96/TM; izolinije iz točaka i profil terena (RGN).
- **Treba:** GeoJSON, GPX, KML, CSV i Shapefile, atributna tablica, presjek, unija i pojas, 5 do 6 načina razvrstavanja, legenda, mjerilo i sjever, izolinije, SVG i GeoJSON izvoz, ugrađene pojednostavnjene granice s dopuštenom licencom.
- **Ostaje nemoguće:** službene podloge bez mreže (WMS i pločice traže poslužitelj), veliki LiDAR oblaci i obrada satelitskih snimaka u punoj veličini. Točna transformacija HDKS u HTRS96 ovisi o službenoj mreži T7D i dopuštenju za nju.

### 7. Poluvodiči i digitalna logika (L)
- **Zadaci:** ispravljač s diodom, radna točka i pojačanje tranzistora, operacijsko pojačalo; tablica istine, Karnaughova tablica, minimizacija, bistabili, brojila, automat stanja.
- **Treba:** nelinearni rješavač (Newton) uz postojeći, dioda, BJT, MOSFET i operacijsko pojačalo, sinusni i pravokutni izvor u vremenu, dva traga osciloskopa, čitanje .cir datoteke; zasebno platno s vratima i vremenskim dijagramom, izvoz u VHDL.
- **Podjela:** dvije isporuke veličine M. Logika je lakša, a na FER-u je sigurno dio nastave.
- **Ostaje nemoguće:** modeli proizvođača sa zatvorenim ili šifriranim opisom, puna VHDL sinteza i programiranje FPGA pločice.

### 8. Dijagrami UML, ER i BPMN (M)
- **Zadaci:** dijagram klasa i slučajeva uporabe, model podataka s kardinalnošću, proces sa stazama (Rijeka, FOI).
- **Treba:** likovi s poveznicama koje prate pomicanje, provjera pravila (na primjer proces bez kraja), automatski raspored, **ER u SQL** koji se odmah pokrene u stavci 2, izvoz BPMN XML-a i SVG-a.
- **Ostaje nemoguće:** izvršavanje procesa kao u Camundi i zajedničko uređivanje uživo bez poslužitelja.

### 9. Kemija: molekule, titracija, kinetika (M)
- **Zadaci:** strukturna formula za izvješće, molarna masa, izjednačavanje reakcije, krivulja titracije s točkom ekvivalencije, brzina reakcije, rast mikroorganizama, pravilo poluge u faznom dijagramu.
- **Treba:** crtanje veza, prstenova i naboja, provjera valencije, MOL i SMILES, SVG, periodni sustav, pH račun, rješavač kinetike, laboratorijski pribor kao simboli.
- **Ostaje nemoguće:** kvantna kemija (Gaussian), pretraga kemijskih baza bez mreže, CALPHAD račun s plaćenim bazama.

### 10. Vlastiti 3D dio i STL (L)
- **Zadaci:** iz skice izvući ili zarotirati tijelo, provrt, spoj i razlika, tri pogleda i presjek, model za 3D pisač; za arhitekte vlastiti tlocrt u postojećem obilasku.
- **Treba:** skica s dimenzijama, izvlačenje, rotacija, Booleove operacije, povijest koraka, STL i OBJ, projekcije u nacrt iz stavke 3.
- **Prvi brzi korak (S):** STL uvoz i izvoz u postojećem 3D pregledu.
- **Ostaje nemoguće u razumnoj mjeri:** puna zaobljenja, plohe i veliki sklopovi kao u SolidWorksu ili CATIA-i. STEP je moguć samo uz veliku vanjsku jezgru, pa ga odgoditi.

**Odmah ispod crte:** mrežni plan i gantogram (potvrđen MS Project u Zagrebu; doseg oko 1450, veličina S do M), stabilnost broda i plan putovanja (mali doseg, ali gotovo potpuno izvedivo), poravnanje sljedova i filogenetsko stablo, gradiranje kroja, Bezierove krivulje i obrez u grafičkom dizajnu. Ako je cilj da **svaki** fakultet dobije nešto svoje, pomorski i tekstilni zaslužuju prednost izvan ove ocjene.

**Predloženi redoslijed:** najprije dvije sitnice (DXF izvoz crteža i STL), zatim 4, pa 1 i 2. Statika je najjeftiniji dodatak s vrlo velikim učinkom, a 1 i 2 otvaraju najviše fakulteta.

## 3. Što ne pokušavati i što ponuditi umjesto toga

| Ne raditi | Zašto | Ponuditi umjesto toga |
| --- | --- | --- |
| Zamjenu za SolidWorks, CATIA, Inventor, Creo | desetljeća razvoja jezgre; ispit često traži baš datoteku tog programa | vlastiti jednostavan dio, STL, OBJ, DXF, skica prije modeliranja |
| Izvorni DWG, RVT, SLDPRT, PLN | zatvoreni formati | DXF; kasnije pregled IFC-a, bez obećanja uređivanja |
| BIM kao Revit ili ArchiCAD | model zgrade je zaseban proizvod | tlocrt, 3D obilazak, IFC pregled, nacrti za rad |
| FEM kao Ansys, Abaqus, SCIA, Sofistik, Plaxis | rezultat bez provjere i odgovornosti može zavarati | štapna statika i provjera reda veličine; uvoz tablice rezultata u rad |
| Ovjereni proračun ili dokaz nosivosti | pravna odgovornost ovlaštenog inženjera | jasna oznaka "za učenje" uz svaki rezultat |
| CAM, G-kod za strojeve, upravljanje robotom | pogreška može ozlijediti osobu ili oštetiti stroj | DXF i STL izvoz za program koji škola već koristi |
| Aspen HYSYS, CHEMCAD, Thermo-Calc | vrijednost je u plaćenim termodinamičkim bazama | procesna shema, bilance i idealni modeli s navedenim pretpostavkama |
| PTV Vissim i Visum, Synchro | umjereni modeli i licencirani parametri | nacrt raskrižja, osnovni račun kapaciteta, najkraći put |
| Petrel, Eclipse, HEC-RAS 2D | golemi podaci i dugi računi | izolinije, profil, stup bušotine, Manningova formula |
| ECDIS i brodski simulator | službene karte i ovjerena oprema; nije za navigaciju | vježba stabilnosti, ortodrome i plotiranja s upozorenjem |
| FPGA alati, LabVIEW s karticom, Packet Tracer | upravljanje uređajem ili zatvoren sustav proizvođača | izvoz VHDL-a, uvoz CSV mjerenja, crtež mreže i račun podmreža |
| Potpunu zamjenu za MATLAB i Mathematicu | tisuće funkcija i plaćeni dodaci | Python, matematika koja se radi, uvoz i izvoz CSV-a |
| Cijeli Adobe paket ili Lectru | priprema za tisak i industrijski strojevi | SVG i PDF u stvarnoj mjeri, krojni arak, kasnije DXF kroja |

**Poruka fakultetima.** Ne bih tvrdio da Studio "radi jednako ili bolje" od ovih programa. Točna i dalje jaka tvrdnja je: "Zadatke iz prvih godina riješiš bez instalacije i licence, na bilo kojem uređaju, s vidljivim postupkom, a datoteku otvoriš u programu koji traži tvoj fakultet." Nacrt, tablica i kod moraju zato imati provjeren prijenos u AutoCAD, Excel i Jupyter.

## 4. Granice ovog istraživanja

- Nije potvrđen program na: FSB-u, Arhitektonskom, Geodetskom, FGAG-u Split, Pomorskom u Splitu i Zadru, u Dubrovniku te na nižim razinama Grafičkog. Prije ponude tim fakultetima treba pitati nastavnika ili studenta.
- Kemijsko-tehnološki u Splitu, PTF u Osijeku i PMF u Splitu nisu ušli u tablicu jer nisam našao njihove opise predmeta.
- Dio dokumenata je star: FPZ 2019./2020., RITEH strojarstvo 2021., Matematika Rijeka i starije izdanje Građevinskog bez jasne godine.
- Imena programa tražio sam strojno u velikim PDF-ovima i zatim čitao okolni tekst. Izostanak imena ne znači da se program ne koristi.
- Studio sam procijenio čitanjem koda, a ne isprobavanjem u pregledniku.
- Prije stavki 1, 2, 3 i 6 treba provjeriti licence knjižnica i njihovu stvarnu veličinu; ovdje to nije mjereno.
