# Što studio treba za društvene, humanističke, biomedicinske i umjetničke fakultete

Datum: 21. 12. 2026. Samo istraživanje, kod nije mijenjan.

## Kako čitati

- **[P]** otvoren je dokument fakulteta i program ili zadatak piše u njemu. **[S]** vidljivo samo u sažetku tražilice, dokument nije otvoren. **[N]** nije potvrđeno.
- "Danas" je ocjena prema kodu (`src/js/`), ne prema dokumentaciji.
- Statistika, jača matematika i bilješke po PDF-u već se rade. U tablici su označene kao "u izradi" i ne predlažu se ponovno.
- Veličina skupina (DZS, zima 2024./2025., ukupno 147.454 studenta): društvene 58.362, biomedicina i zdravstvo 19.199, humanističke 7.951, interdisciplinarno znanstveno 8.279, likovna 751, glazbena 639, dizajn 601, primijenjena 484, kazališna 198, filmska 165. [Izvor, tablica 4](https://podaci.dzs.hr/media/jf4pseli/obr-2025-4-5-studenti-upisani-na-stručni-i-sveučilišni-studij-u-zimskom-semestru-ak-g-2024-_2025.pdf) [P]

## Što studiji danas stvarno mogu

| Studio (datoteka) | Može | Ne može |
| --- | --- | --- |
| Ekonomija (`fields10.js`) | Jedan stalni model: količina, cijena, trošak i stalni trošak po mjesecu, do 36 mjeseci, klizač obujma, dva grafikona, CSV | Vlastiti stupci, formule, bilanca, knjiženje, NSV, amortizacija, uvoz podataka |
| Anatomija (`fields10.js`) | Shema kostura ili vlastita slika, do 18 točaka s nazivom, sakrivanje i provjera znanja | Slika se smanjuje na najviše 600 px i oko 70 kB; nema područja, duljine, kuta, mjerila ni više slika |
| Film (`fields10.js`) | Do 16 kadrova, skica, naziv, trajanje, tri crtane scene, pokret kamere, zvučna podloga, izvoz WebM | Uvoz fotografije ili videa, scenarij, dijalog, plan snimanja, montaža snimljenog materijala |
| Glazba (`signals10.js`) | Klavijatura, snimanje, prikaz nota kao traka (dvije oktave, 4/4), do 1.024 note, uvoz i izvoz MIDI | **Nema crtovlja.** Nema ključeva, predznaka, stanki, drugih mjera, teksta, akorda, MusicXML-a ni ispisa nota |
| Grafički dizajn (`visualarts10.js`) | Pet jednostavnih oblika i tekst do 120 znakova, stranice A3 i A4, mreža, SVG, HTML svih stranica | Fotografije, slobodne krivulje, tekst koji teče kroz stupce, stilovi, PDF za tisak, CMYK, prototip sučelja |
| Likovni atelje (`visualarts10.js`) | Kistovi, do 24 sloja, stapanje, vodilice perspektive, PNG po slojevima | Uvoz fotografije, odabir područja, krivulje boja, retuš |
| Modni dizajn (`fields10.js`) | Jedan parametarski obris, kroj 1:1 na A4 | Kroj po mjerama tijela, više krojnih dijelova |
| Programiranje (`fields10.js`) | Do 12 datoteka, izvoz IPYNB | Kod se ne izvršava (kaže i samo sučelje) |
| Bilježnica (`rich13.js`, `word.js`) | Naslovi, popisi, citatni blok, podebljano, kurziv, skice, izvoz u Word | Fusnote, tablice, popis literature, unakrsne reference |
| Platno (`board.js`) | Tekst, slike, crtež, studijski objekti, povijest | Poveznice koje prate pomaknute objekte, pa nema pravih dijagrama |
| Obrana (`defense.js`) | Do 80 slajdova iz teksta i slika, izvoz HTML, komentari | PowerPoint; to nije program nijedne struke, nego pomoć za izlaganje |

`studiji.js` je popis studija, a `bilj13.js` služi za kopije i prijenos bilježnice. Nijedna ne sadrži struku. Za pravo, povijest, jezike, psihologiju, sestrinstvo, socijalni rad i nastavničke studije **ne postoji nijedan studio**.

## 1. Tablica po fakultetima

| Fakultet | Program ili zadatak u nastavi (dokaz) | Tipičan studentski zadatak | Danas | Što nedostaje |
| --- | --- | --- | --- | --- |
| Pravo, Zagreb | [Građanski parnični postupak: "Izraditi nacrt tužbe i pisanog odgovora na tužbu na temelju problemskog zadatka"](https://www.pravo.unizg.hr/wp-content/uploads/2023/02/45561-IUK.pdf) [P]; [studija slučaja kao metoda](https://www.pravo.unizg.hr/wp-content/uploads/2023/02/31873-IUK.pdf) [P] | Iz činjenica izdvoji sporno, nađi normu, zaključi, napiši podnesak | ne | Studio slučaja: činjenice, stranke, norma, zaključak, nacrt podneska |
| Ekonomija, Zagreb | [SAS, STATISTICA, Stata, EViews](https://www.efzg.unizg.hr/departments/statistics/2823) [P] | Regresija, vremenski niz | u izradi | Statistički studio; EViews projekti ne mogu se otvarati |
| Ekonomija i stručni studiji, Split | [Excel: funkcije, grafikoni, pivot tablice](https://www.oss.unist.hr/sites/default/files/dokumenti/studiji/strucni-studiji/racunovodstvo-i-financije/nastavni-program/SRF009_Poslovna_statistika.pdf) [P]; [skripta iz dvojnog knjigovodstva](https://www.oss.unist.hr/sites/default/files/file_attach/Osnove%20ra%C4%8Dunovodstva%20RIF%20-%20Dijana%20Perku%C5%A1i%C4%87.pdf) [P] | Pivot tablica; knjiženje promjena na kontima | djelomično | Prava tablica s formulama, konta, bilanca |
| Ekonomija, Zadar | [Word i Excel](https://ekonomija.unizd.hr/Portals/4/Informatika24_25_Izvedbeni%20plan.pdf) [P] | Uredi dokument i tablicu | djelomično | Formule, uvoz i izvoz XLSX |
| Ekonomija, Rijeka, Osijek, Pula, Dubrovnik | Programi po kolegijima [N] | | | Vjerojatno isto (Excel, statistika), nije potvrđeno |
| Turizam, Opatija | [MS Office, većina vježbi u Excelu](https://fthm.uniri.hr/images/ured_za_studente/prediplomski_studij/petu/2022-23/DINP_2022-23/1._DINP_Poslovna_informatika_PETU_MUH_2022.pdf) [P]; [Oracle Hospitality Opera](https://fthm.uniri.hr/images/ured_za_studente/diplomski_studij/MUH/2022-23/DINP_2022-23/Zimski_/1._DINP_Hotelske_operacije_MUH_2022.pdf) [P] | Izračun u tablici; prijava gosta u Operi | djelomično | Formule; Opera je zatvoren sustav |
| Politologija, Zagreb | [SPSS i PSPP; na drugom kolegiju protokol intervjua i shema kodiranja](https://www.fpzg.unizg.hr/_download/repository/Informacijski%20paket%20-%20prijediplomski%20studiji%202024.-2025..pdf) [P] | Obradi anketu; kodiraj intervjue | ne (SPSS dio u izradi) | Kodiranje teksta |
| Novinarstvo, Zagreb | [Isti paket: fotografiranje, AV snimanje, montaža](https://www.fpzg.unizg.hr/_download/repository/Informacijski%20paket%20-%20prijediplomski%20studiji%202024.-2025..pdf) [P]; programi montaže nisu imenovani [N] | Radijski prilog, TV prilog, prijelom | ne | Montaža zvuka, tekst priloga s minutažom |
| Psihologija, Rijeka | [JASP](https://ffri.hr/psihologija/doc/2026_2027_Psihologija_Izvedbeni_planovi_-_PS_ZS_i_LJS.pdf) [P]; [SPSS, faktorska analiza](https://ffri.uniri.hr/wp-content/uploads/PSIH-izvedbeni_dipl-2025_2026.pdf) [P] | t-test, korelacija, valjanost testa | u izradi | Ne dirati izvan statističkog studija |
| Psihologija, Zagreb | [Zotero i APA stil](https://psihologija.ffzg.unizg.hr/wp-content/uploads/2026/03/PDS-program-studija_veljaca_2026_final.pdf) [P] | Popis literature, izvještaj po APA pravilima | ne | Reference i citati |
| Sociologija, Zagreb | [Izvori za Atlas.ti, MAXQDA i NVivo](https://thetha.ffzg.hr/ECTS/Predmet/Index/33878) [P, kao literatura, ne kao obvezan program] | Kodiraj intervjue, izvedi teme | ne | Kodiranje, knjiga kodova, matrica |
| Hrvatsko katoličko sveučilište | [Knjiga o NVivu u literaturi](https://inp.unicath.hr/public/en/akademskegodine/6/kolegiji/116/pdf/report) [P]; [SPSS u sestrinstvu](https://arhiva.unicath.hr/hks2015/wp-content/uploads/2024/10/2.5.-IBZ2_24-25.docx.pdf) [P] | Kvalitativna analiza; opis podataka | ne | Kao gore |
| Fonetika, Zagreb | [Praat: F0, trajanje, PSOLA; IPA transkripcija](https://fonet.ffzg.unizg.hr/wp-content/uploads/Phonetics-%E2%80%93-Study-programme-and-course-descriptions-2025-2026.pdf) [P] | Izmjeri formante, transkribiraj izgovor | ne | Spektrogram, F0, slojevi oznaka, IPA tipkovnica |
| Lingvistika, Zadar | [Konstituentska struktura "stablastim prikazom"](https://lingvistika.unizd.hr/Portals/32/docs/silabusi%202017/Sintaksa%20-%20opis%20predmeta%20za%20izvedbeni%20%28lj.s.%20ak.%20g.%202017.2018%29.pdf) [P, 2017./2018.] | Nacrtaj stablo zadane rečenice | ne | Uređivač sintaktičkih stabala |
| Prevoditeljstvo, Rijeka i Zadar | [Prijevodna memorija i terminološka baza u MultiTransu, paralelni korpus u SketchEngineu](https://ffri.uniri.hr/wp-content/uploads/PREV-program_dipl-2025_2026.pdf) [P]; [SDL Trados, MateCat, Smartcat](https://ffs.unizd.hr/Portals/16/Strojno%20potpomognuto%20prevodenje_2025-2026.pdf) [P] | Prevedi po segmentima, poravnaj tekst | ne | Dva stupca segmenata, memorija, TMX i TBX |
| Povijest, Split | [Kritička interpretacija povijesnih karata; latinska te glagoljska i ćirilska paleografija](https://www.ffst.unist.hr/_download/repository/Povijest%20prijediplomski%20studij%20-%20elaborat%20-%20travanj%202025.%5B1%5D.pdf) [P] | Pročitaj ispravu, prepiši je, datiraj, odredi mjesto | ne | Slika i prijepis usporedno, vremenska crta, karta |
| Povijest, Rijeka | [Analiza povijesnih izvora kao ishod; kritika i interpretacija izvora](https://ffri.uniri.hr/wp-content/uploads/POV-izvedbeni_prijedipl-2023_2024-ZS.pdf) [P] | Tko, kada, zašto, koliko je izvor pouzdan | ne | Obrazac kritike izvora vezan uz ulomak |
| Arheologija, Zagreb i Zadar | [AutoCAD, Agisoft Metashape, QGIS](https://arheo.ffzg.unizg.hr/wp-content/uploads/2021/10/ARH_PopisIzvedbenihPlanovaIPredmeta_2021_22.pdf) [P]; [AutoCAD, Zadar](https://www.unizd.hr/Portals/2/1_3_2_%20Izvedbeni%20plan%20-%20obrazac_Tecaj%20geodezije%202024-2025.docx) [P]; [GIS analize, Zadar](https://www.unizd.hr/Portals/2/GIS.pdf) [P] | Crtež sonde, karta nalazišta, profil keramike | djelomično | Crtanje preko slike u mjerilu, karta s točkama; fotogrametrija ne |
| Filozofija, Rijeka i Zadar | [Mape argumenata](https://ffri.uniri.hr/wp-content/uploads/FIL-izvedbeni_prijedipl-2023_2024-ZS.pdf) [P]; [istinitosne tablice i stabla](https://filozofija.unizd.hr/Portals/24/Logika%20I%202023-4_1.pdf) [P] | Nacrtaj argument, provjeri valjanost | ne | Mapa argumenata, tablica i stablo istinitosti |
| Informacijske znanosti, Osijek | [Zotero, metapodaci, jednostavne baze i mrežne stranice; SPSS ili Statistica](https://www.ffos.unios.hr/wp-content/uploads/2026/02/Web_Informatologija_DP-prijediplomski_2025-2026.pdf) [P] | Oblikuj bazu, napiši stranicu, uredi reference | djelomično | SQL u pregledniku, pregled HTML-a |
| Hrvatski studiji, Zagreb | [SPSS](https://fhs.unizg.hr/en/course/ass_a) [S] | ANOVA, regresija | u izradi | |
| Učiteljski, Rijeka | [GeoGebra, digitalni radni listići i kvizovi, analiza pripreme za sat](https://www.ufri.uniri.hr/files/studiji/Integrirani_Uciteljski_studij_izmjene_i_dopune_programa_2022.pdf) [P] | Pisana priprema, radni listić, kviz | djelomično | Predložak pripreme, listić, kviz s ključem |
| Nastavnički smjerovi, Rijeka | [Detaljna nastavna priprema kao vježba](https://phy.uniri.hr/wp-content/uploads/2025/10/Izvedbeni-plan_Didaktika-1.pdf) [P]; [GeoGebra](https://math.uniri.hr/wp-content/uploads/2026/02/Izvedbeni-obrazac-PRNM-2025_2026.pdf) [P] | Priprema: ishodi, tijek sata, vrednovanje | ne | Kao gore |
| Nastavnički smjer informatike, PMF Split | [Vizualno programiranje: Scratch, Tynker i osmišljavanje scenarija poučavanja](https://www.pmfst.unist.hr/wp-content/uploads/predmeti/pmid38_eng.pdf) [P] | Program od blokova, scenarij sata | ne | Blokovsko programiranje i pokretanje programa |
| Učiteljski, Zagreb, Osijek, Pula | Programi po kolegijima [N]; Scratch i GIMP u Zagrebu samo kao teme diplomskih radova [S] | | | |
| Edukacijsko-rehabilitacijski, Zagreb | [Excel; STATISTICA, SAS ili SPSS](https://www.erf.unizg.hr/_download/repository/erfunizg_nastavni_plan_preddiplomski_studij_logopedija_2010.pdf) [P, 2010.]; [CLAN i CHAT u diplomskim radovima](https://repozitorij.erf.unizg.hr/islandora/object/erf:128/datastream/PDF/view) [S] | Prepiši govorni uzorak, prosječna duljina iskaza | ne | Prijepis uz zvuk, izračun duljine iskaza |
| Kineziologija, Zagreb | [Izborni kolegij: uvod u SPSS](https://www.kif.unizg.hr/_download/repository/Kinesiology_Integrated_Undergraduate_And_Graduate_University_Study_Programme__v2015_EN.pdf) [P, 2015.]; Kinovea [N] | Obradi mjerenja, analiziraj pokret | u izradi / ne | Kut i putanja na slici ili videu |
| Teologija, Zagreb i Split | [Egzegetske metode na biblijskim tekstovima](https://www.kbf.unizg.hr/wp-content/uploads/2026/01/7.-Egzegetske-metode-i-pristupi-Bibliji.pdf) [P]; [grčki, gramatička analiza](https://www.kbf.unist.hr/images/dok/ects/KBF226-2025.pdf) [P] | Struktura ulomka, usporedba triju evanđelja | ne | Usporedni stupci, bilješke uz riječ, grčki i hebrejski |
| Socijalni rad, Zagreb | [Genogram, obiteljska konferencija, plan intervencije](https://www.pravo.unizg.hr/wp-content/uploads/2023/02/31890-NTJ.pdf) [P]; [studije slučaja](https://www.pravo.unizg.hr/wp-content/uploads/2025/10/Ishodi-ucenja-Sveucilisni-diplomski-studij-Socijalni-rad.pdf) [P] | Nacrtaj obitelj kroz tri naraštaja, plan pomoći | ne | Genogram s pravim znakovima, plan; ekomapa [N] |
| Medicinski fakultet, Rijeka | [Tumačenje EKG zapisa, studij sanitarnog inženjerstva](https://inp.medri.uniri.hr/public/hr/akademskegodine/7/kolegiji/539/pdf/report) [P]; EKG i električna os na medicini [S]; [Excel i MedCalc na laboratorijskoj dijagnostici](https://medri.uniri.hr/wp-content/uploads/2023/09/INP_MLD-Medicinska-statistika-2023-24.pdf) [P]; virtualni preparati u patologiji [S] | Izmjeri intervale i električnu os, označi preparat | djelomično | Mjerke na slici, velika slika, mreža papira |
| Medicina, Zagreb, Split, Osijek | EKG vježba u [Splitu](https://neuron.mefst.hr/docs/medicina/medicine_engl/katedra_fiziologija/Medicina/Program_Medicina_2025-26.doc) [S]; ostalo [N] | | djelomično | Kao gore |
| Dentalna medicina, Rijeka i Zagreb | [Ucrtavanje zuba na milimetarski papir](https://fdmri.uniri.hr/wp-content/uploads/2025/10/Morfologija-zuba-s-dentalnom-antropologijom.pdf) [P]; [modeliranje i rezbarenje, Zagreb](https://www.testweb.sfzg.hr/_news/13313/Morfologija%20PLAN%202025-2026..pdf) [S]; CAD programi [N] | Nacrtaj plohe zuba u uvećanju | djelomično | Milimetarska podloga i mjerilo; vosak ostaje u ruci |
| Farmacija, Rijeka | [Farmakokinetika: režim doziranja, bioraspoloživost, parametri](https://medri.uniri.hr/wp-content/uploads/2025/10/INP_Biofarmacije_s_farmakokinetikom_2025_2026.pdf) [P] | Iz tablice koncentracija izračunaj poluvijek i površinu ispod krivulje | ne | Tablica i polulogaritamski graf |
| Kemoinformatika, Rijeka | [ChemSketch, DataWarrior, PyMOL, Avogadro](https://biotech.uniri.hr/wp-content/uploads/2026/01/BIL307-Kemoinformatika-2026.pdf) [S] | Nacrtaj molekulu, pregledaj protein | ne | Pripada istraživanju prirodnih znanosti |
| Farmacija, Zagreb | Programi po kolegijima [N] | | | |
| Veterina, Zagreb | [Statistica 14 i Excel](https://www.vef.unizg.hr/wp-content/uploads/2023/10/Informacijski-2023-2024-HRV.pdf) [P], isti dokument navodi i anatomske atlase | Obrada podataka, prepoznavanje kostiju | djelomično | Atlas s vlastitim slikama više vrsta |
| Sestrinstvo, Rijeka | [Sestrinske dijagnoze, plan njege, dokumentacija](https://fzsri.uniri.hr/wp-content/uploads/2026/01/Proces-zdravstvene-njege_FZR-RI_IZV.pdf) [P] | Procjena, dijagnoza, cilj, postupci, vrednovanje | ne | Obrazac procesa njege za izmišljenog pacijenta |
| Fizioterapija, Rijeka | [Mjere opsega pokreta i mišićne jakosti](https://fzsri.uniri.hr/wp-content/uploads/2025/09/Procjena-Izvedbeni-plan-2425.pdf) [P]; [faze hoda](https://fzsri.uniri.hr/wp-content/uploads/2025/09/Klinicka-kineziologija-25_26.pdf) [P] | Izmjeri kut zgloba, raščlani hod | ne | Kutomjer na slici, obrazac mjerenja |
| Primijenjene umjetnosti i dizajn, Rijeka | [Photoshop, Illustrator, Figma, Adobe XD, Blender](https://apuri.uniri.hr/wp-content/uploads/2025/09/Prijediplomski-studij-Graficki-dizajn-i-vizualne-komunikacije_2026.pdf) [P] | Plakat, sučelje, 3D prizor | djelomično | Fotografije, krivulje, prijelom, prototip |
| Akademija, Osijek | [Tečaj: Photoshop, Illustrator, InDesign](https://www.uaos.unios.hr/eng/computer-graphic-design-and-applied-graphics/) [P]; [sinopsis i knjiga snimanja](https://www.uaos.unios.hr/wp-content/uploads/2025/10/MA-Ilustracija-rujan-2025.pdf) [P] | Prijelom, ilustracija, knjiga snimanja | djelomično | Kao gore, i tekst uz kadar |
| Likovna akademija i Studij dizajna, Zagreb; akademija, Split | Programi [N], u dostupnim paketima nisu imenovani | Crtanje, slikanje, plakat | djelomično | |
| Glazbena pedagogija, Osijek | [Sibelius 7 i MuseScore, snimanje, MIDI](https://www.uaos.unios.hr/wp-content/uploads/2025/10/BA-Glazbena-pedagogija-rujan-2025.pdf) [P] | Partitura za zbor ili sastav | **ne** | Crtovlje, partitura, MusicXML, ispis |
| Sveučilište Sjever, glazba i mediji | [Računalna notografija, tonsko snimanje, audio produkcija](https://www.unin.hr/wp-content/uploads/Course-catalogue-Music-and-media-undergraduate.pdf) [P] | Klavirski izvadak, snimka i obrada | ne | Kao gore, i montaža zvuka |
| Crkvena glazba, Zagreb | [Analiza glazbenih oblika](https://www.kbf.unizg.hr/wp-content/uploads/2026/03/9-Magdalenic-Analiza-glazbenih-oblika-II.pdf) [P] | Označi oblik i harmonijske funkcije u notama | ne | Oznake oblika i stupnjeva ispod crtovlja |
| Muzička akademija, Zagreb i Pula | Programi [N]; Pula ima [solfeggio i sviranje partitura](https://mapu.unipu.hr/_download/repository/01%20MAPU%20IPN%202025-2026%20Glazbena%20pedagogija%20-%20Prijediplomski.pdf) [P] | Harmonijski zadatak, diktat | ne | |
| Dizajn i audiovizualne komunikacije, Pula | [Blender, AutoCAD, Inventor, sinopsis, produkcijski plan, knjiga snimanja](https://www.unipu.hr/_download/repository/Izvedbeni%20plan%20studija%20-%20Sveu%C4%8Dili%C5%A1ni%20diplomski%20studij%20Dizajn%20i%20audiovizualne%20komunikacije%202025-20266.pdf) [P] | Dokumentacija snimanja, 3D model | djelomično | Scenarij, popis kadrova, plan |
| Kazališna scenografija, Rijeka | [Skice, tehnički nacrti, maketa](https://apuri.uniri.hr/wp-content/uploads/2024/04/Kazalisna-scenografija-A.pdf) [P] | Nacrt pozornice u mjerilu | djelomično | Predložak pozornice u Arhitekturi |
| Akademija dramske umjetnosti, Zagreb | Programi montaže [N], stranica nije bila dostupna | Scenarij, plan snimanja, montaža | djelomično | |
| Vojni studiji, Zagreb | [ArcGIS, SPSS, RStudio, Python, AutoCAD](https://vojni.unizg.hr/_download/repository/Informacijski_paket_ECTS-a_2020-2021_preddiplomski.pdf) [P] | Vojnogeografska analiza, karta | ne | Karta sa slojevima; analiza terena ostaje u GIS-u |
| Policijski studij, Zagreb | [Kolegij Rad na mjestu događaja](https://kriminalistika.gov.hr/UserDocsImages/04_vps/2025/6/2-VKJS%20-%20prijediplomski%20studij%20-%2024-25%20-%20izvanredni.pdf) [P, samo naziv]; skica i i2 Analyst [N] | Skica mjesta događaja s kotama | djelomično | Znakovi i brojevi tragova u tlocrtu |

## 2. Deset najboljih dopuna

Redoslijed je umnožak broja studenata i udjela zadatka koji preglednik može riješiti bez poslužitelja. Područja su iz DZS-a. Broj po pojedinoj struci DZS u tom dokumentu ne daje, pa su redci 3 do 10 **gruba procjena bez izvora**, kao i stupac "udio zadatka" u svim redcima; dobro za redoslijed, ne za objavu.

| # | Dopuna | Studenti (približno) | Udio zadatka | Umnožak | Veličina |
| --- | --- | --- | --- | --- | --- |
| 1 | Proračunska tablica | 77.500 (društvene i biomedicina) | 0,8 | 62.000 | L |
| 2 | Reference, fusnote i tablice u tekstu | 85.500 (uz humanističke) | 0,7 | 60.000 | L |
| 3 | Računovodstvo i financije | 25.000 | 0,7 | 17.500 | M |
| 4 | Stručni obrasci: njega, priprema za sat, plan pomoći | 15.000 | 0,9 | 13.500 | M |
| 5 | Mjerenje i označavanje slike | 19.200 | 0,5 | 9.600 | M |
| 6 | Kodiranje teksta i kritika izvora | 12.000 | 0,7 | 8.400 | L |
| 7 | Pravni slučaj i podnesak | 8.000 | 0,8 | 6.400 | M |
| 8 | Dijagrami i logika | 8.000 | 0,75 | 6.000 | M |
| 9 | Vremenska crta i karta | 6.000 | 0,7 | 4.200 | M |
| 10 | Zvuk: govor i prilog | 4.000 | 0,5 | 2.000 | L |

**1. Proračunska tablica (L).** Riješiti: izračun s formulama, sortiranje i filtriranje, pivot tablicu, grafikon, kalkulaciju troškova, farmakokinetičku tablicu. Treba: ćelije s formulama (oko 80 funkcija, hrvatski i engleski nazivi), relativne i apsolutne adrese, format broja i datuma, uvoz i izvoz XLSX i CSV, grafikoni u tekst, polulogaritamska os. Zajednička mreža sa statističkim studijem, ne druga. Nemoguće: makronaredbe (VBA) i potpuna vjernost složenih Excelovih datoteka, jer Excelov format i ponašanje nisu u cijelosti ponovljivi.

**2. Reference, fusnote i tablice (L).** Riješiti: seminar i završni rad s fusnotama, popis literature u APA, Chicago i hrvatskim pravnim i povijesnim običajima, uvoz iz Zotera (BibTeX, RIS), provjera da svaki citat ima stavku u popisu. Treba: žive fusnote i tablice u bilješci, stilovi citiranja, izvoz pravih Word fusnota. Glavni Ductus već ima kod za citate (`src/editor`), pa prvo treba odlučiti je li to posao studija ili samo prijenos. Nemoguće: automatsko dohvaćanje podataka po DOI-ju bez mreže; provjera postoji li izvor.

**3. Računovodstvo i financije (M).** Riješiti: knjiženje u dnevnik i na T-konta, provjera da duguje odgovara potražuje, bruto bilanca, bilanca i račun dobiti i gubitka, amortizacija, točka pokrića, neto sadašnja vrijednost, interna stopa, plan otplate kredita, pokazatelji. Treba: zadani zadatak s vježbenim kontnim planom, prikaz pogreške po stavci, izvoz u tablicu. Postojeći studio Ekonomija postaje jedan od predložaka. Nemoguće: službene porezne prijave i stopa koja je uvijek ažurna; stope mora upisati korisnik.

**4. Stručni obrasci (M).** Riješiti: proces njege (procjena, dijagnoza, cilj, postupci, vrednovanje), pisanu pripremu za sat (ishodi, tijek, metode, vrednovanje), plan intervencije, radni listić i kviz s ključem. Treba: jedan pogon za obrasce s predlošcima po struci, provjera praznih polja, izvoz u Word, vidljiva uputa "samo izmišljeni pacijent ili učenik". Nemoguće: popis sestrinskih dijagnoza bez dozvole nositelja prava; stručna ocjena plana.

**5. Mjerenje i označavanje slike (M).** Proširenje Anatomije. Riješiti: atlas s vlastitim slikama, preparat, kut zgloba, faze hoda, intervali i os na EKG-u, zub na milimetarskoj mreži, analiza kompozicije slike. Treba: slika do barem 3.000 px, područja, strelice, duljina i kut s umjeravanjem, više slika u nizu, usporedba prije i poslije, vježba sakrivenih oznaka. Umnožak je manji jer pokriva samo dio nastave biomedicine. Nemoguće: automatsko tumačenje nalaza, cijeli mikroskopski preparati od više gigabajta, medicinski valjana mjera.

**6. Kodiranje teksta i kritika izvora (L).** Riješiti: kodiranje intervjua, analizu sadržaja medija, kritiku povijesnog izvora, egzegezu ulomka, prijepis isprave uz sliku. Treba: oznake na ulomku, knjiga kodova s opisom, matrica kod puta izvor, slaganje dvaju kodera (Cohenova kapa), tekst i slika usporedno, dva do tri usporedna stupca, prikaz grčkog, hebrejskog i glagoljice. Nemoguće: otvaranje NVivo i MAXQDA projekata u cijelosti; pouzdano strojno čitanje starih rukopisa.

**7. Pravni slučaj i podnesak (M).** Riješiti: problemski zadatak i nacrt tužbe i odgovora. Treba: činjenice s datumima, sporne i nesporne, stranke i odnosi, tablica "pretpostavka norme, činjenica, dokaz, ispunjeno", zaključak, kostur podneska koji se puni iz tablice, popis izvora koje upisuje student. Nemoguće: pretraga važećih propisa i sudske prakse bez mreže; pravna ocjena.

**8. Dijagrami i logika (M).** Riješiti: genogram, sintaktičko stablo, mapa argumenata, dijagram stranaka i odnosa, istinitosna tablica i stablo. Treba: čvorovi s poveznicama koje se pomiču zajedno, četiri skupa znakova, unos stabla zagradama, automatski raspored, SVG. Tablica i stablo istinitosti računaju se točno. Nemoguće: pouzdano automatsko raščlanjivanje hrvatske rečenice u malom izvanmrežnom paketu; student crta, alat provjerava samo oblik.

**9. Vremenska crta i karta (M).** Riješiti: periodizaciju, slijed događaja u slučaju, kartu nalazišta ili bitaka, slijepu kartu za vježbu. Treba: neizvjesni datumi (oko, prije, između), usporedni nizovi, ugrađena obrisna karta Hrvatske i Europe, vlastita skenirana karta kao podloga, točke i putovi, uvoz GeoJSON-a. Nemoguće: puni GIS, snimke terena i povijesne granice bez provjerenog izvora podataka.

**10. Zvuk: govor i prilog (L).** Riješiti: rez i spajanje radijskog priloga, prijepis uz zvuk s vremenom, prosječnu duljinu iskaza, valni oblik, spektrogram i visinu glasa. Treba: više traka, ublažavanje rubova, izvoz WAV, slojevi oznaka i izvoz u Praatov TextGrid, IPA tipkovnica, privola govornika. Nemoguće: potpuna zamjena Praatovih skripti i sigurna točnost formanata na lošoj snimci; točan automatski prijepis hrvatskog govora bez velikog modela.

### Odmah iza prvih deset, ali važno za tvrdnju "imamo sve za taj fakultet"

Umjetnički studiji brojem su mali (oko 2 %), pa po ovoj formuli gube. Ondje, međutim, studio već postoji i najbrže razočara:

- **Notno crtovlje (L):** studio Glazba nema note na crtovlju, a opis u aplikaciji obećava "Note, ritam". To je najveći raskorak između naziva i sadržaja. Treba crtovlje, partitura, tekst pjesme, MusicXML i ispis; harmonijske oznake kao drugi korak. Dok toga nema, opis treba ublažiti.
- **Grafički dizajn (L):** uvoz fotografije, slobodne krivulje, tekst kroz stupce, stilovi, PDF s dodatkom za obrez. Bez fotografije nema ni plakata ni novina.
- **Film (M):** vlastita slika u kadru, scenarij u uobičajenom obliku, popis kadrova i plan snimanja.
- **Prevođenje (M):** dva stupca segmenata, memorija i glosar, TMX.

## 3. Što ne pokušavati i što ponuditi umjesto toga

| Ne raditi | Zašto | Ponuditi |
| --- | --- | --- |
| Kliničke odluke, doze za stvarnog pacijenta, tumačenje nalaza | Opasno, uz moguće obveze za medicinske proizvode | Izmišljeni slučaj, vidljiv postupak računa, oznaka "samo za učenje" |
| Pravne baze i važeći propisi | Mijenjaju se svaki dan, dio je pod licencijom | Polje za izvor i datum pristupa, poveznica na Narodne novine |
| Stvarni podaci pacijenata, korisnika i učenika | Posebno osjetljivi podaci | Predlošci s izmišljenim osobama i upozorenje pri unosu |
| Psihološki testovi i norme | Autorska prava i zaštita testa | Obrazac za vlastiti upitnik i bodovanje |
| Puna zamjena za Photoshop, Premiere, Blender, AutoCAD | Godine rada, slaba izvedba na mobitelu | Skica, plan i dokumentacija procesa, uvoz gotove slike ili modela |
| Opera i drugi hotelski sustavi | Zatvoren sustav, vježba se licencirani program | Vježbena recepcija: tijek prijave gosta i račun kao obrazac |
| NVivo, SPSS, Trados "jednako ili bolje u svemu" | Netočna tvrdnja, lako ju je provjeriti | Popis zadataka koje studio rješava i izvoz u otvorene oblike |
| Fotogrametrija, analiza terena, LiDAR | Prevelike datoteke i račun | Crtanje preko gotove snimke, karta s točkama |
| Molekularno pristajanje i velike strukture | Pregled je moguć, ozbiljan račun nije | Pregled male strukture, u prirodnim znanostima |
| Automatsko čitanje glagoljice, starih rukopisa i govora | Nepouzdano, veliki modeli | Prijepis uz sliku ili zvuk, s oznakom nesigurnog mjesta |
| Ruke, tijelo i materijal (njega, vosak, kiparstvo, gluma) | Vještina se ne uči na zaslonu | Dnevnik vježbi, fotografije procesa, samoprocjena |

## Što nije potvrđeno

- Nema potvrđenih programa za Dubrovnik, Muzičku akademiju u Zagrebu, Akademiju dramske umjetnosti, Likovnu akademiju, Studij dizajna u Zagrebu i umjetničku akademiju u Splitu.
- Kinovea, i2 Analyst, InDesign u novinarstvu, exocad i Scratch na učiteljskim fakultetima nisu nađeni u pregledanim silabusima (Scratch je potvrđen samo na PMF-u u Splitu). Ne navoditi ih kao činjenicu u prodaji.
- Većina dokaza je iz Zagreba, Rijeke, Splita, Osijeka i Zadra. Neki su stariji (logopedija 2010., kineziologija 2015., lingvistika 2017./2018., arheologija 2021./2022.).
- Prije velikih stavki (1, 2, 6, 10) vrijedi pokazati ovu tablicu po jednom nastavniku s ekonomije, prava, sestrinstva i glazbe.
