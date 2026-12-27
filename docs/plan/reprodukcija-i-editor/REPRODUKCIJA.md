# Reprodukcija: sve stavke

Prilog planu [PLAN-REPRODUKCIJA-I-EDITOR.md](../PLAN-REPRODUKCIJA-I-EDITOR.md). Stanje koda: `main` 24. 12. 2026. (WEB `5d6513013`, SRV `72afb3421`), utvrđeno čitanjem koda, bez pokretanja aplikacije.

Usklađeno 25. 12. 2026. sa spojenim radom (WEB `64428cb4`, SRV `03dd26e`): R-10, R-29, R-33, R-37, R-61, R-74, R-79, R-104, R-179 i R-189. Ostale stavke nose stanje od 24. 12.

Usklađeno 27. 12. 2026. čitanjem koda (WEB `a289c64d`, SRV `499e7e49`): sve stavke koje su bile „nema”. Prije dodjele stavke provjeriti oznaku zadatka u kodu, jer popis može kasniti.

„Srv”: treba promjena poslužitelja. „Krit.”: dira prijavu, prava, bazu, zapis ili predaju, pa treba neovisni pregled. „Uključuje”: ideje iz drugih popisa koje su ovdje spojene; prije izvedbe pročitati i njihov izvorni tekst u `registar.jsonl`. Redoslijed je preporuka: prvo ono što je već djelomično napravljeno. Obvezne su samo ovisnosti.

## R1 · Kretanje i prikaz reprodukcije

**Što se dobije:** Reprodukcija se gleda za 30 sekundi, 2 ili 10 minuta, miš po traci pokazuje stanje, a klik na rečenicu u gotovom radu vodi na njezin nastanak.

**Gotovo kad:** Iz završnog teksta i iz trake dolazi se na točan trenutak; sve radi tipkovnicom i čitačem zaslona.

Ukupno 8: ima 5, dio 3, nema 0, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | R-17 | Pregled reprodukcije u 30 sekundi, 2 ili 10 minuta, isti za studenta i nastavnika | ima |  |  |  | 30 s, 2 i 10 min nude se svugdje i objema ulogama (web#3362); film od 3 min ima ključne trenutke, komentare i izjave s titlovima (web#3365, web#3404). | EF-44, R-13 |
| 2 | R-185 | Od pregleda do detalja: sužavanje, povezivanje i izvoz odabranog dijela | dio |  |  |  | Filtri, pretraga i povećanje trake postoje; nema povijesti pogleda ni izvoza odabira. |  |
| 3 | R-33 | Klik na rečenicu u gotovom radu vodi na njezin nastanak | ima |  |  |  | Rečenica se u reprodukciji bira iz gotovog rada i vodi na svoj nastanak. | EF-13 |
| 4 | R-63 | Stanje se vidi prelaskom preko trake, a vježba obrane na kopiji ne dira predani rad | dio |  |  |  | Pretpregled na traci postoji; nema virtualne kopije rada za vježbu. |  |
| 5 | R-42 | Sužavanje trenutka kad se odlomak promijenio u nekoliko koraka | dio |  |  |  | Sužavanje u koracima postoji u prozoru odlomka od web#3116. Prijedlog dorade: dva označena mjesta, skok na sredinu i nalaz s tekstom prije i poslije. |  |
| 6 | R-43 | Prikaz rada bez odabranog umetka, jasno označen kao hipotetski | ima |  |  |  | Zamišljen prikaz bez umetka postoji u prozoru odlomka od web#3116. Prijedlog dorade: prikaz na samom listu. |  |
| 7 | R-56 | Reprodukcija bez animacije, korak po korak, s najavom za čitač zaslona | ima |  |  |  |  |  |
| 8 | R-13-SRV | Podaci za komentare i izjave među ključnim trenucima | ima | da | da |  | Mjesta komentara i povijest izjava dolaze s reprodukcijom (srv#2118). |  |

## R2 · Priča o nastanku

**Što se dobije:** Sažetak, ključni trenuci i traka po poglavljima kažu kako je rad nastao, isto studentu i nastavniku.

**Gotovo kad:** Svaka rečenica sažetka ima poveznicu na trenutak u reprodukciji; na kraju piše što zapis ne dokazuje.

Ukupno 14: ima 8, dio 4, nema 1, provjeriti 1.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | R-1 | Student i nastavnik prekidačem vide točno isti prikaz, uz poruku da skrivenih polja nema | dio |  | da |  | Postoji rečenica o istom prikazu i studentski pogled za rad uživo; nema prekidača na sažetku i reprodukciji. | GR-30, EF-1 |
| 2 | R-23 | Nastanak rada kao čitljiv tekst i tablica, za čitač zaslona i ispis | ima |  |  |  | Ušlo 27. 12. (#3350): „Nastanak rada kao tekst i tablica” u reprodukciji, s ispisom, isto studentu i nastavniku. | R-85, R-105, R-64 |
| 3 | R-32 | Na kraju svakog prikaza piše što zapis ne dokazuje i ne vidi | ima |  |  |  | Odjeljak postoji u reprodukciji, sažecima i ispisu (web#3359) te uz prikaz snimki iz dodatka za Word (web#3422). | EF-2, EF-9, EF-79, EF-144, EF-187, EF-188, EF-247, R-2, R-40 |
| 4 | R-53 | Svaka tvrdnja sažetka ima poveznicu na trenutak u reprodukciji; bez nje se ne prikazuje | ima |  |  |  | Svaka tvrdnja na stranici nastavnika i studenta vodi do svojeg mjesta u reprodukciji ili prikazu (web#3377, web#3395). | EF-18, R-176, R-149, R-182, R-192 |
| 5 | R-7 | Svako poglavlje ima svoju traku i otvara se njegova reprodukcija, vidi se redoslijed nastanka | dio | da |  |  | Postoje reprodukcija odlomka i trake po sesijama; nema traka po poglavljima. U obliku: os su promjene, ne vrijeme. | R-75, R-91, R-100, R-101, R-86 |
| 6 | R-16 | Nekoliko ključnih trenutaka nastanka rada, svaki s poveznicom u reprodukciju | dio | da |  |  | Važna mjesta pokrivaju lijepljenja, prijenose, uvoze i praznine; nema revizija, navoda i predaje. | R-95, R-183 |
| 7 | OC-49 | Sažetak nastanka rada uz rubriku | dio | da |  |  | sažetak procesa postoji; nedostaje prikaz uz rubriku s verzijama, komentarima i izjavom |  |
| 8 | R-201 | Redoslijed i grupiranje studenta ostaju, a izvedeni prikazi jasno su označeni | provjeriti |  |  |  | Nije utvrđeno: redoslijed zapisa se čuva, ali nema zasebne oznake izvedenih prikaza. |  |
| 9 | R-24 | Na mobitelu priča, ključni trenuci i izjava na jednom zaslonu, detalji na dodir | nema |  |  |  | Pregled rada radi na mobitelu, ali nema sažetog prikaza samo bitnog. |  |
| 10 | R-44 | Po poglavlju se vidi koliko je sesija i promjena na njemu radilo | ima | da |  |  | Broj sesija i promjena po poglavlju, bez ocjene i poretka. |  |
| 11 | R-52 | Student može uz sesiju zapisati što radi, a to se vidi u reprodukciji | ima | da |  |  | Student uz sesiju dobrovoljno zapisuje bilješku i vidi se u reprodukciji. | R-128 |
| 12 | R-84 | Student sam označi fazu rada (plan, pisanje, dorada) i ona se vidi uz sesije | ima | da |  |  | Student sam bira plan, pisanje ili doradu uz sesiju; ništa se ne zaključuje automatski. |  |
| 13 | R-54 | Samo promjene koje su dovele do predanog teksta, odbačeno posebno | ima | da |  |  | Dva izbora u reprodukciji: samo promjene čiji tekst stoji u radu i samo odbačene. |  |
| 14 | R-116 | Po poglavlju se vidi koliko je napisanog ostalo do predaje | ima | da |  |  | Uz poglavlje piše koliki je udio napisanog ostao u radu. |  |

## R3 · Događaji i slojevi

**Što se dobije:** Za svaku promjenu vidi se što je točno dodano ili obrisano, a slojevi (tekst, navodi, izjava, komentari) pale se i gase.

**Gotovo kad:** Prije i poslije svake promjene slaže se s točnom obnovom rada; izvorni zapis se ne mijenja.

Ukupno 10: ima 4, dio 6, nema 0, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | R-29 | Uz svaki istaknuti trenutak vide se promjene prije i poslije njega | ima |  |  |  | Pregled promjena pokazuje promjene prije i poslije trenutka, praznine te početak i kraj zapisa; okvir se širi (web#2998, #2999). | R-88, R-171 |
| 2 | R-79 | Za svaku promjenu vidi se što, kada, gdje i kako je nastala, od izvora do cijelog rada | dio | da |  |  | Što, kada, gdje i kako te izvori po odlomcima postoje (web#3005). Nedostaje razlog (piše da nije zabilježen), a navodi unutar tablica nisu obuhvaćeni. U obliku: vrijeme samo kao sesija. |  |
| 3 | R-145 | Diktiranje i pomoćna tehnologija prikazuju se kao ravnopravan način unosa | dio | da | da |  | Postoje izvori sastavljanje znakova i unos bez tipke; nema oznake diktiranja. U obliku: bez ritma i bez zvuka. | EF-52, EF-241, EF-295 |
| 4 | R-97 | Svaki prijedlog ima stanje: predložen, prihvaćen, odbijen, povučen, ugrađen | dio | da |  |  | Prijedlozi nastavnika imaju prihvat i odbijanje; nema jedinstvenog stanja za AI, komentar i doradu. | EF-131, EF-133, EF-279, OC-211 |
| 5 | R-37 | Dvije sesije poravnate po poglavljima s istaknutim razlikama | ima | da |  |  | Usporedba stanja na kraju dviju sesija po poglavljima (web#3011). Međustanja samo u reprodukciji (pravilo 7). | R-92 |
| 6 | TEH-51 | Uvezeni element je označen, a vidi se što je dorađeno u aplikaciji | dio | da | da |  | uvoz ostaje zabilježen u evidenciji; prikaz po elementu ne postoji; u obliku bez tvrdnje o autorstvu |  |
| 7 | R-74 | Slojevi teksta, navoda, izjave, komentara i objašnjenja pale se i gase u reprodukciji | dio | da |  |  | Promjene se u reprodukciji filtriraju po vrsti, uz broj izostavljenih (web#2999). Ostaje: zasebni slojevi za navode, komentare i izjavu. | R-80, R-102, R-170 |
| 8 | R-126 | Student može označiti vrstu dorade (sitna, preformulacija, promjena smisla) | ima | da |  |  | Student sam označava vrstu dorade uz promjenu; ne zaključuje se iz razlike. | EF-37, EF-62, EF-179, EF-186, EF-216 |
| 9 | R-150 | Za odlomak se vidi na čemu se temelji i što o njemu ovisi, uz upozorenje na prekinutu vezu | dio | da |  |  | Izravna upućivanja na odlomak i iz njega, uz upozorenje na prekinutu vezu, postoje. Ostaje: izvori, bilješke i komentari na kojima se odlomak temelji. |  |
| 10 | R-41 | Svaka promjena pokazuje što je točno dodano i obrisano | ima |  |  |  | Promjene navoda i izjave kao zasebni događaji pripadaju R-74. |  |

## R4 · Obrisani tekst, verzije i grane

**Što se dobije:** Student vraća obrisani odlomak kao novu verziju i uspoređuje inačice; predana verzija ostaje ista.

**Gotovo kad:** Vraćanje ostavlja oba zapisa; predani rad je isti bajt po bajt.

Ukupno 4: ima 0, dio 3, nema 1, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | R-12 | Obrisani odlomci mogu se pregledati i vratiti kao nova verzija | dio | da | da |  | Pregled postoji; nema vraćanja pojedinog odlomka ni razloga brisanja. Vraćanje samo student. | R-107 |
| 2 | R-65 | Čitanje po verziji i po danu; vraćanje stvara novu verziju, a predana se ne mijenja | dio | da | da |  | Nema čitanja po vremenu ni prikaza pravila trajnog brisanja starih verzija. |  |
| 3 | R-111 | Alternativna inačica argumenta kao grana koju se može usporediti i spojiti | dio | da | da |  | Postoje inačice odlomka (D-132); nema grana s usporedbom i spajanjem. Mentor ih vidi samo kad student podijeli. | TEH-16, TEH-171, R-76 |
| 4 | OC-60 | Usporedba dviju poslanih verzija grupirana po kriterijima rubrike | nema | da |  |  |  | EF-64 |

## R5 · Izvori, navodi i izjava kroz vrijeme

**Što se dobije:** Vidi se kad je izvor dodan, gdje je citiran i čemu služi te što je student uzeo od pomoćnika.

**Gotovo kad:** Povijest svakog izvora ima skok u reprodukciju; nema postotka.

Ukupno 3: ima 0, dio 2, nema 1, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | R-8 | Svaki izvor kroz vrijeme: kad je dodan, gdje citiran, je li nađen u katalogu i je li uklonjen | dio | da | da |  | Postoji provjera postojanja i povučenosti izvora; nema povijesti izvora ni skoka u reprodukciju. | EF-33, EF-34, V27, R-125 |
| 2 | R-9 | Po odlomcima kroz vrijeme vidi se prijedlog iz AI pomoćnika, prihvaćeno, odbijeno i izjava | dio | da | da |  | Prijenos iz AI pomoćnika vidi se u reprodukciji. U obliku: bez postotka AI-ja (pravilo 2), po razini kolegija. | EF-38, EF-56, R-186, R-28, R-68 |
| 3 | R-190 | Pri dodavanju navoda student može reći čemu služi i to se vidi u reprodukciji | nema | da | da |  | Metoda, podaci, potpora, osporavanje, pozadina; dobrovoljno. | EF-32, EF-121 |

## R6 · Mentor i komentari u reprodukciji

**Što se dobije:** Komentar, dorada i zatvaranje vide se kao jedna nit; mentor složi trenutke za razgovor, a student ih vidi unaprijed.

**Gotovo kad:** Nit od komentara do dorade otvara točna mjesta; student vidi kad ga netko prati uživo.

Ukupno 9: ima 2, dio 5, nema 2, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | R-10 | Komentar mentora, dorada prije i poslije i zatvaranje kao nit u reprodukciji | dio | da |  |  | Od komentara, i na predanom radu (web#3057), otvara se nastanak odlomka i vraća na komentar; komentari nisu na traci reprodukcije. U obliku: bez mjerenja vremena do dorade. Izgled i ponašanje: [interaktivni-ekrani](../interaktivni-ekrani/README.md), Dorada po komentarima. | EF-63, R-197 |
| 2 | R-30 | Mentor složi popis trenutaka za razgovor, a student ga vidi unaprijed | dio | da | da |  | Oznake postoje samo dok je stranica otvorena i ne spremaju se. | EF-24, R-99 |
| 3 | R-22 | Nastavnik prati pisanje uživo, student to vidi, a poslije se reproducira | dio | da | da |  | Praćenje i reprodukcija postoje; nije nađena oznaka studentu da ga netko upravo gleda. | EF-28 |
| 4 | OC-50 | Od kriterija do odlomka i njegove povijesti | dio | da |  |  | odlomci po kriteriju samo na poslužitelju; nema zaslona ni povijesti odlomka |  |
| 5 | R-193 | Mentor planira intervencije s razlogom i ostavlja izvještaj zamjeni | nema | da | da |  | Postoji primopredaja mentorstva, ne plan intervencija. Privatne bilješke: D-130. |  |
| 6 | R-38 | Student jednim klikom javlja mentoru da je zapeo | dio | da |  |  | Student iz uređivača šalje mentoru pitanje da je zapeo, uz pregled prije slanja. Ne šalje se jednim klikom ni automatski. |  |
| 7 | EF-172 | Nastavnik postavi pitanje uz točan trenutak reprodukcije rada | nema | da | da |  | student vidi isto pitanje | EF-174 |
| 8 | R-34 | Komentar ostaje uz svoj odlomak i kad se tekst pomakne | ima |  | da |  |  |  |
| 9 | OC-59 | Reprodukcija nastanka odlomka dok nastavnik ocjenjuje | ima |  |  |  | služi razgovoru, ne oznaci sumnje ni automatskoj ocjeni (pravilo 7) |  |

## R7 · Razgovor i obrana

**Što se dobije:** Pitanja za obranu nastaju iz rada, student vježba na vlastitim trenucima, zapis razgovora vidi i ispravlja.

**Gotovo kad:** Student vidi ista pitanja i isti redoslijed kao nastavnik; odluka tek nakon studentova odgovora.

Ukupno 9: ima 0, dio 7, nema 2, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | R-121 | Nastavnik najprije čita trenutak, zatim studentovo objašnjenje; student vidi isti redoslijed | dio | da | da |  | Objašnjenja se čitaju prije zaključka; redoslijed otkrivanja nije vođen ni zapisan. | EF-17, R-154 |
| 2 | R-14 | Pitanja za usmenu obranu iz nastanka rada, koja student vidi unaprijed | dio | da | da |  | Pitanja upisuje nastavnik uz prijedloge; ne nastaju iz zapisa, navoda i izjave, nema rubrike obrane. Izgled i ponašanje: [interaktivni-ekrani](../interaktivni-ekrani/README.md), Proba obrane. | TEH-20, EF-6, EF-80, V3, EF-171, EF-214, OC-56, OC-57 |
| 3 | R-15 | Student se priprema za obranu na trenucima iz vlastitog rada i vježba s odbrojavanjem | dio | da |  |  | Proba obrane postoji iz teksta; nema trenutaka iz zapisa ni popisa za označavanje. Izgled i ponašanje: [interaktivni-ekrani](../interaktivni-ekrani/README.md), Proba obrane. | EF-7 |
| 4 | R-135 | Razgovor počinje slobodnim studentovim iskazom, a zapis razgovora student vidi i ispravlja | dio | da | da |  | Postoje poziv, objašnjenja i bilješke studenta; nema zapisa razgovora koji student ispravlja. | R-66, R-137, R-147, R-148 |
| 5 | OC-191 | Pitanja recenzenta za obranu vezana na kriterij | dio | da | da |  | pitanja nastavnika postoje samo na poslužitelju i nisu vezana na kriterij |  |
| 6 | OC-192 | Zapis obrane i odluke povjerenstva odvojen od ocjene teksta | dio | da | da |  | termin i stanje obrane postoje; nema zapisnika ni odluke |  |
| 7 | V19 | Vježba obrane pred zamišljenim povjerenstvom po rubrici | dio | da |  |  | Postoje pitanja po poglavljima; uloge povjerenstva ne. Trening, bez ocjene. |  |
| 8 | R-134 | Drugi nastavnik čita činjenice bez prvog zaključka, a treći presuđuje neslaganje | nema | da | da |  | Pristup samo iz odnosa (tim kolegija). |  |
| 9 | OC-317 | Postavke obrane: na daljinu ili u mirnoj prostoriji | nema | da |  |  |  |  |

## R8 · Izvoz, potpis i provjera zapisa

**Što se dobije:** Predani rad i zapis mogu se provjeriti bez računa i bez Ducture.

**Gotovo kad:** Neovisan program potvrđuje izvezeni paket; promijenjen bajt se otkriva.

Ukupno 20: ima 3, dio 9, nema 8, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | R-189 | Predaja pamti koja je verzija aplikacije i pravila vrijedila | dio | da | da |  | Uz predaju se bilježe pravila oblikovanja (srv#1970), odakle su (srv#2011) i verzija ispisa (srv#2020). Nedostaju verzija aplikacije i popis sastavnica. | EF-114 |
| 2 | R-25 | Izvezeni rad nosi potpisane podatke o nastanku, izjavi i predaji, provjerljive bez računa | dio | da | da |  | Izvoz evidencije i potvrda postoje; nema manifesta po uzoru na C2PA u samoj datoteci rada. | V1, EF-252, R-81, R-115 |
| 3 | R-57 | Predaja ulazi u dnevni zapis ustanove koji student može sam provjeriti | dio | da | da |  | Provjera u pregledniku postoji; nema javljanja studentu o nepoznatom upisu, a posao dnevnog zapisa na poslužitelju treba potvrditi kao uključen. |  |
| 4 | R-50 | Fakultet može uključiti vanjsku potvrdu vremena predaje, bez slanja teksta | dio | da | da |  | Poslužitelj ima objavu i svjedoke, nisu postavljeni; nema rečenice studentu što to ne dokazuje. |  |
| 5 | R-58 | Fakultet bira razinu dokaza predaje do kvalificiranog vremenskog žiga s obnavljanjem | dio | da | da |  | Žig RFC 3161 postoji (uključuje se okolinom), obnova za arhivu nije uključena; nema izbora razine. |  |
| 6 | R-156 | Ako ugovor prestane, sve se izvozi u otvorenom obliku i provjerava bez poslužitelja | dio | da | da |  | Izlaz ustanove i izvoz evidencije postoje; proba izvoza i kontinuitet nisu dokazani. | EF-15, EF-91, EF-119, EF-147, EF-294 |
| 7 | TEH-135 | QR kod na potvrdi i ispisanom crtežu vodi na provjeru verzije | dio | da | da |  | QR na potvrdi predaje i javna provjera postoje; na crtežu ne |  |
| 8 | OC-83 | Izvoz zapisa ocjene: verzija, rubrika, bodovi, komentari i izjava | dio | da | da |  | provjerljivi paket i izvozi postoje; rubrika i ocjena nisu u njemu (pravilo 5 i granice D-135 provjeriti) |  |
| 9 | OC-248 | Fakultet može otići s rubrikama, ocjenama i komentarima u otvorenom obliku | dio | da | da |  | Ugovor i operaterske rute postoje; predaja paketa (P03) nije napravljena; zaslona nema | OC-416 |
| 10 | R-35 | Fakultet vidi devet provjera kvalitete zapisa u dokumentaciji i izvozu | ima | da | da |  | Devet provjera kvalitete zapisa piše u izvozu. |  |
| 11 | R-59 | Arhivski paket rada po knjižničarskom standardu s provjerom cjelovitosti | nema | da | da |  |  | EF-175, EF-280, EF-281, EF-283 |
| 12 | R-94 | Iz svakog mjesta predane datoteke ovlaštena osoba otvara njegov nastanak | nema | da | da |  | Javna kopija bez karte; vezano uz otisak datoteke. | R-151 |
| 13 | R-26 | Fakultet može preuzeti događaje kolegija u standardnom obliku, bez teksta rada | nema | da | da |  |  |  |
| 14 | R-71 | Student pokazuje odabrane tvrdnje o nastanku bez teksta i cijelog zapisa | nema | da | da |  |  |  |
| 15 | TEH-245 | Strojno čitljiv izvoz podrijetla rada za druge sustave | nema | da | da |  |  |  |
| 16 | OC-233 | Student izvozi vjerodajnicu i bira s kim je dijeli | nema | da | da |  |  |  |
| 17 | OC-241 | Objavljena ocjena ima potpisani otisak paketa evidencije | nema | da | da |  | bez tvrdnje pravnog dokaza (pravilo 9); uz OC-83 |  |
| 18 | OC-408 | Prijepis ocjena u obliku ELMO za priznavanje | nema | da | da |  | ovisi o OC-229 |  |
| 19 | R-5 | Potpisana potvrda predaje i izvoz zapisa koji se provjeravaju i bez prijave | ima |  | da |  |  | EF-4, EF-111, EF-284 |
| 20 | TEH-136 | Zapis predaje s otiskom, vremenom poslužitelja i predavateljem, kasnije provjerljiv | ima | da | da |  | ne naziva se kvalificiranim potpisom; postoji i R-5 |  |

## R9 · Pouzdan zapis

**Što se dobije:** Praznine imaju objašnjenje, kvar se nikad ne tumači protiv studenta, a rokovi čuvanja i pristup su vidljivi.

**Gotovo kad:** Skup oglednih zapisa (pošten, diktiran, grupni, tehnički, bez mreže) prolazi pri svakom izdanju.

Ukupno 29: ima 8, dio 18, nema 2, provjeriti 1.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | R-61 | Praznina zaustavlja reprodukciju s oznakom nepoznato i svaka tvrdnja ima razinu dokaza | dio |  | da |  | Zaustavljanje postoji, a u pregledu promjena uz promjenu piše vrsta dokaza kad unos nije opažen u uređivaču (web#3089). Razina dokaza nije uz svaku tvrdnju izvan tog prikaza. |  |
| 2 | R-104 | Svako izdanje provjerava da reprodukcija daje isti tekst kao predani i isti pogled svima | ima | da | da |  | Ušlo 27. 12. (srv#2027, srv#2111): pet oglednih radova daje isti završni tekst na webu i na poslužitelju te istu reprodukciju studentu i nastavniku; provjera ide pri svakoj promjeni. | EF-60, EF-118, R-175 |
| 3 | R-117 | Jasno je što se iz zapisa koliko čuva, a zapis u korist studenta ne briše se | dio | da | da |  | Postoje klase čuvanja (probni prolaz) i pravna zadržavanja; nedostaje upozorenje da sačuvani dio nije reprezentativan. U obliku: bez markera sumnje. | EF-148 |
| 4 | R-132 | Prikaz kaže do kada je potpun, a kasno pristigle promjene vide se s oba vremena | dio | da | da |  | Ušlo 27. 12. (#3354): u reprodukciji piše do kada je poslužitelj primio zapis. Ostaje: bočni prikaz kasnih upisa s oba vremena. | R-60 |
| 5 | R-143 | Uz prazninu u zapisu piše mogući uzrok: pad, bez mreže, uvoz, drugi uređaj ili nepoznato | dio | da | da |  | Ušlo 27. 12. (#3354): uz prazninu piše „Uzrok nepoznat.” Ostaje: poznati uzroci kad ih zapis ima. U obliku: praznina nije znak ničega (pravilo 3). |  |
| 6 | R-153 | Pristup radu samo po potrebi i s rokom; hitni pristup je vidljiv studentu | dio | da | da |  | Dnevnik pristupa postoji; nije nađen hitni pristup s naknadnim pregledom. |  |
| 7 | R-169 | Uz svaku promjenu čuvaju se vrijeme uređaja, vrijeme poslužitelja i redni broj | dio | da | da |  | Postoje minuta uređaja i poslužitelja po odsječku i redoslijed; nema zone ni ispravka sata. Iz vremena se ne računa ništa (pravilo 4). | R-103, R-70 |
| 8 | R-194 | Sustav ne dopušta nemoguća stanja rada, a kvar zapisa nikad se ne tumači protiv studenta | dio | da | da |  | Poslužitelj odbija prekinut niz; nema javne tablice dopuštenih prijelaza. |  |
| 9 | R-203 | Kad je zapis pokvaren, ne prikazuje se nikakva izvedena činjenica i rad ide zamjenskim postupkom | dio | da | da |  | SUKOB: izvorno traži i zabranu predaje, a pravilo 11 kaže da tehnička greška ne smije spriječiti predaju. U obliku: bez činjenica uz kvar, predaja ide zamjenskim postupkom. | R-166 |
| 10 | R-49 | Prije predaje student vidi koliko se verzija čuva, koliko dugo i kad se briše | dio | da | da |  | Obavijest kaže samo da se čuva do roka fakulteta; nema broja verzija ni datuma. |  |
| 11 | R-73 | Ako se rekonstrukcija ne slaže sa spremljenim tekstom, prikaz stane i pokaže gdje | dio | da | da |  | Nesklad se otkriva pri predaji; reprodukcija ne pokazuje mjesto; izvoz bez verzije aplikacije i pravila. | R-98 |
| 12 | R-139 | Prije uvoza, spajanja ili popravka sprema se stanje, a zahvat alata uvijek se razlikuje | dio | da | da |  | Vraćanje, prijedlog i Studio imaju oznaku; nema zajamčene snimke prije svakog zahvata. |  |
| 13 | R-179 | Ogledni zapisi poštenog, diktiranog, grupnog, tehničkog i rada bez mreže provjeravaju prikaz | ima | da | da |  | Pet oglednih zapisa (pošten, diktiran, grupni, tehnički, bez mreže) prolazi testove na webu (web#3068) i poslužitelju (srv#2027). Oznaka autora u grupnom zapisu dolazi uz IP-13. | EF-117, EF-150, R-141, R-167 |
| 14 | R-6 | Student vidi svaki pristup svom radu u istoj crti kao i pisanje | dio | da | da |  | Dnevnik pristupa je zasebna stranica. | EF-30, EF-146, R-47, R-31 |
| 15 | R-96 | Predani rad je zaključan, a ispravak je novi upis; dvostruka predaja ne udvostručuje | dio | da | da |  | Zaključavanje, povlačenje i ponovna predaja postoje; nema ispravka zapisa s razlogom. | GR-91, R-188, R-118 |
| 16 | R-152 | U postupku se ništa ne briše, a uskraćena stavka vidi se s vrstom, datumom i temeljem | dio | da | da |  | Pravno zadržavanje postoji; nema zapisa o uskraćenoj stavci. |  |
| 17 | GR-194 | Student ospori zapis o tome tko je što napravio, a ispravak se doda uz nastavnikovu odluku | dio | da | da |  | Osporavanje se sprema uz nepromijenjen zapis (ruta za studenta rada); nema odluke nastavnika, a za člana tima nije provjereno |  |
| 18 | OC-85 | Nova potvrda identiteta prije izvoza zapisa i promjene ocjene | dio | da | da |  | ima drugi korak prijave za nastavnike i potvrdu za neke radnje ustanove; ne za ocjene | EF-92 |
| 19 | OC-245 | Prigovor na točnost zapisa nastanka odvojen je od žalbe na ocjenu | dio | da | da |  | Postoji osporavanje događaja; provjeriti odgovor i ispravak greške sustava |  |
| 20 | EF-183 | Bilježi se samo ono što treba za svrhu zadatka | provjeriti | da | da |  | nisam utvrdio prilagođava li se opseg bilježenja zadatku; smije se samo suziti (pravilo 14) |  |
| 21 | R-131 | Potvrđeni dio zapisa ne može se prepisati, a sukob verzija student vidi i rješava | ima |  | da |  |  |  |
| 22 | R-174 | Stari zapis i nakon nadogradnje daje istu reprodukciju | ima |  | da |  |  |  |
| 23 | R-48 | Uvezeni tekst nosi oznaku uvoza i jasno se vidi da prije toga nema zapisa | ima |  | da |  |  | EF-43 |
| 24 | R-55 | Razdoblje bez zapisa jasno je označeno kao nepoznato, a ne kao mirovanje ili znak | ima |  | da |  |  | R-82, R-133 |
| 25 | OC-84 | Student vidi tko je i kada otvorio njegov rad | ima | da | da |  |  | GR-29 |
| 26 | OC-247 | Ocjene imaju sigurnosnu kopiju i provjerenu obnovu | ima |  | da |  | Noćna kopija i CI test povrata (docs/pogon/backup.md); proba na produkciji nije utvrdiva iz koda |  |
| 27 | OS-1 | Nakon odbijenog slanja student zadržava tekst i nastavlja, a prekid se vidi u reprodukciji | nema | da | da |  | U tijeku: oznaka na poslužitelju, prikaz u reprodukciji (slika prijedloga prvo Danielu), polje u reprodukciji, zatim izbor „zadrži moj tekst” u uređivaču. |  |
| 28 | OS-2 | Sažetak procesa i potvrda predaje pokazuju isti prekid kao reprodukcija | dio | da | da | OS-1 | Potvrda predaje i sažetak na poslužitelju nose isti prekid kao reprodukcija (srv#2131, srv#2133), web ga prihvaća (web#3396). Ostaje usklađen izgled u sažetku. |  |
| 29 | OS-3 | Isti oporavak slanja u prezentacijama i tablicama | nema |  | da | OS-1 | Nakon OS-1. |  |

## R10 · Reprodukcija grupnog i tehničkog rada

**Što se dobije:** Vidi se tko je što pisao, a formule, tablice i crteži grade se korak po korak.

**Gotovo kad:** Ovisi o istodobnom pisanju (IP-13, IP-14); obje strane vide isti prikaz bez zbroja i poretka.

Ukupno 3: ima 0, dio 2, nema 1, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | R-11 | Formule, crteži, tablice i grafovi grade se korak po korak u reprodukciji | dio | da |  |  | Reprodukcija v4 i v5 čita tablice i formule; formula nema tekst u povijesti odlomka, crteži se ne reproduciraju. | TEH-12, TEH-35, EF-106, R-187, R-108, R-109 |
| 2 | R-21 | Grupna reprodukcija po autoru: tko je što pisao i gradio na čijem odlomku | dio | da | da |  | Poslužitelj pripisuje svaku promjenu članu; nema reprodukcije po autoru. Bez postotka doprinosa. | GR-33 |
| 3 | R-77 | Istodobne i vremenski nesigurne promjene stoje jedna uz drugu, bez izmišljenog redoslijeda | nema | da | da |  | Potrebno za istodobno pisanje više osoba (odluka 24. 12. 2026.). | R-89 |

## R11 · Činjenice za razgovor i pravila kolegija

**Što se dobije:** Uz istaknutu činjenicu stoje poštena objašnjenja i studentova riječ, bez oznake i bodova.

**Gotovo kad:** Nijedna činjenica nije ocjena ni sumnja; student može objasniti prije predaje, a nastavnik to vidi prvi put zajedno s činjenicom.

Ukupno 18: ima 4, dio 12, nema 2, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | R-27 | Uz svaku tvrdnju piše je li opažena, izjavio ju je student ili je izvedena | dio |  |  |  | Sažetak ima opaženo i izjavljeno; izvedeno nije označeno svugdje. U obliku: bez zaključaka o osobi. |  |
| 2 | R-172 | Uz svaki broj piše na koji se zadatak, vrstu rada, način unosa i pravilo o AI-ju odnosi | dio |  |  |  | Napomene uz brojeve postoje djelomično. Na zaslonu Rad riječi u minuti, pauza i ritam trebaju osnovicu i objašnjenje (D-319), vidi NOVO-3. | R-112, R-113 |
| 3 | R-4 | Student uz točan trenutak pričvrsti objašnjenje prije predaje, a nastavnik ga vidi prije razgovora | dio |  | da |  | Dopuna i osporavanje postoje u sažetku; ruta objašnjenja nema zaslon, a u reprodukciji se ne vide. | GR-190, EF-5, EF-173, R-110, R-46 |
| 4 | R-155 | Rad se uvijek čita po pravilima koja su vrijedila kad je zadatak počeo | dio | da | da |  | Potvrda nosi verziju zadatka; nedostaje zamrznuta verzija pravila i profila evidencije u svim prikazima i u reprodukciji. | R-87, R-90, R-202 |
| 5 | R-3 | Uz veći umetak vidi se njegova priča: umetnut, dorađen, objašnjen i razgovor | dio | da | da |  | U obliku: činjenica s poviješću, bez zastavice i bez presude; nedostaje dorada nakon umetka i mentorova bilješka o razgovoru. | EF-19, EF-23, EF-228, R-129, R-136, R-191, R-196 |
| 6 | R-18 | Pravila kolegija provjerena iz zapisa, svaka stavka činjenica s poveznicom, bez ocjene | dio | da | da |  | Panel prije predaje nema AI razinu, rok ni poveznice na trenutak. Raspon riječi ne blokira (18. 12. 2026.). | R-93 |
| 7 | R-122 | Odmah se ističe samo činjenica iz zapisa, tumačenje nikad; vrste zadaje pravilo kolegija | dio | da |  |  | Pragovi su na razini fakulteta; nema zatvorenih vrsta po kolegiju. |  |
| 8 | R-146 | Student prije predaje mirno ispravi izjavu i izvore, a poslije predaje sam prijavi ispravak | dio | da | da |  | Ispravak izjave postoji; ispravak izvora poslije predaje s vremenom nije nađen. | EF-57, R-164 |
| 9 | R-168 | Promjena pravila prolazi obrazloženje, odobrenje, obavijest i vidljivo povlačenje | dio | da | da |  | Fakultet uređuje pragove; nema toka odobrenja i povlačenja. | EF-20, EF-115, R-195, R-180 |
| 10 | OC-54 | Nastavnik uz kriterij sam označi mjesto za razgovor | dio | da | da |  | u obliku: ručna oznaka; automatski znak s razlozima krši pravila 2 i 13; dodavanje u razgovor postoji, veza s kriterijem ne |  |
| 11 | OC-55 | Studentovo objašnjenje uz mjesto za razgovor i zatvaranje s razlogom | dio | da |  |  | objašnjenja postoje; nedostaje zatvaranje s razlogom i provjera greške sustava; bez 'znaka' |  |
| 12 | R-119 | Uz istaknutu činjenicu stoje moguća poštena objašnjenja i pitanja za razgovor, bez bodova | ima |  |  |  | Uz istaknutu činjenicu stoje moguća objašnjenja i pitanja za razgovor, istim riječima studentu i nastavniku. | EF-22, R-120, R-159, R-157 |
| 13 | R-124 | Uz pauze i ritam piše da su uobičajeni i da iz njih ništa ne slijedi | ima |  | da |  | Uz pauze i ritam piše da su uobičajeni i da nisu dokaz. |  |
| 14 | R-130 | Kad zapisa nema dovoljno, sustav to kaže s razlogom i ne ističe ništa | ima | da |  |  | Zapis bez sadržaja zasebno je stanje s razlogom. | EF-21, R-177 |
| 15 | EF-217 | Nastavnik bira što se zbraja, a student taj izbor vidi | nema | da | da |  | u obliku: izbor smije samo suziti ono što je student potvrdio (pravilo 14) | R-200 |
| 16 | EF-232 | Student kroz kolegije prati vlastite revizije, dijeli samo uz svoj pristanak | dio | da | da |  | Student u „Moje brojke” vidi vlastite verzije po radu. Ostaje dijeljenje uz pristanak. | R-181 |
| 17 | TEH-52 | Isti nacrt, tablica ili formula u dva rada prikazani kao činjenica s izjavom | nema | da | da |  | u obliku: samo činjenica ovlaštenom nastavniku, bez oznake sumnje, rangiranja i presude (PRODUCT §5.2); potrebna odluka o pravima |  |
| 18 | GR-112 | Student uz zapis doda bilješku da je radio na terenu ili izvan aplikacije | ima | da | da |  | Dopune i osporavanja događaja, zapis ostaje nepromijenjen; za zajednički rad nije provjereno vide li ih drugi članovi |  |
