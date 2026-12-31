# Sigurnost i GDPR za Ducturu: istraživanje i plan, 24.12.2026.

Status: istraživački dokument, nije pravni savjet i nije tvrdnja za fakultet. Prošireno 24.12.2026. u pet dodatnih krugova bez ponavljanja, SIG-41 do SIG-90, a zatim u drugom proširenju istog dana u još pet krugova s novim lećama, SIG-91 do SIG-140, ukupno 140 funkcija. Prvo zaustavljanje na 90 obrazloženo je u točki 12.6 i nadvladano novim lećama: platforma i okruženja, životni ciklus identiteta, Nastava i analitika, AI i korpus u dubinu te izvedba DPIA, pen testa i ugovora. Novo pravilo zaustavljanja je u točki 12.13. Konačnu provjeru rade odvjetnik i službenik za zaštitu podataka fakulteta. Svaka tvrdnja ima status: radi (dokazano), djelomično (dio postoji, bez dokaza za cijelu tvrdnju), plan (specifikacija postoji), nije (ne smije se obećati), za provjeru (treba test, izvor ili odluku).

Temelj stanja: `funkcije/pregled-implementacije-2026-12-23.md` (sigurnost i privatnost 43 posto, 7 stavki), `funkcije/dijelovi-kako-funkcionira/03-sigurnost-privatnost.md` (specifikacija od 17.12.), `pravno/gdpr-dpia-nacrt.md`, `pravno/dokumentacija-za-fakultet.md`, `pravno/klasifikacija-eu-akt-o-ui-ju.md`, `funkcije/plan-do-kraja-2026-12-23.md` (faza 2, sigurnost i pravno, veljača do travnja 2027.), `funkcije/zahtjev-dvostruka-verifikacija.md`, prototipovi provjere sličnosti i zaštite od automatizacije, plan logova procesa rada od 24.12.

## 0. Sažetak u šest rečenica

1. Specifikacija je dobra i detaljna, dokaz u stvarnom sustavu uglavnom nedostaje: GDPR, DPIA, ugovori, čuvanje i brisanje s testom, pen test i backup s testom povratka stoje kao "nije napravljeno" u pregledu od 23.12.
2. DPIA za Ducturu treba raditi kao da je obvezna, iako čista evidencija nastanka rada vjerojatno ne pada izravno u čl. 35. st. 3. GDPR-a ni na AZOP-ov popis od 13 vrsta obrada: studenti su ranjiva skupina u odnosu ovisnosti, obrada je sustavno praćenje procesa pisanja, a ritam tipkanja, otisci sličnosti i AI razine dodaju kriterije visokog rizika.
3. Najveći praktični rizici nisu hakiranje nego: tuđi pristup kroz ovlasti i izvoz, evidencija upotrijebljena kao jedini dokaz protiv studenta, predugo čuvanje verzija i otisaka, tekst koji ode vanjskom AI pružatelju i podizvršitelji čije mjesto obrade nitko nije provjerio (Supabase regija projekta, Vercel regija funkcija, dnevnici, podrška izvan EU).
4. Prije prvih pravih studentskih podataka moraju postojati: d.o.o. i DPA prema čl. 28., dovršena DPIA s mišljenjem službenika fakulteta, popis podizvršitelja s EU mjestom obrade, testovi tuđeg pristupa u CI, test brisanja, test izvoza, test povratka kopije i pen test s popravljenim kritičnim i visokim nalazima.
5. Sigurnost je i prodajni argument: student vidi isti prikaz evidencije kao nastavnik i dnevnik pristupa vlastitom radu, radovi se ne koriste za treniranje, nema AI postotka ni presude, podaci u EU, brisanje se dokazuje testom. Turnitin drži ISO 27001 i SOC 2 Type II i EU hosting kao opciju, ali radove u standardnom repozitoriju čuva neograničeno i deidentificirani tekst može trenirati klasifikator detekcije. Tu je Ducturina razlika, ako je dokaže.

6. Proširenje od SIG-41 do SIG-90 dodaje napadnu površinu datoteka, uvoza i API-ja, inženjerstvo privatnosti, rad ljudi i otpornost, integritet dokaza i pošten postupak te upravljanje u nabavi i rastu. Nijedna nova stavka ne mijenja glavni zaključak: DPIA raditi kao da je obvezna, regije Supabase i Vercel provjeriti odmah, pen test prije plaćenog ugovora s proračunom (iznos je u privatnoj mapi cijene).
7. Drugo proširenje, SIG-91 do SIG-140, nalazi tri stvari koje mijenjaju redoslijed, ne zaključak. Prvo, AAI@EduHr shema među obaveznim atributima kod davatelja identiteta navodi i hrEduPersonOIB, pa rečenica "OIB se ne prikuplja" vrijedi tek ako Ductura izričito ne traži taj atribut, odbacuje ga ako stigne i nikad ga ne zapisuje ni u dnevnik, SIG-101. Drugo, DPIA se mora krenuti raditi u siječnju, ne u travnju: ako preostali rizik ostane visok, prethodno savjetovanje s AZOP-om prema čl. 36. traje do 8 tjedana, uz produljenje još 6, i obrada s pravim podacima za to vrijeme ne kreće, SIG-132. Treće, pen test prije plaćenog ugovora znači ugovornu vratašca: plaćeni pilot s pravim studentskim podacima ne potpisuje se, a ako se okvir potpiše ranije, pravi podaci ne ulaze dok kritični i visoki nalazi nisu popravljeni i ponovno testirani, SIG-134 do SIG-136.

## 1. Stanje danas, pošteno

### 1.1 Što postoji

| Stavka | Status | Izvor |
|---|---|---|
| Secret scan, dependency review, osv scan, production guard u CI | radi | pregled 23.12. |
| Vremenska crta verzija i reprodukcija 7.2 | radi | pregled 23.12., verzije 50 posto |
| TOTP dvostruka verifikacija u kodu | djelomično, staging neprovjeren | pregled 23.12. |
| Ovlasti i RLS, neovisni pregled kritičnih ovlasti | djelomično | pregled 23.12. |
| Evidence chain i potpisana potvrda predaje | djelomično | pregled 23.12. |
| Dnevnik pristupa vidljiv studentu | djelomično, zapis na stagingu nedostupan 18.12. | pregled 23.12. |
| Zaštita od automatizacije, Lab krug 25, 228/228 testova | djelomično, izvan produkcije | pregled 23.12. |
| Provjera sličnosti, prototip s rokovima čuvanja, brisanjem i revizijom otisaka | djelomično, izvan produkcije | prototip docs/07, pregled 23.12. |
| Specifikacija sigurnosti: uloge, matrica ovlasti, testovi tuđeg pristupa, hash lanac, ključ po fakultetu, kopije, brisanje, incident, politike, scenariji rizika, prihvatni kriteriji | plan, detaljan | dijelovi-kako-funkcionira/03, 17.12. |
| Nacrt DPIA, nacrt dokumentacije za fakultet, nacrt klasifikacije po EU aktu o UI-ju | plan, nacrti od 13.12. | pravno/ |
| Zahtjev: 2FA za administratore i vlasnički pristup, dodatna potvrda nastavnika za izvoz evidencije, promjenu ocjene i brisanje, studenti samo AAI@EduHr | odobreno 14.12., provedba za provjeru | zahtjev-dvostruka-verifikacija.md |

### 1.2 Što ne postoji ili nije dokazano

- GDPR, DPIA, ugovori, čuvanje i brisanje s testom: nije napravljeno (pregled 23.12.).
- Pen test i backup s testom povratka: nije napravljeno (pregled 23.12.).
- Produkcijska AAI@EduHr integracija i veza AAI računa prema fakultetu: nije napravljeno, staging koristi demo identitet, bez dogovora o integraciji. Prijava, AAI i ISVU su najslabije područje, 17 posto.
- Javna stranica privatnosti: 404 na provjeri 18.12. i 23.12.
- Popis podizvršitelja i mjesta obrade: nedostaje, mora se dovršiti prije ponude (nacrt DPIA, točka 9).
- Regija Supabase projekta i regija Vercel funkcija: za provjeru. U dokumentima stoji "podaci u EU" kao namjera i plan, ne kao provjerena postavka. Supabase regija projekta ne može se promijeniti nakon odabira, selidba znači novi projekt i migraciju, pa se ovo provjerava odmah, ne prije pilota.
- Ključ po fakultetu: specifikacija, nije dokazano gotovo.
- DPA, uvjeti korištenja, politika privatnosti, ugovor s fakultetom: ne postoje u konačnoj verziji, pravni papiri nisu spremni za potpis.
- Tvrtka ne postoji: d.o.o. se osniva tek nakon HZZ prijave, pa se ugovor koji pretpostavlja tvrtku ne potpisuje prije toga. Rad u siječnju smije biti samo priprema bez pravih studentskih podataka.

### 1.3 Što se smije i ne smije reći fakultetu

Smije: evidencija nastanka rada, ne presuda; podaci se planiraju držati u EU; radovi se ne koriste za treniranje, kao ugovorna obveza i tehnička postavka; AAI@EduHr i ISVU nisu odobreni ni gotovi; pilot ljetni semestar 2027.

Ne smije: "GDPR usklađeno", "siguran sustav", "AI Act usklađeno" kao gotova činjenica; AAI ili ISVU odobren; pen test odrađen; rokovi podrške i dostupnosti koji nisu u ugovoru. Popis je već zapisan u specifikaciji, točke 0.1 i 0.2, i vrijedi dok se stavke ne dokažu testom.

## 2. Koji se podaci obrađuju i zašto su osjetljivi

Studentski rad nije običan dokument. Tekst, verzije i evidencija nastanka zajedno otkrivaju više od konačnog rada: nedovršene misli, pogreške, vrijeme rada noću, pauze, zalijepljene dijelove, komentare mentora, ocjenu. Student u tekst može upisati posebne kategorije podataka o sebi ili drugima (zdravlje, uvjerenja, obiteljske prilike), iako ih sustav ne traži. Zato se tekst štiti kao osjetljiv sadržaj, a pristup se daje najužem krugu: student, dodijeljeni nastavnik i mentor, nitko drugi po zadanoj postavci, ni administrator fakulteta ni Ductura podrška ni owner.

Kategorije iz nacrta DPIA, dopunjene funkcijama koje su od tada odlučene:

1. Identitet: ime, prezime, institucionalna e-pošta i identifikator iz AAI prijave, fakultet, uloga. OIB se ne prikuplja, osim ako integracija izričito traži, za provjeru prije ISVU.
2. Rad: tekst, sve verzije, privici, formule i crteži kad dođu, komentari studenta, mentora i nastavnika.
3. Evidencija nastanka: vrijeme pisanja, spremanja i predaje, događaji sesije sažeti u intervale, zalijepljeni blokovi, uvezeni tekst označen kao uvezen, AI razina kolegija i deklaracija, prihvaćeni i odbijeni AI prijedlozi, hash lanac i potpis predaje.
4. Ocjenjivanje: ocjena, obrazloženje, rubrika, produljenje roka, žalba.
5. Dnevnici: dnevnik pristupa radu koji student vidi, tehnički i sigurnosni dnevnik (prijava, 2FA, izvoz, brisanje, promjena ocjene, odbijen tuđi pristup, deploy).
6. Provjera sličnosti, kad dođe u produkciju: otisci teksta (n-gram hash vrijednosti) vezani uz autora i rad. Otisak bez teksta i dalje je osobni podatak jer se veže uz osobu, tako ga tretira i prototip.
7. Zaštita od automatizacije, samo Lab zasad: vrijeme i tip događaja, ne sadržaj tipki, ne popis ekstenzija, bez kamere i bez snimanja zaslona. Ritam tipkanja može biti biometrijski podatak, vidi točku 4.4.
8. Tehnički podaci: IP adresa samo ako je nužna za sigurnost, uz rok zadržavanja, sesijski kolačići, podaci o pogreškama bez sadržaja rada.

Načelo minimizacije već je zapisano i treba ga držati kao prodajnu rečenicu: bilježi se rad u aplikaciji, ne ponašanje izvan nje. Nema nadzora ispita, pogleda, drugih kartica, drugog programa ni tipki izvan editora. Kartica "što se ne bilježi" u samom prikazu evidencije, iz plana logova od 24.12., to čini vidljivim studentu, ne samo u politici privatnosti.

## 3. Uloge obrade i pravna osnova

### 3.1 Voditelj i izvršitelj

Prijedlog nacrta, za potvrdu odvjetnika: fakultet je voditelj obrade jer određuje svrhu, kolegije, pravila o UI-ju i rokove. Ductura, odnosno budući d.o.o., izvršitelj je obrade i obrađuje samo po uputama fakulteta, uz ugovor prema čl. 28. GDPR-a. Za vlastite račune, naplatu i sigurnosne dnevnike Ductura može biti voditelj za uski opseg, što mora pisati u DPA i politici privatnosti.

Granica koja se ne smije prijeći bez nove procjene: ako Ductura ikad određuje vlastite svrhe, na primjer statistiku proizvoda iz studentskih tekstova, istraživanje, poboljšanje modela ili zajednički korpus sličnosti preko fakulteta, za to treba zasebna pravna osnova, DPIA i ugovor. Zadana postavka je isključeno: bez treniranja, bez prodaje, bez profiliranja, statistika samo zbirna i bez teksta, i to oprezno na malim kolegijima gdje zbirni broj otkriva pojedinca.

### 3.2 Pravna osnova

Odlučuje fakultet kao voditelj, ne Ductura. Kandidati iz nacrta: izvršavanje zadaće od javnog interesa, zakonska obveza u visokom obrazovanju, legitimni interes. Privola studenta slaba je osnova za obavezan kolegij jer student nije u ravnopravnom položaju prema fakultetu i ne može odbiti bez posljedice. EDPB smjernice o privoli isto kažu za odnos neravnoteže moći. Privola se koristi samo gdje je odbijanje stvarno bez posljedice: Lab testiranje zaštite od automatizacije izvan ocjenjivanja i istraživačka granularnost loga.

Bez pisane pravne osnove fakulteta pilot s pravim podacima ne kreće. To je rečenica iz nacrta DPIA i treba ostati uvjet, ne ukras.

### 3.3 Prava studenata i nastavnika

Postupak vodi fakultet, Ductura pomaže tehnički u roku iz DPA, kraćem od GDPR roka od mjesec dana: informacija jednostavnim jezikom prije prve prijave, pristup vlastitom radu, verzijama, evidenciji i dnevniku pristupa, ispravak, brisanje i ograničenje u granicama obveza fakulteta i roka žalbe, prigovor na evidenciju i AI razinu, prijenosivost kroz izvoz vlastitog rada, ljudska odluka o ocjeni i stegovnoj mjeri, prigovor AZOP-u. Ocjena se ispravlja postupkom fakulteta, ne tihim uređivanjem u aplikaciji.

Posebno za Ducturu: student vidi isti prikaz evidencije kao nastavnik i dnevnik tko je otvorio njegov rad. To nije samo funkcija nego mehanizam prava na informaciju i pristup, i najjači argument povjerenja prema studentima i studentskim zborovima.

## 4. DPIA: je li obvezna i što mora sadržavati

### 4.1 Pravni okvir

Čl. 35. st. 1. GDPR-a: DPIA prije obrade kad je vjerojatan visok rizik za prava i slobode, osobito uz nove tehnologije. Čl. 35. st. 3. navodi tri slučaja kad je uvijek obvezna: sustavna i opsežna procjena osobnih aspekata automatiziranom obradom s pravnim ili sličnim značajnim učinkom, opsežna obrada posebnih kategorija ili podataka o kaznenim osudama, sustavno praćenje javno dostupnog područja u velikoj mjeri. AZOP je odlukom od 21.12.2018. objavio popis od 13 vrsta obrada za koje je DPIA obvezna i naglasio da popis nije zatvoren. Smjernice WP248, koje je EDPB potvrdio, daju devet kriterija visokog rizika i pravilo da dva ili više kriterija u pravilu znače DPIA-u. AZOP ima vodič i obrazac za procjenu učinka, a 2026. i vodič za male i srednje poduzetnike. Izvori na kraju dokumenta.

### 4.2 Mapiranje Ductura na kriterije

| Kriterij WP248 | Ductura danas | Obrazloženje |
|---|---|---|
| 1. Procjena ili bodovanje, profiliranje | djelomično | Nema AI postotka ni bodova krivnje po odluci. Ali tihi znak za velik zalijepljeni dio bez dorade i razina upozorenja zaštite od automatizacije jesu bodovanje ponašanja, makar signal za razgovor. Izvještaj sličnosti bez postotka kao presude smanjuje, ne uklanja kriterij. |
| 2. Automatizirano odlučivanje sa značajnim učinkom | ne, dok se drži granica | Ocjenu i stegovnu odluku donosi čovjek. Kriterij se uključuje ako evidencija postane jedini dokaz ili ako se doda automatsko ocjenjivanje, detektor s bodovanjem ili preporuka stegovne mjere. |
| 3. Sustavno praćenje | da, u užem opsegu | Evidencija nastanka sustavno prati proces pisanja kroz sesije, verzije i događaje. Nije praćenje javnog prostora ni ispita kamerom, ali je sustavno praćenje rada studenta u aplikaciji. |
| 4. Osjetljivi podaci ili podaci visoko osobne prirode | djelomično | Posebne kategorije se ne traže, ali ih student može upisati u tekst. Verzije i komentari visoko su osobni. Ritam tipkanja može biti biometrijski, vidi 4.4. |
| 5. Obrada u velikom opsegu | raste s prodajom | Pilot na jednom kolegiju nije velik opseg. Cilj od 400 fakulteta jest. DPIA se piše za pilot i pregledava pri rastu, s okidačima za novu procjenu. |
| 6. Usklađivanje ili kombiniranje skupova podataka | djelomično | AAI identitet, ISVU podaci o kolegiju i upisu, rad i evidencija povezuju se u jedan zapis o studentu. Zajednički korpus sličnosti preko fakulteta bio bi puni kriterij i traži ugovor. |
| 7. Ranjivi ispitanici | da | Studenti ovise o fakultetu o ocjeni i napredovanju. WP248 i primjeri drugih nadzornih tijela studente i učenike izričito tretiraju kao ranjivu skupinu u odnosu ovisnosti. |
| 8. Inovativna uporaba tehnologije | da | Evidencija nastanka, hash lanac, replay procesa, zaštita od automatizacije i provjera sličnosti nove su tehnologije u ovom kontekstu. |
| 9. Obrada koja sprječava ostvarivanje prava ili usluge | djelomično | Ako je pisanje u Ducturi uvjet predaje na kolegiju, student bez pristupa ili s prigovorom ne smije izgubiti pravo predaje. Treba alternativni put predaje koji odlučuje fakultet. |

Zaključak: najmanje tri kriterija stoje čvrsto (3, 7, 8), nekoliko djelomično. Po pravilu WP248 DPIA je potrebna. Od AZOP-ova popisa najbliže su točke o sustavnom profiliranju, biometrijskim podacima uz još jedan kriterij, povezivanju podataka iz više izvora i praćenju ponašanja, ali čista evidencija bez bodovanja vjerojatno ne pada izravno ni u jednu. To nije razlog da se DPIA preskoči: fakultetov službenik za zaštitu podataka ionako će je tražiti prije potpisa, a gotova DPIA podloga prodajni je dokument. Ductura priprema podlogu, fakultet kao voditelj dovršava i potpisuje uz savjet svog službenika (čl. 35. st. 2.). Ako preostali rizik ostane visok i nakon mjera, slijedi prethodno savjetovanje s AZOP-om prema čl. 36., odluka u nacrtu već navedena kao otvorena točka 9.

### 4.3 Sadržaj DPIA za Ducturu

Minimum iz čl. 35. st. 7.: sustavan opis obrade i svrha, procjena nužnosti i proporcionalnosti, procjena rizika, mjere. Za Ducturu konkretno, uz već zapisano u specifikaciji točka 7.5:

- Opis po svrhama zasebno: pisanje i predaja, pregled i ocjenjivanje, evidencija nastanka, komunikacija, sigurnost i dnevnik, podrška, naplata. Svaka svrha ima pravnu osnovu fakulteta, kategorije podataka, rok i pristup.
- Nužnost: zašto evidencija nastanka, a ne samo konačni tekst; zašto ne manje podataka; što se izričito ne prikuplja (kamera, ekran, druge kartice, sadržaj tipki, popis ekstenzija, OIB). Usporedba s alternativama: detektor AI teksta koji fakulteti javno odbijaju kao jedini dokaz, usmena provjera, provjera međufaza. Ductura je manje invazivna od proctoringa i poštenija od detektora, to je srce proporcionalnosti.
- Rizici i mjere: tablica u točki 8 ovog dokumenta.
- Mišljenje ispitanika gdje je prikladno (čl. 35. st. 9.): studentski zbor pilot fakulteta praktičan je put i dobar prodajni potez.
- Okidači za novu DPIA: nova funkcija (detektor, proctoring, automatsko ocjenjivanje, zajednički korpus, desktop zaključavanje), novi podizvršitelj, novi AI pružatelj, veće Lab testiranje, rast na više fakulteta, incident.
- Datum pregleda i vlasnik: owner i fakultet, najmanje godišnje i pri svakom okidaču.

### 4.4 Ritam tipkanja i biometrija, najosjetljivija točka

GDPR čl. 4. t. 14. definira biometrijske podatke kao podatke iz posebne tehničke obrade tjelesnih, fizioloških ili ponašajnih obilježja koja omogućuju ili potvrđuju jedinstvenu identifikaciju. Ponašanje je izričito u definiciji, pa ritam tipkanja i dinamika miša mogu biti biometrijski podatak. Čl. 9. posebna kategorija uključuje se kad je svrha jedinstvena identifikacija osobe. Ductura ritam ne koristi za identifikaciju nego za signal automatizacije, što je blaži položaj, ali ne uklanja rizik: AZOP-ov popis traži DPIA za biometrijske podatke uz barem još jedan kriterij, a ovdje ih ima više. Pravila koja već stoje i moraju ostati: Lab bilježi vrijeme i tip događaja, ne sadržaj tipki; veće testiranje tek uz GDPR analizu, DPIA, pristanak i obavijest jednostavnim jezikom; u testu nema posljedica na ocjenu; nastavnik vidi razinu i tragove, ne sirove podatke; nikad automatska kazna po bodovima; diktiranje, pomoćna tehnologija i mobilno pisanje moraju ostati nisko na ljestvici upozorenja, jer inače pravilo mjeri način unosa, ne autorstvo. Prije produkcije zaštite od automatizacije: mjerenje na pravim sesijama uz privolu i kalibracija pragova, jer lažna optužba šteti više nego propušten bot.

Isto vrijedi za replay procesa iz plana logova: događaji se sažimaju u intervale, profesor vidi proces, ne tipkovnicu. Finija granularnost samo kao zasebna, izričito uključena mogućnost s rokom brisanja i privolom.

### 4.5 EU akt o UI-ju, veza sa sigurnošću

Stav nacrta od 13.12.: Ductura je alat za pisanje i evidenciju, izvan Priloga III točke 3, jer ne vrednuje ishode učenja, ne određuje pristup obrazovanju i ne prati zabranjeno ponašanje na ispitu. Članak 50 o transparentnosti primjenjuje se od 2.8.2026.: student mora znati kad komunicira s UI sustavom i kad je sadržaj generiran ili bitno izmijenjen UI-jem, prema AI razini kolegija 0 do 3. Pravila za visokorizične sustave iz Priloga III dolaze 2.12.2027. nakon izmjene, dakle nakon pilota, ali klasifikaciju treba riješiti prije ugovora jer fakulteti pitaju unaprijed i ugovor mora vrijediti i poslije. Svaka funkcija s popisa granica u nacrtu (automatsko ocjenjivanje, detektor s bodovanjem, profiliranje, nadzor ispita, preporuka stegovne mjere) mijenja klasifikaciju i traži novu pravnu procjenu prije puštanja. Odvjetnik potvrđuje klasifikaciju, članak 50 po funkciji i treba li procjena učinka na temeljna prava prema čl. 27.

## 5. Podaci u EU i podizvršitelji

### 5.1 Što "podaci u EU" mora značiti da bi bilo istina

Tvrdnja vrijedi tek kad je provjerena za svaku uslugu zasebno, ne samo za bazu:

1. Baza, autentifikacija i spremište datoteka u EU regiji. Supabase nudi EU regije (Irska eu-west-1, Pariz eu-west-3, Frankfurt eu-central-1, Stockholm eu-north-1), London i Zurich nisu EU. Regija projekta bira se pri stvaranju i ne mijenja se, selidba je novi projekt. Prvi korak: provjeriti regiju postojećih projekata i zapisati je. Ako je projekt izvan EU, migracija se planira prije pravih podataka, ne poslije.
2. Aplikacijski poslužitelj i funkcije u EU regiji. Vercel funkcije mogu se vezati uz Frankfurt (fra1), statički sadržaj ide kroz globalni CDN, dnevnici zahtjeva sadrže IP adrese. Za provjeru: regija funkcija staginga i buduće produkcije, zadržavanje dnevnika, log drain odredište ako postoji.
3. Sigurnosne kopije u istoj EU regiji, šifrirane, pristup odvojen od produkcije.
4. E-pošta, nadzor, dnevnici pogrešaka, analitika: svaka usluga koja vidi osobne podatke podizvršitelj je s DPA i mjestom obrade. Analitika bez nužnosti ne ulazi u pilot.
5. AI pružatelj za razine 2 i 3: najveći rizik prijenosa. Tekst studenta ne smije otići pružatelju bez ugovora, zabrane treniranja, roka zadržavanja kod pružatelja i EU obrade ili pravnog mehanizma prijenosa. Razina 0 znači da ništa ne ide AI modelu, razina 1 jezična provjera kroz Lekta, opcija rada bez vanjskog UI-ja mora postojati. Odluka o pružatelju i trošku čeka Daniela, pa je ovo otvorena stavka, ne riješena.
6. Podrška podizvršitelja: i kad su podaci u EU, inženjer podrške izvan EGP-a koji na zahtjev otvori sadržaj radi prijenos. Supabase i Vercel američke su tvrtke, DPA sa standardnim ugovornim klauzulama pokriva takav pristup, ali fakultetu se to kaže pošteno: podaci pohranjeni u EU, pristup podrške moguć uz zapis, mehanizam prijenosa SCC i, gdje vrijedi, okvir EU i SAD za privatnost podataka. Tvrdnja "nikad ne napušta EU" ne smije se dati ako podrška i telemetrija to ne podupiru.
7. Vremenski žig, ako se uvede vanjsko sidrenje hash lanca: podizvršitelj i DPA, bez objave teksta rada, samo otisak.

### 5.2 Popis podizvršitelja kao dokument

Prije ponude fakultetu popis mora imati za svaku uslugu: pravni naziv, svrhu, kategorije podataka, mjesto obrade, mehanizam prijenosa ako izlazi iz EGP-a, DPA, zabranu treniranja na studentskim radovima, rok obavijesti o promjeni podizvršitelja i pravo fakulteta na prigovor. Promjena podizvršitelja bez obavijesti kršenje je ugovora, pa popis ima vlasnika i datum pregleda. Ovo je točka 7 popisa dokumenata uz ponudu iz nacrta dokumentacije za fakultet i zasad je prazna.

### 5.3 Usporedba s Turnitinom, pošteno

Prema javnim izvorima provjerenima u prosincu 2026.: Turnitin drži ISO 27001 i SOC 2 Type II, nudi EU hosting (AWS Dublin) kao opciju koja traži izričitu konfiguraciju, zadano može biti SAD, DPA sa SCC i certifikacijom okvira EU i SAD. Rad u standardnom ili institucionalnom repozitoriju čuva se neograničeno dok administrator ne obriše, student sam ne može obrisati. Generativni modeli ne treniraju se na radovima, ali deidentificirani tekst ustanova s uključenom AI detekcijom može trenirati klasifikator detekcije, osim privatnog repozitorija.

Ductura danas nema ni ISO 27001 ni SOC 2 ni pen test, i to se ne smije prikrivati. Razlika koja se može dokazati prije certifikata: EU pohrana kao zadana postavka, ne opcija; rok čuvanja i brisanje s testom, ne neograničeni repozitorij; bez treniranja na radovima u bilo kojem obliku; student vidi istu evidenciju i dnevnik pristupa; nema AI postotka. Certifikat je faza rasta, vidi točku 11.

## 6. Tehnička sigurnost: što mora raditi i kako se dokazuje

Specifikacija od 17.12. već ima matricu ovlasti, testove tuđeg pristupa, hash lanac, šifriranje, ključ po fakultetu, tajne, kopije i incident. Ovdje je sažetak s dokazom koji svaka mjera traži, jer mjera bez testa ne vrijedi za fakultet ni za DPIA.

### 6.1 Identitet i sesije

- Studenti samo AAI@EduHr, bez lokalne lozinke i bez društvenih mreža, kad integracija bude odobrena. Do tada demo identitet i izmišljeni podaci. Bez zaobilazne prijave lozinkom za prave podatke kad AAI ne radi.
- Samo nužni atributi iz AAI prijave, svaki dodatni uz pisani razlog u DPIA. Veza računa i fakulteta algoritamski, nejasan atribut znači bez ulaska u pravi kolegij. Test: student fakulteta A ne vidi kolegij fakulteta B, kriv atribut ne daje ulogu nastavnika, istekao račun ne otvara staru sesiju.
- Administratori fakulteta, administratori sustava i owner: obavezna 2FA, hardverski ključ ili passkey prvi izbor, aplikacija za kodove drugi, SMS nedovoljan kao jedina druga provjera za administratore i ownera. TOTP u kodu je djelomično, staging neprovjeren, pa je dokaz test prijave administratora bez 2FA koji mora pasti.
- Nastavnikove osjetljive radnje uz dodatnu potvrdu ili ponovnu autentifikaciju: izvoz evidencije, promjena ocjene nakon objave, brisanje rada ili verzije, dijeljenje izvan kolegija, preuzimanje svih radova kolegija. Potvrda pokazuje što se radi, za koji rad, kome ide izvoz i što se ne može poništiti.
- Sesije: HttpOnly, Secure, SameSite kolačić, kratka neaktivnost i apsolutni istek, kraće za administratore, poništenje starih sesija nakon promjene lozinke, 2FA ili uloge, zaštita od fiksacije i CSRF, ograničenje pokušaja prijave, zapis prijave bez lozinke i bez koda.

### 6.2 Ovlasti i odvajanje po fakultetu

Najmanje ovlasti, odvojeno po fakultetu i kolegiju, provjera na poslužitelju, skrivanje gumba nije zaštita. Row Level Security u Postgresu na svakoj tablici s podacima fakulteta, studenta ili rada. Ključ s punim pravima samo u pozadinskim poslovima uskog opsega, nikad u pregledniku ni mobilnom klijentu. Neprozirni identifikatori radova, ali poslužitelj i dalje provjerava ovlast. Pretraga, izvoz, obavijesti i pozadinski poslovi poštuju iste ovlasti kao zaslon, curenje kroz pretragu ili izvoz isti je incident kao curenje kroz zaslon. Privici u privatnom spremištu, potpisane poveznice kratkog trajanja, bez javnih poveznica na radove. Bez dijeljenja predmemorije sadržaja između korisnika.

Dokaz: 14 testova tuđeg pristupa iz specifikacije točka 2.2 prolaze u CI, neuspjeh blokira spajanje i staging deploy za pilot. To je najvažniji sigurnosni test u cijelom proizvodu jer je tuđi pristup najvjerojatniji incident, vjerojatniji od vanjskog napada.

### 6.3 Evidencija, hash lanac i dnevnik pristupa

- Dnevnik pristupa koji student vidi: ime, uloga, fakultet, vrijeme, radnja. Bez IP adrese i uređaja nastavnika. Dnevnik se ne uređuje iz aplikacije, ispravak je novi zapis. Otvaranje rada od podrške ili ownera vidljivo je studentu i fakultetu.
- Hash lanac: svaki događaj nosi identifikator rada, redni broj, vrijeme poslužitelja u UTC, vrstu događaja, hash sadržaja verzije, hash prethodnog i hash ovog događaja, potpis poslužitelja pri predaji i izvozu, ključ za potpis odvojen od baze s rotacijom. Fakultet može provjeriti izvoz bez Ductura poslužitelja, uz javni ključ i opis formata. Lanac pokazuje da verzije nisu naknadno mijenjane bez traga, ne dokazuje tko je fizički tipkao i ne zamjenjuje usmenu obranu.
- Testovi lanca: izmijenjena verzija, obrisan događaj i promijenjen redoslijed prekidaju lanac, izvoz i provjera daju isti rezultat, stari format i dalje se provjerava.
- Sigurnosni dnevnik odvojen od tehničkog: prijava, 2FA, promjena uloge, izvoz, brisanje, promjena ocjene, odbijen tuđi pristup, deploy, pristup tajnama. Bez lozinki, kodova i sadržaja rada. Odvojeno spremište, zaštita od brisanja u roku zadržavanja, upozorenje na neobičan broj izvoza i neuspjelih prijava, tjedni pregled u pilotu.

### 6.4 Šifriranje, ključevi, tajne

HTTPS svugdje s HSTS, baza i spremište šifrirani u mirovanju kod EU pružatelja, kopije šifrirane ključem odvojenim od produkcije, tokeni i kodovi za oporavak samo kao hash, lozinke gdje postoje jakim hashom s soli. Ključ po fakultetu specifikacija je, nije dokaz: svaki fakultet zaseban ključ omotan glavnim ključem, rotacija bez gubitka starih radova, izlazak fakulteta znači izvoz pa brisanje ključa nakon potvrde i roka žalbe. Ako pružatelj to ne podržava, fakultetu se kaže pošteno s rokom i planom. Tajne u upravitelju tajni, nikad u repo, dnevnik, snimku zaslona ni poruku, svako okruženje svoje tajne, staging bez produkcijskih tajni i bez pravih podataka, rotacija nakon odlaska osobe i sumnje na curenje, popis tajni bez vrijednosti. Sigurnosni nalazi samo u privatnom repozitoriju.

### 6.5 Zaštita od automatizacije i provjera sličnosti u produkciji

Oba su prototipa izvan produkcije i u produkciju ulaze samo uz ugovor, DPIA i Danielovu odluku, bez presude (plan do kraja, točka 16). Zaštita od automatizacije: signali su sintetički događaji, tekst bez tipki, ritam, miš, okolina, fokus i serverska analiza sesije, ali bot koji vjerno oponaša ljudski ritam preko operacijskog sustava prolazi, pa se ne prodaje detektor nego evidencija. Provjera sličnosti: unutar ustanove i javni izvori uz ugovor, hrvatski korpus samo uz ugovor, otisci su osobni podatak s rokom čuvanja i brisanjem, izvještaj bez postotka kao presude, student vidi isti izvještaj i može se očitovati. Zajednički indeks preko fakulteta zasebna je odluka s ugovorom i DPIA, zadano ne.

## 7. Čuvanje, brisanje, izvoz i kopije

### 7.1 Rokovi čuvanja i sukob s arhivom

Prijedlog iz specifikacije i nacrta DPIA, odluka s fakultetom, rokovi isti u ugovoru, obavijesti studentima i postavkama sustava:

| Kategorija | Prijedlog | Napomena |
|---|---|---|
| Rad i verzije | do kraja akademske godine nakon predaje, zatim brisanje ili predaja fakultetu | Za odluku. Završni i diplomski radovi mogu imati arhivsku obvezu fakulteta, vidi dolje. |
| Evidencija autorstva i dnevnik pristupa | koliko traje žalba i stegovni postupak | Za odluku po pravilima fakulteta. |
| Ocjena | evidencija fakulteta, ISVU izvor istine ako fakultet tako odredi | Ductura ne briše službenu evidenciju. Evidencije visokog obrazovanja prema pravilniku čuvaju se trajno, ali to je obveza fakulteta i ministarstva, ne razlog da Ductura drži verzije zauvijek. |
| Otisci sličnosti | rok iz ugovora, brisanje s radom | Prototip već ima rok, brisanje isteklih i na zahtjev, s revizijom. |
| Tehnički dnevnik | kratko, prijedlog 90 dana do 12 mjeseci prema DPIA | Automatsko brisanje. |
| Sigurnosna kopija | prijedlog 30 dana, istječe rotacijom | Rok brisanja iz kopija piše u ugovoru. |
| Demo i Lab podaci | dok traje demo, odnosno najkraće za test | Brisanje nakon razdoblja, bez ocjene. |

Sukob koji treba riješiti s prvim fakultetom: GDPR traži ograničenje čuvanja, arhivski propisi i pravila studija mogu tražiti trajno čuvanje završnih radova i evidencija. Rješenje nije držati sve u Ducturi zauvijek nego predaja fakultetu u strukturiranom izvozu nakon roka, pa brisanje u Ducturi. Fakultet arhivira u svom sustavu, Ductura ne postaje arhiva. To se piše u ugovor prije pilota, s rokom žalbe kao donjom granicom brisanja.

### 7.2 Brisanje s testom

Meko brisanje: rad nestaje iz sučelja, pretrage i izvoza. Trajno brisanje: sadržaj, verzije, privici, predmemorija, indeks pretrage i otisci sličnosti. Test brisanja: stvori testnog studenta i rad, obriši, provjeri sučelje, API, pretragu, izvoz, privitak, dnevnik, indeks sličnosti i kopiju nakon isteka rotacije, zapis testa bez sadržaja obrisanog rada. Zahtjev studenta ide kroz fakultet kao voditelja. Brisanje ne smije obrisati tuđi rad ni zapis potreban za žalbu dok rok traje.

### 7.3 Izvoz i izlazak fakulteta

Student izvozi vlastiti rad u otvorenom obliku i evidenciju u strojno čitljivom obliku s opisom formata. Nastavnik izvozi evidenciju kolegija uz dodatnu potvrdu, s hash lancem i javnim ključem. Fakultet pri izlasku dobiva sve svoje podatke strukturirano, s privicima, popisom korisnika i uloga i dnevnicima, rok isporuke u ugovoru, prijedlog 30 dana, isporuka šifrirano ili kroz prijavljeni zaslon s istekom poveznice, bez slanja radova običnom e-poštom. Bez zadržavanja podataka kao pritiska pri otkazu ili neplaćanju. Test izvoza: izvoz jednog fakulteta ne sadrži redak drugog, lanac se provjerava izvan sustava, datoteke se otvaraju bez Ductura računa.

### 7.4 Sigurnosne kopije i povratak

Kopija koja nije testirana povratkom ne računa se kao kopija. Stanje: backup s testom povratka nije napravljeno. Plan:

- Cilj gubitka podataka i cilj vremena povratka upisuju se u ugovor tek kad su izmjereni testom, prije mjerenja to su ciljevi, ne obećanja.
- Supabase dnevne kopije uključene su u Pro plan, čuvanje 7 dana na Pro, 14 na Team, do 30 na Enterprise, najgori gubitak oko 24 sata upisa. Point-in-time recovery dodatak je oko (iznos je u privatnoj mapi cijene) mjesečno po projektu za 7 dana, 200 za 14, 400 za 28, povratak na bilo koju sekundu u prozoru, najgori gubitak oko 2 minute, ali zamjenjuje dnevne kopije i ne pokriva spremište datoteka. Cijene provjerene u prosincu 2026., za provjeru prije kupnje.
- Za pilot s jednim fakultetom razuman je izbor PITR 7 dana na produkcijskom projektu, ako cijena stane u pilot, plus povremeni izvoz izvan istog pružatelja, šifriran, u EU, jer kopija kod istog pružatelja ne štiti od gubitka računa, pogrešnog brisanja projekta ni incidenta pružatelja. Načelo 3-2-1 u malom: produkcija, kopija pružatelja, izvoz izvan pružatelja.
- Privici i spremište datoteka kopiraju se zasebno, baza bez privitaka nije povratak.
- Test povratka najmanje tromjesečno i prije prvog plaćenog ugovora: povratak u odvojeno okruženje, provjera broja radova, jedne verzije, hash lanca, dnevnika pristupa i prijave testnog korisnika, zapis datuma, trajanja, što je provjereno i što nije radilo.
- Kopija prije migracije baze i provjera nakon, migracije unatrag kompatibilne i odvojene.
- Brisanje iz kopija istječe rotacijom, rok u ugovoru, ručno ubrzavanje brisanja samo uz zapis.

## 8. Rizici i ublažavanje

| Rizik | Posljedica | Ublažavanje, vlasnik |
|---|---|---|
| Tuđi pristup kroz ovlasti, pretragu, izvoz ili poveznicu na privitak | Curenje rada, povreda podataka, gubitak povjerenja fakulteta | RLS, matrica ovlasti, 14 testova tuđeg pristupa u CI, dodatna potvrda za izvoz, dnevnik odbijenih pristupa. Vlasnik: razvoj. |
| Evidencija kao jedini dokaz protiv studenta | Pogrešna stegovna odluka, žalba, pravna klasifikacija se mijenja | Upute i ugovor: evidencija nije dokaz sama po sebi, student objašnjava postupak, odluku donosi čovjek, obuka nastavnika, alternativni put predaje. Vlasnik: fakultet i Daniel. |
| Pogrešna sumnja zbog diktiranja, pomoćne tehnologije, mobilnog pisanja ili hrvatskog kao drugog jezika | Diskriminacija načina unosa, lažna optužba | Način unosa dio evidencije bez dijagnoze, pravila znaka testirana na asistivnoj tehnologiji od prvog pilota, provjera diferencijalnog funkcioniranja pravila svaki semestar. |
| Preširoko praćenje ponašanja | DPIA pada, studenti i zbor odbijaju sustav | Bilježi se rad u aplikaciji, ne izvan nje, kartica što se ne bilježi, sažeti događaji umjesto sirovih tipki, Lab samo uz privolu. |
| Ritam tipkanja kao biometrijski podatak | Čl. 9. i AZOP popis, visok rizik | Svrha nije identifikacija, vrijeme i tip događaja bez sadržaja, DPIA i privola prije većeg testiranja, nastavnik vidi razinu ne sirove podatke. |
| Tekst ode vanjskom AI pružatelju | Prijenos izvan EU, treniranje na radovima, gubitak kontrole | Popis podizvršitelja prije pilota, zabrana treniranja ugovorno i tehnički, EU obrada ili mehanizam prijenosa, razina 0 bez poziva, opcija bez vanjskog UI-ja. |
| Podizvršitelj izvan EU bez mehanizma, podrška izvan EGP-a | Tvrdnja o EU podacima postaje neistina | Provjera regije svakog projekta i funkcije, DPA i SCC, poštena rečenica fakultetu, popis s datumom pregleda. |
| Predugo čuvanje verzija, dnevnika i otisaka | Veća šteta pri curenju, kršenje ograničenja čuvanja | Rokovi u ugovoru, obavijesti i postavkama isti, automatsko brisanje, test brisanja, predaja arhive fakultetu. |
| Student upiše osjetljive podatke u tekst | Posebne kategorije u sustavu bez osnove | Pristup samo mentoru i nastavniku, uputa studentima, brisanje na zahtjev fakulteta, tekst se štiti kao osjetljiv. |
| Gubitak radova u roku predaje, pad usluge ili AAI zastoj | Studenti ne mogu predati, fakultet gubi povjerenje | Kopije i PITR, test povratka, bez zaobilazne prijave, fakultet odlučuje o produljenju roka, poruka bez nagađanja, nacrti sačuvani. Scenariji 10.1 i 10.4 u specifikaciji. |
| Kompromitiran administratorski ili owner račun | Pristup svim fakultetima | 2FA bez iznimke, kratke sesije, obavijest o novoj prijavi, rotacija tajni, zapis svake owner radnje u produkciji. |
| Daniel bez zamjene | Incident bez odgovora, rok od 72 sata propušten | Imenovana zamjena za incident prije pilota, runbook ispisan i proban vježbom na papiru, kontakti fakulteta i odvjetnika na jednom mjestu. Plan do kraja već navodi zamjenu za Daniela u fazi 2. |
| Zajednički korpus sličnosti bez osnove | Obrada preko fakulteta bez ugovora | Zadano indeks unutar ustanove, zajednički samo uz ugovor, DPIA i obavijest studentu. |

## 9. Incident i rokovi obavijesti

GDPR: voditelj obavještava nadzorno tijelo u pravilu u 72 sata od saznanja, ako povreda vjerojatno ugrožava prava i slobode, ispitanike bez odgađanja kad je rizik visok. Ductura kao izvršitelj obavještava fakultet bez odgađanja, ugovorni prijedlog iz specifikacije: odmah po potvrdi sumnje, najkasnije 24 sata od saznanja, kritično curenje isti sat telefonom i pisano, da fakultetu ostane vrijeme za svoj rok. Obavijest fakultetu sadrži što se zna, što se ne zna, kategorije podataka, približan broj korisnika, mjere i sljedeći rok javljanja. O obavijesti AZOP-u i studentima odlučuje fakultet uz odvjetnika i svog službenika, Ductura daje popis pogođenih radova bez slanja tuđih podataka.

Uloge: owner odlučuje o zaustavljanju usluge, obavijesti i javnoj izjavi, tehnički voditelj zaustavlja curenje i čuva dokaze bez brisanja dnevnika, jedna osoba kontaktira fakultet, podrška odgovara samo odobrenim tekstom. Nakon incidenta izvještaj, uzrok, popravak i test koji sprječava ponavljanje. Prijava ranjivosti izvana: kontakt adresa, zahvala, bez pravne prijetnje dobronamjernom prijavitelju, detalji samo u privatnom repozitoriju.

Vježba na papiru prije pilota obavezna je stavka prihvatnih kriterija: tko zove koga u nedjelju navečer u roku predaje, s imenima i telefonima, probano jednom prije pravih podataka.

## 10. Pen test: opseg, trenutak, cijena

Stanje: pen test nije odrađen, obavezan je prije prvog plaćenog ugovora s pravim studentskim podacima. To je zapisano u specifikaciji i planu do kraja, faza 2.

Opseg za Ducturu, po mjeri rizika, ne generički sken: prijava i sesije uključujući demo identitet i budući AAI tok, ovlasti i RLS s pokušajima tuđeg pristupa preko sučelja, API-ja, pretrage i izvoza, privici i potpisane poveznice, izvoz evidencije i kolegija, promjena ocjene i brisanje bez dodatne potvrde, postavke hostinga i baze, tajne i ključevi, ovisnosti, javne stranice. Metodologija OWASP WSTG i ASVS razina 2 primjeren je okvir za aplikaciju s osjetljivim podacima i više uloga, uz API provjere. Izvještaj s težinama nalaza, kritični i visoki nalazi blokiraju pilot s pravim podacima dok nisu popravljeni i ponovno testirani. Ponovni test nakon popravka dio je ugovora s testerom, ne naknadna kupnja.

Trenutak: ne prerano na sustavu koji se još mijenja svaki tjedan, ne prekasno nakon potpisa. Praktično: prvo zatvoriti fazu 1 plana do kraja (pravi tok bez greške, blokada predaje, kontrast, demo nastavnica, javne stranice), provesti testove tuđeg pristupa, brisanja, izvoza i povratka kopije, pa pen test na zamrznutoj verziji kandidata za pilot, u fazi 2, veljača do travnja 2027., s vremenom za popravke prije ljetnog semestra. Prije pen testa vlastito skeniranje ovisnosti i postavki već radi u CI, to je higijena, ne zamjena.

Cijena, javni europski cjenici provjereni u prosincu 2026., za provjeru ponudom: mala SaaS aplikacija s jednom ulogom od oko (iznos je u privatnoj mapi cijene), standardna SaaS s API-jem i više uloga od oko (iznos je u privatnoj mapi cijene), većina startupova za jednu aplikaciju (iznos je u privatnoj mapi cijene) za 4 do 6 dana ručnog rada, njemački senior timovi (iznos je u privatnoj mapi cijene) za jednu aplikaciju. Ductura ima više uloga, više fakulteta i izvoz evidencije, pa je realan proračun (iznos je u privatnoj mapi cijene) s ponovnim testom, ovisno o izvođaču i opsegu. Vaučer za inovacije i slične potpore mogu pokriti dio, za provjeru uvjeta nakon osnivanja d.o.o. Jeftin automatski sken od nekoliko stotina eura nije pen test i fakultetu se ne prikazuje kao pen test.

Nakon prvog pen testa: godišnji pen test ili pri velikoj promjeni (AAI produkcija, AI razine 2 i 3 s vanjskim pružateljem, zajednički korpus, desktop), redovito skeniranje ovisnosti i postavki, ažuriranje bez slabljenja testova.

## 11. Certifikati i povjerenje u nabavi

Fakulteti i ministarstvo u nabavi pitaju za ISO 27001, SOC 2, HECVAT upitnik, DPA, popis podizvršitelja, pen test i osiguranje. Turnitin to ima, Ductura zasad nema i ne smije glumiti da ima. Redoslijed koji ima smisla za tvrtku bez prihoda:

1. Prije pilota: DPA, DPIA podloga, popis podizvršitelja, sigurnosne mjere opisane pošteno, pen test izvještaj pod NDA, testovi brisanja, izvoza i povratka, incident plan, osiguranje od profesionalne i kibernetičke odgovornosti za provjeru cijene.
2. Nakon prvog plaćenog pilota: ISMS prema ISO 27001 u laganom obliku, politike s vlasnikom i rokom pregleda već su nacrtane u specifikaciji točka 9, evidencija incidenata i pregleda dnevnika.
3. Kad prihod i broj fakulteta to nose: ISO 27001 certifikacija ili SOC 2 Type II, što kupci u regiji češće traže. Certifikat prije proizvoda i prihoda troši novac koji treba za pen test i pravnu provjeru.

Paket dokumenata uz ponudu već je popisan u nacrtu dokumentacije za fakultet, 10 stavki od opisa sustava do stanja integracija. Sigurnosni dio paketa: mjere i incident postupak, podizvršitelji, DPA nacrt, DPIA podloga, klasifikacija po aktu o UI-ju nakon odvjetnika, rokovi čuvanja i brisanja, izlazak i izvoz. Svaka stavka s datumom i statusom, bez uljepšavanja integracija.

## 12. Faze i numerirane funkcije

Faze prate plan do kraja od 23.12. i plan cilja gotova za pilot: faza 1 blokira prodaju, faza 2 sigurnost i pravno veljača do travnja, faza 3 proizvod za pilot do ljetnog semestra 2027. Rad u siječnju ide bez pravih studentskih podataka dok faza 2 ne zatvori uvjete. Svaka funkcija ima jedinstveni broj SIG, status danas i dokaz završetka. Stavka je gotova tek kad radi na stagingu u pravom toku i Daniel je vidi, plan, kod i test sami nisu gotovo.

### Faza 0, odmah, prosinac 2026. i siječanj 2027., bez pravih podataka

- SIG-01 Provjera regije Supabase projekata i Vercel funkcija, zapis u popis podizvršitelja. Status: za provjeru. Dokaz: snimka postavke i zapis regije, ako je izvan EU plan migracije prije pravih podataka.
- SIG-02 Popis svih usluga koje vide osobne podatke: baza, hosting, e-pošta, dnevnici, nadzor, analitika, AI. Status: nije. Dokaz: popis s vlasnikom i datumom, bez praznih redaka.
- SIG-03 Javna stranica privatnosti i kontakta bez 404, pošten status integracija. Status: nije, 404 na provjeri 23.12. Dokaz: stranica radi na mobitelu, tekst bez tvrdnje GDPR usklađenosti.
- SIG-04 Staging bez pravih podataka i bez produkcijskih tajni, provjereno. Status: za provjeru. Dokaz: zapis provjere, demo podaci izmišljeni i označeni.
- SIG-05 Rotacija tajni prije pilota i popis tajni bez vrijednosti. Status: plan. Dokaz: popis s datumima rotacije.

### Faza 1, siječanj 2027., temelj koji blokira prodaju

- SIG-06 Testovi tuđeg pristupa, 14 testova iz specifikacije, u CI, neuspjeh blokira spajanje. Status: djelomično, ovlasti i RLS postoje djelomično. Dokaz: zelen CI izvještaj uz izdanje.
- SIG-07 RLS politike na svakoj tablici s podacima fakulteta, test izravno na bazi. Status: djelomično. Dokaz: test korisničke uloge baze vidi samo svoje retke.
- SIG-08 2FA za administratore i ownera dokazana na stagingu, TOTP iz koda u pravi tok. Status: djelomično. Dokaz: prijava administratora bez 2FA pada, s 2FA prolazi.
- SIG-09 Dodatna potvrda nastavnika za izvoz evidencije, promjenu ocjene nakon objave i brisanje. Status: plan, zahtjev odobren 14.12. Dokaz: test svake radnje bez potvrde pada.
- SIG-10 Dnevnik pristupa radi u pravom toku: nastavnik otvori rad, student vidi zapis, drugi student ne vidi. Status: djelomično, zapis nedostupan 18.12. Dokaz: prolaz na stagingu.
- SIG-11 Hash lanac provjerljiv izvan sustava, test izmijenjene verzije pada. Status: djelomično. Dokaz: izvoz i provjera bez poslužitelja daju isti rezultat.
- SIG-12 Sesije: istek, odjava na svakoj širini, poništenje nakon promjene uloge, CSRF i ograničenje pokušaja. Status: djelomično. Dokaz: testovi sesije u CI i prolaz odjave na stagingu.

### Faza 2, veljača do travnja 2027., sigurnost i pravno prije pravih podataka

- SIG-13 HZZ prijava pa osnivanje d.o.o., tek tada ugovori i fakture. Status: čeka Daniela i HZZ. Dokaz: tvrtka postoji, računovođa i odvjetnik potvrdili redoslijed.
- SIG-14 DPA prema čl. 28. i ugovor s fakultetom, uvjeti i politika privatnosti provjereni od odvjetnika. Status: nacrti. Dokaz: potpisana ili objavljena verzija koju je odvjetnik provjerio.
- SIG-15 DPIA dovršena s fakultetom, mišljenje službenika za zaštitu podataka, preostali rizik prihvaćen pisano, odluka o čl. 36. Status: nacrt podloge. Dokaz: potpisana DPIA pilot fakulteta.
- SIG-16 Pravna osnova obrade pisano od fakulteta, obavijest studentima jednostavnim jezikom prije prve prijave, mišljenje studentskog zbora gdje je prikladno. Status: nije. Dokaz: obavijest objavljena, osnova u ugovoru.
- SIG-17 Popis podizvršitelja s EU mjestom obrade, DPA, zabranom treniranja i rokom obavijesti o promjeni. Status: nije. Dokaz: popis uz ponudu, svaka usluga provjerena.
- SIG-18 Rokovi čuvanja isti u ugovoru, obavijesti i postavkama, automatsko brisanje. Status: prijedlog. Dokaz: postavka sustava briše testni zapis po roku.
- SIG-19 Test brisanja: sučelje, API, pretraga, izvoz, privitak, dnevnik, otisci, kopija nakon rotacije. Status: nije. Dokaz: zapis testa bez sadržaja obrisanog rada.
- SIG-20 Test izvoza studenta, kolegija i cijelog fakulteta, bez retka drugog fakulteta. Status: nije. Dokaz: izvoz se otvara bez računa, lanac se provjerava.
- SIG-21 Backup: PITR ili dnevne kopije odlučene i uključene, kopija privitaka, izvoz izvan pružatelja šifriran u EU. Status: nije. Dokaz: postavke kopija zapisane, prvi izvoz napravljen.
- SIG-22 Test povratka kopije u odvojeno okruženje s mjerenjem trajanja. Status: nije. Dokaz: zapis datuma, trajanja i provjerenih stavki, ciljevi povratka tek tada u ugovor.
- SIG-23 Incident plan s imenima, telefonima, rokovima obavijesti fakultetu i zamjenom za Daniela, proban vježbom na papiru. Status: specifikacija. Dokaz: zapis vježbe.
- SIG-24 AAI@EduHr produkcija i veza računa prema fakultetu, ili pisano odobrenje fakulteta za drugi način prijave uz DPIA. Status: nije, bez dogovora sa Srcem. Dokaz: student se prijavljuje pravim AAI računom na pilot fakultetu.
- SIG-25 Pen test na kandidatu za pilot, kritični i visoki nalazi popravljeni i ponovno testirani. Status: nije. Dokaz: izvještaj i ponovni test, proračun (iznos je u privatnoj mapi cijene) za provjeru ponudom.
- SIG-26 Osiguranje, podrška s kanalom i rokovima koji odgovaraju osoblju i cijeni, obuka nastavnika da evidencija nije presuda. Status: plan. Dokaz: polica, politika podrške, materijal obuke.
- SIG-27 Klasifikacija po EU aktu o UI-ju pisano od odvjetnika, članak 50 po AI razini. Status: nacrt. Dokaz: odvjetničko mišljenje uz ponudu.

### Faza 3, ožujak do ljetnog semestra 2027., pilot s pravim podacima

- SIG-28 AI razine 0 do 3 provedene s vidljivom oznakom, deklaracijom i ugovorom s AI pružateljem bez treniranja, ili pilot bez vanjskog UI-ja. Status: djelomično u kodu, razine 2 i 3 plan. Dokaz: razina 0 ne šalje ništa van, svaki prijedlog označen i u evidenciji.
- SIG-29 Tihi znak za velik zalijepljeni dio bez dorade, student vidi isti zapis, razgovor ne presuda. Status: plan. Dokaz: pravilo testirano na diktiranju i asistivnoj tehnologiji.
- SIG-30 Kartica što se ne bilježi i paritet pogleda student i nastavnik u prikazu evidencije. Status: plan iz logova 24.12. Dokaz: isti prikaz bez skrivenih polja, provjereno na mobitelu.
- SIG-31 Tjedni pregled sigurnosnog dnevnika u pilotu, zapis tko je pregledao i što je našao. Status: plan. Dokaz: zapisi pregleda.
- SIG-32 Postupak prava studenata u praksi: pristup, ispravak, prigovor, brisanje kroz fakultet u roku iz DPA. Status: plan. Dokaz: prvi zahtjev riješen u roku ili vježba s testnim zahtjevom.
- SIG-33 Izlazak i predaja arhive: izvoz fakultetu nakon roka, brisanje u Ducturi, brisanje ključa fakulteta kad ključ postoji. Status: plan. Dokaz: vježba izvoza i brisanja na testnom fakultetu.

### Faza 4, nakon prvog plaćenog pilota, rast

- SIG-34 Ključ po fakultetu dokazan testom rotacije i brisanja, ili pošteno prijavljen nedostatak s rokom. Status: specifikacija. Dokaz: test čitanja stare verzije nakon rotacije.
- SIG-35 Provjera sličnosti u produkciji unutar ustanove uz ugovor i DPIA, otisci s rokom i brisanjem. Status: prototip izvan produkcije. Dokaz: indeksiranje tek nakon ugovora, student vidi isti izvještaj.
- SIG-36 Zaštita od automatizacije u produkciji tek nakon mjerenja na pravim sesijama uz privolu i kalibracije. Status: Lab. Dokaz: lažno pozitivni na poštenim načinima unosa mjereni i niski.
- SIG-37 Zajednički korpus preko fakulteta samo uz ugovore svih strana i novu DPIA. Status: nije i zadano ne. Dokaz: ugovori i obavijest studentima.
- SIG-38 ISO 27001 ISMS u laganom obliku, pa certifikacija ili SOC 2 kad prihod nosi. Status: nije. Dokaz: politike s vlasnikom i pregledom, evidencija incidenata.
- SIG-39 Godišnji pen test i pri velikoj promjeni, redovito skeniranje postavki i ovisnosti. Status: CI skeniranje radi. Dokaz: izvještaji po godini.
- SIG-40 Desktop i zaključavanje uređaja samo za ispitni režim uz zasebnu DPIA, ugovor i pravnu procjenu. Status: plan, izvan redovnog pisanja. Dokaz: zasebna DPIA prije gradnje.


### 12.1 Krug 1, napadna površina aplikacije, SIG-41 do SIG-50

Prvi krug gleda kako se u Ducturu ulazi kroz sadržaj koji korisnik unosi, a ne kroz prijavu i ovlasti, što pokrivaju SIG-06 do SIG-12.

- SIG-41 Sigurno učitavanje privitaka. Faza 1, prije pravih privitaka. Dopuštene vrste po nastavku i po sadržaju datoteke, ograničenje veličine prije obrade, ime datoteke stvara poslužitelj, spremište izvan web korijena, preuzimanje kao privitak uz nosniff, SVG i HTML ne prikazuju se aktivno s glavne domene, ZIP bombe i prevelike raspakirane datoteke odbijaju se, antivirusna provjera ili uklanjanje aktivnog sadržaja za PDF i DOCX gdje je izvedivo. Status: za provjeru. Dokaz: testni skup zlonamjernih i poštenih datoteka, svaka odbijena ili sigurno poslužena, pošten privitak i dalje radi.
- SIG-42 Sanitizacija bogatog teksta i uvoza. Faza 1. Komentari, citati, uvezeni DOCX i HTML, formule i crteži tretiraju se kao nepouzdan unos, izlaz se kodira, aktivne skripte, opasne poveznice i vanjske slike uklanjaju se, uvoz ne smije izvršiti makroe ni vanjske reference. Status: za provjeru. Dokaz: testovi pohranjene XSS ranjivosti kroz svaki put unosa, uključujući prikaz nastavniku i izvoz.
- SIG-43 Zaštita od SSRF kod dohvaćanja izvora. Faza 1, ako se uvodi provjera poveznice ili metapodataka citata. Poslužitelj ne dohvaća proizvoljan URL, popis dopuštenih odredišta, blokada privatnih i lokalnih adresa i metapodatkovne adrese oblaka, provjera nakon preusmjeravanja, ograničenje vremena i veličine odgovora. Status: plan, ovisi o funkciji citiranja. Dokaz: testni URL prema internoj adresi i preusmjeravanje prema njoj oba padaju.
- SIG-44 Ograničenje zlouporabe i troška. Faza 1 do 3. Ograničenja po korisniku, fakultetu i IP adresi za prijavu, izvoz, učitavanje, AI pozive i slanje pošte, zaštita od iscrpljivanja troška AI razina 2 i 3, red čekanja i jasna poruka umjesto pada u roku predaje. Granice ne smiju kazniti cijeli fakultet iza zajedničke mrežne adrese. Status: za provjeru. Dokaz: test opterećenja zlouporabe i test normalnog vrha predaje prolaze istodobno.
- SIG-45 Sigurnost API-ja na razini polja. Faza 1. Uz tuđi pristup iz SIG-06: korisnik ne može poslati polja koja ne smije mijenjati, na primjer ulogu, fakultet, ocjenu ili AI razinu, odgovor API-ja ne vraća polja koja zaslon skriva, filtriranje i sortiranje ne otkrivaju tuđe retke, pogreške ne otkrivaju strukturu baze. Status: za provjeru. Dokaz: testovi masovnog dodjeljivanja i preširokog odgovora u CI.
- SIG-46 Integritet integracija i webhook poruka. Faza 2 do 4, kad dođu ISVU ili druge integracije. Potpis poruke, zaštita od ponavljanja iste poruke, idempotentna obrada, odbijanje zastarjele poruke, zapis što je integracija promijenila i povratak na ručni postupak kad sinkronizacija pogriješi. Status: nije, integracije nisu odobrene. Dokaz: ista poruka dvaput ne stvara dvostruki zapis, krivotvorena poruka pada.
- SIG-47 Sigurnost obavijesti i e-pošte. Faza 1 do 2. SPF, DKIM i DMARC za domenu slanja, obavijest ne sadrži tekst rada, ocjenu ni evidenciju, samo poziv na prijavu, poveznice kratko traju i ne nose ovlast, bez praćenja otvaranja pošte u pilotu. Status: za provjeru. Dokaz: provjera zapisa domene i pregled svake vrste obavijesti bez osjetljivog sadržaja.
- SIG-48 Zaglavlja preglednika i predmemorija osjetljivih stranica. Faza 1. Uz HSTS iz točke 6.4: Content Security Policy, zaštita od ugrađivanja u tuđi okvir, Referrer Policy, Permissions Policy, X-Content-Type-Options, stranice s radom i evidencijom ne spremaju se u dijeljenu predmemoriju, odjava čisti osjetljiv prikaz. Status: za provjeru. Dokaz: automatski test zaglavlja na stagingu i ručni test gumba natrag nakon odjave.
- SIG-49 Sigurnost lanca opskrbe softvera. Faza 1 do 2. Uz postojeće skeniranje u CI: zaključane verzije ovisnosti, popis sastavnica SBOM, GitHub Actions vezane uz točnu reviziju, najmanje ovlasti CI poslova, kratkotrajne vjerodajnice za deploy umjesto dugotrajnih tajni, zaštićena glavna grana, provjera podrijetla artefakta koji ide na staging. Status: djelomično. Dokaz: SBOM uz izdanje i pregled ovlasti svakog CI posla.
- SIG-50 Modeliranje prijetnji po funkciji. Faza 1, pa pri svakoj novoj funkciji. Za svaku funkciju koja dira rad, evidenciju, AI ili izvoz zapisuju se zlouporabe: tko napada, što želi, koji je najgori ishod za studenta, koja mjera to sprječava i koji test to dokazuje. Bez modela prijetnji funkcija ne ulazi u pilot. Status: plan. Dokaz: kratak zapis uz specifikaciju funkcije, pregledan prije gradnje.

### 12.2 Krug 2, inženjerstvo privatnosti, SIG-51 do SIG-60

Drugi krug gleda obveze obrade koje nisu DPA, DPIA i rokovi, što pokrivaju SIG-14 do SIG-20 i SIG-32.

- SIG-51 Evidencija aktivnosti obrade i karta tokova podataka. Faza 2. Evidencija prema čl. 30. GDPR-a za Ducturu kao izvršitelja i za uski dio gdje je voditelj, jer obrada nije povremena ni bez rizika, izuzeće za manje od 250 zaposlenih ne oslanja se bez provjere odvjetnika. Karta tokova prati svaku kategoriju od unosa do brisanja, uključujući dnevnike, kopije, izvoz i AI poziv. Status: nije. Dokaz: evidencija i karta slažu se s popisom podizvršitelja SIG-17, bez toka koji nigdje ne piše.
- SIG-52 Privatnost po zadanoj postavci po kolegiju. Faza 2 do 3. AI razine, provjera sličnosti, zaštita od automatizacije i finija granularnost loga zadano su isključeni i uključuju se samo odlukom fakulteta i nastavnika za kolegij, uz obavijest studentima prije uključivanja. Nova funkcija ne uključuje se tiho svim fakultetima deployom. Status: plan. Dokaz: novi kolegij kreće s isključenim opcijama, uključivanje ostavlja zapis tko je i kada odlučio.
- SIG-53 Pseudonimizacija izvan glavnog prikaza. Faza 2 do 3. Podrška, dnevnici pogrešaka i zbirna statistika rade s oznakom umjesto imena gdje je moguće, veza oznake i osobe čuva se odvojeno s užim pristupom. Pseudonimizirani podaci i dalje su osobni podaci. Zbirni prikaz malog kolegija potiskuje se kad bi broj otkrio pojedinca, prag odlučuje se u DPIA, ne pogađa se u kodu. Status: plan. Dokaz: pregled dnevnika i statistike bez izravnih identifikatora i test malog kolegija.
- SIG-54 Širenje ispravka. Faza 3. Kad se ispravi ime, kolegij, ocjena ili zapis evidencije, ispravak se širi na izvoz, indeks sličnosti, obavijesti i buduće kopije, a stare kopije istječu rotacijom uz zapis. Ispravak ocjene ide postupkom fakulteta, ne tihim uređivanjem, iz točke 3.3. Status: plan. Dokaz: test ispravka na testnom studentu kroz sva mjesta gdje se podatak pojavljuje.
- SIG-55 Studenti mlađi od 18 godina i dodatna ranjivost. Faza 2. Na prvoj godini mogu biti maloljetni studenti. Ductura ne prikuplja datum rođenja bez nužnosti, fakultet odlučuje o obavijesti i pravnoj osnovi, Lab privola za maloljetnike ne oslanja se na samostalnu privolu bez provjere. Posebne okolnosti studenta, na primjer prilagodba ispita, ne upisuju se u evidenciju bez osnove i užeg pristupa. Status: za provjeru s fakultetom i odvjetnikom. Dokaz: pisana odluka u DPIA, bez polja datuma rođenja u sustavu ako nije nužno.
- SIG-56 Pristupačnost kao uvjet poštenog postupka. Faza 1 do 3. Cilj WCAG 2.1 AA i EN 301 549 kao mjerilo: kontrast, tipkovnica, čitač zaslona, fokus, pogreške riječima, rad pri povećanju i na mobitelu, izjava o pristupačnosti i kontakt za prigovor. Hrvatski zakon o pristupačnosti proizvoda i usluga od 28.6.2025. prvenstveno pogađa usluge potrošačima i ima izuzeće za mikro poduzeća u uslugama, pa se izravna obveza za Ducturu provjerava, ali fakultet kao javno tijelo ima vlastite obveze koje ugovorom prenosi na dobavljača. Status: djelomično, kontrast je poznati nedostatak. Dokaz: provjera pristupačnosti pravog toka predaje i evidencije s pomoćnom tehnologijom, ne samo automatski sken.
- SIG-57 Kolačići i lokalna pohrana bez praćenja. Faza 1. U pilotu samo tehnički nužni kolačići i lokalna pohrana za prijavu i nacrt, bez analitike, piksela i oglasnih oznaka. Za kolačiće koji nisu nužni u Hrvatskoj treba prethodna privola prema Zakonu o elektroničkim komunikacijama, pa se ne uvode bez bannera s jednako lakim odbijanjem i nove procjene. Status: za provjeru. Dokaz: popis kolačića i lokalne pohrane prije prijave, bez zahtjeva prema trećim stranama za praćenje.
- SIG-58 Procjena prijenosa i zahtjevi vlasti prema podizvršiteljima. Faza 2. Za svakog podizvršitelja izvan EGP-a zapisuje se mehanizam prijenosa, je li certifikacija okvira EU i SAD važeća za tu uslugu, i postupak kad strana vlast zatraži podatke: obavijest fakultetu gdje je dopušteno, osporavanje preširokog zahtjeva, najmanji opseg otkrivanja. Status: nije. Dokaz: procjena prijenosa uz popis SIG-17, provjerena na dan potpisa, ne prepisana iz marketinga pružatelja.
- SIG-59 Zahtjevi tijela vlasti prema Ducturi. Faza 2. Pisani postupak za zahtjev policije, suda ili nadzornog tijela: provjera ovlasti i opsega, obavijest fakultetu kao voditelju osim kad je zabranjena, otkrivanje samo traženog, zapis zahtjeva i odgovora, odvjetnik prije otkrivanja sadržaja rada. Status: plan. Dokaz: postupak i vježba na izmišljenom zahtjevu.
- SIG-60 Sintetički i maskirani testni podaci. Faza 0 do 1. Staging, demo, Lab i pen test rade na izmišljenim podacima, produkcijski radovi ne kopiraju se u niže okruženje, demo se resetira i označava kao izmišljen, testni računi ne dijele se s pravim korisnicima. Status: za provjeru, veže se uz SIG-04. Dokaz: pregled staging baze bez pravih imena i radova, zapis resetiranja demo podataka.

### 12.3 Krug 3, ljudi, rad i otpornost, SIG-61 do SIG-70

Treći krug gleda tko održava sustav i što se događa kad ljudi, promjena ili vrh opterećenja zakažu, izvan incidenta iz SIG-23 i kopija iz SIG-21 i SIG-22.

- SIG-61 Životni ciklus pristupa ljudi i izvođača. Faza 2, pa stalno. Dolazak, promjena uloge i odlazak za zaposlenike i vanjske izvođače: pristup po ulozi, ukidanje isti dan pri odlasku, tromjesečni pregled tko ima pristup produkciji, repozitorijima, domeni i podizvršiteljima. Status: plan. Dokaz: popis pristupa s datumom pregleda, bez bivših izvođača.
- SIG-62 Pristup produkciji samo po potrebi. Faza 2. Nema stalnog svakodnevnog pristupa sadržaju radova, pristup se odobrava za zadatak i vrijeme, izvanredni pristup lomi staklo uz obavezan zapis i naknadni pregled, osoba koja deploya ne odobrava vlastitu kritičnu promjenu sama kad tim to dopušta. Status: plan, granica za malen tim pošteno se piše fakultetu. Dokaz: zapis svakog produkcijskog pristupa sadržaju, vidljiv fakultetu kroz dnevnik pristupa.
- SIG-63 Izlazak od podizvršitelja i koncentracija rizika. Faza 2 do 4. Uz izvoz fakulteta iz SIG-20 i SIG-33: što ako Supabase, Vercel ili AI pružatelj poskupi, promijeni uvjete ili prestane raditi. Podaci, privici, domena, DNS i autentifikacija moraju se moći preseliti, selidba se proba na testnom projektu, ne obećava se bez probe. Status: plan. Dokaz: probna selidba testnog fakulteta i zapis trajanja.
- SIG-64 Upravljanje ranjivostima i rokovi zakrpa. Faza 1, pa stalno. Rokovi po težini nalaza, kritično odmah, visoko u danima, ostalo u redovnom ciklusu, praćenje kraja podrške za runtime i biblioteke, iznimka od roka zapisuje se s razlogom i vlasnikom. Status: djelomično, skeniranje u CI radi. Dokaz: evidencija nalaza s datumima otvaranja i zatvaranja.
- SIG-65 Promjene u osjetljivim rokovima. Faza 3. Zamrzavanje nehitnih promjena u tjednima predaje i ispita pilot kolegija, prekidač za gašenje nove funkcije bez deploya, povratak na prethodnu verziju proban, migracije baze unatrag kompatibilne. Status: plan. Dokaz: proban povratak i gašenje funkcije na stagingu prije pilota.
- SIG-66 Nadzor dostupnosti bez sadržaja. Faza 2 do 3. Sintetička provjera prijave i spremanja na izmišljenom računu, upozorenja bez teksta rada u poruci, javna stranica stanja ili poruka fakultetu bez nagađanja uzroka, ciljevi dostupnosti tek kad su izmjereni. Status: plan. Dokaz: zapis upozorenja i mjerenja, bez osobnih podataka u kanalu upozorenja.
- SIG-67 Vrh opterećenja u roku predaje. Faza 2 do 3. Test opterećenja za istodobno pisanje, spremanje i predaju cijelog kolegija, sukob istodobnog uređivanja ne gubi tekst, red čekanja za izvoz i AI pozive ne blokira predaju, poruka studentu kaže je li predaja zaprimljena. Status: za provjeru. Dokaz: test opterećenja s brojevima i test sukoba verzija bez gubitka.
- SIG-68 Dijeljeno računalo i trag na uređaju. Faza 3. Student na fakultetskom ili tuđem računalu: automatsko zaključavanje nakon neaktivnosti, nacrt u lokalnoj pohrani šifriran ili brisan pri odjavi, upozorenje pri preuzimanju i kopiranju, preuzeta datoteka ne ostaje kao jedini primjerak predaje. Status: za provjeru. Dokaz: test odjave na dijeljenom profilu preglednika, sljedeći korisnik ne vidi nacrt ni povijest rada.
- SIG-69 Kopije otporne na ucjenjivački softver. Faza 2. Uz SIG-21 i SIG-22: barem jedna kopija nepromjenjiva u roku zadržavanja ili izdvojena od produkcijskih vjerodajnica, odvojene vjerodajnice i 2FA za upravljanje kopijama, zaštita od brisanja projekta, provjera da vraćena kopija ne vraća zlonamjerni sadržaj. Status: nije. Dokaz: pokušaj brisanja kopije produkcijskim računom pada, povratak radi.
- SIG-70 Socijalni inženjering prema podršci. Faza 2 do 3. Podrška ne resetira pristup, ne šalje izvoz i ne mijenja ulogu na temelju e-pošte ili poziva bez provjere identiteta kroz fakultet ili prijavljen račun, zahtjevi koji žure tretiraju se kao sumnjivi, osoblje se obučava na izmišljenim primjerima. Status: plan. Dokaz: postupak podrške i zapis obuke, testni lažni zahtjev odbijen.

### 12.4 Krug 4, integritet dokaza, AI i pošten postupak, SIG-71 do SIG-80

Četvrti krug gleda može li se evidencija obraniti u sporu i je li postupak pošten prema studentu, izvan hash lanca iz SIG-11 i znaka za zalijepljeni dio iz SIG-29.

- SIG-71 Integritet vremena i spor oko roka. Faza 2 do 3. Sat poslužitelja sinkroniziran, vrijeme se čuva u UTC i prikazuje u vremenskoj zoni fakulteta, redni broj događaja ne ovisi samo o satu, potvrda predaje nosi vrijeme, hash i kolegij, paket za spor oko roka izvozi se bez tuđih podataka. Status: djelomično. Dokaz: test prijelaza ljetnog i zimskog vremena i izvoz paketa za spor.
- SIG-72 Grupni rad i pripisivanje doprinosa. Faza 3 do 4, kad grupni rad uđe u pravi tok. Svaki doprinos veže se uz prijavljenog člana, istodobno uređivanje ne prepisuje tuđi dio bez traga, uklanjanje člana ne briše njegov doprinos ni evidenciju, nastavnik vidi doprinose bez zaključka tko je zaslužio ocjenu. Status: djelomično u kodu, kartica doprinosa nije spojena u produkciji prema pregledu. Dokaz: test sukoba, uklanjanja člana i prikaza doprinosa na stagingu.
- SIG-73 Ubrizgavanje uputa kroz tekst i izvore prema AI modelu. Faza 3, prije AI razina 2 i 3 s vanjskim pružateljem. Tekst studenta, uvezeni dokument i dohvaćeni izvor tretiraju se kao podaci, ne kao upute sustavu, AI nema alate koji šalju poštu, brišu ili izvoze, izlaz modela prikazuje se kao nepouzdan sadržaj bez aktivnih poveznica i slika koje otkrivaju podatke. Status: plan. Dokaz: testni dokument sa skrivenom uputom ne mijenja ponašanje sustava i ne otkriva tuđe podatke.
- SIG-74 Ponovljivost AI prijedloga. Faza 3. Evidencija bilježi AI razinu, pružatelja, model i verziju predloška upute, prihvaćen ili odbijen prijedlog i deklaraciju studenta, promjena modela kod pružatelja najavljuje se i testira prije puštanja fakultetima. Bez zapisa modela naknadno se ne može objasniti što je student vidio. Status: plan. Dokaz: izvoz evidencije pokazuje model i verziju za svaki prijedlog.
- SIG-75 Provjera poštenja pravila znaka i AI prijedloga. Faza 3, pa svaki semestar. Pravila se testiraju na diktiranju, pomoćnoj tehnologiji, mobilnom pisanju, hrvatskom kao drugom jeziku i dijalektu, na sintetičkim ili privolom prikupljenim primjerima, razlike u učestalosti znaka po načinu unosa pregledavaju se i prag se ispravlja. Nalaz je signal za razgovor, ne presuda. Status: plan, veže se uz SIG-29 i SIG-36. Dokaz: zapis mjerenja po načinu unosa, bez dijagnoze studenta u evidenciji.
- SIG-76 Pošten postupak i brisanje znaka kad je student oslobođen sumnje. Faza 3. Student dobiva obavijest što se tvrdi, vidi istu evidenciju, ima rok za očitovanje i žalbu po pravilima fakulteta, odluku donosi čovjek, a kad se sumnja odbaci znak se uklanja iz prikaza i ne prati studenta na druge kolegije. Status: plan, odluka fakulteta. Dokaz: postupak u ugovoru i test uklanjanja znaka nakon odluke.
- SIG-77 Zadržavanje zbog postupka nasuprot brisanju. Faza 3. Kad traje žalba ili stegovni postupak, brisanje se zaustavlja samo za taj rad i samo do kraja postupka, uz zapis tko je odobrio i kada istječe, ostali podaci brišu se po roku. Status: plan. Dokaz: test zadržavanja jednog rada dok se drugi briše po roku.
- SIG-78 Metapodaci izvoza i ubrizgavanje formula. Faza 2 do 3. Izvezeni DOCX i PDF ne nose skrivenu povijest revizija, ime autora računala ni komentare koji nisu dio izvoza, CSV i proračunske tablice neutraliziraju ćelije koje počinju kao formula, izvoz studenta ne sadrži interne oznake o njemu. Status: za provjeru. Dokaz: pregled metapodataka izvoza i test ćelije s formulom.
- SIG-79 Autorska prava u izvještaju sličnosti. Faza 4, s provjerom sličnosti iz SIG-35. Izvještaj pokazuje najkraći ulomak nužan za usporedbu, izvor se navodi, tuđi tekst ne umnožava se u korpus bez ugovora ili druge osnove, student vidi isti izvještaj i može se očitovati. Status: prototip izvan produkcije. Dokaz: pravna provjera opsega ulomaka i ugovor za korpus prije indeksiranja.
- SIG-80 Prava studenta na vlastiti rad. Faza 2. Uvjeti korištenja ne prenose autorska prava na Ducturu, licenca je samo za rad sustava, objava u repozitoriju fakulteta zasebna je odluka i obavijest, rad se ne koristi za treniranje ni marketing, primjeri za prodaju samo izmišljeni ili uz izričitu privolu. Status: plan, u uvjetima iz SIG-14. Dokaz: odredba u uvjetima koju je provjerio odvjetnik, bez skrivenog prijenosa prava.

### 12.5 Krug 5, upravljanje, nabava i rast, SIG-81 do SIG-90

Peti krug gleda obveze koje dolaze od države, nabave i rasta izvan certifikata iz SIG-38 i godišnjeg pen testa iz SIG-39.

- SIG-81 NIS2 i Zakon o kibernetičkoj sigurnosti. Faza 2, procjena prije prvog ugovora. Hrvatska je sustav obrazovanja uključila u Zakon o kibernetičkoj sigurnosti NN 14/2024 i Uredbu NN 135/2024, kategorizaciju ključnih i važnih subjekata radi nadležno tijelo, ne subjekt sam. Ductura kao mali dobavljač vjerojatno nije izravni obveznik po veličini, ali fakultet obveznik može ugovorom prenijeti zahtjeve sigurnosti lanca opskrbe i prijave incidenata. Status: za provjeru odvjetnika, ne tvrditi obvezu ni izuzeće bez procjene. Dokaz: pisana procjena primjenjivosti i ugovorne odredbe koje iz nje slijede.
- SIG-82 Kvalificirani vremenski žig i pečat, procjena. Faza 3 do 4. Uz potpis predaje iz SIG-11 procjenjuje se treba li kvalificirani vremenski žig ili elektronički pečat prema eIDAS okviru za jaču dokaznu snagu, pružatelj s pouzdanog popisa, prema van ide samo otisak, ne tekst rada, trošak po predaji računa se prije obećanja fakultetu. Status: plan, odluka po cijeni i zahtjevu fakulteta. Dokaz: procjena s cijenom i probni žig provjerljiv izvan sustava.
- SIG-83 Predaja u arhivu fakulteta s metapodacima. Faza 3, uz SIG-33. Paket predaje ima popis datoteka s otiscima, metapodatke kolegija, studenta i roka, format koji fakultet može čitati bez Ductura računa, potvrdu primitka fakulteta tek nakon koje Ductura briše svoju kopiju po ugovoru. Status: plan. Dokaz: probni paket otvoren bez Ductura sustava, otisci se slažu s popisom.
- SIG-84 Kontinuitet poslovanja i ključna osoba. Faza 2 do 4. Uz zamjenu za incident iz SIG-23: pristup u nuždi do domene, repozitorija, podizvršitelja i banke, dokumentacija za nastavak rada, ovlasti ako Daniel dulje nije dostupan, bez dijeljenja lozinki u porukama. Status: plan. Dokaz: proba pristupa u nuždi i zapis tko što može, bez otkrivanja tajni u dokumentu.
- SIG-85 Domena, DNS i certifikati. Faza 1 do 2. Registrar s 2FA i zaključavanjem prijenosa, DNS zapisi pod promjenom uz zapis, CAA zapis, praćenje isteka certifikata, uklanjanje zastarjelih poddomena koje bi netko mogao preuzeti, odvojene poddomene za staging i sadržaj korisnika. Status: za provjeru. Dokaz: pregled domene i poddomena, upozorenje prije isteka certifikata radi.
- SIG-86 Službenik za zaštitu podataka za Ducturu, procjena. Faza 2. Uz službenika fakulteta iz SIG-15 procjenjuje se treba li budući d.o.o. vlastitog službenika prema čl. 37. GDPR-a, jer je temeljna djelatnost sustavno praćenje procesa pisanja i opseg raste s brojem fakulteta. Daniel ne može biti službenik samome sebi bez sukoba uloga, vanjski službenik opcija je za cijenu. Status: za provjeru odvjetnika prije ugovora. Dokaz: pisana procjena i, ako treba, imenovanje s kontaktom u politici privatnosti.
- SIG-87 Izvještaj o transparentnosti. Faza 4, godišnje nakon prvog plaćenog pilota. Zbirno i bez osobnih podataka: incidenti, zahtjevi tijela vlasti, promjene podizvršitelja, dostupnost, brisanja po roku i pen test status bez detalja ranjivosti. Mali brojevi potiskuju se po SIG-53. Status: plan. Dokaz: objavljen izvještaj koji se slaže s evidencijom incidenata.
- SIG-88 Rast izvan Hrvatske po ćelijama. Faza 4. Nova država znači procjenu lokalnog prava, jezika obavijesti, mjesta obrade u EU i odvajanja podataka po fakultetu ili državi, bez spajanja korpusa i statistike preko granica po zadanoj postavci. Podaci ostaju u EU, prodaja izvan EU traži novu procjenu prijenosa prije ponude. Status: plan. Dokaz: procjena po državi prije prvog ugovora u toj državi.
- SIG-89 Sigurnost uređaja ljudi koji održavaju sustav. Faza 1 do 2. Prijenosna računala s pristupom produkciji imaju šifriran disk, automatsko zaključavanje, ažuriran sustav i zaštitu od zlonamjernog softvera, radovi studenata ne spremaju se lokalno, izgubljen uređaj prijavljuje se i pristup se ukida isti dan. Status: za provjeru. Dokaz: popis uređaja s postavkama, bez sadržaja radova na njima.
- SIG-90 Nepromjenjiv sigurnosni dnevnik. Faza 2 do 3. Sigurnosni dnevnik i dnevnik pristupa čuvaju se odvojeno od produkcijske baze, u EU, s zaštitom od brisanja i izmjene u roku zadržavanja, administrator aplikacije ne može obrisati zapis vlastite radnje, integritet dnevnika provjerava se otiskom. Status: plan, nadogradnja na SIG-10 i točku 6.3. Dokaz: pokušaj izmjene zapisa pada ili se otkriva provjerom, student i dalje vidi svoj dnevnik pristupa.

### 12.6 Zašto je prvo istraživanje stalo na 90

Napomena drugog proširenja, 24.12.2026.: ovo zaustavljanje nadvladano je novim lećama u točkama 12.7 do 12.11, SIG-91 do SIG-140. Tekst ispod ostaje kao zapis zašto se tada stalo i koje je pravilo vrijedilo.

Šesti krug pokušan je s četiri leće: opći katalozi kontrola, dodatne vrste napada, dodatne GDPR članke i funkcije rasta. Kandidati su odbačeni jer se ponavljaju ili nisu odluka:

- OWASP Top 10 i ASVS stavku po stavku: pokriveno kroz SIG-06 do SIG-12, SIG-41 do SIG-50 i pen test SIG-25. Popisivanje svake stavke kataloga ne dodaje novu mjeru za Ducturu.
- ISO 27001 Annex A i SOC 2 kriteriji stavku po stavku: pokriveno kroz SIG-38, SIG-61 do SIG-65 i SIG-84. Katalog postaje posao tek kad se gradi ISMS nakon prvog plaćenog pilota.
- GDPR članak po članak: pokriveno kroz SIG-14 do SIG-20, SIG-32, SIG-51 do SIG-60 i SIG-86. Daljnje nabrajanje članaka bez nove obrade ponavljanje je.
- Dodatne vrste pen testa, mobilna izvorna aplikacija i test socijalnog inženjeringa kao zasebna kupnja: izvorne mobilne aplikacije nema, socijalni inženjering pokriva SIG-70, opseg pen testa već je u SIG-25.
- Detektor s bodovanjem, nadzor ispita kamerom i zaključavanje uređaja za redovito pisanje: izvan odluke, granice su u točki 4.5 i SIG-40. Istraživanje ih ne vraća kroz sigurnosna vrata.
- Šifriranje po studentu, drugi dobavljač kopija i postkvantna kriptografija: varijante SIG-34, SIG-21, SIG-63 i SIG-69, bez novog rizika dok se ne odluči pružatelj i trošak.
- Plaćanje karticom i PCI opseg: Ductura prodaje fakultetima na račun, kartično plaćanje nije odlučeno. Ako dođe, radi se kroz tuđi checkout bez dodira s brojem kartice i tada dobiva vlastitu stavku.
- Program nagrada za prijavljene ranjivosti: prijava ranjivosti već je u točki 9, nagrade imaju smisla tek nakon pen testa SIG-25 i s proračunom, inače donose prijave koje malen tim ne može obraditi.

Pravilo zaustavljanja: nova stavka ulazi samo ako ima vlastiti rizik, vlastitu mjeru i vlastiti dokaz završetka, različit od postojećih 90. Kad kandidati to više nemaju, daljnje nabrajanje glumi temeljitost i razvodnjava redoslijed. Sljedeće proširenje ima smisla tek uz novu odluku: AAI produkcija, AI pružatelj, zajednički korpus, desktop, kartično plaćanje, nova država ili nalaz pen testa.

### 12.7 Krug 6, platforma i okruženja u dubinu, SIG-91 do SIG-100

Šesti krug gleda postavke konkretnih platformi na kojima Ductura stoji i alate kojima se gradi. To nije ponavljanje općih ovlasti iz SIG-06 do SIG-12 ni lanca opskrbe iz SIG-49: ovdje je svaka stavka jedna postavka koja u praksi zaobilazi inače dobru zaštitu.

- SIG-91 Pogledi i funkcije baze koje zaobilaze RLS. Faza 1, blokira prave podatke. Postgres pogled prema zadanoj postavci radi s pravima vlasnika, a funkcija označena SECURITY DEFINER s povišenim pravima, pa oboje može vratiti tuđe retke iako tablice imaju RLS iz SIG-07. Svaki pogled nad tablicom s radovima ima security_invoker, svaka funkcija izložena kroz API ima provjeru pozivatelja i fakulteta, pravo izvršavanja oduzima se ulogama kojima ne treba, proširenja koja iz baze dohvaćaju URL ne primaju korisnički URL. Status: za provjeru. Dokaz: popis pogleda i funkcija s postavkama, test da studentska uloga kroz svaki pogled i funkciju vidi samo svoje retke.
- SIG-92 Realtime kanali, broadcast i presence. Faza 1 do 3, prije Nastave i grupnog rada uživo. Pretplata na promjene redaka poštuje RLS samo ako je politika čitanja uska, a broadcast i presence kanali zasebna su vrata: ime kanala s identifikatorom kolegija nije ovlast. Pridruživanje kanalu provjerava članstvo na poslužitelju, presence pokazuje najmanje što treba, bez točnog vremena zadnje aktivnosti svima, poruke kanala ne nose tekst rada. Status: za provjeru. Dokaz: test pridruživanja tuđem kanalu pada, student ne vidi presence drugog kolegija.
- SIG-93 Vercel preview okruženja. Faza 0 do 1, odmah. Svaki push grane stvara preview s vlastitim URL-om koji je prema zadanoj postavci javno dostupan, a stari preview ostaje živ i spojen na bazu koju je tada koristio. Deployment Protection uključen je barem u standardnom opsegu, preview ima vlastitu bazu i ključeve bez produkcijskih tajni, poveznice za dijeljenje i tajna za zaobilaženje zaštite u automatizaciji vode se kao vjerodajnice s vlasnikom i istekom, stari previewi brišu se po pravilu. Status: za provjeru. Dokaz: popis preview URL-ova bez prijave vraća zaštitu, ne aplikaciju, pregled varijabli preview okruženja bez produkcijskih ključeva.
- SIG-94 Popis dopuštenih adresa povratka nakon prijave. Faza 1. Adrese na koje autentifikacija smije vratiti korisnika s tokenom navode se točno, bez zamjenskog znaka koji pokriva sve poddomene i sve previewe, jer širok uzorak šalje token na bilo koji projekt istog tima. Isto vrijedi za poveznice za oporavak i pozivnice. Status: za provjeru. Dokaz: test povratka na nedopuštenu adresu pada, popis adresa pregledan uz SIG-93.
- SIG-95 Treće strane u pregledniku. Faza 1. Fontovi, CDN, nadzor pogrešaka, snimanje sesije, karte i ugrađeni sadržaj u pregledniku šalju IP adresu i adresu stranice trećoj strani i mogu vidjeti sadržaj zaslona. U pilotu nema snimanja sesije ni reprodukcije zaslona, nadzor pogrešaka maskira tekst rada i polja unosa, fontovi se poslužuju s vlastite domene ili uz zapis u popisu podizvršitelja, svaki vanjski zahtjev prije prijave popisan je. Status: za provjeru, veže se uz SIG-57. Dokaz: popis mrežnih zahtjeva stranice rada bez trećih strana koje vide sadržaj, test pogreške bez teksta rada u izvještaju.
- SIG-96 AI alati za kodiranje i oblaci pisaca koda. Faza 0 do 2, stalno. Ductura se gradi kroz mnogo AI sesija, pa su ti alati dio sigurnosne površine iako ne vide studentske podatke: kod, upute i zapisi sesija odlaze pružatelju, indeksiranje repozitorija stvara vektorske prikaze koda, uvjeti o treniranju i čuvanju ovise o planu računa, potrošački plan nije isto što i poslovni. Pravila: pravi studentski podaci, tajne i produkcijski zapisi nikad u uputu ni sesiju, plan računa s isključenim treniranjem gdje postoji, popis alata i planova uz popis podizvršitelja kad alat može vidjeti osobne podatke, brisanje indeksa repozitorija pri odlasku izvođača. Status: za provjeru. Dokaz: popis AI alata s planom i postavkom treniranja, pravilo zapisano za svaku sesiju.
- SIG-97 security.txt i koordinirano otkrivanje ranjivosti. Faza 1 do 2. Uz kontakt za prijavu iz točke 9: datoteka na /.well-known/security.txt prema RFC 9116 s kontaktom i datumom isteka koji se obnavlja prije isteka, politika otkrivanja s opsegom, rokom potvrde primitka, sigurnim utočištem za dobronamjernog prijavitelja i dogovorenim rokom objave. Istekla datoteka znak je nemara koji fakultet vidi. Status: plan. Dokaz: datoteka radi na domeni aplikacije, testna prijava dobiva potvrdu u roku iz politike.
- SIG-98 Metapodaci učitanih datoteka. Faza 1, prije pravih privitaka. Fotografija crteža ili terena nosi EXIF s GPS položajem, vremenom i uređajem, DOCX i PDF nose autora, povijest izmjena i komentare, a to nije sadržaj koji je student htio predati. Učitavanje uklanja metapodatke koji nisu nužni za ocjenjivanje ili studenta upozorava prije predaje, izvorna datoteka ne dijeli se dalje s metapodacima, uklanjanje ne smije uništiti sadržaj rada. Različito od SIG-78, koji čisti izvoz. Status: za provjeru. Dokaz: testna fotografija s GPS-om i DOCX s poviješću nakon učitavanja nemaju te podatke, sadržaj ostaje čitljiv.
- SIG-99 Offline rad, PWA i predmemorija preglednika. Faza 2 do 3, ako se offline ili instalabilna web aplikacija uvodi. Service worker može posluživati staru verziju aplikacije s poznatom ranjivošću i spremati odgovore API-ja s tuđim sadržajem na dijeljenom računalu. Pravila: odgovori s radom i evidencijom ne spremaju se u predmemoriju, nova verzija preuzima kontrolu po pravilu s obavijesti, odjava čisti lokalne podatke, nacrt offline šifriran je ili vezan uz sesiju. Status: plan, ovisi o odluci o offline radu. Dokaz: test odjave i nadogradnje verzije na dijeljenom profilu, sljedeći korisnik ne vidi ništa tuđe.
- SIG-100 Lekta i dohvaćanje citata, što točno izlazi. Faza 2 do 3. Jezična provjera razine 1 i provjera citata šalju sadržaj izvan editora: cijeli tekst, odlomak ili samo naslov traženog izvora, a naslov sam otkriva temu rada. Za svaki takav poziv zapisuje se što izlazi, kome, čuva li se i trenira li se na njemu, student vidi oznaku kad tekst ide na poslužitelj, lokalna analiza u pregledniku ostaje lokalna i to se može dokazati mrežnim zapisom. Vanjski bibliografski servisi podizvršitelji su ako vide osobne podatke. Status: djelomično, Lekta je integrirana, tok podataka za provjeru. Dokaz: karta tokova za razinu 1 i citate slaže se s popisom SIG-17, test razine 0 i lokalne analize bez vanjskog poziva.

### 12.8 Krug 7, životni ciklus identiteta i prava u praksi, SIG-101 do SIG-110

Sedmi krug gleda što se događa s računom kroz godine studija i kako prava iz točke 3.3 rade kad ih netko stvarno zatraži. Prijava i sesije pokrivaju SIG-08 i SIG-12, ovdje je život računa.

- SIG-101 AAI atributi i OIB koji se ne prima. Faza 2, prije produkcijske AAI prijave, blokira prave podatke. Shema AAI@EduHr među atributima koje davatelj identiteta mora imati navodi i hrEduPersonOIB i hrEduPersonUniqueNumber, što ne znači da ih Ductura smije tražiti ili primiti. Ductura u metapodacima traži samo nužne atribute, OIB i broj kartice izričito ne traži, ako atribut ipak stigne odbacuje se prije zapisa i ne ulazi u dnevnik, pogrešku ni izvoz, trajni identifikator bira se tako da ne nosi OIB u sebi. Status: za provjeru sa Srcem i pilot fakultetom. Dokaz: popis traženih atributa s razlogom za svaki, test prijave s OIB atributom završava bez OIB-a igdje u bazi i dnevnicima.
- SIG-102 Isti čovjek, više konteksta. Faza 2 do 3. Student na dva fakulteta, nastavnik koji je i student, promjena imena ili e-pošte, dvostruki račun iz demo i pravog identiteta. Konteksti fakulteta ostaju odvojeni, spajanje računa radi se uz provjeru i zapis i ne spaja radove preko fakulteta, promjena imena širi se po SIG-54 bez brisanja povijesti evidencije. Status: plan. Dokaz: test dvaju konteksta istog čovjeka bez curenja radova i test spajanja dvostrukog računa.
- SIG-103 Upis, ispis i prijenos kolegija u novu akademsku godinu. Faza 2 do 3. Student koji ispiše kolegij gubi pristup tuđim radovima i grupi, ali zadržava pristup vlastitoj predaji do kraja žalbe, kopiranje kolegija u novi semestar ne kopira studente, radove ni komentare, sinkronizacija upisa s ISVU ne briše predani rad kad zapis kasni. Status: plan, ISVU nije odobren. Dokaz: test ispisa, kopiranja kolegija i zakašnjele sinkronizacije bez gubitka predaje.
- SIG-104 Odlazak nastavnika, zamjena i vanjski mentor. Faza 2 do 3. Nastavnik koji ode s fakulteta gubi pristup radovima danom odlaska, zamjena dobiva pristup odlukom fakulteta uz zapis koji student vidi u dnevniku pristupa, vanjski mentor i član povjerenstva dobivaju pristup samo jednom radu i na rok, pristup istječe sam. Status: plan. Dokaz: test isteka vanjskog pristupa i prijenosa kolegija na zamjenu.
- SIG-105 Pristup nakon završetka studija. Faza 3. Diplomirani student ima rok u kojem izvozi vlastite radove i evidenciju prije brisanja po SIG-18, obavijest ide prije isteka, fakultet odlučuje o arhivi po SIG-83, Ductura ne drži račun zauvijek radi izvoza. Status: plan, odluka s fakultetom. Dokaz: vježba izvoza i brisanja na testnom diplomiranom računu.
- SIG-106 Zabrana glumljenja korisnika. Faza 1 do 2. Podrška i owner ne prijavljuju se kao student ili nastavnik i ne postoji funkcija prikaza kao drugi korisnik bez traga. Pomoć se radi na testnom računu ili uz zapisani pristanak i zapis u dnevniku pristupa koji student vidi, po SIG-62. Status: plan. Dokaz: pregled koda i ovlasti bez funkcije glumljenja, zapis svakog izvanrednog pristupa.
- SIG-107 Oporavak računa i resetiranje druge provjere. Faza 2. Izgubljen drugi faktor ne rješava se e-poštom ni pozivom podršci, po SIG-70, nego provjerom kroz fakultet ili AAI davatelja, kodovi za oporavak čuvaju se kao hash i vrijede jednom, resetiranje poništava stare sesije i ostavlja zapis, owner oporavak ima unaprijed zapisan postupak bez dijeljenja lozinki. Status: plan. Dokaz: vježba oporavka administratora i odbijen lažni zahtjev.
- SIG-108 Zahtjev za pristup podacima u praksi. Faza 2 do 3, uz SIG-32. Identitet se provjerava prijavom, bez traženja kopije osobne iskaznice, odgovor redaktira tuđe podatke iz grupnog rada i komentara, rok od mjesec dana i produljenje vode se u evidenciji zahtjeva, očito neutemeljen ili pretjeran zahtjev rješava fakultet kao voditelj, Ductura isporučuje podatke u roku iz DPA. Status: plan. Dokaz: vježba zahtjeva na testnom studentu s grupnim radom, redakcija tuđih imena provjerena.
- SIG-109 Verzije obavijesti i dokaz što je student vidio. Faza 2 do 3. Obavijest o obradi, pravila AI razine i uvjeti imaju verziju i datum, sustav bilježi koju je verziju korisnik vidio pri prvoj prijavi i pri bitnoj promjeni, bitna promjena svrhe ne uvodi se tiho novom verzijom teksta nego novom procjenom po točki 4.3. Kratke obavijesti u trenutku radnje, na primjer prije slanja teksta AI pružatelju, dio su obavijesti, ne ukras. Status: plan. Dokaz: izvoz zapisa verzije obavijesti za testnog korisnika.
- SIG-110 Upis ocjene natrag i usklađivanje. Faza 3 do 4, kad ISVU integracija bude odobrena. Ocjena se u službenu evidenciju upisuje samo odlukom nastavnika uz dodatnu potvrdu po SIG-09, prijenos je idempotentan po SIG-46, neslaganje Ductura i ISVU zapisa prijavljuje se fakultetu i ne rješava tihim prepisivanjem, ISVU ostaje izvor istine ako fakultet tako odredi. Status: nije, integracija nije odobrena. Dokaz: test dvostrukog upisa i izvještaj neslaganja na testnim podacima.

### 12.9 Krug 8, Nastava, analitika i ljudi u tekstu, SIG-111 do SIG-120

Osmi krug gleda funkcije koje diraju odnos nastavnika i studenta uživo i sadržaj koji ljudi upisuju jedni o drugima. Evidenciju nakon predaje pokrivaju SIG-10, SIG-11 i SIG-29 do SIG-30, ovdje je pogled uživo i analitika.

- SIG-111 Nastava uživo, pogled nastavnika u rad u nastajanju. Faza 3, prije puštanja Nastave pravim kolegijima. Nastavnik vidi rad u aplikaciji, ne cijeli zaslon, student vidi jasnu oznaku kad ga nastavnik gleda i tko ga gleda, gledanje se zapisuje u dnevnik pristupa, snimanje sesije zadano je isključeno i uključuje se samo odlukom fakulteta uz obavijest i rok brisanja, student koji ne želi pogled uživo ima put koji odlučuje fakultet bez kazne u ocjeni. Status: plan, funkcija odlučena, sigurnosni uvjeti za provjeru. Dokaz: test oznake, dnevnika i isključenog snimanja na stagingu, obavijest studentima prije prvog sata.
- SIG-112 Analitika nastavnika kao nadzor zaposlenika. Faza 3 do 4. Prikazi za dekana i upravu o tome koliko nastavnik komentira, koliko brzo ocjenjuje i kad radi jesu obrada podataka zaposlenika, ne samo studenata. Zadano se ne grade rang liste nastavnika, zbirni prikazi imaju svrhu, pravnu osnovu fakulteta kao poslodavca i obavijest nastavnicima, mali kolegiji potiskuju se po SIG-53. Status: plan, granica prije gradnje upravljačkih prikaza. Dokaz: odluka u DPIA o tome koji se prikazi ne grade, pregled prikaza bez podataka po nastavniku gdje svrha to ne traži.
- SIG-113 Predviđanje rizika od odustajanja i slična analitika učenja. Faza 4, zadano ne. Bod rizika za studenta, predviđanje ocjene ili upozorenje upravi na temelju evidencije pisanja nova je svrha i profiliranje ranjive skupine, a uz ocjenjivanje može promijeniti klasifikaciju po aktu o UI-ju. Ne gradi se bez zasebne DPIA, pravne osnove fakulteta, provjere poštenja i odluke Daniela, evidencija nastanka rada ne prodaje se kao predviđanje. Status: nije i zadano ne. Dokaz: zapis granice u ugovoru i DPIA, bez bodova rizika u proizvodu.
- SIG-114 Otkrivanje nevolje u tekstu studenta. Faza 2 do 3. Student u radu može napisati o samoozljeđivanju, nasilju ili teškim prilikama. Ductura ne skenira tekstove automatski tražeći takve sadržaje i to se ne obećava, nastavnik koji to vidi postupa po pravilima fakulteta, postupak i kontakt fakulteta zapisani su u materijalu obuke iz SIG-26, pristup takvom radu ne širi se izvan mentora i nastavnika. Status: plan, odluka fakulteta. Dokaz: uputa u obuci i ugovoru, bez automatskog skeniranja u proizvodu.
- SIG-115 Uznemiravanje u komentarima i grupnom radu. Faza 3. Student može prijaviti komentar ili ponašanje u grupi, prijava ide nastavniku ili fakultetu, sporni sadržaj može se sakriti iz prikaza uz očuvanje zapisa za postupak, uklanjanje člana grupe ne briše trag po SIG-72, Ductura ne moderira sadržaj umjesto fakulteta. Status: plan. Dokaz: test prijave, skrivanja i očuvanog zapisa na stagingu.
- SIG-116 Tuđi podaci u istraživačkim radovima. Faza 3. Intervjui, ankete i terenski rad unose podatke ispitanika koji nisu korisnici sustava. Upute studentu traže pseudonimizaciju ispitanika u tekstu i privicima, privole ispitanika ne učitavaju se bez nužnosti i užeg pristupa, referenca na etičko odobrenje bilježi se bez sadržaja privola, brisanje na zahtjev ispitanika ide kroz fakultet. Status: plan, uputa s fakultetom. Dokaz: uputa u sučelju i obavijesti, test brisanja privitka s podacima ispitanika.
- SIG-117 Diktiranje i glas. Faza 3 do 4, ako se glasovni unos gradi. Zvuk se ne sprema, glasovni otisak ne stvara se i ne koristi za prepoznavanje govornika, pretvaranje govora u tekst na uređaju prvi je izbor, oblak za pretvaranje podizvršitelj je s DPA i obavijesti prije uključivanja, diktirani tekst u evidenciji označen je kao diktiran bez kazne u znaku po SIG-75. Status: plan. Dokaz: test bez spremljenog zvuka i popis tokova ako se koristi oblak.
- SIG-118 Formule i tehnički crtež, prikaz bez izvršavanja. Faza 3 do 4, s tehničkim pisanjem. LaTeX, MathML i SVG crtež prikazuju se u izoliranom prikazu bez skripti i vanjskih referenci, svaka izmjena crteža verzija je kao tekst, crtež ima tekstualni opis za čitač zaslona, izvoz formule ne nosi aktivan sadržaj. Različito od opće sanitizacije SIG-42 jer je ovdje izvor studentov tehnički sadržaj koji mora ostati vjeran. Status: plan, funkcija odlučena 22.12. Dokaz: testni crtež i formula sa skrivenom skriptom prikazuju se bez izvršavanja, verzije crteža u evidenciji.
- SIG-119 Javna provjera potvrde predaje bez otkrivanja rada. Faza 3. QR kod ili poveznica na potvrdi predaje, ako se uvede, provjerava samo da potvrda postoji i slaže se s otiskom, bez naslova rada, imena studenta i ocjene, pogađanje tuđe potvrde ograničeno je i ne otkriva postoji li rad. Status: plan, ovisi o obliku potvrde. Dokaz: test provjere bez osobnih podataka i test pogađanja.
- SIG-120 Pretraga unutar aplikacije bez curenja kroz isječke. Faza 2 do 3. Pretraga radova, komentara i evidencije poštuje ovlasti i u isječku rezultata, broj rezultata ne otkriva tuđe radove, indeks pretrage briše se s radom po SIG-19, pretraga preko fakulteta ne postoji zadano. Status: za provjeru. Dokaz: test pretrage tuđeg pojma bez rezultata i bez broja koji odaje postojanje.

### 12.10 Krug 9, AI pružatelj i korpus u dubinu, SIG-121 do SIG-130

Deveti krug ulazi u detalje koji odlučuju smije li tekst uopće otići AI pružatelju i smije li se graditi korpus sličnosti. Opći ugovor i zabrana treniranja pokrivaju SIG-17 i SIG-28, ovdje su iznimke koje tu zabranu u praksi probijaju.

- SIG-121 Nulto čuvanje kod AI pružatelja, dokaz i iznimke. Faza 2 do 3, prije AI razina 2 i 3. Bez dogovora pružatelji upite i odgovore često čuvaju do 30 dana radi nadzora zlouporabe, nulto čuvanje kod većih pružatelja odobrava se na zahtjev i ne pokriva sve značajke, označeni sadržaj može se čuvati dulje. Ductura traži pisano odobrenje ili postavku za svoj račun, popis iznimki ulazi u DPIA i obavijest studentima, tvrdnja fakultetu glasi točno onoliko koliko iznimke dopuštaju. Status: plan, ovisi o izboru pružatelja. Dokaz: pisana potvrda pružatelja za račun i značajke koje Ductura koristi, bez oslanjanja na marketinšku stranicu.
- SIG-122 Zabrana značajki s trajnim stanjem kod AI pružatelja. Faza 3. Datoteke, vektorska spremišta, grupna obrada, razgovori i predmemorija upita kod pružatelja čuvaju sadržaj izvan jednog poziva i često su izvan nultog čuvanja, zastavica u kodu da se odgovor ne sprema nije ugovor o nultom čuvanju. Ductura koristi samo pozive bez trajnog stanja, predmemorija upita isključena je ili zapisana s rokom, svaka nova značajka pružatelja prolazi provjeru prije uključivanja. Status: plan. Dokaz: pregled koda poziva pružatelju i postavki računa, test bez spremljenog stanja.
- SIG-123 Vektorski prikazi teksta jesu osobni podaci. Faza 4, s provjerom sličnosti i svakom semantičkom pretragom. Ugrađeni vektori odlomaka čuvaju značenje i istraživanja pokazuju da se iz njih izvorni tekst može u velikoj mjeri rekonstruirati, pa se ne tretiraju kao anonimizirani. Vektori imaju istu ovlast, EU mjesto, rok i brisanje kao tekst, ne vraćaju se kroz API korisniku i ne šalju se vanjskom servisu bez ugovora. Status: plan, prototip izvan produkcije. Dokaz: karta tokova vektora i test da API ne vraća sirove vektore.
- SIG-124 Brisanje iz vektorskog indeksa do kraja. Faza 4. Indeksi sličnosti brisanje često rade meko, vektor ostaje u datoteci indeksa do zbijanja ili ponovne gradnje. Brisanje rada po SIG-19 uključuje vektore i otiske, zbijanje ili ponovna gradnja indeksa ima rok, test brisanja provjerava indeks nakon tog roka, sigurnosne kopije indeksa istječu rotacijom. Status: plan. Dokaz: test brisanja u indeksu nakon zbijanja, zapis roka u ugovoru.
- SIG-125 Podrijetlo korpusa i pravo rudarenja teksta. Faza 4, prije indeksiranja javnih izvora. Za svaki izvor korpusa zapisuje se pravna osnova: ugovor, licenca, javna domena ili iznimka rudarenja teksta i podataka, uz provjeru je li nositelj prava strojno čitljivo zadržao prava, što kod opće iznimke isključuje rudarenje, dok istraživačka iznimka pripada istraživačkim organizacijama i ne prenosi se automatski na komercijalnog dobavljača. Bez zapisa izvor ne ulazi u korpus, zaobilaženje paywalla ne radi se. Status: plan, pravna provjera prije gradnje korpusa. Dokaz: registar izvora s osnovom i datumom provjere zadržanih prava.
- SIG-126 Akt o UI-ju u praksi: oznaka, pismenost, uloge. Faza 2 do 3, uz SIG-27. Članak 50 o transparentnosti primjenjuje se od 2.8.2026. i nije odgođen, strojno čitljivo označavanje generiranog teksta obveza je pružatelja generativnog sustava, pa se s AI pružateljem ugovara tko označava i kako oznaka preživljava izvoz, AI pismenost osoblja i nastavnika prema čl. 4 dio je obuke iz SIG-26, uloge pružatelja i korisnika sustava zapisuju se po funkciji jer Ductura ugradnjom tuđeg modela može postati pružatelj za tu funkciju. Status: za provjeru odvjetnika po funkciji. Dokaz: tablica funkcija s ulogom, oznakom i obukom, ugovorna odredba s pružateljem.
- SIG-127 Dokumentacija modela i promjena modela kod pružatelja. Faza 3. Od pružatelja se traže opis modela, sažetak podataka za treniranje i politika autorskih prava koje akt o UI-ju traži od pružatelja opće namjene, obavijest o promjeni ili gašenju modela s rokom, mogućnost ostanka na provjerenoj verziji tijekom semestra. Bez toga se ne može objasniti studentu što je sustav radio, po SIG-74. Status: plan. Dokaz: dokumentacija pružatelja u paketu za fakultet i ugovorni rok obavijesti o promjeni.
- SIG-128 Šteta iz AI prijedloga i ispravak. Faza 3. AI prijedlog može izmisliti citat, netočno optužiti osobu ili predložiti diskriminatoran tekst, a prihvaćen prijedlog ulazi u rad studenta. Prijedlog se nikad ne umeće sam, citat se provjerava prema izvoru prije umetanja, student može prijaviti štetan prijedlog, prijava i ispravak ostaju u evidenciji, odgovornost za predani tekst i dalje je studentova uz obavijest o tome. Status: plan. Dokaz: test izmišljenog citata koji sustav označava i postupak prijave.
- SIG-129 Zlouporaba korpusa sličnosti. Faza 4. Student može učitati tuđi rad da ga optuži, predati isti rad na dva kolegija ili graditi korpus od tuđih tekstova kroz privitke. Indeksiranje ide samo iz predanih radova po ugovoru ustanove, izvještaj pokazuje podudaranje bez zaključka o krivnji, samopodudaranje i ponovna predaja pravila su fakulteta zapisana prije uključivanja, pristup izvještaju ima samo dodijeljeni nastavnik i student. Status: plan. Dokaz: pravila u ugovoru i test učitavanja tuđeg rada bez indeksiranja izvan predaje.
- SIG-130 Sintetički podaci ne nastaju iz pravih radova. Faza 2 do 4. Demo, testni i prodajni primjeri ne generiraju se iz pravih studentskih radova ni prepričavanjem, jer prepričani tekst i dalje može otkriti izvornog studenta. Primjeri su izmišljeni od nule ili uz izričitu privolu po SIG-80, podrijetlo demo podataka zapisano je. Status: plan, veže se uz SIG-60. Dokaz: zapis podrijetla demo i testnih skupova bez pravih radova.

### 12.11 Krug 10, izvedba DPIA, pen testa i ugovora, SIG-131 do SIG-140

Deseti krug ne dodaje novu funkciju nego pretvara DPIA, pen test i ugovor iz namjere u izvediv redoslijed s rokovima. Sadržaj DPIA pokriva točka 4.3, opseg pen testa točka 10, ovdje su vratašca i dokazi.

- SIG-131 Bodovanje rizika u DPIA i potpis preostalog rizika. Faza 2, siječanj do veljače 2027. Svaki rizik iz točke 8 boduje se po vjerojatnosti i težini prije i poslije mjera, jednom metodom kroz cijeli dokument, preostali rizik prihvaćaju pisano fakultet kao voditelj i Daniel, mišljenje službenika fakulteta prilaže se i kad se ne slaže, datum pregleda i okidači nove procjene upisani su. DPIA bez potpisa preostalog rizika nacrt je, ne odluka. Status: plan. Dokaz: potpisana DPIA s tablicom rizika prije i poslije mjera.
- SIG-132 Rok prethodnog savjetovanja u planu unatrag. Faza 2, planiranje odmah. Ako preostali rizik ostane visok, fakultet prije obrade savjetuje se s AZOP-om prema čl. 36., rok je do 8 tjedana uz moguće produljenje od 6 tjedana i zaustavljanje roka dok AZOP čeka podatke, pa se paket iz čl. 36. st. 3. priprema potpun odjednom. Iz toga slijedi da DPIA podloga mora biti gotova u siječnju 2027., jer savjetovanje započeto u travnju gura pilot izvan ljetnog semestra, a obrada s pravim podacima za vrijeme savjetovanja ne kreće. Status: plan, najvažniji rok u ovom krugu. Dokaz: plan unatrag od početka semestra s rezervom od 14 tjedana ili pisana odluka da preostali rizik nije visok.
- SIG-133 Sažetak DPIA za studente i fakultet. Faza 2 do 3. Kratak javni sažetak DPIA jednostavnim jezikom, što se bilježi, što se ne bilježi, tko vidi, koliko se čuva i kome se student žali, objavljuje se uz obavijest iz SIG-16, cijela DPIA dijeli se s fakultetom i službenikom, ne javno s detaljima koji pomažu napadaču. Sažetak je prodajni dokument povjerenja, ne pravna obrana. Status: plan. Dokaz: objavljen sažetak koji se slaže s potpisanom DPIA.
- SIG-134 Pen test, priprema i pravila angažmana. Faza 2, prije plaćenog ugovora. Testira se zamrznuti kandidat za pilot u okruženju jednakom produkciji, sa sintetičkim podacima više fakulteta i računima svake uloge, student, nastavnik, mentor, administrator fakulteta, administrator sustava i owner, pisana pravila angažmana s opsegom, isključenjima, prozorom testiranja, kontaktom za hitan nalaz i zaustavljanje testa, tester briše prikupljene podatke po ugovoru i ne testira tuđe sustave podizvršitelja bez njihova dopuštenja. Status: plan, uz SIG-25. Dokaz: potpisana pravila angažmana i popis testnih računa bez pravih podataka.
- SIG-135 Pen test, dokaz za fakultet bez predaje oružja. Faza 2. Fakultet dobiva potvrdu testera s opsegom, datumima i metodom, sažetak nalaza po težini i pismo ponovnog testa, cijeli tehnički izvještaj s koracima iskorištavanja dijeli se samo pod NDA, s vodenim žigom i rokom pristupa, tek kad su kritični i visoki nalazi zatvoreni. Tvrdnja bez nalaza ne daje se, svaki test nešto nađe. Status: plan. Dokaz: paket dokaza ugovoren s testerom prije početka, ne naknadno.
- SIG-136 Popravak nalaza, rokovi i vratašca plaćenog ugovora. Faza 2, blokira plaćeni ugovor s pravim podacima. Svaki nalaz ima vlasnika, težinu i rok, kritični i visoki blokiraju ulazak pravih studentskih podataka dok ponovni test ne potvrdi popravak, prihvaćanje rizika za ostale nalaze potpisuje Daniel s datumom isteka i pregleda, svaki popravljeni nalaz dobiva regresijski test gdje je moguće. Ako fakultet želi potpisati okvir prije pen testa, ugovor sadrži uvjet da pravi podaci ne ulaze i plaćeni pilot ne počinje dok vratašca nisu prođena, s pravom raskida ako nisu. Status: plan, odluka za Daniela u točki 13. Dokaz: evidencija nalaza s rokovima, pismo ponovnog testa i ugovorna odredba o vratašcima.
- SIG-137 Akt o podacima, izlazak iz usluge u ugovoru. Faza 2. Uz izvoz iz SIG-20 i SIG-33: ugovor s fakultetom poštuje pravila akta o podacima o promjeni pružatelja usluge obrade podataka, otkazni rok za promjenu najviše dva mjeseca, prijelazno razdoblje do 30 dana, rok za preuzimanje podataka najmanje 30 dana, brisanje nakon uspješnog prijenosa, naknade za promjenu od 12.1.2027. ne naplaćuju se, popis izvozivih podataka i formata objavljen je. Primjenjivost na Ducturu kao SaaS provjerava odvjetnik, odredbe se pišu i bez toga jer su dobar izlazni ugovor. Status: za provjeru odvjetnika. Dokaz: ugovorne odredbe i objavljen popis formata izvoza.
- SIG-138 Akt o kibernetičkoj otpornosti, granica desktopa. Faza 2 procjena, 4 gradnja. Čisti SaaS u pregledniku uglavnom je izvan akta o kibernetičkoj otpornosti, ali instalabilna desktop aplikacija, proširenje preglednika ili agent jesu proizvod s digitalnim elementima, s obvezom prijave aktivno iskorištavanih ranjivosti od 11.9.2026. i punim obvezama od 11.12.2027., uključujući SBOM, politiku otkrivanja i razdoblje podrške. Odluka o desktopu iz SIG-40 zato prije gradnje prolazi procjenu opsega i cijene podrške, ne poslije. Status: za provjeru odvjetnika prije desktop odluke. Dokaz: pisana procjena opsega uz odluku o desktopu.
- SIG-139 DPA u radu: revizija, pomoć, potvrda brisanja. Faza 2. Uz sadržaj DPA iz SIG-14: pravo fakulteta na reviziju ili zamjenski dokaz poput pen test paketa iz SIG-135, rokovi pomoći kod prava studenata i povrede podataka kraći od rokova fakulteta, potvrda brisanja na kraju ugovora s popisom što je obrisano i što istječe rotacijom kopija, posljedica prigovora na novog podizvršitelja, granica odgovornosti usklađena s osiguranjem iz SIG-26, bez odredbe koja fakultetu oduzima podatke pri sporu o plaćanju. Status: plan. Dokaz: DPA s rokovima i potvrdom brisanja kao prilogom.
- SIG-140 Paket odgovora za sigurnosni upitnik nabave. Faza 2 do 4. Fakulteti i ministarstvo šalju upitnike poput HECVAT-a i traže izjavu o pristupačnosti, odgovori se drže u jednom paketu s dokazom uz svaki odgovor, datumom i vlasnikom, odgovor bez dokaza glasi nije ili u planu s rokom, paket se pregledava pri svakoj promjeni podizvršitelja, pen testa i DPIA, stari odgovor ne šalje se ponovno bez provjere. Status: plan. Dokaz: paket s datumima pregleda, svaki odgovor vezan uz SIG stavku ili dokument.

### 12.12 Vratašca po fazama za nove stavke

Nove stavke ne mijenjaju faze iz točke 12, nego pune vratašca koja već postoje. Sažeto, što od SIG-91 do SIG-140 blokira što:

| Vratašca | Nove stavke koje ih blokiraju | Značenje |
|---|---|---|
| Odmah, bez pravih podataka, faza 0 do 1 | SIG-93, SIG-94, SIG-95, SIG-96, SIG-97, SIG-98, SIG-106 | Preview okruženja, povratne adrese, treće strane u pregledniku, AI alati za kodiranje, security.txt, metapodaci privitaka i zabrana glumljenja provjeravaju se na stagingu prije nego itko vidi prave podatke. |
| Prije plaćenog ugovora, faza 2 | SIG-101, SIG-121, SIG-126, SIG-131, SIG-132, SIG-134, SIG-135, SIG-136, SIG-137, SIG-139, SIG-140 | DPIA potpisana s preostalim rizikom ili savjetovanje s AZOP-om u tijeku uz rezervu roka, pen test odrađen s ponovnim testom kritičnih i visokih nalaza, AAI atributi bez OIB-a dogovoreni, AI pružatelj s dokazanim čuvanjem ili pilot bez vanjskog UI-ja, DPA i izlazne odredbe u ugovoru. Bez ovoga plaćeni pilot s pravim podacima ne počinje, po SIG-136. |
| Pilot s pravim podacima, faza 3 | SIG-100, SIG-102 do SIG-105, SIG-107 do SIG-112, SIG-114 do SIG-120, SIG-122, SIG-127, SIG-128, SIG-133 | Životni ciklus računa, prava u praksi, Nastava uživo s oznakom i dnevnikom, analitika bez nadzora zaposlenika i bez predviđanja, AI pozivi bez trajnog stanja. |
| Rast, faza 4 | SIG-113, SIG-117, SIG-123, SIG-124, SIG-125, SIG-129, SIG-138 | Predviđanje, glas, vektori i korpus sličnosti te desktop ulaze samo uz zasebnu DPIA, ugovor i pravnu procjenu, zadano ne. |

Redoslijed unutar faze 2, veljača do travnja 2027., nakon ovog kruga glasi: DPIA podloga i bodovanje rizika u siječnju, odluka o savjetovanju s AZOP-om čim je preostali rizik poznat, AAI atributi i AI pružatelj paralelno, pen test na zamrznutom kandidatu čim faza 1 zatvori pravi tok, popravci i ponovni test, tek tada potpis plaćenog pilota. Ako savjetovanje s AZOP-om zatreba, ono određuje datum pilota, ne obrnuto.

### 12.13 Zašto istraživanje sada staje na 140

Pravilo iz točke 12.6 i dalje vrijedi: nova stavka ulazi samo s vlastitim rizikom, vlastitom mjerom i vlastitim dokazom. Drugo proširenje prošlo je jer je promijenilo leće, platforma i okruženja, životni ciklus identiteta, Nastava i analitika, AI i korpus u dubinu, izvedba DPIA i pen testa, a ne jer je popisalo još kataloga. Kandidati odbačeni u ovom krugu: postkvantna kriptografija i šifriranje po studentu kao varijante SIG-34, mobilna izvorna aplikacija koje nema, kartično plaćanje koje nije odlučeno, program nagrada za ranjivosti prije pen testa, dodatni certifikati prije prihoda, nadzor ispita i detektor koji su izvan odluke. Sljedeće proširenje ima smisla tek uz novu činjenicu: nalaz pen testa, odluka službenika pilot fakulteta o DPIA, izbor AI pružatelja, AAI produkcija, desktop odluka ili prva prodaja izvan Hrvatske.

## 13. Odluke za Daniela

1. Regija Supabase i Vercel projekata provjerava se odmah, migracija ako treba prije pravih podataka, jer se regija ne mijenja naknadno.
2. Proračun pen testa (iznos je u privatnoj mapi cijene) u fazi 2, izvođač i opseg po ponudama, vaučer za provjeru nakon d.o.o.
3. PITR 7 dana oko (iznos je u privatnoj mapi cijene) mjesečno po produkcijskom projektu ili dnevne kopije s većim gubitkom, odluka uz cijenu pilota.
4. AI pružatelj za razine 2 i 3 ili pilot bez vanjskog UI-ja, jer bez ugovora i zabrane treniranja tekst ne ide van.
5. Zamjena za incident i tko je tehnički voditelj kad Daniel nije dostupan.
6. Rokovi čuvanja kao prijedlog fakultetu: rad do kraja akademske godine nakon predaje pa predaja fakultetu ili brisanje, evidencija do kraja žalbe, tehnički dnevnik 90 dana, kopije 30 dana.
7. Ključ po fakultetu graditi prije pilota ili pošteno prijaviti kao nedostatak s rokom, ovisno o pružatelju i trošku.
8. Vanjski službenik za zaštitu podataka za d.o.o. ako procjena SIG-86 kaže da treba, cijena prije ugovora s fakultetom.
9. Nepromjenjiva kopija SIG-69 i nepromjenjiv dnevnik SIG-90 u cijenu pilota ili kao stavka rasta, po cijeni pružatelja.
10. Kvalificirani vremenski žig SIG-82 samo ako fakultet traži jaču dokaznu snagu i cijena po predaji stane u pilot.
11. DPIA kreće u siječnju 2027., ne u travnju, jer savjetovanje s AZOP-om po SIG-132 može uzeti 8 do 14 tjedana i određuje datum pilota.
12. Plaćeni pilot s pravim podacima ne potpisuje se prije pen testa i ponovnog testa kritičnih i visokih nalaza, ili ugovor sadrži vratašca iz SIG-136 s pravom raskida.
13. AAI atributi traže se bez OIB-a i broja kartice, SIG-101, dogovor sa Srcem i pilot fakultetom prije produkcijske prijave.
14. Nastava uživo pušta se samo s oznakom studentu, dnevnikom gledanja i isključenim snimanjem zadano, SIG-111, odluka prije prvog pravog sata.
15. Analitika predviđanja i rang liste nastavnika ne grade se, SIG-112 i SIG-113, granica se piše u ugovor i DPIA prije nego fakultet zatraži upravljačke prikaze.

## 14. Izvori

Lokalni dokumenti navedeni u uvodu. Vanjski izvori provjereni 24.12.2026.:

- AZOP, procjena učinka i čl. 35.: https://azop.hr/procjena-ucinka/
- AZOP popis od 13 vrsta obrada i kriteriji WP248, sažetak: https://visioncompliance.eu/hr/blog/dpia-procjena-ucinka-zastita-podataka i https://www.compliquest.com/hr/blog/dpia-procjena-ucinka-kako-provesti-2026
- EDPB popisi DPIA i kriteriji, studenti kao ranjiva skupina: https://www.edpb.europa.eu/sites/default/files/decisions/no_dpia_list_en_gb_20190316.pdf
- Supabase EU regije, DPA i odgovornost aplikacije: https://www.webnorly.com/supabase-gdpr/
- Supabase PITR cijene: https://supabase.com/docs/guides/platform/manage-your-usage/point-in-time-recovery
- Cijene pen testa u Europi 2026.: https://www.optimum-web.com/resources/penetration-testing-cost-europe-2026/ i https://www.apptivity.pl/services/web-api-penetration-testing i https://xplt.com/en/pentest-kosten
- Ritam tipkanja kao biometrijski podatak, čl. 4. t. 14. i čl. 9.: https://keybio.pages.dev/en/guides/keystroke-biometrics-privacy-gdpr i https://blog.crawlex.net/blog/behavioral-biometrics-fraud-detection/
- Turnitin ISO 27001, SOC 2, EU hosting, repozitorij i treniranje klasifikatora: https://trustkit.co/tools/turnitin i https://www.pryv.ai/compare/do-ai-detectors-save-or-train-on-your-essays
- Evidencije visokog obrazovanja i trajno čuvanje: https://narodne-novine.nn.hr/clanci/sluzbeni/2023_03_36_614.html
- NIS2 u Hrvatskoj, sustav obrazovanja i kategorizacija: https://www.openkritis.de/eu/eu-nis-2-croatia.html i https://visioncompliance.eu/hr/blog/nis2-kategorizacija-obveznici-vodic
- AZOP, kolačići i čl. 43. Zakona o elektroničkim komunikacijama: https://azop.hr/obrada-osobnih-podataka-kolacici/
- Evidencija aktivnosti obrade, čl. 30. GDPR-a: https://www.gdpr.org/regulation/article-30.html
- Učitavanje datoteka, OWASP smjernice sažeto: https://omnistu.com/blog/file-upload-security-basics/
- Ubrizgavanje uputa u AI sustave, OWASP LLM01 sažeto: https://infoseclabs.io/blog/prompt-injection-attack-surface
- Kopije otporne na ucjenjivački softver, ENISA smjernice sažeto: https://commsec.ie/why-backups-alone-will-not-save-you-from-ransomware-a-nis2-perspective/
- Usluge povjerenja i eIDAS, gov.hr: https://gov.hr/hr/usluge-povjerenja/2666
- Pristupačnost u Hrvatskoj, zakon od 28.6.2025. i WCAG 2.1 AA: https://sanandreas.hr/en/guides/web-accessibility-law-croatia
- Pseudonimizacija i mali skupovi, EDPB smjernice sažeto: https://giallostudio.it/en/blog/data-anonymization-pseudonymization-for-ai

Dodatni izvori drugog proširenja, provjereni 24.12.2026.:

- AAI@EduHr shema i obavezni atributi uključujući hrEduPersonOIB, REFEDS pregled: https://wiki.refeds.org/spaces/FBP/pages/5603343/Identifiers+Used+in+Federations?src=contextnavchildmode
- Supabase RLS zamke, pogledi i funkcije koje zaobilaze RLS, realtime i storage: https://hetz.io/blog/supabase-security-rls i https://rustine.io/en/blog/supabase-security-checklist-10-checks-before-launch
- Vercel preview URL-ovi javni prema zadanoj postavci, Deployment Protection i varijable po okruženju: https://vibe-eval.com/fix/vercel-preview-public/ i https://pwnversity.online/en/auditoria/aud-vercel/
- GDPR čl. 36., prethodno savjetovanje, rok 8 tjedana uz produljenje od 6: https://gdpr-law.eu/art-36-gdpr-prior-consultation/
- Akt o UI-ju, digitalni omnibus, čl. 50 nije odgođen, Prilog III od 2.12.2027.: https://evarnix.net/insights/blog/eu-ai-act-digital-omnibus-delay-high-risk-2027/
- Nulto čuvanje kod AI pružatelja, iznimke i nadzor zlouporabe: https://www.pryv.ai/guides/zero-data-retention-ai-apis i https://diasso.dev/guides/zero-data-retention.html
- Vektorski prikazi kao osobni podaci i rekonstrukcija teksta: https://buildwithaitoday.com/wiki/embedding-inversion
- Rudarenje teksta i podataka, čl. 3 i 4 direktive o autorskom pravu i zadržana prava: https://legalcode.md/blog/text-data-mining-carried-out-research-commercial-ai-development-right-holder
- Pen test dokaz za kupca, potvrda, sažetak i pismo ponovnog testa umjesto cijelog izvještaja: https://truststitch.com/blog/penetration-test-attestation-letter-vs-full-report i https://bestpenetrationtestingcompanies.com/guides/share-pentest-evidence-with-customers/
- Akt o podacima, promjena pružatelja, rokovi i naknade od 12.1.2027.: https://clevsec.one/blog/data-act-cloud-switching/
- Akt o kibernetičkoj otpornosti, čisti SaaS izvan opsega, instalabilni softver u opsegu, rokovi 11.9.2026. i 11.12.2027.: https://secrato.io/cyber-resilience-act-software-saas-vendors/
- security.txt, RFC 9116 i koordinirano otkrivanje: https://safeguard.sh/resources/blog/security-txt-rfc-9116-cra-vulnerability-contact
- AI alati za kodiranje, treniranje po planu i indeksiranje repozitorija: https://termsgrade.com/guides/ai-coding-tools-data-privacy-comparison
- Metapodaci fotografija i dokumenata, EXIF i GPS: https://onthisdevice.com/remove-exif-data
- Analitika učenja i profiliranje studenata, granice prema aktu o UI-ju i GDPR-u: https://sota.io/blog/eu-ai-act-edtech-deep-dive-student-profiling-gdpr-art22-2026
