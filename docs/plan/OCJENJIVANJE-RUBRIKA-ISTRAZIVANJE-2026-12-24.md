# Ocjenjivanje i rubrika za Ducturu, istraživanje

Datum: 2026-12-24
Status: istraživanje i plan. Ništa u ovom dokumentu nije tvrdnja da funkcija radi u produkciji.
Okvir: hrvatski fakulteti, student piše rad u Ducturi, nastavnik vidi nastanak rada, ocjena je odluka nastavnika. Nema AI postotka, nema presude o autorstvu, nema automatskog ocjenjivanja kao konačne ocjene.

## Sažetak

Rubrika je trenutno najslabija karika predaje i ocjenjivanja. U kodu postoji model rubrike, ali na stagingu je rubrika prazna, bez kriterija, a ocjenjivanje nije provjereno do kraja. Bez toga pilot nema smisla, jer nastavnik ne može zatvoriti tok: zadatak, pisanje, predaja, ocjena, povratna informacija studentu.

Tržište već ima rubrike, banke komentara, moderaciju, slijepo ocjenjivanje i vršnjačko recenziranje. To nije razlika. Razlika Ducture je veza rubrike s nastankom rada: kriterij povezan s odlomkom, verzijom, komentarom, izvorom, deklaracijom i revizijom nakon povratne informacije. Nitko od pregledanih konkurenata ne prodaje tu vezu kao središte ocjenjivanja na hrvatskom, uz hrvatske ocjene 1 do 5, ISVU i Merlin okruženje i pravila AI po kolegiju.

Plan ima 416 numeriranih jedinstvenih funkcija u 26 krugova bez ponavljanja. Prvih 6 krugova ima 96 funkcija. Proširenje istog dana dodaje krugove 7 do 16, funkcije 97 do 256, a drugo proširenje krugove 17 do 26, funkcije 257 do 416, svaki krug novo područje. Pilot jezgra ostaje 36 funkcija, F0 i F1, do veljače 2027. Nijedna nova funkcija ne ulazi u pilot jezgru. Ostalo ide tijekom pilota i nakon njega. AI prijedlog bodova ne ide u pilot. Ako ikada ide, ide kao prijedlog koji nastavnik potvrđuje, uz pravnu provjeru, jer AI ocjenjivanje ishoda učenja spada u visokorizičnu namjenu prema EU pravilima o umjetnoj inteligenciji.

Jedinstveno ovdje znači da se funkcija u ovom popisu pojavljuje jednom, bez ponavljanja. To nije pravni dokaz novosti, patentabilnosti ni tržišne jedinstvenosti. Usporedba s kodom u proširenju oslanja se na postojeće dokumente navedene u odjeljku 1. Ovo proširenje nije svježa provjera koda. Kad piše da nešto nije zabilježeno, znači da nije zabilježeno u pregledanim dokumentima, ne da sigurno ne postoji u kodu. Ductura pokazuje kako je rad nastao. Nije detekcija AI-ja, ne daje postotak AI-ja i ne donosi presudu o autorstvu.

## 1. Stanje u kodu, iz postojećih dokumenata

Izvori: pregled-implementacije-2026-12-23.md, plan-do-kraja-2026-12-23.md, provjera-staging-toka-2026-12-23.md, editor-pregled-nastavnik-2026-12-24.md, dijelovi-kako-funkcionira/02-ocjenjivanje-ai-lekta.md, prototip-rubrika-tijekom-pisanja/README.md, sto-jos-treba-fakultetima-2026-12-24.md. Ovo nije svježa provjera koda 2026-12-24, nego stanje kako ga dokumenti bilježe.

### 1.1 Što postoji djelomično

- Predaja u 3 koraka, djelomično, staging demo 2026-12-13.
- Ocjenjivanje spremljeno i vidljivo studentu, djelomično, na stagingu 2026-12-18 nije provjereno do kraja.
- Rubrika u kodu, Institution_front rubric-model.ts, ali na stagingu 2026-12-18 nedostupna, a 2026-12-24 zabilježena kao prazna, bez kriterija.
- Komentar mentora usidren na tekst radi na stagingu prema provjeri 2026-12-23. Opći komentar tiho pada, panel komentara je zastario.
- AI razine 0 do 3 i deklaracija postoje u poslužiteljskom kodu prema pregledu nastavnika 2026-12-24.
- Grupni rad je u kodu, ali kartica doprinosa nije spojena na podatke.
- Prototip rubrike tijekom pisanja postoji izvan produkcije: 6 kriterija, 100 bodova, opis svake razine, student označava razinu i veže je uz dio teksta, automatske provjere upozoravaju na prazne kriterije, nastavnik ocjenjuje po istim kriterijima, zbroj i ocjena računaju se sami, razlika prema samoprocjeni vidi se po kriteriju. Bez AI-ja, pa radi na svim razinama 0 do 3. Automatska provjera nikad ne daje bodove.

### 1.2 Što je samo plan

- Rubrika tijekom pisanja u produkciji i povratna informacija na nacrt, Lab prototipi.
- Predani rad zadržava stil citiranja, odluka zapisana, neprovjereno u toku.
- Usmena obrana iz procesa s rubrikom od 4 kriterija postoji kao modul u prototipu provjere plagijata, izvan produkcije.

### 1.3 Što nije napravljeno

- Blokada predaje ispod minimuma na poslužitelju. Rad od 14 od 1500 riječi prošao je bez blokade.
- Slijepo i dvostruko ocjenjivanje, moderacija, žalba, vršnjačko recenziranje.
- Demo profesor vodi na studenta, demo nastavnica nema kolegije. Bez toga se ocjenjivanje ne može ni pokazati ni testirati.
- Log pristupa nije dostupan studentu, pa jednak pogled studenta i nastavnika nije dokazan.

### 1.4 Ocjena područja

Predaja i ocjenjivanje ocijenjeni su s 21 posto, 7 stavki, u pregledu 2026-12-23. To je među najslabijim područjima. Plan do kraja stavlja rubriku dostupnu nastavniku i ocjenu vidljivu studentu u fazu 1, do kraja siječnja 2027., kao uvjet za ERF i prodaju. Ovaj dokument taj redoslijed zadržava i razrađuje.

### 1.5 Specifikacija koja već postoji

Dokument dijelovi-kako-funkcionira/02-ocjenjivanje-ai-lekta.md već propisuje: uloge i ovlasti, stvaranje zadatka, 12 stanja rada, tok ocjenjivanja u 8 koraka, strukturu rubrike, rubriku tijekom pisanja i pri ocjeni, povratnu informaciju na nacrt, grupni rad, vršnjačko recenziranje, žalbu i izvoz evidencije. Ovaj dokument to ne ponavlja kao specifikaciju, nego pretvara u numerirane funkcije, uspoređuje s tržištem i slaže u faze.

Ključna pravila iz specifikacije koja ostaju:

- Ista rubrika za studente koji koriste dopušteni AI i za one koji ga odbiju. Bez bodova za korištenje AI-ja.
- Nema skrivenih kriterija. Student vidi rubriku od početka, istim riječima kao ocjenjivač.
- Promjena rubrike nakon početka pisanja stvara novu verziju. Ocjenjuje se po verziji koja je vrijedila pri predaji.
- Zbroj računa sustav. Pretvorba u ocjenu slijedi ljestvicu vidljivu prije predaje.
- Nacrt ocjene student ne vidi. Objava je zasebna radnja.
- Kriterij koji nije primjenjiv izuzima se iz nazivnika prema pravilu, ne upisuje se nula tiho.
- Pojedinačna ocjena u grupi ne računa se iz broja znakova ili vremena u aplikaciji.

## 2. Hrvatski okvir

- Ocjene su 1 do 5: 5 izvrstan, 4 vrlo dobar, 3 dobar, 2 dovoljan, 1 nedovoljan. Prolaz je od 2. Veza s ECTS slovima: 5 je A, 4 je B, 3 je C, 2 je D i E, 1 je F. Izvor: Sveučilište u Zagrebu, https://www.unizg.hr/homepage/study-at-the-university-of-zagreb/academic-information/the-ects-system-and-student-progress-assessment/
- ECTS bodovi mjere opterećenje, ne ocjenu. Rubrika zato boduje rad, a ocjena kolegija može zbrajati više dijelova: seminar, kolokvij, ispit, aktivnost. Ductura mora znati težinu rada u ocjeni kolegija, inače nastavnik računa izvan aplikacije.
- Konačna ocjena upisuje se u ISVU i Studomat. Ductura ne zamjenjuje ISVU. Mora izvesti ocjene u obliku koji nastavnik može prenijeti bez prepisivanja, a kasnije, uz dogovor, povezati se.
- Merlin je Moodle okruženje Srca. Fakulteti već imaju rubrike u Merlinu. Ductura ne smije tražiti da nastavnik rubriku radi dvaput. Uvoz rubrike iz Moodle oblika i izvoz ocjene prema Merlinu i ISVU-u dio su prodaje, ne dodatak.
- Pravila studiranja razlikuju se po fakultetu: rokovi žalbe, povjerenstvo, prag prolaza, kasna predaja, udio seminara. Sve to mora biti postavka fakulteta i kolegija, ne tvrdo upisano.
- Završni i diplomski radovi imaju mentora, povjerenstvo i obranu. Seminarski rad ima jednog ocjenjivača. Ista rubrika mora podnijeti oba, s više ocjenjivača i zapisom obrane.
- Jezik ocjenjivanja je hrvatski. Banka komentara, opisi razina i predlošci rubrika moraju biti na hrvatskom od prvog dana. Engleski je drugi jezik sučelja, ne prvi.

## 3. Pravni okvir, kratko

- AI sustav koji ocjenjuje ishode učenja u obrazovanju spada u visokorizične namjene iz Priloga III, točka 3(b), EU uredbe o umjetnoj inteligenciji. Obveze za takve sustave primjenjuju se od 2027-12-02 prema izmijenjenom rasporedu. Izvori: https://www.complipath.io/eu-ai-act-ai-grading/ i https://vdf.ai/blog/eu-ai-act-education/ . Ovo nije pravni savjet, za provjeru s pravnikom prije bilo kakvog AI bodovanja.
- Posljedica za Ducturu: automatsko ocjenjivanje i AI prijedlog bodova nose pravni teret koji pilot ne treba. Rubrika, komentari, zbroj bodova koji je upisao nastavnik i provjere oblika nisu AI ocjenjivanje.
- GDPR i DPIA: ocjena, komentari i evidencija nastanka osobni su podaci. Pristup po ulozi, dnevnik pristupa, rok čuvanja i izvoz prema ugovoru s fakultetom uvjet su produkcije.
- Žalba na ocjenu pravo je studenta prema pravilima fakulteta. Ductura bilježi postupak, ne izmišlja rokove i ne donosi disciplinske odluke.

## 4. Tržište

### 4.1 Turnitin Feedback Studio

Rubrike i obrasci ocjenjivanja, QuickMarks banka komentara koja se vuče na tekst, komentari vezani na kriterij rubrike, završna tekstualna i glasovna povratna informacija, ocjena se šalje u LMS imenik. Izvori: https://elearning.bmh.manchester.ac.uk/tii/marking-and-feedback-with-feedback-studio/ i https://humanizeai.tech/blog/what-is-turnitin-feedback-studio

Snaga: banka komentara i komentar vezan na kriterij. Slabost za Ducturu kao prilika: rad nastaje izvan Turnitina, predaje se gotov. Rubrika ne zna kako je rad nastao. Hrvatski jezik i hrvatske rubrike nisu središte.

### 4.2 Moodle, Merlin

Dvije napredne metode: rubrika, kriteriji s razinama i bodovima, ocjena se računa iz odabranih razina, i vodič za ocjenjivanje, kriterij s najvećim bodovima, komentar i upisani bodovi, uz često korištene komentare jednim klikom. Student može vidjeti rubriku prije predaje. Tijek ocjenjivanja ima stanja, ocjene se objavljuju skupno. Izvori: https://bradawl.app/guides/moodle-marking-guide-vs-rubric i https://nottshelp.atlassian.net/wiki/spaces/moodlestaff/pages/831251/Marking+using+Rubrics+Marking+guides+in+Moodle+Assignments

Snaga: već je na hrvatskim fakultetima kroz Merlin, nastavnici ga znaju. Slabost: rubrika je obrazac uz predanu datoteku. Nema veze s pisanjem, verzijama, izvorima ni deklaracijom. Ocjenjivanje izvan mreže s rubrikom ne radi.

### 4.3 Canvas SpeedGrader

Rubrike vezane na ishode učenja, banka komentara, anonimno ocjenjivanje, moderirano ocjenjivanje s više ocjenjivača i moderatorom koji bira konačnu ocjenu, imenik ishoda. Novije: AI pomoć pri ocjenjivanju na temelju rubrike i AI izrada kriterija rubrike, kao opcije ustanove. Izvori: https://community.instructure.com/en/kb/articles/661184-how-do-i-review-moderated-assignments-in-speedgrader-as-a-moderator i https://community.instructure.com/en/en/kb/articles/531316-unknown

Snaga: moderacija i anonimnost zreli su. Slabost: nije hrvatsko okruženje, rad nastaje izvan Canvasa, AI ocjenjivanje u EU nosi visokorizični teret.

### 4.4 Gradescope, Turnitin

Dinamične rubrike koje se mogu mijenjati tijekom ocjenjivanja i promjena se primjenjuje na već ocijenjene radove, ocjenjivanje po pitanju, grupiranje sličnih odgovora, statistika po pitanju i kriteriju, zahtjev za ponovno ocjenjivanje u aplikaciji. Izvori: https://accessibility.umbc.edu/udl-more/post/161079/ i https://www.datapedagogy.com/posts/2021-08-12-assisted-grading-with-gradescope/assisted-grading-with-gradescope.html

Snaga: retroaktivna izmjena rubrike i statistika po kriteriju. Slabost: građen za ispite i kratke odgovore, ne za seminarski rad koji nastaje tjednima.

### 4.5 Cadmus

Najbliži konkurent po zamisli: student piše u platformi, rubrike s bodovima, postocima i težinama, decimalni rasponi, komentari po kriteriju, Smart Comments koji se nude za isti kriterij i razinu, anonimno ocjenjivanje, moderacija, analitika nastanka rada. Izvori: https://support.cadmus.io/cadmus-marker-for-classic-cadmus i https://support.cadmus.io/teachers/settings-assignment i https://www.preparebuddy.com/blog/preparebuddy-vs-cadmus-university-assignments/

Snaga: pisanje i ocjenjivanje u istoj platformi, pametni komentari po kriteriju i razini. Slabost: australski proizvod, engleski, nema hrvatski jezik, Lekta, hrvatske izvore, ISVU i Merlin vezu, ni pravila AI po hrvatskom kolegiju.

### 4.6 FeedbackFruits

Vršnjačko recenziranje s rubrikama, anonimnost autora i recenzenta, samoprocjena, povratna informacija na povratnu informaciju, ocjenjivanje kvalitete recenzije, grupna procjena doprinosa, faze s rokovima i težinama. Izvori: https://feedbackfruits.com/tool-overview/peer-review i https://www.ucd.ie/itservices/ourservices/educationaltechnologies/digitallearning-instructors/peerreview/

Snaga: vršnjački i grupni dio zreliji nego kod ostalih. Slabost: dodatak LMS-u, rad nastaje izvan njega, nema evidenciju nastanka.

### 4.7 Što tržište uči Ducturu

1. Rubrika sama nije prodaja. Svi je imaju.
2. Banka komentara štedi najviše vremena nastavniku. Bez nje ocjenjivanje u Ducturi bit će sporije od Merlina i Turnitina.
3. Komentar vezan na kriterij i razinu, Cadmus Smart Comments i Turnitin QuickMarks, standard je koji treba dostići, na hrvatskom.
4. Moderacija, anonimnost i žalba očekuju se na velikim kolegijima, ali nisu uvjet malog pilota.
5. Statistika po kriteriju pomaže nastavniku vidjeti gdje cijela grupa pada. To je razlog da se rubrika uopće ispuni.
6. AI ocjenjivanje dolazi kod Canvasa i Cadmusa. U EU to je visokorizično. Ductura se razlikuje suprotnim obećanjem: nastavnik ocjenjuje, sustav pokazuje nastanak i računa zbroj.
7. Nitko ne veže kriterij s verzijom, izvorom, deklaracijom i revizijom nakon komentara. To je Ducturina jedinstvena funkcija i mora biti vidljiva u ocjenjivanju, ne skrivena u zasebnom izvještaju.

## 5. Krugovi bez ponavljanja

Svaki krug dodaje samo nove funkcije. Funkcija se pojavljuje jednom, s jednim brojem, u jednoj fazi. Kasniji krug smije koristiti raniju funkciju, ne ponavlja je.

- Krug 1, zatvoren tok ocjene, funkcije 1 do 16: rubrika postoji, student je vidi, nastavnik boduje, ocjena se sprema, objavljuje i student je vidi. Bez ovoga nema pilota.
- Krug 2, brzina nastavnika, funkcije 17 do 32: banka komentara na hrvatskom, red ocjenjivanja, tipkovnica, skupna objava, izvoz. Bez ovoga nastavnik se vraća Merlinu.
- Krug 3, rubrika tijekom pisanja, funkcije 33 do 48: kriterij uz odlomak, samoprovjera, upozorenja, nacrt i revizija. Ovo diže kvalitetu rada prije ocjene.
- Krug 4, nastanak u ocjeni, funkcije 49 do 64: kriterij vezan na verziju, izvor, deklaraciju i komentar, usmena obrana iz procesa. Ovo je razlika prema tržištu.
- Krug 5, pravednost i suradnja, funkcije 65 do 80: anonimnost, dvostruko ocjenjivanje, moderacija, žalba, grupni i vršnjački dio. Uvjet velikih kolegija.
- Krug 6, dokaz, analitika i skala, funkcije 81 do 96: statistika po kriteriju, kalibracija ocjenjivača, izvoz evidencije, integracije, pristupačnost i arhiva. Uvjet prodaje cijelom fakultetu.
- Krug 7, ishodi učenja i akreditacija, funkcije 97 do 112: kriterij vezan na ishod kolegija i programa, matrica pokrivenosti, paket dokaza za osiguravanje kvalitete.
- Krug 8, povratna informacija kroz vrijeme i portfelj, funkcije 113 do 128: feedforward, primjena komentara u sljedećem radu, portfelj kroz studij.
- Krug 9, drugi modeli ocjenjivanja, funkcije 129 do 144: specifikacijsko, majstorsko, ugovorno i narativno ocjenjivanje, sukreiranje kriterija, usporedbena procjena samo za kalibraciju.
- Krug 10, kvaliteta mjerenja rubrike, funkcije 145 do 160: pouzdanost, valjanost, pristranost, pomak standarda i nesigurnost uz granicu ocjene.
- Krug 11, discipline i vrste dokaza, funkcije 161 do 176: laboratorij, kod, pravo, klinički slučaj, dizajn, dokaz, prijevod, terenski rad i drugi oblici rada.
- Krug 12, praksa, vanjski pogled i granice prolaza, funkcije 177 do 192: mentor prakse, vanjski ispitivač, povjerenstvo, granični slučajevi, ponovno polaganje i recenzent završnog rada.
- Krug 13, opterećenje i kvaliteta povratne informacije, funkcije 193 do 208: vrijeme i trošak ocjenjivanja, kapacitet, rok povratne informacije i provjera komentara.
- Krug 14, ocjenjivanje rada uz AI po razinama, funkcije 209 do 224: kritička provjera AI izlaza kad je to ishod, poštena deklaracija bez kazne, jednaka alternativa bez AI-ja.
- Krug 15, višejezičnost, mobilnost i priznavanje, funkcije 225 do 240: ljestvice drugih zemalja, pretvorba ocjena, mikrovjerodajnice i otvorena razmjena rubrika.
- Krug 16, sigurnost, prava studenta i izlaz iz sustava, funkcije 241 do 256: zaštita zapisa ocjene, prigovor na evidenciju, obnova kopije i potpuni izvoz bez zaključavanja.
- Krug 17, jezik i izrada opisa razina, funkcije 257 do 272: dvostruki kriteriji, vidljivi opisi, preklapanje razina i rječnik pojmova.
- Krug 18, dizajn zadatka i integritet bez detekcije, funkcije 273 do 288: autentičan zadatak, kontekst, varijante i stupnjevane predaje.
- Krug 19, ocjenjivanje na razini programa, funkcije 289 do 304: mapa programa, gomilanje rokova, opterećenje i raznolikost oblika.
- Krug 20, uključivo ocjenjivanje po univerzalnom dizajnu, funkcije 305 do 320: više oblika uputa i predaje, jednostavan jezik i uklanjanje prepreka unaprijed.
- Krug 21, pismenost ocjenjivanja i primanje povratne informacije, funkcije 321 do 336: bodovanje oglednih radova, povratna informacija prije ocjene i kalibracija.
- Krug 22, izvori i informacijska pismenost u rubrici, funkcije 337 do 352: bočno čitanje, povučeni radovi, predatorski časopisi i hrvatski izvori.
- Krug 23, timski proces u grupnom radu, funkcije 353 do 368: dogovor tima, uloge, provjera na sredini i posredovanje u sukobu.
- Krug 24, postavljanje standarda i napredno mjerenje, funkcije 369 do 384: granični student, Angoff, granična skupina i generalizabilnost.
- Krug 25, okviri vještina i strukovni standardi, funkcije 385 do 400: DigComp, GreenComp, ESCO, Europass i standardi struke.
- Krug 26, interoperabilnost izvan LTI-ja i CASE-a, funkcije 401 do 416: OneRoster, QTI, Caliper, xAPI, europske vjerodajnice i API.

Faze: F0 odmah do kraja siječnja 2027., F1 veljača 2027. početak ljetnog semestra i pilot jezgra, F2 ožujak do travnja 2027. tijekom pilota, F3 svibanj do lipnja 2027. kraj pilota, F4 nakon pilota, jesen 2027., F5 2028. i kasnije, tek uz dokaz s pilota.

## 6. Numerirane jedinstvene funkcije, 416

Krugovi 1 do 6 su u ovom odjeljku. Krugovi 7 do 16 nastavljaju numeraciju u odjeljku 13, a krugovi 17 do 26 u odjeljku 17, bez ponavljanja.

### Krug 1, zatvoren tok ocjene, 1 do 16

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 1 | Rubrika s kriterijima na stagingu, prazna rubrika nestaje | F0 | Demo nastavnik otvara rubriku s kriterijima, ne praznu stranicu |
| 2 | Demo nastavnik s kolegijima, grupama i predajama | F0 | Tok ocjenjivanja prolazi bez ručnog zaobilaženja |
| 3 | Izrada rubrike: kriterij, opis, razine, bodovi po razini | F0 | Nastavnik složi rubriku od 6 kriterija za 10 minuta |
| 4 | Tri oblika rubrike: bodovi, postoci s težinom, opisna bez bodova | F1 | Sva tri oblika daju ispravan zbroj ili jasnu oznaku bez bodova |
| 5 | Ljestvica pretvorbe bodova u ocjenu 1 do 5, postavka fakulteta | F0 | Prag prolaza i granice ocjena vidljivi studentu prije predaje |
| 6 | Rubrika vidljiva studentu od početka zadatka, iste riječi kao ocjenjivaču | F0 | Student i nastavnik gledaju istu verziju rubrike |
| 7 | Verzija rubrike, promjena nakon početka pisanja stvara novu verziju | F1 | Ocjena bilježi verziju rubrike po kojoj je dana |
| 8 | Bodovanje kriterij po kriterij, opis razine vidljiv pri bodovanju | F0 | Svaki kriterij ima odabranu razinu ili obrazloženo nije primjenjivo |
| 9 | Automatski zbroj, postotak i ocjena, bez ručnog zbroja | F0 | Zbroj uvijek odgovara kriterijima, test pokriva rubne slučajeve |
| 10 | Kriterij nije primjenjivo izuzima se iz nazivnika po pravilu | F1 | Nula se ne upisuje tiho, pravilo piše uz rubriku |
| 11 | Obavezan kriterij i kriterij uvjet prolaza | F1 | Ocjena se ne objavljuje dok uvjet nije ispunjen ili obrazložen |
| 12 | Nacrt ocjene skriven od studenta, objava zasebna radnja | F0 | Nacrt nije vidljiv ni u sučelju, ni u obavijesti, ni u izvozu |
| 13 | Student vidi bodove po kriteriju, završnu povratnu informaciju i komentare | F0 | Student otvara ocjenu na mobitelu bez vodoravnog pomicanja |
| 14 | Završna povratna informacija: što je dobro, što nedostaje, što sljedeći put | F0 | Obrazac vodi nastavnika, slobodan tekst ostaje moguć |
| 15 | Stanja ocjenjivanja: predano, u ocjenjivanju, ocijenjeno, objavljeno | F0 | Svako stanje ima jasnu oznaku studentu i nastavniku |
| 16 | Ispravak ocjene s razlogom, stara ocjena ostaje u povijesti | F1 | Promjena bez razloga nije moguća, student dobiva obavijest |

### Krug 2, brzina nastavnika, 17 do 32

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 17 | Red ocjenjivanja po kolegiju, grupi, statusu i roku, bez rangiranja | F1 | Nastavnik vidi što čeka, što kasni i što je objavljeno |
| 18 | Dodjela predaja asistentima po grupi, ovlasti po odnosu | F2 | Asistent ne vidi grupe koje mu nisu dodijeljene, ni API pozivom |
| 19 | Banka komentara na hrvatskom, osobna, kolegijska i fakultetska | F1 | Komentar se umeće jednim klikom i može se dopuniti |
| 20 | Komentar banke vezan na kriterij i razinu, nudi se pri bodovanju | F2 | Pri odabiru razine nude se komentari tog kriterija, kao Cadmus Smart Comments |
| 21 | Pretvaranje komentara na radu u komentar banke | F2 | Nastavnik sprema dobar komentar bez ponovnog pisanja |
| 22 | Komentar usidren na odlomak ili rečenicu, vezan i na kriterij | F1 | Komentar ne mijenja tekst predane revizije |
| 23 | Opći komentar na rad koji radi, popravak tihe greške | F0 | Opći komentar sprema se i student ga vidi nakon objave |
| 24 | Glasovna povratna informacija uz tekst, s prijepisom | F3 | Student može pročitati prijepis, ne mora slušati |
| 25 | Tipkovničko ocjenjivanje: sljedeći rad, razina, komentar, spremi | F2 | Cijeli red prolazi bez miša, fokus uvijek vidljiv |
| 26 | Automatsko spremanje nacrta ocjene i nastavak gdje je stao | F1 | Prekid veze ne briše bodove ni komentare |
| 27 | Skupna objava ocjena cijeloj grupi jednim potezom | F1 | Objava bilježi tko je objavio i kada, za svaki rad |
| 28 | Obavijest studentu o objavi ocjene, bez ocjene u poruci | F1 | Poruka vodi na prijavu, ocjena nije u e-pošti |
| 29 | Izvoz ocjena u tablicu za ISVU i Merlin, bez prepisivanja | F1 | Stupci odgovaraju upisu, JMBAG i ocjena provjereni u testu |
| 30 | Uvoz rubrike iz datoteke i kopiranje rubrike s prošlog zadatka | F2 | Kopiranje traži potvrdu rokova, AI razine i ljestvice |
| 31 | Predlošci rubrika po vrsti rada na hrvatskom: seminar, esej, istraživački, završni | F1 | Predložak se može mijenjati, nije zaključan |
| 32 | Težina rada u ocjeni kolegija i zbroj dijelova kolegija | F2 | Nastavnik vidi doprinos seminara konačnoj ocjeni |

### Krug 3, rubrika tijekom pisanja, 33 do 48

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 33 | Rubrika uz editor, na mobitelu sklopiv panel bez prekrivanja teksta | F1 | Student piše i vidi kriterije bez napuštanja rada |
| 34 | Student označava gdje je kriterij pokriven: odlomak, citat, tablica | F2 | Iz kriterija se dolazi do teksta i natrag |
| 35 | Upozorenja na prazne kriterije: nema zaključka, izvora, naslovnice | F1 | Upozorenje je savjet, ne bod, i ne blokira osim po pravilu zadatka |
| 36 | Samoprovjera po kriteriju: nisam siguran, djelomično, spremno | F2 | Samoprovjera ne utječe na bodove i ne šalje se kao ocjena |
| 37 | Razlika samoprocjene i ocjene nastavnika po kriteriju, za učenje | F3 | Student vidi gdje je precjenio ili podcijenio rad |
| 38 | Anotirani ogledni rad s rubrikom, primjer dobre i slabe razine | F1 | Ogledni rad jednak je svakom novom radu u funkcijama |
| 39 | Nacrt poslan na povratnu informaciju, zasebna revizija | F2 | Nastavnik komentira poslani nacrt, student dalje piše |
| 40 | Komentar na nacrtu s statusom otvoren ili riješen i odgovorom studenta | F2 | Student označava riješeno tek uz izmjenu ili obrazloženje |
| 41 | Usporedba nacrta i završne verzije uz komentar | F2 | Nastavnik vidi što se promijenilo bez ručnog traženja |
| 42 | Skupni komentar grupi o čestoj pogrešci, bez imenovanja | F3 | Jedan komentar dolazi svima, bez tuđih podataka |
| 43 | Provjera prije predaje vezana na rubriku: opseg, citat bez zapisa, deklaracija | F1 | Blokirajuća greška i savjet jasno su razdvojeni |
| 44 | Blokada predaje ispod minimuma na poslužitelju | F0 | Rad ispod minimuma ne prolazi ni izravnim pozivom |
| 45 | Kasna predaja po unaprijed objavljenom pravilu, bez tihe kazne | F1 | Oduzimanje bodova radi samo ako je pravilo bilo vidljivo |
| 46 | Produljenje roka pojedinom studentu s kategorijom razloga | F2 | Produljenje ne mijenja rok ostalima, bez osjetljivih detalja |
| 47 | Povratak rada na doradu s novim rokom i novom revizijom predaje | F2 | Stara predaja ostaje u povijesti |
| 48 | AI povratna informacija po kriteriju na razinama 2 i 3, bez bodova | F3 | AI ne upisuje bodove i ne predviđa ocjenu |

### Krug 4, nastanak u ocjeni, 49 do 64

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 49 | Sažetak nastanka uz rubriku: sesije, verzije, komentari, deklaracija | F1 | Nastavnik u 2 minute razumije kako je rad nastao |
| 50 | Kriterij povezan s verzijom u kojoj je dio nastao | F2 | Klik na kriterij pokazuje odlomak i njegovu povijest |
| 51 | Komentar nastavnika povezan s revizijom nakon komentara | F2 | Vidi se je li student reagirao i kako |
| 52 | Izvori i citiranje kao kriterij s provjerom zapisa, ne samo dojmom | F2 | Citat bez zapisa i zapis bez citata vidljivi uz kriterij |
| 53 | Deklaracija o AI-ju uz ocjenu, ista rubrika za sve | F1 | Deklaracija ne nosi bodove, razina kolegija vidljiva uz rad |
| 54 | Znak za razgovor uz kriterij, najviše četiri istinita razloga iz zapisa | F2 | Znak nije bod i ne mijenja ocjenu sam od sebe |
| 55 | Studentovo objašnjenje uz znak, zatvaranje znaka s razlogom | F2 | Prvi korak zatvaranja je provjera greške sustava |
| 56 | Usmena obrana iz procesa: pitanja iz verzija, citata i deklaracije | F2 | Pitanja se slažu iz zapisa, nastavnik ih uređuje |
| 57 | Rubrika usmene obrane od 4 kriterija i zapis obrane | F2 | Obrana traje 8 do 12 minuta, zapis uz rad |
| 58 | Ocjena obrane kao dio ocjene rada po pravilu zadatka | F3 | Težina obrane vidljiva studentu prije predaje |
| 59 | Replay pisanja iz ocjenjivanja, bez napuštanja rada | F3 | Nastavnik gleda nastanak odlomka koji boduje |
| 60 | Usporedba dviju verzija po kriterijima rubrike | F3 | Promjene su grupirane po kriteriju, ne samo po vremenu |
| 61 | Podudaranje s izvorom uz kriterij izvora, bez postotka presude | F3 | Prikazuju se mjesta i izvori, odluka je nastavnikova |
| 62 | Provjera izmišljenih citata uz kriterij izvora | F3 | Nepostojeći DOI označen je za pregled, ne kao krivnja |
| 63 | Jezik i pravopis kao kriterij uz Lekta evidenciju prijedloga | F2 | Ocjenjuje se razumljivost, ne podrijetlo ni pomoćna tehnologija |
| 64 | Oblikovanje kao kriterij bez kažnjavanja za grešku predloška | F2 | Greška koju stvara aplikacija ne skida bodove |

### Krug 5, pravednost i suradnja, 65 do 80

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 65 | Anonimno ocjenjivanje, ime skriveno do objave | F4 | Evidencija nastanka ostaje bez imena u prikazu ocjenjivača |
| 66 | Dvostruko ocjenjivanje, ocjenjivači ne vide međusobne bodove | F4 | Razlika iznad praga traži usklađivanje ili trećeg |
| 67 | Moderacija: raspodjela ocjena po grupi i ocjenjivaču | F3 | Bez automatskog mijenjanja ocjena radi krivulje |
| 68 | Kalibracija: svi ocjenjivači boduju isti ogledni rad prije reda | F4 | Razlike se vide prije pravih ocjena |
| 69 | Izuzeće ocjenjivača zbog sukoba interesa i dodjela drugom | F4 | Sustav omogućuje izuzeće, ne odlučuje o sukobu |
| 70 | Žalba u aplikaciji vezana na reviziju, rubriku i ocjenu | F3 | Rok i način žalbe dolaze od fakulteta, ne izmišljaju se |
| 71 | Odgovor na žalbu i revizija ocjene s tragom | F3 | Stara i nova ocjena, razlog, autor i vrijeme zapisani |
| 72 | Drugo čitanje i povjerenstvo kao koraci žalbe | F4 | Koraci, rokovi i odluke bilježe se po pravilima fakulteta |
| 73 | Grupna ocjena: ista za grupu, grupna plus pojedinačna, samo pojedinačna | F2 | Pravilo je objavljeno prije početka rada |
| 74 | Kartica doprinosa grupe spojena na podatke, bez postotka i ranga | F2 | Doprinos se vidi po dijelovima i komentarima, ne po znakovima |
| 75 | Samoprocjena grupe i procjena članova kao pomoć, ne automatska ocjena | F4 | Nastavnik odlučuje uz evidenciju i razgovor po potrebi |
| 76 | Vršnjačko recenziranje po rubrici, anonimno po izboru zadatka | F4 | Bodovi vršnjaka nisu konačna ocjena bez moderacije |
| 77 | Dodjela recenzija bez iste grupe i uz prijavu sukoba interesa | F4 | Mala grupa dobiva upozorenje da anonimnost nije zajamčena |
| 78 | Ocjenjivanje kvalitete recenzije i povratna informacija na recenziju | F4 | Recenzija se može prijaviti, uklanjanje ostavlja trag |
| 79 | Mentor i povjerenstvo za završni rad: više ocjenjivača, jedna evidencija | F3 | Mentor komentira, ocjenjuje samo ako je ocjenjivač |
| 80 | Prilagodbe za studente s invaliditetom u ocjenjivanju, bez otkrivanja dijagnoze | F2 | Produljenje i oblik povratne informacije bez zdravstvenih detalja |

### Krug 6, dokaz, analitika i skala, 81 do 96

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 81 | Statistika po kriteriju za cijelu grupu | F3 | Nastavnik vidi kriterij na kojem grupa pada |
| 82 | Usporedba kriterija kroz godine istog kolegija | F4 | Ista rubrika, usporedive verzije, bez rangiranja studenata |
| 83 | Izvoz evidencije ocjene: revizija, rubrika, bodovi, komentari, deklaracija | F2 | Paket se otvara bez Ductura računa, s popisom sadržaja |
| 84 | Dnevnik pristupa radu vidljiv studentu | F1 | Student vidi tko je pristupio radu u opsegu fakulteta |
| 85 | Dodatna potvrda za izvoz evidencije i promjenu ocjene | F2 | Osjetljiva radnja traži ponovnu potvrdu, po odluci 2026-12-14 |
| 86 | Arhiva ocjena i rok čuvanja prema ugovoru, brisanje s tragom | F3 | Nakon roka podaci se brišu ili anonimiziraju |
| 87 | LTI veza s Merlinom: zadatak, rubrika i povrat ocjene | F4 | Nastavnik ne radi rubriku dvaput |
| 88 | Veza s ISVU-om uz dogovor, upis konačne ocjene | F5 | Tek uz ugovor i ovlasti, ne obećava se prije |
| 89 | Pristupačnost ocjenjivanja: čitač zaslona, kontrast, tipkovnica | F1 | Bodovanje prolazi bez miša i s čitačem zaslona |
| 90 | Ocjenjivanje na mobitelu bez vodoravnog pomicanja | F1 | Čitanje, komentar i bodovanje rade na uskom zaslonu |
| 91 | Izvanmrežno ocjenjivanje s sinkronizacijom i rješavanjem sukoba | F5 | Sukob se prikazuje, ništa se ne briše tiho |
| 92 | AI izrada nacrta rubrike iz ishoda učenja, nastavnik uređuje | F4 | Nacrt nije objavljen bez nastavnikove potvrde, uz pravnu provjeru |
| 93 | AI sažetak komentara grupe za nastavnika, bez bodova | F4 | Sažetak ne mijenja ocjene i označava da je AI |
| 94 | Provjera dosljednosti: komentar ne odgovara odabranoj razini | F4 | Upozorenje nastavniku prije objave, ne blokada bez razloga |
| 95 | Retroaktivna izmjena rubrike uz pregled učinka na ocijenjene radove | F4 | Promjena se ne primjenjuje tiho, nastavnik potvrđuje učinak |
| 96 | AI prijedlog bodova po kriteriju, nastavnik potvrđuje svaki kriterij | F5 | Samo uz pravnu provjeru, DPIA, mjerenje pristranosti i ugovor |

## 7. Faze do pilota ljetnog semestra 2027.

Ljetni semestar počinje krajem veljače 2027. Pilot zato ne može čekati proljeće za jezgru. Jezgra mora raditi prije početka semestra, a funkcije tijekom pilota dolaze dok studenti pišu, ne dok nastavnik ocjenjuje prvi put.

### F0, odmah do kraja siječnja 2027., blokira ERF i prodaju

Funkcije: 1, 2, 3, 5, 6, 8, 9, 12, 13, 14, 15, 23, 44.
Uvjet gotovo: cijeli tok na stagingu bez greške. Demo nastavnik s kolegijima, rubrika s kriterijima, student piše, predaje uz deklaraciju, blokada ispod minimuma radi, nastavnik boduje po rubrici, sprema nacrt, objavljuje, student vidi bodove po kriteriju i povratnu informaciju, odjava radi.
Razlog: plan do kraja već stavlja ovo u fazu 1. Bez F0 nema što pokazati fakultetu.

### F1, veljača 2027., pilot jezgra prije i na početku semestra

Funkcije: 4, 7, 10, 11, 16, 17, 19, 22, 26, 27, 28, 29, 31, 33, 35, 38, 43, 45, 49, 53, 84, 89, 90.
Uvjet gotovo: pravi nastavnik na pilot kolegiju složi zadatak s predloškom rubrike, studenti vide rubriku tijekom pisanja, nastavnik ocjenjuje red predaja bankom komentara i izvozi ocjene za ISVU bez prepisivanja.
Razlog: ovo je najmanji skup s kojim pilot kolegij radi bez ručnog zaobilaženja. Banka komentara i izvoz ovdje su jer bez njih nastavnik gubi vrijeme prema Merlinu.

### F2, ožujak do travnja 2027., tijekom pilota dok studenti pišu i predaju nacrte

Funkcije: 18, 20, 21, 25, 30, 32, 34, 36, 39, 40, 41, 46, 47, 50, 51, 52, 54, 55, 56, 57, 63, 64, 73, 74, 80, 83, 85.
Uvjet gotovo: nacrt s povratnom informacijom i revizijom radi na pilotu, kriterij je povezan s odlomkom i verzijom, usmena obrana iz procesa priprema se jednim potezom, grupna kartica doprinosa spojena je na podatke.
Razlog: ove funkcije trebaju prave radove u nastajanju. Prije pilota nemaju na čemu se dokazati.

### F3, svibanj do lipnja 2027., kraj pilota, ocjenjivanje i žalbe

Funkcije: 24, 37, 42, 48, 58, 59, 60, 61, 62, 67, 70, 71, 79, 81, 86.
Uvjet gotovo: moderacija raspodjele, žalba u aplikaciji, statistika po kriteriju i arhiva rade na pravim pilot ocjenama. Izvještaj pilota pokazuje vrijeme ocjenjivanja po radu i zadovoljstvo nastavnika.
Razlog: žalba i moderacija postaju stvarne tek kad ocjene izađu. Statistika po kriteriju dokazuje vrijednost rubrike fakultetu.

### F4, nakon pilota, jesen 2027., veliki kolegiji

Funkcije: 65, 66, 68, 69, 72, 75, 76, 77, 78, 82, 87, 92, 93, 94, 95.
Uvjet gotovo: anonimno i dvostruko ocjenjivanje, kalibracija, vršnjačko recenziranje i LTI veza s Merlinom rade na kolegiju s više ocjenjivača.
Razlog: uvjet prodaje cijelom fakultetu, ne uvjet pilota. LTI traži dogovor i test s Merlinom.

### F5, 2028. i kasnije, tek uz dokaz i ugovore

Funkcije: 88, 91, 96.
Uvjet gotovo: ISVU veza uz ugovor, izvanmrežno ocjenjivanje uz dokazanu potrebu, AI prijedlog bodova samo uz pravnu provjeru, DPIA, mjerenje pristranosti na hrvatskim radovima i izričitu odluku Daniela.
Razlog: svaka od ove tri nosi vanjsku ovisnost ili pravni rizik koji pilot ne smije nositi.

### Broj funkcija po fazi

F0 13, F1 23, F2 27, F3 15, F4 15, F5 3. Ukupno 96. Pilot jezgra F0 i F1 zajedno 36 funkcija. Do kraja pilota F0 do F3 zajedno 78 funkcija.

## 8. Prihvatni testovi jezgre

1. Nastavnik složi rubriku od 6 kriterija, student je vidi prije pisanja, iste riječi.
2. Student preda rad ispod minimuma, poslužitelj blokira predaju.
3. Nastavnik boduje svaki kriterij, zbroj i ocjena računaju se sami, nacrt student ne vidi.
4. Objava ocjene, student vidi bodove po kriteriju, komentare i završnu povratnu informaciju na mobitelu.
5. Ispravak ocjene traži razlog, stara ocjena ostaje u povijesti, student dobiva obavijest.
6. Komentar banke umeće se jednim klikom, opći komentar sprema se bez tihe greške.
7. Izvoz ocjena otvara se u tablici, ocjene odgovaraju rubrikama, bez prepisivanja.
8. Asistent bez ovlasti ne može objaviti ocjenu ni izravnim API pozivom.
9. Student koji odbije AI ima istu rubriku, rok i povratnu informaciju.
10. Bodovanje radi tipkovnicom i čitačem zaslona, kontrast prolazi provjeru.

## 9. Što ne raditi

- AI postotak, postotak krivnje, predviđena ocjena AI-ja prikazana kao ocjena nastavnika.
- Automatsko ocjenjivanje kao konačna ocjena. Ruši priču Ducture i nosi visokorizični pravni teret.
- Bodovi za korištenje AI-ja i kazna za odbijanje AI-ja.
- Skriveni kriteriji i promjena rubrike usred zadatka bez nove verzije i obavijesti.
- Rangiranje studenata po znaku, bodovima ili vremenu u aplikaciji.
- Pojedinačna grupna ocjena iz broja znakova, izmjena ili vremena.
- Tiho oduzimanje bodova za kašnjenje bez unaprijed objavljenog pravila.
- Kopiranje Turnitin oblika ocjenjivanja. Ductura ocjenjuje rad koji je nastao u njoj, to mora biti vidljivo.

## 10. Rizici

- Rubrika ostane prazna na stagingu i pilot se pokazuje bez zatvorenog toka. Najveći rizik, rješava F0.
- Nastavnik mora rubriku raditi i u Merlinu i u Ducturi. Rješavaju uvoz, predlošci i kasnije LTI, funkcije 30, 31 i 87.
- Ocjenjivanje u Ducturi sporije je od Merlina. Rješavaju banka komentara, red ocjenjivanja i tipkovnica, funkcije 17, 19, 20 i 25. Vrijeme po radu mjeri se na pilotu.
- Fakultet traži AI ocjenjivanje jer ga konkurenti nude. Odgovor je pravni i pedagoški: nastavnik ocjenjuje, sustav pokazuje nastanak, AI bodovi tek uz provjeru, funkcija 96 u F5.
- Žalba i moderacija dođu prije nego što su napravljene. Zato su u F3, prije prvih pravih ocjena na kraju pilota, ne nakon njih.

## 11. Odluke za Daniela

- Potvrditi da AI prijedlog bodova ne ide u pilot i da funkcija 96 ostaje u F5 uz pravnu provjeru.
- Potvrditi predloške rubrika za pilot: seminar, esej, istraživački rad, završni rad, s kriterijima na hrvatskom.
- Odlučiti ulazi li usmena obrana iz procesa, funkcije 56 i 57, u pilot kao obavezan dio ili kao ponuda nastavniku.
- Odlučiti je li izvoz za ISVU u obliku tablice dovoljan za pilot, bez obećanja ISVU veze.

## 12. Izvori

Postojeći dokumenti: pregled-implementacije-2026-12-23.md, plan-do-kraja-2026-12-23.md, provjera-staging-toka-2026-12-23.md, editor-pregled-nastavnik-2026-12-24.md, dijelovi-kako-funkcionira/02-ocjenjivanje-ai-lekta.md, prototip-rubrika-tijekom-pisanja/README.md, sto-jos-treba-fakultetima-2026-12-24.md, ideje-funkcionalne.md.

Tržište i okvir, provjereno 2026-12-24:

- Turnitin Feedback Studio: https://elearning.bmh.manchester.ac.uk/tii/marking-and-feedback-with-feedback-studio/ i https://humanizeai.tech/blog/what-is-turnitin-feedback-studio
- Moodle rubrika i vodič: https://bradawl.app/guides/moodle-marking-guide-vs-rubric i https://nottshelp.atlassian.net/wiki/spaces/moodlestaff/pages/831251/Marking+using+Rubrics+Marking+guides+in+Moodle+Assignments
- Canvas moderirano ocjenjivanje i opcije: https://community.instructure.com/en/kb/articles/661184-how-do-i-review-moderated-assignments-in-speedgrader-as-a-moderator i https://community.instructure.com/en/en/kb/articles/531316-unknown
- Gradescope: https://accessibility.umbc.edu/udl-more/post/161079/ i https://www.datapedagogy.com/posts/2021-08-12-assisted-grading-with-gradescope/assisted-grading-with-gradescope.html
- Cadmus: https://support.cadmus.io/cadmus-marker-for-classic-cadmus i https://support.cadmus.io/teachers/settings-assignment i https://www.preparebuddy.com/blog/preparebuddy-vs-cadmus-university-assignments/
- FeedbackFruits: https://feedbackfruits.com/tool-overview/peer-review i https://www.ucd.ie/itservices/ourservices/educationaltechnologies/digitallearning-instructors/peerreview/
- Hrvatske ocjene i ECTS: https://www.unizg.hr/homepage/study-at-the-university-of-zagreb/academic-information/the-ects-system-and-student-progress-assessment/
- EU pravila o AI ocjenjivanju, za pravnu provjeru: https://www.complipath.io/eu-ai-act-ai-grading/ i https://vdf.ai/blog/eu-ai-act-education/

## 13. Proširenje, krugovi 7 do 16, funkcije 97 do 256

Metoda proširenja: svaki krug otvara novo područje i dodaje samo funkcije koje se ne mogu svesti na raniji broj. Kasnija funkcija smije koristiti raniju, ne ponavlja je. Faze su iste kao prije: F2 ožujak do travnja 2027. tijekom pilota, F3 svibanj do lipnja 2027. kraj pilota, F4 nakon pilota jesen 2027., F5 2028. i kasnije. Nijedna funkcija od 97 dalje nije u F0 ni F1, pa pilot jezgra od 36 funkcija ostaje nepromijenjena i rubrika na stagingu i dalje je prvi posao.

Usporedba s kodom: u pregledanim dokumentima iz odjeljka 1 rubrika je model u kodu i prazna na stagingu, a područja krugova 7 do 16 nisu zabilježena kao napravljena. To nije svježa provjera koda. Usporedba s tržištem: Canvas već veže rubrike na ishode učenja, Moodle i Turnitin imaju rubrike i banke komentara, Cadmus ima pisanje i ocjenjivanje u istoj platformi, FeedbackFruits ima vršnjački i grupni dio. Novo ovdje nije tvrdnja da nitko to nema. Novo za Ducturu je veza kriterija s nastankom rada, deklaracijom, revizijom i hrvatskim okvirom, kad se ta veza proširi na ishode, portfelj, praksu i akreditaciju.

### Krug 7, ishodi učenja i akreditacija, 97 do 112

Tržište i okvir: konstruktivno poravnanje traži vezu ishoda, aktivnosti i ocjenjivanja, a AZVO standardi traže jasne i mjerljive ishode programa i dokaze usklađenosti. Canvas imenik ishoda pokazuje da je veza rubrike i ishoda očekivanje, ne razlika sama po sebi. Razlika za Ducturu bila bi dokaz nastanka uz ishod, ne samo bod uz ishod.

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 97 | Kriterij rubrike povezan s ishodom učenja kolegija | F2 | Svaki kriterij ima ishod ili oznaku da ga nema, bez tihe veze |
| 98 | Ishod kolegija povezan s ishodom programa i razinom HKO-a | F4 | Veza je vidljiva fakultetu, studentu ne stvara novu ocjenu |
| 99 | Matrica pokrivenosti ishoda zadacima kolegija | F3 | Vidi se ishod koji nijedan zadatak ne ocjenjuje |
| 100 | Težina doprinosa kriterija ishodu bez dvostrukog brojanja | F4 | Zbroj doprinosa ima pravilo i test, ne zbraja se dvaput |
| 101 | Oznaka zahtjevnosti kriterija, Bloom ili SOLO, kao savjet | F4 | Oznaka ne mijenja bodove i ne glumi mjerenje |
| 102 | Upozorenje: kriterij bez ishoda i ishod bez kriterija | F3 | Nastavnik odlučuje, upozorenje ne blokira samo od sebe |
| 103 | Izvještaj ostvarenosti ishoda za kolegij, skupni prikaz | F3 | Prikaz je za poboljšanje nastave, ne rang studenata |
| 104 | Uzorak radova za akreditaciju po razinama, anonimiziran | F4 | Uzorak ima pristanak ili drugu pravnu osnovu i uklonjena imena |
| 105 | Paket dokaza za osiguravanje kvalitete: zadatak, rubrika, uzorak, moderacija | F4 | Paket se otvara bez Ductura računa i ima popis sadržaja |
| 106 | Verzija ishoda i prikaz utjecaja promjene na rubrike | F4 | Stara ocjena ostaje vezana na staru verziju ishoda |
| 107 | Strukturirani uvoz ishoda iz silabusa kolegija | F3 | Uvoz traži potvrdu nastavnika, ne prepisuje silabus tiho |
| 108 | Provjera mjerljivosti ishoda: glagol, dokaz i razina | F4 | Savjet pomaže pisanju ishoda, ne ocjenjuje nastavnika |
| 109 | Veza aktivnosti učenja, zadatka i kriterija na jednom prikazu | F4 | Vidi se gdje se ishod uči i gdje se ocjenjuje |
| 110 | Prag ostvarenosti ishoda odvojen od prolaza kolegija | F4 | Dva praga ne miješaju se u jednu ocjenu bez pravila |
| 111 | Praćenje ishoda kroz više kolegija istog programa | F5 | Program vidi pokrivenost, student ne dobiva skriveni profil |
| 112 | Javni prikaz ishoda i kriterija prije početka kolegija | F3 | Student prije rada vidi što se ocjenjuje, istim riječima |

### Krug 8, povratna informacija kroz vrijeme i portfelj, 113 do 128

Tržište i okvir: istraživanje povratne informacije razlikuje feed-up, feedback i feed-forward i traži da student komentar primijeni u sljedećem radu. Portfelj na razini programa koristi se za akreditaciju i prikaz rasta. U pregledanim Ductura dokumentima komentar na nacrt postoji kao plan, ali prijenos cilja u sljedeći zadatak i portfelj kroz studij nisu zabilježeni.

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 113 | Studentov plan djelovanja nakon ocjene, po kriteriju | F2 | Plan piše student, nastavnik ga ne pretvara u ocjenu |
| 114 | Prijenos cilja iz prošlog rada u sljedeći zadatak uz pristanak | F3 | Cilj se prenosi samo ako student to odabere |
| 115 | Studentov odgovor na povratnu informaciju: razumijem, ne razumijem, trebam primjer | F2 | Odgovor otvara razgovor, ne mijenja bodove |
| 116 | Provjera primjene komentara u novom radu, potvrđuje nastavnik | F3 | Sustav pokazuje mjesto, primjenu potvrđuje čovjek |
| 117 | Portfelj odabranih radova studenta kroz studij | F4 | Student bira radove, ocjene nisu javne po zadanim postavkama |
| 118 | Refleksija uz portfelj po kriterijima programa | F4 | Refleksija se ocjenjuje samo ako je dio zadatka |
| 119 | Usporedba ranog i kasnog rada istog studenta uz istu rubriku | F4 | Prikazuje rast pojedinca, ne usporedbu s drugima |
| 120 | Prekretnice portfelja bez ocjene, samo potvrda predaje | F4 | Prekretnica ne glumi prolaz ishoda |
| 121 | Oznake povratne informacije: cilj, stanje, sljedeći korak | F3 | Komentar se može svrstati bez obaveze za svaki komentar |
| 122 | Resurs uz kriterij nakon ocjene: primjer, vodič, vježba | F3 | Resurs dolazi uz kriterij, ne kao opća reklama |
| 123 | Konzultacije vezane uz kriterij, s zapisom dogovora | F3 | Dogovor je vidljiv studentu i nastavniku, bez zdravstvenih detalja |
| 124 | Student bira dva fokusa povratne informacije prije nacrta | F3 | Izbor ne uklanja ostale kriterije iz ocjene |
| 125 | Ograničenje prioriteta komentara na najviše tri glavna | F2 | Ostali komentari ostaju, glavni su jasno označeni |
| 126 | Kratka provjera razumljivosti povratne informacije studentu | F3 | Odgovor je skupni signal kvalitete, ne kazna nastavniku |
| 127 | Studentova arhiva povratnih informacija pretraživa po kriteriju | F3 | Student nalazi prošli savjet bez otvaranja svih radova |
| 128 | Izvoz portfelja za poslodavca uz odabir i pristanak studenta | F5 | Ocjene i komentari ne izlaze ako ih student ne odabere |

### Krug 9, drugi modeli ocjenjivanja, 129 do 144

Tržište i okvir: specifikacijsko, majstorsko i ugovorno ocjenjivanje poznati su modeli u visokom obrazovanju, s paketima zadataka, ponovnom predajom do standarda i jasnim specifikacijama. Usporedbena procjena parova ima istraživanja pouzdanosti, ali daje relativni redoslijed, pa za Ducturu smije služiti kalibraciji i moderaciji, ne kao skrivena konačna ocjena ni rang studenata.

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 129 | Specifikacijsko ocjenjivanje: ispunjeno ili još nije, po specifikaciji | F4 | Svaka specifikacija je vidljiva prije rada |
| 130 | Paketi zadataka za ocjenu, objavljeni unaprijed | F4 | Student zna koji paket vodi kojoj ocjeni |
| 131 | Majstorska ponovna predaja do praga, s granicom pokušaja | F4 | Granica i rok dolaze iz pravila kolegija |
| 132 | Ugovorno ocjenjivanje: dogovoreni opseg i razina rada | F5 | Dogovor je zapisan prije rada i jednako dostupan |
| 133 | Narativna ocjena bez brojke, uz opisne kriterije | F4 | Tekst ocjene ima strukturu i autora |
| 134 | Prolaz ili neprolaz s opisnim kriterijima, bez pretvorbe u 1 do 5 | F3 | Prikaz ne izmišlja brojčanu ocjenu |
| 135 | Studentova samoprocjena kao prijedlog ocjene s obrazloženjem | F5 | Nastavnik donosi ocjenu, prijedlog nije obećanje |
| 136 | Sukreiranje kriterija sa studentima prije zaključavanja rubrike | F4 | Konačnu rubriku potvrđuje nastavnik prije pisanja |
| 137 | Student bira težine kriterija unutar raspona koji je zadao nastavnik | F5 | Izbor se zaključava prije predaje i vidi ga ocjenjivač |
| 138 | Izborni kriterij iz ponuđenog skupa, jednak za sve koji ga biraju | F4 | Neizabrani kriterij ne ulazi u nazivnik po pravilu |
| 139 | Usporedbena procjena parova samo za kalibraciju i moderaciju | F5 | Rezultat ne postaje ocjena ni javni rang |
| 140 | Holistička ocjena uz analitičku rubriku, s obrazloženjem razlike | F4 | Razlika zbroja i holističke ocjene mora se obrazložiti |
| 141 | Profil po standardima umjesto prosjeka kriterija | F4 | Student vidi svaki standard zasebno |
| 142 | Pravilo najboljeg dokaza umjesto prosjeka pokušaja | F4 | Pravilo je objavljeno prije prvog pokušaja |
| 143 | Pravilo novijeg dokaza: stari pokušaj gubi težinu po objavljenom pravilu | F5 | Težine su vidljive i ne mijenjaju se unatrag |
| 144 | Zaključavanje modela ocjenjivanja kolegija prije početka | F3 | Model se ne mijenja usred zadatka bez nove verzije i obavijesti |

### Krug 10, kvaliteta mjerenja rubrike, 145 do 160

Tržište i okvir: Gradescope ima statistiku po pitanju, Canvas moderaciju, a mjerenje u obrazovanju traži pouzdanost među ocjenjivačima, valjanost i provjeru pristranosti. Funkcija 68 je kalibracija prije reda i funkcija 81 statistika po kriteriju. Ovaj krug dodaje mjerenje same rubrike nakon uporabe. Mali uzorak ne dokazuje pristranost ni pravednost, pa svaki izvještaj mora pokazati veličinu uzorka i nesigurnost.

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 145 | Pouzdanost među ocjenjivačima, ICC ili kappa, s uzorkom | F4 | Broj se ne prikazuje bez broja radova i ocjenjivača |
| 146 | Strogost i blagost ocjenjivača s nesigurnošću, bez automatske korekcije | F5 | Prikaz služi moderaciji, ocjene se ne mijenjaju same |
| 147 | Provjera pomaka standarda tijekom reda ponovnim bodovanjem uzorka | F4 | Uzorak s početka boduje se opet bez gledanja prve ocjene |
| 148 | Biblioteka sidrenih radova po razini, anonimizirana i uz osnovu | F4 | Svaki sidreni rad ima razinu, kriterije i datum revizije |
| 149 | Analiza kriterija: raspodjela, veza s ukupnim rezultatom, redundancija | F4 | Analiza upozorava, kriterij ne briše sama |
| 150 | Upozorenje na kriterij koji ne razlikuje razine | F4 | Upozorenje traži pregled opisa razina, ne automatsku promjenu |
| 151 | Provjera različite funkcije kriterija po skupinama, samo uz pravnu osnovu | F5 | Male skupine se ne prikazuju, rezultat nije presuda o pristranosti |
| 152 | Stručna recenzija rubrike prije prve uporabe | F3 | Recenzent i promjene zapisani su uz verziju rubrike |
| 153 | Analiza posljedica: pad zbog oblika nasuprot padu zbog sadržaja | F4 | Fakultet vidi koji kriterij ruši prolaz i zašto |
| 154 | Nesigurnost bodova uz granicu ocjene, prikaz nastavniku | F5 | Granični rad ide na drugo čitanje po pravilu, ne na automatsko dizanje |
| 155 | Dvostruko bodovanje uzorka radi mjerenja, odvojeno od ocjene studenta | F4 | Mjerno bodovanje ne mijenja objavljenu ocjenu samo od sebe |
| 156 | Ispitivanje nove rubrike na starim anonimiziranim radovima | F3 | Rubrika se ispravlja prije pravih ocjena |
| 157 | Provjera razumiju li studenti opise razina istim riječima | F3 | Nerazumljivi opis mijenja se prije zadatka |
| 158 | Revizija rubrike nakon semestra s dokazima i novom verzijom | F3 | Razlog promjene vezan je na podatke ili recenziju |
| 159 | Usporedba rubrika srodnih kolegija bez prisilnog ujednačavanja | F5 | Razlike ostaju vidljive, fakultet odlučuje |
| 160 | Izvještaj kvalitete mjerenja za fakultet s ograničenjima | F4 | Izvještaj navodi uzorak, nedostajuće podatke i granice zaključka |

### Krug 11, discipline i vrste dokaza, 161 do 176

Tržište i okvir: predlošci iz funkcije 31 pokrivaju seminar, esej, istraživački i završni rad. Ovaj krug dodaje oblike dokaza koji se ne mogu pošteno ocjenjivati istim kriterijima kao esej. Svaki oblik traži vlastite kriterije i vlastitu evidenciju nastanka. Nije tvrdnja da Ductura te oblike već podržava u editoru.

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 161 | Laboratorijski izvještaj: metoda, podaci, nesigurnost, ponovljivost | F4 | Sirovi podaci i obrada odvojeni su u evidenciji |
| 162 | Programski zadatak: kod, testovi i studentovo objašnjenje odluka | F4 | Test prolaz nije sam konačna ocjena bez pregleda |
| 163 | Pravni problem: činjenice, pravilo, primjena, zaključak | F4 | Rubrika prati pravno zaključivanje, ne samo stil |
| 164 | Klinički slučaj: sigurnost, anonimnost i odluka uz dokaze | F5 | Podaci pacijenta ne ulaze u rad, kriterij sigurnosti je uvjet |
| 165 | Dizajn i arhitektura: iteracije, crteži, izvedivost i obrazloženje | F4 | Verzije crteža vide se uz kriterij, ako editor to podrži |
| 166 | Matematički dokaz: pretpostavke, koraci i rubni slučajevi | F4 | Komentar se veže na korak dokaza, ne samo na stranicu |
| 167 | Prijevod: vjernost, terminologija, stil i komentar izbora | F4 | Izvorni i prevedeni dio vide se usporedno |
| 168 | Terenski rad: dnevnik, etika, pristanak i sigurnost | F4 | Pristanak i sigurnosni uvjeti provjereni su prije ocjene |
| 169 | Prezentacija uz pisani rad: zasebna rubrika i zapis pitanja | F3 | Ocjena prezentacije odvojena je od ocjene teksta |
| 170 | Analiza podataka: skup podataka, obrada, graf i ograničenja | F4 | Graf se može pratiti do podataka i obrade |
| 171 | Kreativno pisanje: glas, struktura i revizija bez kazne za eksperiment | F5 | Kriteriji ne traže jedan ispravan stil |
| 172 | Poslovni slučaj: pretpostavke, alternative, rizik i preporuka | F4 | Preporuka bez pretpostavki ne dobiva pune bodove |
| 173 | Nastavna priprema: ishodi, aktivnosti, prilagodbe i refleksija | F4 | Prilagodbe se ocjenjuju bez otkrivanja dijagnoze učenika |
| 174 | Istraživački prijedlog: pitanje, metoda, etika i izvedivost | F3 | Etičko pitanje označeno je prije prikupljanja podataka |
| 175 | Pregled literature: pretraživanje, odabir, sinteza i praznine | F3 | Strategija pretraživanja vidljiva je uz kriterij |
| 176 | Tehnički crtež i formula uz kriterij, s verzijama promjena | F5 | Tek kad editor to stvarno podrži i testira, ne prije |

### Krug 12, praksa, vanjski pogled i granice prolaza, 177 do 192

Tržište i okvir: procjena prakse kod poslodavca obično ima mentora, sredinu i kraj prakse te primjere dokaza, a vanjski ispitivač pregledava uzorak po razinama. Hrvatski fakulteti imaju vlastita pravila prolaza, ponovnog polaganja i povjerenstava. Ductura ta pravila bilježi i provodi kao postavke, ne izmišlja ih i ne preuzima odluku povjerenstva.

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 177 | Mentor prakse izvan fakulteta s ograničenom ulogom | F4 | Mentor vidi samo svog studenta i svoje kriterije |
| 178 | Trostrani dogovor prakse: student, fakultet i poslodavac | F4 | Ishodi, sati i ocjenjivač zapisani su prije početka |
| 179 | Formativna procjena na sredini prakse | F4 | Student dobiva povratnu informaciju dok još može popraviti |
| 180 | Završna procjena prakse s primjerima dokaza, ne samo ljestvicom | F4 | Svaka razina traži primjer ili oznaku nije opaženo |
| 181 | Vanjski ispitivač: uzorak radova po razinama, samo čitanje | F5 | Uzorak pokriva vrh, sredinu, dno i granične radove |
| 182 | Izvještaj vanjskog ispitivača i odgovor fakulteta uz rubriku | F5 | Odgovor i promjene vezani su na verziju rubrike |
| 183 | Zapisnik povjerenstva koje potvrđuje ocjene | F4 | Odluka, članovi i datum zapisani su, ocjene se ne mijenjaju tiho |
| 184 | Granični slučajevi uz prag prolaza i granice ocjena, drugo čitanje | F3 | Pravilo drugog čitanja objavljeno je prije ocjenjivanja |
| 185 | Kompenzacija slabijeg dijela jačim samo po pravilniku fakulteta | F4 | Bez pravilnika funkcija je isključena |
| 186 | Ponovna predaja nakon neprolaza: dorada ili novi zadatak po pravilu | F3 | Strop ocjene primjenjuje se samo ako ga pravilnik propisuje |
| 187 | Odgođena predaja zbog okolnosti, postupak bez osjetljivih detalja | F3 | Ocjenjivač vidi odluku, ne razlog u detaljima |
| 188 | Prijenos položenih dijelova pri ponovnom upisu po pravilniku | F4 | Preneseni dio ima datum, ocjenu i pravilo prijenosa |
| 189 | Doktorski godišnji napredak: rubrika, izvještaj i povjerenstvo | F5 | Napredak se ne pretvara u ocjenu kolegija |
| 190 | Pisana recenzija završnog rada uz kriterije, odvojena od mentora | F3 | Recenzent i mentor imaju odvojene zapise |
| 191 | Pitanja recenzenta za obranu vezana na kriterij | F3 | Student vidi pitanja po pravilima fakulteta |
| 192 | Zapis obrane s odlukom povjerenstva odvojenom od ocjene teksta | F3 | Tekst, obrana i konačna ocjena imaju odvojene zapise |

### Krug 13, opterećenje i kvaliteta povratne informacije, 193 do 208

Tržište i okvir: banka komentara iz funkcije 19 štedi vrijeme, ali ne rješava kapacitet, rok povratne informacije ni kvalitetu komentara. Ocjenjivanje velikog kolegija trošak je fakulteta i opterećenje nastavnika. Mjerenje vremena smije biti skupno i uz pristanak, ne nadzor pojedinog nastavnika bez znanja.

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 193 | Mjerenje vremena ocjenjivanja po radu, skupno i uz pristanak | F3 | Podatak služi planiranju, ne rangiranju nastavnika |
| 194 | Plan kapaciteta: broj radova, rok, ocjenjivači i procjena sati | F3 | Procjena pokazuje manjak prije roka, ne poslije |
| 195 | Raspodjela reda prema opterećenju i stručnosti ocjenjivača | F4 | Raspodjela poštuje sukob interesa i ovlasti iz funkcije 69 |
| 196 | Rok povratne informacije s upozorenjem prije kašnjenja | F2 | Student vidi rok, nastavnik vidi upozorenje na vrijeme |
| 197 | Ocjenjivanje po kriteriju kroz sve radove, umjesto rad po rad | F4 | Nastavnik se može vratiti na cijeli rad prije objave |
| 198 | Blokovi ocjenjivanja s pauzom i nastavkom bez gubitka | F3 | Blok ne briše nacrt i ne prisiljava završetak u jednom sjedenju |
| 199 | Provjera komentara: konkretan, vezan na kriterij, sljedeći korak | F4 | Provjera savjetuje, ne prepisuje komentar nastavnika |
| 200 | Upozorenje na osobnu ili uvredljivu formulaciju komentara | F4 | Nastavnik odlučuje o tekstu, sustav ne cenzurira tiho |
| 201 | Usporedba opsega komentara po razini ocjene, skupni signal | F5 | Signal traži pregled jednakosti, nije dokaz nejednakosti |
| 202 | Uzorak povratne informacije za voditelja kolegija | F4 | Uzorak je najavljen ocjenjivačima i ima svrhu kvalitete |
| 203 | Trošak ocjenjivanja po kolegiju za planiranje asistenata | F4 | Trošak se računa iz sati i pravila fakulteta, ne iz ocjena |
| 204 | Evidencija sati vanjskih ocjenjivača za isplatu | F5 | Račun ne sadrži ocjene studenata |
| 205 | Zamjena ocjenjivača u tijeku reda s prijenosom nacrta | F3 | Novi ocjenjivač vidi što je nacrt, a što objavljeno |
| 206 | Kalendar rokova ocjenjivanja više kolegija istog nastavnika | F3 | Sukob rokova vidi se prije početka semestra |
| 207 | Izvještaj pravodobnosti povratne informacije fakultetu, skupno | F4 | Izvještaj ne imenuje studente |
| 208 | Obuka ocjenjivača: modul, ogledni radovi i potvrda završetka | F4 | Obuka ne zamjenjuje kalibraciju iz funkcije 68 |

### Krug 14, ocjenjivanje rada uz AI po razinama, 209 do 224

Okvir: AI razine 0 do 3 i deklaracija već su u planu, funkcije 48, 53 i 96. Ovaj krug dodaje kako se ocjenjuje kad je AI dopušten, bez bodova za samu uporabu AI-ja i bez kazne za poštenu deklaraciju dopuštene uporabe. Kritička provjera AI izlaza ocjenjuje se samo kad je to ishod učenja kolegija. Ductura pokazuje nastanak rada i deklaraciju. Nije detekcija AI-ja i ne daje postotak AI-ja ni presudu.

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 209 | Prikaz dopuštenog po AI razini kolegija uz svaki kriterij | F2 | Student i ocjenjivač vide isto pravilo razine 0 do 3 |
| 210 | Kriterij kritičke provjere AI izlaza samo kad je AI dio ishoda | F3 | Kriterij se ne dodaje kolegiju koji AI ne uči |
| 211 | Zapis što je student prihvatio, odbio ili izmijenio i zašto | F3 | Zapis je studentovo obrazloženje, ne dokaz autorstva sam od sebe |
| 212 | Provjera tvrdnji i izvora nastalih uz AI istim standardom kao bez AI-ja | F2 | Isti kriterij točnosti vrijedi za sve studente |
| 213 | Zadatak usporedbe AI odgovora i literature, ocjenjuje se kritika | F3 | Boduje se studentova kritika, ne AI tekst |
| 214 | Zaštita poštene deklaracije dopuštene uporabe od kazne | F2 | Deklaracija dopuštenog ne skida bodove |
| 215 | Jednaka alternativa bez AI računa, plaćanja i vanjskog alata | F2 | Student bez AI-ja ima isti rok, rubriku i povratnu informaciju |
| 216 | Pomoćna tehnologija pristupačnosti odvojena od generativne AI razine | F3 | Čitač zaslona i slična pomoć ne tretiraju se kao generiranje teksta |
| 217 | Upozorenje o privatnosti prije vanjskog AI alata, evidencija samo deklaracije | F3 | Ductura ne sprema sadržaj vanjskog razgovora bez pravila i osnove |
| 218 | AI povratna informacija jasno označena, uz pravo na ljudsko objašnjenje | F4 | Student zna što je AI napisao, a što nastavnik |
| 219 | Provjera kvalitete AI povratne informacije na hrvatskom uzorkom nastavnika | F4 | Uzorak se pregledava prije šire uporabe, greške se bilježe |
| 220 | Prigovor studenta na AI komentar i uklanjanje iz evidencije ocjene | F4 | AI komentar ne ostaje temelj ocjene nakon prigovora bez pregleda |
| 221 | Zaključana postavka pilota: AI ne predlaže bodove | F2 | Postavka se ne može uključiti bez odluke i pravne provjere |
| 222 | Promjena AI pravila usred kolegija kao nova verzija bez retroaktivne kazne | F3 | Rad započet po starom pravilu ocjenjuje se po tom pravilu |
| 223 | Evidencija alata ili modela samo ako student deklarira i pravilo traži | F4 | Bez pravila fakulteta polje se ne traži |
| 224 | Portfelj primjera kritičke uporabe AI-ja kroz studij | F5 | Primjeri pokazuju provjeru i odluke, ne količinu uporabe |

### Krug 15, višejezičnost, mobilnost i priznavanje, 225 do 240

Tržište i okvir: ECTS pretvorba ocjena za mobilnost koristi tablice raspodjele ocjena i odluku ustanove, a standard CASE omogućuje strojnu razmjenu ishoda, kompetencija i rubrika. Mikrovjerodajnicu izdaje fakultet kao izdavatelj, ne Ductura sama. Regionalno širenje traži lokalne ljestvice i provjeru jezika, ne samo prijevod sučelja.

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 225 | Rubrika na više jezika, mjerodavna verzija označena | F4 | Prijevod ne mijenja kriterije ni bodove |
| 226 | Stručna provjera prijevoda opisa razina prije objave | F4 | Strojni prijevod bez potvrde ne objavljuje se studentima |
| 227 | Ljestvice ocjena drugih zemalja regije kao postavke ustanove | F5 | Svaka ljestvica ima izvor i datum provjere |
| 228 | Tablica pretvorbe ocjena za mobilnost, odluka ustanove | F5 | Pretvorba pokazuje tablicu i tko ju je odobrio |
| 229 | Prijepis ocjena s objašnjenjem ljestvice, ishoda i ECTS bodova | F4 | Prijepis ne glumi službeni dokument fakulteta bez ovlasti |
| 230 | Podaci za dodatak diplomi po dogovoru s fakultetom | F5 | Fakultet odobrava sadržaj i izdavanje |
| 231 | Priznavanje prethodnog učenja portfeljem i rubrikom | F5 | Odluku donosi fakultet, Ductura bilježi dokaze |
| 232 | Mikrovjerodajnica iz kriterija, izdavatelj je fakultet | F5 | Vjerodajnica ima kriterije, dokaz i datum, bez skrivene ocjene |
| 233 | Izvoz vjerodajnice u otvorenom obliku uz pristanak studenta | F5 | Student bira što dijeli i s kim |
| 234 | Razmjena ishoda i rubrika standardom CASE | F5 | Uvoz i izvoz prolaze provjeru oblika, ne samo obećanje |
| 235 | Uvoz i izvoz rubrike u otvorenom obliku bez zaključavanja | F3 | Rubrika se otvara izvan Ductura bez gubitka kriterija |
| 236 | Rječnik kriterija za bosanski, srpski, crnogorski, slovenski i makedonski | F5 | Svaki jezik ima lokalnu provjeru prije prodaje |
| 237 | Vodič za povratnu informaciju u drugom jeziku i kulturi, bez stereotipa | F5 | Vodič pomaže jasnoći, ne ocjenjuje studenta po podrijetlu |
| 238 | Ocjenjivanje studenta na razmjeni: identitet, rok i ljestvica po dogovoru | F4 | Dogovor ustanova zapisan je prije zadatka |
| 239 | Zajednička rubrika dvije ustanove za dvostruku diplomu | F5 | Obje ustanove odobravaju verziju i ljestvicu |
| 240 | Arhiva rubrike i ljestvice za priznavanje nakon više godina | F4 | Stara ocjena može se objasniti i nakon promjene pravila |

### Krug 16, sigurnost, prava studenta i izlaz iz sustava, 241 do 256

Okvir: ocjena, komentari i evidencija nastanka osobni su podaci. Funkcije 83 do 86 pokrivaju izvoz evidencije, dnevnik pristupa, dodatnu potvrdu i arhivu. Ovaj krug dodaje prava studenta na evidenciju, zaštitu zapisa, obnovu i izlaz iz sustava. Hash i zapis promjena pomažu provjeri cjelovitosti, ali sami nisu pravni dokaz novosti, autorstva ni ispravnosti ocjene.

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 241 | Potpisana objava ocjene s otiskom paketa evidencije | F4 | Otisak se provjerava pri izvozu, bez tvrdnje pravnog dokaza |
| 242 | Zapis promjena ocjene zaštićen od tihog prepisivanja | F3 | Svaka promjena ima autora, razlog, vrijeme i prethodnu vrijednost |
| 243 | Periodična provjera ovlasti ocjenjivača i administratora | F3 | Ovlast bez potrebe uklanja se i uklanjanje se bilježi |
| 244 | Tijek zahtjeva studenta za pristup i ispravak podataka ocjenjivanja | F3 | Zahtjev ima rok, odgovornu osobu i zapis odgovora |
| 245 | Prigovor na točnost evidencije nastanka odvojen od žalbe na ocjenu | F3 | Greška sustava ispravlja se bez mijenjanja ocjene tiho |
| 246 | Zadržavanje brisanja tijekom žalbe ili spora, po pravilu fakulteta | F4 | Brisanje čeka kraj postupka, zadržavanje ima razlog i rok |
| 247 | Sigurnosna kopija ocjena i testirana obnova | F3 | Obnova se testira, ne samo tvrdi da kopija postoji |
| 248 | Potpuni izlaz iz Ductura: rubrike, ocjene i komentari u otvorenom obliku | F4 | Fakultet može otići bez gubitka evidencije ocjena |
| 249 | Brisanje računa studenta odvojeno od zakonske arhive fakulteta | F4 | Student zna što se briše, a što fakultet mora čuvati |
| 250 | Anonimizacija analitike s pragom male skupine | F3 | Skupina premala za anonimnost ne prikazuje se |
| 251 | Revizija pristupa administratora radovima i ocjenama | F3 | Pristup bez razloga vidi se u dnevniku |
| 252 | Obavijest fakultetu o incidentu s ocjenama po ugovoru | F3 | Rok i sadržaj obavijesti dogovoreni su prije produkcije |
| 253 | Testovi ovlasti API-ja za ocjene u neprekidnoj provjeri | F2 | Asistent bez ovlasti ne objavljuje ocjenu ni izravnim pozivom |
| 254 | Dodatna potvrda za skupnu objavu ocjena cijeloj grupi | F3 | Skupna objava traži potvrdu opsega prije slanja |
| 255 | Pristanak za uporabu rada kao oglednog primjera, s opozivom | F3 | Opoziv uklanja primjer iz buduće uporabe |
| 256 | Upravljanje predlošcima rubrika: vlasnik, odobrenje i datum revizije | F3 | Predložak bez vlasnika i revizije označen je kao zastario |

## 14. Faze za funkcije 97 do 256

Pilot jezgra se ne širi. F0 i F1 ostaju 36 funkcija do veljače 2027. i prvo se rješava prazna rubrika na stagingu. Nove funkcije ulaze tek kad zatvoren tok ocjene radi na pravom kolegiju.

- F2, ožujak do travnja 2027., tijekom pilota, samo male zaštite i veze koje ne opterećuju prvo ocjenjivanje: 97, 113, 115, 125, 196, 209, 212, 214, 215, 221, 253. Razlog: ishod uz kriterij, plan djelovanja studenta, rok povratne informacije, jasna AI razina, jednaka alternativa bez AI-ja i zaključana zabrana AI bodova u pilotu.
- F3, svibanj do lipnja 2027., kraj pilota: portfeljski počeci bez portfelja kroz studij, granični slučajevi, ponovna predaja, recenzent završnog rada, kapacitet ocjenjivanja, otvoreni izvoz rubrike i sigurnost zapisa ocjene. Razlog: tek prave ocjene pokazuju gdje tok puca.
- F4, nakon pilota, jesen 2027.: akreditacijski paket, drugi modeli ocjenjivanja osim najrizičnijih, mjerenje rubrike, discipline, praksa, vanjski pogled bez vanjskog ispitivača kao obveze, kvaliteta povratne informacije i višejezična rubrika. Razlog: uvjet prodaje cijelom fakultetu i velikim kolegijima, ne uvjet pilota.
- F5, 2028. i kasnije: program razina, ugovorno i samoprocjenjivo ocjenjivanje, usporedbena procjena, klinički i kreativni oblici, vanjski ispitivač, doktorski napredak, mobilnost, mikrovjerodajnice, CASE razmjena i regionalne ljestvice. Razlog: svaka od ovih traži ugovor, pravnu provjeru, lokalnog partnera ili dokaz s više kolegija.

Broj novih funkcija po fazi: F2 11, F3 51, F4 68, F5 30. Ukupno novih 160. S prvih 96 ukupno je 256 funkcija: F0 13, F1 23, F2 38, F3 66, F4 83, F5 33.

Redoslijed unutar F3 do F5 ne znači da se sve radi. Svaki krug je zaliha mogućnosti. Fakultet koji traži akreditacijski paket pomiče krug 7 naprijed. Fakultet s praksom pomiče krug 12. Bez takvog zahtjeva prvo idu funkcije koje štede vrijeme nastavnika i zatvaraju žalbe, jer to odlučuje ostaje li nastavnik u Ducturi ili se vraća Merlinu.

## 15. Zašto istraživanje staje ovdje

Nakon kruga 16 napravljen je pokušaj kruga 17. Kandidati su provjereni jedan po jedan prema brojevima 1 do 256. Nijedan nije prošao kao nova funkcija unutar opsega ovog dokumenta. Opseg je pisani rad studenta u visokom obrazovanju, rubrika, povratna informacija, ocjena, žalba i evidencija nastanka. Izvan opsega uvijek ima novih tema, ali to bi bio drugi proizvod ili drugi dokument.

Kandidati koji su se ponovili:

- Glasovni komentar, anonimnost, dvostruko ocjenjivanje, banka komentara i skupna objava već su funkcije 24, 65, 66, 19 i 27.
- AI prijedlog bodova, AI sažetak komentara i AI nacrt rubrike već su funkcije 96, 93 i 92, a zaključavanje pilota funkcija 221.
- Postotak AI-ja, postotak plagijata kao presuda i predviđena ocjena nisu nove funkcije nego zabranjene granice iz odjeljka 9. Ductura pokazuje nastanak rada, nije detekcija AI-ja.
- Rangiranje studenata po bodovima, znaku ili vremenu u aplikaciji zabranjeno je. Usporedbena procjena ostaje samo kalibracija, funkcija 139.
- Prijevod povratne informacije svodi se na funkcije 225 i 226. Mobilno i izvanmrežno ocjenjivanje funkcije su 90 i 91. Kalendar rokova funkcija je 206, obavijest funkcija 28.
- Bedž za skupljene bodove ponavlja rangiranje i igru bodovima. Mikrovjerodajnica s kriterijima i dokazom već je funkcija 232.
- Portal za roditelje ne pripada odraslim studentima i privatnosti ocjene. Konzultacije i odgovor na povratnu informaciju već su funkcije 115 i 123.
- Ocjenjivanje nastavnika od strane studenata, upis i stipendije, ispit s višestrukim izborom i nadzor ispita izvan su opsega pisanog rada u Ducturi. To nisu ponavljanja, nego granica opsega. Ako Daniel proširi opseg, istraživanje se nastavlja novim dokumentom, ne tihim dodavanjem ovdje.
- Predviđanje koji će student pasti izvan je granica i pravnog rizika ovog plana. Umjesto predviđanja plan ima ranu povratnu informaciju, granične slučajeve i drugo čitanje, funkcije 39, 184 i 154.

Zato istraživanje staje na 256 funkcija u 16 krugova. Razlog nije tvrdnja da više ništa ne postoji. Razlog je zasićenje unutar zadanog opsega: sljedeći kandidati bili su ponavljanja ranijih brojeva, zabranjene granice ili teme izvan pisanog rada u visokom obrazovanju. Daljnje dodavanje bez novog opsega ili novog dokaza s pilota samo bi preimenovalo iste funkcije.

## 16. Izvori za proširenje

Javni izvori provjereni 2026-12-24 za krugove 7 do 16. Izvori podupiru postojanje modela i okvira. Ne dokazuju da je funkcija nova na tržištu i ne dokazuju da radi u Ductura kodu.

- Konstruktivno poravnanje i akreditacija: https://link.springer.com/article/10.1007/s44217-025-00915-7 i https://aaee.net.au/wp-content/uploads/2021/11/Constructive-Alignment-An-approach-to-accreditation.pdf
- AZVO standardi kvalitete, ishodi učenja i ESG: https://www.azvo.hr/images/stories/novosti/Standardi_za_vrednovanje_kvalitete_u_postupku_inicijalne_akreditacije.pdf
- Povratna informacija, feedforward i pismenost povratne informacije: https://uwaterloo.ca/centre-for-teaching-excellence/catalogs/tip-sheets/enabling-uptake-instructor-feedback-through-feedback i https://www.kuleuven.be/english/education/leuvenlearninglab/support/assessment-feedback/feedback i https://teaching.berkeley.edu/home/teachingberkeley-newsletter/closing-feedback-loop
- Portfelj i ocjenjivanje na razini programa: https://www.fordham.edu/about/leadership-and-administration/administrative-offices/office-of-the-provost/provost-office-units/institutional-research-and-assessment/assessment-of-academic-programs/assessment-resources/getting-program-assessment-off-to-a-quick-and-easy-start/ i https://ericae.net/portfolio-assessment-in-higher-education/
- Specifikacijsko, majstorsko i ugovorno ocjenjivanje: https://teaching.unl.edu/resources/alternative-grading/specification-grading/ i https://teachingcommons.stanford.edu/teaching-guides/foundations-course-design/feedback-and-assessment/contract-grading i https://teaching.virginia.edu/resources/alternative-grading-schemes
- Sukreiranje kriterija: https://napier-repository.worktribe.com/OutputFile/5350824
- Usporedbena procjena parova: https://www.sciencedirect.com/science/article/pii/S2666920X25000542 i https://educationandscience.ted.org.tr/article/download/2195/3055/3055
- Pouzdanost, valjanost i pristranost mjerenja: https://intensiveintervention.org/sites/default/files/2025-02/NCII_AS_RatingRubric_2025_508.pdf
- Vanjski ispitivač, moderacija, kompenzacija i ponovno polaganje: https://www.arts.ac.uk/__data/assets/pdf_file/0027/448380/Assessment-Regulations-2024-25-PDF-200KB.pdf
- Procjena prakse kod poslodavca: https://www.skidmore.edu/osaa/internships/new_documents/SkidmoreSupervisorEvalRubric.pdf i https://programsandcourses.anu.edu.au/2026/course/ARTV2028/First%20Semester/3958
- Rubrika svjesna AI-ja, deklaracija i kritička uporaba: https://teaching-learning.civica.eu/api/hosted-resource/ai-aware-rubric-design
- Opterećenje ocjenjivanja i vrijeme po radu: https://www.deepmarking.com/guides/marking-faster-without-losing-quality
- CASE razmjena ishoda, kompetencija i rubrika: https://www.imsglobal.org/spec/case/v1p1 i https://www.imsglobal.org/spec/CASE/v1p1/impl
- Mikrovjerodajnice i digitalne vjerodajnice: https://digitalpromise.org/articles/the-relationship-between-digital-badges-and-micro-credentials/ i https://pressbooks.pub/microcredentials/front-matter/intro/
- Pretvorba ocjena i mobilnost: https://openeducat.org/glossary/what-is-ects-grade-conversion/

Odluke za Daniela iz odjeljka 11 ostaju. Proširenje dodaje jednu odluku: koji krug od 7 do 16 prvi ulazi nakon pilota, prema zahtjevu prvog fakulteta, a ne svi odjednom.

## 17. Drugo proširenje, krugovi 17 do 26, funkcije 257 do 416

Metoda: odjeljak 15 stao je na 256 funkcija unutar užeg opsega, pisani rad, rubrika, povratna informacija, ocjena, žalba i evidencija nastanka. Ovo proširenje ne preimenuje te funkcije. Širi opseg na ono što ocjenjivanje okružuje i što prvi popis nije pokrio: jezik opisa razina prije uporabe, dizajn samog zadatka, ocjenjivanje na razini cijelog programa, uključivi dizajn ocjenjivanja, studentovu pismenost ocjenjivanja, informacijsku pismenost u kriteriju izvora, timski proces, postavljanje standarda prolaza, okvire vještina izvan HKO-a i interoperabilnost izvan LTI-ja i CASE-a. Svaki kandidat provjeren je prema brojevima 1 do 256. Gdje je blizak ranijoj funkciji, razlika je napisana uz krug.

Granice ostaju iste i vrijede za svaki novi broj: nema AI postotka, nema presude o autorstvu, nema rangiranja studenata, AI ne predlaže bodove u pilotu, funkcija 96 i zaključavanje 221 ostaju, rubrika na stagingu i dalje je prazna i F0 je prvi posao. Nijedna funkcija od 257 dalje nije u F0 ni F1. Pilot jezgra ostaje 36 funkcija. Faze: F2 ožujak do travnja 2027. tijekom pilota, F3 svibanj do lipnja 2027. kraj pilota, F4 nakon pilota jesen 2027., F5 2028. i kasnije, tek uz dokaz, ugovor ili pravnu provjeru gdje je navedeno.

### Krug 17, jezik i izrada opisa razina, 257 do 272

Okvir: krug 10 mjeri rubriku nakon uporabe, funkcija 152 je stručna recenzija, a 157 provjerava razumiju li studenti opise. Ovaj krug radi prije prve uporabe, na samom tekstu opisa. Istraživanja rubrika upozoravaju na dvostruke kriterije koji mjere dvije stvari odjednom, razine opisane ocjenskim riječima umjesto vidljivim ponašanjem rada, preklapanje susjednih razina i nedefinirane pojmove. Provjere u ovom krugu savjetuju nastavnika, ne prepisuju rubriku same i ne boduju.

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 257 | Upozorenje na dvostruki kriterij koji mjeri dvije stvari odjednom | F3 | Nastavnik može kriterij razdvojiti ili upozorenje obrazloženo odbaciti |
| 258 | Opis razine vidljivim ponašanjem rada, ne ocjenskom riječi | F3 | Razine bez vidljivog opisa označene su prije objave rubrike |
| 259 | Provjera preklapanja i praznina među susjednim razinama | F3 | Isti rad ne može istodobno pripadati dvjema razinama po tekstu |
| 260 | Usporedivost opisa razina: isti glagol i ista dimenzija kroz razine | F4 | Promjena dimenzije usred ljestvice vidljiva je nastavniku |
| 261 | Rječnik pojmova rubrike: kritički, sinteza, argument, na hrvatskom | F3 | Student i ocjenjivač vide istu definiciju pojma iz opisa |
| 262 | Upozorenje na apsolutne i neodređene izraze u opisu, uvijek, dobro, dovoljno | F3 | Izraz se može zamijeniti mjerljivim opisom ili ostaviti s razlogom |
| 263 | Provjera negativnog jezika razine: opis što rad nije umjesto što jest | F4 | Niža razina opisana je vidljivim stanjem, ne samo nedostatkom |
| 264 | Broj razina prema odluci: prolaz traži dvije, ocjena više, s upozorenjem | F4 | Rubrika s više razina nego što ocjenjivači razlikuju označena je |
| 265 | Razmak bodova među razinama prikazan prije objave, nejednak razmak s razlogom | F3 | Nastavnik vidi da skok razine ne nosi svugdje iste bodove |
| 266 | Težina kriterija nasuprot ishodu: oblik i jezik ne nadjačavaju sadržaj tiho | F3 | Udio oblika u ukupnim bodovima vidljiv je prije zadatka |
| 267 | Čitljivost opisa razina na hrvatskom, duljina rečenice i stručni izrazi | F4 | Opis koji student ne može pročitati na mobitelu označen je |
| 268 | Provjera rodno i kulturno pristranog jezika u opisima i primjerima | F4 | Upozorenje savjetuje, konačan tekst potvrđuje nastavnik |
| 269 | Usklađenost glagola kriterija s razinom ishoda, bez glagola koji se ne može vidjeti | F4 | Glagol razumjeti traži vidljiv dokaz u radu |
| 270 | Jedan kriterij, jedna odluka: prikaz što svaki kriterij odlučuje | F4 | Kriterij bez odluke koju nosi označen je za uklanjanje ili spajanje |
| 271 | Ispitivanje opisa na graničnom oglednom radu prije objave | F3 | Ocjenjivači svrstavaju isti rad, razlike vode ispravku opisa |
| 272 | Dnevnik izmjena teksta opisa s razlogom, odvojen od verzije rubrike | F4 | Vidi se zašto je opis promijenjen, ne samo da jest |

### Krug 18, dizajn zadatka i integritet bez detekcije, 273 do 288

Okvir: funkcije 39, 43 i 174 pokrivaju nacrt, provjeru prije predaje i istraživački prijedlog. Ovaj krug dizajnira sam zadatak tako da gotov generički tekst ne prolazi, bez detekcije i bez postotka. Smjernice za ocjenjivanje u doba AI-ja preporučuju autentične zadatke, kontekst iz nastave, stupnjevane predaje i ocjenjivanje zaključivanja, a ne uglađenosti teksta. Ductura ovdje pomaže nastavniku složiti takav zadatak i bilježi stupnjeve. Ne procjenjuje tko je napisao tekst.

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 273 | Provjera zadatka: može li se riješiti bez gradiva kolegija | F3 | Nastavnik vidi pitanja provjere prije objave zadatka |
| 274 | Kontekstualni podatak zadatka: lokalni slučaj, skup podataka ili rasprava s nastave | F3 | Rad mora koristiti zadani kontekst, kriterij to boduje |
| 275 | Varijante zadatka jednake težine za grupe, s istom rubrikom | F4 | Varijante imaju istu rubriku i provjerenu usporedivost |
| 276 | Stupnjevane predaje: prijedlog, izvori, nacrt, završni rad, svaka s rokom | F3 | Svaki stupanj ima svrhu i povratnu informaciju, ne samo kontrolu |
| 277 | Vrata odobrenja teme prije pisanja, s razlogom odbijanja | F3 | Student ne piše tjednima na neodobrenoj temi |
| 278 | Paket izvora zadan uz zadatak, uz slobodne izvore po pravilu | F4 | Vidi se koji su izvori zadani, a koji studentovi |
| 279 | Autentičan zadatak za stvarnog naručitelja, s ograničenjima iz prakse | F4 | Naručitelj, rok i oblik proizvoda zapisani su u zadatku |
| 280 | Izbor teme iz ponuđenog skupa uz vlastitu temu po odobrenju | F3 | Izbor ne mijenja rubriku ni rok |
| 281 | Zadatak s konkurentnim rješenjima: obrana odabranog pristupa | F4 | Rubrika boduje obrazloženje izbora, ne jedan točan put |
| 282 | Osobni osvrt vezan na vlastiti proces, ocjenjuje se samo ako je ishod | F4 | Osvrt se ne traži kao dokaz autorstva |
| 283 | Uvjeti rada zapisani u zadatku: izvori, suradnja, AI razina, vrijeme | F2 | Student prije pisanja vidi što je dopušteno, istim riječima kao ocjenjivač |
| 284 | Opseg rada obrazložen ishodom, ne navikom, s rasponom | F3 | Prekoračenje opsega ima unaprijed objavljeno pravilo |
| 285 | Zadatak koji traži primjenu na novi slučaj, ne prepričavanje gradiva | F4 | Rubrika razlikuje primjenu od reprodukcije |
| 286 | Recenzija zadatka kolege prije objave, odvojena od recenzije rubrike | F4 | Recenzent provjerava jasnoću, opseg i uvjete, zapis uz zadatak |
| 287 | Pilot zadatka na maloj grupi ili prošlogodišnjem radu prije pune uporabe | F5 | Problemi zadatka vide se prije pravih ocjena |
| 288 | Arhiva zadataka s bilješkom što je radilo, za sljedeću godinu | F4 | Bilješka je vezana na verziju zadatka i rubrike |

### Krug 19, ocjenjivanje na razini programa, 289 do 304

Okvir: funkcija 99 mapira ishode zadacima kolegija, 111 prati ishode kroz program, 206 je kalendar nastavnika. Ovaj krug gleda cijeli studijski program: gomilanje rokova, ukupno opterećenje studenta, raznolikost oblika ocjenjivanja i napredovanje zahtjevnosti kroz godine. Smjernice za program razinu traže mapu ocjenjivanja programa i izbjegavanje gomilanja rokova. Ductura ovdje ne odlučuje o programu, pokazuje posljedice odluka kolegija jednih na druge.

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 289 | Mapa ocjenjivanja programa: zadaci, rokovi, težine i oblici po semestru | F4 | Program vidi sve zadatke jedne generacije na jednom prikazu |
| 290 | Upozorenje na gomilanje rokova iste generacije studenata | F3 | Tri roka u tjednu vide se prije objave, ne poslije |
| 291 | Ukupno opterećenje studenta po semestru prema ECTS bodovima | F4 | Zbroj opsega radova uspoređen je s opterećenjem kolegija |
| 292 | Raznolikost oblika ocjenjivanja kroz program, ne samo seminarski rad | F4 | Program vidi ponavlja li se isti oblik svugdje |
| 293 | Napredovanje zahtjevnosti rubrika od prve do završne godine | F4 | Ista vještina ima više razine kasnije, vidljivo u opisima |
| 294 | Integrativni zadatak koji spaja više kolegija, jedna rubrika više nastavnika | F5 | Svaki nastavnik boduje svoj kriterij, ocjena ima pravilo spajanja |
| 295 | Preklapanje sadržaja zadataka među kolegijima, upozorenje programu | F5 | Isti zadatak dvaput označen je za pregled, ne kao krivnja studenta |
| 296 | Vrijeme povratne informacije programa: dolazi li prije sljedećeg sličnog zadatka | F4 | Povratna informacija nakon sljedećeg roka označena je kao kasna za učenje |
| 297 | Broj ocjenjivanih zadataka po kolegiju prema pravilima fakulteta | F4 | Previše sitnih zadataka vidljivo je programu |
| 298 | Usklađivanje rokova s ispitnim rokovima i praznicima fakulteta | F3 | Rok u ispitnom tjednu traži potvrdu nastavnika |
| 299 | Prikaz ocjenjivanja izbornih kolegija u stvarnim kombinacijama studenata | F5 | Mapa ne skriva sukob koji imaju samo neki studenti |
| 300 | Godišnji pregled programa: što se mijenja u ocjenjivanju i zašto | F4 | Promjene su vezane na podatke i odluke, ne na dojmove |
| 301 | Studentov kalendar svih rokova iz Ductura kolegija na jednom mjestu | F3 | Student vidi svoje rokove bez otvaranja svakog kolegija |
| 302 | Procjena sati pisanja po zadatku iz opsega i vrste, kao savjet | F4 | Procjena je raspon s objašnjenjem, ne mjerenje studenta |
| 303 | Kapacitet ocjenjivanja programa u istom tjednu, svi kolegiji zajedno | F4 | Manjak ocjenjivača vidi se prije roka, funkcija 194 je za kolegij |
| 304 | Pravila programa o kasnoj predaji i ponovnoj predaji na jednom mjestu | F4 | Student ne traži pravilo po svakom kolegiju zasebno |

### Krug 20, uključivo ocjenjivanje po univerzalnom dizajnu, 305 do 320

Okvir: funkcija 80 pokriva prilagodbe za studente s invaliditetom, 89 pristupačnost ocjenjivanja, 216 pomoćnu tehnologiju. Ovaj krug radi unaprijed, za sve studente, po univerzalnom dizajnu učenja: više načina prikaza uputa, više načina izražavanja i uklanjanje prepreka prije nego student mora tražiti prilagodbu i otkrivati dijagnozu. Jednakost ovdje znači isti ishod i ista rubrika, ne isti oblik pod svaku cijenu.

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 305 | Upute zadatka u više oblika: tekst, zvuk, video s titlovima | F4 | Svi oblici nose iste uvjete, rokove i rubriku |
| 306 | Izbor oblika predaje jednakog ishoda: pisani, zvučni ili video rad | F5 | Oblici imaju istu rubriku i usporedivo opterećenje, funkcija 169 je prezentacija uz rad |
| 307 | Provjera ekvivalentnosti oblika predaje prije ponude studentima | F5 | Razlika u težini oblika zapisana je i uklonjena |
| 308 | Fleksibilan rok unutar prozora za sve, bez pojedinačnog zahtjeva | F4 | Prozor roka objavljen je unaprijed i jednak za sve |
| 309 | Rubrika u jednostavnom jeziku uz stručnu verziju, obje mjerodavne po pravilu | F4 | Jednostavna verzija ne mijenja kriterije ni bodove |
| 310 | Rječnik stručnih pojmova zadatka prije pisanja | F3 | Pojam iz uputa objašnjen je bez traženja izvan aplikacije |
| 311 | Primjer uputa s označenim ključnim dijelovima: rok, opseg, kriteriji | F3 | Student u minuti nalazi što, kada i po čemu se ocjenjuje |
| 312 | Povratna informacija u obliku koji student bira: tekst, zvuk ili razgovor | F4 | Izbor oblika ne mijenja sadržaj ni rok povratne informacije |
| 313 | Boja nikad jedini nositelj razine u rubrici i statistici | F3 | Razine se razlikuju i bez boje, oznakom i redoslijedom |
| 314 | Veličina slova i razmak opisa razina prilagodljivi studentu | F3 | Prilagodba prikaza ne mijenja tekst opisa |
| 315 | Zadatak bez nepotrebnog kulturnog ili jezičnog tereta izvan ishoda | F4 | Recenzija zadatka provjerava teret koji nije dio ishoda |
| 316 | Unaprijed planirana alternativa za grupni i usmeni oblik | F4 | Alternativa postoji prije zahtjeva, ne slaže se u žurbi |
| 317 | Tiha prostorija i oblik obrane na daljinu kao postavke obrane | F4 | Oblik obrane ne mijenja rubriku obrane |
| 318 | Provjera pristupačnosti predanog rada prije ocjenjivanja, savjet studentu | F4 | Nedostajući opis slike označen je studentu, ne kao kazna |
| 319 | Izjava o uključivosti zadatka: što je prilagođeno i kome se obratiti | F4 | Student zna put do prilagodbe bez otkrivanja dijagnoze nastavniku |
| 320 | Pregled prepreka ocjenjivanja s predstavnicima studenata | F5 | Prepreke i uklanjanja zapisani su uz program, funkcija 300 je godišnji pregled |


### Krug 21, pismenost ocjenjivanja i primanje povratne informacije, 321 do 336

Okvir: krug 8 nosi povratnu informaciju u sljedeći rad i portfelj. Ovaj krug uči studenta prosuđivati vlastiti rad prije ocjene. Istraživanja pokazuju da rad s oglednim primjerima različitih razina i povratna informacija prije ocjene pomažu studentu razumjeti standard, dok ocjena prikazana odmah često zatvara čitanje komentara. Funkcije ovdje ne skrivaju ocjenu trajno i ne uvjetuju pravo studenta na ocjenu, rok objave ostaje po pravilima fakulteta.

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 321 | Student boduje ogledne radove po rubrici prije vlastitog pisanja | F3 | Vježba je bez ocjene i pokazuje razlike razina, funkcija 38 je ogledni rad |
| 322 | Usporedba studentova bodovanja oglednog rada s nastavnikovim, uz obrazloženje | F3 | Razlika se objašnjava opisom razine, ne autoritetom |
| 323 | Povratna informacija prije ocjene, ocjena se otvara nakon zadanog vremena | F4 | Odgoda je objavljena unaprijed i ne krši rok fakulteta |
| 324 | Studentov sažetak povratne informacije vlastitim riječima prije otvaranja ocjene | F4 | Sažetak je za učenje, ocjena se ne uvjetuje njegovom kvalitetom |
| 325 | Predviđanje vlastite razine po kriteriju uz sigurnost u procjenu | F3 | Predviđanje se uspoređuje s ocjenom za kalibraciju, funkcija 37 je razlika samoprocjene |
| 326 | Pitanja studentu uz kriterij: što bi rad podiglo za jednu razinu | F3 | Pitanje vodi reviziju, ne daje bodove |
| 327 | Vježba razlikovanja kriterija: isti odlomak, dva kriterija, dvije razine | F4 | Student vidi da jak sadržaj i slab jezik mogu stajati zajedno |
| 328 | Rječnik povratne informacije: što znače česti komentari nastavnika | F3 | Komentar iz banke ima objašnjenje i primjer popravka |
| 329 | Student označava komentar koji ne razumije i traži primjer | F2 | Zahtjev dolazi nastavniku bez mijenjanja ocjene, funkcija 115 je odgovor na povratnu informaciju |
| 330 | Sat ocjenjivanja u nastavi: razred boduje anoniman odlomak i raspravlja | F4 | Odlomak ima pravnu osnovu uporabe, funkcija 255 je pristanak za primjer |
| 331 | Provjera razumijevanja zadatka prije pisanja, kratka i bez ocjene | F3 | Nerazumijevanje se vidi dok se još može ispraviti |
| 332 | Studentova bilješka o strategiji pisanja prije nacrta | F4 | Bilješka pomaže povratnoj informaciji, ne boduje se bez ishoda |
| 333 | Usporedba prvog dojma i ocjene nakon čitanja komentara | F5 | Podatak je studentov, služi učenju, ne izvještaju o studentu |
| 334 | Vodič za primanje kritike i plan sljedećeg koraka, na hrvatskom | F3 | Vodič je uz ocjenu, ne kao opća poruka |
| 335 | Student bira hoće li ocjenu vidjeti odmah ili nakon komentara, gdje pravila dopuštaju | F5 | Izbor ne odgađa službeni upis ocjene |
| 336 | Mjerenje pismenosti ocjenjivanja generacije, skupno i bez imena | F5 | Rezultat poboljšava nastavu, ne rangira studente |

### Krug 22, izvori i informacijska pismenost u rubrici, 337 do 352

Okvir: funkcija 52 boduje izvore i citiranje, 61 podudaranje s izvorom, 62 izmišljene citate, 175 pregled literature. Ovaj krug razrađuje kako student dolazi do izvora i procjenjuje ga: bočno čitanje, povučeni radovi, predatorski časopisi, podaci i slike. Nalaz provjere uvijek je znak za pregled i učenje, ne presuda o studentu. Isti standard vrijedi za izvor nađen uz AI i bez njega, funkcija 212.

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 337 | Zapis strategije pretraživanja: baze, pojmovi, datum, uz kriterij izvora | F3 | Strategija se vidi uz rad, funkcija 175 je rubrika pregleda literature |
| 338 | Bočna provjera izvora: što drugi kažu o autoru i izdavaču | F4 | Student bilježi provjeru, sustav ne ocjenjuje izvor sam |
| 339 | Provjera povučenog ili ispravljenog rada prije citiranja | F3 | Povučeni rad označen je za pregled s razlogom, ne kao krivnja |
| 340 | Upozorenje na mogući predatorski časopis, uz provjeru knjižnice | F4 | Upozorenje navodi znakove i put provjere, ne zabranjuje izvor |
| 341 | Razlikovanje vrste izvora u rubrici: znanstveni, stručni, novinski, podatkovni | F3 | Vrsta izvora vidljiva je uz svaki zapis literature |
| 342 | Primarni i sekundarni izvor označeni, kriterij traži primarni gdje treba | F4 | Zamjena primarnog sekundarnim vidljiva je ocjenjivaču |
| 343 | Citiranje podataka, slika i tablica s pravima uporabe | F4 | Slika bez izvora i prava označena je prije predaje |
| 344 | Provjera tvrdnje do izvornog izvora, ne do sažetka ili pregleda | F4 | Lanac citiranja vidi se uz tvrdnju |
| 345 | Sukob interesa i financiranje izvora kao dio procjene | F5 | Podatak se bilježi kad je dostupan, odsutnost nije kazna |
| 346 | Starost izvora prema području, pravilo kolegija, ne opća zabrana | F3 | Stari izvor u brzom području označen je s razlogom |
| 347 | Hrvatski izvori i Hrčak u pretraživanju uz međunarodne baze | F3 | Student nalazi hrvatsku literaturu bez napuštanja zadatka |
| 348 | Ocjena kvalitete izvora studentovim obrazloženjem, ne oznakom sustava | F4 | Obrazloženje se boduje, oznaka sustava ne postoji kao ocjena |
| 349 | Upravljanje literaturom: uvoz, duplikati i stil citiranja u jednom zapisu | F3 | Duplikat se spaja bez gubitka citata u tekstu |
| 350 | Provjera poveznice i trajnog identifikatora izvora prije predaje | F3 | Mrtva poveznica označena je studentu, rad se ne blokira tiho |
| 351 | Vlastiti raniji rad kao izvor, pravilo samocitiranja kolegija | F4 | Ponovna uporaba vlastitog teksta ima objavljeno pravilo |
| 352 | Otvoreni podaci i kod uz rad, pohrana i identifikator po dogovoru | F5 | Podaci se dijele samo uz pravnu i etičku osnovu |

### Krug 23, timski proces u grupnom radu, 353 do 368

Okvir: funkcije 73 do 75 pokrivaju grupnu ocjenu, karticu doprinosa i procjenu članova. Ovaj krug radi prije i tijekom grupnog rada: dogovor tima, uloge, sastanci i sukob. Cilj je da problem u timu izađe dok se može riješiti, a ne tek u žalbi na ocjenu. Ništa ovdje ne računa pojedinačnu ocjenu iz znakova, izmjena ili vremena u aplikaciji, to ostaje zabranjeno.

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 353 | Dogovor tima na početku: cilj, komunikacija, rokovi i što ako netko kasni | F3 | Dogovor vide svi članovi i nastavnik po pravilu zadatka |
| 354 | Uloge u timu s vlasnikom i zamjenom, rotacija uloga po fazama | F3 | Uloga ima zadatak, ne samo naziv |
| 355 | Plan zadataka tima vezan na kriterije rubrike | F3 | Svaki kriterij ima vlasnika i rok unutar tima |
| 356 | Zapis sastanka tima: odluke i sljedeći koraci, kratko | F4 | Zapis je dokaz procesa, ne nadzor razgovora |
| 357 | Provjera napretka tima na sredini, samoprocjena bez ocjene | F3 | Tim vidi kašnjenje dok ga može nadoknaditi |
| 358 | Prijava problema u timu nastavniku, povjerljivo i rano | F3 | Prijava ne mijenja ocjenu sama, otvara razgovor |
| 359 | Posredovanje nastavnika u sukobu tima sa zapisom dogovora | F4 | Dogovor i promjene uloga zapisani su uz rad |
| 360 | Preraspodjela zadataka kad član odustane ili oboli, bez osjetljivih detalja | F3 | Tim nastavlja rad, razlog se ne otkriva ostalima |
| 361 | Kriterij suradnje u rubrici samo kad je suradnja ishod kolegija | F4 | Suradnja se ne boduje u svakom grupnom radu po navici |
| 362 | Pojedinačni dio unutar grupnog rada označen autorom, uz zajednički dio | F3 | Ocjenjivač vidi što je čije bez računanja znakova |
| 363 | Pregled tuđeg dijela unutar tima prije predaje, s komentarima | F4 | Svaki dio pregledao je drugi član, zapis uz rad |
| 364 | Izjava o doprinosu svakog člana vlastitim riječima | F3 | Izjava se uspoređuje s evidencijom, razlika traži razgovor |
| 365 | Tim bez člana koji ne sudjeluje: postupak i rok po pravilima fakulteta | F4 | Isključenje nije tiha odluka tima ni sustava |
| 366 | Veličina tima i sastav prema zadatku, s razlogom nastavnika | F4 | Tim prevelik za zadatak označen je prije početka |
| 367 | Refleksija tima nakon predaje, za sljedeći grupni rad | F4 | Refleksija se ocjenjuje samo ako je dio zadatka |
| 368 | Pristupačnost timskog rada: asinkroni rad i oblik sastanaka | F4 | Član koji ne može na sastanak ima jednak put doprinosa |

### Krug 24, postavljanje standarda i napredno mjerenje, 369 do 384

Okvir: krug 10 mjeri pouzdanost i pristranost nakon ocjenjivanja. Ovaj krug postavlja prag prolaza prije ocjenjivanja, postupkom koji se može obraniti: opis graničnog studenta, Angoff procjene po kriteriju, granična skupina i usklađivanje među godinama. Fiksni postotak sam po sebi nije standard. Svi modeli ovdje savjetuju povjerenstvo ili nastavnika. Nijedan ne mijenja ocjenu studenta sam i nijedan ne rangira studente.

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 369 | Opis graničnog studenta koji jedva prolazi, prije ocjenjivanja | F4 | Opis je zapisan i vezan na rubriku i ishod |
| 370 | Angoff procjena po kriteriju: što granični student postiže | F5 | Procjene više ocjenjivača zbrajaju se u prijedlog praga |
| 371 | Drugi krug procjena nakon rasprave o razlikama | F5 | Razlike se raspravljaju, prva procjena ostaje u zapisu |
| 372 | Prikaz posljedice praga na prošlogodišnjoj raspodjeli, bez imena | F5 | Povjerenstvo vidi učinak praga prije odluke |
| 373 | Metoda granične skupine: ocjenjivači označavaju granične radove bez bodova | F5 | Prag se računa iz graničnih radova, uz veličinu uzorka |
| 374 | Hofstee granice: najniži i najviši prihvatljiv prag i udio neprolaza | F5 | Granice postavlja fakultet, sustav samo računa sjecište |
| 375 | Odluka povjerenstva o pragu odvojena od prijedloga modela | F4 | Odluka, članovi i datum zapisani su, funkcija 183 je zapisnik povjerenstva |
| 376 | Usklađivanje standarda među godinama sidrenim radovima | F5 | Isti sidreni rad boduje se svake godine, funkcija 148 je biblioteka sidrenih radova |
| 377 | Usklađivanje među varijantama zadatka različite težine | F5 | Varijante iz funkcije 275 imaju provjerenu usporedivost praga |
| 378 | Teorija generalizabilnosti: koliko ocjenjivača i zadataka treba za pouzdanu odluku | F5 | Izvještaj kaže što dodati za pouzdanost, ne mijenja ocjene |
| 379 | Model s više faseta: student, kriterij, ocjenjivač i zadatak u jednoj analizi | F5 | Analiza traži dovoljan uzorak i stručno tumačenje, bez automatske korekcije |
| 380 | Funkcioniranje razina ljestvice: koriste li se sve razine kako je zamišljeno | F4 | Razina koju nitko ne bira ili svi biraju označena je za pregled |
| 381 | Pogreška mjerenja uz svaku granicu ocjene, ne samo prolaz | F5 | Granični rad ide na drugo čitanje po pravilu, funkcija 154 je nesigurnost uz granicu |
| 382 | Provjera standarda nakon žalbi: koliko je žalbi promijenilo ocjenu i zašto | F4 | Uzorak žalbi vodi ispravku rubrike ili praga, skupno |
| 383 | Dokumentacija standarda za akreditaciju: metoda, panel, odluka | F4 | Paket iz funkcije 105 dobiva zapis postavljanja standarda |
| 384 | Zabranjena uporaba modela: bez normiranja na krivulju i bez kvote prolaza | F4 | Sustav ne nudi krivulju ni kvotu kao postavku |


### Krug 25, okviri vještina i strukovni standardi, 385 do 400

Okvir: funkcija 98 veže ishod na HKO, 232 je mikrovjerodajnica. Ovaj krug dodaje europske okvire vještina i strukovne standarde koje poslodavci i akreditacije traže izvan kolegija: DigComp, GreenComp, EntreComp, LifeComp, ESCO i standarde struke. Veza kriterija na okvir ne stvara novu ocjenu i ne izdaje vjerodajnicu sama. Izdavatelj ostaje fakultet.

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 385 | Kriterij povezan s DigComp kompetencijom i razinom | F4 | Veza ima verziju okvira i datum provjere |
| 386 | Kriterij povezan s GreenComp, EntreComp ili LifeComp gdje je ishod | F5 | Okvir se ne lijepi na zadatak bez ishoda |
| 387 | ESCO vještina uz ishod, za prikaz poslodavcu uz pristanak | F5 | Student bira prikaz, funkcija 128 je izvoz portfelja |
| 388 | Strukovni standard uz rubriku: inženjerstvo, zdravstvo, učiteljstvo i druge struke | F5 | Standard ima izdavatelja, verziju i vezu na kriterij |
| 389 | Provjera dvostrukog brojanja iste vještine kroz više okvira | F5 | Jedan dokaz ne glumi tri različite kompetencije |
| 390 | Razina vještine iz dokaza više radova, potvrđuje nastavnik | F5 | Razina se ne računa iz jednog rada sama |
| 391 | Jaz vještina generacije prema okviru, skupni prikaz programu | F5 | Prikaz služi programu, ne imenuje studente |
| 392 | Prijedlog zadatka koji pokriva nepokrivenu kompetenciju okvira | F5 | Prijedlog je savjet programu, ne automatski zadatak |
| 393 | Europass prikaz vještina iz ocjenjenih radova uz pristanak | F5 | Podaci izlaze samo uz odabir studenta |
| 394 | Ažuriranje okvira: nova verzija DigCompa i utjecaj na veze | F4 | Stara ocjena ostaje vezana na staru verziju okvira |
| 395 | Hrvatski prijevod naziva kompetencija uz izvorni naziv | F4 | Prijevod je provjeren, izvorni naziv ostaje vidljiv |
| 396 | Vještina suradnje, komunikacije i kritičkog mišljenja s vidljivim dokazom | F4 | Vještina se boduje samo iz dokaza u radu, ne iz dojma |
| 397 | Digitalna i AI pismenost kao ishod, odvojena od uporabe AI alata | F4 | Ocjenjuje se razumijevanje i provjera, funkcija 210 je kriterij kritičke provjere |
| 398 | Poduzetnička i projektna vještina iz autentičnog zadatka | F5 | Dokaz je proizvod i odluke, funkcija 279 je zadatak za naručitelja |
| 399 | Izvještaj poslodavcu o vještinama generacije, anonimiziran | F5 | Mala skupina se ne prikazuje, funkcija 250 je anonimizacija |
| 400 | Odbijanje veze na okvir bez dokaza: kriterij bez dokaza ne nosi vještinu | F4 | Veza bez dokaza u radu označena je i ne izvozi se |

### Krug 26, interoperabilnost izvan LTI-ja i CASE-a, 401 do 416

Okvir: funkcija 87 je LTI veza s Merlinom, 88 ISVU uz ugovor, 234 CASE, 235 otvoreni izvoz rubrike. Ovaj krug dodaje standarde koji rješavaju druge slojeve razmjene: popisi studenata i ocjene, zadaci i rezultati, događaji učenja i europske vjerodajnice. Svaki standard traži partnera koji ga stvarno podržava. Podrška se ne obećava prije testa s tim partnerom i ne zamjenjuje ugovor s fakultetom.

| Broj | Funkcija | Faza | Uvjet gotovo |
|---|---|---|---|
| 401 | OneRoster razmjena popisa, kolegija i ocjena sa sustavom fakulteta | F5 | Razmjena prolazi test s partnerom, ne samo oblik datoteke |
| 402 | QTI izvoz zadatka i rezultata gdje partner to traži | F5 | Rubrika i bodovi prežive izvoz bez gubitka kriterija |
| 403 | Caliper događaji ocjenjivanja za analitiku fakulteta uz pravnu osnovu | F5 | Događaji ne nose sadržaj rada ni ocjenu bez osnove |
| 404 | xAPI izjave o predaji i povratnoj informaciji u skladište učenja fakulteta | F5 | Izjava ima glagol i objekt po standardu, student zna što se šalje |
| 405 | Open Badges 3.0 vjerodajnica iz mikrovjerodajnice fakulteta | F5 | Izdavatelj je fakultet, funkcija 232 ostaje temelj |
| 406 | Europska digitalna vjerodajnica za učenje, EDC, po dogovoru | F5 | Fakultet odobrava sadržaj i izdavanje |
| 407 | Erasmus Without Paper podaci o ocjeni za mobilnost uz dogovor ustanova | F5 | Podaci idu samo za studenta na razmjeni, funkcija 238 je ocjenjivanje na razmjeni |
| 408 | ELMO oblik prijepisa ocjena za priznavanje | F5 | Prijepis iz funkcije 229 izlazi u obliku koji druga ustanova čita |
| 409 | API za rubrike i ocjene s ovlastima po ulozi i dnevnikom | F4 | API ne zaobilazi ovlasti sučelja, funkcija 253 su testovi ovlasti |
| 410 | Webhook obavijesti sustavu fakulteta: predaja, objava, žalba | F4 | Obavijest ne nosi ocjenu u tijelu bez zaštite |
| 411 | Uvoz kolegija i grupa iz Merlina u paketu, s provjerom prije primjene | F4 | Uvoz pokazuje promjene prije primjene, ništa se ne prepisuje tiho |
| 412 | Sinkronizacija rokova s kalendarom fakulteta i studenta | F4 | Rok iz funkcije 301 izlazi u kalendar bez dvostrukog unosa |
| 413 | Jedinstveni identifikatori ishoda, kriterija i rubrike kroz sustave | F4 | Isti kriterij ima isti identifikator u izvozu i uvozu |
| 414 | Provjera sukladnosti standarda testnim paketom prije prodaje veze | F5 | Tvrdnja o standardu ima test, verziju i datum |
| 415 | Dnevnik razmjene podataka s vanjskim sustavom, vidljiv fakultetu | F4 | Fakultet vidi što je poslano, kome i kada |
| 416 | Gašenje veze i povrat podataka fakultetu bez zaključavanja | F4 | Izlaz iz funkcije 248 radi i za podatke poslane vanjskim sustavima |

## 18. Faze za funkcije 257 do 416

Pilot jezgra se ne širi. F0 i F1 ostaju 36 funkcija, rubrika na stagingu prva, AI bodovi ne ulaze u pilot. Novi krugovi ulaze tek kad zatvoren tok ocjene radi na pravom kolegiju.

- F2, ožujak do travnja 2027., tijekom pilota, samo dvije male zaštite: 283, 329. Razlog: uvjeti rada zapisani u zadatku i studentov zahtjev za primjer komentara ne opterećuju prvo ocjenjivanje, a sprječavaju nesporazum o dopuštenom.
- F3, svibanj do lipnja 2027., kraj pilota: jezik opisa razina, stupnjevane predaje i vrata teme, gomilanje rokova, jednostavan jezik i rječnik, bodovanje oglednih radova, provjera povučenih radova i hrvatski izvori, dogovor tima i provjera na sredini. Razlog: prave ocjene i pravi rokovi pokazuju gdje zadatak i rubrika pucaju.
- F4, nakon pilota, jesen 2027.: mapa programa, uključivi oblici uputa i povratne informacije, povratna informacija prije ocjene, bočna provjera izvora, posredovanje u timu, opis graničnog studenta i odluka povjerenstva, DigComp veza, API i uvoz kolegija. Razlog: uvjet prodaje cijelom fakultetu i programu, ne uvjet pilota.
- F5, 2028. i kasnije: izbor oblika predaje, integrativni zadatak više kolegija, Angoff i modeli s više faseta, ESCO i strukovni standardi, OneRoster, QTI, Caliper, xAPI, EDC i Erasmus Without Paper. Razlog: svaka traži partnera, ugovor, stručno tumačenje ili dokaz s više kolegija.

Broj novih funkcija po fazi: F2 2, F3 43, F4 74, F5 41. Ukupno novih 160. S ranijih 256 ukupno je 416 funkcija u 26 krugova: F0 13, F1 23, F2 40, F3 109, F4 157, F5 74.

Redoslijed unutar F3 do F5 ne znači da se sve radi. Fakultet s gomilanjem rokova pomiče krug 19 naprijed. Fakultet koji traži uključivo ocjenjivanje pomiče krug 20. Bez takvog zahtjeva prvo idu funkcije koje sprječavaju nesporazum o zadatku i rubrici, jer to odlučuje žalbe i povjerenje u ocjenu.

## 19. Zašto istraživanje staje ovdje, drugi put

Nakon kruga 26 napravljen je pokušaj kruga 27. Kandidati su provjereni prema brojevima 1 do 416.

- Video povratna informacija i snimka zaslona uz komentar bliske su glasovnoj povratnoj informaciji 24 i obliku povratne informacije 312. Samostalan krug od toga preimenovao bi modalitet, ne otvorio područje.
- Otvorena objava studentskih radova i studentski časopis izvan su ocjenjivanja: to je izdavaštvo, s vlastitim pravima i recenzijom. Portfelj 117 i izvoz 128 pokrivaju dio koji pripada ocjenjivanju.
- Knjižnica i centar za pisanje kao uloge podrške bliski su resursu uz kriterij 122, konzultacijama 123 i provjeri predatorskog časopisa 340. Uloga bez novog toka ocjenjivanja nije nova funkcija rubrike.
- Predviđanje neprolaza, rangiranje, bedževi za bodove, AI postotak i presuda ostaju zabranjene granice iz odjeljka 9, ne funkcije.
- Nadzor ispita, upis, stipendije i ocjenjivanje nastavnika izvan su opsega pisanog rada u Ducturi.

Zato istraživanje staje na 416 funkcija u 26 krugova. Razlog nije tvrdnja da više ništa ne postoji. Razlog je zasićenje i u širem opsegu: sljedeći kandidati bili su modaliteti postojećih funkcija, drugo područje proizvoda ili zabranjene granice. Daljnje dodavanje traži novi dokaz s pilota ili odluku Daniela o širenju opsega, ne još jedan krug preimenovanja.

## 20. Izvori za drugo proširenje

Javni izvori provjereni 2026-12-24 za krugove 17 do 26. Izvori podupiru postojanje modela i okvira. Ne dokazuju da je funkcija nova na tržištu i ne dokazuju da radi u Ductura kodu.

- Jezik i pogreške rubrike: https://blog.aolia.ai/p/from-the-field-the-rubric-behind i https://evalix.net/en/blog/rubrics-essay-scoring i https://files.eric.ed.gov/fulltext/EJ1038103.pdf
- Dizajn zadatka, autentičnost i integritet bez detekcije: https://staff.flinders.edu.au/learning-teaching/good-practice-guides/good-practice-guide---designing-assessment-for-artificial-intell i https://www.frontiersin.org/journals/artificial-intelligence/articles/10.3389/frai.2026.1841682/full
- Mapa ocjenjivanja programa i gomilanje rokova: https://thinks-qm.github.io/ADA_QMUL_Version.html i https://cms9-prod-ce.rdg.ac.uk/cqsd/-/media/project/functions/cqsd/documents/ade/tandl-resources/prp-assessment-volume-and-distribution.pdf?la=en&hash=6F2E1BCC1458B0C9C556818997029EFB i https://ojs.cumbria.ac.uk/index.php/prhe/article/download/760/794
- Univerzalni dizajn u ocjenjivanju: https://www.hvl.no/contentassets/7f50f609d384474a8f5ae86ea87f48c4/guide-to-universal-design-for-learning-in-assessment.pdf i https://melbourne-cshe.unimelb.edu.au/resources/topics/designing-for-learning/specific-help/designing-more-inclusive-assessment
- Ogledni radovi, pismenost ocjenjivanja i povratna informacija prije ocjene: https://repository.nie.edu.sg/server/api/core/bitstreams/b8921eca-73db-4022-9e70-95b7557e2bc2/content i https://teachingexcellence.leeds.ac.uk/profiles/jiani-liu-learning-advisor/ i https://www.qaa.ac.uk/membership/benefits-of-qaa-membership/collaborative-enhancement-projects/innovative-and-evolving-quality-processes/flexible-pathways-and-effective-transitions-in-college-based-he2/collaborative-approaches-to-assessment-feedback-in-college-based-higher-education
- Bočno čitanje, povučeni radovi i predatorski časopisi: https://www.enago.com/articles/how-to-find-the-right-literature-a-structured-workflow-for-critical-reading-and-verification/ i https://library.fvtc.edu/Evaluate/LateralResearch
- Timski dogovor, uloge i sukob: https://university.link/university-group-projects-roles-meeting-templates-conflict-resolution
- Postavljanje standarda, Angoff i granična skupina: https://www.abdn.ac.uk/medical/assessment-central/medicine/written-examinations/standard-setting i https://www.barstandardsboard.org.uk/asset/514638A6%2D383C%2D40B2%2D8FC2DD8B2FE83585/
- Generalizabilnost i model s više faseta: https://pmc.ncbi.nlm.nih.gov/articles/PMC10552733/ i https://link.springer.com/article/10.1007/s41237-021-00144-w
- DigComp, ESCO i europske vjerodajnice: https://joint-research-centre.ec.europa.eu/scientific-activities/key-competences-lifelong-learning/digital-competence-framework-digcomp/digcomp-30-resources/questions-and-answers-digcomp_en i https://europass.europa.eu/en/how-issue-european-digital-credentials-learning
- Interoperabilnost, OneRoster, QTI, Caliper i xAPI: https://schooldataleadership.org/data/through-the-data/data-standards-definitions-and-identifiers/education-data-standards i https://allinonelms.com/guides/elearning-standards

Odluke za Daniela iz odjeljka 11 ostaju. Drugo proširenje dodaje jednu odluku: koji krug od 17 do 26 prvi ulazi nakon pilota, prema zahtjevu prvog fakulteta, a ne svi odjednom.
