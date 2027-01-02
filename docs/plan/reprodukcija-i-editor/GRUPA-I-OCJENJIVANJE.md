# Grupni rad, ocjenjivanje i program: sve stavke

Prilog planu [PLAN-REPRODUKCIJA-I-EDITOR.md](../PLAN-REPRODUKCIJA-I-EDITOR.md). Stanje koda: `main` 24. 12. 2026. (WEB `5d6513013`, SRV `72afb3421`), utvrđeno čitanjem koda, bez pokretanja aplikacije.

„Srv”: treba promjena poslužitelja. „Krit.”: dira prijavu, prava, bazu, zapis ili predaju, pa treba neovisni pregled. „Uključuje”: ideje iz drugih popisa koje su ovdje spojene; prije izvedbe pročitati i njihov izvorni tekst u `registar.jsonl`. Redoslijed je preporuka: prvo ono što je već djelomično napravljeno. Obvezne su samo ovisnosti.

## G1 · Istodobno pisanje

**Što se dobije:** Više studenata piše isti rad u isto vrijeme, bez sukoba i s točnim autorom.

**Gotovo kad:** Vidi zadatke IP-1 do IP-19.

Ukupno 8: ima 1, dio 3, nema 4, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | GR-21 | Komentar se zatvara odlukom: prihvaćeno, djelomično ili odbijeno s razlogom | dio | da | da |  | Rješavanje komentara postoji; sadašnji članovi tima u bazi imaju pristup zajedničkom radu kao studenti rada (20261223380000). Nedostaje: tri ishoda s razlogom; zaslon za člana koji nije započeo rad nije provjeren |  |
| 2 | GR-36 | Više članova piše istodobno u istom radu i vidi kursore drugih | dio | da | da |  | Gradi se sada (odluka 24. 12.). Postoji zajednički dokument s jednim lancem: istodobni pisac dobije sukob (409), ništa se ne spaja, nema kursora ni uživo osvježavanja teksta drugih. Web nastavniku nema izbor 'zajednički dokument' (TeamSettingPanel.tsx). Prisutnost ne ulazi u povijest | IDE-F1 |
| 3 | GR-37 | Rad bez mreže spaja se s radom drugih bez gubitka i s točnim autorom | dio | da | da |  | Postoji lokalni dnevnik i sukob uz 'zadrži svoje' (409 stale_base/chain_conflict); spajanja nema. Offline zapis ostaje označen (§5 t.10) |  |
| 4 | TEH-145 | Dok član uređuje element, drugi predlaže izmjenu i ništa se ne prepisuje tiho | nema | da | da |  | istodobno pisanje gradi se sada (24. 12.); prima GR-22 | GR-22 |
| 5 | GR-127 | Gruba slika tko radi na kojem dijelu i što je nedavno promijenjeno | nema | da | da |  | bez minuta i povijesti gledanja; ide uz GR-36 |  |
| 6 | GR-128 | Jedan član uskladi dijelove u jedan glas, a izvorni autori ostaju vidljivi | nema | da | da |  |  |  |
| 7 | GR-131 | Svaki dio prije predaje pročita član koji ga nije pisao | nema | da |  |  | u obliku: podsjetnik i zapis, ne blokira predaju (§5 t.11) | GR-132, OC-363 |
| 8 | GR-38 | Uklonjen član ne može više ništa upisati, ni s uređaja bez mreže | ima | da | da |  | Upis bivšeg člana je odbijen (404) na poslužitelju. Isto mora vrijediti za novi kanal istodobnog pisanja |  |

## G2 · Grupa, dogovor i sporovi

**Što se dobije:** Grupa ima dogovor, podjelu posla, sastanke, zamjenu člana i miran put kad zapne.

**Gotovo kad:** Nastavnik i student vide isto o studentu; nema bodova ponašanja ni oznake.

Ukupno 37: ima 1, dio 12, nema 24, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | GR-09 | Kontrolna točka na pola rada na kojoj grupa sama vidi dokle je stigla | dio | da |  |  | Međurokovi zadatka i etape po radu postoje; nedostaje: točka za grupu i pregled po članovima prije roka | GR-60, GR-189, OC-357 |
| 2 | GR-27 | Kad član ode, njegov raniji posao ostaje zabilježen s razdobljem članstva | dio | da | da |  | Članstvo su događaji i ništa se ne briše; tekst i autor ostaju. Kartica broji samo sadašnje članove, a razdoblje članstva se nigdje ne prikazuje |  |
| 3 | GR-50 | Aplikacija predloži sastav grupa s vidljivim razlogom, a nastavnik ga mijenja | dio | da | da |  | Ručno slaganje timova postoji; prijedloga sastava nema. Bez osjetljivih kriterija i bez AI procjene studenta |  |
| 4 | GR-51 | Student povjerljivo javi nastavniku s kim ne može raditi | dio | da | da |  | Izravne poruke postoje; nema posebnog unosa uz slaganje grupa |  |
| 5 | GR-56 | Kratka probna grupna vježba prije pravog zadatka, bez ocjene | dio | da |  |  | Probni zadatak bez ocjene postoji u obrascu zadatka i može imati timove; nije posebno vođeno za grupu |  |
| 6 | GR-57 | Zamjena grupe u prvom tjednu bez posljedica, student ne nosi tuđi nacrt | dio | da | da |  | Napuštanje i ponovni ulazak u tim postoje dok dio nije predan; nema roka 'prvi tjedan' ni prijenosa vlastitih bilješki |  |
| 7 | GR-58 | Popis studenata bez grupe i rok do kojeg ih nastavnik mora rasporediti | dio | da |  |  | Popis studenata bez tima postoji (zaslon nema poveznicu iz aplikacije); nema roka ni prijelaza na pojedinačni rad |  |
| 8 | GR-146 | Rok i praznici dviju ustanova prikazani s datumom u obje vremenske zone | dio | da |  |  | Rokovi se vide po zagrebačkom vremenu i izvoze u kalendar; nema druge zone ni ustanove |  |
| 9 | GR-149 | Student na kratkom boravku ulazi i izlazi usred zadatka uz prijenos dijela | dio | da | da |  | Nastavnik može dodati i ukloniti člana; nema bilješke o prijenosu ni ocjene za razdoblje |  |
| 10 | GR-165 | Povjerljivo javljanje brige nastavniku, odvojeno od procjene članova | dio | da | da |  | Izravne poruke nastavniku postoje; nema odvojenog kanala brige. GR-51 koristi isto | OC-358 |
| 11 | OC-366 | Veličina i sastav tima prema zadatku, s razlogom nastavnika | dio | da |  |  | Najmanja i najveća veličina i tko oblikuje timove postoje; nema razloga, prijedloga sastava (GR-50) ni upozorenja |  |
| 12 | IDE-U7 | Povjerenstvo za obranu s pristupom radu samo za čitanje | dio | da | da |  | Povjerenstvo se upisuje, ali ne dobiva pristup tekstu; dodaj: pristup samo za čitanje, iz odnosa, uz trag. |  |
| 13 | R-39 | Član radi na svojoj inačici odlomka, a spajanje bilježi oba autora | nema | da | da |  |  | GR-34, GR-35, EF-104 |
| 14 | GR-07 | Dogovor grupe u šest polja koji potvrde svi članovi | nema | da |  |  |  | GR-55, GR-125, GR-126, GR-147, GR-148, OC-353 |
| 15 | GR-08 | Plan dijelova rada s odgovornim članom i rokom, uključujući posao izvan teksta | nema | da |  |  |  | GR-31, GR-54, GR-59, GR-141, GR-191, OC-355 |
| 16 | GR-14 | Nastavniku se uz grupu pokaže razlog za razgovor umjesto bodova | nema | da | da |  | u obliku: činjenice (npr. neispunjena procjena, velika razlika u procjenama), bez riječi upozorenje/rizik (§5 rječnik), bez praga neaktivnosti iz vremena (§5 t.4), student vidi isto (t.5). Plan 'član bez traga dulje od praga' krši t.4 |  |
| 17 | GR-15 | Grupa prvo dobije blagu ponudu pomoći prije nego što se išta javi nastavniku | nema | da | da |  | u obliku: bez upozorenja o pojedinom studentu i bez praga iz vremena (§5 t.3, t.4); nastavnik i student vide isto |  |
| 18 | GR-39 | Svaki član donese polaznu ideju, a zajednički zaključak se mora osvrnuti na svaku | nema | da |  |  | u obliku: podsjetnik uz zaključak, ne blokira predaju (§5 t.11) |  |
| 19 | GR-41 | Grupa zapiše stavove prije rasprave, pa odluku i razlog | nema | da |  |  |  | GR-45 |
| 20 | GR-48 | Kratka anonimna provjera kako grupi ide, nastavnik vidi samo trend | nema | da | da |  | dodaj: prag male skupine, bez pojedinačnih odgovora (ide s GR-168) | GR-168 |
| 21 | GR-49 | Prije slaganja grupa student upiše kada je slobodan i kakav pristup ima | nema | da | da |  | samo koliko treba za raspored; privola i rok brisanja | GR-53 |
| 22 | GR-52 | Grupa poreda željene teme, a dodjela spriječi dvije grupe na istoj | nema | da |  |  | Rangiranje tema nije rangiranje studenata |  |
| 23 | GR-61 | Sastanak grupe s dnevnim redom, odlukama i zadacima koji ulaze u plan | nema | da |  |  |  | OC-356 |
| 24 | GR-62 | Odluka bez sastanka: prijedlog, rok za prigovor i unaprijed dogovoreno značenje šutnje | nema | da |  |  |  | OC-368 |
| 25 | GR-63 | Podsjetnik samo onima čiji dio čeka drugi dio | nema | da |  |  | traži GR-08 |  |
| 26 | GR-64 | Koraci pomoći kad grupa zapne: grupa, mentor, nastavnik, s rokom odgovora | nema | da |  |  |  | GR-162, OC-359 |
| 27 | GR-65 | Privremena zamjena za dio kad član ne odgovara, uz povratak | nema | da |  |  | traži GR-08 | OC-360 |
| 28 | GR-72 | Mentor vidi samo dijelove na koje je pozvan, s istekom i zapisom pristupa | nema | da | da |  | u obliku: ne smije suziti pravo nastavnika zadatka (§5 t.7); vrijedi za dodatnog, gostujućeg mentora |  |
| 29 | GR-73 | Vanjski partner komentira proizvod bez uvida u zapis nastanka i ocjene | nema | da | da |  | prijava vanjskih osoba nije AAI studenta, ali treba odluku o računu gosta; u obliku: dijeli se izvezeni proizvod | GR-75 |
| 30 | GR-117 | Prije početka dogovor tko mora pristati da se rad pokaže izvan fakulteta | nema | da |  |  |  |  |
| 31 | GR-130 | Popis otvorenih pitanja grupe s odgovornim i rokom | nema | da |  |  |  |  |
| 32 | GR-161 | Kod spora se prvo odredi radi li se o zadatku, postupku ili odnosu | nema | da | da |  | bez etikete na osobi |  |
| 33 | GR-163 | Umjesto kazne član dobiva plan popravka s dijelom, rokom i podrškom | nema | da | da |  |  | GR-167 |
| 34 | GR-164 | Nastavnik vidi promjene uloga i procjena nakon prigovora, s datumom | nema | da | da |  | u obliku: kao činjenice, bez oznake; studenti vide isto o sebi (§5 t.5) |  |
| 35 | GR-185 | Matične i stručne grupe po podtemama s bilješkama i poučavanjem drugih | nema | da | da |  | student je danas u najviše jednom timu po zadatku, treba drugi sloj grupa |  |
| 36 | GR-192 | Nakon ocjene svaki član privatno zapiše što nosi u sljedeću grupu | nema | da | da |  | ide uz OC-367 | OC-367 |
| 37 | GR-108 | Pri ponovnom upisu kolegija ne prenose se stara grupa, zapis ni procjene | ima | da | da |  | Tim je vezan uz zadatak, pa novi zadatak počinje praznim timom; vršnjačke procjene unutar tima još ne postoje |  |

## G3 · Doprinos

**Što se dobije:** Vidi se tko je napisao, doradio i dodao izvor, uz studentovu riječ, bez postotka i ljestvice.

**Gotovo kad:** Kartica doprinosa radi i za radove novog oblika; zbroj se ne prikazuje.

Ukupno 9: ima 0, dio 6, nema 3, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | TEH-104 | Zapis tko je mjerio, računao, crtao i pisao, s potvrdom članova | dio | da | da |  | kartica doprinosa postoji; dodaj uloge mjerio, računao, crtao, modelirao; prima GR-02 |  |
| 2 | GR-01 | Kartica na kojoj se vidi tko je u grupi što radio, bez postotka i ljestvice | dio | da | da |  | Kartica i ruta postoje, ali ruta za sve vraća 'disabled' (izvor nije spojen, srv/server/database/work-team/index.ts:234; server.ts:930), pa student u timu vidi 'Ovaj zadatak se ne radi u timu'. Nedostaje: poveznica do zaslona 'Moj tim' i 'Timovi' (nijedan zaslon ne vodi na njih), stvarni podaci, rad dokumenta v4, prikaz po vrsti posla (ne samo broj znakova po načinu unosa). | GR-18, EF-27, EF-135, OC-74 |
| 3 | GR-03 | Za svaki odlomak vidi se tko je napisao prvu verziju, tko ga je doradio i dodao izvor | dio | da | da |  | Poslužitelj pamti člana koji je poslao svaku promjenu (evidence.segment_author). Nedostaje: zbrajanje po odlomku i vrsti posla i ikakav zaslon. u obliku: 'tko je unio', ne 'tko je autor' (§5 t.1) | OC-362 |
| 4 | GR-04 | Kad netko prepiše tuđi odlomak, ostaje zabilježeno tko ga je prvi napisao | dio | da | da |  | Zapis po promjeni čuva sve članove; nedostaje prikaz povijesti odlomka po članovima |  |
| 5 | GR-05 | Verzije zajedničkog rada filtrirane po članu, s istaknutim njegovim dijelovima | dio | da | da |  | Ruta team/document daje popis promjena s članom i minutom; web je koristi samo da pronađe dokument (student/submission/SubmittedWork.tsx:51). Nedostaje zaslon, filtar i usporedba po članu. Međustanja samo u reprodukciji (§5 t.7) |  |
| 6 | GR-19 | Član može prijaviti da je dio pisan izvan aplikacije, bez ikakve oznake sumnje | dio | da | da |  | Nakon lijepljenja student bira što je to (navod, bilješka, ostaje). Nedostaje: izjava 'moj tekst pisan izvan aplikacije' uz dio i vidljivost timu |  |
| 7 | R-127 | Predložene uloge doprinosa koje tim sam potvrđuje, bez postotaka | nema | da |  |  |  | GR-02, GR-40, EF-103, OC-354 |
| 8 | GR-06 | Premješten odlomak vidi se kao premještanje, a ne kao brisanje i novo pisanje | nema | da | da |  |  |  |
| 9 | OC-364 | Svaki član vlastitim riječima izjavljuje svoj doprinos | nema | da | da |  | bez automatske usporedbe i oznaka; razliku prosuđuje nastavnik u razgovoru |  |

## N1 · Rubrika i ocjena

**Što se dobije:** Rubrika od nacrta do objave, veza s mjestom u tekstu i povijest svake ocjene.

**Gotovo kad:** Ocjenu uvijek daje nastavnik; službena se upisuje u Merlin ili ISVU (D-335). AI samo predlaže i može se isključiti (D-336).

Ukupno 113: ima 8, dio 26, nema 79, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | OC-34 | Student označava gdje je kriterij pokriven i skače na to mjesto | dio |  |  |  | ima oznaku po poglavlju, samo u pregledniku; nedostaje odlomak, citat, tablica i skok |  |
| 2 | OC-36 | Samoprovjera po kriteriju, bez bodova i bez slanja nastavniku | dio |  |  |  | ima dvije oznake (ispunjeno, radim) spremljene u pregledniku; nedostaje treća |  |
| 3 | OC-209 | Uz svaki kriterij vidi se što je dopušteno po razini AI-ja | dio |  |  |  | student vidi pravila zadatka i rubriku odvojeno; nema prikaza razine uz kriterij |  |
| 4 | TEH-100 | Ocjena po koraku proračuna i elementu prema mjerilima nastavnika | dio | da | da |  | rubrika rada postoji; ne veže se uz korak ni element; sustav ne ocjenjuje točnost |  |
| 5 | TEH-113 | Više mentora ocjenjuje isti ogledni rad radi usklađivanja kriterija | dio | da | da |  | analiza rubrike postoji; kalibracija ocjenjivača na istom radu nije potvrđena | OC-68 |
| 6 | GR-42 | Član na usmenoj ili pisanoj obrani objašnjava odlomak koji nije pisao | dio | da |  |  | Razgovor o radu i pitanja postoje za nositelja; nema izbora člana i tuđeg odlomka. u obliku: nastavnikova opcija |  |
| 7 | GR-100 | Proizvod se ocjenjuje naslijepo, a prilagodba po članu dolazi tek poslije | dio | da | da |  | Anonimno ocjenjivanje postoji; nema koraka prilagodbe po članu |  |
| 8 | GR-106 | Ocjena se objavi svim članovima istodobno, nakon zatvaranja procjene članova | dio | da | da |  | Objava ocjene postoji po radu, pa je kod zajedničkog rada ista za sve; nema pojedinačne ni čekanja na procjene članova, zaslon člana nije provjeren |  |
| 9 | GR-171 | Više ocjenjivača s istim primjerima za ujednačavanje i izjavom o sukobu interesa | dio | da | da |  | Nastavnički tim i podjela studenata postoje; nema ujednačavanja ni izjave o sukobu (OC-69, OC-139) |  |
| 10 | GR-173 | Termini obrana s pristupačnim terminima i zamjenom bez kazne | dio | da |  |  | Termini konzultacija postoje; nema termina obrane ni zamjene |  |
| 11 | OC-3 | Nastavnik slaže rubriku: kriteriji, opisi i razine s bodovima | dio | da |  |  | ima do 12 kriterija s 3 razine opisa; nedostaju bodovi po razini i vlastiti broj razina |  |
| 12 | OC-4 | Tri vrste rubrike: bodovi, postoci s težinom ili samo opis | dio | da |  |  | ima samo opisnu bez bodova; dodati bodove i težine; zbroj vidi PG-10 (vidi OC-9) |  |
| 13 | OC-5 | Ljestvica bodova u ocjenu 1 do 5, s pragom prolaza vidljivim studentu prije predaje | dio | da |  |  | ljestvica i prag postoje u pravilima polaganja kolegija; ne koriste se za pretvorbu u ocjenu rada ni uz zadatak |  |
| 14 | OC-7 | Izmjena rubrike stvara novu inačicu, a ocjena pamti po kojoj je dana | dio | da |  |  | inačice i upozorenje postoje; dodaj: provjeriti da i radna ocjena nosi inačicu rubrike |  |
| 15 | OC-8 | Bodovanje kriterij po kriterij uz vidljiv opis razine | dio | da |  |  | ima označavanje razine i privatnu bilješku; nedostaje 'nije primjenjivo' s obrazloženjem i obveza popunjavanja |  |
| 16 | OC-16 | Ispravak ocjene uz obavezan razlog, povijest i obavijest studentu | dio | da | da |  | razlog i povijest postoje; nedostaje obavijest studentu |  |
| 17 | OC-30 | Preuzimanje rubrike iz datoteke ili s prošlog zadatka | dio | da |  |  | kopiranje iz drugog zadatka postoji; nedostaje uvoz iz datoteke i potvrda rokova i AI razine |  |
| 18 | OC-38 | Ogledni rad s bilješkama po rubrici, primjer dobre i slabe razine | dio | da |  |  | primjeri po kriteriju postoje samo na poslužitelju i za nastavnika; nema studentskog prikaza ni cijelog oglednog rada. Izgled i ponašanje: [interaktivni-ekrani](../interaktivni-ekrani/README.md), Vježba na primjeru. | EF-25, EF-220 |
| 19 | OC-45 | Kasna predaja po unaprijed objavljenom pravilu, bez skrivene kazne | dio | da |  |  | kasna predaja se označi; nema pravila o oduzimanju bodova |  |
| 20 | OC-53 | Izjava o AI-ju vidljiva uz ocjenjivanje, ista rubrika za sve | dio | da |  |  | izjava se vidi nastavniku i ne nosi bodove; nije potvrđen prikaz razine uz rubriku | OC-212, OC-214 |
| 21 | OC-133 | Opisna ocjena bez brojke, s autorom | dio | da |  |  | obrazloženje se može objaviti bez ocjene; nema strukture po opisnim kriterijima |  |
| 22 | OC-158 | Revizija rubrike nakon semestra s razlogom i novom inačicom | dio | da |  |  | inačice postoje; nema razloga promjene ni podataka uz njega |  |
| 23 | OC-186 | Ponovna predaja nakon neprolaza po pravilu, strop ocjene samo ako je propisan | dio | da | da |  | vraćanje na doradu postoji; nema pravila nakon neprolaza ni stropa |  |
| 24 | OC-240 | Stara rubrika i ljestvica ostaju dostupne za objašnjenje ocjene godinama | dio | da | da |  | Verzije rubrike se samo dodaju; nedostaje čitanje starih verzija, verzija ljestvice i rok čuvanja |  |
| 25 | OC-272 | Uz svaku izmjenu rubrike vidi se zašto je napravljena | dio | da | da |  | Bilježe se dodani, uklonjeni i preformulirani kriteriji; razlog se ne traži i nastavnikov prikaz povijesti nema zaslona |  |
| 26 | OC-325 | Student predviđa svoju razinu po kriteriju i sigurnost u procjenu | dio | da |  |  | Samoprovjera ima dvije oznake i ostaje u pregledniku; nema razine, sigurnosti ni usporedbe (OC-37) |  |
| 27 | OC-35 | Savjet studentu kad nedostaje zaključak, izvori ili naslovnica | nema |  |  |  | savjet bez bodova; blokada samo po pravilu 11 |  |
| 28 | OC-37 | Student nakon objave vidi gdje se njegova procjena razlikuje od nastavnikove | nema |  |  |  | usporedba samo kod studenta, samoprovjera se ne šalje nastavniku |  |
| 29 | OC-64 | Greška koju stvara aplikacija ne skida bodove za oblikovanje | nema |  |  |  | nema automatskih bodova; uputa uz kriterij i ispravak predložaka |  |
| 30 | OC-161 | Predložak za laboratorijski izvještaj: metoda, podaci, nesigurnost | nema |  |  |  | sirovi podaci i obrada odvojeni; u obliku: predložak rubrike; dio skupa uz OC-31 |  |
| 31 | OC-162 | Predložak za programski zadatak: kod, testovi i obrazloženje odluka | nema |  |  |  | prolaz testova nije ocjena; testovi koda postoje u zadatku; u obliku: predložak rubrike; dio skupa uz OC-31 |  |
| 32 | OC-163 | Predložak za pravni problem: činjenice, pravilo, primjena, zaključak | nema |  |  |  | u obliku: predložak rubrike; dio skupa uz OC-31 | EF-199 |
| 33 | OC-164 | Predložak za klinički slučaj: sigurnost, anonimnost, odluka uz dokaze | nema |  |  |  | bez podataka pacijenta; u obliku: predložak rubrike; dio skupa uz OC-31 |  |
| 34 | OC-165 | Predložak za dizajn i arhitekturu: iteracije, crteži, obrazloženje | nema |  |  |  | u obliku: predložak rubrike; dio skupa uz OC-31 |  |
| 35 | OC-166 | Predložak za matematički dokaz, komentar na korak dokaza | nema |  |  |  | u obliku: predložak rubrike; dio skupa uz OC-31 |  |
| 36 | OC-168 | Predložak za terenski rad: dnevnik, etika, pristanak, sigurnost | nema |  |  |  | u obliku: predložak rubrike; dio skupa uz OC-31 |  |
| 37 | OC-169 | Zasebna rubrika za prezentaciju uz rad i zapis pitanja | nema |  |  |  | u obliku: predložak rubrike; dio skupa uz OC-31 |  |
| 38 | OC-170 | Predložak za analizu podataka: skup, obrada, graf, ograničenja | nema |  |  |  | u obliku: predložak rubrike; dio skupa uz OC-31 |  |
| 39 | OC-171 | Predložak za kreativno pisanje: glas, struktura, revizija | nema |  |  |  | u obliku: predložak rubrike; dio skupa uz OC-31 |  |
| 40 | OC-173 | Predložak za nastavnu pripremu: ishodi, aktivnosti, prilagodbe | nema |  |  |  | u obliku: predložak rubrike; dio skupa uz OC-31 |  |
| 41 | OC-174 | Predložak za istraživački prijedlog: pitanje, metoda, etika | nema |  |  |  | dodaj: etička oznaka prije prikupljanja; u obliku: predložak rubrike; dio skupa uz OC-31 |  |
| 42 | OC-175 | Predložak za pregled literature: pretraživanje, odabir, sinteza | nema |  |  |  | u obliku: predložak rubrike; dio skupa uz OC-31 |  |
| 43 | OC-210 | Kriterij kritičke provjere AI odgovora, samo kad je to ishod kolegija | nema |  |  |  | nastavnik ga može upisati ručno; kao predložak | OC-213, OC-397 |
| 44 | OC-257 | Upozorenje kad jedan kriterij mjeri dvije stvari | nema |  |  |  |  |  |
| 45 | OC-258 | Upozorenje na razinu bez opisa vidljivog ponašanja | nema |  |  |  |  |  |
| 46 | OC-262 | Upozorenje na neodređene i apsolutne izraze u opisu | nema |  |  |  |  |  |
| 47 | OC-263 | Upozorenje kad niža razina samo kaže što rad nema | nema |  |  |  |  |  |
| 48 | OC-267 | Provjera čitljivosti opisa razina na mobitelu | nema |  |  |  |  |  |
| 49 | OC-281 | Rubrika boduje obrazloženje izbora, ne jedan točan put | nema |  |  |  | u obliku: predložak kriterija | EF-213 |
| 50 | OC-326 | Pitanje uz kriterij: što bi rad podiglo za jednu razinu | nema |  |  |  |  |  |
| 51 | EF-233 | Pomoć nastavniku da složi rubriku iz ishoda | nema | da |  |  | predlošci i savjeti koji rade i kad je AI isključen; AI nacrt je OC-92 |  |
| 52 | EF-277 | Nastavnik na uzorku usporedi svoje bodove i prijedlog prije uključivanja | nema | da | da |  | D-336. Uvjet za OC-96. |  |
| 53 | TEH-97 | Svaki student dobiva svoje ulazne vrijednosti zadatka | nema | da | da |  | u obliku: samo se vidi slaže li se vrijednost sa studentovom varijantom; bez oznake prepisivanja (PRODUCT §5.2 i rječnik) |  |
| 54 | TEH-111 | Prilagodbe ocjenjivanja: uvećanje, čitač zaslona, dodatno vrijeme, razlog ne vide drugi | nema | da | da |  |  | GR-87, OC-80 |
| 55 | GR-24 | Nastavnik unaprijed objavi kako se ocjenjuje grupa: zajednički, mješovito ili pojedinačno | nema | da | da |  | Ocjena danas ide uz jedan rad; nema modela ni pojedinačne ocjene. Aplikacija broj ne računa | GR-25, OC-73 |
| 56 | GR-78 | Pitanja i odgovori s obrane pred drugom grupom vežu se uz odlomak | nema | da |  |  |  |  |
| 57 | GR-99 | Drugi nastavnik provjeri uzorak ocjena grupa prije objave | nema | da | da |  |  |  |
| 58 | GR-101 | Odvojene rubrike za proizvod i za suradnju | nema | da |  |  | u obliku: rubrika suradnje ocjenjuje dogovor i ponašanje, nikad iz prikaza uživo ili reprodukcije (§5 t.7) | OC-361 |
| 59 | GR-102 | Primjeri ocijenjenih radova uz dopuštenje autora, za uvježbavanje prije rada | nema | da | da |  |  |  |
| 60 | GR-145 | Dvije ustanove ocjenjuju isti grupni rad, svaka svoje studente | nema | da | da |  | traži odluku o radu preko dviju ustanova (C-23); u obliku: nakon GR-151 |  |
| 61 | GR-170 | Unaprijed objavljen nasumični uzorak za usmenu obranu, s jednakom zamjenom | nema | da | da |  | u obliku: uzorak nasumičan, ne po oznaci sumnje |  |
| 62 | OC-9 | Sustav sam zbraja bodove rubrike i računa postotak | nema | da | da |  | u obliku: zbroj je pomoć, ocjenu upisuje nastavnik; odluka vlasnika 2. 1. 2027.: zbroj i oduzimanje za kašnjenje samo ako ih nastavnik uključi (zamjenjuje PG-10 u tom dijelu) |  |
| 63 | OC-10 | Kriterij koji nije primjenjiv izuzima se po vidljivom pravilu, nikad tiha nula | nema | da |  |  |  |  |
| 64 | OC-11 | Obavezni kriteriji i uvjeti prolaza prije objave ocjene | nema | da |  |  |  |  |
| 65 | OC-31 | Gotovi hrvatski predlošci rubrika za seminar, esej, istraživački i završni rad | nema | da |  |  |  | EF-196, EF-198 |
| 66 | OC-52 | Kriterij izvora pokazuje citate bez zapisa i zapise bez citata | nema | da |  |  | provjera navoda postoji izvan rubrike |  |
| 67 | OC-58 | Ocjena obrane kao dio ocjene rada, težina vidljiva prije predaje | nema | da |  |  |  | EF-184 |
| 68 | OC-92 | AI složi nacrt rubrike iz ishoda učenja, nastavnik ga uređuje i objavljuje | nema | da | da |  | D-336: samo prijedlog, nastavnik potvrđuje; ustanova i nastavnik ga mogu isključiti; sa stvarnim studentima tek nakon pravnog mišljenja (D-55) i DPIA. Ne koristi studentske podatke, pa ide prvi. |  |
| 69 | OC-95 | Prije izmjene rubrike vidi se na koje ocijenjene radove utječe | nema | da | da |  |  |  |
| 70 | OC-96 | AI predloži bodove po kriteriju uz mjesto u tekstu, nastavnik potvrđuje svaki kriterij | nema | da | da |  | D-336: samo prijedlog, nastavnik potvrđuje; ustanova i nastavnik ga mogu isključiti; sa stvarnim studentima tek nakon pravnog mišljenja (D-55) i DPIA. Zadnji od svih: ocjenjivanje je u Prilogu III. Akta o UI. Traži mjerenje pristranosti i ugovor. Ne koristi zapis pisanja. |  |
| 71 | OC-129 | Ocjenjivanje 'ispunjeno' ili 'još nije' po unaprijed danim zahtjevima | nema | da |  |  |  |  |
| 72 | OC-130 | Paketi zadataka koji vode do ocjene, objavljeni unaprijed | nema | da |  |  |  |  |
| 73 | OC-131 | Ponovna predaja do praga uz ograničen broj pokušaja | nema | da |  |  | dorada postoji, bez praga i granice pokušaja |  |
| 74 | OC-132 | Unaprijed zapisan dogovor o opsegu i razini rada za ocjenu | nema | da |  |  |  |  |
| 75 | OC-135 | Student predlaže ocjenu s obrazloženjem, odlučuje nastavnik | nema | da |  |  |  |  |
| 76 | OC-136 | Studenti predlažu kriterije prije zaključavanja rubrike | nema | da |  |  |  |  |
| 77 | OC-137 | Student bira težine kriterija unutar nastavnikova raspona | nema | da |  |  |  |  |
| 78 | OC-138 | Izborni kriteriji iz ponuđenog skupa | nema | da |  |  |  |  |
| 79 | OC-140 | Ukupni dojam uz kriterije, razlika se mora obrazložiti | nema | da |  |  |  |  |
| 80 | OC-141 | Prikaz po svakom standardu umjesto prosjeka | nema | da |  |  |  |  |
| 81 | OC-142 | Pravilo najboljeg pokušaja umjesto prosjeka | nema | da |  |  |  |  |
| 82 | OC-143 | Pravilo da noviji pokušaj vrijedi više, težine vidljive unaprijed | nema | da |  |  |  |  |
| 83 | OC-144 | Način ocjenjivanja zaključan prije početka, promjena traži obavijest | nema | da |  |  |  |  |
| 84 | OC-152 | Stručni pregled rubrike prije prve uporabe, zapisan uz inačicu | nema | da |  |  |  |  |
| 85 | OC-154 | Oznaka graničnog rada za drugo čitanje po pravilu | nema | da |  |  |  | OC-381, OC-184 |
| 86 | OC-156 | Nova rubrika isprobava se na oglednim radovima prije uporabe | nema | da | da |  | u obliku: samo anonimizirani radovi uz pravnu osnovu; u testovima nikad stvarni |  |
| 87 | OC-157 | Provjera razumiju li studenti opise razina | nema | da |  |  | upitnici postoje, bez veze s rubrikom |  |
| 88 | OC-167 | Predložak za prijevod, s usporednim izvornikom i prijevodom | nema | da |  |  | dodaj: usporedni prikaz; u obliku: predložak rubrike; dio skupa uz OC-31 |  |
| 89 | OC-176 | Kriterij vezan na tehnički crtež i formulu s povijesti promjena | nema | da |  |  | tek kad uređivač to pouzdano podržava |  |
| 90 | OC-235 | Rubrika se uvozi i izvozi u otvorenom obliku | nema | da |  |  | OC-30 pokriva uvoz i kopiranje; danas samo preuzimanje kriterija iz drugog zadatka |  |
| 91 | OC-256 | Predlošci rubrika imaju vlasnika, odobrenje i datum revizije | nema | da |  |  | uz OC-31 |  |
| 92 | OC-259 | Provjera preklapanja i praznina među susjednim razinama | nema | da |  |  |  |  |
| 93 | OC-260 | Provjera da razine uspoređuju istu stvar kroz cijelu ljestvicu | nema | da |  |  |  |  |
| 94 | OC-261 | Rječnik pojmova rubrike koji vide student i ocjenjivač | nema | da |  |  |  | OC-310 |
| 95 | OC-264 | Broj razina po odluci nastavnika, uz upozorenje kad ih je previše | nema | da |  |  | Danas su točno tri razine (assignment-rubric.ts) |  |
| 96 | OC-265 | Prikaz razmaka bodova među razinama prije objave | nema | da |  |  | Razine danas nemaju bodove; ovisi o OC-4 |  |
| 97 | OC-266 | Vidljiv udio oblika i jezika u ukupnim bodovima prije zadatka | nema | da |  |  | ovisi o OC-4 | EF-299 |
| 98 | OC-268 | Savjet o pristranom jeziku u opisima, konačno potvrđuje nastavnik | nema | da |  |  |  |  |
| 99 | OC-270 | Prikaz što svaki kriterij odlučuje i koji je suvišan | nema | da |  |  |  |  |
| 100 | OC-271 | Ocjenjivači probaju opise na graničnom oglednom radu prije objave | nema | da |  |  | uz OC-68 |  |
| 101 | OC-274 | Zadatak nosi lokalni slučaj ili podatke koje rubrika boduje | nema | da |  |  | moguće danas samo slobodnim opisom zadatka | EF-212 |
| 102 | OC-327 | Vježba: isti odlomak, dva kriterija, dvije razine | nema | da |  |  |  |  |
| 103 | OC-335 | Student bira vidjeti ocjenu odmah ili nakon komentara | nema | da |  |  | uz OC-323 |  |
| 104 | OC-348 | Student obrazlaže kvalitetu izvora i to se boduje | nema | da |  |  | u obliku: kriterij u rubrici |  |
| 105 | V36 | Jedna stranica za povjerenstvo s ključnim podacima o radu | nema | da | da |  | u obliku: isto što vidi student, bez presude o procesu. Srodno IDE-U7. |  |
| 106 | OC-6 | Student vidi istu rubriku kao nastavnik od početka zadatka | ima | da |  |  |  |  |
| 107 | OC-12 | Nacrt ocjene student ne vidi dok je nastavnik ne objavi | ima | da | da |  |  |  |
| 108 | OC-13 | Student vidi razine po kriteriju, obrazloženje i komentare | ima | da |  |  | prikaz na mobitelu nije provjeren u pregledniku; bodovi po kriteriju dolaze s OC-3 |  |
| 109 | OC-33 | Rubrika uz uređivač dok student piše, sklopiva na mobitelu | ima |  |  |  | prekrivanje na uskom zaslonu nije provjereno |  |
| 110 | OC-134 | Prolaz ili neprolaz bez pretvaranja u 1 do 5 | ima |  |  |  | 'Nije zadovoljio' i prolaz postoje u radnoj ocjeni |  |
| 111 | OC-242 | Svaka promjena ocjene čuva autora, razlog, vrijeme i prijašnju vrijednost | ima |  | da |  | isto traži OC-16 |  |
| 112 | OC-254 | Skupna objava ocjena traži potvrdu koliko i kome se šalje | ima |  | da |  | isto uz OC-27 |  |
| 113 | OC-384 | Nema ocjenjivanja po krivulji ni kvote prolaza | ima |  |  |  | Takve postavke ne postoje; ljestvica ide po fiksnim bodovima |  |

## N2 · Povratna informacija i nastavnikov dan

**Što se dobije:** Brži komentari, glas, banka komentara, kalendar i obavijesti; student vidi što dalje.

**Gotovo kad:** Student dobije obavijest o svakoj objavi i ispravku; nastavnik ne traži što ga čeka.

Ukupno 89: ima 10, dio 44, nema 35, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | EF-101 | Zajednički kalendar točaka s mentorom: plan, nacrt, konačna verzija, obrana | dio |  |  |  | Etape i termini konzultacija postoje; dodaj: jedan kalendarski prikaz s obranom (vidi IDE-V5). |  |
| 2 | EF-194 | Popis za nastavnika prije objave: zadatak, rubrika, razina pomoći, etape | dio |  |  |  | postoji pregled obavijesti prije objave; nema popisa za provjeru |  |
| 3 | IDE-V5 | Vremenska crta mentorstva od teme do predaje | dio |  |  |  | Postoji vremenska crta s verzijama i rokovima; faze tema i obrana nisu sve potvrđene. |  |
| 4 | IDE-T4 | Obavijest na mobitelu o komentaru ili roku | dio |  | da |  | Poslužitelj ima rute, web se ne pretplaćuje. NF-1 (P-17) i NF-4 (NZ-9): ulazi u pilot, bez naslova rada; potreban pregled privatnosti. |  |
| 5 | IDE-T7 | Vertikalni pregled komentara za nastavnika na mobitelu | dio |  |  |  | Postoji zaseban pregled za mobitel; dodaj: sve radnje komentiranja i usporedbu. |  |
| 6 | IDE-R19 | Nakon konzultacija popis dogovorenog i što je napravljeno | dio |  |  |  | Dogovoreni zadaci ulaze u pripremu; dodaj: oznaka napravljenog po stavci. |  |
| 7 | R-20 | Nastavnik vidi radove po vremenu predaje i filtrira po činjenicama, bez rangiranja | dio | da |  |  | Filtri stanja i grupe postoje; nema filtra po činjenici u zapisu. U obliku: nikad sortiranje po sumnji. | EF-16 |
| 8 | EF-61 | Uz povratnu informaciju piše odnosi li se na tekst, verziju, komentar ili način rada | dio | da |  |  | Komentari imaju vrstu i mjesto; ova podjela ne postoji. Srodno OC-121. |  |
| 9 | TEH-101 | Spremni komentari za česte tehničke pogreške koje mentor doradi prije slanja | dio | da |  |  | banka komentara postoji; nema tehničkih skupina ni obavezne dorade; prima OC-19 |  |
| 10 | TEH-110 | Zapisnik usmene obrane uz element rada, bez ocjene govora | dio | da | da |  | zapis razgovora i pripreme za obranu postoje; nije vezan uz element |  |
| 11 | TEH-172 | Pitanje mentoru uz element, s rokom i statusom, vidljivo prije predaje | dio | da | da |  | komentar vrste „pitanje” postoji za tekst; nema roka ni elementa |  |
| 12 | TEH-176 | Obavijest e-poštom bez povjerljivog sadržaja, poveznica vodi na točno mjesto | dio | da | da |  | obavijesti postoje; e-pošta i poveznica na element nisu potvrđene |  |
| 13 | GR-67 | Pitanje nastavniku uz dio rada; opći odgovor vide sve grupe bez imena pitača | dio | da | da |  | Postoje poruke uz rad i obavijesti kolegija; nema objave odgovora na pitanje. Poruke zajedničkog rada piše samo nositelj (ostali članovi 403) |  |
| 14 | GR-68 | Zbirne obavijesti po izboru člana i tišina izvan dogovorenih sati | dio | da |  |  | Dnevni ili tjedni sažetak i utišavanje vrste postoje; nema tihih sati ni obavijesti o izmjenama tima |  |
| 15 | GR-88 | Glasovni komentar s prijepisom koji autor ispravi prije slanja | dio | da | da |  | Glasovni komentar snima samo nastavnik, bez prijepisa; zvuk se briše s radom. Nedostaje prijepis i snimanje za članove |  |
| 16 | GR-89 | Zadatak primjerima pokaže što se smije dijeliti među grupama, a što se mora navesti | dio | da |  |  | Opis zadatka i pravila o alatima postoje; nema posebnog polja za suradnju (vidi OC-283) |  |
| 17 | GR-104 | Ispravak nakon povratne informacije kao nova verzija koju nastavnik i grupa usporede | dio | da | da |  | Vraćanje na doradu i usporedba poslanih verzija postoje po radu; za zajednički rad nisu provjereni na zaslonu člana koji ga nije započeo |  |
| 18 | GR-187 | Grupa zapiše što mijenja zbog povratne informacije i vidi je li napravljeno | dio | da | da |  | Osobni plan dorade iz komentara postoji za nositelja; nije grupni (EF-69) |  |
| 19 | OC-14 | Vođena završna povratna informacija: što je dobro, što nedostaje, što dalje | dio | da |  |  | ima jedno slobodno polje obrazloženja; nedostaje vođeni obrazac |  |
| 20 | OC-15 | Jasna stanja: predano, u ocjenjivanju, ocijenjeno, objavljeno | dio | da |  |  | ima predano i objavljeno; nedostaju 'u ocjenjivanju' i 'ocijenjeno' kao oznake na popisu |  |
| 21 | OC-17 | Red ocjenjivanja po kolegiju, grupi, stanju i roku, bez rangiranja | dio | da |  |  | popis po stanju postoji; nedostaju stanja ocjene i objave te red preko kolegija |  |
| 22 | OC-19 | Banka komentara: osobna, kolegijska i fakultetska | dio | da |  |  | ima osobnu i dijeljenu s kolegijem; nedostaje fakultetska | IDE-N4, OC-328 |
| 23 | OC-22 | Komentar vezan na odlomak i na kriterij | dio | da |  |  | vezanje na odlomak postoji; nedostaje veza na kriterij | IDE-N7 |
| 24 | OC-24 | Glasovna povratna informacija uz odlomak, s prijepisom | dio | da |  |  | snimanje i dijeljenje postoje (najviše 5 snimki); nedostaje prijepis | V45, IDE-N3 |
| 25 | OC-25 | Ocjenjivanje samo tipkovnicom: sljedeći rad, razina, komentar, spremi | dio | da |  |  | ima prečace za kriterije i ocjenu; nedostaju prečaci za sljedeći rad i spremanje. Izgled i ponašanje: [interaktivni-ekrani](../interaktivni-ekrani/README.md), Pregled radova. | IDE-N5 |
| 26 | OC-26 | Nacrt ocjene sam se sprema i nastavlja gdje je stao | dio | da |  |  | oznake razina spremaju se odmah; ocjena i obrazloženje u pisanju ne spremaju se sami | OC-198 |
| 27 | OC-27 | Skupna objava ocjena cijeloj grupi, uz zapis tko i kada | dio | da | da |  | skupno se objavljuju razine i komentari; nedostaje skupna objava brojčanih ocjena |  |
| 28 | OC-40 | Komentar na nacrtu otvoren ili riješen, s odgovorom studenta | dio | da |  |  | stanja i odgovori postoje; nije potvrđeno da rješavanje traži izmjenu ili obrazloženje. Izgled i ponašanje: [interaktivni-ekrani](../interaktivni-ekrani/README.md), Dorada po komentarima. |  |
| 29 | OC-51 | Uz komentar se vidi što je student poslije promijenio | dio | da |  |  | ima pregled promjena od zadnjeg pregleda; nedostaje veza po komentaru |  |
| 30 | OC-115 | Student odgovara: razumijem, ne razumijem, trebam primjer | dio | da |  |  | student može odgovoriti na komentar tekstom; nema gotovih odgovora ni odgovora na ocjenu | OC-329 |
| 31 | OC-121 | Komentar se može svrstati: cilj, stanje, sljedeći korak | dio | da |  |  | ima vrste komentara (obavezno, prijedlog, pitanje, pohvala) |  |
| 32 | OC-123 | Konzultacije vezane uz kriterij, dogovor vide oboje | dio | da | da |  | zapisi dogovora i radni kriteriji postoje; dogovor se ne veže na pojedini kriterij | V28 |
| 33 | OC-125 | Najviše tri glavna komentara jasno istaknuta | dio | da |  |  | postoji vrsta 'obavezno'; nema ograničenja ni isticanja tri glavna. Izgled i ponašanje: [interaktivni-ekrani](../interaktivni-ekrani/README.md), Dorada po komentarima. | EF-129 |
| 34 | OC-127 | Student pretražuje sve ranije povratne informacije po kriteriju | dio | da |  |  | povijest postoji po radu; nema pretrage preko radova |  |
| 35 | OC-187 | Odgoda predaje zbog okolnosti, bez osjetljivih detalja | dio | da | da |  | zahtjevi za produljenje i kasnu predaju postoje; razlog vidi nastavnik koji odlučuje |  |
| 36 | OC-195 | Raspodjela radova ocjenjivačima po opterećenju i stručnosti | dio | da | da |  | podjela studenata po grupama postoji; nema raspodjele po opterećenju |  |
| 37 | OC-206 | Kalendar rokova ocjenjivanja za sve kolegije nastavnika | dio | da |  |  | kalendar rokova predaje preko kolegija postoji; nema rokova ocjenjivanja |  |
| 38 | OC-276 | Stupnjevane predaje s rokom i povratnom informacijom po stupnju | dio | da | da |  | Međurokovi kolegija su samo rokovi; predaja i odobrenje etape postoje samo kod mentorstva | EF-169 |
| 39 | OC-312 | Student bira oblik povratne informacije: tekst, zvuk ili razgovor | dio | da |  |  | Tekst i razgovor postoje; glasovni komentar ima samo rutu na poslužitelju (u webu ga nisam našao); student ne bira oblik |  |
| 40 | V30 | Prijava teme i plana rada po obrascu fakulteta | dio | da |  |  | Prijedlog teme postoji; dodaj: obrazac i plan rada. |  |
| 41 | IDE-S6 | Popis pitanja za mentora skupljen uz tekst i poslan odjednom | dio | da |  |  | Postoji pitanje uz mjesto i priprema za konzultacije; dodaj: popis skupljenih pitanja i slanje odjednom. |  |
| 42 | IDE-N1 | Nastavnički pregled tko čeka povratnu informaciju i tko nije predao | dio | da |  |  | Postoji po mentorstvima i po grupama; dodaj: jedan zajednički popis kroz sve kolegije. Bez rangiranja i bez oznaka sumnje. |  |
| 43 | IDE-N10 | Poruka svima na istom zadatku jednom | dio | da |  |  | Ima „Nova objava” za kolegij ili grupu; dodaj: primatelji po zadatku. |  |
| 44 | IDE-R8 | Odbrojavanje do roka runde u zaglavlju i podsjetnik dan prije | dio | da |  |  | Rok i broj dana se vide u mentorskom prikazu; dodaj: u zaglavlju i podsjetnik (vidi IDE-T4). |  |
| 45 | GR-82 | Upute zadatka provjere se na jednostavnost, a rok i rubrika su na jednom mjestu | nema |  |  |  | u obliku: savjet nastavniku, ne blokira objavu | EF-206 |
| 46 | OC-334 | Uz ocjenu vodič za primanje kritike i sljedeći korak | nema |  |  |  | uz OC-113 |  |
| 47 | IDE-T2 | Brzi odgovor mentoru bez otvaranja cijelog uređivača | nema |  |  |  |  |  |
| 48 | EF-128 | Student bira da povratnu informaciju vidi kasnije | nema | da |  |  | Ne smije sakriti ono što student mora vidjeti (rokovi, ocjena po pravilu). Srodno OC-335. |  |
| 49 | EF-275 | AI predloži nacrt komentara, nastavnik ga uredi i pošalje | nema | da | da |  | D-336: samo prijedlog, nastavnik potvrđuje; ustanova i nastavnik ga mogu isključiti; sa stvarnim studentima tek nakon pravnog mišljenja (D-55) i DPIA. |  |
| 50 | EF-276 | Student prije početka zna pomaže li AI nastavniku i u čemu | nema | da | da |  | D-336. Obavezan dio svake AI pomoći nastavniku: bez obavijesti se ne može uključiti. Ide s prvom od njih. |  |
| 51 | TEH-99 | Ispitni način za tehnički rad s dopuštenim alatima i prilagodbama | nema | da | da |  | razlog prilagodbe vide samo ovlašteni; bez nadzora tipkanja |  |
| 52 | TEH-105 | Nastavnik na satu crta i računa, primjer ulazi u rad označen kao nastavnikov | nema | da | da |  | uz zapis podrijetla (PRODUCT §5.8) |  |
| 53 | TEH-109 | Riješeni primjer se otkriva nakon roka za usporedbu po koracima | nema | da | da |  |  |  |
| 54 | TEH-112 | Na obrani nastavnik mijenja ulaz, student predviđa učinak i to se zapiše | nema | da |  |  |  |  |
| 55 | TEH-174 | Odobrenje vanjskog mentora ili tvrtke po listu i prilogu | nema | da | da |  | pristup samo iz odnosa |  |
| 56 | GR-103 | Privatna povratna informacija svakom članu i zajednička cijeloj grupi | nema | da | da |  | Kod zajedničkog rada povratna informacija je ista za sve članove; privatne po članu nema |  |
| 57 | GR-169 | Nastavnik vidi prvo grupe koje trebaju pogledati, ostale samo po stanju | nema | da | da |  | u obliku: popis po razlozima, bez poretka i bez riječi upozorenje (§5); ne prikazuje se studentima, ali svaka činjenica o studentu vidljiva je i njemu |  |
| 58 | GR-172 | Povratna informacija grupi nosi primjer iz njezina rada | nema | da |  |  | Banka komentara postoji; u obliku: podsjetnik nastavniku, ne blokada |  |
| 59 | OC-20 | Pri odabiru razine nude se spremljeni komentari za taj kriterij | nema | da |  |  |  |  |
| 60 | OC-28 | Obavijest studentu da je ocjena objavljena, bez ocjene u poruci | nema | da |  |  |  |  |
| 61 | OC-42 | Jedan komentar cijeloj grupi o čestoj pogrešci, bez imena | nema | da |  |  | objave kolegija postoje, ali nisu povratna informacija na radove. Izgled i ponašanje: [interaktivni-ekrani](../interaktivni-ekrani/README.md), Gdje grupa zapinje. |  |
| 62 | OC-91 | Ocjenjivanje bez mreže, sukobi se prikažu i ništa se tiho ne briše | nema | da | da |  |  |  |
| 63 | OC-93 | AI sažme nastavnikove komentare grupe, bez bodova | nema | da | da |  | D-336: samo prijedlog, nastavnik potvrđuje; ustanova i nastavnik ga mogu isključiti; sa stvarnim studentima tek nakon pravnog mišljenja (D-55) i DPIA. |  |
| 64 | OC-94 | Upozorenje kad komentar ne odgovara odabranoj razini | nema | da |  |  | provjera jednostavnim pravilima, radi i kad je AI isključen |  |
| 65 | OC-113 | Student nakon ocjene piše plan po kriterijima | nema | da |  |  | postoji plan dorade tijekom rada, ne nakon ocjene |  |
| 66 | OC-114 | Student po izboru prenosi cilj u sljedeći zadatak | nema | da |  |  |  | GR-188 |
| 67 | OC-116 | Nastavnik potvrđuje je li raniji savjet primijenjen u novom radu | nema | da |  |  | u obliku: mjesto bira čovjek, bez AI procjene | EF-130 |
| 68 | OC-122 | Uz kriterij nakon ocjene ponuditi primjer, vodič ili vježbu | nema | da |  |  |  |  |
| 69 | OC-124 | Student prije nacrta bira dvije teme na koje želi povratnu informaciju | nema | da |  |  |  |  |
| 70 | OC-126 | Kratko pitanje studentu je li povratna informacija razumljiva | nema | da |  |  | samo skupni prikaz | EF-152 |
| 71 | OC-194 | Plan kapaciteta: radovi, rok, ocjenjivači i sati | nema | da |  |  |  | OC-303 |
| 72 | OC-196 | Rok za povratnu informaciju s podsjetnikom prije kašnjenja | nema | da |  |  |  |  |
| 73 | OC-197 | Ocjenjivanje jednog kriterija kroz sve radove | nema | da |  |  |  |  |
| 74 | OC-199 | Podsjetnik da komentar bude konkretan, uz kriterij i sljedeći korak | nema | da |  |  | jednostavan popis, radi i kad je AI isključen |  |
| 75 | OC-200 | Upozorenje na osobnu ili uvredljivu formulaciju komentara | nema | da |  |  | u obliku: popis izraza bez AI-ja; nastavnik odlučuje |  |
| 76 | OC-205 | Zamjena ocjenjivača uz prijenos nacrta | nema | da | da |  | zamjene mentora postoje, ne za nacrte ocjena |  |
| 77 | OC-323 | Povratna informacija stiže prije ocjene, ocjena se otvara kasnije | nema | da | da |  |  |  |
| 78 | OC-324 | Student sažme povratnu informaciju svojim riječima prije ocjene | nema | da |  |  | ocjena se ne uvjetuje; uz OC-126 |  |
| 79 | IDE-V11 | Mreža studenata i faza, bez rangiranja | nema | da |  |  | U obliku: samo faze i tko čeka, bez usporedbe ili poretka studenata. |  |
| 80 | OC-18 | Predaje se dodjeljuju asistentima po grupama i svatko vidi samo svoje | ima | da | da |  | zabrana na poslužitelju nije provjerena testom |  |
| 81 | OC-21 | Komentar na radu sprema se u banku bez ponovnog pisanja | ima | da |  |  |  |  |
| 82 | OC-23 | Opći komentar na cijeli rad koji se sprema i student ga vidi | ima | da |  |  | tvrdnja iz dokumenta da tiho pada nije potvrđena u kodu |  |
| 83 | OC-39 | Student šalje nacrt na povratnu informaciju i nastavlja pisati | ima | da |  |  | za mentorirane radove; provjeriti da radi i na kolegijskom zadatku | EF-26 |
| 84 | OC-41 | Usporedba nacrta i završne verzije uz komentare | ima | da |  |  | samo između poslanih verzija (D-202) |  |
| 85 | OC-46 | Produljenje roka pojedinom studentu s vrstom razloga | ima | da | da |  |  |  |
| 86 | OC-47 | Rad se vraća na doradu s novim rokom, stara predaja ostaje | ima | da | da |  |  |  |
| 87 | IDE-N6 | Prikaz samo onoga što se promijenilo od zadnjeg pregleda | ima |  |  |  | Izgrađeno. |  |
| 88 | IDE-N8 | Termini konzultacija s bilješkom uz rad | ima |  |  |  | Izgrađeno (termini, zapisnik, kalendar). Povezivanje s vanjskim kalendarom ne postoji. NF-6: zapisnik piše samo mentor, student čita. |  |
| 89 | IDE-N9 | Obavijest nastavniku samo za predaju i pitanje, ne za svako tipkanje | ima |  |  |  | Obavijesti nastaju samo za događaje (predaja, komentar, verzija), ne za tipkanje. |  |

## N3 · Recenzija kolega, moderacija i žalba

**Što se dobije:** Anonimna recenzija, drugo čitanje i žalba s rokom i zapisom.

**Gotovo kad:** Anonimnost se ne probija ni jednim odgovorom poslužitelja.

Ukupno 30: ima 3, dio 11, nema 16, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | EF-70 | Nastavnik moderira štetnu recenziju i ostaje trag | dio |  | da |  |  |  |
| 2 | GR-69 | Grupa recenzira rad druge grupe po rubrici, anonimno među studentima | dio | da | da |  | Anonimna recenzija postoji po studentu; nema recenzije grupe od grupe | GR-77, EF-68 |
| 3 | GR-70 | Recenzent se prije prave recenzije uvježba na primjeru i dobije osvrt na svoju recenziju | dio | da | da |  | Kalibracija recenzije postoji u bazi (peer_review_calibration) i moderacija; provjeriti zaslon. Spaja i EF-66, EF-67 | GR-76, EF-66, EF-67, OC-78 |
| 4 | GR-71 | Grupa odgovara na recenziju stavku po stavku i veže je uz novu verziju | dio | da | da |  | Odgovor autora na recenziju postoji pojedinačno; nema stavki s prihvaćeno/odbijeno ni veze na verziju | EF-69 |
| 5 | GR-105 | Žalba jednog člana s rokom, drugim ocjenjivačem i zapisanom odlukom | dio | da | da |  | Prigovor na ocjenu s jednim odgovorom postoji uz rad; nema posebnog postupka po članu, ni drugog ocjenjivača ni paketa dokaza (vidi OC-70 do OC-72) |  |
| 6 | OC-67 | Moderacija: pregled raspodjele po grupi i ocjenjivaču | dio | da |  |  | ima raspodjelu razina po kriteriju i grupi; nema po ocjenjivaču ni po ocjenama | V34 |
| 7 | OC-76 | Studenti anonimno recenziraju radove po kriterijima | dio | da | da |  | ima anonimnu recenziju, odobravanje i povlačenje; anonimnost se ne bira po zadatku i nema bodova | TEH-103 |
| 8 | OC-77 | Dodjela recenzija izvan vlastite grupe, uz prijavu sukoba interesa | dio | da | da |  | ima determinističku dodjelu i najmanji broj radova; nema isključenja grupe, sukoba ni upozorenja za male grupe |  |
| 9 | OC-79 | Mentor i povjerenstvo na završnom radu uz jedan zapis | dio | da | da |  | povjerenstvo je samo popis i ne daje pristup radu; nema više ocjenjivača |  |
| 10 | OC-183 | Zapisnik povjerenstva koje potvrđuje ocjene | dio | da | da |  | postoji popis članova povjerenstva; nema zapisnika o ocjenama |  |
| 11 | OC-321 | Student prije pisanja boduje ogledne radove po rubrici, bez ocjene | dio | da |  |  | Poslužitelj ima kalibracijske primjere samo unutar kruga recenzije (nakon predaje); u webu ih nema | OC-322 |
| 12 | TEH-108 | Zapis da je drugi student ili mentor provjerio proračun i kako | nema | da | da |  |  |  |
| 13 | GR-11 | Članovi grupe anonimno procijene ponašanje jedni drugih, nastavnik vidi tko je što napisao | nema | da | da |  | Recenzija među studentima za radove postoji i može poslužiti kao temelj; unutar tima nema ničega. u obliku: bez automatskog faktora i ranga | GR-10, GR-12 |
| 14 | GR-13 | Samoprocjena suradnje za razmišljanje i razgovor, bez bodova | nema | da |  |  | Postoji samoprovjera po kriterijima rada (student/rubric), ne suradnje; OC-75 ide ovdje | OC-75 |
| 15 | GR-46 | Grupe zamijene nacrte i objasne što su zbog toga promijenile | nema | da | da |  |  |  |
| 16 | OC-66 | Dva ocjenjivača neovisno boduju, a velika razlika traži usklađivanje | nema | da | da |  |  | EF-293 |
| 17 | OC-69 | Ocjenjivač se izuzima zbog sukoba interesa i rad dobiva drugi | nema | da | da |  |  |  |
| 18 | OC-72 | Drugo čitanje i povjerenstvo kao koraci žalbe s rokovima | nema | da | da |  |  |  |
| 19 | OC-139 | Usporedba radova u parovima samo za usklađivanje ocjenjivača | nema | da | da |  | rezultat nikad ocjena ni rang (bez rangiranja) |  |
| 20 | OC-145 | Mjera slaganja ocjenjivača uz broj radova i ocjenjivača | nema | da |  |  |  |  |
| 21 | OC-146 | Prikaz strogosti ocjenjivača za moderaciju, bez mijenjanja ocjena | nema | da | da |  |  |  |
| 22 | OC-147 | Ponovno bodovanje uzorka bez uvida u prvu ocjenu radi provjere pomaka | nema | da | da |  |  |  |
| 23 | OC-148 | Biblioteka anonimiziranih oglednih radova po razinama | nema | da | da |  | uz pravnu osnovu i suglasnost |  |
| 24 | OC-155 | Mjerno dvostruko bodovanje uzorka koje ne mijenja ocjene | nema | da | da |  |  |  |
| 25 | OC-190 | Pisana recenzija završnog rada po kriterijima, odvojena od mentora | nema | da | da |  |  |  |
| 26 | OC-220 | Student prigovara na AI komentar i on bez pregleda ne utječe na ocjenu | nema | da | da |  | ovisi o OC-48; prigovor na objavljenu procjenu već postoji (assessment-objections) |  |
| 27 | OC-330 | Razred zajedno boduje anonimni odlomak i raspravlja | nema | da | da |  | ovisi o pristanku (OC-255) |  |
| 28 | OC-65 | Anonimno ocjenjivanje: ime skriveno do objave ocjena | ima | da | da |  |  | EF-71 |
| 29 | OC-70 | Student u aplikaciji ulaže prigovor na objavljenu ocjenu | ima | da | da |  | rok i način neka zadaje fakultet; izvor roka nije provjeren | EF-72 |
| 30 | OC-71 | Nastavnik odgovara na prigovor i ispravlja ocjenu, sve ostaje zapisano | ima | da | da |  |  |  |

## N4 · Kolegij, program i ishodi

**Što se dobije:** Pregled po ishodima, opterećenju i programu, samo zbirno.

**Gotovo kad:** Skupina premala za anonimnost se ne prikazuje.

Ukupno 129: ima 6, dio 25, nema 98, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | OC-380 | Vidi se koriste li se sve razine ljestvice kako je zamišljeno | dio |  |  |  | Postoje brojke po razini; nema oznake razine koju nitko ili svi biraju |  |
| 2 | IDE-U3 | Zbirni pregled po fazama završnih radova, bez imena i ocjena | dio |  |  |  | Postoji izvješće sa zbrojevima; potvrditi prikaz po smjeru. |  |
| 3 | R-19 | Fakultet vidi samo zbirne brojke o pisanju i navođenju, bez pojedinaca | dio | da | da |  | Zbirni pregled kolegija ima samo stanja rada. U obliku: bez mjera iz vremena po studentu (pravilo 4). | EF-29, EF-113, R-138, R-140, R-106, R-72, R-162 |
| 4 | TEH-102 | Zbirno gdje skupina zapinje po komentarima, bez imena i rangiranja | dio | da |  |  | zbirni prikaz kolegija postoji; nema po koraku i jedinici; prag najmanje skupine obavezan | EF-238, EF-239 |
| 5 | TEH-256 | Veza sa sustavom za učenje: zadatak iz kolegija i ocjena koju je nastavnik odobrio | dio | da | da |  | poslužiteljski LTI 1.3 postoji; cijeli tok na zaslonu nije provjeren; prijava ostaje AAI@EduHr; isto traži EF-88/89, OC-87 | EF-88, EF-89, EF-90, V11, OC-87 |
| 6 | GR-114 | Zbirni izvoz za fakultet bez malih skupina u kojima se netko može prepoznati | dio | da | da |  | Zbirni pregled bez imena i poretka postoji; prag male skupine provjeriti i dodati za grupni rad (OC-250) |  |
| 7 | GR-118 | Portfelj člana s odabranim dijelovima i ulogama, bez tuđih procjena i zapisa | dio | da | da |  | Izvoz predanih radova za portfelj postoji; nema dijelova, uloga ni refleksije, a portfelj za člana koji nije nositelj nije provjeren | GR-152 |
| 8 | GR-175 | Zbirna procjena vremena ocjenjivanja po zadatku za planiranje nastavnika | dio | da | da |  | Opterećenje mentora postoji; vrijeme ocjenjivanja ne. u obliku: dobrovoljna procjena, bez mjerenja nastavnika | EF-151, OC-193 |
| 9 | GR-176 | Sljedeći nastavnik dobiva upute, rubriku, primjere i bilješku što je zapinjalo | dio | da |  |  | Prijenos zadataka postoji; nema primjera ni bilješke |  |
| 10 | OC-29 | Izvoz ocjena u tablicu za ISVU i Merlin bez prepisivanja | dio | da | da |  | postoji probni ISVU i CSV stanja predaja bez ocjena; JMBAG se ne čuva; ovisi o PG-10 |  |
| 11 | OC-32 | Udio rada u ocjeni kolegija i zbroj svih dijelova | dio | da |  |  | težine dijelova upisuju se u pravila polaganja; nema zbroja po studentu (PG-10: traži potvrdu) |  |
| 12 | OC-88 | Upis konačne ocjene u ISVU uz dogovor i ovlasti | dio | da | da |  | samo probni izvor; stvarna veza tek uz ugovor |  |
| 13 | OC-107 | Uvoz ishoda iz silabusa kolegija uz potvrdu nastavnika | dio | da |  |  | ishodi silabusa upisuju se ručno i vide studentu; nema uvoza ni prijenosa u rubriku |  |
| 14 | OC-112 | Student prije kolegija vidi ishode i kriterije ocjenjivanja | dio | da |  |  | ishode vidi upisani student, kriterije tek uz zadatak |  |
| 15 | OC-117 | Portfelj radova koje student sam bira kroz studij | dio | da | da |  | ima izvoz predanih radova; nema trajnog odabranog portfelja | EF-112, OC-224 |
| 16 | OC-118 | Osvrt uz portfelj po kriterijima programa | dio | da |  |  | ima osvrte po zadanim vještinama, ne po kriterijima programa | OC-282 |
| 17 | OC-128 | Izvoz portfelja za poslodavca uz studentov odabir | dio | da | da |  | PDF i paket po predanom radu postoje; ocjene i komentari nisu birljivi dio |  |
| 18 | OC-149 | Analiza kriterija: raspodjela i preklapanje | dio | da |  |  | raspodjela po razinama postoji; nema veze s ukupnim rezultatom ni preklapanja |  |
| 19 | OC-177 | Vanjski mentor prakse vidi samo svog studenta i svoje kriterije | dio | da | da |  | dnevnik prakse vodi nastavnik mentor; nema vanjske uloge |  |
| 20 | OC-178 | Dogovor prakse student, fakultet i poslodavac: ishodi, sati, ocjenjivač | dio | da | da |  | postoji otvaranje prakse s organizacijom; nema trostrane potvrde |  |
| 21 | OC-185 | Nadoknada slabijeg dijela jačim samo po pravilniku | dio | da |  |  | pravila polaganja imaju pragove; nema nadoknade |  |
| 22 | OC-277 | Nastavnik odobrava temu prije pisanja i navodi razlog odbijanja | dio | da | da |  | Postoji samo za završne radove, ne za zadatke kolegija |  |
| 23 | OC-290 | Gomilanje rokova iste generacije vidi se prije objave zadatka | dio | da | da |  | Nastavnik vidi svoje kolegije u istom tjednu, student svoje; nema provjere pri objavi ni kroz tuđe kolegije |  |
| 24 | OC-298 | Rok u ispitnom tjednu ili na praznik traži potvrdu nastavnika | dio | da |  |  | Ustanova upisuje ispitne rokove; obrazac zadatka ih ne provjerava |  |
| 25 | V17 | Uprava vidi opterećenje mentora i dobiva prijedlog mentora po temi | dio | da | da |  | Opterećenje postoji; dodaj: prijedlog po temi. Bez nadzora studenata. |  |
| 26 | OC-273 | Pitanja nastavniku prije objave: može li se zadatak riješiti bez gradiva | nema |  |  |  |  | EF-181, EF-182, EF-231 |
| 27 | TEH-98 | Nastavnikov popis formula i tablica priložen zadatku, student ga ne mijenja | nema | da | da |  |  |  |
| 28 | TEH-180 | Sigurnosna procjena laboratorija i terena prije rada s potvrdom | nema | da |  |  | u sučelju riječ „rizik” ne smije (rječnik) |  |
| 29 | TEH-181 | Etička odobrenja i pristanci uz rad; bez odobrenja se ne objavljuje | nema | da | da |  |  | V31, EF-271 |
| 30 | TEH-243 | Povezivanje elemenata rada s ishodima učenja, zbirno bez rangiranja | nema | da | da |  | traži ugovor i pravila čuvanja | GR-177, EF-211, EF-215, EF-289, OC-103 |
| 31 | GR-74 | Rasprava u nastavi o razlikama pristupa dviju grupa, bez poretka | nema | da | da |  | u obliku: uz pristanak grupa, bez mjera i poretka |  |
| 32 | GR-109 | Nastavnik vidi na kojim dijelovima zadatak zapinje, bez poretka grupa | nema | da |  |  | u obliku: zbirno, iz stanja etapa, ne iz vremena pisanja (§5 t.4) | GR-110 |
| 33 | GR-122 | Nastavnikova preporuka uz potvrđene uloge, student bira što šalje | nema | da | da |  | traži uloge (R-127) |  |
| 34 | GR-123 | Grupa nakon ocjene može objaviti rad kao otvoreni materijal uz pristanak svih | nema | da | da |  | ide uz GR-119 |  |
| 35 | GR-178 | Nastavnik procijeni sate po dijelu i usporedi s ECTS bodovima | nema | da |  |  | Ovamo se spaja OC-291. Sadrži: po dijelu zadatka; procjena nastavnika, ne mjerenje studenta | OC-291 |
| 36 | GR-179 | Studenti nakon predaje dobrovoljno upišu uloženo vrijeme, samo zbirno | nema | da | da |  | u obliku: samo studentov unos, nikad iz zapisa pisanja (§5 t.4), prag male skupine |  |
| 37 | GR-180 | Anonimizirani uzorak radova s rubrikom i zapisom moderacije za akreditaciju | nema | da | da |  | Ovamo se spaja OC-104. Sadrži: promjena zadatka izvedena iz dokaza | V7, EF-256, EF-258, OC-383, OC-104, OC-105 |
| 38 | GR-181 | Studenti vide što je u zadatku promijenjeno na temelju prošle generacije | nema | da |  |  |  |  |
| 39 | GR-182 | Grupni rad od vođenog do samostalnog kroz godine s istim ulogama | nema | da |  |  | traži uloge (R-127) |  |
| 40 | GR-183 | Vanjski ispitivač dobiva uzorak predaja i kriterije samo za čitanje | nema | da | da |  | Ovamo se spaja OC-181. Sadrži: bez imena procjenjivača i bez zapisa izvan uzorka | OC-181 |
| 41 | GR-184 | Student dokazuje raniju ulogu u grupnom radu, a odluku donosi nastavnik | nema | da |  |  | Ovamo se spaja OC-231. Sadrži: dokaz uloge iz ranijeg rada | OC-231 |
| 42 | OC-82 | Usporedba kriterija istog kolegija kroz godine, bez rangiranja studenata | nema | da |  |  |  |  |
| 43 | OC-97 | Svaki kriterij rubrike vezan na ishod učenja ili označen da ga nema | nema | da |  |  | ishodi postoje u silabusu kolegija |  |
| 44 | OC-98 | Ishodi kolegija povezani s ishodima programa i razinom HKO-a | nema | da |  |  |  | EF-254 |
| 45 | OC-99 | Matrica: koji zadaci ocjenjuju koji ishod i koji ostaje neocijenjen | nema | da |  |  |  | EF-255, OC-102 |
| 46 | OC-100 | Koliko koji kriterij doprinosi ishodu, bez dvostrukog brojanja | nema | da |  |  |  |  |
| 47 | OC-101 | Neobvezna oznaka zahtjevnosti kriterija kao savjet | nema | da |  |  |  | OC-285 |
| 48 | OC-106 | Inačice ishoda i prikaz utjecaja promjene na rubrike | nema | da |  |  |  |  |
| 49 | OC-108 | Savjet pri pisanju ishoda: je li mjerljiv | nema | da |  |  |  | OC-269 |
| 50 | OC-109 | Jedan prikaz gdje se ishod uči i gdje se ocjenjuje | nema | da |  |  |  |  |
| 51 | OC-110 | Prag ostvarenosti ishoda odvojen od prolaza kolegija | nema | da |  |  |  |  |
| 52 | OC-111 | Pokrivenost ishoda kroz kolegije programa, bez profila studenta | nema | da |  |  |  | EF-297, OC-293 |
| 53 | OC-119 | Student vidi svoj rast na ranom i kasnom radu po istoj rubrici | nema | da |  |  | bez usporedbe s drugima |  |
| 54 | OC-120 | Prekretnice portfelja kao potvrda predaje, bez ocjene | nema | da |  |  |  |  |
| 55 | OC-150 | Upozorenje na kriterij koji ne razlikuje razine | nema | da |  |  |  |  |
| 56 | OC-151 | Provjera ponaša li se kriterij različito po skupinama | nema | da | da |  | samo uz pravnu osnovu, male skupine skrivene |  |
| 57 | OC-153 | Fakultet vidi koji kriterij ruši prolaz i zašto | nema | da |  |  |  |  |
| 58 | OC-159 | Usporedba rubrika srodnih kolegija bez prisilnog ujednačavanja | nema | da |  |  |  |  |
| 59 | OC-160 | Izvještaj o kvaliteti ocjenjivanja s uzorkom i ograničenjima | nema | da |  |  |  |  |
| 60 | OC-179 | Povratna informacija na sredini prakse | nema | da |  |  |  |  |
| 61 | OC-180 | Završna procjena prakse s primjerima ili 'nije opaženo' | nema | da |  |  |  |  |
| 62 | OC-182 | Izvještaj vanjskog ispitivača i odgovor fakulteta uz rubriku | nema | da |  |  |  |  |
| 63 | OC-188 | Prijenos položenih dijelova pri ponovnom upisu | nema | da | da |  |  |  |
| 64 | OC-189 | Godišnji napredak doktoranda s rubrikom i povjerenstvom | nema | da | da |  |  |  |
| 65 | OC-201 | Skupna usporedba opsega komentara po razini ocjene | nema | da |  |  |  |  |
| 66 | OC-202 | Voditelj kolegija pregledava najavljeni uzorak povratnih informacija | nema | da | da |  |  |  |
| 67 | OC-203 | Trošak ocjenjivanja po kolegiju iz sati i pravila fakulteta | nema | da |  |  |  |  |
| 68 | OC-204 | Evidencija sati vanjskih ocjenjivača za isplatu, bez ocjena studenata | nema | da |  |  |  |  |
| 69 | OC-207 | Skupni izvještaj fakultetu o pravodobnosti povratne informacije, bez imena | nema | da |  |  |  |  |
| 70 | OC-208 | Obuka ocjenjivača s oglednim radovima i potvrdom | nema | da |  |  |  |  |
| 71 | OC-227 | Ljestvice ocjena drugih zemalja kao postavke ustanove, s izvorom i datumom | nema | da |  |  | uz OC-5 |  |
| 72 | OC-228 | Tablica pretvorbe ocjena za razmjenu, s imenom tko ju je odobrio | nema | da | da |  |  |  |
| 73 | OC-229 | Prijepis ocjena s objašnjenjem ljestvice, ishoda i ECTS bodova | nema | da | da |  | u obliku: jasno neslužben (službena ocjena je u ISVU-u) |  |
| 74 | OC-230 | Podaci za dodatak diplomi koje odobrava fakultet | nema | da | da |  |  |  |
| 75 | OC-232 | Mikrovjerodajnica fakulteta s kriterijima, dokazom i datumom | nema | da | da |  |  | OC-405, OC-406 |
| 76 | OC-234 | Razmjena ishoda i rubrika otvorenim standardom CASE | nema | da |  |  | uz OC-235 |  |
| 77 | OC-238 | Uz zadatak je zapisan dogovor za ocjenjivanje studenta na razmjeni | nema | da | da |  | prijava samo AAI@EduHr (D-09) |  |
| 78 | OC-239 | Zajednička rubrika dviju ustanova za dvostruku diplomu | nema | da | da |  |  |  |
| 79 | OC-275 | Varijante zadatka jednake težine za grupe s istom rubrikom | nema | da |  |  |  |  |
| 80 | OC-279 | Zadatak za stvarnog naručitelja sa zapisanim rokom i oblikom proizvoda | nema | da |  |  |  |  |
| 81 | OC-280 | Student bira ponuđenu temu ili predlaže svoju uz odobrenje | nema | da |  |  |  |  |
| 82 | OC-286 | Kolega pregleda zadatak prije objave | nema | da |  |  |  |  |
| 83 | OC-288 | Arhiva zadataka s nastavnikovom bilješkom za sljedeću godinu | nema | da |  |  | postoji prijenos zadataka u drugi kolegij, bez bilješke |  |
| 84 | OC-289 | Program vidi sve zadatke, rokove i težine jedne generacije | nema | da |  |  |  |  |
| 85 | OC-292 | Program vidi ponavlja li se isti oblik ocjenjivanja | nema | da |  |  |  |  |
| 86 | OC-294 | Jedan zadatak više kolegija, svaki nastavnik boduje svoj kriterij | nema | da | da |  |  |  |
| 87 | OC-295 | Program vidi iste zadatke na dva kolegija | nema | da |  |  | uspoređuju se upute zadataka, ne radovi studenata |  |
| 88 | OC-296 | Pokazuje stiže li povratna informacija prije sljedećeg sličnog zadatka | nema | da |  |  | uz OC-207 |  |
| 89 | OC-297 | Program vidi broj ocjenjivanih zadataka po kolegiju | nema | da |  |  |  |  |
| 90 | OC-299 | Sukobi rokova za stvarne kombinacije izbornih kolegija | nema | da | da |  |  |  |
| 91 | OC-300 | Godišnji zapis promjena ocjenjivanja s razlogom | nema | da |  |  |  | EF-257 |
| 92 | OC-331 | Kratka provjera razumijevanja zadatka prije pisanja, bez ocjene | nema | da |  |  |  |  |
| 93 | OC-336 | Skupni pregled koliko generacija razumije ocjenjivanje | nema | da | da |  | bez imena i rangiranja |  |
| 94 | OC-369 | Zapisan opis studenta koji jedva prolazi, prije ocjenjivanja | nema | da |  |  |  |  |
| 95 | OC-370 | Procjena praga po kriteriju metodom Angoff | nema | da |  |  |  |  |
| 96 | OC-371 | Drugi krug procjene praga nakon rasprave, prvi ostaje zapisan | nema | da |  |  | uz OC-370 |  |
| 97 | OC-372 | Povjerenstvo vidi učinak praga na prošlogodišnjim rezultatima bez imena | nema | da |  |  |  |  |
| 98 | OC-373 | Prag iz radova koje ocjenjivači označe kao granične | nema | da |  |  |  |  |
| 99 | OC-374 | Prag unutar granica fakulteta metodom Hofstee | nema | da |  |  |  |  |
| 100 | OC-375 | Odluka povjerenstva o pragu s članovima i datumom | nema | da |  |  | uz OC-183 |  |
| 101 | OC-376 | Isti sidreni radovi kroz godine drže isti standard | nema | da |  |  | uz OC-148 |  |
| 102 | OC-377 | Usklađivanje praga među varijantama zadatka | nema | da |  |  | ovisi o OC-275 |  |
| 103 | OC-378 | Izvještaj koliko ocjenjivača i zadataka treba za pouzdanu odluku | nema | da |  |  | uz OC-145; ne mijenja ocjene |  |
| 104 | OC-379 | Analiza studenta, kriterija, ocjenjivača i zadatka zajedno | nema | da |  |  | bez automatske korekcije |  |
| 105 | OC-382 | Skupni pregled koliko je prigovora promijenilo ocjenu i zašto | nema | da | da |  | prigovori i ispravci se već bilježe |  |
| 106 | OC-385 | Kriterij povezan s DigComp kompetencijom i razinom | nema | da |  |  |  |  |
| 107 | OC-386 | Kriterij povezan s drugim europskim okvirima samo gdje je ishod | nema | da |  |  |  |  |
| 108 | OC-387 | Uz ishod ESCO vještina za prikaz poslodavcu uz pristanak | nema | da |  |  |  |  |
| 109 | OC-388 | Strukovni standard s izdavateljem i verzijom uz kriterij | nema | da |  |  |  |  |
| 110 | OC-389 | Jedan dokaz ne broji se kao tri kompetencije | nema | da |  |  | uz OC-100 |  |
| 111 | OC-390 | Razina vještine iz više radova, potvrđuje nastavnik | nema | da |  |  |  |  |
| 112 | OC-391 | Skupni prikaz vještina generacije prema okviru, bez imena | nema | da |  |  |  | OC-399 |
| 113 | OC-392 | Savjet programu koji zadatak pokriva nepokrivenu kompetenciju | nema | da |  |  |  |  |
| 114 | OC-393 | Europass prikaz vještina iz radova uz pristanak studenta | nema | da |  |  |  |  |
| 115 | OC-394 | Stara ocjena ostaje vezana na staru verziju okvira | nema | da |  |  |  |  |
| 116 | OC-395 | Provjeren hrvatski naziv kompetencije uz izvorni | nema | da |  |  |  |  |
| 117 | OC-396 | Vještine suradnje i mišljenja boduju se samo iz dokaza u radu | nema | da |  |  |  | OC-400 |
| 118 | OC-398 | Poduzetnička i projektna vještina iz zadatka za naručitelja | nema | da |  |  | ovisi o OC-279 |  |
| 119 | V12 | Tvrtke nude teme, a student sam odlučuje što im pokazuje | nema | da | da |  | u obliku: tvrtka vidi samo ono što student pošalje, nikad rad uživo ni reprodukciju (t. 7, C-23). |  |
| 120 | V8 | Iz anonimne literature svih radova vidi se što se citira i što nije istraženo | nema | da | da |  | Samo zbirno, uz pravnu osnovu. |  |
| 121 | V35 | Fakultet vidi koja se pravila najčešće krše i ispravlja nejasna | nema | da | da |  | Samo zbirno, uz prag male skupine. |  |
| 122 | V21 | Student vidi kad kasniji rad citira njegov | nema | da | da |  | Uz pristanak; bez rangiranja. |  |
| 123 | FAK-15-SRV | Kolegij i rad znaju svoj fakultet i na zajedničkoj domeni sveučilišta | nema | da | da |  |  |  |
| 124 | EF-189 | Zbirni pregled kolegija bez imena studenata | ima | da | da |  | postoji samo po stanju rada, s pragom za male skupine |  |
| 125 | OC-81 | Nastavnik vidi na kojem kriteriju grupa najviše zapinje | ima | da |  |  | Izgled i ponašanje: [interaktivni-ekrani](../interaktivni-ekrani/README.md), Gdje grupa zapinje. |  |
| 126 | OC-250 | Zbirni prikaz skriva skupine premale za anonimnost | ima |  | da |  | vrijedi za zbirni pregled kolegija; isti prag treba svakom novom zbirnom izvještaju |  |
| 127 | OC-301 | Student vidi rokove svih kolegija na jednom mjestu i u svom kalendaru | ima |  | da |  |  | EF-102 |
| 128 | IDE-U5 | Prijenos mentorstva uz trag odobrenja, komentari ostaju | ima |  | da |  | Izgrađeno. |  |
| 129 | IDE-U10 | Zbirni pregled korištenja po mjesecima, bez praćenja pojedinaca | ima |  |  |  | Izgrađeno kao zbirni prikaz za 28 dana; po mjesecima ne postoji. |  |

## X · Šire od jednog rada

**Što se dobije:** Dvije ideje koje se rade kad sve gore bude gotovo.

**Gotovo kad:** Zaseban dogovor.

Ukupno 2: ima 0, dio 0, nema 2, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | IDE-R20 | Pregled što još čeka poslužitelj, umjesto tihih isključenih stavki | nema |  |  |  | Isključene stavke imaju razlog uz sebe (npr. „još nije dostupno”). U obliku: bez datuma i obećanja. |  |
| 2 | V9 | Isti uređivač od maturalnog rada do doktorata | nema | da | da |  | u obliku: prijava samo AAI@EduHr (D-09). Zaseban korak širenja. |  |
