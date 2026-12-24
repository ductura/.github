# Tehnički i prirodoslovni radovi: sve stavke

Prilog planu [PLAN-REPRODUKCIJA-I-EDITOR.md](../PLAN-REPRODUKCIJA-I-EDITOR.md). Stanje koda: `main` 24. 12. 2026. (WEB `5d6513013`, SRV `72afb3421`), utvrđeno čitanjem koda, bez pokretanja aplikacije.

„Srv”: treba promjena poslužitelja. „Krit.”: dira prijavu, prava, bazu, zapis ili predaju, pa treba neovisni pregled. „Uključuje”: ideje iz drugih popisa koje su ovdje spojene; prije izvedbe pročitati i njihov izvorni tekst u `registar.jsonl`. Redoslijed je preporuka: prvo ono što je već djelomično napravljeno. Obvezne su samo ovisnosti.

## T1 · Mjerenja, pokusi, podaci i zahtjevi

**Što se dobije:** Tehnički i prirodoslovni radovi dobivaju statistiku, mjerenja s nesigurnošću, planove pokusa i zahtjeve.

**Gotovo kad:** Izračuni se slažu s neovisnim primjerima iz struke; sve je pomoć, ne ovjereni projekt.

Ukupno 97: ima 0, dio 6, nema 91, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | ED-POB-61 | Iz bilježnice Jupyter uvoze se i slike i tablice rezultata | dio | da | da | ED-POB-35 | Uvozi se samo tekstni izlaz. |  |
| 2 | TEH-13 | Lanac koraka proračuna: formula, jedinica, objašnjenje i norma | dio | da |  |  | koraci postoje samo kao formula; nema objašnjenja i norme po koraku |  |
| 3 | TEH-70 | Tablica statističkog rezultata s modelom, uzorkom i pretpostavkama | dio | da |  |  | APA tablice za opisne, učestalosti i korelaciju; nema modela, intervala i pretpostavki |  |
| 4 | TEH-79 | Sirovi podaci ostaju nepromijenjeni, a svaka obrada je zapisan korak | dio | da | da |  | prilog ima otisak i verzije opisa; nema zapisa koraka obrade; isto traži GR-92 | GR-92, GR-93 |
| 5 | TEH-90 | Paket skupa podataka s opisom, licencom, podrijetlom i uvjetima pristupa | dio | da |  |  | prilog ima autore, licencu i opis; nema paketa i uvjeta pristupa; identifikator se ne izmišlja | V14, EF-270, EF-272, EF-292 |
| 6 | V23 | Snimka intervjua postaje tekst na vlastitom uređaju | dio | da | da |  | U pomoćniku je transkripcija označena kao uskoro; lokalne nema. Privatnost ispitanika. |  |
| 7 | EF-140 | Broj u tekstu vezan uz podatak i vidi se kako je izračunan | nema | da |  |  | Uključuje V4. Srodno ED-POB-165 (brojke koje se ne slažu). | V4 |
| 8 | TEH-14 | Vrijednost iz ranijeg koraka povezana s kasnijim, promjena traži provjeru | nema | da |  |  | povezati s TEH-169 |  |
| 9 | TEH-15 | Provjera graničnog stanja usporedbom, zaključak piše student | nema | da |  |  | u obliku: sustav samo prikaže usporedbu |  |
| 10 | TEH-17 | Tablica pokazuje koliko se rezultat mijenja kad se promijeni ulaz | nema | da |  |  |  |  |
| 11 | TEH-40 | Stupcu se zadaju vrsta i jedinica, a broj izvan raspona traži provjeru | nema | da |  |  |  |  |
| 12 | TEH-64 | Fazorski dijagram vezan uz kompleksne vrijednosti iz formule | nema | da |  |  |  |  |
| 13 | TEH-71 | Geodetske tablice nivelmana i poligonskog vlaka s računom zatvaranja | nema | da |  |  |  |  |
| 14 | TEH-75 | Brojanje prometa i profili ceste s kotama i mjerilom | nema | da |  |  |  |  |
| 15 | TEH-76 | Hidrogram i krivulja oborina s izvorom i razdobljem podataka | nema | da |  |  |  |  |
| 16 | TEH-77 | Termodinamički dijagrami s točkama stanja i izvorom svojstava | nema | da |  |  | CoolProp je MIT |  |
| 17 | TEH-80 | Uz uvoz s instrumenta upisani instrument, postavke i verzija programa | nema | da |  |  | serijski broj i mjesto samo uz pravila privatnosti |  |
| 18 | TEH-81 | Zapis o umjeravanju instrumenta uz mjerenje, s upozorenjem na istekli rok | nema | da |  |  |  |  |
| 19 | TEH-84 | Opis stupaca tablice: značenje, jedinica, dopuštene vrijednosti, tko je prikupio | nema | da |  |  |  |  |
| 20 | TEH-85 | Isključena vrijednost ima razlog i vidi se rezultat s njom i bez nje | nema | da |  |  | statistika odbija ćeliju s greškom, ali nema isključivanja s razlogom |  |
| 21 | TEH-86 | Vremenski niz sa zonom i prazninama, bez lažnog skoka pri pomaku sata | nema | da |  |  |  |  |
| 22 | TEH-92 | Konstante i svojstva materijala s izvorom; bez izvora traži provjeru | nema | da |  |  |  |  |
| 23 | TEH-96 | Simulirani podaci su označeni i ne miješaju se s mjerenjima bez oznake | nema | da |  |  |  |  |
| 24 | TEH-114 | Elementi iz kolegija prenose se u završni rad s poviješću i oznakom ranijeg zadatka | nema | da | da |  | povezano s ED-NOV-05 |  |
| 25 | TEH-123 | Troškovnik s količinama, cijenama, izvorom cijene i odvojenim PDV-om | nema | da |  |  | može na postojećoj proračunskoj tablici |  |
| 26 | TEH-154 | Medicinske slike samo bez osobnih podataka, uz provjeru teksta na slici | nema | da | da |  | traži pravnu osnovu i pristanak |  |
| 27 | TEH-160 | Neovisna provjera jednostavnog računa s nastavnikovom tolerancijom, kao pitanje | nema | da |  |  | bez ocjene; PyNite je MIT |  |
| 28 | TEH-162 | Provjera kvalitete podataka: dupli reci, nemoguće vrijednosti, skokovi kao pitanje | nema | da |  |  | statistički obrasci ne služe kao dokaz izmišljanja |  |
| 29 | TEH-169 | Veze među ulazima, računima, tablicama i crtežima: promjena pokazuje što provjeriti | nema | da |  |  |  | EF-124 |
| 30 | TEH-170 | Zahtjev za promjenu s razlogom, pogođenim dijelovima i odobrenjem mentora | nema | da | da |  |  |  |
| 31 | TEH-177 | Primopredaja projekta sljedećem studentu ili laboratoriju s popisom | nema | da | da |  |  |  |
| 32 | TEH-178 | Procjena ugljičnog otiska s izvorom faktora i nesigurnošću | nema | da |  |  | nije službeni izračun |  |
| 33 | TEH-179 | Trošak kroz životni vijek s pretpostavkama i osjetljivošću | nema | da |  |  |  |  |
| 34 | TEH-185 | Gantogram s ovisnostima i kritičnim putem | nema | da |  |  |  |  |
| 35 | TEH-186 | Mrežni graf s odabranim putem i tablicom veza | nema | da |  |  |  |  |
| 36 | TEH-187 | Konture iz mreže podataka s označenim područjem izvan mjerenja | nema | da |  |  |  |  |
| 37 | TEH-188 | Spektar s vrhovima i zapisanom obradom signala | nema | da |  |  |  |  |
| 38 | TEH-189 | Biološke sekvence i poravnanje kao prilog s prikazom | nema | da |  |  | bez dijagnoze i tumačenja |  |
| 39 | TEH-190 | Mohrova kružnica s koracima konstrukcije | nema | da |  |  |  |  |
| 40 | TEH-191 | Bodeov i Nyquistov dijagram iz prijenosne funkcije | nema | da |  |  |  |  |
| 41 | TEH-192 | Smithov dijagram s točkom impedancije | nema | da |  |  |  |  |
| 42 | TEH-193 | Psihrometrijski dijagram s točkama stanja zraka | nema | da |  |  |  |  |
| 43 | TEH-194 | Krivulja naprezanja i deformacije s odabranim rasponom | nema | da |  |  |  |  |
| 44 | TEH-195 | Dijagram toka energije i materijala s provjerom zbroja | nema | da |  |  | gubici se prikazuju kao zaseban tok |  |
| 45 | TEH-196 | Vremenski dijagram digitalnih signala iz tekstualnog zapisa | nema | da |  |  |  |  |
| 46 | TEH-197 | Plan analize zaključan s vremenom prije mjerenja, odstupanja s razlogom | nema | da | da |  |  | EF-125 |
| 47 | TEH-198 | Protokol rada s verzijom koju je mentor odobrio i zapisom odstupanja | nema | da | da |  |  |  |
| 48 | TEH-199 | Zahtjevi s identifikatorom i mjerljivim kriterijem | nema | da |  |  |  |  |
| 49 | TEH-200 | Tablica sljedivosti: koji zahtjev pokriva koji element i dokaz | nema | da |  |  |  |  |
| 50 | TEH-201 | Plan provjere po zahtjevu: pregled, analiza, demonstracija ili test | nema | da |  |  |  |  |
| 51 | TEH-202 | Zapis testa vezan uz zahtjev, neuspjeli ostaje u povijesti | nema | da |  |  |  |  |
| 52 | TEH-203 | Plan pokusa s faktorima i slučajnim redoslijedom prije mjerenja | nema | da |  |  |  |  |
| 53 | TEH-204 | Obrazloženje veličine uzorka prije prikupljanja | nema | da |  |  |  |  |
| 54 | TEH-205 | Plan uzorkovanja za teren i ankete | nema | da |  |  | postoje upitnici, ali bez plana uzorka |  |
| 55 | TEH-206 | Tok uzorka: uključeni, isključeni i analizirani s razlozima | nema | da |  |  | dijagram daje i ED-POB-144/156 |  |
| 56 | TEH-207 | Skrivene oznake skupina do zaključavanja plana analize | nema | da | da |  | u sučelju ne koristiti riječ „skriveno” |  |
| 57 | TEH-208 | Zapis neuspjelih pokušaja i negativnih rezultata | nema | da |  |  |  |  |
| 58 | TEH-209 | Tablica odluke među rješenjima s težinama i razlogom odbijanja | nema | da |  |  |  |  |
| 59 | TEH-210 | Analiza načina otkazivanja proizvoda s mjerama | nema | da |  |  | u obliku: bez riječi „rizik” i „vjerojatnost” u sučelju (rječnik); nazivati „učestalost”, „mjera” |  |
| 60 | TEH-211 | Popis mogućih poteškoća projekta s okidačem, rezervom i vlasnikom | nema | da |  |  | u obliku: naziv bez riječi „rizik” i „vjerojatnost” (PRODUCT §5 rječnik); tražiti Danielovu iznimku za stručni pojam |  |
| 61 | TEH-212 | Popis pretpostavki i ograničenja rada s ovisnim dijelovima | nema | da |  |  |  |  |
| 62 | TEH-213 | Kontrolne probe u seriji mjerenja; pala serija ide mentoru na odluku | nema | da |  |  |  |  |
| 63 | TEH-214 | Provjera kalibracijske krivulje s granicama otkrivanja | nema | da |  |  |  |  |
| 64 | TEH-215 | Praćenje uzorka od uzimanja do zbrinjavanja s oznakom za skeniranje | nema | da | da |  |  |  |
| 65 | TEH-216 | Postupak na klupi potvrđuje se korak po korak uz vrijeme i fotografije | nema | da |  |  | u obliku: vrijeme zapisa kao činjenica, bez oznake i bez presude |  |
| 66 | TEH-217 | Kemijska sigurnost uz postupak: listovi, oznake opasnosti i zbrinjavanje | nema | da |  |  | ne zamjenjuje odgovornu osobu |  |
| 67 | TEH-218 | Provjera mjeri li mjerni sustav dovoljno dobro | nema | da |  |  |  |  |
| 68 | TEH-219 | Zbroj tolerancija sklopa s doprinosom svake kote | nema | da |  |  |  |  |
| 69 | TEH-220 | Simulacija nesigurnosti slučajnim brojevima sa zapisanim postavkama | nema | da |  |  |  |  |
| 70 | TEH-221 | Provjera smije li se vjerovati trendu na tim podacima | nema | da |  |  |  |  |
| 71 | TEH-222 | Ocjena modela razvrstavanja: matrica zabune, osjetljivost, prag | nema | da |  |  | u sučelju riječ „vjerojatnost” zabranjena (rječnik): nazvati „slaganje procjena s ishodom” |  |
| 72 | TEH-223 | Provjera jesu li se podaci za učenje i provjeru modela pomiješali | nema | da |  |  | pitanje studentu i mentoru, bez presude |  |
| 73 | TEH-224 | List o skupu podataka: svrha, prikupljanje, pristanak i uporaba | nema | da |  |  |  |  |
| 74 | TEH-225 | Kartica modela strojnog učenja s namjenom i ograničenjima | nema | da |  |  |  |  |
| 75 | TEH-226 | Popis svih pokretanja pokusa strojnog učenja, ne samo najboljeg | nema | da |  |  |  |  |
| 76 | TEH-227 | Analiza satelitske snimke s provjerom na terenu | nema | da |  |  |  |  |
| 77 | TEH-228 | Pregled oštećenja na fotografiji i planu s praćenjem kroz vrijeme | nema | da |  |  |  |  |
| 78 | TEH-229 | Usporedba komponenti sa zahtjevom i podatkovnim listom | nema | da |  |  |  |  |
| 79 | TEH-230 | Popis spojeva sustava s vlasnicima i pogođenim elementima | nema | da |  |  |  |  |
| 80 | TEH-231 | Zapis odluke o arhitekturi s razlozima i zamjenama | nema | da |  |  |  |  |
| 81 | TEH-232 | Opis programskog sučelja s primjerima i verzijama, bez tajni | nema | da | da |  | tajne i lozinke se ne smiju unijeti |  |
| 82 | TEH-233 | Model prijetnji sustava s mjerama i testovima | nema | da |  |  | riječ „rizik” ne koristiti u sučelju |  |
| 83 | TEH-234 | Dokumentacija sukladnosti proizvoda za nastavu, bez oznake i certifikata | nema | da |  |  |  |  |
| 84 | TEH-235 | Plan sigurnosti hrane s kritičnim točkama i mjerama | nema | da |  |  |  |  |
| 85 | TEH-236 | Slojevi građevnog elementa s prolazom topline i upozorenjima | nema | da |  |  |  |  |
| 86 | TEH-238 | Radna točka pumpe ili ventilatora na istom grafu | nema | da |  |  |  |  |
| 87 | TEH-239 | Zamor materijala prikazom krivulje i zbrojem oštećenja | nema | da |  |  | nastavna procjena, ne dokaz sigurnosti |  |
| 88 | TEH-240 | Linearno programiranje s prikazom dopuštenog područja i optimuma | nema | da |  |  | ako se koristi GLPK, to je GPL; napisati vlastito ili uzeti permisivno rješenje |  |
| 89 | TEH-241 | Ostvarena vrijednost projekta: plan, ostvareno i trošak | nema | da |  |  |  |  |
| 90 | TEH-242 | Ispitivanje uporabljivosti sa zadacima i nalazima | nema | da |  |  | vrijeme sudionika studentovog ispitivanja nije mjerenje studentovog pisanja |  |
| 91 | TEH-253 | Strojna oznaka jedinice uz hrvatski zapis, za razmjenu | nema | da |  |  |  |  |
| 92 | TEH-258 | Zapis kako citirati vlastiti kod i podatke iz rada | nema | da |  |  |  |  |
| 93 | TEH-259 | Popis korištenih biblioteka i licenci uz kod, s upozorenjem na copyleft | nema | da |  |  |  |  |
| 94 | GR-94 | Osjetljiv materijal ispitanika anonimizira se prije nego uđe u zajednički rad | nema | da | da |  |  |  |
| 95 | GR-133 | Laboratorijski dnevnik grupe: tko je mjerio, tko provjerio, i neuspjeli pokusi ostaju | nema | da | da |  |  |  |
| 96 | OC-352 | Podaci i kod uz rad imaju pohranu i trajni identifikator | nema | da | da |  | uz TEH-90 |  |
| 97 | V20 | Radovi s podacima postaju zadaci za sljedeću generaciju | nema | da | da |  | Uvjet: pristanak autora i anonimizacija. |  |

## T2 · Nacrti, sheme i modeli

**Što se dobije:** Nacrti, karte, sheme i 3D modeli žive uz rad, s verzijama i komentarom na točku.

**Gotovo kad:** Komentar i verzija ostaju na mjestu; biblioteke imaju dopuštenu licencu.

Ukupno 36: ima 1, dio 4, nema 31, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | ED-POB-149 | Crtež iz kartice Crteži umeće se u rad u mjerilu sa sastavnicom | dio | da |  | ED-POB-143, ED-POB-142 | Crteži se prilažu uz rad; nema umetanja u tekst, mjerila ni „Osvježi”. |  |
| 2 | TEH-28 | Vektorski nacrt očišćen na poslužitelju i oštar pri uvećanju | dio | da | da |  | čišćenje postoji; u pregledniku se prikazuje samo obična slika, pa oštrine pri uvećanju nema |  |
| 3 | TEH-36 | Uz nacrt piše kojim je programom rađen, je li vlastit ili preuzet i kada izvezen | dio | da |  |  | postoje naziv, bilješka o izmjeni i povijest; nema programa, podrijetla i datuma izvoza |  |
| 4 | TEH-116 | Popis listova i revizija crteža sa statusom | dio | da |  |  | popis crteža i verzija postoji; nema listova ni statusa |  |
| 5 | ED-POB-152 | Shema sklopa sa simbolima i vrijednostima | nema |  |  | ED-POB-144 |  | TEH-63 |
| 6 | TEH-24 | Gotovi tehnički simboli struke: oslonci, zglobovi, opterećenja, kote | nema |  |  |  |  |  |
| 7 | TEH-25 | Kota je vezana uz oblik, a nevezana je posebno označena | nema |  |  |  |  |  |
| 8 | TEH-26 | Slojevi crteža: oblik, kote, oznake, pomoćne linije | nema |  |  |  |  | EF-142 |
| 9 | TEH-30 | Usporedba dviju verzija nacrta preklapanjem i klizačem | nema |  |  |  | povijest verzija i pojedinačni prikaz postoje |  |
| 10 | TEH-23 | Crtanje sheme povlačenjem točaka, svaka promjena ostaje kao verzija | nema | da | da |  |  | EF-40 |
| 11 | TEH-29 | Mentor komentira točno određenu točku nacrta | nema | da | da |  |  |  |
| 12 | TEH-31 | Vidi se koja verzija nacrta ide uz koju verziju teksta | nema | da | da |  |  |  |
| 13 | TEH-34 | Bilješke preko nacrta kao zaseban sloj s autorom, izvornik netaknut | nema | da | da |  |  |  |
| 14 | TEH-47 | Dijagram unutarnjih sila s pravilima predznaka, ne kao obični grafikon | nema | da |  |  |  |  |
| 15 | TEH-65 | Strojarski simboli na crtežu: tolerancije, hrapavost, zavari, navoji | nema | da |  |  |  |  |
| 16 | TEH-66 | Sastavnica dijelova povezana s oznakama na crtežu i modelu | nema | da |  |  |  |  |
| 17 | TEH-72 | Karta s slojevima, legendom, sjeverom i mjerilom u hrvatskom koordinatnom sustavu | nema | da |  |  | podloge samo uz dopuštenu licencu i pripis |  |
| 18 | TEH-73 | Geološki stup i zapis bušotine po dubini | nema | da |  |  |  |  |
| 19 | TEH-74 | Popis prostorija s površinama povezan s oznakama na tlocrtu | nema | da |  |  |  |  |
| 20 | TEH-115 | Sastavnica crteža popunjava se sama iz podataka rada | nema | da |  |  | srodno ED-POB-149 |  |
| 21 | TEH-118 | Duboko uvećanje velikog nacrta koje na mobitelu učitava samo vidljivi dio | nema | da |  |  |  |  |
| 22 | TEH-119 | Pregled 3D modela s presjekom i komentarom na točku | nema | da | da |  | three.js je MIT |  |
| 23 | TEH-120 | Pregled oblaka točaka s približnim mjerenjem | nema | da |  |  | trošak pohrane izmjeriti prije obećanja |  |
| 24 | TEH-122 | Poravnavanje slike karte kontrolnim točkama s prikazom pogreške | nema | da |  |  |  |  |
| 25 | TEH-124 | Količina iz crteža vezana uz stavku, promjena traži potvrdu | nema | da |  |  |  |  |
| 26 | TEH-125 | Procesna shema s popisom opreme koji nastaje sam | nema | da |  |  |  |  |
| 27 | TEH-126 | Plan evakuacije sa simbolima, označen kao studentski prijedlog | nema | da |  |  |  |  |
| 28 | TEH-127 | Slike sjene s mjestom, datumom i satom te navedenim programom | nema | da |  |  |  |  |
| 29 | TEH-128 | Profil terena i presjeci iz točaka visine s označenim pretjerivanjem mjerila | nema | da |  |  |  |  |
| 30 | TEH-129 | Mreža osi na tlocrtu s vezama na presjeke i detalje | nema | da |  |  |  |  |
| 31 | TEH-130 | Detalj spoja kao zaseban list povezan s mjestom na crtežu | nema | da |  |  |  |  |
| 32 | TEH-132 | Oznake promjena na crtežu vezane uz opis i verziju | nema | da | da |  |  |  |
| 33 | TEH-237 | Dijagram sila na tijelu povezan s jednadžbama ravnoteže | nema | da |  |  |  |  |
| 34 | TEH-255 | Provjera ograničenja lokacije preklapanjem slojeva, kao upozorenje | nema | da |  |  | nije dozvola |  |
| 35 | GR-138 | Verzije skica i modela s kritikom vezanom uz verziju i odgovorom grupe | nema | da |  |  | spaja se s OC-165 po sadržaju |  |
| 36 | TEH-32 | CAD datoteke kao prilog s verzijama i slikom za prikaz | ima | da |  |  | biblioteka za čitanje DWG (LibreDWG) je GPL i ne ugrađuje se | TEH-121 |
