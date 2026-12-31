# Predaja, mentorstvo i ocjenjivanje: odluke, pravila i preostale stavke (2. dio)

Doslovno preneseni retci s odlukama, pravilima i otvorenim pitanjima te retci s ID-evima kojih nije bilo u planu. Područje: [predaja-mentorstvo-i-ocjenjivanje.md](predaja-mentorstvo-i-ocjenjivanje.md). Ostali tekst dokumenta nije ovdje; ostaje u izvoru. Stanje u kodu nije provjereno.

## [GRUPNI-RAD-ISTRAZIVANJE-2026-12-24.md](../GRUPNI-RAD-ISTRAZIVANJE-2026-12-24.md)

- Datum: 24.12.2026.
- Temelj: pregled-implementacije-2026-12-23.md, plan-do-kraja-2026-12-23.md, kako-ductura-mora-funkcionirati-detaljno.md dio 4, editor-pregled-faze-2026-12-24.md, logovi-replay-istrazivanje-2026-12-24.md, ideje-20.md i javni izvori na kraju.
- Grupni rad u Ducturi ne smije biti brojač znakova po studentu. Mora biti zajednički dokument u kojem se za svaki dio vidi tko ga je predložio, napisao, revidirao, citirao i obranio, uz verzije po autoru, uloge doprinosa potvrđene od tima, formativnu međuocjenu suradnje i nastavnikovu odluku. Bez postotka doprinosa, bez ranga članova i bez automatske kazne.
- Pregled implementacije 23.12.2026. daje grupnom radu 3 stavke i 17 posto. Račun: radi je 1, djelomično 0,5, nije napravljeno 0. Jedna djelomična od tri daje 0,5 / 3, odnosno 16,7 posto, zaokruženo 17 posto.
- Kako Ductura mora funkcionirati, dio 4, već ima pravila: svaki član piše pod svojim računom, doprinos po dijelovima, komentarima, prijedlozima i prihvaćenim izmjenama, pojedinačna ocjena se ne računa iz znakova, izmjena ni vremena, AI deklaracija po članu, izlazak člana ne briše doprinos, sukob istodobnog uređivanja se prikazuje i obje verzije ostaju.
- Socijalno ljenstvovanje raste kad se pojedinačni doprinos ne može vidjeti ni ocijeniti. Vidljivost doprinosa je najjača poluga protiv besplatne vožnje, pa kartica doprinosa mora postojati prije roka, ne tek nakon spora.
- Posljedica: Ductura mora spojiti tri stvari koje tržište drži odvojeno. Trag pisanja po autoru, uloge doprinosa i vršnjačku ocjenu suradnje, uz isti zadatak, istu rubriku i istu predaju.

| Alat | Što ima | Što nema ili je slabo | Što Ductura uzima |
|---|---|---|---|
| Cadmus Group Work | grupno ocjenjivanje od početka do kraja, formiranje grupa i uloge, grupna povelja, zajedničko pisanje u stvarnom vremenu s kursorima, ploča zadataka, sentiment check, vidljivost napretka, peer i self evaluacija s rubrikom i anonimnim komentarima | engleski proizvod, bez hrvatskog pravopisa, citiranja po fakultetu i AI razina po kolegiju kakve Ductura planira | povelja, ploča zadataka, sentiment check, peer evaluacija uz predaju, vidljivost prije roka |
| Google Docs i Word | živo uređivanje, kursori, prijedlozi, povijest verzija, komentari | nema zadatak, rubriku, rok, deklaraciju, ocjenu ni doprinos po vrsti posla | standard suradnje koji student očekuje, evidencija iznad toga |
| CRediT taksonomija | 14 uloga doprinosa, standard ANSI/NISO Z39.104-2022, stupanj vodeći, jednaki, podupirući. Ne odlučuje tko je autor, daje zajednički jezik | napravljena za znanstvene radove, ne za seminarske | uloge umjesto postotka, prilagođene studentskom radu |

- Brojevi smiju postojati u sloju 3 kao sirovi trag za provjeru, ali nikad kao naslov kartice, nikad zbrojeni u jedan postotak i nikad sortirani od najvećeg prema najmanjem. Kartica se čita kao priča o poslu, ne kao tablica rezultata.
- Grupni zadatak: kolegij, upute, rubrika, rok, najmanji i najveći broj članova, način formiranja grupa, model ocjene, AI razina, pravilo predaje i deklaracije.
- Predaja je zaključana verzija s otiskom. Ispravak nakon roka je nova predaja, stara ostaje.
- Povelja grupe: cilj, uloge, komunikacija, interni rokovi, odlučivanje, što kad netko kasni. Predložak od 6 polja, svi članovi potvrđuju.
- Plan dijelova: poglavlja i vrste posla, svaki dio ima odgovornog člana i rok. Nevidljivi posao, izvori, podaci, tablice, prezentacija, ulazi u plan kao dio, inače se ne vidi u doprinosu. Promjena plana ima autora i razlog.
- Kartica doprinosa je srce proizvoda i danas nije spojena na podatke. Mora raditi na mobitelu, prvi ekran samo bitno, detalji na klik.
- Prvi ekran po grupi: naziv, članovi, rok, status, zastavice za razgovor i po članu jedan redak uloga. Zastavice: član bez traga dulje od praga kolegija, dio bez odgovornog, nepotpuna deklaracija, veliko peer neslaganje. Zastavica je poziv na provjeru, ne presuda, a grupa prije nje dobiva blažu poruku podrške.
- Radnje nastavnika: poruka grupi ili članu vezana uz dio ili checkpoint, produljenje roka grupi ili pojedincu, razdvajanje grupne predaje u pojedinačne uz obrazloženje, ocjenjivanje po rubrici uz obavezno obrazloženje kad se pojedinačna ocjena razlikuje od grupne, izvoz evidencije za žalbu bez tuđih osobnih podataka izvan odobrenog opsega.
- Organizacija: plan, rokovi, koordinacija.
- Stupanj po ulozi neobavezno: vodeći, jednaki, podupirući, kao u CRediT-u. Sustav predlaže uloge iz događaja, tim potvrđuje. Prijedlog sustava nikad nije konačan bez potvrde, jer trag ne vidi rad izvan aplikacije. Ista taksonomija za pojedinačni rad opisuje pomoć: lektura, mentor, AI razina.
- Čuvanje i brisanje po ugovoru ustanove i DPIA. Uklanjanje člana ukida pristup, evidencija predanog rada ostaje dok traje rok čuvanja.
- Faza 6, živo istodobno uređivanje: CRDT, na primjer Yjs, za spajanje bez sukoba i offline rad. Kursori i prisutnost idu prolaznim kanalom i ne ulaze u povijest. Oprez: spajanje ne znači namjeru, pa prijedlozi i odlomci ostaju; poslužitelj mora provjeravati članstvo za svaku sesiju, inače uklonjen član može upisati offline replikom; metapodaci po znaku rastu dokument, treba mjerenje na radu od 30 do 60 stranica; autorstvo se ne izvodi samo iz identifikatora klijenta, događaj nosi račun studenta i sesiju koju poslužitelj potvrđuje.
- Faza 2, nastavnik jezgra: lista grupa po zadatku, status, rok, zastavice. Gotovo kad nastavnik u minuti vidi koje grupe kasne i zašto.
- Pravilo krugova: svaki krug mijenja kut gledanja, a ne samo riječi. Nova funkcija mora donijeti novog aktera, novi trenutak u životu zadatka, novu vrstu dokaza ili novu odluku koju netko mora donijeti. Ako je samo drugi prikaz iste stvari, ne dobiva broj. Faza u zagradi: 5 pilot jezgra, 6 pilot i nakon plaćenog pilota, 7 širenje.
- Poštena granica cijelog proširenja: ovo je popis mogućnosti iz javnih izvora i iz logike zadatka, ne popis obećanja. Većina funkcija iz faza 6 i 7 ne smije ući u pilot. Pilot i dalje stoji ili pada na kartici doprinosa spojenoj na prave podatke.
- Grupni rad briše granicu između dopuštene suradnje i nedopuštenog dijeljenja. Sveučilišne upute o koluziji pokazuju da studenti tu granicu često ne vide. Zadatak je mora napisati primjerima, ne općom zabranom.

| Kandidat iz kruga 9 | Zašto nije nova funkcija |
|---|---|
| Ljestvica najaktivnijeg člana | Krši dio 5.1, rang i medalje zabranjeni |

- Prvih 124 funkcija tretira AI kao pomoć koju član deklarira. Novija praksa stavlja AI u grupu kao sugovornika, kritičara ili simuliranog klijenta, uz rizik da grupa prepusti AI-ju koordinaciju i mišljenje. Pravilo ovog kruga: AI smije pitati i prigovarati, ne smije pisati u dokument, dodjeljivati posao ni ocjenjivati članove.
- Kartica doprinosa koja radi za pet grupa može pasti na tristo studenata. Oralna obrana svih studenata na velikoj kohorti košta desetke sati, pa uzorkovanje i trijaža moraju biti pravilo zadatka, a ne improvizacija nastavnika.
- Grupni trag je zajednički zapis više osoba. Brisanje jednog člana, osporavanje autorstva i zatvaranje računa zato nisu tehničke sitnice, nego pravila koja moraju postojati prije pilota.

| Kandidat iz kruga 19 | Zašto nije nova funkcija |
|---|---|
| Rang grupa na kolegiju | Krši dio 5.1, usporedba među grupama zabranjena |

- Kartica postane rang unatoč pravilima. Obrana: dizajn bez zbroja i sortiranja, riječ postotak zabranjena u sučelju grupnog rada.
- Privatnost peer komentara i traga. Obrana: DPIA, pristup po ulozi, dnevnik pristupa, ograničen izvoz, rok čuvanja.
- Model ocjene zadano: A ista za grupu ili B grupna plus pojedinačna.
- Peer evaluacija u pilotu: samo formativna ili i završna.
- Vidi li grupa trag svih članova zadano, ili samo vlastiti i uloge.
- Prag neaktivnosti za blagu poruku grupi, mjeren u pilotu.
- Popis od 10 uloga doprinosa ili kraći.
- Živo uređivanje ostaje faza 6 i ne obećava se za pilot, potvrditi.
- Formula faktora: zabranjena, opcija fakulteta s pojasom ili zadano uključena. Prijedlog: opcija, zadano isključena.
- Lokalni zapisi: pregled-implementacije-2026-12-23.md; plan-do-kraja-2026-12-23.md stavka 12; kako-ductura-mora-funkcionirati-detaljno.md dio 4; editor-pregled-faze-2026-12-24.md; logovi-replay-istrazivanje-2026-12-24.md; ideje-20.md, grupni rad ideje 15 do 24.
- Javni izvori, provjereni 24.12.2026.:
- Dodatni javni izvori za krugove proširenja, provjereni 24.12.2026.:
- Dodatni javni izvori za drugi val krugova, provjereni 24.12.2026.:

## [OCJENJIVANJE-RUBRIKA-ISTRAZIVANJE-2026-12-24.md](../OCJENJIVANJE-RUBRIKA-ISTRAZIVANJE-2026-12-24.md)

- Datum: 2026-12-24
- Izvori: pregled-implementacije-2026-12-23.md, plan-do-kraja-2026-12-23.md, provjera-staging-toka-2026-12-23.md, editor-pregled-nastavnik-2026-12-24.md, dijelovi-kako-funkcionira/02-ocjenjivanje-ai-lekta.md, prototip-rubrika-tijekom-pisanja/README.md, sto-jos-treba-fakultetima-2026-12-24.md. Ovo nije svježa provjera koda 2026-12-24, nego stanje kako ga dokumenti bilježe.
- Predaja u 3 koraka, djelomično, staging demo 2026-12-13.
- Ocjenjivanje spremljeno i vidljivo studentu, djelomično, na stagingu 2026-12-18 nije provjereno do kraja.
- Rubrika u kodu, Institution_front rubric-model.ts, ali na stagingu 2026-12-18 nedostupna, a 2026-12-24 zabilježena kao prazna, bez kriterija.
- Komentar mentora usidren na tekst radi na stagingu prema provjeri 2026-12-23. Opći komentar tiho pada, panel komentara je zastario.
- AI razine 0 do 3 i deklaracija postoje u poslužiteljskom kodu prema pregledu nastavnika 2026-12-24.
- Prototip rubrike tijekom pisanja postoji izvan produkcije: 6 kriterija, 100 bodova, opis svake razine, student označava razinu i veže je uz dio teksta, automatske provjere upozoravaju na prazne kriterije, nastavnik ocjenjuje po istim kriterijima, zbroj i ocjena računaju se sami, razlika prema samoprocjeni vidi se po kriteriju. Bez AI-ja, pa radi na svim razinama 0 do 3. Automatska provjera nikad ne daje bodove.
- Predaja i ocjenjivanje ocijenjeni su s 21 posto, 7 stavki, u pregledu 2026-12-23. To je među najslabijim područjima. Plan do kraja stavlja rubriku dostupnu nastavniku i ocjenu vidljivu studentu u fazu 1, do kraja siječnja 2027., kao uvjet za prodaju. Ovaj dokument taj redoslijed zadržava i razrađuje.
- ECTS bodovi mjere opterećenje, ne ocjenu. Rubrika zato boduje rad, a ocjena kolegija može zbrajati više dijelova: seminar, kolokvij, ispit, aktivnost. Ductura mora znati težinu rada u ocjeni kolegija, inače nastavnik računa izvan aplikacije.
- Konačna ocjena upisuje se u ISVU i Studomat. Ductura ne zamjenjuje ISVU. Mora izvesti ocjene u obliku koji nastavnik može prenijeti bez prepisivanja, a kasnije, uz dogovor, povezati se.
- Merlin je Moodle okruženje Srca. Fakulteti već imaju rubrike u Merlinu. Ductura ne smije tražiti da nastavnik rubriku radi dvaput. Uvoz rubrike iz Moodle oblika i izvoz ocjene prema Merlinu i ISVU-u dio su prodaje, ne dodatak.
- Pravila studiranja razlikuju se po fakultetu: rokovi žalbe, povjerenstvo, prag prolaza, kasna predaja, udio seminara. Sve to mora biti postavka fakulteta i kolegija, ne tvrdo upisano.
- Završni i diplomski radovi imaju mentora, povjerenstvo i obranu. Seminarski rad ima jednog ocjenjivača. Ista rubrika mora podnijeti oba, s više ocjenjivača i zapisom obrane.
- Jezik ocjenjivanja je hrvatski. Banka komentara, opisi razina i predlošci rubrika moraju biti na hrvatskom od prvog dana. Engleski je drugi jezik sučelja, ne prvi.
- AI sustav koji ocjenjuje ishode učenja u obrazovanju spada u visokorizične namjene iz Priloga III, točka 3(b), EU uredbe o umjetnoj inteligenciji. Obveze za takve sustave primjenjuju se od 2027-12-02 prema izmijenjenom rasporedu. Izvori: https://www.complipath.io/eu-ai-act-ai-grading/ i https://vdf.ai/blog/eu-ai-act-education/ . Ovo nije pravni savjet, za provjeru s pravnikom prije bilo kakvog AI bodovanja.
- GDPR i DPIA: ocjena, komentari i evidencija nastanka osobni su podaci. Pristup po ulozi, dnevnik pristupa, rok čuvanja i izvoz prema ugovoru s fakultetom uvjet su produkcije.
- Dinamične rubrike koje se mogu mijenjati tijekom ocjenjivanja i promjena se primjenjuje na već ocijenjene radove, ocjenjivanje po pitanju, grupiranje sličnih odgovora, statistika po pitanju i kriteriju, zahtjev za ponovno ocjenjivanje u aplikaciji. Izvori: https://accessibility.umbc.edu/udl-more/post/161079/ i https://www.datapedagogy.com/posts/2021-08-12-assisted-grading-with-gradescope/assisted-grading-with-gradescope.html
- Nitko ne veže kriterij s verzijom, izvorom, deklaracijom i revizijom nakon komentara. To je Ducturina jedinstvena funkcija i mora biti vidljiva u ocjenjivanju, ne skrivena u zasebnom izvještaju.
- Krug 13, opterećenje i kvaliteta povratne informacije, funkcije 193 do 208: vrijeme i trošak ocjenjivanja, kapacitet, rok povratne informacije i provjera komentara.
- Ljetni semestar počinje krajem veljače 2027. Pilot zato ne može čekati proljeće za jezgru. Jezgra mora raditi prije početka semestra, a funkcije tijekom pilota dolaze dok studenti pišu, ne dok nastavnik ocjenjuje prvi put.
- F5, 2028. i kasnije, tek uz dokaz i ugovore
- Razlog: svaka od ove tri nosi vanjsku ovisnost ili pravni rizik koji pilot ne smije nositi.
- Kopiranje Turnitin oblika ocjenjivanja. Ductura ocjenjuje rad koji je nastao u njoj, to mora biti vidljivo.
- Nastavnik mora rubriku raditi i u Merlinu i u Ducturi. Rješavaju uvoz, predlošci i kasnije LTI, funkcije 30, 31 i 87.
- Potvrditi predloške rubrika za pilot: seminar, esej, istraživački rad, završni rad, s kriterijima na hrvatskom.
- Odlučiti ulazi li usmena obrana iz procesa, funkcije 56 i 57, u pilot kao obavezan dio ili kao ponuda nastavniku.
- Odlučiti je li izvoz za ISVU u obliku tablice dovoljan za pilot, bez obećanja ISVU veze.
- Postojeći dokumenti: pregled-implementacije-2026-12-23.md, plan-do-kraja-2026-12-23.md, provjera-staging-toka-2026-12-23.md, editor-pregled-nastavnik-2026-12-24.md, dijelovi-kako-funkcionira/02-ocjenjivanje-ai-lekta.md, prototip-rubrika-tijekom-pisanja/README.md, sto-jos-treba-fakultetima-2026-12-24.md, ideje-funkcionalne.md.
- Tržište i okvir, provjereno 2026-12-24:
- Gradescope: https://accessibility.umbc.edu/udl-more/post/161079/ i https://www.datapedagogy.com/posts/2021-08-12-assisted-grading-with-gradescope/assisted-grading-with-gradescope.html
- Tržište i okvir: Gradescope ima statistiku po pitanju, Canvas moderaciju, a mjerenje u obrazovanju traži pouzdanost među ocjenjivačima, valjanost i provjeru pristranosti. Funkcija 68 je kalibracija prije reda i funkcija 81 statistika po kriteriju. Ovaj krug dodaje mjerenje same rubrike nakon uporabe. Mali uzorak ne dokazuje pristranost ni pravednost, pa svaki izvještaj mora pokazati veličinu uzorka i nesigurnost.
- Tržište i okvir: banka komentara iz funkcije 19 štedi vrijeme, ali ne rješava kapacitet, rok povratne informacije ni kvalitetu komentara. Ocjenjivanje velikog kolegija trošak je fakulteta i opterećenje nastavnika. Mjerenje vremena smije biti skupno i uz pristanak, ne nadzor pojedinog nastavnika bez znanja.
- Nakon kruga 16 napravljen je pokušaj kruga 17. Kandidati su provjereni jedan po jedan prema brojevima 1 do 256. Nijedan nije prošao kao nova funkcija unutar opsega ovog dokumenta. Opseg je pisani rad studenta u visokom obrazovanju, rubrika, povratna informacija, ocjena, žalba i evidencija nastanka. Izvan opsega uvijek ima novih tema, ali to bi bio drugi proizvod ili drugi dokument.
- Postotak AI-ja, postotak plagijata kao presuda i predviđena ocjena nisu nove funkcije nego zabranjene granice iz odjeljka 9. Ductura pokazuje nastanak rada, nije detekcija AI-ja.
- Rangiranje studenata po bodovima, znaku ili vremenu u aplikaciji zabranjeno je. Usporedbena procjena ostaje samo kalibracija, funkcija 139.
- Zato istraživanje staje na 256 funkcija u 16 krugova. Razlog nije tvrdnja da više ništa ne postoji. Razlog je zasićenje unutar zadanog opsega: sljedeći kandidati bili su ponavljanja ranijih brojeva, zabranjene granice ili teme izvan pisanog rada u visokom obrazovanju. Daljnje dodavanje bez novog opsega ili novog dokaza s pilota samo bi preimenovalo iste funkcije.
- Javni izvori provjereni 2026-12-24 za krugove 7 do 16. Izvori podupiru postojanje modela i okvira. Ne dokazuju da je funkcija nova na tržištu i ne dokazuju da radi u Ductura kodu.
- Okvir: funkcija 80 pokriva prilagodbe za studente s invaliditetom, 89 pristupačnost ocjenjivanja, 216 pomoćnu tehnologiju. Ovaj krug radi unaprijed, za sve studente, po univerzalnom dizajnu učenja: više načina prikaza uputa, više načina izražavanja i uklanjanje prepreka prije nego student mora tražiti prilagodbu i otkrivati dijagnozu. Jednakost ovdje znači isti ishod i ista rubrika, ne isti oblik pod svaku cijenu.
- Okvir: krug 8 nosi povratnu informaciju u sljedeći rad i portfelj. Ovaj krug uči studenta prosuđivati vlastiti rad prije ocjene. Istraživanja pokazuju da rad s oglednim primjerima različitih razina i povratna informacija prije ocjene pomažu studentu razumjeti standard, dok ocjena prikazana odmah često zatvara čitanje komentara. Funkcije ovdje ne skrivaju ocjenu trajno i ne uvjetuju pravo studenta na ocjenu, rok objave ostaje po pravilima fakulteta.
- Okvir: funkcija 52 boduje izvore i citiranje, 61 podudaranje s izvorom, 62 izmišljene citate, 175 pregled literature. Ovaj krug razrađuje kako student dolazi do izvora i procjenjuje ga: bočno čitanje, povučeni radovi, predatorski časopisi, podaci i slike. Nalaz provjere uvijek je znak za pregled i učenje, ne presuda o studentu. Isti standard vrijedi za izvor nađen uz AI i bez njega, funkcija 212.
- Okvir: funkcije 73 do 75 pokrivaju grupnu ocjenu, karticu doprinosa i procjenu članova. Ovaj krug radi prije i tijekom grupnog rada: dogovor tima, uloge, sastanci i sukob. Cilj je da problem u timu izađe dok se može riješiti, a ne tek u žalbi na ocjenu. Ništa ovdje ne računa pojedinačnu ocjenu iz znakova, izmjena ili vremena u aplikaciji, to ostaje zabranjeno.
- Predviđanje neprolaza, rangiranje, bedževi za bodove, AI postotak i presuda ostaju zabranjene granice iz odjeljka 9, ne funkcije.
- Zato istraživanje staje na 416 funkcija u 26 krugova. Razlog nije tvrdnja da više ništa ne postoji. Razlog je zasićenje i u širem opsegu: sljedeći kandidati bili su modaliteti postojećih funkcija, drugo područje proizvoda ili zabranjene granice. Daljnje dodavanje traži novi dokaz s pilota ili odluku Daniela o širenju opsega, ne još jedan krug preimenovanja.
- Javni izvori provjereni 2026-12-24 za krugove 17 do 26. Izvori podupiru postojanje modela i okvira. Ne dokazuju da je funkcija nova na tržištu i ne dokazuju da radi u Ductura kodu.

- ID-evi koje izvor navodi rasponom: F2028.
