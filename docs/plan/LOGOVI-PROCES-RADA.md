# Logovi i proces rada u Ducturi, plan

Datum: 2026-12-24. Ideja Daniela: kao Warcraft Logs, svaka sesija pisanja ima svoj proces, a predani rad ima pregledan, zanimljiv i interaktivan prikaz nastanka za profesora i studenta. Student vidi točno isto što vidi profesor. Bez postotka AI, bez presude, svaki znak je razlog za razgovor.

Ovaj dokument spaja plan, usporedbu s pravim kodom, detaljnu razradu i runde poboljšanja mocka. Mock je logovi-proces-mock-2026-12-24.html u radnom prostoru Ducture, ogledni podaci, nije slika iz aplikacije.

Sadržaj: 1. Plan. 2. Usporedba s pravim kodom. 3. Detaljna razrada. 4. Mock i runde poboljšanja.


---

## 1. Plan, logovi kao Warcraft Logs

Datum: 2026-12-24. Ideja Daniela: kao Warcraft Logs, svaka sesija pisanja ima svoj proces, a predani rad ima pregledan, zanimljiv i interaktivan prikaz nastanka za profesora i studenta.

### Kako rade Warcraft logovi

World of Warcraft piše combat log datoteku kad se uključi Advanced Combat Logging. U njoj je svaki događaj s vremenom: svako bacanje čarolije, pogodak, liječenje, smrt i položaj igrača. Sama datoteka je nečitljiv zid teksta. Warcraft Logs je pretvara u izvještaj: tablice, grafove, timeline i replay.

Ključni dijelovi prikaza:

1. Popis borbi. Svaki pokušaj je jedan red: naziv, težina, trajanje, ishod. Klik otvara taj pokušaj.
2. Sažetak. Prvi ekran daje oblik cijele borbe u nekoliko brojeva i grafova.
3. Timeline. Vodoravna traka vremena, na njoj faze, događaji i smrti. Odabir razdoblja povlačenjem po grafu sužava sve prikaze.
4. Replay. Borba se pušta kao video, točke se miču po karti, brzina se mijenja, klik na događaj skače na taj trenutak.
5. Events. Svaki događaj s točnim vremenom, gumb za skok u replay na taj trenutak.
6. Filteri i pinovi. Odabir igrača, faze ili čarolije, plus gumb izdvaja graf za usporedbu.
7. Deaths. Za svaku smrt rekonstrukcija zadnjih sekundi, što se dogodilo prije.

Izvori: https://www.icy-veins.com/wotlk-classic/how-to-analyze-wotlk-classic-raid-logs-with-warcraftlogs , https://www.parsecard.app/guides/reading-warcraftlogs-report , https://www.archon.gg/wow-forever/articles/help/how-to-navigate-through-logs , https://raidstrats.gg/features/log-replay

### Što rade stranice za vizualizaciju logova

Isti obrazac svugdje: događaji se bilježe kao nepromjenjive činjenice s vremenom i vrstom, stanje se izvodi iz loga, snimke stanja ubrzavaju prikaz. Prikaz ima dvije ploče, tok događaja i trenutno stanje, scrubber za putovanje kroz vrijeme, boje po vrsti događaja, replay s brzinama i klik na događaj za detalje. Session replay alati rekonstruiraju sesiju iz događaja bez snimanja ekrana, s markerima u boji, timeline listom i agregatnim grafovima, uz filtere po vrsti događaja.

Izvori: https://www.boneko.eu/en/posts/advanced-vue-state-event-sourcing-projections-and-collaboration-friendly-uis/ , https://www.veritametrics.com/documentation/session-replay

### Prijevod na Ducturu

Borba je sesija pisanja. Combat log je log događaja pisanja. Replay je prikaz nastanka rada.

#### Bilježenje, svaka sesija ima svoj proces

Svaka sesija pisanja je jedan zapis, kao jedna borba:

- početak i kraj sesije, trajanje, uređaj
- događaji s vremenom: pisanje, brisanje, veliki blok, citat dodan, izvor dodan, komentar mentora, revizija nakon komentara, deklaracija AI, predaja
- snimka teksta na kraju sesije i na važnim događajima
- broj riječi kroz vrijeme, po poglavljima

Student vidi isti zapis kao profesor. Nema skrivenog nadzora, nema cijelog ekrana, samo rad u aplikaciji.

#### Prikaz predanog rada, četiri pogleda

1. Sažetak nastanka. Prvi ekran: koliko sesija, ukupno vrijeme, broj verzija, graf riječi kroz dane, faze rada nacrt, razrada, revizija, završna. Kao summary tab.
2. Timeline. Vodoravna traka od prvog do zadnjeg dana, svaka sesija blok, na njoj markeri: citat, komentar, veliki blok bez revizije, deklaracija. Povlačenje odabire razdoblje, svi prikazi se sužavaju. Kao timeline i odabir faze.
3. Replay nastanka. Tekst se gradi pred očima, play, pauza, brzina, scrubber. Klik na marker skače na taj trenutak i pokazuje tekst kakav je tada bio. Kao replay borbe, samo je karta dokument.
4. Događaji. Popis s točnim vremenom i vrstom, filter po vrsti, gumb za skok u replay. Kao events tab.

Dodatno: usporedba dvije verzije ili dvije sesije jedna ispod druge, kao compare timelines. Tihi znak velikog bloka bez revizije je marker na timelineu, razlog za razgovor, ne presuda, bez postotka AI.

#### Mobilno

Prvi ekran samo sažetak i timeline, replay i događaji iza kartica na klik, malo skrolanja, gumb natrag na vrh. Scrubber velik za prst.

### Faze gradnje

1. Log događaja po sesiji u postojećim verzijama, vrste događaja i snimke.
2. Sažetak i timeline predanog rada, markeri i filteri.
3. Replay nastanka sa scrubberom i skokom iz događaja.
4. Usporedba sesija i verzija, izvoz prikaza za evidenciju.
5. Ogledni rad s punim procesom za prezentaciju, samohodna prezentacija koristi isti replay.

### Granice

Bez nadzora cijelog ekrana, bez postotka AI, bez presude. Student vidi sve što vidi profesor. Log je evidencija nastanka, ne dokaz krivnje.


---

## 2. Usporedba s pravim kodom

Datum: 2026-12-24. Provjereno u repozitorijima ductura/Institution_front_web_chrome i ductura/Institution_server, traženje koda, ne svjež staging test.

### Već postoji u kodu

- Replay nastanka: src/components/replay/ReplayView.tsx i replay-view.ts, timeline po promjenama, cijeli tekst ili jedan odlomak, povijest odlomaka kojih više nema u završnom tekstu.
- Sesija pisanja: packages/app/src/host/editor/writing-session/WritingSessionHost.tsx i session-request.ts.
- Evidencija sesije: src/components/editor/evidence-session.ts.
- Log radnji: Institution_server server/contracts/routes/action-log.ts, docs/contracts/action-log-v1.md, server/database/action-log/index.ts, i prikaz studentu action-log/messages.hr.ts.
- Tihi znak velikog bloka i usmena obrana: prototip provjera plagijata, dokaz-nastanka.ts i usmena-obrana.ts, još nije proizvod.

### Djelomično

- Timeline postoji po promjenama u replayu, ali ne kao traka dana sa sesijama kao blokovima i markerima citat, komentar, deklaracija.
- Događaji postoje kao log radnji, ali ne kao popis s filterima po vrsti i skokom u replay na trenutak.
- Verzije i snimke postoje kroz replay korake, broj riječi kroz dane kao graf sažetka nije nađen.

### Nema, to je novi posao po planu

1. Sažetak nastanka kao prvi ekran: sesije, vrijeme, verzije, graf riječi po danima, faze.
2. Timeline dana sa sesijama i markerima, odabir razdoblja sužava prikaze.
3. Replay s play, pauzom, brzinama i velikim scrubberom za mobitel, klik na događaj skače u replay.
4. Usporedba dvije sesije ili verzije.
5. Ogledni rad s punim procesom za prezentaciju.

Zaključak: temelj je već napravljen, replay, sesija i log radnji. Novi posao je prikaz u stilu logova, sažetak, timeline dana i događaji s filterima, ne bilježenje od nule.

Mock: logovi-proces-mock-2026-12-24.html, ogledni podaci, nije slika iz aplikacije.


---

## 3. Detaljna razrada

Datum: 2026-12-24. Ideja Daniela: kao Warcraft Logs, svaka sesija pisanja ima svoj proces, predani rad ima pregledan, zanimljiv i interaktivan prikaz nastanka za profesora i studenta.
Osnova: logovi-proces-rada-plan-2026-12-24.md i logovi-proces-usporedba-2026-12-24.md. Mock: logovi-proces-mock-2026-12-24.html, ogledni podaci, nije slika iz aplikacije.

### 1. Načelo

1. Log je evidencija nastanka, ne dokaz krivnje. Svaki nalaz je razlog za razgovor, ne presuda.
2. Student vidi točno isto što vidi profesor, u istom trenutku, bez skrivenih polja.
3. Nema postotka AI, nema postotka sličnosti kao presude, nema nadzora cijelog ekrana, nema bilježenja izvan aplikacije.
4. Događaj je nepromjenjiva činjenica s vremenom i vrstom. Stanje teksta u bilo kojem trenutku izvodi se iz loga i snimki.
5. Prikaz je za razumijevanje procesa u 30 sekundi, detalji su iza klika.

### 2. Model podataka

#### 2.1 Sesija pisanja

Jedna sesija je jedna borba iz Warcraft logova, jedan zapis:

| Polje | Značenje |
|---|---|
| session_id | jedinstveni zapis sesije |
| work_id, author_id | rad i autor, kod grupnog rada autor po događaju |
| started_at, ended_at | početak i kraj, vremenska zona Europe/Zagreb u prikazu |
| active_seconds | aktivno pisanje, pauze dulje od 5 minuta ne broje se |
| device_kind | mobitel, računalo, tablet, bez otiska uređaja |
| words_start, words_end | broj riječi na početku i kraju sesije |
| phase | nacrt, razrada, revizija, završna, izvedena, student je može ispraviti |
| snapshot_end_id | snimka teksta na kraju sesije |

Pravila sesije: nova sesija nakon 30 minuta neaktivnosti ili zatvaranja rada. Sesija kraća od 1 minute bez promjene teksta ne prikazuje se kao sesija, ostaje u logu. Prekid veze ne gubi događaje, šalju se kad se veza vrati, redoslijed po klijentskom vremenu i rednom broju.

#### 2.2 Događaj

| Polje | Značenje |
|---|---|
| event_id, session_id, seq | redoslijed unutar sesije, bez rupa |
| at | vrijeme događaja |
| kind | vrsta iz tablice 2.3 |
| actor | student, mentor, sustav |
| chapter_id, paragraph_id | gdje se dogodilo, ako postoji |
| words_delta | promjena broja riječi, može biti negativna |
| payload | mali opis, na primjer izvor citata, razina deklaracije, bez sadržaja izvan rada |
| snapshot_id | snimka teksta nakon važnog događaja, inače prazno |

#### 2.3 Vrste događaja

| Vrsta | Kad nastaje | Marker | Filter |
|---|---|---|---|
| session_start, session_end | početak i kraj sesije | ne | sesije |
| writing | skup tipkanja, sažet u interval od 30 sekundi | ne | pisanje |
| deletion | veće brisanje, preko 50 riječi odjednom | da, sivo | pisanje |
| large_block | umetnut blok preko praga, na primjer 300 riječi odjednom | da, žuto, tihi znak | znakovi |
| block_revised | veliki blok kasnije revidiran | da, zeleno | znakovi |
| citation_added | citat umetnut u tekst | da, plavo | citati |
| source_added | izvor dodan u bibliografiju | da, plavo | citati |
| citation_removed | citat ili izvor uklonjen | ne | citati |
| mentor_comment | mentor ostavio komentar | da, ljubičasto | mentor |
| comment_resolved | komentar riješen revizijom | da, zeleno | mentor |
| ai_suggestion_accepted, ai_suggestion_rejected | razina 2, prijedlog bez pisanja teksta | ne | AI |
| ai_text_declared | razina 3, AI tekst s deklaracijom | da, narančasto | AI |
| lekta_check | provjera pravopisa i forme, razina 1 | ne | AI |
| declaration | deklaracija AI pri predaji | da, narančasto | AI |
| submission | rad predan | da, crno | predaja |
| grade, rubric | ocjena i rubrika, samo nakon predaje | da, crno | predaja |
| access_view | tko je gledao rad, iz loga pristupa | ne | pristup |

Prag velikog bloka i pravilo revizije dolaze iz prototipa dokaz-nastanka.ts, prag se mjeri na pravim radovima prije pilota, ne nagađa se. Veliki blok s revizijom nije znak. Blok iz vlastitog ranijeg nacrta u aplikaciji označava se kao premještanje, ne kao umetanje.

#### 2.4 Snimke i verzije

Snimka teksta na kraju svake sesije i nakon važnih događaja: predaja, deklaracija, komentar mentora, veliki blok. Između snimki replay rekonstruira tekst iz događaja pisanja. Verzija za prikaz je snimka, broj verzija u sažetku je broj snimki. Snimke se čuvaju kao razlika prema prethodnoj, ne cijeli tekst svaki put.

### 3. Prikaz predanog rada, četiri pogleda

Redoslijed na mobitelu: sažetak, timeline, replay, događaji. Na računalu sažetak i timeline gore, replay i događaji jedan pored drugog.

#### 3.1 Sažetak nastanka, prvi ekran

Kao summary tab u Warcraft logovima, oblik cijelog rada u nekoliko brojeva:

- sesija: broj, aktivno vrijeme ukupno, raspon dana od prve do zadnje sesije
- verzija: broj snimki, riječi na kraju, riječi dodane i obrisane ukupno
- graf riječi po danima: stupci po danu, klik na stupac sužava timeline na taj dan
- faze: nacrt, razrada, revizija, završna, traka s udjelom vremena po fazi
- citati i izvori: broj, zadnji dodan kad
- mentor: broj komentara, riješenih, vrijeme do revizije nakon komentara
- deklaracija AI: razina 0 do 3, vidljiva odmah, bez postotka
- znakovi za razgovor: broj, svaki s linkom na trenutak, formulacija razlog za razgovor

Pravilo: sažetak ne daje ocjenu procesa, nema semafora dobar loš, nema rangiranja studenata.

#### 3.2 Timeline

- Vodoravna traka od prvog do zadnjeg dana, svaka sesija blok širine po aktivnom vremenu, boja po fazi.
- Markeri na traci po vrsti iz tablice 2.3, legenda boja ispod trake, marker je gumb od najmanje 44 puta 44 točke za prst.
- Klik na sesiju otvara karticu sesije: vrijeme, trajanje, riječi od do, događaji te sesije, gumb replay od te sesije.
- Klik na marker skače u replay na taj trenutak i ističe događaj u popisu.
- Povlačenje po traci odabire razdoblje, sažetak, replay i događaji sužavaju se na odabir, gumb poništi odabir vraća sve. Na mobitelu odabir ide dvama dodirima, početak i kraj, bez preciznog povlačenja.
- Dan bez sesije je prazan prostor, ne greška. Duga pauza se sažima i označava brojem dana.

#### 3.3 Replay nastanka

Kao replay borbe, samo je karta dokument:

- tekst se gradi pred očima, dodano zeleno, obrisano crveno precrtano u trenutku brisanja, pa nestaje
- play, pauza, brzine 0,5, 1, 2, 4, scrubber velik za prst, vrijeme i sesija iznad teksta
- korak natrag i naprijed po događaju, skok na sljedeći marker
- prikaz cijelog teksta ili jednog poglavlja, povijest odlomaka kojih više nema u završnom tekstu, to već postoji u ReplayView
- klik na događaj ili marker postavlja replay na taj trenutak, pauziran
- replay nikad ne mijenja rad, samo čita log i snimke
- dugi rad: replay učitava poglavlje po poglavlje, ne cijeli dokument odjednom

#### 3.4 Događaji

- Popis s vremenom, vrstom, poglavljem i promjenom riječi, najnoviji gore, gumb za skok u replay.
- Filteri kao čipovi: sve, pisanje, citati, mentor, AI, znakovi, predaja, pristup. Više filtera odjednom, brojač po filteru.
- Pretraga po poglavlju i izvoru citata.
- Grupiranje: writing događaji sažeti po sesiji, važni događaji uvijek pojedinačno.
- Svaki događaj ima isti opis za studenta i profesora, na hrvatskom, bez tehničkih kodova.

### 4. Usporedba

- Dvije sesije jedna ispod druge: timeline, riječi, događaji, razlika teksta na kraju svake.
- Dvije verzije: tekst s istaknutim dodanim i obrisanim, broj riječi, citati dodani i uklonjeni.
- Prije i poslije komentara mentora: komentar, revizija, vrijeme između.
- Usporedba dvaju studenata ne postoji. Usporedba s prosjekom razreda ne postoji, to bi bilo rangiranje.

### 5. Sesija uživo i Nastava

- Tijekom pisanja student vidi svoju sesiju: vrijeme, riječi, događaji, isto što će vidjeti profesor.
- Nastava: profesor vidi rad uživo u aplikaciji, ne cijeli ekran, student vidi da se gleda, log pristupa bilježi gledanje.
- Nakon predaje log se zaključava za taj predani primjerak, daljnje pisanje je nova verzija, ne mijenja predani log.

### 6. Mobilno

- Prvi ekran samo sažetak i timeline, replay i događaji iza kartica na klik, malo skrolanja, gumb natrag na vrh.
- Scrubber i markeri veliki za prst, najmanje 44 točke, filteri čipovi u jednom redu s pomicanjem u stranu.
- Graf riječi po danima čitljiv na 360 točaka širine, brojevi ne manji od 13 točaka.
- Replay tekst u jednoj koloni, ista širina kao ogledni rad, bez vodoravnog skrolanja.
- Radi na sporoj vezi: sažetak i timeline prvi, replay učitava po poglavlju, događaji po stranici od 50.

### 7. Pristupačnost

- Kontrast teksta i markera najmanje WCAG AA, boja nikad jedini nositelj značenja, marker ima i oblik i opis.
- Sve radi tipkovnicom: tab kroz markere, enter skače u replay, strelice miču scrubber, razmaknica play i pauza.
- Čitač ekrana: timeline kao popis sesija, svaki marker gumb s opisom vrste i vremena, replay ima tekstualni sažetak trenutka.
- Poštuje smanjeno kretanje: replay bez animacije, korak po događaju.
- Fokus vidljiv, naslovi po redu, filteri označeni stanjem uključen isključen.

### 8. Privatnost i prava

- Bilježi se samo rad u aplikaciji: događaji pisanja, citati, komentari, deklaracija, pristup radu.
- Ne bilježi se: druge kartice, drugi programi, tipke izvan editora, položaj, sadržaj izvan rada.
- Student vidi isti log, može izvesti svoj log, zna tko je gledao rad iz loga pristupa.
- Zadržavanje: log i snimke čuvaju se po ugovoru s ustanovom i pravilima fakulteta, brisanje po isteku, izvoz za evidenciju prije brisanja.
- Grupni rad: događaj nosi autora, doprinos se vidi po autoru, bez rangiranja članova.
- Pravna osnova i DPIA prije pilota s pravim studentima, kao i za podudaranje unutar ustanove.

### 9. Odnos prema postojećem kodu

Postoji, iz usporedbe 2026-12-24, traženje koda, ne svjež staging test:

- ReplayView.tsx i replay-view.ts: replay po promjenama, cijeli tekst ili odlomak, povijest obrisanih odlomaka. Novi posao: play, brzine, scrubber, skok iz događaja i markera.
- WritingSessionHost.tsx, session-request.ts, evidence-session.ts: sesija i evidencija sesije. Novi posao: kartica sesije, faze, aktivno vrijeme.
- action-log na poslužitelju i prikaz studentu: log radnji. Novi posao: vrste događaja iz tablice 2.3, filteri, skok u replay.
- Prototip dokaz-nastanka.ts i usmena-obrana.ts: tihi znak i pitanja za obranu. Novi posao: marker znaka na timelineu, link na trenutak, pitanja iz loga.
- Nema: sažetak nastanka, graf riječi po danima, timeline dana sa sesijama, usporedba sesija, ogledni rad s punim procesom.

### 10. Faze gradnje

1. Događaji i sesija: vrste iz tablice 2.3 u postojećem logu radnji, snimke na kraju sesije i važnim događajima, kartica sesije. Gotovo kad ogledni rad ima potpun log bez rupa u redoslijedu.
2. Sažetak i timeline: brojevi, graf riječi po danima, traka sesija s markerima i legendom, odabir razdoblja. Gotovo kad profesor u 30 sekundi vidi oblik nastanka na mobitelu.
3. Replay: play, pauza, brzine, scrubber, skok iz markera i događaja, poglavlje po poglavlje. Gotovo kad klik na svaki marker pokazuje tekst kakav je tada bio.
4. Događaji i filteri: čipovi, brojači, pretraga, grupiranje pisanja. Gotovo kad svaki filter daje točan popis na oglednom radu.
5. Usporedba i izvoz: dvije sesije, dvije verzije, prije i poslije komentara, izvoz prikaza za evidenciju. Gotovo kad izvoz sadrži isti log koji vide student i profesor.
6. Ogledni rad i prezentacija: pun proces na oglednim podacima označenima kao ogledni, samohodna prezentacija koristi isti replay. Gotovo kad cijeli tok ide bez klika na mobitelu.

Svaka faza: jedan zadatak, jedan pull request, zelen CI, pregled za evidenciju i predaju, najnoviji kod ostaje.

### 11. Testovi

- Log: svaka promjena teksta ima događaj, redoslijed bez rupa, prekid veze i povratak ne gube ni ne udvostručuju događaje.
- Sesija: nova nakon 30 minuta, aktivno vrijeme bez dugih pauza, snimka na kraju svake sesije.
- Replay: tekst u svakom trenutku jednak snimci tog trenutka, skok iz markera točan, obrisani odlomak vidljiv u povijesti.
- Sažetak: brojevi iz loga, graf riječi po danima zbraja se na ukupno, faze pokrivaju sve sesije.
- Filteri: svaki filter točan popis, kombinacija filtera, brojači odgovaraju popisu.
- Znak: veliki blok bez revizije je marker, s revizijom nije, premještanje vlastitog teksta nije znak, pošten rad kroz tjedne bez znakova, bez lažnih pozitivnih.
- Pristup: student i profesor vide isti log, drugi student ne vidi tuđi, log pristupa bilježi svako gledanje.
- Mobilno i pristupačnost: 360 točaka širine bez vodoravnog skrolanja, tipkovnica kroz sve, čitač ekrana, kontrast AA, smanjeno kretanje.
- Opterećenje: rad od 100 stranica, 200 sesija, 10000 događaja, sažetak i timeline brzi, replay po poglavlju.

### 12. Granice i otvorena pitanja

- Prag velikog bloka i vrijeme revizije: mjeriti na pravim radovima u pilotu, do tada prototip prag označen kao nemjeren.
- Faze rada: izvedene iz događaja ili ih student bira, odluka Daniela prije faze 2.
- Zadržavanje loga nakon ocjene: po ugovoru ustanove, ne odlučuje aplikacija sama.
- Izvoz: PDF prikaza, sirovi log, oboje, odluka prije faze 5.
- Bez postotka AI, bez presude, bez rangiranja, bez nadzora cijelog ekrana, uvijek.


---

## 4. Mock i runde poboljšanja

Mock: logovi-proces-mock-2026-12-24.html. Ogledni podaci, nije slika iz aplikacije.

### Runda 1, čitanje i scenariji
- Kako čitati proces: 30 sekundi, 2 minute, 10 minuta. Ocjena odvojena od procesa, bez rangiranja.
- Scenariji: ovaj rad, pošten bez znaka, grupni rad, tehnički rad s formulom i crtežom.
- Doprinos po autoru za grupni rad, trag za razgovor, ne ocjena doprinosa.
- Potvrda predaje s otiskom i provjerom cjelovitosti loga.
- Provjera izvora po izvoru, nenalaženje nije presuda.
- Prava i zadržavanje, zahtjev za ispravak, rječnik pojmova, tablica riječi kao pristupačna zamjena za graf.
- Red pregleda za profesora po vremenu predaje, filter s markerom ili bez, bez rangiranja.
- Sesija uživo u Nastavi, student vidi oznaku pogleda, bez cijelog ekrana.
- Kopiranje pitanja, izvoz događaja u CSV, poništavanje svih filtera.
- Spremanje postavki u mocku: tamno, veća slova, objašnjenje, refleksija i kvačice.
- Replay se pauzira kad se kartica preglednika sakrije. Markeri na traci dostupni tipkovnicom.
- Kartice pogleda imaju aria-controls i role tabpanel.

### Runda 2, povjerenje i kontekst
- Kontekst zadatka: kolegij, rok, razina AI kolegija, rubrika odvojena od procesa.
- Što se ne bilježi: sadržaj drugih kartica, cijeli ekran, kamera, svako slovo zasebno.
- Deklaracija kroz vrijeme, promjena razine AI ostaje vidljiva.
- Refleksija studenta uz proces.
- Anonimni agregat za fakultet, samo zbrojevi, bez rangiranja.
- Zahtjev za ispravak događaja, odluka ostaje u logu.
- Replay: ponavljanje, sakrij obrisano, pregled verzije samo za čitanje.

### Runda 3, mobilno i provjera
- Način Samo bitno: sažetak se skrati na priču i prve dvije kartice, za mobitel.
- Provjereno: JavaScript sintaksa prolazi, nema duplih id oznaka, 4 sekcije otvorene i zatvorene, sve funkcije iz onclick postoje, svi getElementById ciljevi postoje.
- Mock je oko 57 KB, jedna datoteka, bez vanjskih ovisnosti.

### Što ostaje za pravu gradnju
Ovo mock ne može riješiti, treba pravi proizvod:
1. Pravi log događaja po sesiji na poslužitelju, snimke verzija i lanac otisaka s pravim hashom i vremenom.
2. Prag velikog bloka mjeren na pravim radovima u pilotu, bez lažnih pozitivnih na poštenim radovima.
3. Podudaranje unutar ustanove i hrvatski korpus samo uz ugovor, nalaz kao odlomak uz izvor.
4. Provjera izmišljenih citata prema pravom katalogu.
5. Grupni doprinos iz pravih izmjena po autoru, tehnički događaji formule i crteža.
6. Prava pristupa po ulozi, log pristupa, zadržavanje i brisanje po ugovoru, GDPR i DPIA.
7. Performanse za tisuće događaja, virtualizacija popisa i replaya.
8. Test s pravim profesorima i studentima na mobitelu, pristupačnost s čitačem zaslona.
9. Izvoz potpisanog loga i potvrde predaje koji fakultet može arhivirati.
10. Odluke Daniela: faze rada izvedene ili student bira, rok zadržavanja loga, oblik izvoza.

Daljnje dodavanje kartica u mock više ne pomaže. Sljedeći korak je gradnja faze 1 iz detaljne razrade: log po sesiji, sažetak i timeline na pravim podacima oglednog rada.
