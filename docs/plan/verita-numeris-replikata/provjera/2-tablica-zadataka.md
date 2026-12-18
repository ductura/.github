# Izvještaj: Razrada_zadataka.xlsx naspram Plana za orkestratora

Datoteka: `Razrada_zadataka.xlsx` (v1, priložena datoteka). Pročitano openpyxl-om (formule i izračunate vrijednosti). Sve 5 radnih listova su vidljivi, nema skrivenih listova, stupaca ni redaka, nema komentara ćelija, nema imenovanih raspona. Datoteka nije mijenjana.

## A. Listovi

| List | Svrha | Stupci | Redova podataka |
|---|---|---|---|
| Pregled | Sažetak po cjelinama (broj stavki, zbroj dana od/do), prvi korak, provjera raspona, upute | A Red, B Cjelina, C Stavke, D Donja, E Gornja, F Što je cilj, G Uvjet ili ograničenje | 5 cjelina (r5–9) + redak "Puna razrada" (r10) + "Prvi korak" (r12) + "Provjera raspona" (r13) + 4 retka uputa (r16–19) + napomena r21 |
| Stavke | Glavni popis zadataka, redoslijed i ovisnosti | A Oznaka, B Cjelina, C Predloženi naslov, D Područje, E Dana od, F Dana do, G Ovisi o, H Trag u Linearu, I Predložena uloga | 27 zadataka (r5–31), r32 SUBTOTAL(109) zbroj |
| Prihvat | Kriteriji prihvata po zadatku | A Oznaka, B Cjelina, C Stavka, D Opseg, E Što se mora pokazati, F Kontrolni primjer ili granica | 27 |
| Preklapanja | Postojeći Linear zadaci (očitanje 12. 12. 2026.) i preporučeni postupak | A Linear, B Projekt, C Očitano (status), D Naslov, E Preporučeni postupak, F Oznake razrade | 11 (DAN-18, 406, 459, 441, 1579, 1589, 1590, 1591, 1524, 1540, 1558) |
| Anketa | Radni primjer "ista anketa, dva nazivnika" (10 izmišljenih redaka) s formulama | A Redak, B Odgovor, D Mjera, E Trenutačno, F Početno, G Razlika | 10 redaka unosa + 7 mjera |

Formule i mehanizmi:
- Pregled C5:C9 `COUNTIF(Stavke!$B$5:$B$31,B)`, D/E `SUMIF` po stupcima E/F; C10:E10 `SUM`. D12/E12 = SUMIF(Odluke) + SUMIF(oznaka "V01"). C12 (=4) je upisana konstanta, ne formula. C13 provjera: COUNT(Stavke!E5:F31)<>54, min<0 ili od>do daje poruku; trenutno "Rasponi su usklađeni".
- Stavke: validacija podataka E5:F31 = cijeli broj >= 0 (bez gornje granice); uvjetno oblikovanje E5:F31 (`OR($E5>$F5,$E5<0,COUNT($E5:$F5)<>2)`); autofilter A4:I31; plave ćelije E:F su ulazi. A1 "Radne stavke / 27" je tvrdi tekst.
- Anketa: lista Da/Ne/Bez odgovora u B5:B14; E5 `ROWS`, E6/E7 `COUNTIF`, E8=E6+E7, E9=E5-E8, E10 `IF(E8=0,"Nedefinirano",E6/E8)`=0,75, E11=E6/E5=0,6, G10/G11 razlika u postotnim bodovima (=0); A17 formula daje poruku "Tvrdnja odstupa od udjela među valjanim odgovorima..." (točno, 75 % naspram 60 %). Tvrdnje u tekstu (5/8 = 62,5 %, razlika 15 p. b.) računski su točne. Nema grešaka u formulama (#REF, #DIV/0 i sl.). E11 `=E6/E5` bi pao na #DIV/0 samo ako se obrišu redci (ne pada, ROWS je konstantno 10).
- Nema stupaca za rizik, fazu, procjenu "najvjerojatnije" ni status. Pregled A2 kaže: status se vodi u Linearu.

## B. Svi zadaci (Stavke + Prihvat)

Napomena: razina rizika i faza kao polja ne postoje ni u xlsx ni u planu (ni kod stavke). "Faza" se može samo izvesti iz modula/redoslijeda (Odluke, Verita, Numeris, Replikata, Odluka o širenju). Uloga = "Predložena uloga" (funkcionalno područje, ne osoba). "Projekt" = stupac Područje.

| Oznaka | Naslov | Cjelina | Područje (projekt) | Dana od–do | Ovisi o | Linear | Uloga |
|---|---|---|---|---|---|---|---|
| Z01 | Razgraničiti postojeće zadatke i nove potrebe | Odluke | Ductus | 1–2 | — | DAN-1579, DAN-1591 | Analiza proizvoda |
| Z02 | Ograničiti zajedničku uporabu Lektine logike | Odluke | Ductus | 1–2 | Z01 | DAN-1591, DAN-1579 | Arhitektura i vlasnik |
| Z03 | Dogovoriti što pojedini nalaz dokazuje | Odluke | Ductus | 2–3 | Z01 | DAN-1579 | Domena i privatnost |
| V01 | Dokazati kako se klijent i poslužitelj sporazumijevaju | Verita | Ductura WEB + SRV | 2–4 | Z02, Z03 | DAN-406, DAN-1590 | Integracija i QA |
| V02 | Dogovoriti jedan način čitanja rezultata | Verita | Ductura WEB + SRV | 2–4 | V01 | DAN-406, DAN-1590 | API i sučelje |
| V03 | Odvojiti identifikator od bibliografskih polja | Verita | Lekta | 2–4 | Z03 | DAN-18 | Bibliografska pravila |
| V04 | Razlikovati povlačenje, izostanak zapisa i prekid | Verita | Lekta i Ductura zasebno | 2–3 | V02, V03 | DAN-18, DAN-1590 | Domena i QA |
| V05 | Provjeriti mjesto doslovnog navoda u izvoru | Verita | Ductura WEB | 3–5 | Z02, Z03 | DAN-441, DAN-1589 | Obrada izvora |
| V06 | Prikazati razlikovna polja uz bibliografiju u Lekti | Verita | Lekta | 2–4 | V03, V04 | DAN-18 | Sučelje |
| V07 | Prikazati provjeru uz izvor u Ducturi | Verita | Ductura WEB | 2–4 | V04, V05 | DAN-459, DAN-441, DAN-1590 | Sučelje |
| V08 | Provjeriti obje aplikacije na istom skupu primjera | Verita | Oba projekta | 2–4 | V06, V07 | DAN-18, DAN-441, DAN-1590 | Neovisna provjera |
| N01 | Utvrditi granice analize V15 | Numeris | Ductura SRV | 1–2 | Z03 | DAN-1524 | Domena i QA |
| N02 | Povezati broj s određenim rezultatom | Numeris | Ductura WEB | 3–5 | N01 | DAN-1524 | Editor i domena |
| N03 | Provjeriti nazivnik, jedinicu i zaokruživanje | Numeris | Ductura | 2–4 | N01 | DAN-1524 | Numerička pravila |
| N04 | Pokazati račun i razliku na mjestu tvrdnje | Numeris | Ductura WEB | 2–4 | N02, N03 | DAN-1524 | Sučelje |
| N05 | Označiti zastarjele rezultate nakon izmjene | Numeris | Ductura WEB | 2–4 | N04 | DAN-1524 | Stanje dokumenta |
| N06 | Proširiti pokriće na sredinu i korelaciju | Numeris | Ductura | 3–5 | N05 | DAN-1524 | Statistika i sučelje |
| N07 | Provesti neovisnu brojčanu provjeru | Numeris | Ductura | 2–4 | N05, N06 | DAN-1524 | Neovisna provjera |
| R01 | Definirati zapis za ponavljanje analize | Replikata | Ductus | 2–3 | N01, Z03 | DAN-1524, DAN-1540, DAN-1558 | Arhitektura i privatnost |
| R02 | Pripremiti lokalni opis i ponovni odabir ulaza | Replikata | Ductura WEB | 2–4 | R01, N04 | DAN-1524 | Sučelje i podaci |
| R03 | Ponoviti podržani postupak u novoj sesiji | Replikata | Ductura | 3–5 | R02, N05 | DAN-1524 | Izvršavanje i API |
| R04 | Objasniti što se promijenilo | Replikata | Ductura | 2–3 | R03 | DAN-1524 | Domena i sučelje |
| R05 | Pripremiti čitljiv sažetak za drugog istraživača | Replikata | Ductura | 2–4 | R04 | DAN-1540, DAN-1558 | Dizajn izvještaja |
| R06 | Ponoviti primjere u čistom okruženju | Replikata | Ductura | 2–4 | R05, N07 | DAN-1524 | Neovisna provjera |
| P01 | Isprobati tri cjeline na jednom radu | Odluka o širenju | Ductura | 2–4 | V08, N07, R06 | — | Proizvod i QA |
| P02 | Izmjeriti korist od svakog modula | Odluka o širenju | Proizvod | 2–4 | P01 | — | Istraživanje korisnika |
| P03 | Odlučiti što zaslužuje samostalan proizvod | Odluka o širenju | Proizvod | 1–2 | P02 | — | Vlasnik proizvoda |

### B2. Kriteriji prihvata (list Prihvat, doslovno)

| Oznaka | Opseg (Prihvat!D) | Što se mora pokazati (E) | Kontrolni primjer/granica (F) |
|---|---|---|---|
| Z01 | Usporediti zahtjeve s aktualnim odlukama, Linearom, kodom i aktivnim preuzimanjima. Za svaku stavku zapisati izvor, što pokriva i koja razlika ostaje. | Za svaku razliku postoji postojeći zadatak ili obrazložen prijedlog. Ne udvostručuju se već obuhvaćeni R1, R2 ili V15. | Isti opis pod drugim nazivom ne prolazi kao novi zadatak. Potvrditi uvjete F4, Q-11 i opseg pilota. |
| Z02 | Za postojeću odluku o arhitekturi popisati koje su funkcije, licenca, izdavanje, verzija i odgovornost obuhvaćeni. Razlikovati postojeći izvadak od nove distribucije. | Zabilježena su dva puta, nastavak s utvrđenom verzijom te moguće izdvajanje nakon odluke. Poznato je tko mijenja izvornik i kako se utvrđuje odstupanje. | Bez odluke o novoj distribuciji ostaje postojeća granica. Nema novog repozitorija ni objave paketa. |
| Z03 | Sastaviti primjere rezultata za jednu referencu, broj i pokretanje. Za svaki definirati svrhu, minimalni ulaz, inačicu, obuhvat, vidljivost, prestanak valjanosti i ponovni izračun. | Tri primjera razdvajaju nesklad, nedostatak podataka i tehnički prekid. Niti jedan ne mijenja dokument, prava, predaju ili ocjenu. | Kad nedostaje izvor ili je dozvola nepoznata, rezultat ostaje neprovjeren. Nema zbirne ocjene osobe. |
| V01 | Pratiti stvarnog pozivatelja. Kroz klijentski adapter i stvarni lokalni HTTP sloj provesti dohvat DOI-ja, traženje bez DOI-ja i dopunu zapisa. Zamijeniti samo vanjski Crossref sintetičkim odgovorima. | Dokazati aktivnu putanju ili zapisati da nije spojena. HTTP 200 s verdict=not-found ostaje bez pogotka, candidate=null ostaje bez dopune, a dokazano povlačenje ne nestaje. | 403, 422, 429, 503 i otkazivanje nikad ne postaju potvrda. Ako pozivatelja nema, nema dokaza o produkcijskoj pogrešci. |
| V02 | Ako V01 dokaže razliku, koristiti strukturirana polja reference i čitati tipizirani ishod poslužitelja. Ne pretvarati spojeni tekst upita natrag u autora i naslov. Ukloniti potrebu za dvostrukim tumačenjem. | Isti scenariji prolaze na lokalnom sučelju i API-ju. Evidentirati odstupanja od izvornog Lektina toka. Ako su već usklađeni, preskočiti zahvat i zadržati test. | Nema izravnog poziva Crossrefu iz Ducturina preglednika. Nepoznat oblik odgovora se odbija. Bez promjene sigurnosnih ograničenja. |
| V03 | Nad sintetičkom snimkom zasebno usporediti DOI, naslov, autorski niz, godinu i izdanje. Sačuvati izvornu i normaliziranu vrijednost za prikaz razlike. Ne mijenjati popravljanje dokumenta. | Postojeći DOI s drugim naslovom ne potvrđuje cijeli navod. Različite godine mrežnog i tiskanog izdanja idu na uvid dok se ne utvrdi izdanje. | Č i ć se ne stapaju. Više podjednakih kandidata, nepotpun autor ili drugačiji DOI ne dobivaju potvrdu identiteta. |
| V04 | Provjeriti usklađenost postojećih ishoda na istim primjerima. Odvojiti povlačenje, djelomično povlačenje, izraz zabrinutosti i običan ispravak. Prikazati izvor i vrijeme provjere. | Samo pouzdano povezanoj referenci pridružuje se obavijest. Razlog ručne provjere vidljiv je za domaći rad bez pogotka i nedostupan katalog. | Bez obavijesti ne piše da rad sigurno nije povučen. Stari nalaz ne prelazi na uređeni navod. Zasebna izmjena samo u projektu u kojem nedostatak postoji. |
| V05 | Usporediti ugovor R2 s postojećim judgeQuote i checkQuote. Razlikovati stranicu PDF-a, tiskanu oznaku, isječak i korisničku bilješku. Navesti koje su stranice bile čitljive i pregledane. | Izvorni tekst daje točno mjesto. Pogrešna stranica pokazuje opaženu razliku. Slične riječi i bilješka nisu potvrda navoda u izvorniku. | Sken bez teksta, tekst na dvije stranice izvan podržanog opsega i nepotpuna pretraga ne daju konačnu negativnu tvrdnju. Sačuvati brojke, negacije i znak minus. |
| V06 | U postojećem prikazu izvora prikazati usporedbu polje po polje. Mrežna provjera ostaje odvojena od lokalne i pokreće je korisnik. Uz rezultat dati korak kojim se može razjasniti razlika. | U korisničkoj provjeri moguće je pronaći sporni naslov bez prelaska u novi program. DOCX, rečenice i popis literature ostaju neizmijenjeni. | Bez odluke korisnika nijedan podatak ne izlazi s uređaja. Nedostupna mreža ne prekida lokalni pregled oblika. |
| V07 | U postojećoj literaturi pokazati katalog, dostupna polja, vezu s navodom i pregled dokaza. Za zajednički sadržaj koristiti dopušteni postupak sinkronizacije i provjeru verzije. | Student može do mjesta provjere i ponoviti je nakon promjene. Ako usluga nije dopuštena, vidljiva je lokalna provjera s točnim ograničenjem. | Ishod iz stare revizije ne prikazuje se na novoj. Nema nove vidljivosti nastavniku, promjene predaje ili ručnog prepisivanja Lektina izvornika. |
| V08 | Sastaviti najmanje 60 sintetičkih slučajeva, po 10 za identitet, različita polja, više kandidata, obavijesti, prekide i doslovne navode. Za nepodržani slučaj unaprijed označiti granicu. | U primjenjivom presjeku rezultate usporediti s neovisno označenim očekivanjima. Zapisati pokrivenost po vrsti, svako odstupanje i trajanje. | Nula lažnih potvrda na zaključanom skupu. Zasebno izvijestiti koliko je primjera ostalo neprovjereno. Nema tvrdnje o općoj točnosti. |
| N01 | Iz aktualnog kataloga i testnih vektora provjeriti frekvencije, opisnu statistiku i korelaciju. Za prvi dokaz odabrati samo frekvencije i označiti verziju algoritma. | Na primjeru 10 redaka dokazati 8 odgovora, 2 praznine i 6 odgovora Da. Dokumentirati ograničenja podataka i ponašanje isključene usluge. | Nepostojeća verzija dobiva odbijanje. Isključena analiza ostaje nedostupna, bez samostalnog uključivanja ili zamjenskog izračuna. |
| N02 | Korisnik označi broj, odabere verziju analize, varijablu, kategoriju, osnovicu i jedinicu. Veza sadrži identitet mjesta u reviziji i sažetak odabranog sadržaja. Prvo radi u tekućoj sesiji. | Dva ista broja na istom odlomku mogu upućivati na dvije različite vrijednosti. Korisnik vidi točno koju je odabrao. | Preseljenje bez jednoznačnog sidra traži novo povezivanje. Ne pogađati značenje slobodne rečenice ni automatski mijenjati sadržaj. |
| N03 | Razdvojiti udio među valjanim odgovorima od udjela u svim redcima. Čitati broj, jedinicu i preciznost. Za udio koristiti brojač i nazivnik uz jedno konačno zaokruživanje. | Za 6 od 8 rezultat je 75 %, za 6 od 10 je 60 %. Za 2 od 3 na jednu decimalu prihvatiti 66,7 %. Prikazati osnovicu i broj izostavljenih redaka. | Nula u nazivniku, nepoznata jedinica i pojedinačna vrijednost skrivena u skupini ostalo ne dobivaju broj. Postotak i postotni bodovi ostaju različiti. |
| N04 | Klikom prikazati zapisanu vrijednost, izračun, varijablu, jedinicu, preciznost i izvor. Prvi opseg obuhvaća označeni broj u tekstu ili podržanoj ćeliji. | Broj 60 % povezan s valjanim odgovorima pokazuje očekivanih 75 % i razliku od 15 postotnih bodova. Odabir svih redaka objašnjava zašto 60 % može biti točno. | Ista vrijednost u drugoj ćeliji ne može preuzeti račun. Slika grafikona i slobodni Excel izrazi ostaju izvan provjere. |
| N05 | Sažetak ulaza, verziju analize, reviziju dokumenta i odabir osnovice vezati uz provjeru. Pri promjeni provjeriti samo zahvaćene veze ili zatražiti novu provjeru. | Izmjena podatka ili osnovice uklanja staru potvrdu. Zahvaćene vrijednosti mogu se ponovno provjeriti, a izvorni tekst korisnik uređuje sam. | Kasni odgovor, poništi i ponovi, zatvaranje sesije i brisanje odlomka ne vraćaju zastarjeli nalaz. Nema tihog upisa u dnevnik pisanja. |
| N06 | Nakon uspješnih frekvencija dodati aritmetičku sredinu, uzoračku standardnu devijaciju i Pearsonov r isključivo iz podržanih rezultata V15. Za svaki pokazati n i pravilo nedostajućih vrijednosti. | Za 1, 2, 3 sredina je 2, a uzoračka devijacija 1. Za dva proporcionalna rastuća niza r iznosi 1. Razlikovati uzorak od populacije. | Konstantan niz nema definiran r. Nedovoljan broj parova nije nula. Ne računati p-vrijednost ili ponderiranje bez odobrene metode. |
| N07 | Zaključati najmanje 40 primjera, po 10 za osnovice, prikaz, opisne mjere i korelacije. Očekivanja izračunati odvojeno od produkcijske funkcije. Dodati scenarije promjene revizije. | Sve podržane vrijednosti i svi namjerno nedefinirani slučajevi daju unaprijed očekivani ishod. U izvještaju je vidljiv broj nepovezanih tvrdnji. | Izmjena jednog brojila, stupca, jedinice ili para mora promijeniti nalaz kad se mijenja matematika. Provjeriti da isključenje vraća postojeći tok. |
| R01 | Opisati manifest po jednoj analizi. Odvojiti opis ulaza i otisak od samih podataka. Provjeriti postojeći prijenosni zapis samo radi razgraničenja. Zadan je zaseban lokalni opis bez redaka. | Opis ima verziju sheme, identitet i verziju analize, uređene varijable, definiciju izračuna, otiske i uvjete ponavljanja. Sadrži samo podatke potrebne za odabranu svrhu. | Bez datoteke rezultat je nedostupan za ponavljanje. Nazivi varijabli mogu biti osjetljivi. Bez dopuštenja nema izvoza ni priključivanja predaji. |
| R02 | Omogućiti izvoz samo opisa provjerene analize na izričit zahtjev. Pri ponovnom otvaranju korisnik zasebno bira dopušteni skup. Prije izvoza prikazati točan sadržaj. | Opis ne sadrži izvorne retke, PDF, citate, identifikatore osobe, putanje ili tajne. Ulaz se ponovno čita po poznatom pravilu i uspoređuje prije izračuna. | Nedostajući ulaz, promijenjen redoslijed i drugačije varijable imaju zasebno objašnjenje. Nema nevidljivog dohvaćanja izvana. |
| R03 | Koristiti postojeći dopušteni izračun V15 s potpuno istom inačicom i odabranim varijablama. Potvrditi ulaz, pozvati izračun i usporediti rezultat. Rad sa zatvorenim popisom metoda. | Nova sesija na dopuštenom lokalnom stogu bez prethodnog stanja daje isti otisak rezultata za isti ulaz. Zabilježiti razliku između provjere paketa i ponovljenog izračuna. | Bez mrežne rute ili stare verzije nema ponavljanja. Nema zamjene novijim algoritmom. Nepoznata uputa, skripta ili makro ne smiju se pokrenuti. |
| R04 | Prikazati četiri zasebne usporedbe, ulaz, verzija postupka, izlaz i tvrdnja u radu. Po potrebi ponuditi zasebnu usporedbu s drugim ulazom. | Drukčiji redoslijed redaka s istim zbrojem označava drukčiji ulaz. Isti izračun i promijenjen broj u tekstu daju dvije odvojene poruke. | Naknadno izmijenjen očekivani rezultat ne dobiva potvrdu izvornosti. Ne izjednačiti podudaranje dvaju otisaka s vjerodostojnošću istraživanja. |
| R05 | U sučelju prikazati koji je izračun izvršen i koje provjere izostaju. Za demonstraciju drugi istraživač odvojeno dobiva isti sintetički skup. Bez nove uloge ili poveznice za dijeljenje. | Čitatelj može objasniti što je ponovljeno i što tek mora pribaviti. Sažetak nastaje iz istih činjenica kao prikaz rezultata. | Zabranjena datoteka, skrivena ćelija ili neprovjerena dozvola ne ulaze u izvoz. Ne dodaje se polje u redoviti paket predaje. |
| R06 | Pripremiti 12 valjanih paketa, po 4 po metodi, te 12 namjerno izmijenjenih. Dvije čiste sesije. Usporediti ishode, preciznost i vidljivost bez pristupa privatnim radnim podacima. | Svih 12 ponovljivih slučajeva podudara se. Svih 12 kontrola dobiva očekivani razlog odstupanja ili nedostupnosti. Ponovno pokretanje je stvarno izvršeno. | Ne preuzimati očekivani rezultat kao stvarni. Datoteka s većim opsegom nego što je dopušteno ne obrađuje se djelomično pod oznakom potpunosti. |
| P01 | Na sintetičkom radu provjeriti izvor, povezanu brojku i ponavljanje. Dodati prekid Crossrefa, izmjenu podatka i ponovno otvaranje. Provjeriti postojeću predaju i povratak nakon isključenja. | Student dovršava zadatak bez nove prijave. Tri zasebna ishoda ne mogu se zloupotrijebiti kao jedna ocjena. Prekid bilo kojeg modula ne onemogućuje pisanje ili predaju. | Provjeriti drugog korisnika, drugi rad i drugu ustanovu. Bez pristupa tuđim podacima, novog dijeljenja ili izmjene zaključanog dokumenta. |
| P02 | Na odobrenoj probi sa sintetičkim predmetima predložiti šest korisnika koji zamijene redoslijed ručne i potpomognute provjere na usporedivim slučajevima. Zapisivati zbirne ishode bez sadržaja radova. | Razdvojiti vrijeme, pogreške, razumijevanje neprovjerenih tvrdnji i broj dovršenih zadataka. Uzorak služi odluci o daljnjoj probi, ne tvrdnji o tržištu. | Ako se gubi točnost ili ljudi čitaju rezultat kao presudu, izmijeniti tok i ponoviti probu. Ne kontaktirati institucije bez odobrenja. |
| P03 | Usporediti dodatni prihod i održavanje modula s vlastitom aplikacijom. Prikupiti dokaz zašto je potreban ulaz izvan Ducture ili Lekte. Ne prenositi prava nad podacima. | Za svaku cjelinu donijeti zasebnu odluku o zadržavanju, proširenju ili odvajanju, s razlozima i uvjetima ponovne procjene. | Bez potvrđenog kupca, zasebnog toka i prihvatljivog troška podrške zadržati modul. Ne otvarati novu infrastrukturu po automatizmu. |
## C. Zbrojevi (preračunato mojom skriptom iz E/F stupaca Stavke)

| Cjelina | Stavki | Od | Do | Pregled (formule) | Plan §7 |
|---|---|---|---|---|---|
| Odluke | 3 | 4 | 7 | 3 / 4 / 7 | 3 / 4–7 |
| Verita | 8 | 17 | 32 | 8 / 17 / 32 | 8 / 17–32 |
| Numeris | 7 | 15 | 28 | 7 / 15 / 28 | 7 / 15–28 |
| Replikata | 6 | 13 | 23 | 6 / 13 / 23 | 6 / 13–23 |
| Odluka o širenju | 3 | 5 | 10 | 3 / 5 / 10 | 3 / 5–10 |
| **Ukupno** | **27** | **54** | **100** | 27 / 54 / 100 | 27 / 54–100 |

- Prvi korak (Z01–Z03 + V01): 1+1+2+2 = 6 do 2+2+3+4 = 11, odnosno 6–11, što se slaže s Pregledom (D12/E12) i s planom §3 ("6–11 radnih dana"). C12 = 4 stavke točno.
- Stavke!E32/F32 (SUBTOTAL) = 54/100 slaže se; Pregled!C13 "Rasponi su usklađeni": 54 brojeva, nijedan redak od > do.
- Nema razlike između zbrojeva xlsx-a, tablice u planu i mojeg preračuna. Nema formulnih grešaka.
- Faze: nema stupca faze, pa zbroja po fazama nema. Moj izvedeni redoslijed iz plana §7 (Odluke + V01 / jedna referenca kroz tok / povezani postotak i ponavljanje / sredina i korelacija) nije kvantificiran u xlsx-u.
- Po projektu (Područje, doslovno): Ductus 4 stavke 6–10 dana (Z01–Z03, R01); Ductura WEB 6 stavki 14–26; Ductura (neodređeno WEB/SRV) 8 stavki 18–33; Ductura WEB + SRV 2 stavke 4–8; Ductura SRV 1 stavka 1–2; Lekta 2 stavke 4–8; Lekta i Ductura zasebno 1 stavka 2–3; Oba projekta 1 stavka 2–4; Proizvod (bez repozitorija) 2 stavke 3–6. Zbroj 27 / 54 / 100. Samo V03 i V06 su isključivo Lekta; Lekta je uključena u 4 stavke (V03, V04, V06, V08).
- Zbroj je zbroj osoba-dana (serijski), ne trajanje. Kritični put (najdulji lanac ovisnosti): Z01, Z03, N01, N02, N04, R02, R03, R04, R05, R06, P01, P02, P03 = **25 dana (donje) / 46 dana (gornje)** pri neograničenom paralelizmu. Kritični put ide kroz Numeris i Replikatu, ne kroz Veritu. Najduži lanac Verite: Z01, Z03 (ili Z02), V01, V02, V04, V06/V07, V08: donje 1+2+2+2+2+2+2 = 13, gornje 2+3+4+4+3+4+4 = 24 (V07 preko V05 ne produžuje: Z01-Z03-V05-V07 kraće).

## D. Neslaganja xlsx i plana

Strojna usporedba svih 27 stavki (naslov, područje, uloga, procjena, ovisnosti, Linear tragovi) naspram §9 plana: **0 razlika**. Obje strane imaju iste 27 oznaka Z01–Z03, V01–V08, N01–N07, R01–R06, P01–P03. Prihvat i kontrolni primjer (xlsx stupci E/F) slažu se s planovima "Prihvat" i "Kontrolni primjer" u §9 (provjereno uzorkom: Z01, Z03, V01, N03; strojno nisam uspoređivao sav tekst). §8 tablica plana odgovara listu Preklapanja (statusi i naslovi isti).

Sitna odstupanja unutar samih dokumenata (nisu razlika između njih):
1. DAN-1524 u Preklapanjima navodi oznake "N01–N07, R01–R06", ali u Stavke (i u planu) R05 nema DAN-1524 u tragu (R05 ima samo DAN-1540, DAN-1558). Ili dodati DAN-1524 R05 ili ispraviti na "R01–R04, R06".
2. Plan §7 sadrži rečenicu "Ovisnosti su tehnički preduvjeti, a redoslijed proizvoda preporuka"; xlsx Stavke A2 isto kaže ("Ovisnosti su uvjeti za rad"). Dosljedno.
3. xlsx sadrži dodatak koji plan nema: list Anketa (interaktivan primjer) i kontrolu raspona. Plan ima SHA-256 otiske (§5) kojih xlsx nema, a Anketa ih ne računa.
4. Plan §3 govori o "mapi toka" (karta stvarnog toka za DOI) kao koraku 2 prvog postupka; to nije zasebna radna stavka ni u planu ni u xlsx-u (vjerojatno ulazi u V01).
5. Plan §10 navodi "izvan procjene od 54–100 dana" mogućnosti nakon prve verzije (nije u xlsx-u, ispravno izvan opsega).
6. Preklapanja: DAN-1589, DAN-1590 su "nakon F4", a u korisnikovoj memoriji stoji da je 10. 12. F4 ukinut ("zadaci iz red.json odmah"); xlsx ne spominje to. Provjeriti prije planiranja redoslijeda (nije greška datoteke).

## E. Graf ovisnosti

- Svi navedeni preduvjeti postoje (nema nedefiniranih oznaka). Nema ciklusa. Redoslijed redaka je topološki (svaki preduvjet je iznad ovisnog retka). Jedini list bez nasljednika je P03 (kraj).
- Bez preduvjeta je samo Z01. Z02, Z03 ovise o Z01.
- Redundantni (tranzitivni) preduvjeti, bezopasni: V06 -> V03 (već kroz V04), N07 -> N05 (kroz N06), R01 -> Z03 (kroz N01), P01 -> N07 (kroz R06). Mogu se maknuti radi čitljivosti.
- Kritični put: vidi C (25–46 dana). Z02 nije na njemu; V01 ovisi o Z02 i Z03.
- Moguće nedostajuće ovisnosti: V05 (provjera citata u PDF-u, Ductura WEB) ne ovisi o V01/V02 pa može paralelno, što je u redu; V07 (prikaz u Ducturi) ovisi o V04 koji ovisi o V02 koji ovisi o V01 (pošteno). R03 ovisi o N05 ali ne o N03 (tranzitivno ga ima kroz N04). P01 ovisi o V08, N07, R06, a P02 o P01: P01 je jedino spojište triju lanaca pa je i prirodno usko grlo (čeka najdulji lanac, Replikata).
- Vanjske ovisnosti (odobrenja za pilot, Q-11, F4, ocjena učinka na zaštitu podataka) nisu modelirane kao zadaci ni preduvjeti; procjene ih isključuju (Pregled A21).

## F. Kritika i prijedlozi

Pretpostavka pravila "1 zadatak = 1 PR (~400 izmijenjenih redaka)" iz zajedničkih Ductura pravila. Prihvat-list sam kaže da "radna stavka može obuhvatiti više neovisnih promjena", ali nijedna stavka nije razlomljena na PR-ove.

1. Prevelike za jedan PR (po opisu opsega):
   - V01 (WEB + SRV, 2–4 d): klijentski adapter + stvarni lokalni HTTP + sintetički Crossref + tri toka + negativni slučajevi. Odvojiti: V01a mapa toka/aktivni pozivatelj (dokument), V01b integracijski test (harness s lažnim Crossrefom), V01c ispravci ako se rizik reproducira. Dva repozitorija = najmanje dva PR-a.
   - V08 (>=60 sintetičkih slučajeva, dvije aplikacije, 2–4 d) i N07 (>=40 primjera, 2–4 d), R06 (24 paketa + dvije čiste sesije): dataset-ovi nisu 400 redaka. Podijeliti na PR skupa podataka (fixture) i PR izvođača, i u svakom repozitoriju zasebno (V08 "Oba projekta").
   - V05 (3–5 d): ugovor R2, judgeQuote/checkQuote, PDF stranica vs tiskana oznaka, čitljivost i pregled stranica, negativni slučajevi. Razdvojiti mapiranje stranica od provjere navoda.
   - N02 (3–5 d, Editor i domena): odabir broja, verzija, varijabla, kategorija, osnovica, jedinica, identitet mjesta u reviziji, sažetak. Razdvojiti model veze (tip + ugovor) od UI označavanja.
   - N06 (3–5 d): tri nova pokazatelja (sredina, SD, Pearson r) + n i pravila nedostajućih + sučelje. Razdvojiti po pokazatelju ili račun/prikaz.
   - R03 (3–5 d "Izvršavanje i API", Ductura): spoj klijenta i poslužitelja bez navedenog repozitorija. Treba najmanje SRV rutu i WEB poziv zasebno.
   - 8 stavki ima područje samo "Ductura" bez WEB/SRV (N03, N06, N07, R03–R06, P01): pravilo "jedan zadatak = jedan repo" ne može se primijeniti dok se ne odredi. Dopuniti stupac Područje.
2. Nedostaju zasebni retci (izričito ih nema u xlsx-u ni u planu, osim ako su ugrađeni u "ciljane provjere"):
   - Ugovor/OpenAPI i `contracts:breaking` provjera za svaku novu SRV rutu ili promjenu oblika odgovora (V02, N01–N03, R03). Plan ima DAN-1540/1558 kao postojeće, ali nema vlastitog retka za ugovor.
   - pgTAP/RLS testovi ako ikoji modul dobije tablicu. Plan kaže "bez nove baze", pa treba retke "potvrda da nema migracije" ili, ako treba, migracija + RLS + pgTAP (kritično, neovisni pregled).
   - Zastavice/uvođenje: plan §6 traži isključenje po modulu ("povratak na dosadašnji prikaz"), ali nijedna stavka ne implementira zastavicu po modulu ni "kill switch" test (spominje se samo u P01 "povratak nakon isključenja"). Dodati stavku "zastavice po modulu + zadano isključeno" prije V06/V07/N04/R02.
   - Procjena učinka na zaštitu podataka (DPIA) i pregled privatnosti: plan §Granica prve odluke ga spominje "kada je predviđena planom", ali nema retka; Z03 pokriva samo domenu. Dodati pregled prije N02/R02 (izvoz manifesta s imenima varijabli, osjetljivo).
   - Sigurnosni pregled: nema retka. Dodan je kao X01; sadržaj i nalazi idu samo privatnim kanalom.
   - Pristupačnost (tipkovnica, čitač zaslona, uski zaslon, ne samo boja; plan §6 "Korisnički prikaz") za sve UI stavke (V06, V07, N04, N05, R04, R05): axe/e2e; nije zasebno vidljivo u Prihvatu.
   - Dokumentacija i uvođenje: ažuriranje docs/plan, ADR (Z02), korisničke upute/tekstovi (hrvatski, locales; promjena broja ključeva ide u testove), seed/e2e podaci, red.json unos. Nema retka.
   - Nema stavke za izbor katalogâ i licenca/ograničenja poziva (plan §10 "Prije toga provjeriti prava i trošak kataloga") prije V07/V08.
   - Nema izlaznog kriterija "dokaz (snimke 1440/1250/1050/400 px)" za dizajnerske stavke R05 (Dizajn izvještaja) koji u Ductura pravilima ide Design Studiju.
3. Nerealne ili nesigurne procjene:
   - Raspon je širok (npr. 1–2, 2–4: omjer 2x), a ukupno 54–100 nema "najvjerojatnije" ni razine pouzdanosti. Preporuka: dodati stupac "najvjerojatnije" i pouzdanost, PERT zbroj, te rezervu (npr. +20 %) za pregled kritičnih PR-ova i čekanja CI-a (isključena u procjeni).
   - Z02 (ADR + odluka o distribuciji) 1–2 d je razumno ako je samo dokument; V01 2–4 d podcjenjuje ako je potrebna nova ispitna infrastruktura s lažnim Crossrefom u oba repozitorija (stog, seed).
   - R03 (ponavljanje u novoj sesiji, 3–5 d) i R06 (dvije čiste sesije) osjetno zavise o lokalnom stogu i RAM-u (laptop 16 GB); nije procijenjeno.
   - P02 (6 korisnika, odobrena proba) 2–4 d ne uključuje regrutaciju i etičko odobrenje (isključeno čekanje), pa stvarno trajanje nije procjenjivo iz ovog xlsx-a.
   - 25 dana donji kritični put znači najmanje ~5 radnih tjedana s neograničenim brojem pisaca, uz ograničenje na laptopu manje.
4. Kriteriji prihvata: svaka stavka ima opseg, očekivani rezultat i granicu, ali nema (a) mjerljivih pragova za većinu UI stavki (osim V08: "nula lažnih potvrda", N01 "8/2/6", N03 postoci), (b) testne datoteke ili imena testova, (c) kriterija "tvoji testovi zeleni" i `ci-ok`, (d) kriterija prikaza/dizajna za V06, V07, N04, R05. Predlažem dodati u Prihvat stupac "Provjera (test/naredba)" i "Rizik: low/standard/critical" prema pravilima (migracije/RLS, auth, evidencija i predaja = critical; V01, R03 koji dotiču poslužitelj = standard/critical).
5. Rizik i vlasništvo: xlsx nema stupca rizika; po Ductura pravilima treba `Risk:` oznaka u PR-u. Predložak: Z01–Z03, P01–P03 low (dokument/odluka); V01, V02, N01, R03 standard (SRV ruta/ugovor); N05 (stanje dokumenta), R01/R02 (izvoz opisa s osjetljivim nazivima varijabli), V07 (vidljivost studentu/nastavniku), P01 (predaja) mogući critical. Nema stupca "vlasnik", samo opća uloga; dodijeliti sesiju (Graditelj/Poslužitelj/lab/Design Studio) po repozitoriju.
6. Strukturalno: P01–P03 nisu kod (proizvod/istraživanje); izvan toka "1 zadatak = 1 PR" pa bi ih trebalo označiti kao ne-PR zadatke. Z01–Z03 i R01 su "Ductus" (koordinacijski repo): kod pravila Ductusa to je dokument, ne proizvodni kod.
7. Sitnice datoteke: C12 "Prvi korak" i A1 "Radne stavke / 27" su tvrdo upisani (nisu formule), pa se neće ažurirati ako se retci dodaju; rasponi formula ($B$5:$B$31) su fiksni, pa novi redak ispod r31 ne ulazi u zbroj (retke ne brisati, ali i ne dodavati ispod). Validacija E:F nema gornju granicu ni provjeru E<=F (to hvata samo uvjetno oblikovanje i C13).
