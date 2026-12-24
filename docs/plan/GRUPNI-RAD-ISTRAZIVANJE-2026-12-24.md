# Grupni rad za Ducturu: doprinos po autoru bez postotka presude, verzije

Datum: 24.12.2026.
Status: istraživanje i prijedlog. Nije odluka Daniela i nije dokaz da funkcije rade.
Temelj: pregled-implementacije-2026-12-23.md, plan-do-kraja-2026-12-23.md, kako-ductura-mora-funkcionirati-detaljno.md dio 4, editor-pregled-faze-2026-12-24.md, logovi-replay-istrazivanje-2026-12-24.md, ideje-20.md i javni izvori na kraju.

## 1. Sažetak

Grupni rad u Ducturi ne smije biti brojač znakova po studentu. Mora biti zajednički dokument u kojem se za svaki dio vidi tko ga je predložio, napisao, revidirao, citirao i obranio, uz verzije po autoru, uloge doprinosa potvrđene od tima, formativnu međuocjenu suradnje i nastavnikovu odluku. Bez postotka doprinosa, bez ranga članova i bez automatske kazne.

Prodajna rečenica: drugi pokazuju tko je koliko tipkao, Ductura pokazuje kako je grupa došla do rada i tko je što stvarno radio.

Proširenje istog dana, u krugovima bez ponavljanja: prvih 48 funkcija u dijelu 16, zatim 76 funkcija GR-49 do GR-124 u 8 krugova, pa drugi val od 76 funkcija GR-125 do GR-200 u krugovima 10 do 18 u dijelu 17.10 do 17.18. Ukupno 200 numeriranih funkcija. Drugi val mijenja ulaz: način suradničkog pisanja, struke i vrste artefakta, međunarodna grupa, AI kao sudionik, sukob i popravak, velike kohorte, ishodi i ECTS, učenje suradnje te prava i brisanje podataka. Krug 19 nije dao novu funkciju, samo duplikate i kršenja načela iz dijela 5, popis je u dijelu 17.19. Bez postotka doprinosa u svim krugovima.

## 2. Stanje danas: 17 posto

Pregled implementacije 23.12.2026. daje grupnom radu 3 stavke i 17 posto. Račun: radi je 1, djelomično 0,5, nije napravljeno 0. Jedna djelomična od tri daje 0,5 / 3, odnosno 16,7 posto, zaokruženo 17 posto.

| Stavka | Stanje 23.12. | Izvor u zapisima |
|---|---|---|
| Timovi 2 do 6, zajednički dokument, autor izmjene | djelomično | provjera koda 18.12. |
| Kartica doprinosa spojena na produkcijske podatke | nije napravljeno | ContributionCard.tsx postoji, izvor nije spojen |
| Živo istodobno uređivanje s kursorima, timske uloge | nije napravljeno | zapis u ductura-build.md |

Povezano stanje:

- Verzije i dokaz nastanka su na 50 posto, 7 stavki. Vremenska crta verzija i reprodukcija rade prema zapisima, usporedba verzija i povratak su djelomični. Grupni rad se nadograđuje na taj temelj, ne počinje od nule.
- Plan do kraja, stavka 12: grupni rad znači karticu doprinosa spojenu na podatke i verzije po autoru vidljive.
- Editor faze 24.12.: faza 5, travanj do svibnja 2027., pilot jezgra, grupni doprinos spojen na podatke. Faza 6, pilot i nakon plaćenog pilota, živo istodobno uređivanje.
- Logovi replay: grupni replay po autoru i grana odlomka su faza 6, uvjet je kartica doprinosa na pravim podacima.
- Kako Ductura mora funkcionirati, dio 4, već ima pravila: svaki član piše pod svojim računom, doprinos po dijelovima, komentarima, prijedlozima i prihvaćenim izmjenama, pojedinačna ocjena se ne računa iz znakova, izmjena ni vremena, AI deklaracija po članu, izlazak člana ne briše doprinos, sukob istodobnog uređivanja se prikazuje i obje verzije ostaju.

Poštena granica: kod u repou nije dokaz da radi na stagingu. Prije prodajne tvrdnje treba pravi tok: nastavnik napravi grupni zadatak, dva studenta pišu u istom dokumentu, kartica doprinosa pokazuje prave podatke, verzija po autoru se otvara, predaja se zaključava, nastavnik ocjenjuje. Na mobitelu i računalu.

## 3. Zašto je ovo prodajno važno

Grupni rad je mjesto gdje se besplatno vozi i nitko to ne vidi. Fakultet ne kupuje još jedan zajednički editor, to ima Google Docs. Kupuje pravedniju ocjenu grupnog rada i dokaz kako je rad nastao.

Što literatura i praksa pokazuju, sažeto:

- Socijalno ljenstvovanje raste kad se pojedinačni doprinos ne može vidjeti ni ocijeniti. Vidljivost doprinosa je najjača poluga protiv besplatne vožnje, pa kartica doprinosa mora postojati prije roka, ne tek nakon spora.
- Jedan izvor nije dovoljan. Pravedna grupna ocjena traži triangulaciju: nastavnik ocjenjuje proizvod, vršnjaci suradnju i doprinos, samoprocjena služi refleksiji. Samoprocjena je najmanje pouzdana.
- Vršnjačka ocjena je korisna za usporedbu unutar grupe, slaba za usporedbu među grupama, jer svaka grupa ocjenjuje različitom strogoćom. Zato se cijeli kolegij ne rangira po vršnjačkim bodovima.
- Formativna međuocjena na pola zadatka vrijedi više od završne kazne. Član koji kasni može se popraviti, grupa može preraspodijeliti posao, nastavnik može pomoći prije nego što spor postane žalba.

Posljedica: Ductura mora spojiti tri stvari koje tržište drži odvojeno. Trag pisanja po autoru, uloge doprinosa i vršnjačku ocjenu suradnje, uz isti zadatak, istu rubriku i istu predaju.

## 4. Što tržište već ima

| Alat | Što ima | Što nema ili je slabo | Što Ductura uzima |
|---|---|---|---|
| Cadmus Group Work | grupno ocjenjivanje od početka do kraja, formiranje grupa i uloge, grupna povelja, zajedničko pisanje u stvarnom vremenu s kursorima, ploča zadataka, sentiment check, vidljivost napretka, peer i self evaluacija s rubrikom i anonimnim komentarima | engleski proizvod, bez hrvatskog pravopisa, citiranja po fakultetu i AI razina po kolegiju kakve Ductura planira | povelja, ploča zadataka, sentiment check, peer evaluacija uz predaju, vidljivost prije roka |
| Turnitin Clarity | editor s reprodukcijom pisanja i izvještajem o procesu | prema vodičima sveučilišta Clarity zadaci ne rade s grupama ni vršnjačkim recenziranjem, a alat za pisanje nema suradnju među studentima. Grupni rad je rupa kod najvećeg konkurenta | grupni rad kao razlog izbora, ne dodatak |
| CATME | peer evaluacija u 5 dimenzija, ljestvica 1 do 5, faktor prilagodbe, zastavice iznimnih uvjeta poput sukoba, klika i prevelike samoprocjene | nema dokument, verzije ni trag pisanja. Faktor je broj koji lako postane presuda | 5 dimenzija kao kriteriji, zastavice kao razlog za razgovor, ne faktor kao ocjena |
| SPARKPLUS i WebPA | self i peer ocjena, faktor relativne izvedbe, pojedinačna ocjena kao grupna ocjena pomnožena faktorom | čista matematika nad ocjenama, bez dokaza iz dokumenta | upozorenje: formula bez traga je ono što Ductura ne radi |
| Google Docs i Word | živo uređivanje, kursori, prijedlozi, povijest verzija, komentari | nema zadatak, rubriku, rok, deklaraciju, ocjenu ni doprinos po vrsti posla | standard suradnje koji student očekuje, evidencija iznad toga |
| CRediT taksonomija | 14 uloga doprinosa, standard ANSI/NISO Z39.104-2022, stupanj vodeći, jednaki, podupirući. Ne odlučuje tko je autor, daje zajednički jezik | napravljena za znanstvene radove, ne za seminarske | uloge umjesto postotka, prilagođene studentskom radu |

Zaključak: u pregledanim izvorima nitko ne spaja hrvatski pravopis i citiranje, AI razine po kolegiju, trag nastanka po autoru, uloge doprinosa, peer evaluaciju i usmenu obranu u jedan tok. Jedinstvena je kombinacija, ne svaka funkcija zasebno. Poštena prodajna formulacija: kombinacija nije nađena u pregledanim izvorima, to nije pravni dokaz novosti.

## 5. Načela: doprinos bez postotka presude

### 5.1 Što se nikad ne prikazuje

1. Postotak doprinosa člana.
2. Rang članova, ljestvica, medalje, crvena oznaka najslabijeg.
3. Automatska pojedinačna ocjena izračunata iz znakova, izmjena, vremena ili peer bodova bez nastavnikove potvrde.
4. Etiketa besplatnog jahača ili slična oznaka na studentu. Sustav opisuje trag, ne karakter.
5. Usporedba članova među različitim grupama.
6. Minute u aplikaciji kao dokaz rada. Student može čitati, misliti, raditi na terenu i pisati na papiru.

Zašto: postotak je lažna preciznost. Jedna rečenica zaključka može vrijediti više od tri stranice prepisivanja izvora. Brojanje znakova nagrađuje količinu, kažnjava urednika koji krati, čitatelja koji nalazi izvore i člana koji radi tablicu, crtež ili podatke. Postotak pretvara suradnju u natjecanje i stvara spor oko broja umjesto razgovora o poslu.

### 5.2 Što se prikazuje umjesto postotka

Tri sloja, od najkraćeg prema dokazu:

- Sloj 1, uloge. Po članu: koje je vrste posla radio i na kojim dijelovima. Primjer: pisala uvod i zaključak, revidirala analizu, dodala izvore koji su citirani u tekstu. Uloge su riječi, ne broj.
- Sloj 2, trag po dijelu. Za svako poglavlje ili odlomak: tko je predložio, tko napisao prvi nacrt, tko revidirao, čiji je prijedlog prihvaćen, tko je dodao izvor, tablicu, formulu ili crtež. Klik vodi na verziju u kojoj se to dogodilo.
- Sloj 3, puni dokaz. Verzije po autoru, replay s trakama po članu, komentari i njihovo zatvaranje, deklaracija po članu, peer evaluacija, povelja i plan grupe.

Brojevi smiju postojati u sloju 3 kao sirovi trag za provjeru, ali nikad kao naslov kartice, nikad zbrojeni u jedan postotak i nikad sortirani od najvećeg prema najmanjem. Kartica se čita kao priča o poslu, ne kao tablica rezultata.

### 5.3 Tko što vidi

- Student vidi vlastiti trag u cijelosti i trag grupe u opsegu koji zadatak odredi. Zadano: grupa vidi uloge i dijelove svih članova, jer je to uvjet pravednosti, ali ne vidi tuđe peer ocjene ni nastavnikove bilješke.
- Nastavnik vidi sve slojeve i peer evaluaciju agregirano po kriteriju.
- Mentor i recenzent vide samo dijelove na koje su pozvani, uz zapis pristupa.
- Student vidi isti zapis o sebi koji vidi nastavnik, osim peer ocjena drugih i nastavnikove interne bilješke. Nema tajnog dosjea.

## 6. Model: grupa, dijelovi, događaji, verzije

### 6.1 Entiteti

1. Grupni zadatak: kolegij, upute, rubrika, rok, najmanji i najveći broj članova, način formiranja grupa, model ocjene, AI razina, pravilo predaje i deklaracije.
2. Grupa: članovi s intervalom članstva, uloga ako zadatak traži, povelja, plan dijelova, checkpointi.
3. Dio rada: poglavlje, odlomak, tablica, slika, graf, formula, crtež, popis literature. Svaki dio ima identitet koji preživljava premještanje i preimenovanje naslova.
4. Događaj: autor, vrijeme, vrsta, dio, prije i poslije. Vrste: prijedlog strukture, prvi nacrt, revizija, komentar, prijedlog izmjene, prihvaćanje, odbijanje s razlogom, dodavanje izvora, citiranje, tablica, podatak, formula, crtež, lektura kroz Lekta, deklarirana AI pomoć po razini, checkpoint, predaja.
5. Verzija: imenovana snimka, plan, nacrt, nakon komentara, checkpoint, final, predaja. Automatske snimke između, imenovane su ono što ljudi čitaju.
6. Deklaracija po članu: AI razina, za koji dio, što je AI radio, što je član doradio. Zbirna deklaracija sklapa se iz pojedinačnih.
7. Peer evaluacija: kriteriji, opisna ljestvica, komentar s primjerom, formativna i završna, anonimna među studentima, vidljiva nastavniku.
8. Ocjena: grupna ocjena proizvoda, pojedinačna ako model traži, obrazloženje nastavnika, veza na rubriku i trag.

### 6.2 Autorstvo odlomka, ne retka

Blame po retku je krivi uzor za tekst. Odlomak nastaje kroz nacrt, komentar, reviziju i lekturu. Autorstvo se vodi po odlomku i vrsti doprinosa: izvorni autor, revizori, izvor i citat, urednik, provjera podatka ili tvrdnje.

Kad član prepiše tuđi odlomak u cijelosti, sustav ne briše izvornog autora. Prikazuje prvi nacrt jednog člana i prepisivanje drugog, s razlogom ako je upisan. To štiti od tihog preuzimanja tuđeg posla i od optužbe da netko ništa nije radio kad je njegov nacrt zamijenjen.

Zalijepljeni dio: član može unijeti dogovoreni dio pisan izvan aplikacije, na primjer bilješke s terena. Sustav bilježi unos, autora unosa i deklaraciju podrijetla. Tihi znak za velik zalijepljeni dio bez dorade veže se uz člana koji je dio unio, ne uz cijelu grupu. Deklariran grupni unos ne boduje se kao sumnja.

### 6.3 Verzije po autoru

1. Vremenska crta grupe: imenovane verzije, checkpointi, komentari mentora, predaja. Svaka točka ima autora i opis promjene.
2. Filter po autoru: verzije u kojima je član sudjelovao, njegovi dijelovi istaknuti, ostalo prigušeno. Nastavnik u 30 sekundi vidi gdje je član radio.
3. Usporedba dviju verzija: dodano, obrisano, premješteno, po autoru promjene. Premještanje odlomka nije brisanje i ponovno pisanje.
4. Replay s trakama po članu, faza 6: svaki član svoja traka, preklapanje sesija vidljivo, gradnja na tuđem odlomku vidljiva kao veza. Bez rangiranja traka po duljini.
5. Vraćanje na staru verziju stvara novu verziju, povijest se ne briše.
6. Predaja je zaključana verzija s otiskom. Ispravak nakon roka je nova predaja, stara ostaje.
7. Grana odlomka, faza 6: alternativa na grani, spajanje je događaj s autorima obje strane, odbačena grana ostaje kao dokaz razmatranja, ne kao greška.

## 7. Tok za studenta

1. Nastavnik otvara grupni zadatak. Student prije početka vidi upute, rubriku, AI razinu, model ocjene i pravilo predaje.
2. Formiranje grupe: nastavnik dodjeljuje, studenti se sami prijavljuju ili sustav predlaže prema pravilima kolegija. Veličina zadano 2 do 6, kako je već u kodu.
3. Povelja grupe: cilj, uloge, komunikacija, interni rokovi, odlučivanje, što kad netko kasni. Predložak od 6 polja, svi članovi potvrđuju.
4. Plan dijelova: poglavlja i vrste posla, svaki dio ima odgovornog člana i rok. Nevidljivi posao, izvori, podaci, tablice, prezentacija, ulazi u plan kao dio, inače se ne vidi u doprinosu. Promjena plana ima autora i razlog.
5. Pisanje: zajednički dokument, svaki pod svojim računom. Izmjena tuđeg odlomka ide kao prijedlog. Komentar se zatvara odlukom: prihvaćeno, djelomično, odbijeno s razlogom.
6. Checkpoint na pola: grupa označava verziju, trag po članu vidljiv je grupi samoj, formativna peer ocjena, nastavnik vidi zastavice, ne bodove. Posao se može preraspodijeliti dok je vrijeme.
7. Deklaracija: svaki član potvrđuje svoju AI deklaraciju po dijelovima, uključujući izjavu da AI nije koristio.
8. Uloge doprinosa: sustav ih predlaže iz traga, tim potvrđuje ili ispravlja prije predaje. Neslaganje ostaje vidljivo nastavniku, ne blokira predaju.
9. Predaja: jedan član predaje za grupu ili svi potvrđuju, prema pravilu zadatka. Bilježi se tko je predao, tko potvrdio i otisak verzije. Svi dobivaju potvrdu.
10. Nakon predaje: završna peer evaluacija ako zadatak traži, refleksija po članu, ocjena i povratna informacija.

## 8. Tok za nastavnika i kartica doprinosa

Kartica doprinosa je srce proizvoda i danas nije spojena na podatke. Mora raditi na mobitelu, prvi ekran samo bitno, detalji na klik.

Prvi ekran po grupi: naziv, članovi, rok, status, zastavice za razgovor i po članu jedan redak uloga. Zastavice: član bez traga dulje od praga kolegija, dio bez odgovornog, nepotpuna deklaracija, veliko peer neslaganje. Zastavica je poziv na provjeru, ne presuda, a grupa prije nje dobiva blažu poruku podrške.

Detalj po članu: dijelovi koje je napisao, revidirao, komentirao, citirao ili napravio kao tablicu ili crtež, s vezom na verziju; uloge potvrđene od tima i prijedlog sustava ako se razlikuju; deklaracija; peer evaluacija agregirano po kriteriju; refleksija.

Radnje nastavnika: poruka grupi ili članu vezana uz dio ili checkpoint, produljenje roka grupi ili pojedincu, razdvajanje grupne predaje u pojedinačne uz obrazloženje, ocjenjivanje po rubrici uz obavezno obrazloženje kad se pojedinačna ocjena razlikuje od grupne, izvoz evidencije za žalbu bez tuđih osobnih podataka izvan odobrenog opsega.

## 9. Uloge doprinosa: CRediT prilagođen studentima

Prijedlog od 10 uloga, isti jezik za sve fakultete, nastavnik isključuje uloge koje zadatak nema:

1. Ideja i struktura.
2. Istraživanje i izvori.
3. Podaci i analiza.
4. Pisanje prvog nacrta.
5. Revizija i uređivanje.
6. Vizualizacija: tablice, grafovi, slike, crteži, formule.
7. Provjera točnosti podataka, citata i tvrdnji.
8. Organizacija: plan, rokovi, koordinacija.
9. Prezentacija i obrana.
10. Tehnički rad: kod, mjerenje, laboratorij, teren.

Stupanj po ulozi neobavezno: vodeći, jednaki, podupirući, kao u CRediT-u. Sustav predlaže uloge iz događaja, tim potvrđuje. Prijedlog sustava nikad nije konačan bez potvrde, jer trag ne vidi rad izvan aplikacije. Ista taksonomija za pojedinačni rad opisuje pomoć: lektura, mentor, AI razina.

## 10. Peer evaluacija bez presude

Kriteriji po ponašanju, prilagođeni CATME dimenzijama:

1. Doprinos poslu: napravio dogovorene dijelove na vrijeme.
2. Suradnja: odgovarao, slušao, pomogao drugima.
3. Držanje plana: pratio interne rokove, najavio kašnjenje.
4. Kvaliteta: posao upotrebljiv bez velikog prepravljanja.
5. Znanje i priprema: došao pripremljen, razumio zadatak.

Pravila:

- Opisna ljestvica: ispod dogovorenog, kako je dogovoreno, iznad dogovorenog. Ocjena ispod dogovorenog traži primjer u komentaru.
- Anonimno među studentima, vidljivo nastavniku.
- Formativna na checkpointu ne ulazi u ocjenu. Završna uz predaju.
- Samoprocjena samo za refleksiju. Razlika prema peer ocjeni tema je razgovora, ne broj na kartici.
- Peer ocjena ne računa ocjenu sama. Ako fakultet izričito traži formulu, faktor se ograničava na uzak pojas, objavljuje unaprijed, nastavnik ga može nadjačati uz obrazloženje. Zadano bez formule.
- Zastavice umjesto bodova: svi ocjenjuju jednog ispod dogovorenog, veliko neslaganje ocjenjivača, samoprocjena daleko od peer ocjene, evaluacija nije ispunjena.
- Neispunjena evaluacija ne kažnjava ocjenom po defaultu.

## 11. Modeli ocjene

Nastavnik bira model u zadatku, prije početka, studenti ga vide:

- Model A: ista ocjena za grupu. Kartica služi učenju i rješavanju spora.
- Model B: grupna plus pojedinačna. Proizvod nosi veći dio, pojedinačni dolazi iz uloga, traga, peer evaluacije i obrane. Omjer objavljen unaprijed, nastavnik odlučuje broj, sustav ne računa.
- Model C: samo pojedinačna uz zajednički proizvod. Traži obranu ili refleksiju po članu.

Obrana tuđeg odlomka: član objašnjava odlomak koji nije pisao. Provjerava razumijevanje cjeline i čini podjelu rada bez učenja skupom. Iz ideje-20 najjači paket za pilot čine sjeme po članu, dokaz odbijanja, karta promjene mišljenja i tuđi odlomak, tvoja obrana. Za pilot grupnog rada dovoljna je obrana kao opcija nastavnika, ostalo je faza 6.

## 12. Rubni slučajevi

| Slučaj | Pravilo |
|---|---|
| Jedan član napisao sve, ostali komentirali | Trag to pokazuje, ocjena je nastavnikova odluka, sustav ne kažnjava |
| Član bolestan ili u krizi | Produljenje ili zamjenski zadatak po pravilima fakulteta, zdravstveni detalji se ne objavljuju grupi |
| Član napustio grupu | Članstvo se zatvara s datumom, raniji doprinos ostaje, dijelovi se preraspodjeljuju |
| Novi član došao kasno | Vidi dokument od dolaska, uloge se dogovaraju nanovo |
| Grupa predala, član tvrdi da nije odobrio | Predaja bilježi tko je predao i je li zadatak tražio potvrdu svih |
| Velik dio pisan izvan aplikacije | Deklaracija podrijetla, tihi znak samo bez dorade i objašnjenja, razgovor s članom, ne grupom |
| Član koristio AI iznad razine | Deklaracija po članu i dijelu, odgovornost pojedinačna, bez kolektivne kazne po defaultu |
| Dva člana uređuju isti odlomak | Prije faze 6 prijedlozi i zaključavanje odlomka, sukob prikazan, obje verzije sačuvane. Faza 6 spajanje bez gubitka, autorstvo po događaju i dalje |
| Član obrisao tuđi odlomak | Brisanje je događaj s autorom, odlomak se vraća iz verzije |
| Peer ocjene osvetničke ili dogovorene | Nastavnik vidi imena, neslaganje s tragom je zastavica, ocjene bez primjera vrijede manje |
| Grupa se raspala | Nastavnik razdvaja predaju u pojedinačne uz obrazloženje |
| Student bez grupe | Dodjela ili pojedinačni rad istog zadatka, bez kazne za okolnost |
| Više od 6 članova | Samo uz dopuštenje nastavnika, podgrupe po poglavljima |
| Diktiranje, drugi jezik, pristupačnost | Trag bilježi način unosa bez oznake sumnje |
| Rad samo izvan aplikacije | Plan dijelova i uloge bilježe vanjski posao, privici verzionirani, tim potvrđuje ulogu |

## 13. Privatnost, sigurnost, spor

- Najmanje podataka: trag pisanja u aplikaciji da, kamera, mikrofon, cijeli ekran i druge kartice ne.
- Obrada u EU, jasna oznaka što ide na poslužitelj.
- Pristup po ulozi provjerava poslužitelj, ne samo sučelje. Član vidi svoju grupu, nastavnik svoje kolegije, administrator ne čita radove bez zapisa pristupa.
- Dnevnik pristupa vidljiv studentu: tko je otvorio rad, karticu doprinosa i izvoz.
- Izvoz jednog studenta ne sadrži osobne podatke drugih izvan opsega koji fakultet odobri. Peer komentari izvoze se bez imena ocjenjivača prema studentu.
- Čuvanje i brisanje po ugovoru ustanove i DPIA. Uklanjanje člana ukida pristup, evidencija predanog rada ostaje dok traje rok čuvanja.
- Žalba: student vidi trag, uloge, deklaraciju, ocjenu i obrazloženje. Drugi nastavnik može pogledati isti paket, odluka žalbe se zapisuje.

## 14. Tehnika: prvo asinkrono, pa živo

Početak od živog uređivanja bio bi najteži dio, a najmanje dokazuje pravednost.

Faza 5, pilot jezgra, asinkrona suradnja: zajednički dokument s autorom događaja, prijedlozi izmjene tuđeg odlomka, komentari sa zatvaranjem, zaključavanje odlomka s istekom i oznakom tko ga drži, imenovane verzije, filter po autoru, usporedba verzija, kartica doprinosa na pravim događajima, povelja, plan dijelova, checkpoint, deklaracija po članu, uloge, peer evaluacija.

Faza 6, živo istodobno uređivanje: CRDT, na primjer Yjs, za spajanje bez sukoba i offline rad. Kursori i prisutnost idu prolaznim kanalom i ne ulaze u povijest. Oprez: spajanje ne znači namjeru, pa prijedlozi i odlomci ostaju; poslužitelj mora provjeravati članstvo za svaku sesiju, inače uklonjen član može upisati offline replikom; metapodaci po znaku rastu dokument, treba mjerenje na radu od 30 do 60 stranica; autorstvo se ne izvodi samo iz identifikatora klijenta, događaj nosi račun studenta i sesiju koju poslužitelj potvrđuje.

Uvjet ulaska u fazu 6: kartica doprinosa radi na pravim podacima u pilotu i nastavnici traže živo pisanje.

## 15. Faze i uvjeti gotovo

- Faza 0, odmah: provjera da dva demo studenta u istom dokumentu na stagingu imaju točno zapisanog autora izmjene i zaključanu predaju. Bez toga ništa drugo ne vrijedi.
- Faza 2, nastavnik jezgra: lista grupa po zadatku, status, rok, zastavice. Gotovo kad nastavnik u minuti vidi koje grupe kasne i zašto.
- Faza 5, travanj do svibnja 2027., pilot jezgra: kartica doprinosa spojena, verzije po autoru, povelja, plan dijelova, checkpoint, deklaracija po članu, uloge, peer formativna i završna, modeli ocjene A i B, izvoz evidencije. Gotovo kad nastavnik ocjenjuje pravi grupni zadatak iz kartice bez čitanja svih verzija, nijedan student ne vidi postotak ni rang, spor se rješava iz traga, sve radi na mobitelu.
- Faza 6, pilot i nakon plaćenog pilota: živo uređivanje s kursorima, grana odlomka, grupni replay s trakama, obrana tuđeg odlomka u aplikaciji, sjeme po članu, karta promjene mišljenja, model C u punom obliku. Gotovo kad offline spajanje ne gubi tekst, uklonjen član ne može upisati, dug rad ostaje brz i autorstvo je točno nakon spajanja.

Svaka faza: testovi, zlatni grupni radovi, bez lažnog znaka na poštenom grupnom radu, prag neaktivnosti mjeren u pilotu, ne prije.

## 16. Numerirane jedinstvene funkcije grupnog rada

Jedinstveno znači kombinacija nije nađena u pregledanim izvorima, ne da svaki dio ne postoji negdje. Oznaka GR, faza u zagradi. Ovdje su prvih 48 funkcija. Nove funkcije GR-49 do GR-124 su u dijelu 17, po krugovima. Faza 5 je pilot jezgra, faza 6 pilot i nakon plaćenog pilota, faza 7 širenje tek kad pilot pokaže potrebu i kad fakultet to traži.

1. GR-01 Kartica doprinosa po vrsti posla, bez postotka, ranga i zbroja. (5)
2. GR-02 Uloge doprinosa prilagođene studentima, predložene iz traga, potvrđene od tima, neslaganje vidljivo. (5)
3. GR-03 Autorstvo odlomka po vrsti: prvi nacrt, revizija, izvor, uređivanje, provjera. (5)
4. GR-04 Prepisivanje tuđeg odlomka ne briše izvornog autora. (5)
5. GR-05 Verzije po autoru: filter, istaknuti dijelovi člana, usporedba po autoru promjene. (5)
6. GR-06 Premještanje odlomka nije brisanje i ponovno pisanje. (5)
7. GR-07 Povelja grupe u 6 polja, potvrđena od svih. (5)
8. GR-08 Plan dijelova s odgovornim članom, uključujući nevidljiv posao. (5)
9. GR-09 Checkpoint na pola s tragom vidljivim grupi samoj, prije roka. (5)
10. GR-10 Formativna peer ocjena na checkpointu, bez utjecaja na ocjenu. (5)
11. GR-11 Završna peer ocjena po ponašanju, anonimna među studentima, vidljiva nastavniku. (5)
12. GR-12 Ocjena ispod dogovorenog traži primjer. (5)
13. GR-13 Samoprocjena samo za refleksiju, razlika prema peer ocjeni kao tema razgovora. (5)
14. GR-14 Zastavice za razgovor umjesto bodova. (5)
15. GR-15 Blaga poruka podrške grupi prije zastavice nastavniku. (5)
16. GR-16 Deklaracija AI po članu i dijelu, zbirna se sklapa sama. (5)
17. GR-17 Član koji odbije AI ne snosi dodatni teret. (5)
18. GR-18 Tihi znak zalijepljenog dijela veže se uz člana koji je dio unio, ne cijelu grupu. (5)
19. GR-19 Deklariran unos dijela pisanog izvan aplikacije, bez oznake sumnje. (5)
20. GR-20 Prijedlog izmjene tuđeg odlomka s odlukom i razlogom odbijanja. (5)
21. GR-21 Komentar zatvoren odlukom. (5)
22. GR-22 Zaključavanje odlomka s oznakom tko ga drži. (5)
23. GR-23 Predaja bilježi tko je predao, tko potvrdio, otisak verzije, potvrda svim članovima. (5)
24. GR-24 Modeli ocjene A, B i C objavljeni u zadatku prije početka. (5)
25. GR-25 Obrazloženje obavezno kad se pojedinačna ocjena razlikuje od grupne. (5)
26. GR-26 Razdvajanje grupne predaje u pojedinačne uz obrazloženje. (5)
27. GR-27 Izlazak člana ne briše raniji doprinos, članstvo ima interval. (5)
28. GR-28 Izvoz evidencije za žalbu bez tuđih osobnih podataka izvan odobrenog opsega. (5)
29. GR-29 Dnevnik pristupa kartici doprinosa vidljiv studentu. (5)
30. GR-30 Isti zapis o studentu za studenta i nastavnika, bez tajnog dosjea. (5)
31. GR-31 Vanjski posao u planu: teren, laboratorij, mjerenje, verzionirani privici. (5)
32. GR-32 Negativne kontrole pravila znaka: pošten grupni, diktiran i tehnički rad bez lažnog znaka. (5)
33. GR-33 Grupni replay s trakama po članu, gradnja na tuđem odlomku kao veza. (6)
34. GR-34 Grana odlomka, spajanje kao događaj s autorima obje strane. (6)
35. GR-35 Odbačena grana teksta kao dokaz razmatranja, ne greška. (6)
36. GR-36 Živo uređivanje s kursorima, prisutnost prolazna, ne ulazi u povijest. (6)
37. GR-37 Offline rad pa spajanje bez gubitka, autorstvo točno nakon spajanja. (6)
38. GR-38 Uklonjen član ne može upisati ni offline replikom. (6)
39. GR-39 Sjeme po članu, zajednički zaključak mora koristiti svako sjeme. (6)
40. GR-40 Rotacija uloga s tragom po ulozi. (6)
41. GR-41 Dokaz neslaganja grupe: stavovi prije rasprave, odluka i razlog. (6)
42. GR-42 Tuđi odlomak, tvoja obrana, u aplikaciji ili usmeno. (6)
43. GR-43 Štafeta odlomaka: tvrdnja, dokaz, prigovor, zaključak, trag po koraku. (6)
44. GR-44 Grupno odbijanje izvora, svaki član drugi razlog, manjinski razlog vidljiv. (6)
45. GR-45 Karta promjene mišljenja: čiji se stav promijenio i zbog čijeg argumenta. (6)
46. GR-46 Zamjena nacrta među grupama uz objašnjenje zaokreta. (6)
47. GR-47 Proračun riječi po dijelu kao alat rasprave, ne ocjena. (6)
48. GR-48 Sentiment check grupe, nastavnik vidi trend, ne pojedinačne odgovore po defaultu. (6)


## 17. Proširenje u krugovima: GR-49 do GR-124

Pravilo krugova: svaki krug mijenja kut gledanja, a ne samo riječi. Nova funkcija mora donijeti novog aktera, novi trenutak u životu zadatka, novu vrstu dokaza ili novu odluku koju netko mora donijeti. Ako je samo drugi prikaz iste stvari, ne dobiva broj. Faza u zagradi: 5 pilot jezgra, 6 pilot i nakon plaćenog pilota, 7 širenje.

Poštena granica cijelog proširenja: ovo je popis mogućnosti iz javnih izvora i iz logike zadatka, ne popis obećanja. Većina funkcija iz faza 6 i 7 ne smije ući u pilot. Pilot i dalje stoji ili pada na kartici doprinosa spojenoj na prave podatke.

### 17.1 Krug 1: formiranje grupe i početak, GR-49 do GR-58

Prvih 48 funkcija počinje kad grupa već postoji. Ovaj krug pita kako grupa nastaje. CATME Team-Maker pokazuje da se sastav može slagati po kriterijima nastavnika, na primjer raspored, vještine i razina predznanja, ali svaki kriterij nosi rizik diskriminacije ako se uzme bez razloga. Zato zadano samo dostupnost i vještine vezane uz zadatak, osjetljivi podaci ne.

49. GR-49 Upitnik dostupnosti prije formiranja: slobodna vremena, vremenska zona, pristup računalu i internetu, samo koliko treba za raspored. (5)
50. GR-50 Prijedlog sastava grupe s vidljivim kriterijima i razlogom, nastavnik mijenja bez objašnjenja sustavu. Bez osjetljivih kriterija po defaultu. (6)
51. GR-51 Privatna poruka nastavniku s kim student ne može raditi, bez razloga koji bi išao grupi. (5)
52. GR-52 Preferencije tema: grupa rangira teme, dodjela sprječava dvije grupe na istoj temi kad zadatak to traži. (6)
53. GR-53 Kalendar nedostupnosti prikazan samo kao slobodan ili zauzet, bez razloga odsutnosti. (5)
54. GR-54 Vještine i cilj učenja po članu: što znam, što želim naučiti. Plan dijelova ne smije sav posao dati najjačem članu. (5)
55. GR-55 Vođeni prvi sastanak: upoznavanje, očekivanja, kako se daje prigovor, kome se javlja zapinjanje. (6)
56. GR-56 Probni mini zadatak prije pravog, kratka zajednička vježba čiji se trag ne ocjenjuje. (6)
57. GR-57 Zamjena grupe u prvom tjednu bez kazne, student nosi samo vlastite bilješke, ne tuđi nacrt. (5)
58. GR-58 Popis čekanja za studente bez grupe, s rokom do kojeg nastavnik mora dodijeliti grupu ili pojedinačni rad. (5)

### 17.2 Krug 2: koordinacija i komunikacija, GR-59 do GR-68

Dokument bez koordinacije postaje hrpa odlomaka. Cadmus ima ploču zadataka, ali ploča odvojena od dokumenta lako postane kazalište: kartica kaže gotovo, teksta nema. Zato se zadatak zatvara vezom na verziju.

59. GR-59 Ploča zadataka povezana s dijelovima rada. Zadatak se zatvara vezom na verziju ili privitak, ne samim klikom gotovo. (5)
60. GR-60 Kratki status grupe u tri retka: napravljeno, sljedeće, zapelo. Piše se na checkpointu, ne svaki dan. (5)
61. GR-61 Sastanak s dnevnim redom, odlukama i zadacima koji ulaze u plan dijelova. Bilješke imaju autora i verziju. (6)
62. GR-62 Odluka bez sastanka: prijedlog, rok za prigovor, pravilo što znači šutnja zapisano u povelji prije spora. (6)
63. GR-63 Podsjetnik po ovisnosti dijelova: dio koji čeka drugi dio javlja se odgovornim članovima, ne cijeloj grupi. (6)
64. GR-64 Eskalacija zapinjanja u koracima: grupa, pa mentor, pa nastavnik, svaki korak s rokom odgovora. (5)
65. GR-65 Privremena zamjena odgovornog člana kad član ne odgovara, uz zapis i mogućnost povratka na dio. (5)
66. GR-66 Zajednički rječnik pojmova grupe, definicija ima autora i verziju i koristi se u tekstu rada. (6)
67. GR-67 Pitanje nastavniku vezano uz dio rada. Opći odgovor postaje vidljiv svim grupama, bez imena grupe koja je pitala. (5)
68. GR-68 Zbirne obavijesti umjesto poruke za svaku izmjenu, postavke po članu, tišina izvan dogovorenih sati. (5)

### 17.3 Krug 3: druge grupe, mentor i vanjski glas, GR-69 do GR-78

Prvih 48 funkcija gleda unutar grupe. Ovaj krug otvara grupu prema van, ali s granicama pristupa. Canvas i Moodle pokazuju da je recenzija među grupama u LMS alatima slabo pokrivena ili ručna, što je prilika, ali i upozorenje da je alokacija recenzija težak posao.

69. GR-69 Recenzija rada druge grupe po rubrici, grupa autora anonimna recenzentima, imena vidljiva nastavniku. (6)
70. GR-70 Kalibracija recenzenta na primjeru prije prave recenzije, povratna informacija o kvaliteti recenzije. (6)
71. GR-71 Odgovor grupe na recenziju: prihvaćeno, djelomično ili odbijeno s razlogom, svaka stavka vezana uz novu verziju ili odluku. (6)
72. GR-72 Mentor vidi samo pozvane dijelove i checkpoint, pristup ima rok isteka i zapis u dnevniku pristupa. (5)
73. GR-73 Vanjski partner ili klijent daje povratnu informaciju na proizvod, bez pristupa tragu, ulogama i peer ocjenama. (7)
74. GR-74 Usporedba dviju grupa na istoj temi u nastavi: razlike u pristupu i dokazima, bez rangiranja grupa. (6)
75. GR-75 Gostujući kritičar za metodu ili struku komentira dio rada, ne ocjenjuje članove. (7)
76. GR-76 Formativna ocjena kvalitete primljene recenzije, služi učenju recenzenta, ne ocjeni autora rada. (6)
77. GR-77 Skriveni identitet grupe tijekom recenzije, otkrivanje tek nakon ocjene i samo ako nastavnik dopusti. (6)
78. GR-78 Obrana pred drugom grupom, pitanja i odgovori bilježe se uz odlomak na koji se odnose. (6)

### 17.4 Krug 4: pristupačnost, jezik i uređaji, GR-79 do GR-88

Suradnja koja radi samo za studenta s dobrim vidom, brzim internetom i materinjim jezikom nije pravedna suradnja. Istraživanje Co11ab pokazuje da korisnici čitača ekrana u živom zajedničkom pisanju trebaju znati tko mijenja što i gdje, a to klasični kursori ne daju.

79. GR-79 Sažetak promjena za čitač ekrana: tko je izmijenio koji dio od zadnjeg čitanja, čitljiv redoslijedom dijelova. (5)
80. GR-80 Navigacija tipkovnicom kroz komentare, prijedloge, verzije i karticu doprinosa, bez miša. (5)
81. GR-81 Autor se ne označava samo bojom: ime, oznaka i uzorak uz svaku boju, provjera kontrasta prije pilota. (5)
82. GR-82 Provjera čitljivosti uputa zadatka prije objave, jednostavan jezik, rok i rubrika na jednom mjestu. (5)
83. GR-83 Višejezični nacrt: bilješke na jeziku člana ostaju, prijevod je događaj s prevoditeljem i izvornikom. (6)
84. GR-84 Titlovi i transkript za audio i video priloge grupe, autor transkripta vidljiv, ispravak je nova verzija. (5)
85. GR-85 Rad na slaboj vezi: tekst se sinkronizira prije slika i privitaka, stanje sinkronizacije vidljivo po dijelu. (5)
86. GR-86 Mobilni način recenzije: jedan odlomak, jedna odluka, bez vodoravnog pomicanja i bez sitnih meta za prst. (5)
87. GR-87 Prilagodbe bez otkrivanja dijagnoze grupi: produljeno vrijeme peer evaluacije, veći font, mirnije obavijesti. (5)
88. GR-88 Glasovni komentar s transkriptom koji autor ispravi prije slanja, glas se ne čuva dulje nego što zadatak traži. (6)

### 17.5 Krug 5: integritet, izvori, podaci i pomoć izvana, GR-89 do GR-98

Grupni rad briše granicu između dopuštene suradnje i nedopuštenog dijeljenja. Sveučilišne upute o koluziji pokazuju da studenti tu granicu često ne vide. Zadatak je mora napisati primjerima, ne općom zabranom.

89. GR-89 Granica suradnje u zadatku primjerima: što se smije dijeliti s drugim grupama, što ne, što se mora deklarirati. (5)
90. GR-90 Dvostruka provjera citata: jedan član dodaje izvor, drugi potvrđuje citat u izvorniku, obje radnje u tragu. (5)
91. GR-91 Popis literature zaključan uz predaju, promjena nakon roka znači novu predaju, stara ostaje. (5)
92. GR-92 Sirovi podaci samo za čitanje, čišćenje i izbacivanje podataka je nova verzija s razlogom. (6)
93. GR-93 Reproducibilnost tablice i grafa: vezani uz podatke i korake izrade, drugi član ih može ponoviti iz zapisa. (6)
94. GR-94 Suglasnost ispitanika i anonimizacija prije dijeljenja materijala s grupom, osjetljivi materijal ne ulazi u zajednički dokument. (5)
95. GR-95 Licenca i dopuštenje za tuđu sliku, kod, upitnik i podatke zapisani uz dio u kojem se koriste. (5)
96. GR-96 Zajednički AI upit grupe u granicama razine kolegija: tko ga je postavio, što je grupa uzela, što je odbacila i zašto. Bez postotka i bez ocjene člana iz toga. (6)
97. GR-97 Provjera sumnjivog citata od drugog člana prije predaje, rezultat je zadatak ispravka za grupu, ne oznaka na članu. (5)
98. GR-98 Deklaracija vanjske pomoći po vrsti: tutor, tvrtka, obitelj, drugi student izvan grupe. Vrsta pomoći da, privatni detalji ne. (5)

### 17.6 Krug 6: ocjenjivanje, moderacija i žalba, GR-99 do GR-108

Peer ocjena pomaže učenju, ali meta-analize pokazuju umjeren učinak i nesavršeno slaganje s nastavnikovom ocjenom. Zato peer ostaje jedan izvor među tri, a moderacija i slijepa ocjena proizvoda štite od pristranosti kartice.

99. GR-99 Moderacija drugog nastavnika na uzorku grupa, razlike se rješavaju prije objave ocjena. (6)
100. GR-100 Slijepa ocjena proizvoda odvojena od kartice doprinosa, tek nakon nje pojedinačna prilagodba uz obrazloženje. (6)
101. GR-101 Rubrika proizvoda i rubrika procesa odvojene, proces ne nadoknađuje nepostojeći proizvod automatski. (5)
102. GR-102 Primjeri ocjenjenih radova uz dopuštenje autora, za kalibraciju grupe prije početka rada. (6)
103. GR-103 Povratna informacija po članu privatna, grupna povratna informacija odvojena i vidljiva svima u grupi. (5)
104. GR-104 Ispravak nakon povratne informacije kao nova verzija, usporedba sa starom vidljiva nastavniku i grupi. (6)
105. GR-105 Žalba jednog člana kao postupak: rok, drugi ocjenjivač, paket dokaza po pravilu, odluka zapisana. Žalba ne otvara peer komentare drugih članova. (5)
106. GR-106 Ocjena se objavljuje svim članovima istodobno, peer evaluacija se zatvara prije objave. (5)
107. GR-107 Predaja nedovršenog rada uz izjavu što nedostaje i zašto, bez lažnog prikazivanja završetka. (5)
108. GR-108 Ponovni upis kolegija: stara grupa, stari trag i stare peer ocjene ne ulaze u novu grupu. (6)

### 17.7 Krug 7: analitika i poboljšanje zadatka, GR-109 do GR-116

Analitika učenja bez etičkih pravila postaje nadzor. Smjernice za etiku analitike učenja traže transparentnost, svrhu, pristup studenta vlastitim podacima i mogućnost dodavanja konteksta. Zato ovaj krug gleda zadatak i kolegij, ne rangira studente.

109. GR-109 Pregled kolegija bez rangiranja grupa: na kojim dijelovima i checkpointima zadatak zapinje. (6)
110. GR-110 Znak preopterećenog zadatka: mnogo grupa kasni na istom mjestu, poruka nastavniku da provjeri upute i rok, ne studentima da su spori. (6)
111. GR-111 Provjera pristranosti zastavica po načinu unosa, jeziku i uređaju, samo agregirano i samo za ispravak pravila. (6)
112. GR-112 Kontekst uz trag: student dodaje bilješku da je radio na terenu ili izvan aplikacije, događaji se ne mijenjaju. (5)
113. GR-113 Istraživačka uporaba podataka samo uz odobrenje ustanove i pristanak gdje je potreban, odvojeno od ocjene. (7)
114. GR-114 Agregirani izvoz za fakultet bez malih skupina u kojima bi se član mogao prepoznati. (6)
115. GR-115 Provjera dviju verzija uputa zadatka samo formativno, ista rubrika, isti rok i ista ocjena za sve. (7)
116. GR-116 Revizija pravila zastavica nakon pilota, s javnim zapisom što je promijenjeno, zašto i na kojim podacima. (6)

### 17.8 Krug 8: nakon predaje, prava i portfelj, GR-117 do GR-124

Rad ne završava ocjenom. Studenti ga žele pokazati poslodavcu, objaviti ili nastaviti, a tuđa prava i suglasnost svih autora postaju pitanje. Sveučilišne upute o studentskom autorskom pravu pokazuju da za objavu grupnog rada treba suglasnost svih koji su ga stvorili.

117. GR-117 Dogovor o autorskim pravima i objavi prije početka: tko mora dati suglasnost, što se smije pokazati vani. (5)
118. GR-118 Portfelj člana: odabrani dijelovi, potvrđene uloge i refleksija, bez tuđih peer ocjena i bez traga drugih članova. (6)
119. GR-119 Javna verzija rada nakon ocjene, uklonjeni osobni podaci, suglasnost svih autora zapisana. (6)
120. GR-120 Arhiva grupe samo za čitanje do isteka roka čuvanja, zatim brisanje po ugovoru ustanove, s zapisom brisanja. (5)
121. GR-121 Nastavak rada u sljedećem semestru kao nova verzija vezana uz staru predaju, povijest se ne prepisuje. (6)
122. GR-122 Preporuka nastavnika vezana uz potvrđene uloge, student bira što šalje poslodavcu. (7)
123. GR-123 Otvoreni obrazovni materijal: grupa bira licencu tek nakon ocjene, uz suglasnost svih i provjeru tuđeg materijala. (7)
124. GR-124 Prijenos u drugi sustav u otvorenom formatu: dokument, imenovane verzije, uloge, deklaracije i predaja. (6)

### 17.9 Krug 9: pokušaj dalje i zašto se stalo

Deveti krug rađen je istim pravilom: novi akter, novi trenutak, nova vrsta dokaza ili nova odluka. Dao je 14 kandidata i nijedan nije prošao.

| Kandidat iz kruga 9 | Zašto nije nova funkcija |
|---|---|
| Bodovi za komentare i izmjene | GR-01 i GR-14, količina ne nosi ocjenu, potiče igranje traga |
| Ljestvica najaktivnijeg člana | Krši dio 5.1, rang i medalje zabranjeni |
| Chat unutar aplikacije | Varijanta GR-60 do GR-62, uz rizik nadzora privatne komunikacije |
| Video sastanak u aplikaciji | Varijanta GR-61, Ductura ne mora graditi video |
| AI sažetak tko je što radio | GR-01 i GR-02, sažetak bi sakrio dokaz i mogao pogriješiti bez traga |
| Automatsko otkrivanje člana koji ne radi | GR-14 zastavica za razgovor, automatska oznaka osobe zabranjena u dijelu 5.1 |
| Emoji reakcije na odlomke | GR-48 sentiment i GR-21 komentar s odlukom |
| Bedževi za suradnju | Rang u drugom obliku, krši dio 5.1 |
| Gantt prikaz plana | Prikaz GR-08 i GR-59, nije nova odluka ni dokaz |
| Dnevni podsjetnik svima | GR-63 i GR-68, češći podsjetnik nije nova funkcija |
| Prijevod cijelog rada jednim klikom | GR-83, uz gubitak izvornika i autora prijevoda |
| Glasovanje za najboljeg člana | Peer ocjena i rang, GR-11 i zabrana ranga |
| Toplinska karta aktivnosti po satu | GR-33 replay, uz rizik da se vrijeme u aplikaciji čita kao rad |
| Predviđanje ocjene grupe | GR-99 do GR-101 moderacija, predviđanje bi postalo presuda prije predaje |

Zaključak zaustavljanja: nakon 8 krugova i 76 novih funkcija, novi kandidati su duplikati, varijante sučelja ili kršenja načela bez postotka, bez ranga i bez automatske presude. To je zasićenje unutar ovog opsega, grupni pisani zadatak na fakultetu. Nije dokaz da izvan opsega nema ničega. Novi krug ima smisla tek s novim ulazom: podaci iz pilota, razgovori s nastavnicima po strukama, ili nova vrsta zadatka poput laboratorija, kliničke prakse ili terenskog rada s vanjskim partnerom.

Redoslijed vrijednosti iz proširenja, za pilot i odmah nakon njega: GR-59 ploča zadataka vezana uz verziju, GR-67 pitanje nastavniku vidljivo svim grupama, GR-79 do GR-81 pristupačnost, GR-89 granica suradnje primjerima, GR-101 odvojene rubrike, GR-112 kontekst uz trag i GR-117 dogovor o pravima prije početka. Ostalo čeka dokaz iz pilota da nastavnici to traže.


### 17.10 Krug 10: način suradničkog pisanja i svijest o radu drugih, GR-125 do GR-132

Prvih 124 funkcija pretpostavlja jedan način rada: svi pišu dijelove. Literatura o suradničkom pisanju razlikuje načine koji ostavljaju potpuno različit trag: jedan pisac za grupu, sekvencijalno dodavanje, paralelno pisanje dijelova, slojevito po ulogama i reaktivno istodobno pisanje. Ako sustav ne zna koji je način grupa odabrala, trag jednog pisca izgleda kao besplatna vožnja ostalih, a zapravo je dogovor. Zato se način bira unaprijed i trag se tumači prema njemu.

125. GR-125 Izbor načina suradnje u zadatku ili povelji: jedan pisac, sekvencijalni, paralelni, slojeviti po ulogama ili reaktivni, s razlogom. Kartica doprinosa tumači trag prema odabranom načinu. (5)
126. GR-126 Promjena načina suradnje na checkpointu, s razlogom i novim planom dijelova. Stari trag se ne tumači po novom načinu unatrag. (6)
127. GR-127 Gruba svijest o radu drugih: tko radi na kojem dijelu i što je nedavno promijenjeno, bez minuta, bez nadzora prisutnosti i bez povijesti gledanja. (6)
128. GR-128 Integracijski prolaz: jedan član spaja dijelove u jedan glas i argument, odluke spajanja vidljive su uz verziju, izvorni dijelovi i autori ostaju. (6)
129. GR-129 Mapa argumenata grupe: tvrdnje, dokazi, prigovori i praznine bez dokaza, vezani uz odlomke. Praznina je zadatak, ne ocjena člana. (6)
130. GR-130 Registar otvorenih pitanja grupe: pitanje, odgovoran član, do kada, odgovor ili odluka da pitanje ostaje otvoreno u radu. (6)
131. GR-131 Dvostruko čitanje prije predaje: svaki dio pročita član koji ga nije pisao, potvrda čitanja i najmanje jedna primjedba ili izjava da primjedbe nema. (6)
132. GR-132 Čitanje cijelog rada kao cjeline na checkpointu, bilješka o protoku i ponavljanjima, ne samo provjera vlastitog dijela. (6)

### 17.11 Krug 11: struke i vrste artefakta izvan seminarskog teksta, GR-133 do GR-144

Seminarski rad nije jedini grupni zadatak na fakultetu. Laboratorij, praksa, teren, kod, model, studio, prijevod i simulacija ostavljaju dokaz koji nije odlomak teksta. Ovaj krug ne gradi svaku struku, nego definira vrstu događaja i dokaza po artefaktu, da kartica doprinosa ne svede tehnički, klinički ili dizajnerski posao na tipkanje.

133. GR-133 Laboratorijski dnevnik grupe: mjerenje, instrument, uvjeti, tko je mjerio i tko provjerio. Neuspjeli pokus ostaje u dnevniku s razlogom, ne briše se. (7)
134. GR-134 Klinička praksa i vježba sa slučajem: anonimizirani slučaj, radnja i mentor s terena koji je potvrđuje, bez podataka pacijenta u zajedničkom dokumentu. (7)
135. GR-135 Terenski zapis: bilješka nastala na licu mjesta odvojena od naknadne obrade, gruba lokacija samo ako zadatak traži, fotografija uz dopuštenje osobe ili vlasnika prostora. (7)
136. GR-136 Kod kao artefakt: veza na repozitorij, zahtjev za spajanje i pregled koda kao događaji doprinosa, parno programiranje s ulogama vozača i navigatora i rotacijom. Bez brojanja linija koda kao doprinosa. (7)
137. GR-137 Proračunski model i tablica: pretpostavke odvojene od rezultata, promjena formule ima autora i razlog, drugi član provjerava osjetljivost rezultata na pretpostavku. (7)
138. GR-138 Studio i dizajn: iteracije skice, modela i crteža kao verzije, kritika na critu vezana uz verziju na koju se odnosi, odgovor grupe na kritiku kao nova verzija. (7)
139. GR-139 Prijevod kao grupni rad: izvorni segment, prevoditelj, revizor i terminološka odluka po segmentu, faze provjere odvojene od prijevoda. (7)
140. GR-140 Pravna i poslovna simulacija: uloge stranaka, podnesak i replika kao odvojeni događaji, etička granica zastupanja zapisana u uputama zadatka. (7)
141. GR-141 Prezentacija, poster, video i podcast: scenarij, snimanje, montaža i proba kao vrste posla u planu, povratna informacija s probe vezana uz verziju scenarija. (6)
142. GR-142 Dokaz, izvod i tehnički crtež: korak dokaza ima autora, drugi član provjerava korak ili nudi protuprimjer, ispravak ne briše izvorni korak. (7)
143. GR-143 Anketa i intervju: vodič, transkript i kodiranje u paru, neslaganje kodera bilježi se i rješava dogovorom, ne prosjekom. (7)
144. GR-144 Poslovni slučaj za klijenta: brief, pretpostavke o tržištu i financijski model odvojeni od preporuke, preporuka mora pokazati na kojim pretpostavkama stoji. (7)

### 17.12 Krug 12: međunarodna, međufakultetska i interdisciplinarna grupa, GR-145 do GR-152

COIL i virtualna razmjena spajaju studente dviju ustanova u jednu grupu, obično tri do osam tjedana, s ocjenom na matičnoj ustanovi. To donosi aktere kojih prvih 124 funkcija nema: drugog nastavnika, drugi kalendar, drugi jezik i drugog voditelja obrade podataka.

145. GR-145 Dva nastavnika i dvije ocjene nad jednim proizvodom: zajednički zadatak i rubrika, svaki nastavnik ocjenjuje svoje studente, razlike u ocjeni istog proizvoda vidljive su nastavnicima, ne studentima kao spor. (7)
146. GR-146 Kalendar dviju ustanova u planu grupe: praznici, ispitni rokovi i vremenske zone, rok predaje prikazan u obje zone s datumom, ne samo satom. (7)
147. GR-147 Jezik suradnje dogovoren u povelji: jezik dokumenta, tko piše sažetak na drugom jeziku, procesne bilješke na jeziku člana ne kažnjavaju se. (7)
148. GR-148 Norme komunikacije u povelji bez stereotipa: oslovljavanje, izravnost prigovora, rok odgovora i što znači šutnja, dogovoreno među članovima, ne pripisano kulturi. (7)
149. GR-149 Gostujući student na kratkom boravku: ulazak i izlazak usred zadatka, prijenos dijela drugom članu s bilješkom, ocjena za razdoblje boravka po pravilima matične ustanove. (7)
150. GR-150 Potpis struke po dijelu u interdisciplinarnoj grupi: koji član i koja struka stoje iza tvrdnje, granica struke zapisana, dio bez potpisa struke ne ulazi u predaju. (7)
151. GR-151 Zajednički prostor dviju ustanova: tko je voditelj obrade, gdje su podaci, prijenos izvan EU isključen po defaultu, pristup prestaje završetkom razmjene. (7)
152. GR-152 Potvrda međunarodne suradnje vezana uz potvrđene uloge i proizvod, bez ocjene i bez usporedbe s drugim studentima, za portfelj i mikro-vjerodajnicu ustanove. (7)

### 17.13 Krug 13: AI kao sudionik, ne autor, GR-153 do GR-160

Prvih 124 funkcija tretira AI kao pomoć koju član deklarira. Novija praksa stavlja AI u grupu kao sugovornika, kritičara ili simuliranog klijenta, uz rizik da grupa prepusti AI-ju koordinaciju i mišljenje. Pravilo ovog kruga: AI smije pitati i prigovarati, ne smije pisati u dokument, dodjeljivati posao ni ocjenjivati članove.

153. GR-153 AI sugovornik s dodijeljenom ulogom: đavolji odvjetnik, kritičar metode ili prvi čitatelj. AI piše samo u odvojeni prostor rasprave, ne u dokument rada. (6)
154. GR-154 Zabranjene AI uloge u grupi: AI ne dodjeljuje zadatke članovima, ne ocjenjuje doprinos, ne posreduje u sukobu i ne piše peer ocjenu. (6)
155. GR-155 Grupna provjera AI tvrdnje: tvrdnja, izvor koji je grupa sama našla, protuprimjer ako postoji, odluka prihvatiti ili odbaciti s razlogom. (6)
156. GR-156 AI sažetak sastanka samo uz pristanak svih članova, član ispravlja sažetak prije nego postane bilješka, izvorne bilješke ostaju. (6)
157. GR-157 Simulirani klijent, pacijent ili ispitanik za vježbu, jasno označen kao simulacija u svakom zapisu, simulacija nije dokaz ni izvor u radu. (7)
158. GR-158 Deklaracija AI alata izvan Ductura po članu: alat i svrha uporabe, bez sadržaja privatnih razgovora i bez obveze predaje cijelog razgovora. (6)
159. GR-159 Matrica AI razine po fazi zadatka: ideja, izvori, nacrt, revizija i prezentacija mogu imati različitu dopuštenu razinu, matrica vidljiva prije početka. (5)
160. GR-160 Registar AI pogrešaka grupe: izmišljen izvor, pogrešan podatak ili kriva tvrdnja koju je grupa uhvatila, ispravak i što je grupa naučila. Registar služi učenju, ne kazni člana koji je upit postavio. (6)

### 17.14 Krug 14: sukob, popravak i psihološka sigurnost, GR-161 do GR-168

Zastavica i eskalacija već postoje, ali sukob oko doprinosa ima vlastitu dinamiku: istraživanje na studentima pokazuje da sukob oko doprinosa šteti izvedbi preko psihološke sigurnosti. Zato ovaj krug razlikuje vrstu sukoba i gradi popravak prije kazne.

161. GR-161 Vrsta sukoba zapisana prije intervencije: sukob oko zadatka, procesa ili odnosa. Svaka vrsta ima drugu intervenciju i ne ulazi automatski u peer ocjenu. (5)
162. GR-162 Posredovanje neutralne osobe u koracima: zapisuje se samo dogovor i rokovi, ne sadržaj razgovora, dogovor ulazi u plan dijelova. (6)
163. GR-163 Popravni plan člana umjesto kazne: konkretan dio, rok, podrška koju grupa ili nastavnik daje i provjera na checkpointu. (5)
164. GR-164 Zaštita od odmazde: promjena uloga, dijelova ili peer ocjena nakon prigovora ili žalbe vidljiva je nastavniku s vremenom promjene. (6)
165. GR-165 Povjerljivi kanal brige nastavniku, odvojen od peer ocjene: student opisuje problem, nastavnik odlučuje prag djelovanja, kanal se ne koristi za anonimne optužbe bez provjere. (6)
166. GR-166 Prekid suradnje bez utvrđivanja krivnje: grupa se razdvaja, dijelovi i trag se prenose, ocjena do prekida po objavljenom pravilu zadatka. (6)
167. GR-167 Povratak člana nakon sukoba ili dulje odsutnosti: reintegracijski dogovor, novi plan dijelova, stari formativni zapisi ne prate člana kao etiketa. (6)
168. GR-168 Provjera psihološke sigurnosti grupe: smije li se prigovoriti bez posljedica, nastavnik vidi samo zbirni trend grupe bez imena i samo kad grupa ima dovoljno članova da se odgovor ne može pripisati. (6)

### 17.15 Krug 15: velike kohorte i opterećenje nastavnika, GR-169 do GR-176

Kartica doprinosa koja radi za pet grupa može pasti na tristo studenata. Oralna obrana svih studenata na velikoj kohorti košta desetke sati, pa uzorkovanje i trijaža moraju biti pravilo zadatka, a ne improvizacija nastavnika.

169. GR-169 Trijaža grupa za nastavnika: prvo grupe sa zastavicom i grupe iz uzorka za moderaciju, ostale samo status. Redoslijed trijaže nije rang grupa i ne prikazuje se studentima. (6)
170. GR-170 Uzorkovanje obrane objavljeno unaprijed: svi se pripremaju, obranu radi nasumičan uzorak i grupe sa zastavicom, jednakovrijedna alternativa za studenta koji ne može usmeno. (6)
171. GR-171 Tim ocjenjivača: asistenti i drugi nastavnici s kalibracijom na istim primjerima, dodjela grupa ocjenjivaču i izjava o sukobu interesa. (6)
172. GR-172 Predložak povratne informacije mora sadržavati primjer iz rada grupe prije slanja, sustav ne šalje generičku povratnu informaciju bez primjera. (6)
173. GR-173 Raspored obrana i prezentacija s pristupačnim terminima i zamjenom termina bez kazne, termin se ne dodjeljuje samo po brzini prijave. (6)
174. GR-174 Provjera potpunosti predaje prije roka: nedostaje li dio, deklaracija ili popis literature prema uputama. Provjera potpunosti nije ocjena kvalitete. (5)
175. GR-175 Mjerenje vremena ocjenjivanja samo zbirno po zadatku, za planiranje opterećenja nastavnika, bez nadzora pojedinog nastavnika. (7)
176. GR-176 Prijenos zadatka sljedećem nastavniku: upute, rubrika, primjeri i bilješka što je zapinjalo, bez osobnih podataka studenata iz prošle kohorte. (6)

### 17.16 Krug 16: ishodi učenja, ECTS opterećenje i akreditacija, GR-177 do GR-184

Fakultet ne kupuje samo pravedniju ocjenu, nego i dokaz za akreditaciju i reviziju ECTS opterećenja. Ovaj krug veže grupni zadatak uz ishode i planirano opterećenje, bez mjerenja minuta studenta.

177. GR-177 Mapa ishoda zadatka: svaki dio i uloga vezani uz ishod kolegija, student vidi zašto dio radi i koji dokaz ishod traži. (6)
178. GR-178 Planirano opterećenje po dijelu u satima procjene nastavnika, usporedba ukupnog opterećenja s ECTS bodovima kolegija prije objave zadatka. Procjena nije mjerenje studenta. (6)
179. GR-179 Dobrovoljni zbirni zapis stvarnog opterećenja nakon predaje, samo agregirano za reviziju ECTS, ne ulazi u ocjenu člana ni grupe. (7)
180. GR-180 Paket dokaza za akreditaciju: anonimizirani uzorak radova po razini postignuća, rubrika, zapis moderacije i promjena zadatka koja je iz dokaza proizašla. (7)
181. GR-181 Zatvaranje petlje vidljivo studentima: što je prošla kohorta pokazala i što je u zadatku promijenjeno, bez podataka prošle kohorte. (7)
182. GR-182 Progresija suradnje kroz studij: vođena grupa na početku studija, samostalna grupa i mentoriranje mlađih grupa na kraju, ista taksonomija uloga kroz godine. (7)
183. GR-183 Paket za vanjskog ispitivača: uzorak predaja, kriteriji i zapis moderacije, bez imena peer ocjenjivača i bez traga izvan uzorka. (7)
184. GR-184 Priznavanje prethodnog grupnog iskustva: student dokazuje ulogu iz prijašnjeg rada, priznavanje ne uklanja obvezu suradnje u ovom zadatku bez odluke nastavnika. (7)

### 17.17 Krug 17: učenje suradnje, jigsaw i primjena povratne informacije, GR-185 do GR-192

Grupni rad je i način učenja, ne samo ocjenjivanja. Jigsaw metoda čini člana ekspertom koji poučava matičnu grupu, a povratna informacija vrijedi tek kad je student primijeni u sljedećoj verziji ili zadatku.

185. GR-185 Jigsaw struktura: matična grupa i ekspertne grupe po podtemi, bilješke eksperta i poučavanje matične grupe kao događaji doprinosa. (6)
186. GR-186 Učenje poučavanjem: član objašnjava dio ostalima, pitanja slušatelja i nerazumijevanja bilježe se uz dio i vode ispravku teksta. (6)
187. GR-187 Plan primjene povratne informacije: grupa zapisuje što će promijeniti zbog primljene povratne informacije, sljedeća verzija pokazuje je li promjena napravljena ili odbijena s razlogom. (6)
188. GR-188 Prijenos povratne informacije u sljedeći zadatak uz pristanak studenta: cilj suradnje koji student sam bira, bez peer ocjena iz prošle grupe. (7)
189. GR-189 Metakognitivni checkpoint suradnje: što je grupa naučila o vlastitom radu i što mijenja do predaje, bez ocjene iskrenosti odgovora. (6)
190. GR-190 Refleksija vezana uz konkretan događaj ili verziju: student bira trenutak iz traga i objašnjava odluku, umjesto općeg eseja o suradnji. (6)
191. GR-191 Samoprocjena spremnosti za ulogu prije dodjele dijela, s podrškom i učenjem uloge umjesto isključenja iz uloge. (6)
192. GR-192 Završni razgovor grupe nakon ocjene: što svaki član zadržava za sljedeću grupu, zapis privatan članu, ne ulazi u ocjenu. (7)

### 17.18 Krug 18: prava, brisanje i životni vijek podataka u grupi, GR-193 do GR-200

Grupni trag je zajednički zapis više osoba. Brisanje jednog člana, osporavanje autorstva i zatvaranje računa zato nisu tehničke sitnice, nego pravila koja moraju postojati prije pilota.

193. GR-193 Zahtjev člana za brisanje podataka naspram evidencije predaje grupe: što se briše odmah, što ostaje anonimizirano do isteka roka čuvanja i tko odlučuje, po ugovoru ustanove. (5)
194. GR-194 Osporavanje autorstva događaja: student traži ispravak traga, izvorni zapis ostaje, ispravak se dodaje s odlukom nastavnika, bez tihog brisanja povijesti. (5)
195. GR-195 Prijenos vlasništva dokumenta kad član koji je grupu osnovao napusti kolegij ili mu se račun zatvara, grupa ne gubi dokument. (6)
196. GR-196 Oporavak grupe nakon slučajnog brisanja ili tehničkog incidenta iz sigurnosne kopije, predana verzija ostaje nepromjenjiva i provjerljiva otiskom. (6)
197. GR-197 Pristup nakon završetka studija: rok čitanja vlastitog portfelja i izvoz prije zatvaranja računa, obavijest studentu prije isteka. (7)
198. GR-198 Zabrana treniranja AI modela na grupnim radovima bez izričitog pristanka svih autora i ustanove, pristanak se ne uvjetuje ocjenom. (5)
199. GR-199 Dodatna zaštita kad projekt uključuje maloljetne ili ranjive sudionike: suglasnost, ograničen pristup materijalu i zabrana iznošenja u portfelj. (7)
200. GR-200 Revizija pristupa administratora kartici doprinosa: tko je pristupio, kada i s kojim razlogom, student dobiva obavijest po pravilima ustanove. (6)

### 17.19 Krug 19: pokušaj dalje i zašto se drugi val zaustavio

Krug 19 rađen je istim pravilom kao krug 9: novi akter, novi trenutak, nova vrsta dokaza ili nova odluka. Dao je 12 kandidata i nijedan nije prošao.

| Kandidat iz kruga 19 | Zašto nije nova funkcija |
|---|---|
| Bodovi za AI upite grupe | GR-155 i GR-160, količina upita ne nosi ocjenu |
| Rang grupa na kolegiju | Krši dio 5.1, usporedba među grupama zabranjena |
| Automatski izbor vođe grupe | GR-40 rotacija uloga i GR-07 povelja, vođa se dogovara |
| Praćenje pogleda i pažnje na sastanku | Nadzor osobe, krši dio 13, najmanje podataka |
| Glasovna analiza tko je koliko govorio | Postotak doprinosa u drugom obliku, krši dio 5.1 |
| AI ocjena kvalitete suradnje | GR-154 zabranjena AI uloga, ocjena je nastavnikova |
| Tržište članova grupa s ocjenama studenata | Rang i etiketa studenta, krši dio 5.1 |
| Kazna za kasni interni rok | GR-163 popravni plan, kazna bez razgovora nije funkcija |
| Automatsko spajanje svih grana teksta | GR-34 i GR-128, spajanje je odluka ljudi |
| Dnevnik raspoloženja svakog člana | GR-48 i GR-168, češće mjerenje nije nova funkcija |
| Usporedba grupe s prošlogodišnjom grupom | GR-181 zatvaranje petlje bez podataka prošle kohorte |
| Predviđanje tko će napustiti grupu | Automatska etiketa osobe, krši dio 5.1 |

Zaključak drugog vala: 200 funkcija pokriva seminarski rad, druge struke i artefakte, međunarodnu grupu, AI sudionika, sukob, velike kohorte, akreditaciju i životni vijek podataka. Daljnji krug ima smisla tek s novim ulazom iz pilota ili razgovora s nastavnicima po strukama. Za pilot iz drugog vala dolaze samo jeftina pravila u uputama zadatka: GR-125 izbor načina suradnje, GR-159 matrica AI razine po fazi, GR-161 vrsta sukoba, GR-163 popravni plan, GR-174 provjera potpunosti, GR-193 pravilo brisanja, GR-194 osporavanje traga i GR-198 zabrana treniranja AI na radovima. Ostalo je faza 6 ili 7 i ne obećava se za pilot.

## 18. Testiranje: zlatni grupni radovi

Prije pilota 8 scenarija s poznatim očekivanim prikazom kartice: poštena grupa bez zastavice; jedan član radi sve; urednik koji samo krati i spaja; član za izvore i citate bez poglavlja; deklarirane bilješke s terena bez znaka; velik gotov tekst bez dorade i deklaracije s tihim znakom samo tom članu; član napušta grupu na pola; dva člana uređuju isti odlomak, obje verzije sačuvane.

Dodatni scenariji drugog vala: grupa s jednim piscem po dogovoru bez zastavice za ostale (GR-125); AI sugovornik prigovara, ali ne piše u dokument (GR-153); sukob oko procesa riješen popravnim planom bez kazne (GR-161, GR-163); član traži brisanje podataka, evidencija predaje ostaje anonimizirana (GR-193); velika kohorta s uzorkovanjem obrane po objavljenom pravilu (GR-170). Svaki scenarij: očekivana kartica, uloge i zastavice, prolaz na mobitelu. U pilotu mjeriti vrijeme nastavnika po grupi, broj sporova oko doprinosa, preraspodjelu posla nakon formativne ocjene, zadovoljstvo studenata pravednošću i lažne zastavice. Prag neaktivnosti postaviti tek iz pilot podataka.

## 19. Rizici

1. Kartica postane rang unatoč pravilima. Obrana: dizajn bez zbroja i sortiranja, riječ postotak zabranjena u sučelju grupnog rada.
2. Studenti igraju trag sitnim izmjenama i praznim komentarima. Obrana: uloge potvrđuje tim, peer traži primjer, količina ne nosi ocjenu.
3. Peer ocjene postanu osveta ili dogovor. Obrana: anonimnost među studentima, imena nastavniku, primjer obavezan, usporedba s tragom.
4. Rad izvan aplikacije ostane nevidljiv. Obrana: plan dijelova, vanjski posao, potvrda tima, zastavica je razgovor, ne kazna.
5. Živo uređivanje pojede vrijeme prije pilota. Obrana: faza 6 tek nakon kartice na pravim podacima.
6. Privatnost peer komentara i traga. Obrana: DPIA, pristup po ulozi, dnevnik pristupa, ograničen izvoz, rok čuvanja.
7. Fakultet traži formulu faktora. Obrana: opcija s uskim pojasom i objavom unaprijed, zadano isključena.
8. Popis od 200 funkcija postane obećanje prodaje. Obrana: faza uz svaku funkciju, pilot samo kartica doprinosa i jeftina pravila iz dijela 17.19, ostalo tek uz dokaz iz pilota.
9. AI sugovornik preuzme koordinaciju i mišljenje grupe. Obrana: GR-153 odvojeni prostor, GR-154 zabranjene AI uloge, GR-155 grupna provjera tvrdnje.
10. Strukovni artefakti razvodne proizvod u osam alata. Obrana: GR-133 do GR-144 su vrste događaja i dokaza, ne zasebni moduli, graditi tek kad fakultet te struke to traži i plati pilot.

## 20. Odluke za Daniela

1. Model ocjene zadano: A ista za grupu ili B grupna plus pojedinačna.
2. Peer evaluacija u pilotu: samo formativna ili i završna.
3. Vidi li grupa trag svih članova zadano, ili samo vlastiti i uloge.
4. Prag neaktivnosti za blagu poruku grupi, mjeren u pilotu.
5. Popis od 10 uloga doprinosa ili kraći.
6. Živo uređivanje ostaje faza 6 i ne obećava se za pilot, potvrditi.
7. Formula faktora: zabranjena, opcija fakulteta s pojasom ili zadano uključena. Prijedlog: opcija, zadano isključena.
8. Formiranje grupa u pilotu: ručno i samostalno, ili prijedlog sastava po dostupnosti iz GR-50 tek nakon pilota. Prijedlog: ručno u pilotu.
9. Recenzija druge grupe GR-69: u pilot ili faza 6. Prijedlog: faza 6, pilot prvo kartica doprinosa.
10. Portfelj člana GR-118 i javna verzija GR-119: graditi tek kad fakultet to traži, dogovor o pravima GR-117 odmah u upute zadatka.
11. Način suradnje GR-125 i matrica AI razine po fazi GR-159 u upute pilot zadatka, potvrditi.
12. AI sugovornik GR-153: faza 6 i samo uz zabranjene uloge GR-154, ili uopće ne. Prijedlog: faza 6, ne za pilot.
13. Strukovni artefakti GR-133 do GR-144: koja struka prva nakon seminarskog rada, tek prema plaćenom pilotu te struke.
14. Uzorkovanje obrane GR-170 na velikim kohortama: dopušteno uz objavljeno pravilo, ili obrana za sve. Prijedlog: uzorkovanje samo kad kohorta to traži opterećenjem.

## 21. Izvori

Lokalni zapisi: pregled-implementacije-2026-12-23.md; plan-do-kraja-2026-12-23.md stavka 12; kako-ductura-mora-funkcionirati-detaljno.md dio 4; editor-pregled-faze-2026-12-24.md; logovi-replay-istrazivanje-2026-12-24.md; ideje-20.md, grupni rad ideje 15 do 24.

Javni izvori, provjereni 24.12.2026.:

- Cadmus grupno ocjenjivanje: https://support.cadmus.io/intro-to-group-assessments
- Cadmus vodič za studente: https://support.cadmus.io/students/group-assessments-quick-start-guide
- Cadmus na Imperial College London: https://www.imperial.ac.uk/admin-services/ict/self-service/digital-education-services/digital-education-platforms/cadmus-group-work-and-individual-written-coursework-proof-of-concept
- Turnitin Clarity i grupe, vodič CSUSM: https://www.csusm.edu/fc/ids/idesign/canvas/guides/turnitin/index.html
- CATME peer evaluacija: https://info.catme.org/features/peer-evaluation/
- CATME pojmovi i iznimni uvjeti: https://info.catme.org/instructor/instructor-help/catme-terms-instructor-dictionary/
- CRediT uloge, MIT: https://research.mit.edu/security-integrity-and-compliance/research-integrity/mits-guidelines-ethical-authorship-and-publication-practices/identifying-contributions

Dodatni javni izvori za krugove proširenja, provjereni 24.12.2026.:

- CATME Team-Maker, kriteriji formiranja timova: https://info.catme.org/wp-content/uploads/Team-Maker_brochure_-_8_5x11_2013.pdf
- Moodle PeerWork, grupna predaja i peer ocjena: https://warwick.ac.uk/services/digitallearning/support/guides/moodle-guides/peerwork/
- Canvas peer recenzija, granice međugrupne recenzije: https://answers.uillinois.edu/illinois/163087
- Co11ab, pristupačnost živog zajedničkog pisanja za čitače ekrana: https://dl.acm.org/doi/fullHtml/10.1145/3491102.3501918
- Double, McGrane i Hopfenbeck, meta-analiza peer ocjene: https://www.researchgate.net/publication/337872565_The_Impact_of_Peer_Assessment_on_Academic_Performance_A_Meta-analysis_of_Control_Group_Studies
- Psihološka sigurnost u grupnom radu: https://mi.mcmaster.ca/spotlight-on-sotl-harnessing-the-power-of-collaboration-psychological-safety-and-diversity/
- Koluzija i dopuštena suradnja, upute sveučilišta: https://www.sydney.edu.au/study/student-life/student-news/2020/10/14/sharing-isnt-always-caring-collusion-and-how-to-avoid-it.html
- Etika analitike učenja, kodeks prakse: https://portal.uned.es/participa-uned/guides/code-of-practice-for-learning-analytics.html
- Kalibracija u peer ocjeni: https://www.academia.edu/77018414/Toward_Better_Training_in_Peer_Assessment_Does_Calibration_Help
- Višejezična suradnja i komunikacijska kompetencija: https://arts.unimelb.edu.au/about/arts-teaching-innovation-ati/LT-resource-bank-for-first-year-arts-educators/collaborative-assessment-for-communicative-competence
- Studentsko autorsko pravo i grupni rad: https://sheffield.ac.uk/library/copyright/student-created-content-and-intellectual-property
- E-portfelj i dokazivanje vještina: https://www.naceweb.org/career-readiness/best-practices/06e74a9c-671a-41ee-8ea4-c656b60ae44c
- Reproducibilan grupni projekt, podaci i verzije: https://ubc-dsci.github.io/dsci-310-student/syllabus.html

Dodatni javni izvori za drugi val krugova, provjereni 24.12.2026.:

- Načini suradničkog pisanja, paralelno, sekvencijalno, reaktivno i slojevito: https://uen.pressbooks.pub/interpersonalsmallgroupcommunication/?p=624
- MIT vodič suradničkog pisanja i modeli suradnje: http://web.mit.edu/6.033/2015/wwwdocs/writing-program/collaboration.pdf
- COIL, međunarodna grupa, ocjena na matičnoj ustanovi: https://www.euniwell.eu/fileadmin/user_upload/Blog-2026/COIL/20261030_EUniWell_COIL_Handbook.pdf
- COIL priručnik, faze i ocjenjivanje: https://ctl.utdallas.edu/programs/ve-coil/ve-coil-handbook
- Ocjena pojedinca u grupnom radu u medicinskoj edukaciji: https://pubmed.ncbi.nlm.nih.gov/27111741/
- Grupna ocjena uz klinički slučaj, doprinos bez brojanja količine: https://bilt.online/clinical-collaboration-group-assessment-in-bench-to-bedside-and-beyond/
- AI i grupni rad, strukturirani AI tutor uz suradnju: https://www.tandfonline.com/doi/abs/10.1080/00220485.2026.2695361
- Studenti zajednički promptaju ChatGPT, načini suradnje i sukob: https://mdpi-res.com/d_attachment/computers/computers-14-00156/article_deploy/computers-14-00156.pdf?version=1745313231
- Sukob oko doprinosa, psihološka sigurnost i izvedba studentskih timova: https://www.tandfonline.com/doi/full/10.1080/03075079.2025.2509148
- Jigsaw metoda, ekspertne i matične grupe: https://ablconnect.harvard.edu/jigsaw-research
- Jigsaw i odgovornost pojedinca protiv socijalnog ljenstvovanja: https://www.nspb.net/index.php/nspb/article/view/264/158
- Obrana i opterećenje nastavnika na velikim kohortama, uzorkovanje: https://pmc.ncbi.nlm.nih.gov/articles/PMC13422401/?utm_source=chatgpt.com
- Git trag u studentskim programerskim projektima i granice brojanja: https://arxiv.org/pdf/2008.11262
- Studio crit i portfelj iteracija u arhitekturi: https://web.edu.hku.hk/f/staff/412/2015_Exploring-learning-oriented-assessment-process.pdf
- Suradnički prijevod u fazama, prevoditelj i revizor: https://bibliotekanauki.pl/articles/64164423.pdf
- Pismenost povratne informacije, primjena povratne informacije: https://uwaterloo.ca/centre-for-teaching-excellence/catalogs/tip-sheets/enabling-uptake-instructor-feedback-through-feedback
- ECTS opterećenje, 1 bod 25 do 30 sati planiranog rada: https://civis.eu/storage/files/01-polyunderstanding-bip-general-presentation.pdf
- Dokaz za akreditaciju po ishodu učenja: https://www.ieac.org.uk/114-What-Evidence-Do-You-Need-for-Educational-Programme-Accreditation-Follow-One-Learning-Outcome-blog.php
- Osobni podaci u studentskim projektima, brisanje i čuvanje: https://www.oru.se/english/study/student-services/students-rights-and-responsibilities/gdpr-when-students-collect-personal-data/processing-in-conjunction-with-student-projects/


Poštena granica: javni izvori su proizvodne stranice i vodiči sveučilišta, ne sustavni pregled literature. Tvrdnje o ljenstvovanju i peer ocjeni prije prodajnog materijala vezati uz primarne studije s punim citatom. Stanje koda nije svježe provjereno danas, temelji se na zapisima 18. do 23.12.
