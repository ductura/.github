# Tehničko pisanje za Ducturu, detaljno istraživanje, 24.12.2026.

Formule vizualno s LaTeX-om iza, crteži verzionirani, tablice i grafovi vezani uz podatke, potrebe GFOS-a i tehničkih fakulteta općenito.

Ukupno 260 funkcija: prvih 60 u poglavlju 11, 136 funkcija TEH-61 do TEH-196 u 8 produktivnih krugova proširenja u poglavlju 16 i 64 nove funkcije TEH-197 do TEH-260 u krugovima 10 do 13 u poglavlju 17. Deveti krug bio je zasićenje unutar kutova krugova 1 do 8, ne dokaz da novih kutova nema. Četrnaesti krug ponavlja test zasićenja nakon drugog proširenja i opet ne daje novu funkciju.

## Kako čitati

- Za odluku danas: sažetak, stanje i faza 0 i 1.
- Za gradnju: model elementa, pravila po vrsti elementa i uvjeti gotovo po fazama.
- Za prodaju tehničkom fakultetu: poglavlje GFOS i matrica, bez tvrdnje da je sve gotovo.
- Za širinu nakon pilota: poglavlje 16, krugovi 1 do 8, svaka funkcija s fazom. Krug 9 objašnjava zasićenje unutar tih kutova i što se namjerno ne gradi.
- Za drugo proširenje: poglavlje 17, krugovi 10 do 13, TEH-197 do TEH-260. Novi kutovi su namjera prije rezultata, zahtjevi i verifikacija, kvaliteta mjerenja i fizički uzorak, sustav i regulativa te strojna interoperabilnost i hrvatski javni podaci. Krug 14 je novi test zasićenja.

Granice: bez postotka AI i bez presude o plagijatu, student vidi isti zapis kao nastavnik, AAI@EduHr i ISVU nisu odobreni ni gotovi, mock nije aplikacija, kod u repou nije dokaz da radi na stagingu. Samo permissive licence, copyleft je zabranjen osim neizmijenjenog hr-dict rječnika. Tehnički element je dokaz nastanka samo ako je nastao ili mijenjan u Ducturi, uvezeni element to nije i tako se označava.

## 1. Sažetak i preporuka

Tehničko pisanje nije dodatak editoru nego uvjet ulaska na tehničke fakultete. Dekan GFOS-a Hrvoje Krstić pitao je 18.12.2026. točno to: matematičke formule, tablice, grafikone i slike nacrta, uvoz i izvoz Word, PDF i LaTeX, podatke, AAI@EduHr i ISVU, cijenu i pilot. Daniel je 22.12.2026. odobrio smjer iz Scribe primjera: formula se piše vizualno kako izgleda, editor iza čuva LaTeX, a tehnički crtež pomiče se povlačenjem točke i svaka promjena ostaje obična verzionirana izmjena.

Preporuka u jednoj rečenici: svaki tehnički element, formula, tablica, graf, crtež i slika, postaje element s identitetom, izvorom, natpisom, oznakom za pozivanje, deklaracijom podrijetla i verzijama, a vizualno uređivanje uvijek piše natrag u izvor koji se može izvesti, usporediti i reproducirati.

Redoslijed vrijednosti:

1. Vizualna formula s LaTeX-om iza, numeriranje i pozivanje u tekstu. Najveća svakodnevna korist, zrela MIT biblioteka postoji.
2. SVG nacrt oštar pri zumiranju, veće granice slika i uvoza, komentar mentora na točku nacrta, usporedba dvije verzije nacrta. To je GFOS prag.
3. Tablica iz Excela i CSV-a s vrijednostima i zapisom formule, graf vezan uz tablicu. Student računa u Excelu, Ductura ne mora postati Excel, ali mora pošteno nositi rezultat i formulu iza njega.
4. Proračun kao niz koraka s jedinicama, provjera dimenzije kao pomoć, ne ocjena.
5. Crtež povlačenjem točaka na vlastitoj SVG sceni s izvozom u TikZ i SVG. Ne počinjati kompiliranjem tuđeg TikZ koda na poslužitelju.
6. DWG i DXF kao verzionirani prilog s prikazom iz izvezene slike. Uređivanje CAD geometrije u Ducturi ne obećavati. DWG biblioteke su GPL ili skupa komercijalna licenca, obje padaju na Ducturinim pravilima.

Što ne graditi: vlastiti CAD, vlastiti Excel, vlastiti CAS sustav simboličke matematike, GeoGebra ili Desmos ugradnju bez komercijalne licence, tldraw SDK bez plaćene licence, LibreDWG pod GPL-om, HyperFormula pod GPL ili komercijalnom licencom. Sve to ili košta, ili krši licencna pravila, ili odvlači od dokaza nastanka koji je Ducturina razlika.

Proširenje u poglavlju 16 ne mijenja taj redoslijed. Najvažnije novo izvan prvih 60: parametrirana varijanta zadatka po studentu, sirovi podaci odvojeni od radne kopije s nesigurnošću mjerenja, graf ovisnosti elemenata koji pokazuje što promjena pogađa, paket za repozitorij u PDF/A obliku, sigurnost uvezenih datoteka i pravila za povjerljive priloge. Struke izvan građevine ulaze kao predložak, paleta simbola i vrsta elementa na istom kosturu, ne kao poseban editor po fakultetu. Vlastiti solver, BIM autorstvo i CAD i dalje se ne grade, ni kad postoji permisivna biblioteka, jer solver nije dokaz nastanka i nosi odgovornost validacije.

Drugo proširenje u poglavlju 17 također ne mijenja redoslijed faza 0 do 5. Najvažnije novo iz TEH-197 do TEH-260: zaključana namjera prije rezultata s zapisom odstupanja, zahtjev vezan na element i provjeru, dizajn eksperimenta prije mjerenja, QA i QC serije mjerenja, lanac čuvanja uzorka, FMEA i tehnička specifikacija odabira, te strojno čitljiv izvoz podrijetla i metapodataka. To su funkcije dokaza nastanka i povjerenja, ne novi solveri. DWG i IFC i dalje su samo verzionirani prilog s prikazom iz izvezene slike, bez pregleda i uređivanja geometrije u Ducturi.

## 2. Stanje iz mape funkcije, što postoji i što je plan

Izvori: sastanci/gfos-krstic-analiza-odgovor.md od 18.12.2026. s provjerom koda, funkcije/plan-gfos-do-ponedjeljka-2026-12-21.md, funkcije/scribe-formule-crtezi-2026-12-22.md, funkcije/editor-istrazivanje-2026-12-24.md, funkcije/plagijat-kod-formule-nalaz.md i plagijat-slike-tablice-podaci-nalaz.md od 17.12.2026. Ovo istraživanje nije svježa provjera koda ni staginga 24.12., stanje je kako je zapisano u tim dokumentima.

| Element | Stanje zapisano | Granica |
|---|---|---|
| Formula | KaTeX prikaz, unos LaTeX zapisom, pokriva razlomke, korijene, indekse, grčka slova, sume i integrale u KaTeX opsegu | Nema vizualnog unosa, nema numeriranja i pozivanja dokazano, složeni LaTeX paketi izvan KaTeX opsega ne rade |
| Tablica | Napraviti i uređivati tablicu vrijednosti u radu | Nema Excel formula koje računaju ćelije, nema uvoza XLSX i CSV dokazano |
| Graf iz tablice | Djelomično | Tipovi, automatsko ažuriranje i izvoz nisu provjereni do kraja |
| Slika nacrta | PNG i JPEG do 5 MB | Nema SVG, nema DWG, veliki nacrt kao JPEG gubi oštrinu kota |
| Uvoz rada | DOCX i PDF do 2 MB, uvezeno označeno kao uvezeno | 2 MB je premalo za projektni rad s nacrtima, nema uvoza LaTeX datoteke |
| Izvoz rada | DOCX i PDF rade, LaTeX djelomičan | LaTeX izvoz ne prenosi slike kako treba |
| Vizualna formula i crtež povlačenjem | Plan odobren 22.12., objavljen na Ductus issue 2077 | Nije napravljeno |
| Komentar na element | Usidreni komentar mentora na tekst radi | Komentar na točku slike, formulu, ćeliju i graf nije dokazan |
| Provjera formula i tablica u prototipu plagijata | Kanonski zapis formule, slijed i struktura izvođenja, otisak slike, vrijednosti tablice, 316 od 316 i 302 od 302 testa u svojim krugovima | Prototip izvan produkcije, ogledni skup malen i istog autora, pragovi se mjere u pilotu |

Zaključak stanja: temelj postoji za tekstualni seminar i jednostavan proračun, ali tehnički rad puca na četiri mjesta: vizualni unos formule, oštar nacrt, veličina datoteka i izvoz koji nosi sve elemente. To su faza 0 i 1, ne kasniji ukras.

## 3. GFOS potrebe, što tehnički rad stvarno sadrži

### 3.1 Što je dekan tražio

Pet tema iz maila 18.12.2026.: tehnički rad s formulama, tablicama, grafikonima i slikama nacrta, uvoz i izvoz Word, PDF i LaTeX, pohrana i zaštita podataka i tko vidi rad, AAI@EduHr i ISVU, cijena, pilot i suradnja s drugim fakultetima. Daniel je 21.12.2026. sam odgovorio da cijena još nije određena i da konkretne informacije dolaze nakon sastanka s MZOM-om, odgovor se čeka. MZOM je sastanak odgodio zbog bolovanja i predložit će novi datum. Ništa u ovom dokumentu ne mijenja taj redoslijed i ništa se dekanu ne šalje bez Danielove odluke.

### 3.2 Kako izgleda pravi GFOS rad

Javni repozitorij GFOS-a pokazuje obrazac završnih i diplomskih radova građevine: proračun prema Eurokod normama, opterećenja snijega i vjetra, unutarnje sile, dimenzioniranje elemenata, granična stanja nosivosti i uporabljivosti, numerički model u programu kao što su Autodesk Robot Structural Analysis ili SCIA Engineer, crteži tlocrta, presjeka, pozicija i planova armature u AutoCAD-u, grafička dokumentacija uz tekst. Primjeri u izvorima: proračun čelične nadstrešnice, proračun drvenog krovišta s dijagramima unutarnjih sila, glavni projekt okvirne višekatne građevine s planovima armature. Datoteke gotovih radova u repozitoriju idu od oko 1,4 MB do 16,6 MB i 20,6 MB. To je gotov PDF, ne uvoz, ali pokazuje razmjer: granica uvoza od 2 MB i slike od 5 MB ne drži projektni rad s više nacrta.

Iz toga slijede potrebe koje opći editor ne vidi:

1. Proračun je lanac, ne jedna formula: zadatak, pretpostavke, opterećenja, proračun, provjera, zaključak. Mentor komentira srednji korak, ne samo rezultat.
2. Jedinice su dio točnosti: kN, kNm, MPa, m2, m3, kN/m2. Pogrešna jedinica je pogrešan proračun, ne tipfeler.
3. Norme se citiraju kao izvori: Eurokod 1 za djelovanja, Eurokod 5 za drvo, HRN EN oznake. Citiranje norme mora raditi kao citiranje literature, s oznakom norme i člankom.
4. Numerički model je vanjski alat: Robot, SCIA, AutoCAD. Ductura ne zamjenjuje te programe. Student u Ducturu donosi rezultate, dijagrame i crteže, a deklaracija kaže kojim programom je model napravljen i što je student sam odlučio. Dokaz nastanka tada je u odlukama, provjerama i doradi, ne u tuđem solveru.
5. Dijagrami unutarnjih sila, momenti, poprečne sile i pomaci nisu generički grafikon iz tablice. To su slike iz modela ili crteži, s osima i predznakom po konvenciji struke. Ductura ih nosi kao sliku ili crtež s natpisom i izvorom, ne pretvara ih u stupčasti graf.
6. Arhitektura ima drugi oblik: program, koncept, tlocrti i presjeci, materijali, obrazloženje, velike slike. Tamo oštrina nacrta, usporedba verzija projekta i komentar na točku tlocrta vrijede više od formule.
7. Laboratorijski rad: uzorak, metoda, mjerenja u tablici, graf s pogreškom mjerenja, rasprava. Tu graf iz tablice i jedinice u zaglavlju stupca nose posao.

### 3.3 Predlošci tehničkih radova

Predložak dolazi iz profila fakulteta kao podatak, ne upisan u kod za jedan fakultet:

1. Proračunski elaborat: zadatak, pretpostavke, opterećenja, proračun po koracima, provjera, zaključak, popis oznaka.
2. Projektni zadatak arhitekture: program, koncept, tlocrti i presjeci, materijali, obrazloženje, popis crteža.
3. Laboratorijski izvještaj: uzorak, metoda, mjerenja, graf, rasprava, nesigurnost mjerenja.
4. Završni i diplomski rad po pravilima fakulteta: naslovnica, sažetak na dva jezika, sadržaj, popis slika, tablica i formula, literatura, prilozi crteža.

Popis slika, tablica i formula gradi se sam iz natpisa elemenata. Student ga ne piše rukom i ne zaboravlja ažurirati.

## 4. Tržište i alati, što drugi imaju i što se smije preuzeti

### 4.1 Vizualna formula

MathLive je prvi kandidat: MIT licenca, web komponenta math-field, formula se tipka kako izgleda, virtualna tipkovnica za mobitel, izvoz i uvoz LaTeX, MathML, AsciiMath i MathJSON, više od 800 LaTeX naredbi, govor i pristupačnost. Compute Engine istog autora čita LaTeX s jedinicama, računa s količinama, pretvara jedinice i provjerava dimenzijsku sukladnost, uključujući siunitx naredbe qty, unit, SI i si. To pokriva i vizualni unos i kasniju provjeru jedinica istim alatom.

MathQuill je stariji, MPL licenca i jQuery ovisnost, slabije održavan, font licencni rizik u starim verzijama. Za novu gradnju MathLive, ne MathQuill.

KaTeX ostaje prikaz: brz, sinkron, MIT, u izlazu nosi skriveni MathML koji čitač zaslona čita kao strukturu formule. Granica KaTeX-a je važna: nema label i eqref, pa numeriranje formula i pozivanje u tekstu Ductura mora raditi vlastitim slojem elementa, ne LaTeX naredbom. MathJax ima širi LaTeX opseg, numeriranje i alate za čitač zaslona, ali je teži, oko 280 KB prema oko 75 KB KaTeX-a. Odluka: KaTeX za prikaz plus vlastito numeriranje, MathJax samo ako pilot pokaže LaTeX konstrukcije koje KaTeX ne prolazi na pravim radovima.

Overleaf Visual Editor pokazuje očekivanje tržišta: umetanje i uređivanje tablica, slika, math i simbola, citata i poveznica bez pisanja koda, lijepljenje formatiranog sadržaja, a kod ostaje iza. Složene tablice iz paketa i makroi i dalje se vide kao kod. Ductura preuzima obrazac vizualno ispred, izvor iza, ali ne postaje LaTeX editor koda. Student tehničkog fakulteta u Hrvatskoj češće dolazi iz Worda i Excela nego iz LaTeX-a, pa vizualni unos mora biti prvi, LaTeX zapis drugi prikaz za one koji ga znaju.

Word jednadžba i Google Docs jednadžba postavljaju naviku: umetni jednadžbu, tipkaj, simboli iz palete. Ductura ne smije biti lošija, inače student proračun radi u Wordu i lijepi gotovo, a dokaz nastanka nestaje.

### 4.2 Crtež

Scribe, MIT, desktop LaTeX editor: TikZ slika se kompilirana prikazuje uz izvor u oko pola sekunde, točka i čvor vuku se mišem i koordinate se mijenjaju u izvornom kodu, crta se linija, strelica, krivulja, pravokutnik, krug, elipsa, luk, čvor i tekst na mreži s hvatanjem, stil iz trake, izvoz PDF, SVG i PNG. Izvor ostaje jedina istina i svaka promjena je obična izmjena koja se poništava. To je obrazac za Ducturu, ne kod za kopiranje: Scribe je desktop aplikacija koja kompilirana na računalu korisnika, Ductura je web aplikacija i kompiliranje tuđeg TikZ i LaTeX koda na poslužitelju je sigurnosni rizik, izvršavanje tuđeg koda, shell escape, čitanje datoteka, beskonačna petlja. Zato Ductura crtež drži kao vlastitu scenu podataka, točke, linije, oblici, tekst, kote, i iz scene izvodi SVG za prikaz i TikZ za LaTeX izvoz. TikZ uvoz dolazi kasnije i samo kao tekst koji se parsira u scenu, ne kompilirana.

Excalidraw je MIT React komponenta za ploču, JSON scena, izvoz PNG i SVG, ali rukom crtani stil nije tehnički crtež s kotama i mjerilom. Može poslužiti za skicu koncepta u arhitekturi, ne za proračunsku shemu. tldraw SDK od verzije 4.0 traži plaćenu komercijalnu licencu za produkciju, oko 6000 USD godišnje prema javnim usporedbama, cijena se ne objavljuje. GeoGebra i Desmos: besplatni za nekomercijalnu i razrednu uporabu, ugradnja u komercijalni proizvod traži poseban ugovor i licencu. Ductura se prodaje fakultetima, pa nijedan od njih nije besplatna ugradnja.

Vlastita SVG scena je zato pravi put: mali skup oblika za tehničku shemu, statički sustav, oslonci, opterećenja, presjek, tlocrt skica, s hvatanjem na mrežu, kotama i oznakama. To je uže od CAD-a i točnije od ploče za crtanje.

### 4.3 Tablica i graf

SheetJS Community, Apache 2.0, čita i piše XLSX, XLS, CSV i ODS, ćelija nosi vrijednost i formulu. ExcelJS, MIT, jak na stilovima datoteke. Za uvoz tablice u rad dovoljan je jedan od njih, SheetJS za širinu formata. HyperFormula računa Excel formule, ali je od verzije 4.0 vlasnički s licenčnim ključem, ranije GPL v3. Obje opcije padaju na Ducturinim pravilima. Živi Excel proračun u Ducturi zato nije plan. Plan je: vrijednost i zapis formule ulaze zajedno, mentor vidi formulu iza ćelije, a ako student promijeni ulaznu vrijednost u Ducturi, ćelija s formulom označava se kao zastarjela dok je student ne potvrdi ili ne izračuna ručno. Pošteno i dovoljno.

Graf: Vega-Lite, BSD 3-Clause, deklarativna JSON gramatika, specifikacija grafa je podatak koji se verzionira i izvozi. ECharts, Apache 2.0, širok katalog i SVG prikaz. Chart.js, MIT, jednostavan, canvas. Za Ducturu Vega-Lite obrazac pobjeđuje jer je graf definicija vezana uz tablicu, a ne slika: promjena podatka mijenja graf i verziju, definicija se uspoređuje u replayu. Nijedna biblioteka sama ne čini graf pristupačnim: treba tekstualni sažetak trenda, tablica podataka uz graf i boje koje ne nose značenje same.

### 4.4 DWG, DXF i SVG sigurnost

DWG nema permissive biblioteku razine proizvođača. LibreDWG je GPL v3, zabranjen u Ducturi. ODA Drawings SDK je članstvo i licenca, tisuće do desetke tisuća USD godišnje. Autodesk Platform Services pretvara DWG u prikaz u Autodesk oblaku, podaci izlaze iz EU okvira ugovora i plaća se po uporabi. Zaključak ostaje: DWG kao verzionirani prilog, prikaz iz slike koju student izveze iz CAD programa, uređivanje u CAD programu. DXF je tekstualni format i parsiranje osnovne geometrije moguće je kasnije vlastitim kodom, ali tek kad pilot pokaže potrebu.

SVG je XML dokument sa skriptom, ne slika. Uvezeni SVG čisti se na poslužitelju DOMPurify SVG profilom s popisom dopuštenog, bez script, foreignObject, event handler atributa, javascript poveznica i vanjskih referenci, sprema se očišćena verzija, ne original, i poslužuje s Content-Security-Policy default-src none. Bez toga SVG podrška je sigurnosna rupa, ne funkcija.

## 5. Model tehničkog elementa

Svaki element ima isti kostur, vrsta dodaje svoje polje:

1. Identitet: stabilan id elementa kroz cijeli rad, vrsta formula, tablica, graf, crtež, slika, prilog.
2. Izvor: LaTeX formule, ćelije tablice s vrijednošću i formulom, definicija grafa vezana uz tablicu, scena crteža, datoteka slike ili priloga s otiskom.
3. Prikaz izveden iz izvora, nikad obrnuto. Slika formule bez LaTeX-a iza nije formula nego slika i tako se označava.
4. Natpis, oznaka za pozivanje i broj: Formula 3, Tablica 2, Slika 5, broj se izvodi iz redoslijeda, pozivanje u tekstu veže se na id, ne na broj.
5. Alt tekst i opis: formula čitana MathML-om, graf s opisom trenda, slika s alt tekstom, tablica sa zaglavljem i jedinicom.
6. Podrijetlo deklarirano: vlastito u Ducturi, uvezeno, citirano s izvorom, generirano AI-jem po razini kolegija, rezultat vanjskog programa s imenom programa. Bez deklaracije element je nalaz za provjeru prije predaje, ne bod protiv studenta.
7. Verzije: svaka promjena izvora je događaj s autorom i vremenom, replay pokazuje element prije i poslije, komentar se veže uz element, ćeliju, korak proračuna ili točku slike.
8. Izvoz: DOCX, PDF i LaTeX nose element iz izvora, formula ostaje formula, tablica ostaje tablica, graf i crtež izlaze kao SVG ili PNG visoke rezolucije uz definiciju u prilogu izvoza.

Pravilo istine: ako se prikaz i izvor raziđu, izvor pobjeđuje i prikaz se ponovno gradi. Ako student zalijepi sliku formule iz drugog programa, element je slika s deklaracijom uvezeno, ne formula, i provjera prije predaje to kaže bez kazne.

## 6. Formula vizualno, LaTeX iza

1. Umetanje jednim klikom ili prečacem, formula u retku i formula u vlastitom retku s brojem.
2. Tipkanje kako izgleda: razlomak, korijen, potencija, indeks, suma, integral, matrica, sustav jednadžbi, grčka slova, vektori i strelice.
3. Paleta simbola po struci iz profila fakulteta: građevina, strojarstvo, elektrotehnika, kemija, medicina svaka svoja, ne jedna golema paleta.
4. Prebacivanje vizualno i LaTeX zapis istog elementa, obje strane pišu u isti izvor, greška LaTeX-a objašnjena rečenicom, ne kodom.
5. Numeriranje samo formula u vlastitom retku, pozivanje u tekstu klikom, broj se sam ažurira kad se formula umetne ili obriše, slomljeno pozivanje vidljivo prije predaje.
6. Višeredni proračun s poravnanjem na znaku jednakosti, svaki red korak, komentar mentora na korak.
7. Jedinice uz broj: unos vrijednosti s jedinicom, prikaz po siunitx pravilima, decimalni zarez hrvatski, razmak između broja i jedinice, uspravan font jedinice. Izvoz u LaTeX kao qty naredba.
8. Provjera dimenzije kao pomoć: zbrajanje kN i m označava se kao neskladna jedinica, pretvaranje cm u m nudi se, ne nameće. Sustav ne ocjenjuje točnost proračuna i ne daje presudu.
9. Popis oznaka sam iz formula i teksta: oznaka, značenje koje student upiše, jedinica. Dosljednost oznake kroz rad, ista oznaka za dvije veličine označava se.
10. Kopiranje formule iz rada u rad nosi izvor i deklaraciju, lijepljenje LaTeX-a iz vana označava se kao uvezeno dok ga student ne doradi, dorada se vidi u verzijama.
11. Mobilno: virtualna tipkovnica simbola, velike mete, formula se ne lomi na 390 px, duga formula pomiče se unutar svog okvira.
12. Pristupačnost: MathML uz prikaz, čitač zaslona čita strukturu, diktiranje formule glasom kasnija faza, nije znak.

## 7. Crtež verzioniran

Dvije vrste crteža, ne miješati ih:

### 7.1 Shema nastala u Ducturi

Statički sustav, presjek, skica tlocrta, dijagram toka procesa, shema instalacije. Vlastita SVG scena:

1. Točke, linije, strelice, polilinije, krivulje, pravokutnici, krugovi, lukovi, tekst i oznake na mreži s hvatanjem.
2. Povlačenje točke mijenja scenu i izvor, poništavanje radi, strelice tipkovnice pomiču odabrano.
3. Oslonci, zglobovi, opterećenja, kote i mjerilo kao gotovi tehnički simboli iz profila struke, ne slobodno crtanje svakog simbola.
4. Slojevi: geometrija, kote, oznake, pomoćne linije. Sloj se skriva u prikazu, verzija nosi sve slojeve.
5. Mjerilo i jedinica crteža: kota pokazuje vrijednost s jedinicom, promjena točke mijenja kotu ako je vezana, nevezana kota označava se.
6. Izvoz SVG, PNG i TikZ iz scene, TikZ je izlaz, ne ulaz koji se kompilirana.
7. Replay crteža: točka se miče kroz verzije, mentor vidi kako je shema nastala, komentar na element crteža.

### 7.2 Nacrt donesen izvana

Tlocrt, presjek, plan armature, detalj spoja iz AutoCAD-a, Revita, ArchiCAD-a ili skice rukom:

1. SVG očišćen, PNG i JPEG veće granice od 5 MB određene troškom pohrane i brzinom, PDF stranica kao slika nacrta.
2. DWG i DXF kao verzionirani prilog uz prikaz iz izvezene slike, slojevi i geometrija ne otvaraju se u Ducturi.
3. Komentar mentora na točku nacrta s koordinatom, nit komentara do zatvaranja, student odgovara novom verzijom nacrta.
4. Usporedba dvije verzije nacrta: jedna uz drugu, preklapanje s klizačem prozirnosti, razlika označena. Stara verzija dostupna, koja verzija nacrta ide uz koju verziju teksta vidljivo.
5. Kalibracija mjerila na slici: student označi poznatu duljinu, mjerenje na slici pokazuje približnu vrijednost s oznakom približno, ne tvrdnja točnosti.
6. Bilješke preko nacrta kao zaseban sloj oznaka, izvorni nacrt se ne mijenja, oznaka ima autora i verziju.
7. Deklaracija: program, vlastiti rad ili citirani nacrt, datum izvoza. Isti nacrt u dva rada bez deklaracije je nalaz za razgovor, s deklaracijom citiranog izvora nije.

## 8. Tablica i graf

### 8.1 Tablica

1. Napraviti tablicu u radu, zaglavlje, jedinica u zaglavlju stupca, poravnanje brojeva na decimalni zarez, zbroj i prosjek stupca kao provjera, ne skriveni proračun.
2. Lijepljenje iz Excela i Google Sheetsa zadržava vrijednosti, zaglavlja i redoslijed, formatiranje se čisti.
3. Uvoz XLSX i CSV: odabir lista i raspona, vrijednost i zapis Excel formule ulaze zajedno, mentor klikom na ćeliju vidi formulu, promjena ulaza označava formulu zastarjelom.
4. Tip stupca: broj s jedinicom, tekst, datum, oznaka uzorka. Broj izvan očekivanog raspona označava se kao provjera, ne greška.
5. Komentar na ćeliju i na redak, usporedba tablice prije i poslije po ćelijama u replayu.
6. Duga tablica: zaglavlje se ponavlja u PDF izvozu, tablica se lomi po retcima, natpis ostaje uz tablicu.
7. Tablica dokaza i tablica opterećenja kao predlošci iz profila kolegija.

### 8.2 Graf

1. Graf iz tablice jednim klikom: linijski, točkasti, stupčasti, dijagram raspršenja s trendom, histogram. Tip se bira prema podacima, ne ukras.
2. Osi s nazivom i jedinicom iz zaglavlja stupca, naslov, legenda, mreža po profilu fakulteta, boje pristupačne i bez značenja same bojom.
3. Pogreška mjerenja i interval nesigurnosti na točkama laboratorijskog grafa.
4. Trend i jednadžba trenda s koeficijentom, uz upozorenje da trend nije dokaz uzroka, student piše zaključak sam.
5. Promjena podatka u tablici mijenja graf i stvara verziju oboje, stara verzija grafa s starim podacima dostupna u replayu.
6. Opis trenda tekstom uz graf za pristupačnost i za čitanje bez slike, tablica podataka uz graf na klik.
7. Izvoz grafa kao SVG i PNG, definicija grafa i podaci u prilogu izvoza, graf u LaTeX izvozu kao slika plus podaci.
8. Dijagram unutarnjih sila ne glumi generički graf: nosi se kao crtež ili slika iz modela s konvencijom predznaka struke.

## 9. Proračun kao lanac koraka

Ovo je jedinstvena vrijednost za tehnički fakultet, nitko od pregledanih alata ne spaja proračun, jedinice, komentar i dokaz nastanka:

1. Korak proračuna: naziv koraka, formula, uvrštavanje vrijednosti, rezultat s jedinicom, kratko objašnjenje, pozivanje na normu ili izvor.
2. Vrijednost iz ranijeg koraka poziva se u kasniji korak vezom, promjena ranije vrijednosti označava kasnije korake za provjeru, ne mijenja ih tiho.
3. Provjera na kraju lanca: granično stanje, dopuštena vrijednost, zaključak zadovoljava ili ne zadovoljava piše student, sustav pokazuje usporedbu brojeva.
4. Mentor komentira korak, student odgovara revizijom koraka, trag komentar, revizija, zatvaranje vidljiv oboma.
5. Varijante proračuna kao grane: druga pretpostavka, drugi materijal, usporedba rezultata tablicom, odabrana varijanta označena.
6. Osjetljivost: što se događa s rezultatom kad se ulaz promijeni za odabrani postotak, prikaz tablicom, bez tvrdnje da je to projektna provjera.
7. Pitanja za usmenu obranu iz lanca: zašto ova pretpostavka, odakle ova vrijednost, što znači ovaj korak, generirana iz studentovih koraka i komentara mentora.

## 10. Uvoz, izvoz i granice datoteka

1. Uvoz DOCX, PDF, LaTeX tex, XLSX, CSV, SVG, PNG, JPEG, DWG i DXF kao prilog. Svaki uvoz označen uvezeno s datumom i datotekom, dokaz nastanka počinje od dorade u Ducturi.
2. Granice veličine određene troškom pohrane i brzinom učitavanja, ne napamet, i veće od današnjih 2 MB uvoza i 5 MB slike. Projektni rad s nacrtima mora proći cijeli tok na mobitelu i računalu bez rušenja, prevelika datoteka dobiva jasnu poruku s granicom.
3. Izvoz DOCX: formula kao Word jednadžba gdje je moguće, tablica kao tablica, graf i crtež kao slika visoke rezolucije s natpisom.
4. Izvoz PDF: vjeran oglednom radu i profilu fakulteta, nacrt oštar, kote čitljive, formula i tablica bez prijeloma preko stranice.
5. Izvoz LaTeX: formula LaTeX zapis, tablica tabular, graf i crtež slika plus TikZ gdje scena postoji, slike uključene, bibliografija i pozivanja rade. Uvoz tog LaTeX-a natrag bez gubitka formule, tablice i slike je test, ne tvrdnja.
6. Svaki izvoz zabilježen, potvrda predaje s otiskom nosi popis elemenata i njihovih verzija.

## 11. Jedinstvene funkcije tehničkog pisanja, 1 do 60

Jedinstveno znači kombinacija nije nađena u pregledanim izvorima, nije pravni dokaz novosti. Numeracija TEH nastavlja editor funkcije 39 do 42 i 105 do 107 iz editor istraživanja, ovdje razrađene.

Formula, 1 do 12:
1. TEH-1 Vizualna formula, LaTeX iza, isti izvor obje strane.
2. TEH-2 Paleta simbola po struci iz profila fakulteta.
3. TEH-3 Numeriranje formule vlastitim slojem, pozivanje klikom, broj se sam ažurira.
4. TEH-4 Višeredni proračun poravnat, komentar mentora na korak.
5. TEH-5 Jedinica uz broj po siunitx pravilima, decimalni zarez, izvoz qty.
6. TEH-6 Provjera dimenzije kao pomoć, bez ocjene proračuna.
7. TEH-7 Popis oznaka sam iz formula, dosljednost oznake kroz rad.
8. TEH-8 Zalijepljena slika formule označena kao slika, ne formula.
9. TEH-9 LaTeX greška objašnjena rečenicom na hrvatskom.
10. TEH-10 Formula čitana MathML-om čitačem zaslona.
11. TEH-11 Mobilna tipkovnica simbola, formula se ne lomi na malom ekranu.
12. TEH-12 Replay formule po izmjeni LaTeX zapisa, prije i poslije.

Proračun, 13 do 22:
13. TEH-13 Lanac koraka proračuna, svaki korak formula, jedinica, objašnjenje, norma.
14. TEH-14 Vrijednost iz ranijeg koraka vezana u kasniji, promjena označava za provjeru.
15. TEH-15 Provjera graničnog stanja usporedbom, zaključak piše student.
16. TEH-16 Varijante proračuna kao grane s usporedbom rezultata.
17. TEH-17 Osjetljivost rezultata na promjenu ulaza tablicom.
18. TEH-18 Citiranje norme s oznakom i člankom kao izvora.
19. TEH-19 Deklaracija vanjskog programa modela, Robot, SCIA, AutoCAD, i studentove odluke.
20. TEH-20 Pitanja za obranu iz koraka proračuna i komentara mentora.
21. TEH-21 Predložak proračunskog elaborata iz profila fakulteta.
22. TEH-22 Popis formula sam iz natpisa elemenata.

Crtež i nacrt, 23 do 36:
23. TEH-23 Shema povlačenjem točke, scena je izvor, svaka promjena verzionirana.
24. TEH-24 Tehnički simboli struke, oslonci, zglobovi, opterećenja, kote.
25. TEH-25 Kota vezana uz geometriju, nevezana kota označena.
26. TEH-26 Slojevi crteža, geometrija, kote, oznake, pomoćne linije.
27. TEH-27 Izvoz scene u SVG, PNG i TikZ, TikZ kao izlaz.
28. TEH-28 SVG nacrt očišćen na poslužitelju, oštar pri zumiranju, siguran prikaz.
29. TEH-29 Komentar mentora na točku nacrta s koordinatom.
30. TEH-30 Usporedba dvije verzije nacrta preklapanjem i klizačem.
31. TEH-31 Koja verzija nacrta ide uz koju verziju teksta, vidljivo.
32. TEH-32 DWG i DXF verzionirani prilog s prikazom, bez obećanja uređivanja.
33. TEH-33 Kalibracija mjerila na slici, mjerenje označeno približno.
34. TEH-34 Bilješke preko nacrta kao sloj s autorom, izvor netaknut.
35. TEH-35 Replay crteža, točka se miče kroz verzije.
36. TEH-36 Deklaracija nacrta, program, vlastito ili citirano, datum izvoza.

Tablica i graf, 37 do 48:
37. TEH-37 Uvoz XLSX i CSV, vrijednost i Excel formula zajedno.
38. TEH-38 Ćelija s formulom označena zastarjelom nakon promjene ulaza.
39. TEH-39 Lijepljenje tablice iz Excela bez gubitka zaglavlja i jedinica.
40. TEH-40 Tip i jedinica stupca, broj izvan raspona kao provjera.
41. TEH-41 Komentar na ćeliju i redak, usporedba tablice po ćelijama.
42. TEH-42 Graf definicija vezana uz tablicu, promjena podatka nova verzija oboje.
43. TEH-43 Osi i jedinice grafa iz zaglavlja stupca same.
44. TEH-44 Pogreška mjerenja na grafu laboratorijskog rada.
45. TEH-45 Trend s jednadžbom i upozorenjem da nije dokaz uzroka.
46. TEH-46 Opis trenda tekstom i tablica podataka uz graf.
47. TEH-47 Dijagram unutarnjih sila kao crtež s konvencijom predznaka, ne generički graf.
48. TEH-48 Popis tablica i slika sam iz natpisa.

Dokaz, izvoz i povjerenje, 49 do 60:
49. TEH-49 Svaki element identitet, izvor, natpis, podrijetlo, verzije.
50. TEH-50 Podrijetlo elementa deklarirano, bez deklaracije nalaz za provjeru, ne bod.
51. TEH-51 Uvezeni element označen, dokaz nastanka od dorade u Ducturi.
52. TEH-52 Isti nacrt, tablica ili formula u dva rada s deklaracijom i kohortom, bez presude.
53. TEH-53 Izvoz DOCX, PDF i LaTeX iz izvora elementa, test povratnog uvoza.
54. TEH-54 Potvrda predaje s popisom elemenata i verzija i otiskom.
55. TEH-55 Provjera prije predaje tehničkog rada, natpisi, pozivanja, jedinice, deklaracije, alt tekst.
56. TEH-56 AI razina kolegija na tehničkom elementu, generirani crtež i formula deklarirani po razini.
57. TEH-57 Granice datoteka po trošku i brzini, jasna poruka prevelike datoteke.
58. TEH-58 Zlatni tehnički rad za regresiju, proračun, tablica, graf, nacrt, izvoz.
59. TEH-59 Mjerenje toka tehničkog rada na mobitelu i računalu, ne dojam.
60. TEH-60 Samohodni prikaz proračunskog rada u 3 minute, ogledni podaci označeni.

## 12. Matrica, tko što ima

| Sposobnost | Overleaf | Word i Excel | Clarity | Scribe | Ductura danas | Ductura cilj |
|---|---|---|---|---|---|---|
| Vizualna formula | da, math umetanje | da, jednadžba | slika ili tekst | da, equation editor | ne, LaTeX unos | da, MathLive, LaTeX iza |
| Numeriranje i pozivanje formule | da, label i ref | djelomično | ne | da | ne dokazano | da, vlastiti sloj |
| Jedinice i dimenzija | siunitx paket | ne | ne | djelomično | ne | da, pomoć bez ocjene |
| Tablica vizualno | da | da | da | da, grid i lijepljenje | da, vrijednosti | da, plus Excel formula zapis |
| Graf iz tablice vezan | pgfplots kod | da, Excel graf | ne | notebook figure | djelomično | da, definicija i verzija |
| Crtež povlačenjem | ne | oblici | ne | da, TikZ | ne, plan | da, vlastita scena |
| SVG nacrt | slika | slika | slika | izvoz SVG | ne | da, očišćen i siguran |
| DWG | ne | ne | ne | ne | ne | prilog s prikazom |
| Verzije elementa i replay | povijest dokumenta | povijest verzija | timeline teksta | track changes | verzije teksta | element prije i poslije |
| Komentar na točku nacrta | ne | komentar na sliku djelomično | ne | ne | ne dokazano | da, koordinata |
| Dokaz nastanka tehničkog dijela | ne | ne | proces teksta | ne | tekst da, element djelomično | da, student vidi isto |
| Hrvatski profil fakulteta i Lekta | ne | pravopis djelomično | ne, engleski | ne | Lekta u kodu | da |

## 13. Faze i uvjeti gotovo

Faze se vežu uz editor faze, tehničko pisanje ne preskače fazu 0 editora: citiranje, blokada predaje, prijava, rubrika, komentar, log pristupa, kontrast. Bez toga tehnički element na fakultetu ne vrijedi.

Faza 0, odmah, prag tehničkog rada: SVG s čišćenjem na poslužitelju i sigurnim prikazom, veće granice slike i uvoza određene troškom i brzinom, uvoz XLSX i CSV tablice s vrijednošću i zapisom formule, LaTeX izvoz sa slikama, graf iz tablice dovršen za linijski, točkasti i stupčasti prikaz s osima i jedinicama. Uvjet gotovo: proračunski ogledni rad s formulom, tablicom, grafom i SVG nacrtom otvara se, sprema, komentira i izvozi u DOCX, PDF i LaTeX na mobitelu i računalu, zlonamjeran SVG ne izvršava ništa, prevelika datoteka dobiva jasnu poruku.

Faza 1, siječanj 2027., vizualna formula: MathLive unos, paleta simbola, prebacivanje vizualno i LaTeX, numeriranje i pozivanje, višeredni koraci, MathML pristupačnost. Uvjet gotovo: student koji ne zna LaTeX napiše proračun od opterećenja do rezultata samo vizualno, mentor komentira srednji korak, izvoz čitljiv, formula ostaje formula u sva tri izvoza.

Faza 2, siječanj do veljače, nacrt kao element: komentar na točku, usporedba verzija preklapanjem, verzionirani prilog DWG i DXF s prikazom, deklaracija nacrta, popis slika sam. Uvjet gotovo: dvije verzije tlocrta, razlika vidljiva, komentar na detalj spoja zatvoren novom verzijom, stara verzija dostupna.

Faza 3, veljača do ožujka, proračun i podaci: lanac koraka s jedinicama i provjerom dimenzije, vezana vrijednost među koracima, citiranje norme, graf vezan uz tablicu s pogreškom mjerenja i opisom trenda, predlošci proračunskog, projektnog i laboratorijskog rada. Uvjet gotovo: cijeli GFOS tip rada, zadatak, opterećenja, koraci, tablica, graf, nacrt, provjera, zaključak, bez izlaska u Word, provjeren na pravom obliku rada, ne sintetičkom.

Faza 4, ožujak do travnja, crtež povlačenjem: vlastita SVG scena, točke, linije, strelice, oblici, tekst, mreža s hvatanjem, tehnički simboli struke, kote, slojevi, izvoz SVG, PNG i TikZ, replay crteža. Uvjet gotovo: statički sustav s osloncima, opterećenjem i kotama nacrtan povlačenjem na mobitelu i računalu, svaka promjena verzionirana, TikZ izvoz se kompilirana izvan Ducture bez greške.

Faza 5, travanj do svibnja, pilot jezgra tehničkog rada: provjera prije predaje tehničkog rada, potvrda predaje s popisom elemenata, pitanja za obranu iz proračuna, zlatni tehnički radovi za regresiju, test s pravim profesorima i studentima tehničkog kolegija. Uvjet gotovo: bez lažnih pozitivnih na poštenim tehničkim radovima u testu, prag znaka mjeren u pilotu, vrijeme mentora po radu izmjereno.

Faza 6, pilot i nakon plaćenog pilota: uvoz TikZ teksta u scenu parsiranjem, DXF osnovna geometrija vlastitim kodom ako pilot traži, diktiranje formule, kemijske formule mhchem, kod s pokretanjem i testom za tehničke kolegije programiranja, varijante i osjetljivost proračuna u punom opsegu. Svaka stavka tek uz izmjerenu potrebu pilota, ne unaprijed.

Svaka faza: testovi, literalne slike zaslona iz aplikacije za prezentaciju, bez izmišljenih prikaza, najnoviji kod ostaje, vizualne promjene Daniel vidi prije nego postanu obećanje fakultetu.

## 14. Rizici i poštene granice

1. Kompiliranje LaTeX i TikZ koda na poslužitelju je izvršavanje tuđeg koda. Ne raditi bez izoliranog okruženja, bez shell escape, s vremenskim i memorijskim granicama i sigurnosnim testom. Scena kao podatak izbjegava rizik u fazi 4.
2. SVG bez čišćenja je XSS rupa. Čišćenje na poslužitelju i siguran prikaz uvjet su faze 0, ne naknadni popravak.
3. Licence: MathLive MIT, KaTeX MIT, SheetJS Apache 2.0, ExcelJS MIT, Vega-Lite BSD, ECharts Apache 2.0, Excalidraw MIT prolaze. tldraw, GeoGebra, Desmos, LibreDWG GPL, HyperFormula GPL ili komercijalna ne prolaze bez Danielove odluke i plaćene licence.
4. Provjera dimenzije i zastarjela Excel formula su pomoć, ne ocjena. Sustav ne tvrdi da je proračun točan, mentor ocjenjuje.
5. Vanjski programi Robot, SCIA i AutoCAD ostaju vani. Ductura nosi rezultate i odluke, ne solver i ne CAD. Reći to dekanu odmah, slabost bi bila otkriti na prvom prikazu.
6. AAI@EduHr i ISVU nisu odobreni ni gotovi, staging prijava je demo. Tehničko pisanje to ne mijenja.
7. Cijena za GFOS nije određena i interne brojke modela nisu odobrene za citiranje. Ovaj dokument ne daje brojku za slanje.
8. Prototip provjere formula i tablica mjeren je na malom oglednom skupu istog autora. Pragovi se kalibriraju na pravim radovima istog kolegija u tihom pilotu, predložak zadatka i zadane formule obavezan su ulaz, inače pošteni radovi izgledaju prepisano.

## 15. Odluke za Daniela

1. MathLive za vizualnu formulu i KaTeX za prikaz, vlastito numeriranje. Preporuka da, odluka Danielova.
2. Vlastita SVG scena za crtež povlačenjem umjesto TikZ kompiliranja na poslužitelju i umjesto tldraw ili GeoGebra licence. Preporuka da.
3. DWG samo verzionirani prilog s prikazom, uređivanje u CAD programu. Preporuka da, reći dekanu točno tako kad dođe red na odgovor.
4. Živi Excel proračun ne graditi, vrijednost i zapis formule ulaze, zastarjela formula se označava. Preporuka da.
5. Redoslijed faza 0 do 5 i što ulazi u pilot jezgru tehničkog rada, ostalo kasnije.
6. Granice veličine slike i uvoza nakon mjerenja troška pohrane i brzine, brojku odlučuje Daniel.

Poštena granica istraživanja: stanje je iz dokumenata mape funkcije i sastanci od 18. do 24.12.2026., tržište iz javnih izvora navedenih dolje, GFOS oblik rada iz javnog repozitorija i dekanovog maila kako je zapisan u analizi. Nije svježa provjera koda ni staginga danas i nije razgovor s GFOS nastavnicima. Sljedeći korak nije novi krug istraživanja nego faza 0 i test s pravim tehničkim radom.

## 16. Proširenje u krugovima, funkcije 61 do 196

Metoda: svaki krug mijenja kut gledanja, ne ponavlja prethodni. Krug 1 pita što druge struke pišu, krug 2 odakle podaci dolaze, krug 3 kako nastavnik zadaje i ocjenjuje, krug 4 što crtež i model nose izvan sheme, krug 5 kako rad izlazi i arhivira se, krug 6 što može poći po zlu, krug 7 kako projekt živi kroz vrijeme i ljude, krug 8 koji specijalni dijagrami imaju vlastitu geometriju. Krug 9 pokušava dalje istim testom i staje.

Test za novu funkciju, sva četiri moraju proći: novi posao korisnika koji prvih 60 i raniji krugovi ne pokrivaju, uklapa se u model elementa i dokaz nastanka, gradi se vlastitim kodom ili permisivnom licencom, i vjerojatna je potreba fakulteta prije nego što širina postane teret održavanja. Primjer koji padne na prvom testu je predložak, paleta ili tip grafa, ne funkcija. Primjer koji padne na trećem testu zapisuje se kao granica, ne kao plan.

Faze 0 do 6 su iz poglavlja 13. Dodaju se dvije: faza 7 je nakon plaćenog pilota, po struci koja je u pilotu ili je potpisala, i faza 8 je tek uz ugovor s fakultetom ili izmjereno traženje u pilotu, s vlasnikom održavanja. Oznaka faze uz funkciju je najranije kada ima smisla, ne obećanje datuma. Sigurnosne funkcije kruga 6 ne čekaju fazu 7 ako vrsta datoteke ulazi ranije: pravilo je da zaštita ulazi u istoj fazi kao i uvoz koji štiti.

Licence u ovom poglavlju provjerene su iz javnih izvora navedenih na kraju, ali to nije pravni savjet i nije revizija ovisnosti. Prije ugradnje svake biblioteke provjerava se licenca točne verzije i svih prijelaznih ovisnosti. MPL i LGPL u ovom se dokumentu ne broje kao permisivne. Ako biblioteka ima permisivnu glavnu licencu i copyleft ovisnost, ne ugrađuje se dok se ovisnost ne ukloni ili Daniel ne odluči iznimku.

### Krug 1, druge struke na istom kosturu, 61 do 78

Građevina nije jedini tehnički fakultet. Svaka stavka ovdje je nova vrsta elementa ili paleta na kosturu iz poglavlja 5, s izvorom koji se verzionira. Ništa od ovoga ne ulazi prije faze 7 osim ako pilot fakultet to traži, jer širina bez korisnika jede fazu 0 i 1.

61. TEH-61 [faza 7] Kemijska struktura i reakcijska shema kao element, izvor je zapis strukture poput SMILES ili MOL, prikaz se izvodi iz zapisa, komentar na atom ili vezu. Ketcher je kandidat pod Apache 2.0 licencom, ali javni izvor bilježi i LGPL i MPL komponente u prijelaznim ovisnostima, pa ugradnja čeka reviziju ovisnosti i uklanjanje copyleft dijelova.
62. TEH-62 [faza 7] Kemijska jednadžba zapisom poput mhchem, provjera uravnoteženosti atoma i naboja kao pomoć studentu, bez ocjene i bez tvrdnje da je reakcija moguća.
63. TEH-63 [faza 7] Električna shema iz simbola struke, čvorovi i veze kao podaci, izvoz popisa veza u tekst, bez simulacije kruga u Ducturi.
64. TEH-64 [faza 7] Fazorski dijagram vezan uz kompleksne vrijednosti iz formule, promjena vrijednosti mijenja dijagram i verziju oboje.
65. TEH-65 [faza 7] Strojarska paleta crteža: tolerancije i GD&T okviri, hrapavost površine, simboli zavara, navoja i dosjeda, svaki simbol podatak u sceni, ne slika.
66. TEH-66 [faza 7] Sastavnica dijelova vezana uz balone na crtežu i 3D prikazu, redak sastavnice i balon dijele identitet, količina i materijal iz tablice.
67. TEH-67 [faza 6] Dijagram toka, UML, ER i sekvencijski dijagram iz tekstualnog izvora koji se verzionira, Mermaid je MIT kandidat, prikaz u strogom sigurnosnom načinu bez skripti i vanjskih poveznica iz izvora dijagrama.
68. TEH-68 [faza 6] Element koda: jezik, isticanje sintakse, primjer ulaza i izlaza, test slučajevi koje student ili nastavnik zadaje, bez pokretanja koda u ovoj fazi.
69. TEH-69 [faza 6] Matematičko okruženje teorem, definicija, lema i dokaz s oznakom kraja dokaza, pozivanje u tekstu kao kod formule, numeriranje po profilu.
70. TEH-70 [faza 6] Tablica statističkog rezultata: model, broj opažanja, procjena, interval, vrijednost p i pretpostavke uz svaki rezultat, sustav ne tumači značajnost kao istinu i ne piše zaključak umjesto studenta.
71. TEH-71 [faza 7] Geodetska tablica nivelmana i poligonskog vlaka s računom zatvaranja, koordinatni sustav deklariran uz tablicu, pogreška zatvaranja prikazana bez presude o prolazu.
72. TEH-72 [faza 7] Karta kao element: slojevi iz GeoJSON podataka, legenda, sjever i grafičko mjerilo, koordinatni sustav HTRS96/TM, EPSG:3765, za hrvatske podatke, Leaflet i OpenLayers su BSD kandidati, podloga karte samo iz izvora čija licenca i uvjeti uporabe to dopuštaju i s pripisom izvora.
73. TEH-73 [faza 7] Geološki stup i zapis bušotine: slojevi po dubini, litologija, voda i uzorci, legenda vezana uz sloj, dubina s jedinicom i referentnom kotom.
74. TEH-74 [faza 7] Program prostorija arhitekture: prostorija, namjena, površina, visina i oznaka na tlocrtu u jednoj tablici, zbroj površina provjera, oznaka prostorije veže tablicu i nacrt.
75. TEH-75 [faza 7] Prometni element: tablica brojanja prometa po razdoblju i kategoriji, uzdužni i poprečni profil ceste kao crtež s kotama i mjerilom, izvor brojanja deklariran.
76. TEH-76 [faza 7] Hidrološki element: hidrogram i IDF krivulja s izvorom podataka, razdobljem obrade i povratnim razdobljem uz krivulju, bez tvrdnje da je odabir mjerodavan.
77. TEH-77 [faza 7] Termodinamički dijagram p-v i T-s s točkama stanja vezanim uz tablicu vrijednosti, svojstva fluida iz deklariranog izvora i verzije, CoolProp je MIT kandidat za svojstva, rezultat nije certificirani proračun.
78. TEH-78 [faza 7] Slika mikroskopa i laboratorijskog uzorka s mjernom trakom, oznakama na slici i povećanjem, kalibracija mjerne trake zapisana, izvorna slika netaknuta.

### Krug 2, podaci, mjerenje i reproducibilnost, 79 do 96

Prvih 60 nosi tablicu i graf, ali ne kaže odakle broj dolazi. Ovaj krug zatvara lanac od instrumenta do zaključka. To je razlika između lijepog grafa i rada kojem mentor vjeruje.

79. TEH-79 [faza 3] Sirovi podaci nepromjenjivi s otiskom i vremenom uvoza, radna kopija odvojena, svaka obrada zapisana kao korak nad sirovim podacima, sirovi zapis se ne prepisuje.
80. TEH-80 [faza 6] Uvoz s instrumenta: format datoteke, instrument, postavke mjerenja i verzija programa instrumenta deklarirani, serijski broj i lokacija samo ako kolegij traži i pravila privatnosti dopuštaju.
81. TEH-81 [faza 6] Kalibracijski zapis uz mjerenje: datum kalibracije, sljedivost, rok isteka, upozorenje kad je mjerenje izvan roka, mentor odlučuje što to znači za rad.
82. TEH-82 [faza 3] Proračun nesigurnosti mjerenja po GUM okviru, JCGM 100:2008: model mjerenja, doprinosi tipa A i B, kombinirana i proširena nesigurnost s faktorom pokrivanja, tablica doprinosa vidljiva mentoru.
83. TEH-83 [faza 3] Značajne znamenke i zaokruživanje vezani uz nesigurnost: prikaz se zaokružuje, sirova vrijednost ostaje, pravilo zaokruživanja iz profila kolegija.
84. TEH-84 [faza 3] Rječnik podataka uz tablicu: značenje stupca, jedinica, dopuštene vrijednosti, kod nedostajuće vrijednosti, tko je podatak prikupio i kako.
85. TEH-85 [faza 3] Nedostajuća i izdvojena vrijednost označena razlogom, ne briše se tiho, rezultat s njom i bez nje prikazan kad student isključi vrijednost.
86. TEH-86 [faza 6] Vremenski niz s vremenskom zonom, prazninama u zapisu i deklariranim ponovnim uzorkovanjem, prijelaz ljetnog i zimskog vremena ne stvara lažni skok u grafu.
87. TEH-87 [faza 6] Terensko bilježenje izvan mreže: mjerenje, fotografija i bilješka spremaju se na uređaju, sinkronizacija pokazuje sukob umjesto tihog prepisivanja, GPS lokacija i njezina preciznost samo uz pristanak i svrhu kolegija.
88. TEH-88 [faza 2] Metapodaci fotografije: EXIF podaci uklanjaju se iz verzije za dijeljenje, izvorni otisak i vrijeme zadržavaju se u privatnom zapisu rada, student vidi što je uklonjeno.
89. TEH-89 [faza 8] Reproducibilna ćelija koda: kod, ulazni podaci s otiskom, verzije biblioteka, sjeme slučajnosti i izlaz u jednom elementu, pokretanje u izoliranom okruženju bez mreže, s granicama vremena i memorije. SymPy je BSD kandidat za simboličku provjeru, Pyodide je MPL i po pravilu ovog dokumenta ne prolazi, pa se način pokretanja odlučuje tek uz ugovor i sigurnosni test.
90. TEH-90 [faza 6] Paket skupa podataka po FAIR načelima: metapodaci, licenca uporabe, podrijetlo i uvjeti pristupa, trajni identifikator samo ako ga repozitorij dodijeli, Ductura ne izmišlja DOI.
91. TEH-91 [faza 3] Citiranje softvera i modela: program, verzija, postavke solvera i datoteka postavki izvezena iz vanjskog programa, uz studentove odluke iz TEH-19.
92. TEH-92 [faza 3] Konstante i svojstva materijala s izvorom, izdanjem, uvjetima poput temperature i datumom pristupa, vrijednost bez izvora označena kao provjera prije predaje.
93. TEH-93 [faza 3] Norma bez kopiranja zaštićenog teksta: oznaka, članak, izdanje i nacionalni dodatak citiraju se, tablica iz norme ulazi samo ako fakultet ima licencu za taj izvadak i samo ovlaštenim korisnicima. Eurokod tekst je zaštićen, izvadci traže dopuštenje nositelja prava.
94. TEH-94 [faza 6] OCR skeniranog teksta i tablice, Tesseract je Apache 2.0 kandidat: izvorna slika ostaje uz rezultat, pouzdanost po polju vidljiva, student potvrđuje svako polje prije nego postane podatak. Prepoznavanje rukopisne formule se ne obećava.
95. TEH-95 [faza 6] Rukopis olovkom na tabletu: potezi su izvor i verzioniraju se, pretvaranje u oblik ili formulu je prijedlog koji student prihvaća ili odbija, original ostaje dostupan mentoru.
96. TEH-96 [faza 3] Sintetički i simulirani podaci označeni kao takvi, generator, parametri i sjeme zapisani, ne miješaju se s mjerenjima u istoj tablici bez oznake po retku.

### Krug 3, zadatak, nastava i ocjenjivanje, 97 do 114

Tehnički rad nastaje iz zadatka. Ovaj krug je nastavnikova strana: zadati, pratiti, ocijeniti i obraniti, bez automatskog ocjenjivanja i bez presude o studentu.

97. TEH-97 [faza 5] Parametrirana varijanta zadatka po studentu: nastavnik zadaje raspone i pravila, svaki student dobiva svoje ulazne vrijednosti ugrađene u rad, sjeme i varijanta zapisani, težina varijanti provjerena prije izdavanja. Prepisani rezultat tuđe varijante ne prolazi tiho, a sustav i dalje ne daje presudu.
98. TEH-98 [faza 5] Zadani list formula i tablica nastavnika kao zaključani prilog zadatka, verzija lista vidljiva u predaji, student ga ne mijenja i ne mora ga prepisivati.
99. TEH-99 [faza 6] Ispitni tehnički način: dopušteni elementi i palete po pravilu kolegija, bez uvoza vanjskih datoteka, vrijeme i pravilo kalkulatora zapisani, prilagodbe pristupačnosti rade bez otkrivanja razloga drugim studentima.
100. TEH-100 [faza 5] Rubrika po koraku proračuna i elementu: kriterij, bodovi i razine opisuje nastavnik, mentor dodjeljuje, sustav zbraja i pokazuje trag, sam ne ocjenjuje točnost.
101. TEH-101 [faza 5] Banka povratnih komentara mentora za česte tehničke pogreške, jedinica, predznak, pretpostavka, mentor komentar doradi za tog studenta prije slanja, gotov tekst se ne šalje bez dorade.
102. TEH-102 [faza 6] Zbirni prikaz mjesta na kojima skupina zastaje, korak, jedinica, vrsta pogreške iz komentara mentora, anonimizirano s pragom najmanje skupine, za poboljšanje nastave, ne za rangiranje studenata.
103. TEH-103 [faza 6] Anonimna recenzija kolege s uklonjenim metapodacima i strukturiranim pitanjima po elementu, nastavnik vidi identitet recenzenta samo ako pravila kolegija tako traže.
104. TEH-104 [faza 5] Doprinos grupnog rada po elementu, tko je mjerio, računao, crtao, modelirao i pisao, uloge prilagođene iz CRediT taksonomije, svaki član potvrđuje zapis, neslaganje vidljivo mentoru.
105. TEH-105 [faza 6] Živi tehnički primjer u Nastavi: nastavnik crta shemu i računa pred studentima, snimka primjera ulazi u studentov rad samo s deklaracijom da je nastavnikov primjer, studentova dorada odvojena verzijom.
106. TEH-106 [faza 5] Matrica odgovora na komentare pri ponovnoj predaji: komentar, što je izmijenjeno, gdje u radu i status, mentor zatvara svaki redak.
107. TEH-107 [faza 5] Zamrznuta verzija roka predaje, kasnija izmjena je nova verzija s vidljivom razlikom, pravilo kolegija odlučuje prihvaća li se kasnija verzija.
108. TEH-108 [faza 6] Nezavisna provjera proračuna od drugog studenta ili mentora: što je provjereno, kojom metodom i s kojim rezultatom, zapisano uz korak. To nije profesionalna ovjera projekta.
109. TEH-109 [faza 6] Riješeni primjer nastavnika otkriva se nakon roka, student uspoređuje svoj pristup s primjerom po koracima, primjer se ne kopira u predani rad.
110. TEH-110 [faza 6] Zapisnik usmene obrane uz element: pitanje, studentov odgovor ukratko i zaključak mentora, snimanje samo uz pristanak i pravilo fakulteta, bez automatske ocjene govora.
111. TEH-111 [faza 5] Prilagodba ocjenjivanja: uvećana formula i crtež, čitač zaslona, dodatno vrijeme kao postavka zadatka, razlog prilagodbe skriven od recenzenta i drugih studenata.
112. TEH-112 [faza 6] Obrana promjenom ulaza: nastavnik na obrani mijenja ulaznu vrijednost, student predviđa smjer i red veličine učinka, predviđanje i rasprava zapisani uz korak.
113. TEH-113 [faza 8] Usklađivanje ocjenjivača na istom oglednom radu: više mentora ocjenjuje istu rubriku, razlike se vide samo ovlaštenima i služe usklađivanju kriterija, ne kažnjavanju mentora.
114. TEH-114 [faza 6] Prijenos elemenata iz kolegija u završni rad s poviješću, deklaracijom ranijeg zadatka i mentorovim komentarima, preneseni element ne glumi novi rad.

### Krug 4, crtež, model i količine dublje, 115 do 132

Prvih 60 nosi nacrt kao sliku i shemu kao scenu. Ovaj krug dodaje ono što tehnički crtež čini dokumentom: sastavnicu, listove, tisak, 3D prikaz, količine i veze među listovima.

115. TEH-115 [faza 4] Sastavnica crteža iz profila fakulteta: naziv, mjerilo, list, revizija, autor i provjerio, polja se pune iz podataka rada, ne upisuju rukom na svaki list.
116. TEH-116 [faza 4] Popis listova crteža i revizija sam iz elemenata, status lista preliminarno ili za predaju, status za gradnju se ne nudi jer studentski rad nije izvedbeni projekt.
117. TEH-117 [faza 4] Predprovjera tiska velikog formata A3 i A2: debljine linija, čitljivost u sivim tonovima, margine, ugrađen font i upozorenje da prilagodba stranici mijenja mjerilo na papiru.
118. TEH-118 [faza 2] Duboki zum velikog nacrta po pločicama, OpenSeadragon je BSD kandidat: mobitel učitava samo vidljivi dio, izvorna datoteka ostaje na poslužitelju, komentar na točku radi na svakom zumu.
119. TEH-119 [faza 7] 3D pregled modela glTF, GLB, STL i OBJ, three.js je MIT kandidat: okretanje, presjek ravninom, oznaka i komentar na točku modela, statička slika odabranog pogleda za PDF izvoz. Uređivanje modela se ne obećava.
120. TEH-120 [faza 8] Oblak točaka kao verzionirani prilog s pregledom po pločicama, Potree je BSD kandidat, CesiumJS je Apache 2.0 kandidat za georeferenciranu scenu: mjerenje na oblaku označeno približno, trošak pripreme i pohrane pločica mjeri se prije obećanja fakultetu.
121. TEH-121 [faza 7] IFC i STEP kao verzionirani prilog s metapodacima i slikom prikaza koju student izveze, bez ugrađenog pregleda modela: IfcOpenShell je LGPL, web-ifc je MPL, xeokit je AGPL, nijedan ne prolazi pravilo samo permisivnih licenci, pa pregled čeka permisivan alat, plaćenu licencu ili Danielovu odluku o iznimci.
122. TEH-122 [faza 7] Georeferenciranje slike nacrta ili karte kontrolnim točkama: transformacija, koordinatni sustav i pogreška ostatka po točki zapisani, karta bez kontrolnih točaka označena kao shema, ne kao geodetski prikaz.
123. TEH-123 [faza 7] Troškovnik: stavka, opis, jedinica, količina s formulom iza nje, jedinična cijena s izvorom i datumom, PDV odvojen od cijene bez PDV-a, zbrojevi provjera, valuta i zaokruživanje po profilu.
124. TEH-124 [faza 7] Količina vezana uz prostoriju, poligon tlocrta ili element crteža: promjena poligona označava stavku troškovnika zastarjelom dok je student ne potvrdi, stara količina vidljiva u verziji.
125. TEH-125 [faza 7] Procesna shema P&ID: oprema, ventili, instrumenti i tokovi kao simboli s oznakama, popis opreme gradi se sam iz sheme, veza sheme i popisa dvosmjerna.
126. TEH-126 [faza 7] Evakuacijski i protupožarni plan kao crtež sa simbolima izlaza, ruta i opreme i legendom, s oznakom da je studentski prijedlog, ne certifikat sigurnosti.
127. TEH-127 [faza 7] Orijentacija, sunce i sjena: sjever, mjesto, datum i sat uz svaku sliku sjene, rezultat vanjskog programa deklariran s postavkama, statičke slike za izvoz.
128. TEH-128 [faza 7] Profil terena i presjeci iz točaka visine: vertikalno pretjerivanje mjerila označeno na crtežu, točke visine s izvorom i koordinatnim sustavom.
129. TEH-129 [faza 4] Mreža osi na tlocrtu s oznakama osi vezanim na presjeke i detalje, pozivanje detalja s tlocrta vodi na list detalja i natrag.
130. TEH-130 [faza 4] Detalj spoja kao zaseban list s vlastitim mjerilom, vezan uz mjesto na tlocrtu ili presjeku, promjena detalja označava poziv na tlocrtu za provjeru.
131. TEH-131 [faza 4] Legenda materijala bojom i uzorkom zajedno, crno bijeli ispis razlikuje materijale uzorkom, boja nikad nije jedini nositelj značenja.
132. TEH-132 [faza 4] Revizijski oblak i oznaka promjene na crtežu vezani uz opis promjene i verziju, oblak nestaje tek kad mentor zatvori promjenu, povijest oblaka ostaje.

### Krug 5, izvoz, arhiva, prava i pristupačnost, 133 do 150

Rad koji se ne može arhivirati, provjeriti i odnijeti sa sobom nije gotov. Ovaj krug pokriva repozitorij, povjerljivost, dugoročnu čitljivost i pristup bez vida na sliku.

133. TEH-133 [faza 5] Paket za repozitorij: PDF/A izvoz, metapodaci naslov, autor, mentor, sažetak na dva jezika, ključne riječi, jezik i licenca, prilozi popisani, provjera PDF/A prije slanja. Dabar traži rad u PDF/A obliku i metapodatke, dio se u repozitoriju preuzima iz ISVU-a, a Ducturina integracija s AAI@EduHr i ISVU nije odobrena ni gotova, pa paket priprema student i šalje ga sam dok se integracija ne odobri.
134. TEH-134 [faza 6] Embargo i povjerljivi prilog tvrtke: javna verzija rada redigirana, puna verzija samo mentoru i ovlaštenima, rok embarga i tko odobrava objavu zapisani, redakcija uklanja sadržaj, ne samo ga prekriva crnim pravokutnikom.
135. TEH-135 [faza 6] QR oznaka na tiskanom crtežu i potvrdi predaje vodi na provjeru otiska verzije, provjera ne otkriva sadržaj neovlaštenoj osobi, tiskani list bez QR oznake i dalje vrijedi kao papir.
136. TEH-136 [faza 5] Zapis predaje s otiskom, vremenom poslužitelja i identitetom predavatelja, provjerljiv kasnije. To nije kvalificirani elektronički potpis i ne naziva se tako bez pružatelja usluge povjerenja i ugovora.
137. TEH-137 [faza 3] Numeriranje elemenata kontinuirano ili po poglavlju, prilozi s vlastitim oznakama, natpis tablice i slike na strani koju profil fakulteta traži, sva pozivanja prate promjenu numeriranja.
138. TEH-138 [faza 3] Popis kratica i pojmova sam iz prve uporabe u tekstu, hrvatski i engleski par pojma, Lekta provjerava dosljednost istog pojma kroz rad.
139. TEH-139 [faza 6] Dvojezični natpisi elemenata i sažetak, decimalni zarez u hrvatskom i točka u engleskom izvozu pretvaraju se samo u izvozu, izvorni broj i jedinica ne mijenjaju se.
140. TEH-140 [faza 5] Izvoz svega studentu bez zaključavanja: tekst, izvori elemenata u otvorenim zapisima, tablice, scene crteža, prilozi i povijest verzija u jednom paketu s popisom i otiscima.
141. TEH-141 [faza 6] Pravila čuvanja i brisanja po vrsti zapisa: rad, sirovi podaci, povjerljivi prilog i zapis pristupa, rok i pravnu osnovu određuje fakultet, student dobiva izvoz prije brisanja kad pravila to dopuštaju.
142. TEH-142 [faza 6] Pristupačnost izvan slike: graf čitan zvukom i tablicom, priprema reljefnog SVG izvoza za taktilni ispis, provjera kontrasta i palete boja grafa za sljepoću na boje i crno bijeli ispis.
143. TEH-143 [faza 6] Traženje po tehničkom sadržaju unutar vlastitog rada i radova na koje korisnik ima pravo: struktura formule, simbol, vrijednost s jedinicom, oznaka crteža i natpis elementa.
144. TEH-144 [faza 6] Jedinstven prikaz promjene rada: tekst, formula po dijelovima zapisa, tablica po ćelijama, graf po definiciji i crtež po elementima scene u istoj usporedbi dvije verzije.
145. TEH-145 [faza 6] Sukob grupnog uređivanja istog elementa: zaključavanje elementa dok ga član uređuje, prijedlog izmjene drugog člana i spajanje po elementu, bez tihog prepisivanja tuđe izmjene.
146. TEH-146 [faza 3] Klikabilan popis elemenata i oznake poglavlja u PDF izvozu, popis vanjskih poveznica u radu s datumom provjere, slomljena poveznica označena prije predaje.
147. TEH-147 [faza 5] Metapodaci izvezenih datoteka očišćeni od osobnih podataka koji profil ne traži, autor i naslov samo kako pravila fakulteta propisuju.
148. TEH-148 [faza 5] Verzija profila fakulteta i predloška zaključana uz zadatak, kasnija promjena profila ne mijenja izgled i pravila već predanog rada unatrag.
149. TEH-149 [faza 6] Prijenos predloška i palete simbola između kolegija s autorom, verzijom i lokalnim izmjenama vidljivim, preuzeti predložak ne mijenja izvorni.
150. TEH-150 [faza 8] Dugoročna čitljivost arhive: otvoreni format uz svaki izvor, periodična provjera otiska arhiviranih datoteka, migracija formata zapisana kao događaj, stara datoteka zadržana dok migracija nije provjerena.

### Krug 6, sigurnost, kvaliteta i poštene granice, 151 do 168

Svaki novi uvoz je nova napadna površina i svaka provjera kvalitete može postati lažna optužba. Ovaj krug drži oboje pod kontrolom: zaštita ulazi s formatom, a nalaz je uvijek pitanje za razgovor, ne presuda.

151. TEH-151 [faza 0] Provjera vrste datoteke po sadržaju, ne po nastavku, granice veličine raspakiranog sadržaja, broja stranica, ćelija, elemenata i slojeva, zlonamjerna ili prevelika datoteka odbija se jasnom porukom bez rušenja rada.
152. TEH-152 [faza 0] Makroi i vanjske veze u uvezenom XLSX i DOCX nikad se ne izvršavaju, prikaz ih uklanja i upozorava, izvorni prilog označen da sadrži makro ili vanjsku vezu.
153. TEH-153 [faza 3] CSV i tablični izvoz neutralizira ubacivanje formule po OWASP pravilu: ćelija koja počinje znakom formule izvozi se kao tekst, pravi brojevi ostaju brojevi, test otvaranja u Excelu dio je uvjeta gotovo.
154. TEH-154 [faza 8] Medicinska slika DICOM samo deidentificirana po DICOM PS3.15 profilu povjerljivosti prije prikaza, s provjerom teksta upisanog u piksele i privatnih oznaka, bez jamstva potpune anonimnosti, uz pravnu osnovu i pristanak po pravilima fakulteta.
155. TEH-155 [faza 5] Dopuštenja po elementu i prilogu: mentor, vanjski mentor, tvrtka i recenzent vide samo odobreni dio, pristup ima rok, zapis pregleda i preuzimanja vidljiv ovlaštenima i studentu.
156. TEH-156 [faza 6] Vodeni žig na prikazu povjerljivog priloga s primateljem i vremenom, izvorni otisak nepromijenjen, uz poštenu napomenu da žig ne sprječava fotografiranje zaslona.
157. TEH-157 [faza 7] Parseri 3D, GIS, kemijskih i ostalih složenih formata rade izolirano s granicama memorije i vremena i fuzz testom zlonamjernih datoteka, pad parsera ne ruši rad ni poslužitelj.
158. TEH-158 [faza 2] Izvedene slike, pločice i prikazi grade se iz izvora s otiskom, zastarjela izvedenica se ne poslužuje nakon promjene izvora, brisanje izvedenica ne briše izvor.
159. TEH-159 [faza 5] Sigurnosna kopija i probno vraćanje cijelog tehničkog rada s elementima, prilozima i poviješću, vrijeme vraćanja izmjereno, vraćanje provjereno otiskom, ne samo porukom da kopija postoji.
160. TEH-160 [faza 6] Nezavisna provjera jednostavnog računa, zbroj, pretvorba jedinica i jednostavna greda, s tolerancijom koju nastavnik zadaje, razlika izvan tolerancije je pitanje mentoru i studentu, ne ocjena. PyNite je MIT biblioteka za okvirne modele i kandidat je tek za fazu 8, jer solver traži validaciju na poznatim primjerima i ne postaje provjera norme.
161. TEH-161 [faza 6] Upozorenje na zastarjelo izdanje norme, softvera, karte i skupa podataka prema datumu zadatka, student obrazlaže izbor izdanja, sustav ne mijenja izvor sam.
162. TEH-162 [faza 6] Provjera kvalitete podataka: dvostruki mjerni redci, nemoguća vrijednost za jedinicu i nagli skok bez bilješke označavaju se kao pitanje. Benfordov zakon i slični statistički obrasci ne koriste se kao dokaz izmišljanja podataka.
163. TEH-163 [faza 5] Deklaracija AI pomoći po elementu: alat, verzija, što je generirano i kako je student provjerio, u opsegu koji pravila kolegija i AI razina traže, bez postotka AI i bez presude.
164. TEH-164 [faza 5] Prava na tuđi nacrt, fotografiju, kartu, tablicu i podatke: autor, licenca ili dopuštenje, rok i opseg uporabe zapisani uz element, provjera prije javne objave rada.
165. TEH-165 [faza 6] Osjetljiva lokacija i osobni podaci u karti i fotografiji: zamagljivanje lica i tablica, generalizacija koordinata prije dijeljenja, izvorna verzija samo ovlaštenima.
166. TEH-166 [faza 3] Oznaka granice odgovornosti na izvozu tehničkog proračuna i crteža: studentski rad, nije ovjereni projekt, ne zamjenjuje profesionalni pečat ni provjeru ovlaštenog inženjera.
167. TEH-167 [faza 6] Oporavak pristupa bez gubitka predaje: izgubljen račun ili promjena ustanove ne briše predani rad, svaki izvanredni pristup zapisan i vidljiv ovlaštenima, AAI@EduHr granica se ne zaobilazi.
168. TEH-168 [faza 5] Zlatni skup opasnih i rubnih datoteka za regresiju: zlonamjeran SVG, XLSX s makroom, CSV s formulom, prevelik nacrt, oštećen 3D i GIS zapis, svako izdanje prolazi isti skup prije objave.

### Krug 7, život projekta, ljudi i održivost, 169 do 184

Tehnički projekt nije jedan rad nego slijed odluka, promjena, odobrenja i primopredaja. Ovaj krug veže elemente u graf ovisnosti i ljude u zapis odgovornosti.

169. TEH-169 [faza 6] Graf ovisnosti elemenata: ulazna vrijednost, korak proračuna, tablica, graf, crtež, troškovnik i zaključak povezani vezama, promjena pokazuje sve što treba provjeriti, ništa se ne mijenja tiho.
170. TEH-170 [faza 6] Zahtjev za promjenu s razlogom, popisom pogođenih elemenata iz grafa ovisnosti i odobrenjem mentora, stara verzija i odbačeni prijedlog ostaju u povijesti.
171. TEH-171 [faza 6] Grana projektnog rješenja cijelog rada, usporedba grana po elementima, spajanje odabranih elemenata u glavnu verziju, odbačena grana arhivirana s razlogom odbijanja.
172. TEH-172 [faza 5] Pitanje mentoru vezano uz element s rokom i statusom, odgovor je zapis, ne tiha izmjena studentovog rada, otvorena pitanja vidljiva prije predaje.
173. TEH-173 [faza 6] Popis predanih listova i priloga: naziv, revizija, format, otisak, primatelj i datum predaje, primatelj potvrđuje primitak točno te revizije.
174. TEH-174 [faza 6] Odobrenje vanjskog mentora ili tvrtke po listu i prilogu, opseg odobrenja zapisan riječima, odobrenje znači pregledano za nastavu, ne ovjereno za gradnju.
175. TEH-175 [faza 5] Kategorija i težina komentara: pitanje, pogreška, prijedlog i obavezno prije predaje, rok rješavanja, komentar se ponovno otvara sam ako se element promijeni nakon zatvaranja.
176. TEH-176 [faza 6] Sažetak obavijesti o promjenama i komentarima bez povjerljivog sadržaja u e-pošti, poveznica traži prijavu i vodi na točan element i verziju.
177. TEH-177 [faza 8] Primopredaja projekta sljedećem studentu, laboratoriju ili tvrtki: stanje, otvorena pitanja, sirovi podaci, prava pristupa i što se ne prenosi, primatelj potvrđuje popis.
178. TEH-178 [faza 7] Procjena ugljičnog otiska materijala i radova: količina iz troškovnika, faktor emisije s izvorom i datumom, granica sustava i nesigurnost zapisani, rezultat nije EPD certifikat ni službeni izračun.
179. TEH-179 [faza 7] Trošak životnog ciklusa: početni trošak, održavanje, zamjena i ostatak vrijednosti, diskontna stopa kao deklarirana pretpostavka, osjetljivost na stopu i rok prikazana tablicom.
180. TEH-180 [faza 6] Sigurnosna procjena laboratorija, terena i gradilišta prije rada: opasnost, mjera zaštite, odgovorna osoba i potvrda upoznavanja, bez potvrde mjerenje se ne otvara ako kolegij tako traži.
181. TEH-181 [faza 6] Etika i pristanak uz rad: odobrenje za podatke ljudi, životinja i okoliša, broj i rok odobrenja, što se smije objaviti i u kojem obliku, bez odobrenja element se ne dijeli javno.
182. TEH-182 [faza 6] Rječnik struke kolegija u Lekti: pojam, simbol i naziv dosljedni kroz rad, prijedlog zamjene anglicizma, nastavnik odobrava rječnik i njegovu verziju.
183. TEH-183 [faza 7] Prijevod tehničkog rada uz zadržavanje formula, brojeva, jedinica, natpisa i pozivanja, razlike prijevoda prema izvorniku označene, prijevod je nova verzija, ne prepisivanje izvornika.
184. TEH-184 [faza 6] Održavanje predloška, palete simbola i profila: vlasnik, verzija, test oglednim radom prije objave kolegiju, povlačenje loše verzije bez mijenjanja predanih radova.

### Krug 8, specijalni dijagrami s vlastitom geometrijom, 185 do 196

Ovaj krug namjerno sužava: prolazi samo dijagram čija geometrija nije generički graf iz tablice. Prinos pada s 18 na 12 funkcija, što je prvi znak zasićenja.

185. TEH-185 [faza 7] Gantt prikaz s ovisnostima aktivnosti, kritični put izračunat iz zadanih trajanja i kalendara radnih dana kao deklarirane pretpostavke, pomak aktivnosti pokazuje pogođene aktivnosti.
186. TEH-186 [faza 7] Mrežni graf čvorova i veza s težinama, odabrani put označen, tablica veza uz graf za pristupačnost i izvoz, izvor podataka deklariran.
187. TEH-187 [faza 7] Konture i površina iz mreže podataka: metoda interpolacije deklarirana, područje izvan mjerenih točaka označeno kao ekstrapolacija, sirove točke vidljive na prikazu.
188. TEH-188 [faza 7] Spektar s vrhovima i oznakama: sirovi signal, obrada i parametri, baza linije i odabir vrhova zapisani, promjena parametra nova je verzija obrade.
189. TEH-189 [faza 8] Biološka sekvenca i poravnanje kao prilog s prikazom, referentna sekvenca i verzija baze deklarirane, bez medicinske dijagnoze i bez tumačenja varijante.
190. TEH-190 [faza 7] Mohrova kružnica iz zadanih naprezanja s koracima konstrukcije vidljivim mentoru, pomoć u učenju, ne dimenzioniranje elementa.
191. TEH-191 [faza 7] Bode i Nyquist prikaz iz prijenosne funkcije koju student upiše, frekvencijski raspon, faza i jedinice deklarirani, izvor funkcije vezan uz korak proračuna.
192. TEH-192 [faza 7] Smithov dijagram s točkom impedancije, normalizacija i referentna impedancija deklarirane, pomak točke zapisan kao korak.
193. TEH-193 [faza 7] Psihrometrijski dijagram s točkama stanja zraka, tlak kao pretpostavka uz dijagram, izvor svojstava zraka deklariran.
194. TEH-194 [faza 7] Krivulja naprezanje i deformacija iz mjerenja, modul iz raspona koji student odabere i obrazloži, odabrani raspon vidljiv na grafu i u verziji.
195. TEH-195 [faza 7] Dijagram toka energije i materijala Sankey iz tablice tokova, provjera zbroja ulaza i izlaza, gubici označeni kao zaseban tok, ne skriveni u širini vrpce.
196. TEH-196 [faza 7] Vremenski dijagram digitalnog signala iz tekstualnog zapisa koji se verzionira: takt, signali, kašnjenja i oznake, izvoz SVG, zapis se ne izvršava kao kod.

### Krug 9, zasićenje, zašto se stalo

Krug 9 primijenio je isti test na daljnje kandidate i nije dao nijednu novu funkciju. Prinos po krugu: 18, 18, 18, 18, 18, 18, 16, 12, pa 0. Stalo se jer daljnji popis raste kao katalog primjera, a ne kao sposobnost proizvoda. Svaki kandidat pao je na jednom od četiri testa:

1. Još tipova grafa, kutija, violina, toplinska karta, radar i treemap, padaju na prvom testu: to je tip grafa iz TEH-42 i definicija vezana uz tablicu, ne nova funkcija.
2. Još simbola, zavar, ventil, oslonac, instrument i geološki znak, padaju na prvom testu: paleta simbola iz TEH-2, TEH-24, TEH-65 i TEH-125 raste kao podatak profila, ne kao kod.
3. Još formata datoteka, padaju na prvom ili trećem testu: svaki format je ista odluka, prilog s prikazom, metapodacima i licencom, kao DWG u TEH-32, IFC u TEH-121 i DICOM u TEH-154. Novi format ulazi tek kad ga fakultet u pilotu donese.
4. Još kalkulatora, cjevovod, toplinski tok, financijska matematika i dimenzioniranje po normi, padaju na prvom testu: lanac koraka iz TEH-13 s deklariranom formulom, izvorom i jedinicom već ih nosi. Iznimka kruga 8 vrijedi samo gdje dijagram ima vlastitu geometriju.
5. Još struka, rudarstvo, pomorstvo, zrakoplovstvo, poljoprivreda, šumarstvo i prehrambena tehnologija, padaju na četvrtom testu: bez fakulteta koji to traži, to su predložak, paleta, tablica, karta i prilog na istom kosturu. Graditi poseban editor po struci unaprijed je trošak bez korisnika.
6. Video montaža, glazbena notacija, šah i rodoslovlje padaju na drugom testu: izvan tehničkog pisanja i dokaza nastanka tehničkog rada, to bi bio drugi proizvod.
7. Automatsko ocjenjivanje proračuna, postotak AI, presuda o plagijatu i statistički dokaz izmišljanja podataka padaju na granici proizvoda: Ductura pokazuje nastanak i postavlja pitanje, mentor ocjenjuje i odlučuje.
8. Vlastiti CAD, BIM autorstvo, FEM i CFD solver, Excel motor i puni CAS padaju na drugom i četvrtom testu i na odgovornosti validacije, iako za dio toga postoje permisivne biblioteke poput PyNite pod MIT licencom. Solver nije dokaz nastanka, a pogrešan solver u studentskom radu štetniji je od poštenog priloga iz vanjskog programa.
9. Cijele norme, tuđe baze cijena i svojstava materijala bez licence padaju na trećem testu: autorsko pravo i licenca podataka, ne tehnologija.
10. GeoGebra, Desmos, tldraw, LibreDWG, HyperFormula, IfcOpenShell, web-ifc, xeokit, QGIS, FreeCAD i KiCad padaju na trećem testu po pravilu samo permisivnih licenci, GPL, AGPL, LGPL i MPL u ovom dokumentu nisu permisivne. Svaki od njih traži plaćenu licencu ili Danielovu izričitu odluku o iznimci, ne tihu ugradnju.

Okidač za novi krug nije mašta nego dokaz: fakultet u pilotu donese rad koji ne prolazi postojećih 196 funkcija, permisivna biblioteka ukloni licencnu granicu poput IFC pregleda, ili Daniel odluči iznimku licence ili novu struku s potpisanim pilotom. Do tada je sljedeći korak gradnja faze 0 i 1 i test s pravim tehničkim radom, ne funkcija 197.

### Kada što iz proširenja, sažetak po fazama

| Faza | Što iz krugova 1 do 8 ulazi | Uvjet |
|---|---|---|
| 0 | TEH-151, TEH-152 i zaštita svakog formata koji ulazi | Zlonamjerna datoteka ne izvršava ništa i ne ruši rad |
| 2 | TEH-88, TEH-118, TEH-158 | Velik nacrt i fotografija prolaze na mobitelu, metapodaci očišćeni |
| 3 | TEH-79, TEH-82 do TEH-85, TEH-91 do TEH-93, TEH-96, TEH-137, TEH-138, TEH-146, TEH-153, TEH-166 | Proračun i podaci nose izvor, nesigurnost i granicu odgovornosti |
| 4 | TEH-115 do TEH-117, TEH-129 do TEH-132 | Crtež je dokument s listom, revizijom i tiskom |
| 5 | TEH-97, TEH-98, TEH-100, TEH-101, TEH-104, TEH-106, TEH-107, TEH-111, TEH-133, TEH-136, TEH-140, TEH-147, TEH-148, TEH-155, TEH-159, TEH-163, TEH-164, TEH-168, TEH-172, TEH-175 | Pilot kolegij zadaje, prati, ocjenjuje i arhivira bez izlaska iz Ducture |
| 6 | Ostalo iz krugova 2, 3, 5 i 7 označeno fazom 6 | Izmjerena potreba pilota, ne popis želja |
| 7 | Struke kruga 1, 3D i količine kruga 4, dijagrami kruga 8 | Potpisan pilot te struke i vlasnik održavanja palete |
| 8 | TEH-89, TEH-113, TEH-120, TEH-150, TEH-154, TEH-177, TEH-189 | Ugovor s fakultetom, sigurnosni i pravni uvjeti ispunjeni |

Odluke za Daniela iz proširenja, uz poglavlje 15: Ketcher samo nakon revizije ovisnosti, IFC bez ugrađenog pregleda dok se ne nađe permisivan put, pokretanje koda studenata tek u fazi 8 uz izolaciju, PyNite i solveri ne ulaze u pilot, parametrirana varijanta zadatka TEH-97 ulazi u pilot jezgru ako nastavnik pilota pristane zadavati raspone. Ništa od proširenja ne odgađa fazu 0 i 1.

## 17. Drugo proširenje u krugovima, funkcije 197 do 260

Metoda je ista kao u poglavlju 16, ali kut se mijenja jače. Krug 9 točno je stao unutar kutova krugova 1 do 8: struke, podaci, nastava, crtež, izvoz, sigurnost, život projekta i specijalni dijagrami. Pogreška bi bila iz toga zaključiti da novih poslova nema. Krug 10 gleda vrijeme prije rezultata, krug 11 fizički uzorak i kvalitetu mjerenja, krug 12 sustav, proizvod i regulativu, krug 13 strojnu interoperabilnost, hrvatske javne podatke i institucionalne veze. Krug 14 ponavlja test zasićenja.

Test za novu funkciju ostaje isti, sva četiri moraju proći: novi posao korisnika koji ranije funkcije ne pokrivaju, uklapanje u model elementa i dokaz nastanka, gradnja vlastitim kodom ili permisivnom licencom, i vjerojatna potreba fakulteta prije nego što širina postane teret održavanja. Predložak, paleta, tip grafa, novi format datoteke i još jedan kalkulator ne prolaze prvi test. Gdje je funkcija blizu ranije, razlika je napisana u samoj stavci. Ako razlika nestane u gradnji, stavka se spaja s ranijom i broj se ne brani.

Faze 0 do 8 znače isto kao u poglavljima 13 i 16. Oznaka faze je najranije kada funkcija ima smisla, ne obećanje datuma i ne razlog za odgodu faze 0 i 1. Većina ovog proširenja namjerno je faza 6, 7 ili 8. Iznimke su funkcije koje jačaju pilot jezgru bez nove struke: zaključana namjera, zahtjev i provjera, dizajn eksperimenta i QA zapis mogu ući u fazu 5 ili 6 ako kolegij pilota radi laboratorijski ili projektni rad.

Licence se i ovdje čitaju pošteno. Permisivna glavna licenca ne znači da je cijeli proizvod čist: prijelazne ovisnosti, ugrađeni alati i podaci imaju svoje licence. CC BY za podatke nije softverska permisivna licenca, nego obveza pripisa. ODbL za podatke ima obvezu dijeljenja pod istim uvjetima i ne tretira se kao permisivna. MPL, LGPL, GPL i AGPL po pravilu ovog dokumenta ne prolaze za ugradnju. Korištenje tuđeg alata kao vanjskog procesa nije automatski dopušteno samo zato što se kod ne povezuje: to je pravno i poslovno pitanje za Daniela prije gradnje, ne tiha iznimka.

DWG i IFC u ovom proširenju ne dobivaju nijednu novu funkciju. Ostaju TEH-32 i TEH-121: verzionirani prilog, metapodaci, otisak, deklaracija programa i prikaz iz slike koju student izveze iz vanjskog programa. Bez ugrađenog pregleda geometrije, bez uređivanja, bez obećanja da Ductura razumije CAD ili BIM model. Isto vrijedi za STEP i ostale CAD i BIM formate dok pilot i licenca ne pokažu drukčije.

### Krug 10, prije rezultata: namjera, zahtjevi i dizajn eksperimenta, 197 do 212

Prvih 196 funkcija uglavnom počinje kad student već ima zadatak, podatak ili crtež. Ovaj krug počinje ranije: što je student namjeravao, koji zahtjev mora zadovoljiti i kako je eksperiment osmišljen prije nego što rezultat može utjecati na odluku. To je prirodno proširenje dokaza nastanka, jer vrijeme odluke postaje vidljivo.

197. TEH-197 [faza 5] Predregistracija namjere: hipoteza ili projektni cilj, primarni ishod ili kriterij uspjeha, plan analize ili proračuna i pravilo zaustavljanja zaključavaju se s vremenom poslužitelja prije mjerenja ili uvida u rezultat. Kasnija promjena nije zabranjena, nego se zapisuje kao odstupanje s razlogom, a zaključak se označava kao potvrđujući ili istraživački prema tome je li bio u zaključanom planu. Razlika prema TEH-107 je što se ovdje zaključava namjera prije rezultata, ne verzija predaje na roku.
198. TEH-198 [faza 6] Protokol rada kao verzionirani element: cilj, materijal i oprema, koraci, sigurnosne mjere, kriteriji prihvaćanja i verzija protokola koju je mentor odobrio. Izvršenje se veže na točnu verziju protokola, a odstupanje u laboratoriju ili na terenu zapisuje se uz korak, ne naknadno u raspravi.
199. TEH-199 [faza 5] Zahtjev kao element s trajnim identifikatorom: izvor zahtjeva, mjerljiva izjava, uvjeti, jedinica i kriterij po kojem se vidi je li zahtjev zadovoljen. Nejasna riječ poput dovoljno, brzo ili sigurno označava se kao pitanje dok se ne pretvori u mjerljiv kriterij ili dok mentor ne prihvati kvalitativni kriterij.
200. TEH-200 [faza 6] Matrica sljedivosti zahtjeva: svaki zahtjev vezan je na element koji ga zadovoljava, proračun, crtež, tablicu ili test, i na provjeru koja to pokazuje. Prazan redak znači zahtjev bez dokaza, prazan stupac znači element bez zahtjeva. Razlika prema grafu ovisnosti TEH-169 je smjer pitanja: ovdje se pita zašto element postoji i čime se dokazuje, tamo što promjena pogađa.
201. TEH-201 [faza 6] Plan verifikacije i validacije po zahtjevu: metoda pregled, analiza, demonstracija ili test, razina sustava na kojoj se provjerava, uvjeti i kriterij prolaza zadaju se kad se zahtjev piše, ne na kraju. Verifikacija pita je li napravljeno kako je zapisano, validacija pita služi li korisniku i zadatku.
202. TEH-202 [faza 6] Zapis testa vezan uz zahtjev: priprema, okolina, verzija uzorka ili modela, ulaz, očekivano, dobiveno, sirovi zapis i zaključak studenta. Neuspješan test ostaje u povijesti, ponovni test nakon popravka je novi zapis vezan na promjenu, ne prepisivanje starog rezultata.
203. TEH-203 [faza 6] Dizajn eksperimenta prije mjerenja: faktori i razine, blokovi, replikacije, randomizacija redoslijeda i sjeme slučajnosti, plan izvođenja po pokusima. Frakcijski dizajn mora reći koji su učinci pomiješani, a student ne smije kasnije tvrditi da je razdvojio ono što dizajn nije mogao razdvojiti.
204. TEH-204 [faza 6] Obrazloženje veličine uzorka i snage testa prije prikupljanja: očekivani učinak, varijabilnost, razina značajnosti i snaga kao deklarirane pretpostavke s izvorom. Naknadna snaga iz dobivenog rezultata ne prikazuje se kao dokaz da je uzorak bio dovoljan, umjesto toga prikazuje se širina intervala nesigurnosti.
205. TEH-205 [faza 7] Plan uzorkovanja za terenski i anketni rad: populacija, okvir uzorkovanja, stratumi, način izbora, stopa odgovora i ponderiranje ako se koristi. Uzorak prikupljen prigodno označava se kao prigodan i zaključak se ne proteže na populaciju bez obrazloženja.
206. TEH-206 [faza 6] Kriteriji uključenja i isključenja te tok uzorka: koliko je jedinica pregledano, isključeno, izgubljeno i analizirano, s razlogom po koraku. Dijagram toka gradi se iz brojeva, a neusklađen zbroj označava se prije predaje. Ovo je opći oblik, ne kopija jedne zdravstvene smjernice.
207. TEH-207 [faza 8] Maskirana analiza: oznake skupina skrivene su studentu ili analitičaru do zaključavanja plana analize, otkrivanje se zapisuje s vremenom i osobom. Koristi se samo kad pravila kolegija i etičko odobrenje to traže, a sustav ne tvrdi da je maskiranje bilo savršeno ako je student imao drugi pristup podacima.
208. TEH-208 [faza 6] Zapis neuspjelog pokušaja i negativnog rezultata: što je pokušano, što se dogodilo, što je naučeno i što se mijenja u sljedećem pokušaju. Neuspjeh se ne briše iz povijesti rada i ne kažnjava sam po sebi, jer mentor bez njega ne vidi zašto je konačno rješenje odabrano.
209. TEH-209 [faza 6] Matrica odluke među alternativama: kriteriji, težine, ocjene po kriteriju i izvor svake ocjene, osjetljivost poretka na promjenu težina i razlog odbijanja alternative. Zbroj bodova ne odlučuje sam, student piše odluku i što bi je promijenilo. Razlika prema varijantama proračuna TEH-16 je da se ovdje uspoređuju rješenja po više kriterija, ne samo rezultati istog proračuna.
210. TEH-210 [faza 7] FMEA analiza načina otkazivanja: funkcija, način otkazivanja, učinak, uzrok, postojeća kontrola, ozbiljnost, vjerojatnost i otkrivanje, mjera i vlasnik mjere. Visoka ozbiljnost traži mjeru i kad je umnožak ocjena nizak, jer umnožak rednih ocjena nije mjera rizika nego pomoć za redoslijed rada.
211. TEH-211 [faza 7] Registar rizika projekta: rizik, okidač, vjerojatnost i učinak na rok, trošak i kvalitetu, rezerva, vlasnik i datum pregleda. Ostvaren rizik prelazi u zapis problema i promjene iz TEH-170, a ne nestaje iz registra. Razlika prema sigurnosnoj procjeni TEH-180 je što ovdje rizik pogađa projekt, ne samo sigurnost ljudi.
212. TEH-212 [faza 6] Registar pretpostavki, ograničenja i isključenja opsega: svaka pretpostavka vezana je na elemente koji o njoj ovise, ima izvor i rok provjere, a promjena pretpostavke označava ovisne elemente za provjeru. Što rad namjerno ne rješava zapisano je jednako vidljivo kao što rješava.

### Krug 11, kvaliteta mjerenja, fizički uzorak i proces, 213 do 228

Krug 2 zatvorio je lanac od sirovog podatka do zaključka. Ovaj krug pita je li mjerenje uopće vjerodostojno i gdje je fizički uzorak bio dok je rezultat nastajao. To je razlika između tablice brojeva i laboratorijskog dokaza.

213. TEH-213 [faza 6] QA i QC serije mjerenja: slijepa proba, duplikat, dodatak poznate količine i povrat, referentni materijal i kontrolna točka u seriji, svaki s kriterijem koji zadaje kolegij. Serija koja padne na kontroli označava sve rezultate serije za odluku mentora, ne briše ih i ne proglašava studenta krivim.
214. TEH-214 [faza 7] Validacija kalibracijske krivulje: standardi, ponderiranje, ostaci po točki, radni raspon, granica detekcije i granica kvantifikacije metodom koju kolegij zadaje. Visok koeficijent determinacije sam ne prolazi, uzorak izvan radnog raspona označava se kao ekstrapolacija, a ne kao izmjereni rezultat.
215. TEH-215 [faza 7] Lanac čuvanja uzorka: jedinstvena oznaka uzorka, roditeljski uzorak i alikvoti, količina, spremnik, mjesto pohrane, svaka primopredaja s osobom i vremenom, potrošnja i zbrinjavanje na kraju. Oznaka se tiska kao QR ili crtični kod za skeniranje na klupi, a rezultat analize veže se na alikvot, ne samo na ime uzorka u tekstu.
216. TEH-216 [faza 7] Izvršenje protokola na klupi ili terenu korak po korak: korak se potvrđuje kad je napravljen, vrijeme i odstupanje zapisuju se tada, fotografija i mjerenje vežu se na korak. Naknadno popunjavanje svih koraka odjednom vidljivo je kao naknadni zapis, bez presude o razlogu.
217. TEH-217 [faza 7] Kemijska sigurnost uz postupak: sigurnosno-tehnički list, GHS piktogrami i H i P oznake, količina, nekompatibilne tvari u istom postupku, zaštitna oprema, izloženost i zbrinjavanje otpada. Sustav upozorava na kombinaciju koju profil kolegija zabranjuje, ali ne zamjenjuje procjenu odgovorne osobe u laboratoriju.
218. TEH-218 [faza 7] Analiza mjernog sustava: ponovljivost istog mjerača i obnovljivost među mjeračima, komponente varijance za uzorak, mjerača i interakciju, udio mjernog sustava u ukupnoj varijaciji i u širini tolerancije. Zaključak kaže može li mjerenje razlikovati uzorke koje kolegij traži, ne samo je li instrument kalibriran.
219. TEH-219 [faza 7] Tolerancijski lanac sklopa: zatvorena petlja kota s predznakom, nazivna mjera, najgori slučaj i statistički korijen zbroja kvadrata s pretpostavkama o raspodjeli, centriranju i neovisnosti. Doprinos svake kote ukupnoj varijaciji vidljiv je, pa student vidi koju toleranciju ima smisla stezati, a koju ne.
220. TEH-220 [faza 7] Monte Carlo propagacija nesigurnosti: raspodjela i korelacija ulaza deklarirane, sjeme i broj simulacija zapisani, rezultat kao raspodjela i interval, usporedba s analitičkim proračunom iz TEH-82 kad postoji. Simulacija bez deklarirane raspodjele označava se kao ilustracija, ne kao nesigurnost mjerenja.
221. TEH-221 [faza 7] Dijagnostika regresije: ostaci prema prilagođenim vrijednostima, utjecajne točke, heteroskedastičnost, transformacija varijable i razlog za nju, provjera pretpostavki modela prije zaključka. Trend iz TEH-45 pokazuje jednadžbu, ovdje se pokazuje smije li se jednadžbi vjerovati na tim podacima.
222. TEH-222 [faza 7] Evaluacija klasifikacije: matrica zabune, osjetljivost i specifičnost ili preciznost i odziv prema zadatku, ROC i krivulja preciznosti i odziva, kalibracija vjerojatnosti, odabrani prag i posljedica praga, rezultati po relevantnim podskupinama. Jedna točnost bez raspodjele klasa ne prolazi kao jedini rezultat.
223. TEH-223 [faza 7] Provjera curenja podataka u strojnom učenju: duplikati među skupovima za učenje i test, značajka izvedena iz cilja, vremenski redoslijed, predobrada naučena na cijelom skupu i isti uzorak u više redaka. Nalaz je pitanje studentu i mentoru, jer namjerno i nenamjerno curenje izgledaju isto u brojevima.
224. TEH-224 [faza 7] List podataka o skupu podataka: zašto je skup nastao, što svaki redak predstavlja, kako je prikupljen, pristanak i osjetljivi podaci, čišćenje i označavanje, dopuštene i nedopuštene uporabe, licenca i održavanje. Razlika prema rječniku podataka TEH-84 je da rječnik opisuje stupce, a ovaj list opisuje cijeli skup i njegovu svrhu.
225. TEH-225 [faza 7] Kartica modela: namjena i uporaba izvan namjene, podaci za učenje i evaluaciju, metrike i pragovi, rezultati po podskupinama, ograničenja, etička pitanja i verzija modela. Kartica je tvrdnja autora koju mentor provjerava uz rezultate, ne certifikat modela.
226. TEH-226 [faza 7] Registar pokretanja eksperimenta strojnog učenja: hiperparametri, verzije podataka i koda, metrike, artefakti i usporedba pokretanja, odabrano pokretanje s razlogom. Sva pokretanja ostaju vidljiva, ne samo najbolje, jer odabir najboljeg bez ostalih napuhuje rezultat. Ductura ne postaje MLOps platforma, nego nosi zapis pokretanja uz rad.
227. TEH-227 [faza 7] Analiza rasterske snimke daljinskog istraživanja: senzor i datum snimke, pojasevi i formula indeksa, maska oblaka, referentne točke na terenu, matrica zabune i točnost klasifikacije, rezolucija i projekcija. Indeks bez referentne provjere označava se kao prikaz, ne kao izmjerena promjena na terenu.
228. TEH-228 [faza 7] Pregled stanja građevine, opreme ili uzorka: katalog oštećenja vezan na fotografiju i mjesto na planu, vrsta i ozbiljnost oštećenja, mogući uzrok kao hipoteza, preporuka i rok, ponovni pregled uspoređen s prethodnim. Razlika prema bilješkama preko nacrta TEH-34 je taksonomija oštećenja i praćenje kroz vrijeme, ne slobodna oznaka.

### Krug 12, sustav, proizvod, regulativa i ljudi, 229 do 244

Tehnički rad često nije samo proračun nego odluka o sustavu koji netko mora izraditi, kupiti, ispitati i koristiti. Ovaj krug nosi specifikaciju, sučelja, sigurnost sustava i dokaz da rješenje radi za ljude, bez pretvaranja Ducture u ERP, CAD, BIM ili sustav za upravljanje projektima.

229. TEH-229 [faza 7] Tehnička specifikacija i usporedba komponenti: zahtjev iz TEH-199 prema ponuđenoj vrijednosti iz podatkovnog lista, izvor i datum podatkovnog lista, cijena i dostupnost s datumom provjere, odstupanje od zahtjeva označeno. Odabir komponente obrazlaže student, najniža cijena ne pobjeđuje sama.
230. TEH-230 [faza 7] Kontrola sučelja sustava: mehaničko, električno, toplinsko i podatkovno sučelje, obje strane sučelja, vlasnik svake strane, verzija i što se događa kad se jedna strana promijeni. Promjena sučelja označava elemente s obje strane za provjeru, jer kvar sustava najčešće živi na spoju, ne unutar dijela.
231. TEH-231 [faza 7] Zapis arhitektonske odluke: kontekst, odluka, razmatrane alternative, posljedice i status prijedlog, prihvaćeno, zamijenjeno. Zamijenjena odluka ostaje čitljiva s vezom na novu, jer mentor ocjenjuje i razlog promjene, ne samo konačnu arhitekturu.
232. TEH-232 [faza 7] API ugovor kao element: OpenAPI ili sličan strojno čitljiv zapis, primjeri zahtjeva i odgovora, pogreške, autentikacija deklarirana bez tajni, verzija i razlika prema prethodnoj verziji s oznakom prijelomne promjene. Tajna, ključ i lozinka nikad ne ulaze u element, ni kao primjer.
233. TEH-233 [faza 7] Model prijetnji sustava: tok podataka, granice povjerenja, prijetnje po kategorijama poput STRIDE okvira, mitigacija vezana na zahtjev i test, preostali rizik koji student priznaje. Nalaz nije ocjena sigurnosti proizvoda i ne zamjenjuje sigurnosno testiranje.
234. TEH-234 [faza 8] Tehnička dokumentacija za sukladnost proizvoda: primjenjiva regulativa, harmonizirane norme primijenjene u cijelosti ili djelomično, procjena rizika, proračuni i ispitivanja, upute i nacrt izjave o sukladnosti u jednom popisu s revizijama. Ductura priprema dokumentaciju za nastavu i ne izdaje CE oznaku, certifikat ni izjavu u ime proizvođača.
235. TEH-235 [faza 7] HACCP plan procesa: opasnost, kritična kontrolna točka, kritična granica, nadzor tko, što, kada i kako, korektivna mjera unaprijed zapisana, verifikacija i zapisi. Granica bez nadzora i korektivne mjere označava se kao nepotpun plan.
236. TEH-236 [faza 7] Sklop građevnog elementa po slojevima: materijal, debljina, toplinska provodljivost s izvorom, redoslijed slojeva vezan na presjek, prolaz topline i upozorenje na toplinski most i kondenzaciju kao pitanje za provjeru. Slojevi su podaci vezani na crtež, ne slika presjeka s upisanim brojem na kraju.
237. TEH-237 [faza 7] Dijagram slobodnog tijela vezan na jednadžbe ravnoteže: tijelo, oslonci, sile i momenti kao vektori s oznakom i predznakom po konvenciji, jednadžbe izvedene iz dijagrama i provjera zbroja sila i momenata. Sila na dijagramu bez jednadžbe i jednadžba bez sile na dijagramu označavaju se kao neusklađenost.
238. TEH-238 [faza 7] Radna točka pumpe ili ventilatora: krivulja uređaja i krivulja sustava na istom grafu, presjek kao radna točka, promjena otpora sustava pomiče presjek i stvara verziju, izvor krivulje uređaja deklariran. Graf ovdje ima geometriju presjeka dviju krivulja, nije generički graf iz tablice.
239. TEH-239 [faza 7] Zamor materijala S-N prikazom: logaritamske osi, kategorija detalja s izvorom, spektar ciklusa, zbroj oštećenja po Minerovom pravilu kao deklarirana pretpostavka i osjetljivost na spektar. Rezultat je nastavna procjena vijeka, ne dokaz sigurnosti detalja u uporabi.
240. TEH-240 [faza 7] Linearno programiranje s područjem izvedivosti: ograničenja kao poluravnine, vrhovi područja, funkcija cilja, optimalna točka i osjetljivost na promjenu desne strane ograničenja. Neizvediv i neograničen problem prikazuju se kao takvi, sustav ne izmišlja optimum.
241. TEH-241 [faza 7] Ostvarena vrijednost projekta: planirana vrijednost, ostvarena vrijednost i stvarni trošak kroz vrijeme, indeksi troška i roka, prognoza konačnog troška s pretpostavkom po kojoj je izračunata. Razlika prema Gantt prikazu TEH-185 je da ovdje novac i napredak moraju ići zajedno, a kašnjenje se ne skriva iza potrošenog proračuna.
242. TEH-242 [faza 7] Ispitivanje uporabljivosti: zadatak, sudionici anonimizirani, uspjeh, vrijeme, pogreške, upitnik poput SUS ljestvice, nalaz vezan na promjenu dizajna i ponovno ispitivanje. Mali broj sudionika zapisuje se uz zaključak, nalaz se ne proteže na sve korisnike bez ograde.
243. TEH-243 [faza 8] Mapiranje dokaza na ishode učenja: element rada vezan na ishod kolegija i razinu koju nastavnik zadaje, agregat kolegija za akreditaciju bez rangiranja studenata i bez otkrivanja pojedinačnog rada ovlaštenima izvan svrhe. Ovo je institucionalna uporaba i traži ugovor i pravila čuvanja, ne ulazi u pilot tiho.
244. TEH-244 [faza 7] Poster, pano i grafički sažetak iz živih elemenata rada: odabrani elementi zadržavaju vezu na izvor i verziju, provjera čitljivosti s udaljenosti, kontrast i veličina slova, izvoz velikog formata i QR na potvrdu verzije iz TEH-135. Poster nije snimka zaslona rada i ne smije pokazivati broj koji se u radu promijenio.

### Krug 13, interoperabilnost, hrvatski podaci i institucionalne veze, 245 do 260

Rad koji mentor može pročitati, ali drugi sustav ne može razumjeti, ostaje zatvoren. Ovaj krug nosi strojno čitljivo podrijetlo, trajne identifikatore, pristupačan izvoz, hrvatske javne podatke s licencom i veze prema LMS-u i repozitoriju. Svaka integracija ovdje je faza 6, 7 ili 8 i traži ugovor ili izmjerenu potrebu, ništa se ne spaja tiho.

245. TEH-245 [faza 6] Strojno čitljiv izvoz podrijetla u RO-Crate paketu s W3C PROV odnosima: entitet, aktivnost i agent, što je iz čega izvedeno, tko ili koji program je to napravio i kada. Razlika prema izvozu svega TEH-140 je da ovdje drugi sustav može pročitati odnose bez čovjeka koji tumači popis datoteka.
246. TEH-246 [faza 6] Trajni identifikatori u metapodacima: ORCID za osobu, ROR za ustanovu i DOI za objavljeni rad, skup podataka ili softver, s provjerom oblika i kontrolne znamenke gdje postoji. Ductura ne izmišlja identifikator i ne tvrdi da upisani ORCID pripada studentu bez autentikacije kroz ORCID tok.
247. TEH-247 [faza 7] Metapodaci za otkrivanje rada: DataCite i Dublin Core polja, schema.org JSON-LD izvoz, prijedlog klasifikacije poput EuroSciVoc ili MeSH rječnika koji student potvrđuje ili odbija. Prijedlog klasifikacije nije odluka i ne upisuje se bez potvrde.
248. TEH-248 [faza 6] Izjave uz rad sastavljene iz zapisa: dostupnost podataka i koda, financiranje, sukob interesa, doprinos autora i uporaba AI po razini kolegija. Sustav sastavlja nacrt iz onoga što je u radu zapisano, student ga uređuje i odgovara za njega, prazna izjava ne glumi da podataka nema.
249. TEH-249 [faza 6] Upozorenje na povučeni ili ispravljeni citirani izvor: status izvora, ispravak, povlačenje i verzija preprinta prema objavljenoj verziji, s datumom provjere. Upozorenje ne briše citat i ne ocjenjuje studenta, mentor odlučuje smije li izvor ostati i uz koju ogradu.
250. TEH-250 [faza 6] Pripis tuđeg sadržaja po licenci: autor, naslov, izvor i licenca u obliku koji licenca traži, upozorenje kad licenca zabranjuje preradu ili traži dijeljenje pod istim uvjetima, provjera prije javne objave. Razlika prema pravima na tuđi sadržaj TEH-164 je da ovdje sustav sastavlja točan pripis i provjerava spojivost s objavom rada.
251. TEH-251 [faza 6] Pristupačan PDF izvoz po PDF/UA okviru: označena struktura naslova, odlomaka, popisa, tablica i slika, redoslijed čitanja, alt tekst, jezik dokumenta i naslov, provjera strukture prije predaje. Razlika prema PDF/A paketu TEH-133 je da PDF/A čuva dokument, a PDF/UA ga čini čitljivim čitačem zaslona, rad treba oboje kad repozitorij to traži.
252. TEH-252 [faza 6] Izvješće o vjernosti pretvorbe formule: LaTeX izvor, MathML za pristupačnost i OMML u Word izvozu uspoređuju se po elementu, gubitak konstrukcije koju ciljni format ne nosi popisuje se prije izvoza, ne otkriva se u predanom radu. Formula koja u Wordu postane slika označava se kao slika, po pravilu TEH-8.
253. TEH-253 [faza 7] Strojni kod jedinice uz prikaz jedinice: QUDT identifikator količine i jedinice ili UCUM kod uz svaku vrijednost s jedinicom, afine jedinice poput stupnja Celzija i logaritamske jedinice poput decibela označene posebnim pravilom pretvorbe. Prikaz za čovjeka ostaje hrvatski zapis iz TEH-5, kod je za razmjenu s drugim sustavom.
254. TEH-254 [faza 7] Katalog hrvatskih javnih izvora podataka za tehnički rad: DGU prostorni podaci, DHMZ meteorološki i hidrološki podaci, Državni zavod za statistiku i Hrvatske vode, svaki s licencom, obveznim pripisom, datumom podatka i ograničenjem masovnog ili automatiziranog preuzimanja. Student u radu citira izvor i licencu, a Ductura ne preuzima podatke iza leđa uvjeta uporabe i ne glumi službeni API gdje ga izvor ne nudi.
255. TEH-255 [faza 7] Prostorna provjera ograničenja lokacije: preklapanje parcele ili trase sa slojevima zaštićenih područja, poplave, klizišta i kulturne baštine, izvor i datum svakog sloja, rezultat kao upozorenje s udjelom preklapanja. Provjera nije dozvola, nije lokacijska informacija i ne zamjenjuje nadležno tijelo, a osjetljiva lokacija štiti se po TEH-165.
256. TEH-256 [faza 8] Veza s LMS-om preko LTI 1.3 i LTI Advantage usluga: pokretanje zadatka iz kolegija, popis studenata samo u opsegu ugovora i slanje ocjene koju je nastavnik odobrio u imenik ocjena. Ovo ne zaobilazi AAI@EduHr ni ISVU, ne stvara identitet studenta i ne šalje ocjenu koju sustav sam izračuna.
257. TEH-257 [faza 8] Pohrana u repozitorij preko standardnog protokola i status pohrane: paket iz TEH-133, embargo iz TEH-134, potvrda primitka, trajni identifikator koji repozitorij dodijeli i status objave vidljiv studentu i mentoru. Dok integracija nije ugovorena, paket priprema student i šalje ga sam, kao i u TEH-133.
258. TEH-258 [faza 7] Citiranje vlastitog koda i podataka iz rada: CITATION.cff i CodeMeta zapis, verzija, autori s doprinosom, licenca i poveznica na arhivirani zapis ako postoji. Razlika prema citiranju softvera TEH-91 je smjer: tamo student citira tuđi program, ovdje drugi mogu citirati studentov rad.
259. TEH-259 [faza 7] Popis softverskih ovisnosti i licenci uz kod u radu u SPDX obliku: komponenta, verzija, licenca izražena SPDX oznakom, otisak i odnos ovisnosti, upozorenje na copyleft ili nepoznatu licencu prije dijeljenja koda. Popis je tvrdnja iz alata za gradnju i provjerava se, jer polje licence u manifestu paketa nije dokaz.
260. TEH-260 [faza 7] Izvoz komentara mentora kao W3C Web Annotation zapisa: komentar, ciljni element i verzija, autor i vrijeme, status zatvaranja, čitljivo izvan Ducture bez gubitka veze na element. Povjerljivi komentar i komentar na povjerljivi prilog izvoze se samo ovlaštenima, po TEH-155.

### Licence drugog proširenja, što prolazi i što ne

Provjereno iz javnih izvora navedenih na kraju dokumenta. Ovo nije pravni savjet i nije revizija ovisnosti. Prije ugradnje provjerava se licenca točne verzije i svih prijelaznih ovisnosti, a odluka o iznimci je Danielova.

| Kandidat | Licenca kako je javno zapisana | Zaključak za Ducturu |
|---|---|---|
| Typst prevoditelj | Apache 2.0 | Prolazi licencu, ali nije potreban dok LaTeX i PDF izvoz rade, novi izlazni format sam po sebi ne prolazi test nove funkcije |
| RDKit | BSD 3-Clause | Prolazi, kandidat za kemijske deskriptore i prikaz strukture u fazi 7, uz provjeru ugrađenih dijelova poput InChI zapisa |
| Mol* preglednik molekula | MIT | Prolazi, kandidat za 3D prikaz molekule u fazi 7, bez medicinskog tumačenja |
| MLflow, DVC, Great Expectations | Apache 2.0 | Licenca prolazi, ali Ductura ne ugrađuje MLOps platformu, uzima samo oblik zapisa pokretanja i provjere podataka vlastitim kodom |
| Apache PDFBox | Apache 2.0 | Prolazi, kandidat za gradnju i provjeru PDF strukture |
| pdf-lib | MIT | Licenca prolazi, održavanje je slabo prema javnim pregledima, ne graditi dugoročni PDF izvoz na njemu bez plana zamjene |
| QUDT ontologija jedinica | CC BY 4.0 za ontologiju, UCUM kodovi pod zasebnom licencom | Podatak se smije koristiti uz pripis QUDT.org, UCUM dio provjerava se zasebno prije kopiranja tablice kodova |
| RO-Crate specifikacija | Apache 2.0 | Prolazi, specifikacija paketa i metapodataka, gradnja vlastitim kodom |
| ROR podaci | CC0 | Prolazi, identifikatori ustanova bez obveze pripisa, i dalje se citira izvor podatka u radu |
| Pandoc | GPL v2 ili novija | Ne prolazi za ugradnju po pravilu samo permisivnih licenci |
| Quarto CLI | MIT od verzije 1.4, ali pakira Pandoc pod GPL licencom i vizualni editor pod LGPL licencom | Ne prolazi kao čist paket, MIT naslov ne čisti ugrađene dijelove |
| veraPDF | Dvojna licenca GPL v3+ ili MPL v2+ | Ne prolazi za ugradnju po pravilu ovog dokumenta, uporaba kao vanjski test alat traži Danielovu i pravnu odluku prije gradnje |
| iText | AGPL ili komercijalna licenca | Ne prolazi bez plaćene licence |
| Open Babel | GPL | Ne prolazi, zamjena je RDKit pod BSD licencom |
| CDK | LGPL | Ne prolazi po pravilu ovog dokumenta |
| PlantUML | GPL | Ne prolazi, dijagram iz teksta ostaje Mermaid pod MIT licencom iz TEH-67 |
| Grafana | AGPL | Ne prolazi, nadzor i grafovi grade se vlastitim kodom i permisivnim bibliotekama grafa |

Podaci imaju svoju licencu odvojenu od softvera. DHMZ podaci objavljeni na mrežnim stranicama slobodni su za ponovnu uporabu uz obvezno navođenje izvora, a verificirani i povijesni podaci i prilagođeni proizvodi mogu se naplaćivati i tražiti zahtjevom. Automatizirano masovno preuzimanje hidroloških podataka s javnog prikaza nije službeni API i ne smije se graditi kao da jest. DGU prostorni podaci pod Otvorenom dozvolom traže pripis izvora. OpenStreetMap podaci pod ODbL licencom traže pripis i dijeljenje izvedene baze pod istim uvjetima, pa se ne miješaju s vlastitim podacima bez pravne provjere. Svaki izvor u TEH-254 upisuje se s licencom i datumom provjere, jer se uvjeti mijenjaju.

### Kada što iz drugog proširenja, sažetak po fazama

| Faza | Što iz krugova 10 do 13 ulazi | Uvjet |
|---|---|---|
| 5 | TEH-197, TEH-199 | Kolegij pilota ima laboratorijski ili projektni rad i nastavnik pristaje zaključavati namjeru i zahtjeve |
| 6 | TEH-198, TEH-200 do TEH-204, TEH-206, TEH-208, TEH-209, TEH-212, TEH-213, TEH-245, TEH-246, TEH-248 do TEH-252 | Izmjerena potreba pilota, svaka funkcija uz ogledni rad koji bez nje ne prolazi |
| 7 | Ostalo iz krugova 10 do 13 označeno fazom 7 | Potpisan pilot te struke ili kolegija i vlasnik održavanja |
| 8 | TEH-207, TEH-234, TEH-243, TEH-256, TEH-257 | Ugovor s fakultetom, pravni i sigurnosni uvjeti ispunjeni, integracija odobrena |

Ništa iz drugog proširenja ne odgađa fazu 0 i 1. Ako pilot kolegij ne radi laboratorijski, projektni ili softverski rad, krugovi 10 do 13 čekaju i to nije gubitak, nego ispravan redoslijed.

### Krug 14, zasićenje nakon drugog proširenja, zašto se opet stalo

Krug 14 primijenio je isti test na daljnje kandidate i nije dao nijednu novu funkciju. Prinos po krugu drugog proširenja: 16, 16, 16, 16, pa 0. Stalo se jer daljnji popis opet raste kao katalog primjera, predložaka i tuđih sustava, a ne kao sposobnost Ducture. Svaki kandidat pao je na jednom od četiri testa ili na granici proizvoda:

1. Još kalkulatora po struci, dimenzioniranje, toplinski tok, cjevovod, financijska matematika i odabir opreme, padaju na prvom testu: lanac koraka TEH-13, zahtjev TEH-199 i specifikacija TEH-229 već ih nose. Iznimke kruga 12 prolaze samo gdje element ima vlastitu geometriju ili strukturu slojeva, dijagram slobodnog tijela, radna točka, S-N prikaz, područje izvedivosti i sklop po slojevima.
2. Još dijagrama, sekvencijski, stanja, aktivnosti, C4 razine i mrežni dijagrami, padaju na prvom testu: dijagram iz teksta TEH-67 i odluka TEH-231 nose posao, nova vrsta dijagrama je paleta i predložak, ne funkcija.
3. Pun LIMS za laboratorij, zalihe reagensa, rezervacija opreme i raspored osoblja, pada na drugom i četvrtom testu: Ductura nosi lanac uzorka i zapis izvršenja uz rad, ne vodi laboratorij.
4. Puna MLOps platforma, posluživanje modela, nadzor pomaka podataka u produkciji i automatsko ponovno učenje, pada na drugom testu: TEH-225 i TEH-226 nose karticu i zapis pokretanja uz rad, produkcijski sustav je drugi proizvod.
5. Pun LMS, imenik, raspored, ispitni sustav i studentska služba, pada na drugom testu i na granici AAI@EduHr i ISVU: TEH-256 je veza preko standarda uz ugovor, ne zamjena za sustav fakulteta.
6. Repozitorijski softver, uredništvo časopisa i sustav recenzije, padaju na drugom testu: TEH-133 i TEH-257 pripremaju paket i status, repozitorij ostaje tuđi sustav.
7. Certificiranje proizvoda, CE oznaka, akreditacija laboratorija i ovjera projekta, padaju na granici odgovornosti: TEH-234 priprema dokumentaciju, odluku donosi nadležno tijelo ili ovlaštena osoba, nikad Ductura.
8. Vođenje kliničkog ispitivanja, medicinska dokumentacija pacijenta i dijagnoza, padaju na drugom testu i na pravnim uvjetima: tehničko pisanje nosi protokol, tok uzorka i izvješće, ne zdravstveni zapis.
9. Nabava, skladište, računovodstvo i upravljanje projektima kao cijeli sustav, padaju na četvrtom testu: specifikacija TEH-229, troškovnik TEH-123 i ostvarena vrijednost TEH-241 nose dio koji pripada radu, ostatak je poslovni sustav fakulteta ili tvrtke.
10. Vlastiti CAD, BIM autorstvo, FEM, CFD i ostali solveri padaju kao i prije, na drugom i četvrtom testu i na odgovornosti validacije. DWG i IFC ostaju prilog s prikazom, TEH-32 i TEH-121, bez pregleda i uređivanja geometrije.
11. Automatsko ocjenjivanje, postotak AI, presuda o plagijatu i statistički dokaz izmišljanja podataka padaju na granici proizvoda kao i prije: Ductura pokazuje nastanak, namjeru, zahtjev i provjeru, mentor ocjenjuje i odlučuje.
12. Pandoc, Quarto kao paket, veraPDF za ugradnju, iText, Open Babel, CDK, PlantUML i Grafana padaju na trećem testu po pravilu samo permisivnih licenci. Svaki traži plaćenu licencu, Danielovu izričitu odluku o iznimci ili zamjenu permisivnim alatom, ne tihu ugradnju.

Okidač za novi krug nije mašta nego dokaz: fakultet u pilotu donese rad koji ne prolazi postojećih 260 funkcija, permisivna biblioteka ukloni licencnu granicu, ugovor s fakultetom otvori integraciju iz faze 8, ili Daniel odluči iznimku licence ili novu struku s potpisanim pilotom. Do tada je sljedeći korak gradnja faze 0 i 1 i test s pravim tehničkim radom, ne funkcija 261.

Odluke za Daniela iz drugog proširenja, uz poglavlja 15 i 16: predregistracija namjere TEH-197 i zahtjev TEH-199 ulaze u pilot jezgru samo ako nastavnik pilota radi laboratorijski ili projektni rad, veraPDF i Pandoc ne ugrađuju se bez njegove i pravne odluke, LTI i repozitorijska pohrana čekaju ugovor, DWG i IFC ostaju samo prilog. Ništa od ovoga ne odgađa fazu 0 i 1.
Interni:
- sastanci/gfos-krstic-analiza-odgovor.md, 18.12.2026.
- funkcije/plan-gfos-do-ponedjeljka-2026-12-21.md
- funkcije/scribe-formule-crtezi-2026-12-22.md
- funkcije/editor-istrazivanje-2026-12-24.md
- funkcije/plagijat-kod-formule-nalaz.md, 17.12.2026.
- funkcije/plagijat-slike-tablice-podaci-nalaz.md, 17.12.2026.
- funkcije/sto-jos-treba-fakultetima-2026-12-24.md

Javni:
- Scribe, TikZ drawn and written, MIT: https://github.com/GeorgeKiritsis/Scribe
- Scribe priručnik, TikZ: https://scribe.georgekiritsis.com/manual.html
- MathLive, MIT, math-field, LaTeX MathML izvoz: https://raw.githubusercontent.com/arnog/mathlive/master/README.md
- MathLive Compute Engine, jedinice i dimenzija, siunitx: https://mathlive.io/compute-engine/guides/units/
- KaTeX i MathJax, label i eqref granica, MathML: https://tex64.com/learn/conversion/web-math
- Overleaf Visual Editor, tablice bez koda: https://www.digital-science.com/press-releases/overleaf-delivers-code-free-table-editing-in-gamechanging-upgrade/
- Overleaf umetanje slika: https://fr.overleaf.com/blog/an-easier-way-to-insert-figures-in-overleaf
- Excalidraw MIT i tldraw licenca za produkciju: https://www.pkgpulse.com/guides/excalidraw-vs-tldraw-vs-miro-sdk-collaborative-2026
- GeoGebra licenca, nekomercijalno i komercijalna licenca: https://GeoGebra.dk/license
- Desmos i GeoGebra komercijalna uporaba: https://www.hackceleration.com/labs/alternatives/desmos-alternatives
- DWG opcije, LibreDWG GPL, ODA članstvo: https://github.com/jaydenyu0210/archspace/blob/HEAD/docs/research/ecosystem.md
- SheetJS Apache, ExcelJS MIT, HyperFormula licenca: https://www.tabulator.info/blog/javascript-spreadsheet-library/
- Graf biblioteke licence i pristupačnost: https://www.vertexcybertech.com/blog/data-visualization-libraries
- SVG čišćenje DOMPurify i CSP: https://www.media-processing-workflows.com/backend-validation-cloud-storage-architecture/server-side-file-validation/sanitizing-svg-uploads-against-xss/
- siunitx jedinice i decimalni marker: https://camtex.app/guides/si-units-siunitx
- GFOS repozitorij, proračun čelične nadstrešnice: https://repozitorij.gfos.hr/object/gfos:3335
- GFOS repozitorij, proračun drvenog krovišta, Robot i AutoCAD: https://repozitorij.gfos.hr/object/gfos:3277
- GFOS repozitorij, glavni projekt okvirne zgrade, SCIA i AutoCAD, planovi armature: https://repozitorij.gfos.hr/object/gfos:2373
- Ketcher, Apache 2.0, kemijski editor: https://github.com/epam/ketcher
- Ketcher prijelazne ovisnosti, LGPL i MPL komponente zabilježene: https://atlas.reshiki.com/tools/ketcher/
- Mermaid, MIT, dijagrami iz teksta: https://github.com/mermaid-js/mermaid
- OpenSeadragon, BSD, duboki zum slike: https://github.com/openseadragon/openseadragon
- Leaflet i OpenLayers, BSD 2-Clause, GIS prikaz: https://gisforweb.com/compare/leaflet-vs-openlayers/
- HTRS96/TM, EPSG:3765: https://epsg.io/3765
- NIPP, koordinatni sustavi Republike Hrvatske: https://www.nipp.hr/default.aspx?id=3207
- GUM, JCGM 100:2008, nesigurnost mjerenja: https://www.edgepedia.org/guide-to-the-expression-of-uncertainty-in-measurement
- FAIR načela i trajni identifikator skupa podataka: http://www.openaire.eu/how-to-make-your-data-fair
- Eurokod, autorsko pravo i dopuštenje za izvadke: https://eurocodes.jrc.ec.europa.eu/sites/default/files/2022-04/Overview%20of%20the%20evolution%20EN%201994%20-%20Horizontal%20aspects%20%28Issue%201%20dated%2001.06.2020%29.pdf
- Tesseract OCR, Apache 2.0: https://github.com/tesseract-ocr/tesseract
- Parametrirani zadaci po studentu u inženjerskoj nastavi: https://www.cs.auckland.ac.nz/~mano/EAEEIE2017paper.pdf
- CRediT taksonomija uloga suradnika, NISO: https://www.niso.org/niso-io/2019/12/next-steps-toward-using-credit-credit
- Dabar, samoarhiviranje, PDF/A i metapodaci: https://vuv.hr/wp-content/uploads/2025/07/Samoarhiviranje_u_Dabru_radionica_studenti.pdf
- IFC alati i licence, IfcOpenShell LGPL, web-ifc MPL, xeokit AGPL: https://github.com/constructelligence-lab/open-source-construction-tools
- Potree BSD i CesiumJS Apache 2.0, oblak točaka i 3D scena: https://awesome-aeco.org/tags/gis/
- OWASP, ubacivanje formule u CSV izvoz: https://wstg.owasp.org/latest/11-Injection/12-CSV_Injection/
- DICOM PS3.15 deidentifikacija: https://go-dicom.shadid.dev/docs/cli/anonymize/
- PyNite, MIT, okvirni model, kandidat tek za fazu 8: https://github.com/jwock82/pynite
- Predregistracija, hipoteza i plan analize s vremenom prije podataka, odstupanja: https://jtojjar.com/library/how-preregistration-and-registered-reports-work/
- Zahtjevi, sljedivost i matrica verifikacije, metoda i kriterij uz zahtjev: https://holarch.app/guides/requirements-verification-matrix/
- Sljedivost zahtjeva, rupe pokrivenosti i siročad elementa: https://holarch.app/guides/requirements-traceability/
- Dizajn eksperimenta, randomizacija, blokiranje, faktorski dizajn i snaga: https://edukatesg.com/2026/09/18/how-mathematics-improves-the-world-designing-an-experiment-that-can-actually-answer-the-question/
- QA i QC analitičke serije, slijepa proba, dodatak i povrat, kontrolna karta, LOD i LOQ: https://marclos.github.io/SOPs/lab_sops/SOP-L802-quality-control.html
- Validacija metode, ostaci kalibracije, radni raspon, LOD i LOQ: https://tutorialscenter.com/analytical-chemistry/ms-method-validation
- Lanac čuvanja uzorka, alikvoti i roditeljsko dijete odnos: https://limsiq.com/blog/lab-informatics/specimen-tracking-software-chain-of-custody/
- GHS piktogrami, H i P oznake i sigurnosno-tehnički list u 16 odjeljaka: https://innoryx.com/blog/how-to-read-a-safety-data-sheet-sds
- Analiza mjernog sustava, ponovljivost i obnovljivost, komponente varijance: https://www.qccprize.com/qctools/manual/en/gagerr.html
- Tolerancijski lanac, najgori slučaj i korijen zbroja kvadrata s pretpostavkama: https://www.wevolver.com/article/tolerance-stack-up-analysis-worst-case-vs-rss-methods
- Kartica modela i list podataka o skupu podataka, namjena, ograničenja i podskupine: https://mousse-project.org/datasheets-data-statements-model-cards/
- FMEA, ozbiljnost, vjerojatnost, otkrivanje i granica umnoška ocjena: https://fixtherobot.dev/uav/theory/fmea/
- Zapis arhitektonske odluke, OpenAPI ugovor i STRIDE model prijetnji: https://legalclarity.org/how-to-write-an-architecture-design-document/
- CE tehnička dokumentacija, harmonizirane norme, procjena rizika i izjava o sukladnosti: https://danem-test.com/ce-marking-process-technical-file/
- HACCP, kritična kontrolna točka, kritična granica, nadzor i korektivna mjera: https://ahdb.org.uk/knowledge-library/management-of-grain-store-hazards-the-seven-principles-of-haccp
- Smjernice izvještavanja po dizajnu istraživanja, EQUATOR odabir smjernice: https://equator-network.org/about/which-reporting-guideline.html
- RO-Crate paket i W3C PROV podrijetlo, entitet, aktivnost i agent: https://www.researchobject.org/workflow-run-crate/profiles/provenance_run_crate/
- ORCID, ROR i DOI kao trajni identifikatori osobe, ustanove i objekta: https://info.orcid.org/orcid-renews-support-of-ror-to-maximize-the-quality-of-organization-information-for-researchers
- PDF/UA, označena struktura, redoslijed čitanja i alt tekst: https://nextpdf.dev/docs/insider/what-makes-a-pdf-accessible/
- QUDT ontologija jedinica CC BY 4.0 i zasebna UCUM licenca kodova: https://qudt.org/doc/2026/04/DOC_VOCAB-UNITS-ALL.html
- DHMZ uvjeti uporabe, obvezan pripis izvora i granica automatiziranog preuzimanja hidroloških podataka: https://meteo.hr/o_nama.php?section=naslovnica&param=uvjeti
- DGU prostorni podaci pod Otvorenom dozvolom uz pripis: https://community.openstreetmap.org/t/dgu-spatial-data-under-open-license-compatible-with-odbl/110162
- LTI 1.3 i LTI Advantage, pokretanje, popis i usluga ocjena: https://www.imsglobal.org/node/155916
- SPDX i SBOM, popis komponenti, verzija, otisaka i licenci: https://studiomarzaduri.com/en/open-source/spdx-license-compliance/
- Licence Typst Apache 2.0, Quarto MIT uz Pandoc GPL i vizualni editor LGPL: https://quarto.org/license.html
- veraPDF dvojna licenca GPL v3+ ili MPL v2+, PDFBox Apache 2.0: https://site.verapdf.org/develop/
- Licence PDF biblioteka, pdf-lib MIT, iText AGPL ili komercijalna: https://wholefiles.com/guides/pdf-library-licences/
- RDKit BSD 3-Clause, Open Babel GPL, CDK LGPL, Indigo Apache 2.0: https://pmc.ncbi.nlm.nih.gov/articles/PMC10577930/
- Mol* MIT i RDKit BSD u popisu ovisnosti i licenci: https://www.drybench.com/technical/dependencies-and-licences
- MLflow, DVC i Great Expectations Apache 2.0: https://glorytecks.in/blog/mlops-tools-landscape-2026-what-to-learn
