# Prijava, uloge, ustanove i ISVU: odluke, pravila i preostale stavke (2. dio)

Doslovno preneseni retci s odlukama, pravilima i otvorenim pitanjima te retci s ID-evima kojih nije bilo u planu. Područje: [prijava-uloge-ustanove-i-isvu.md](prijava-uloge-ustanove-i-isvu.md). Ostali tekst dokumenta nije ovdje; ostaje u izvoru. Stanje u kodu nije provjereno.

## [ANALITIKA-USTANOVA-ISTR.md](../ANALITIKA-USTANOVA-ISTR.md)

- Zadatak: PIL-ANALITIKA-USTANOVA-ISTR (`pil-analitika-ustanova-istr`), odluka Daniela 11. 12. 2026. („Upiši sve”). Samo dokument, bez koda.
- Stanje koda pročitano je iz `main` grana: `ductura/Institution_server` @ `e1dc7a6` (ugovori u `server/contracts/routes/`, README-ovi u `server/database/**` i `server/http/**`) i `ductura/Institution_front_web_chrome` @ `dbeda49` (`packages/app/src/host/**`, `packages/app/src/routes.ts`). Granice su iz Ductus `docs/PRODUCT.md` §3, §5 i §11 i iz `docs/pravno/` (DPIA ulaz, EU AI akt). Što dekanat i nastavnik stvarno traže nije provjereno s njima: to su pretpostavke izvedene iz postojećih ugovora i dokumenata, pa prvi zadatak mora proći Danielov uvid prije gradnje.

| Što | Ruta / mjesto | Tko čita | Što daje | Zaštita malih skupina |
|---|---|---|---|---|
| Zbirni pregled kolegija | `course.aggregate.get`, `GET /api/v1/courses/{id}/aggregate` | nastavnik kolegija | studenti po najdaljoj etapi rada, započeti, ukupno; po kontrolnoj točki predano na vrijeme / kasno / nepredano i vraćeno na doradu; raspodjela vremena predaje (više od 48 h ranije, zadnja 48 h, nakon roka) | manje od 5 studenata ili ćelija ispod 5: `suppressed`; točka čiji se `n` razlikuje za 1 do 4 od objavljenog skriva se cijela |
| Rokovi | `teacher.deadline-calendar.get`, `teacher.deadline-requests.get`, `teacher.deadline-extensions.get`, `profile.upcoming-deadlines.get` | nastavnik, mentor | kalendar rokova (zadaci, kontrolne točke, produljenja, kasne iznimke, konzultacije), do 92 dana | po odnosu, samo svoje |
| Ustanova | `institution.admin-courses.get`, `institution.retention.get`, `institution.action-log.get`, `institution.assistant-request-limit.get`, `institution.origin-thresholds.get` | administrator ustanove | kolegiji godine s brojem upisanih, nositelj, tim i grupe (bez imena studenata); suhi prolaz čuvanja podataka; dnevnik radnji; dnevni limit upita pomoćnika (broj upita, nikad iznos); pragovi podrijetla | po odnosu (ustanova sesije) |

| Potreba | Primjer prikaza | Postoji? |
|---|---|---|
| Rokovi | broj rokova po tjednu na razini ustanove (da se vidi nakupljanje rokova studentima) | ne |

| Potreba | Primjer prikaza | Postoji? |
|---|---|---|
| Rokovi | kalendar | da |
| Studenti kojima treba poticaj | popis po odnosu, činjenice (nije otvorio obavijest, rok je blizu), bez ocjene | dijelom (`assignment-follow-up`), mora ostati činjenica, ne ocjena |

- **Bez rangiranja i usporedbe studenata** (PRODUCT §5 i §11 „Nikad”, §7 „Zabranjeno u sažetku”). Nijedna lista nije poredana po količini rada, brzini ili aktivnosti; redoslijed je abecedni ili po roku.
- **Bez nadzora pojedinca.** Ne računaju se brzina tipkanja, pauze, ritam ni „aktivnost” (§5 pr. 4); ne bilježe se tipke; ne uvodi se mjera „angažiranosti”. Zbirni prikaz ne smije dopustiti da se iz razlike dvaju dana ili filtra izdvoji jedna osoba.
- **Bez ocjene i bez tvrdnje o autorstvu** (§5 pr. 1, 2, 13): nema postotka AI-ja, rizika, sumnje ni „integriteta”; zbirni pogled ne smije dijeliti rad po podrijetlu uz zajednički nazivnik. Rječnik zabranjenih izraza vrijedi za svaki novi tekst.
- „Moj radni red”: jedan ekran koji skuplja ono što već daju rute: zahtjevi za produljenje roka (`teacher.deadline-requests.get`), kalendar (`teacher.deadline-calendar.get`), otvoreni zahtjevi za doradu (`teacher.assignment-follow-up.get`), konzultacije. Pokazuje brojeve i rokove samo za prijavljenog nastavnika. Nema usporedbe nastavnika, nema zbira za ustanovu i nema vremena provedenog po studentu. Bez nove rute; ako ruta ne daje polje, ostaje pošteno stanje „nedostupno” (bez izmišljanja ugovora).
- Dekanat i nastavnici nisu pitani što zapravo traže; potreba je izvedena iz koda i dokumenata. Prije gradnje zadatka 1 i 6 preporuka je kratka potvrda s FPZG-om (prodekan, kontakt iz PRODUCT §12).
- Je li `course.aggregate.get` doista dostupna u pregledniku (redak je `pending`): zadatak 3.
- Brojke „rokovi po tjednu” za ustanovu: izvor je tablica rokova zadataka i kontrolnih točaka; točno čitanje utvrđuje SRV zadatak 1 (nije provjereno u kodu).

## [FAKULTET-AUTOMATSKI.md](../FAKULTET-AUTOMATSKI.md)

- **Odluka korisnika (23. 12. 2026.):** aplikacija sama prepoznaje fakultet iz AAI prijave i po njemu postavlja sve: pravila rada, citiranje, naslovnicu, provjere, logo, boje i tekstove. Administrator ne mora ništa odabrati. Vrijedi za sve uloge i sve fakultete.

| Red | Izvor | Kada |
|---|---|---|
| 2 | promjena ustanove | administrator želi drukčije; nije obvezno |

- FPZG vrijedi samo za FPZG. Nikad nije zamjena za drugi fakultet.

| Dio | Nalaz |
|---|---|
| Boje fakulteta | ne postoje (ADM-ZNK-1) |

- Jedan profil po ustanovi nije dovoljan: Lekta ima 365 parova sastavnice i vrste rada. U 311 parova profil je jedan, a u 54 ih je više, pa treba znati i studij. Ni jedini profil ne vrijedi uvijek za cijeli fakultet: neke su upute samo za jedan odsjek, zavod ili kolegij. Sam se zato bira samo profil kojem je pregledan izvor (ductura/Institution_server#2002).

| ID | Zadatak | Gotovo kad | Krit. | Ovisi |
|---|---|---|---|---|
| FAK-3-SRV | Jedna funkcija koja za rad vraća važeći profil i odakle je (rad, ustanova, automatski, opća). Koriste je sva mjesta koja danas čitaju `lekta.profile`, i u bazi | ista pravila u editoru, izvozu, naslovnici i provjeri; pgTAP za četiri reda prednosti; ustanova bez ijedne postavke dobiva svoja pravila; bez određene sastavnice vrijede opća pravila uz napomenu, a u kolegiju koji izvodi samo sveučilište opća pravila s vlastitim razlogom (O3, O6, D-349); esej i kratki rad: ponuđena pravila za seminarski rad, student bira (D-349) | K | FAK-1-SRV, FAK-2-SRV, FAK-15-SRV |
| FAK-9-SRV | Početna boja iz palete i podaci u imeniku; ustanova ih može promijeniti (proširuje ADM-ZNK-1-SRV) | boje zadovoljavaju kontrast u svijetloj i tamnoj temi | | FAK-1-SRV, ADM-ZNK-1-SRV |

| ID | Zadatak | Gotovo kad | Ovisi |
|---|---|---|---|
| FAK-11 | Kad je za rad moguće više profila, uzima se studij kolegija; ako ga nema, student jednom izabere svoj studij | nudi se samo popis vlastitog fakulteta; izbor se pamti i može se promijeniti | FAK-3-SRV, ADM-NOV-1-SRV |

- **Zajednički kolegiji: što je provjereno (24. 12. 2026.)**
- Pravilo korisnika od 24. 12. 2026.: prije svakog zadatka istražuju se stvarna pravila hrvatskih fakulteta; ništa se ne gradi po pretpostavci. Korisnik je istoga dana prihvatio da u zajedničkom kolegiju vrijede pravila fakulteta koji ga izvodi.

| Sveučilište | Nalaz | Izvor |
|---|---|---|
| Zagreb | nositelj sveučilišnog izbornog kolegija uvijek je sastavnica, sama ili s drugima; izvodi ih se „tek nekoliko” | [Smjernice Odbora za upravljanje kvalitetom, 2025.](https://www.unizg.hr/fileadmin/rektorat/Studiji_studiranje/Studiji/Kvaliteta/Kvaliteta1/Smjernice_OUK_sveucilisni_izborni_kolegiji.pdf) |

- Kolegij bez sastavnice zato treba samo na zajedničkoj domeni sveučilišta. Na domeni jednog fakulteta kolegij uvijek nosi taj fakultet.
- Odluka korisnika (23. 12. 2026.): kad nastavnik zada rad, student u editoru odmah dobiva naslovnicu, sadržaj, dijelove rada, popis literature i izjave, i to s podacima koje aplikacija već zna. Najprije list za pisanje u aplikaciji, a preuzeta datoteka poslije.
- Pitanje korisnika od 23. 12. 2026. Provjereno u propisima, na stranicama AAI@EduHr i u kodu.
- Prelazak nikad ne mijenja stari ni predani rad.
- **Uključivanje ustanove ostaje.** Pravila se postavljaju sama, ali novi fakultet i dalje mora biti dodan u Ducturu, jer ima svoj ugovor, administratora i ključ za potpis. Prijava ne stvara ustanovu.

## [OPERATER-EKRANI.md](../OPERATER-EKRANI.md)

- Izradio Design Studio 11. 12. 2026. na Danielov zahtjev („svaka stvar mora imati svoj ekran, plan za svaki taj ekran”). Stanje koda pročitano je iz WEB-a (`packages/app/src/host/operator/**`, `packages/app/src/routes.ts`, `src/components/shell/nav.ts`).
- Načelo: najmanje potrebne ovlasti i razdvajanje dužnosti (NIST SP 800-53 AC-5 i AC-6). Tko nadzire sustav, ne mijenja ga; tko upravlja ustanovom, odgovara za njezine postavke. Isti raspored imaju nadzorni alati (Grafana: Viewer gleda, Admin mijenja) i višekorisničke platforme (znak i popis dopuštenih adresa uređuje administrator korisnika, ne tehničko osoblje).

| Područje | Operater (mrežni inženjer) | Administrator ustanove |
|---|---|---|
| Mjerila pilota, Stanje sustava, Topologija, Infrastruktura, Događaji sustava, Aktivne sesije | gleda (sesije bez imena osoba) | gleda |
| Alati: dijagnostika (provjere koje ništa ne mijenjaju) | pokreće | pokreće |
| Alati: popravak (sve što mijenja stanje) | ne | pokreće, uz potvrdu i zapis u Dnevnik radnji |
| Postavke: mrežna sigurnost i IP pravila | samo čita | čita i sprema |
| Postavke: vlastite (osobne) | sprema | sprema |
| Sigurnosni ključ (vlastiti) | registrira i potvrđuje | registrira i potvrđuje |
| Prijave problema | samo čita, bez imena prijavitelja | čita i mijenja stanje |
| Dnevnik radnji | ne | čita |
| Znak ustanove | ne | čita i sprema |
| Upute | čita | čita |

- OP-PRAVA-POSTAVKE: operateru se oduzima spremanje mrežnih postavki i IP pravila.
- OP-PRAVA-ALATI: operacije alata dijele se na dijagnostiku i popravak; popravak samo administratoru.
- OP-PRAVA-PRIJAVE: operater čita Prijave problema bez imena prijavitelja; promjena stanja ostaje administratoru.
- Okvir: isti centrirani okvir kao ostatak aplikacije (`PageFrame`), uvijek kartice. Tablica ostaje samo kao tekstna zamjena grafa („Prikaži podatke”) ili kad je popis doista tabličan (dnevnik, događaji), i tada unutar kartice.
- Boja po stanju, uvijek uz riječ: U redu (zeleno), Srednje (plavo), Visoko (narančasto), Kritično (crveno). Boja nikad sama; uz nju stoji riječ ili ikona. Tekst je uvijek u boji teksta, ne u boji stanja.
- Plava i narančasta stanja ne smiju se sudarati s bojama serija (memorija); serije dobivaju druge boje.
- Podaci: nijedan poziv nije spojen; planirane operacije `support.network-tools.get` i `support.network-tool-runs.post` nisu u ugovoru. Stranica danas uvijek kaže da alati nisu ponuđeni.

## [PLAN-PRIJAVA-ISVU.md](../PLAN-PRIJAVA-ISVU.md)

- **Prijava je u kodu gotova, ali nikad nije isprobana na stvarnom AAI-ju.** Pravog ISVU-a u kodu nema: postoji samo izmišljeni izvor.
- **Najvažniji nalaz u kodu:** student danas smije zatražiti mentora samo ako prijava ili ISVU daju razinu, godinu i trajanje studija. AAI godinu i trajanje javno ne nudi, a ISVU nije spojen. U pilotu bi zahtjev za mentora zato bio zatvoren svima. To rješava IDN-1-SRV, prema odluci uz pitanje 4.

| Oznaka | Što se dobije | Stanje | Vrsta | Kritično | Korak | Ovisi o |
|---|---|---|---|---|---|---|
| AAI-2 | Nastavnik i mentor ulaze istim putem, a uloga nastaje iz pripadnosti i odnosa prema kolegiju ili radu. Nema drugog načina prijave ni za osoblje (D-16). Bez potvrde AAI-ja nema prava na nastavničku ulogu (D-171). | DIO | kod | da | 2 | AAI-1 |

| Oznaka | Što se dobije | Stanje | Vrsta | Kritično | Korak | Ovisi o |
|---|---|---|---|---|---|---|
| AAI-45 | Za svaku radnju zna se tko je smije napraviti, i to provjerava poslužitelj, a ne samo skriveni gumb. Pet vrsta računa (D-297). Komentor i povjerenstvo su odnosi prema radu, ne nove uloge. | IMA | kod | da | 0 |  |
| AAI-49 | Iznimni pristup podrške traži razlog, pristanak studenta, kratak rok i vidljiv zapis. Uvjeti su odlučeni (D-199, D-288, D-305), a dokument s postupkom još čeka vlasnikovu potvrdu. Do tada takvog pristupa nema, i to je ispravno. | NEMA | vlasnik | da | 1 |  |

| Oznaka | Što se dobije | Stanje | Vrsta | Kritično | Korak | Ovisi o |
|---|---|---|---|---|---|---|
| AAI-69 | Potpisano je tko je voditelj, a tko izvršitelj obrade, i na kojoj osnovi. Nacrt ugovora postoji. Privola nije osnova za obveznu nastavu (D-29). Potrebni su pravnik i fakultet. | DIO | vanjski | da | 1 |  |

| Zadatak | Što se radi | Gotovo kad | Stavke | Kritično |
|---|---|---|---|---|
| IDN-2-SRV | Od AAI-ja se traže samo podaci koje on javno nudi; test uspoređuje popis s datiranom kopijom javnog opisa | kod više ne traži nijedan podatak izvan popisa; novi podatak bez svrhe ruši test | AAI-4 | da |
| IDN-3 | Popis podataka iz prijave: svrha, čuva li se, koliko i smije li se ne tražiti; tekst opisa usluge na hrvatskom i engleskom; pitanja za Srce | popis, politika privatnosti i kod navode iste podatke | AAI-4, AAI-106 | da |
| IDN-5-SRV | Zbroj uspjelih i neuspjelih prijava po ustanovi i danu, i popis domena koje nisu uključene | u zapisu nema oznake osobe ni mrežne adrese; male brojke se ne prikazuju izvan operatera | AAI-17 |  |
| IDN-5 | Prikaz tih zbrojeva operateru | vidi se skok neuspjelih prijava jedne ustanove | AAI-17 |  |
| IDN-6-SRV | Tri radnje nastavnika traže novu potvrdu: izvoz evidencije, promjena objavljene ocjene, brisanje | svaka od triju ruta bez potvrde vraća isti jasan razlog; test za svaku | AAI-13 | da |
| IDN-6 | Dijalog potvrde na ta tri mjesta | radnja se nastavlja nakon potvrde, bez ponovnog upisa | AAI-13 | da |
| IDN-8-SRV | Čitač ISVU odgovora prema javnoj dokumentaciji, samo na lažnim odgovorima: poveznice, stranice, nepoznata polja, šifra učilišta vezana uz pristup | novo polje ne ruši čitanje; kriva šifra se odbija; test ne može otvoriti mrežu | AAI-62, AAI-124 | da |
| IDN-9-SRV | Ponašanje kod preopterećenja i potrošene dnevne kvote, s rezervom za druge sustave ustanove | lažni ISVU vraća 429, 503 i 403, a aplikacija čeka, nastavlja i ne gubi podatke | AAI-29 |  |
| IDN-10-SRV | Uklonjeni zapis iz ISVU-a: pristup prestaje, predani rad ostaje; povratak zapisa vraća isti upis | provjera baze za uklanjanje, povratak i ponovljenu istu promjenu | AAI-127 | da |
| IDN-11-SRV | Stanje veza (AAI, kasnije ISVU i Merlin): zadnji uspjeh, zadnja pogreška i što i dalje radi | stanje ne otkriva adrese ni unutarnje pogreške | AAI-75 |  |
| IDN-11 | Prikaz stanja veza administratoru i kratka poruka ostalima | kad je veza isključena, piše „isključeno”, ne „kvar” | AAI-75 |  |
| IDN-12 | Četiri kratke upute: pad AAI-ja na dan roka, tko rješava koji problem, popis koraka za ISVU koordinatora, upitnik o učilištu prije ponude | svaka stane na jednu stranicu; nema zamjenske lozinke ni obećanog vremena bez ugovora | AAI-33, AAI-76, AAI-79, AAI-119 | da |
| IDN-13 | Proba cijelog puta s lažnom prijavom: poveznica na zadaću, istek usred pisanja, povratak na isti tekst; računalo, telefon i tipkovnica | nespremljeni tekst ostaje; ne nastaje druga kopija rada | AAI-81, AAI-83 |  |
| IDN-14-SRV | Mjerenja i zapisi bez imena, a JMBAG se ne pojavljuje ni u jednom odgovoru ni zapisu | test s izmišljenim imenom i JMBAG-om prolazi kroz sve zapise | AAI-107, AAI-123 | da |
| IDN-15-SRV | Neuspjela dostava e-pošte se bilježi, a obavijest ostaje u aplikaciji | lažni pružatelj vrati odbijenicu i osoba to vidi pri sljedećem ulasku | AAI-157 |  |
| IDN-16 | Popis neprevedenih ekrana i njihov engleski tekst, najprije prijava, predaja i rokovi | ekrani na popisu nemaju miješanih jezika | AAI-82 |  |

- **Smije li se Srcu poslati jedan paket od pet pitanja?** Preporuka: da, odmah, jer o prvom odgovoru ovisi pilot. (a) Smije li Ductura trajno čuvati AAI oznaku, ime, pripadnost i stanje studija i pod kojim uvjetom. (b) Dodjeljuje li se oznaka ikad drugoj osobi i šalje li se trajna oznaka. (c) Dobiva li usluga potvrdu o dvostrukoj provjeri. (d) Može li privatna tvrtka biti vlasnik ISVU pristupa za više fakulteta i koliko preporuka treba. (e) Što se dogodi kad usluga zatraži nepoznat podatak.
- **Ostaje li pravilo „samo AAI@EduHr” i za vanjske mentore, polaznike programa i strane studente?** Preporuka: da. Fakultet im po Pravilniku (čl. 29) smije izdati AAI račun ako su s njim povezani. Prijava pozivnicom ili stranim računom tada ne ulazi. Posljedica: učilište bez AAI@EduHr ne može biti korisnik.
- **Smije li ustanova sama potvrditi studij i godinu studenta, dok ISVU nije spojen?** Preporuka: da, uz zapis tko je potvrdio. Dosadašnja odluka navodi samo AAI i ISVU kao izvore, pa bi bez ovoga zahtjev za mentora u pilotu bio zatvoren svima. Pravilo tko smije zatražiti mentora ostaje isto. **Odluka (Daniel, 26. 12. 2026.):** smije, ali samo kao rezerva dok ISVU ne radi. Glavni put je ISVU, automatski; ručna potvrda ostaje mala i ne gradi se kao zaseban sustav.

| Tvrdnja istraživanja | Što je nađeno |
|---|---|
| Uvjeti za partnera nisu javni | Jesu. Pravilnik opisuje partnera, zahtjev i rok odluke od 8 dana, a popis partnera sadrži privatne tvrtke |
| ISVU šalje XML | Sadašnja druga verzija šalje JSON (HAL); prva je ukinuta 1. 2. 2021. |

- Pročitano 24. 12. 2026., osim gdje piše drukčije.

| Što | Izvor |
|---|---|
| Čl. 25 do 34: partneri, rok od 8 dana, prijava svakog podatka s razlogom, čuvanje; čl. 29: komu ustanova smije dati račun | [Pravilnik o ustroju AAI@EduHr, inačica 1.3.1 od 11. 6. 2008.](https://www.iptpo.hr/images/cip/AAIEduHr-pravilnik-ver1.3.1.pdf), kopija na stranici jedne ustanove |

- Rok od 72 sata za povredu podataka preuzet je iz istraživanja i postojećeg nacrta; u ovom krugu nije ponovno otvoren kod AZOP-a.
