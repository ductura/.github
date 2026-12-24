# Fakultet se postavlja sam pri prijavi (FAK-1 do FAK-28)

**Odluka korisnika (23. 12. 2026.):** aplikacija sama prepoznaje fakultet iz AAI prijave i po njemu postavlja sve: pravila rada, citiranje, naslovnicu, provjere, logo, boje i tekstove. Administrator ne mora ništa odabrati. Vrijedi za sve uloge i sve fakultete.

## Kako radi

1. AAI pri prijavi šalje domenu matične ustanove (`hrEduPersonHomeOrg`). Ne čita se e-mail i korisnik je ne može promijeniti.
2. Poslužitelj iz domene zna sastavnicu (npr. FSB), a iz nje njezine Lektine profile.
3. Za svaki rad bira profil prema vrsti rada (seminarski, završni, diplomski, doktorski) i studiju.
4. Sve ostalo čita se iz tog profila.

**Tko ima prednost**, od jačeg prema slabijem:

| Red | Izvor | Kada |
|---|---|---|
| 1 | izbor za pojedini rad | student je u „Zahtjevi rada” izabrao druga pravila, kao i danas |
| 2 | promjena ustanove | administrator želi drukčije; nije obvezno |
| 3 | **automatski** | domena, vrsta rada i studij; zadano za sve |
| 4 | opća pravila | za fakultet nema pravila; piše „Za tvoj fakultet još nemamo pravila” |

FPZG vrijedi samo za FPZG. Nikad nije zamjena za drugi fakultet.

## Stanje (Institution_server i web `main`, 22. 12. 2026.)

| Dio | Nalaz |
|---|---|
| Prepoznavanje ustanove | radi: `identity.open_session`, nepoznata domena se odbija |
| Lektini paketi na poslužitelju | 479 paketa za 132 sastavnice |
| Popis profila koji se smiju koristiti (`lekta-profiles.ts`) | 141 profil; pokriva 136 paketa i **samo 37 sastavnica** |
| Veza domene i pravila | ne postoji; `lekta.profile` postavlja administrator, i to jedan za cijelu ustanovu |
| Stil citiranja bez postavke | FPZG (`catalogue.ts`), i u webu (`citation-styles/catalog.ts`) |
| Stil u predlošcima i konfiguraciji ustanove | ugovor dopušta samo `fpzg` |
| „Kostur rada” i dio alata u editoru | izmišljeni fakulteti (`editor/rules/profiles.ts`) |
| Logo i pozdrav pri ulasku | samo student i nastavnik |
| Boje fakulteta | ne postoje (ADM-ZNK-1) |
| Tekst o uporabi alata | članak 8. FPZG-ovih smjernica, za sve |

Jedan profil po ustanovi nije dovoljan: Lekta ima 365 parova sastavnice i vrste rada. U 311 parova profil je jedan, a u 54 ih je više, pa treba znati i studij. Ni jedini profil ne vrijedi uvijek za cijeli fakultet: neke su upute samo za jedan odsjek, zavod ili kolegij. Sam se zato bira samo profil kojem je pregledan izvor (ductura/Institution_server#2002).

Od paketa s pravilom o citiranju, 103 imaju potvrđeno pravilo, a 63 nepotvrđeno. Ostali ga nemaju.

## Zadaci

Svaki SRV zadatak najprije mijenja ugovor, a web gradi na spojenom ugovoru. „K” znači kritično. Nijedan zadatak ne mijenja sadržaj Lektinih pravila.

### Poslužitelj

| ID | Zadatak | Gotovo kad | Krit. | Ovisi |
|---|---|---|---|---|
| FAK-1-SRV | Imenik fakulteta: domena → sastavnica, naziv, sveučilište. Domene se prepisuju iz javnog AAI popisa matičnih ustanova, uz datum i izvor | svaka od 132 sastavnice ima domenu ili je na popisu „bez domene”; domena koju dijeli više sastavnica označena je i ne pogađa se | K | |
| FAK-2-SRV | Svi ispravni Lektini paketi dostupni su: popis profila izvodi se iz paketa umjesto ručnog popisa | `LEKTA_CATALOG_SKIPPED` je prazan ili svaki izostavljeni paket ima razlog | | |
| FAK-3-SRV | Jedna funkcija koja za rad vraća važeći profil i odakle je (rad, ustanova, automatski, opća). Koriste je sva mjesta koja danas čitaju `lekta.profile`, i u bazi | ista pravila u editoru, izvozu, naslovnici i provjeri; pgTAP za četiri reda prednosti; ustanova bez ijedne postavke dobiva svoja pravila; bez određene sastavnice vrijede opća pravila uz napomenu, a u kolegiju koji izvodi samo sveučilište opća pravila s vlastitim razlogom (O3, O6, D-349); esej i kratki rad: ponuđena pravila za seminarski rad, student bira (D-349) | K | FAK-1-SRV, FAK-2-SRV, FAK-15-SRV |
| FAK-4-SRV | Stil citiranja iz važećeg profila; zadani `fpzg` se uklanja. Nepotvrđen stil primjenjuje se uz oznaku „nije potvrđeno”; bez pravila vrijedi opći stil | nijedan drugi fakultet ne dobiva `fpzg`; predani rad zadržava stil iz trenutka predaje (D-332) | K | FAK-3-SRV |
| FAK-5-SRV | `profile.me.get` vraća sastavnicu iz imenika svakoj ulozi, i bez postavke administratora | student, nastavnik, administrator, mrežni inženjer i operater dobivaju svoju sastavnicu | | FAK-1-SRV |
| FAK-6-SRV | Predlošci rada i konfiguracija ustanove primaju stil važećeg profila umjesto samo `fpzg` | stari predlošci se čitaju bez promjene | K | FAK-4-SRV |
| FAK-7-SRV | Dodavanje ustanove iz imenika: operater izabere fakultet, a domena, naziv i sveučilište popune se sami | domenu nije moguće pogrešno upisati za fakultet iz imenika | | FAK-1-SRV |
| FAK-8-SRV | Prijava s domenom iz imenika koja nije uključena vraća poseban razlog, tek nakon potvrđene AAI prijave. Ostala odbijanja ostaju neutralna | odgovor ne otkriva ništa o računu | K | FAK-1-SRV |
| FAK-9-SRV | Početna boja iz palete i podaci u imeniku; ustanova ih može promijeniti (proširuje ADM-ZNK-1-SRV) | boje zadovoljavaju kontrast u svijetloj i tamnoj temi | | FAK-1-SRV, ADM-ZNK-1-SRV |
| FAK-10-SRV | Tekst o uporabi alata i umjetne inteligencije kao podatak fakulteta, s izvorom i datumom | FPZG vidi članak 8.; ostali svoj tekst ili samo pravila zadatka | | FAK-1-SRV |

### Web

| ID | Zadatak | Gotovo kad | Ovisi |
|---|---|---|---|
| FAK-3 | „Zahtjevi rada”, „Kostur rada”, format stranice i alati struke iz važećeg profila; izmišljeni fakulteti brišu se iz aplikacije | novi rad odmah ima dijelove i oblik svojeg fakulteta; uz pravila piše odakle su | FAK-3-SRV |
| FAK-4 | Navodi, popis literature, brzi citat i izvoz u stilu fakulteta kroz Lektin oblikovatelj; nema pada na FPZG | isti izvor daje isti zapis u tekstu, popisu i Wordu | FAK-4-SRV, ED-FAK-02 |
| FAK-5 | Logo, naziv i pozdrav pri ulasku za sve uloge; logo i u bočnoj traci | bez loga stoji kratica fakulteta | FAK-5-SRV |
| FAK-6 | Obrazac predloška rada bez upisanog FPZG-a | stil je unaprijed postavljen i vidljiv | FAK-6-SRV |
| FAK-7 | Čarobnjak za novu ustanovu: izbor fakulteta iz imenika | operater ne upisuje domenu ni naziv | FAK-7-SRV |
| FAK-8 | Poruka „Tvoj fakultet još nije uključen u Ducturu” | ostala odbijanja izgledaju kao danas | FAK-8-SRV |
| FAK-9 | Boja fakulteta kao naglasak; podloga i list ostaju „papir i grafit” | jedno pravilo za boju, bez druge palete | FAK-9-SRV, ADM-ZNK-1 |
| FAK-10 | Tekstovi o uporabi alata iz podataka fakulteta; prvo lice rješava ED-POB-163 | naziv jednog fakulteta ne stoji u općim tekstovima | FAK-10-SRV |
| FAK-11 | Kad je za rad moguće više profila, uzima se studij kolegija; ako ga nema, student jednom izabere svoj studij | nudi se samo popis vlastitog fakulteta; izbor se pamti i može se promijeniti | FAK-3-SRV, ADM-NOV-1-SRV |

### Dva fakulteta, prelazak i isti nazivi

| ID | Zadatak | Gotovo kad | Krit. | Ovisi |
|---|---|---|---|---|
| FAK-14-SRV | Uz korisničku oznaku pamti se i trajna (`hrEduPersonPersistentID`) | ista korisnička oznaka s drugom trajnom ne otvara stari račun; prije gradnje provjeriti izdaje li je AAI kroz OIDC | K | |
| FAK-15-SRV | Kolegij i rad nose sastavnicu. Na domeni jednog fakulteta upisuje se sama, a na zajedničkoj je bira nastavnik ili administrator pri otvaranju kolegija, prema odlukama O1 do O8 niže; ako prelazi oko 400 redaka, dijeli se na manje zadatke | na istoj domeni dva kolegija istog naziva s dva fakulteta ostaju odvojena; svaki rad ima pravila svojeg fakulteta (FAK-3-SRV čita sastavnicu rada); testovi iz [plana napada](https://github.com/danielrisavi77-create/Ductus/issues/2080) | K | FAK-1-SRV |
| FAK-16-SRV | Osoba može imati više studija; danas baza čuva jedan (`identity.student_study_status`) | pravo na mentora računa se po studiju rada; student dvaju fakulteta smije imati po jedno otvoreno mentorstvo na svakom (O2) | K | FAK-15-SRV |
| FAK-17-SRV | Student sam traži izvoz svih svojih radova prije odlaska; danas zahtjev upisuje referada (`student-data-export`) | radovi se mogu preuzeti dok AAI račun još vrijedi; izvoz ne briše ništa | K | |
| FAK-18 | Kod odlaska i drugog AAI računa: jasan naziv ustanove u aplikaciji, „Prijavi se drugim AAI računom” i uvoz starog nacrta na novom fakultetu | uvezeni tekst označen je kao uvezen; nedovršena lokalna kopija prvog računa ostaje sačuvana i nevidljiva drugom | | FAK-17-SRV |
| FAK-19 | Naziv fakulteta uz sveučilište svugdje gdje se bira ili ispisuje popis više ustanova | „Ekonomski fakultet” nikad ne stoji bez sveučilišta na takvom popisu | | FAK-1-SRV |

**Odluke o sastavnici kolegija i rada**

Odluka korisnika od 23. 12. 2026. Prenio ju je orkestrator kao odgovore P1 do P8 na [plan napada za FAK-15-SRV](https://github.com/danielrisavi77-create/Ductus/issues/2080) ([zapis](https://github.com/danielrisavi77-create/Ductus/issues/2080#issuecomment-7976361890)).

| Oznaka | Pitanje | Odluka |
|---|---|---|
| O1 (P1) | Mentorstvo bez kolegija | sastavnicu bira student pri prijavi mentorstva, a mentor je potvrđuje |
| O2 (P2) | Student dvaju fakulteta | smije imati po jedno otvoreno mentorstvo na svakom |
| O3 (P3) | Stari kolegiji i radovi na zajedničkoj domeni | sastavnicu određuje administrator; dotad vrijede opća pravila, uz jasnu napomenu |
| O4 (P4) | Pogrešna sastavnica | ispravlja je nastavnik ili administrator do prve predaje; promjena se bilježi u revizijski trag |
| O5 (P5) | Koje sastavnice nastavnik smije birati | samo one za koje je potvrđen; prvi put ga potvrđuje administrator |
| O6 (P6) | Zajednički kolegij ili kolegij sveučilišta | nosi sastavnicu koja ga izvodi i njezina pravila, i za studenta druge sastavnice; bez sastavnice je samo kolegij koji izvodi samo sveučilište, a tada vrijede opća pravila (D-349, 24. 12. 2026.); pravila iz sastavnice studenta odgođena su dok se ta sastavnica pouzdano ne zna |
| O7 (P7) | Dok su imena skrivena | nastavnik ne vidi da je student izabrao druga pravila |
| O8 (P8) | Ustanova koje nema u imeniku | kolegij se može otvoriti, s oznakom „fakultet nije određen” i općim pravilima |

**Zajednički kolegiji: što je provjereno (24. 12. 2026.)**

Pravilo korisnika od 24. 12. 2026.: prije svakog zadatka istražuju se stvarna pravila hrvatskih fakulteta; ništa se ne gradi po pretpostavci. Korisnik je istoga dana prihvatio da u zajedničkom kolegiju vrijede pravila fakulteta koji ga izvodi.

| Sveučilište | Nalaz | Izvor |
|---|---|---|
| Zagreb | nositelj sveučilišnog izbornog kolegija uvijek je sastavnica, sama ili s drugima; izvodi ih se „tek nekoliko” | [Smjernice Odbora za upravljanje kvalitetom, 2025.](https://www.unizg.hr/fileadmin/rektorat/Studiji_studiranje/Studiji/Kvaliteta/Kvaliteta1/Smjernice_OUK_sveucilisni_izborni_kolegiji.pdf) |
| Rijeka | u ljetnom semestru 2025./2026. 146 zajedničkih kolegija; 129 izvode fakulteti, a 17 samo sveučilište (npr. Centar za napredne studije, Centar za sport) | [popis zajedničkih kolegija](https://uniri.hr/wp-content/uploads/2026/01/1-ZAJEDNICKI-IZBORNI-KOLEGIJI-u-2025_2026-3-LJETNI-20_1_2026.pdf) |
| Pula | student bira i kolegije „vanjske izbornosti na razini Sveučilišta” | [izvedbeni plan Filozofskog fakulteta](https://ffpu.unipu.hr/_download/repository/IPN%20JIM%202025._2026.%20i%20sillabi.pdf) |
| Osijek, Split, Zadar, Slavonski Brod, Dubrovnik, Sjever | nije nađeno pravilo o tome tko je nositelj | |

- Kolegij bez sastavnice zato treba samo na zajedničkoj domeni sveučilišta. Na domeni jednog fakulteta kolegij uvijek nosi taj fakultet.
- „Nije određeno” (čeka izbor, O3) i „izvodi sveučilište” nisu isto i moraju se razlikovati u bazi i na ekranu.
- **Nije nađen propis** koji izričito kaže čije upute vrijede za seminarski rad studenta s drugog fakulteta. Najbliže je da student kolegij pohađa „prema uvjetima i rasporedu nastave odabranog kolegija” ([FMTU, 2026.](https://fthm.uniri.hr/wp-content/uploads/2026/03/Uputa-upis-izbornog-kolegija-na-UNIRI-2026.pdf)). Upute za pisanje fakulteti pišu za vlastite studente ([Pravni u Rijeci](https://pravri.uniri.hr/files/Dokumenti/Pravilnici/uputeradovi.pdf), [FOOZ u Puli](https://fooz.unipu.hr/_download/repository/Upute%20za%20pisanje%20seminarskih,%20zavr%C5%A1nih%20i%20diplomskih%20radova.pdf)). Zato je to zadana vrijednost, a ne propis: student je u „Zahtjevi rada” može promijeniti.

### Rad koji se sam popuni

Odluka korisnika (23. 12. 2026.): kad nastavnik zada rad, student u editoru odmah dobiva naslovnicu, sadržaj, dijelove rada, popis literature i izjave, i to s podacima koje aplikacija već zna. Najprije list za pisanje u aplikaciji, a preuzeta datoteka poslije.

| ID | Zadatak | Gotovo kad | Krit. | Ovisi |
|---|---|---|---|---|
| FAK-20 | Naslovnica na listu iz Lektina predloška fakulteta za vrstu rada, s podacima iz `student.assignment-title-page.get` | fakultet, vrsta rada, mentor, ime i godina upisani su sami; piše odakle je raspored i što nedostaje; bez predloška vrijedi opća naslovnica | | |
| FAK-21 | Prvo otvaranje rada odmah pokazuje naslovnicu, sadržaj i popis literature; danas naslovnicu treba uključiti u izborniku Prikaz | student ne traži ništa u izborniku; njegov kasniji izbor prikaza ostaje; na telefonu tekst ostaje čitljiv | | FAK-20 |
| FAK-22-SRV | Početni dijelovi rada iz važećeg profila i vrste rada, i kad nastavnik nije odabrao predložak; uz njih tekst izjave fakulteta | predložak nastavnika ima prednost; nepotvrđen dio označen je; predani i započeti rad se ne mijenjaju | K | FAK-3-SRV |
| FAK-22 | Novi, prazan rad otvara se s tim dijelovima i izjavom, bez izmišljenih fakulteta | jedan potez „Poništi” vraća prazan list; tekst izjave ne smatra se studentovim tekstom | | FAK-22-SRV, FAK-3 |
| FAK-23-SRV | Osoba sama bira oblik „student” ili „studentica”, odnosno „mentor” ili „mentorica”; uz mentorstvo stoji odobreni naslov teme | oblik se nikad ne pogađa iz imena; bez izbora vrijedi neutralan zapis | K | |
| FAK-23 | Izbor oblika u profilu; naslovnica i izjave koriste izabrani oblik i naslov koji je odobrio mentor | izbor se može promijeniti u svakom trenutku | | FAK-23-SRV, FAK-20 |
| FAK-24-SRV | Preuzeti Word i PDF imaju istu naslovnicu, polje sadržaja, popis literature i izjave kao list | naslovnica u datoteci više nije prazna; Word sam osvježava sadržaj | K | FAK-20, FAK-22-SRV |
| FAK-25 | Uz prikazanu naslovnicu list nema vlastito zaglavlje (vrsta, naslov, fakultet, kolegij) ni poruku o slanju na poslužitelj; isto na računalu i mobitelu | iza naslovnice odmah dolazi sadržaj ili dio koji fakultet traži; stanje spremanja ostaje u oznaci u gornjoj traci | | FAK-21 |
| FAK-26-SRV | Raspored početnih dijelova po fakultetu i vrsti rada: sažetak i ključne riječi (hrvatski, engleski ili oba), prije ili poslije sadržaja, s dopuštenom duljinom i brojem ključnih riječi | izvor svake vrijednosti je naveden; što fakultet ne propisuje, ne traži se i ne izmišlja | K | FAK-22-SRV |
| FAK-26 | List prikazuje te dijelove na mjestu i s nazivima koje fakultet propisuje; uz njih broj riječi i ključnih riječi prema pravilu | fakultet koji sažetak ne traži nema ga na listu; dva fakulteta s različitim redom prikazana su u testu | | FAK-26-SRV, FAK-22 |
| FAK-27-SRV | Prijevod sažetka i ključnih riječi, svrha `translation`, samo za rad čiji zadatak to dopušta | bez uključenog pomoćnika ustanove i dopuštene svrhe ništa se ne šalje; ime studenta i mentora ne ide pružatelju | K | FAK-26-SRV |
| FAK-27 | Dok student piše hrvatski sažetak i ključne riječi, ispod se istodobno pojavljuje engleski | prijevod se osvježava u stanci pisanja; jednim potezom ulazi u rad; ručno ispravljen engleski tekst nikad se ne prepisuje, nego piše da je hrvatski u međuvremenu promijenjen; razlika u brojkama i nazivima je označena | | FAK-27-SRV, FAK-26 |
| FAK-28 | Kad prijevod nije dopušten, prazan engleski dio s nazivima koje fakultet traži | student vidi zašto se ne prevodi i piše sam | | FAK-26 |

**Sažetak na dva jezika.** Odluka korisnika (23. 12. 2026.): hrvatski sažetak i ključne riječi trebaju se sami pojaviti i na engleskom, ako to fakultet traži. Pritom vrijede dva prihvaćena pravila: student potvrđuje prijevod prije nego što uđe u rad (D-46), a u zapisu stoji da je iz AI pomoćnika, sa svrhom prijevod (`PRODUCT.md` §5, pravilo 8). Zato se engleski tekst pokazuje odmah, uživo, ali postaje dio rada tek jednim potezom studenta. Upis bez ikakve potvrde tražio bi novu odluku umjesto D-46.

Stanje u Lekti (provjereno 23. 12. 2026.): od 500 profila njih 111, u 51 skupini fakulteta, navodi sažetak među obveznim dijelovima, a 67 navodi ključne riječi. Redoslijed prema sadržaju i dopuštena duljina uglavnom su samo u opisu, pa ih FAK-26-SRV mora prepisati iz pravilnika. Za ostale profile ne zna se traži li fakultet sažetak.

Stanje predložaka: 198 naslovnica za 109 fakulteta (108 prema službenom izvoru, 90 izvedeno iz objavljenih radova) i 18 izjava. Fakultet bez predloška dobiva opću naslovnicu, a izjava se ne izmišlja.

### Provjera cjeline

| ID | Zadatak | Gotovo kad |
|---|---|---|
| FAK-12 | Test koji pada kad se naziv, stil ili pravilo jednog fakulteta upiše u opći kod ili tekst | iznimka mora biti na popisu, uz razlog |
| FAK-13 | Lokalna prijava s tri izmišljene ustanove i svih pet uloga, bez ijedne postavke administratora | svaka vidi svoj naziv, znak i boju, a student svoja pravila, citiranje, kostur i izvoz; nijedna ne vidi tuđe |

## Dva fakulteta i prelazak: pravila i stanje

Pitanje korisnika od 23. 12. 2026. Provjereno u propisima, na stranicama AAI@EduHr i u kodu.

**Što kažu propisi**

- Dva studija su dopuštena. Ministar posebno uspješnom studentu može odobriti plaćanje još jednog redovitog studija ([Zakon, čl. 79. st. 4.](https://narodne-novine.nn.hr/clanci/sluzbeni/2022_10_119_1834.html)). Ostali ga mogu upisati o svom trošku ([tumačenje MZO-a, 2024.](https://uniri.hr/wp-content/uploads/2024/10/Ostvarenje-prava-na-subvenciju-skolarine_tumacenje-i-upute_MZO_200924.pdf)). Uvjete propisuje fakultet.
- Status studenta prestaje i ispisom. Prelazak odobrava fakultet na koji student ide (primjer: [Pravilnik Sveučilišta u Osijeku, čl. 23. do 26.](https://www.unios.hr/wp-content/uploads/2026/02/PRAVILNIK-o-studijima-i-studiranju-procisceni-2025.pdf)).
- AAI identitet daje matična ustanova i vrijedi „dokle god traje njihova povezanost s matičnom ustanovom u kojoj su ga dobili” ([AAI@EduHr](https://www.aaiedu.hr/o-sustavu)). Oznaka je `ime@domena`, s jednom matičnom ustanovom.
- Zato dva fakulteta s vlastitim domenama znače dva AAI identiteta, ako ga oba izdaju. To je zaključak iz opisa atributa, ne izričito pravilo. Jedan fakultet piše da korisnici „u pravilu posjeduju samo jedan” ([PMF Split](https://www.pmfst.unist.hr/wp-content/uploads/2018/10/ldap_imenik-funkcionalnost_odrzavanje_prava_obaveze_korisnika.pdf)).
- **Nije pročitan** sam Pravilnik o ustroju AAI@EduHr: poslužitelj odbija automatsko čitanje. Srce treba pitati što vrijedi za studenta dvaju fakulteta i izdaje li se ista korisnička oznaka ikad drugoj osobi.

**Što radi aplikacija**

| Slučaj | Danas | Treba |
|---|---|---|
| Dva fakulteta, dva AAI računa (FER i FFZG) | dva potpuno odvojena računa; ništa se ne miješa | samo jasniji prijelaz (FAK-18) |
| Dva fakulteta, jedan AAI račun (npr. dva riječka, `uniri.hr`) | jedan račun i jedna pravila za cijelo sveučilište: **pogrešno** | pravila po kolegiju i radu (FAK-15-SRV) |
| Dva fakulteta različitih domena, a student ima samo jedan AAI račun | na drugi se ne može prijaviti | drugi fakultet izdaje mu identitet; druge prijave nema (D-09) |
| Dva studija na istom fakultetu | čuva se samo jedan studij | FAK-16-SRV i FAK-11 |
| Prelazak na drugu domenu | nov, prazan račun; stari radovi ostaju starom fakultetu, a student do njih više ne može kad mu se AAI ugasi | FAK-17-SRV i FAK-18 |
| Prelazak unutar iste domene | isti račun i radovi, ali nema promjene fakulteta | FAK-15-SRV |
| Dva fakulteta istog naziva | podaci se ne miješaju, jer je ključ domena; naziv u popisu može zbuniti | FAK-19 |
| Dvije osobe istog imena | odvojeni računi; popisi uz ime pokazuju grupu, kolegij ili rad | ništa |
| Dva kolegija istog naziva na zajedničkoj domeni | nastavniku se nudi tuđi postojeći kolegij | FAK-15-SRV |
| Ista korisnička oznaka poslije dodijeljena drugoj osobi | prijava se odbija ako se `sub` razlikuje; ako AAI pošalje isti `sub`, nova osoba dobiva tuđi račun | FAK-14-SRV |

**Pravila**

- Računi se ne spajaju sami, ni po imenu, ni po OIB-u, ni po e-pošti (D-200 za e-poštu). Fakulteti su odvojeni voditelji podataka.
- Rad ostaje na fakultetu na kojem je nastao, s njegovim pravilima i zapisom nastanka. Zapis se ne prenosi na drugi fakultet.
- Prelazak nikad ne mijenja stari ni predani rad.

## Redoslijed

1. FAK-1-SRV i FAK-2-SRV.
2. FAK-14-SRV i FAK-15-SRV, prije prve stvarne prijave i prije FAK-3-SRV. Zatim FAK-3-SRV, FAK-4-SRV i FAK-5-SRV, pa FAK-3, FAK-4 i FAK-5. Tu nestaje tuđi FPZG.
3. FAK-6 do FAK-8, oba dijela.
4. FAK-9 do FAK-11.
5. FAK-12 ide uz prvi web zadatak, a FAK-13 raste sa svakim korakom.
6. FAK-16-SRV do FAK-19 nakon koraka 2.
7. FAK-20 i FAK-21 mogu odmah, jer koriste postojeće ugovore. FAK-22 ide nakon FAK-3-SRV, a FAK-23 i FAK-24-SRV poslije toga. FAK-25 ide odmah nakon FAK-21. FAK-26 do FAK-28 idu nakon FAK-22.

## Granice

- **Uključivanje ustanove ostaje.** Pravila se postavljaju sama, ali novi fakultet i dalje mora biti dodan u Ducturu, jer ima svoj ugovor, administratora i ključ za potpis. Prijava ne stvara ustanovu.
- **Administrator, mrežni inženjer i operater i dalje se imenuju.** AAI kaže tko je student ili djelatnik, ne i tko upravlja sustavom.
- **Kvaliteta ovisi o Lekti.** Fakultet bez pravila dobiva opća pravila uz jasnu poruku.
- Promjena pravila ne mijenja već predani rad.
- Operater vidi izgled svoje ustanove; to mu ne daje pristup podacima drugih.
- `hrEduPersonHomeOrg` „odgovara DNS (Internet) domeni matične ustanove” i ima jednu vrijednost ([opis atributa](https://www.aaiedu.hr/sheme/atributi/person/hrEduPersonHomeOrg), pročitano 23. 12. 2026.). Stvarna AAI prijava još nije isprobana (S4 u `PLAN-MIGRACIJE.md`).

Izvor domena: https://www.aaiedu.hr/statistika-i-stanje-sustava/maticne-ustanove
