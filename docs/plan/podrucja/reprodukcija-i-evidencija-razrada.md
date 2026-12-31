# Reprodukcija i evidencija: razrada prikaza i faza

Prilog planu [reprodukcija-i-evidencija.md](reprodukcija-i-evidencija.md). Prijenos teksta bez izmjene iz `LOGOVI-PROCES-RADA.md` (§3) i `LOGOVI-REPLAY-PLAN-IMPLEMENTACIJE.md` (§4–10, §12, §14). Ako se razlikuje od plana područja ili kasnije odluke, vrijede oni. Red posla i poslovi R01–R36 stoje samo u planu područja i karticama.

## Prikaz i model (LOGOVI-PROCES-RADA §3)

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

## Faze, testovi i rizici (LOGOVI-REPLAY-PLAN-IMPLEMENTACIJE)

### 4. Faza 0, preduvjet, pravi tok bez greške

Kada: odmah, prije faze 1 prikaza. Već je korak 1 plana do kraja.

Radi se:
1. Citiranje: sinkronizacija ne staje, izvor ne nestaje iz bibliografije nakon osvježavanja.
2. Blokada predaje ispod minimuma riječi na poslužitelju, s jasnom porukom studentu.
3. Stabilna demo prijava, Demo profesor ne vodi na studenta.
4. Rubrika s kriterijima dostupna mentoru i studentu.
5. Opći komentar mentora ne pada tiho, panel se osvježava.
6. Log pristupa dostupan studentu.
7. Kontrast AA na ekranima procesa.

Gotovo kad: prijava, pisanje, citat, komentar, predaja, ocjenjivanje, odjava prolaze na stagingu bez greške, na mobitelu i desktopu.

### 5. Faza 1, log i sesija, temelj evidencije

Kada: siječanj 2027., uz pripremu pilota. Funkcije istraživanja s oznakom faza 1, popis u prilogu.

Radi se:
1. Vrste događaja iz detaljne razrade, 17 vrsta, u postojećem logu radnji. Događaj je nepromjenjiva činjenica: tko, što, kada, sesija, odlomak, verzija sheme.
2. Snimke: kraj sesije i važni događaji kao checkout, lanac otisaka snimka po snimka.
3. Sesija: kartica sesije, aktivno vrijeme bez dugih pauza, nova sesija nakon 30 minuta, izvorni redoslijed studenta čuva se.
4. Kvaliteta događaja, potvrđeni prefiks loga, offline rad bez gubitka i udvostručavanja, hibridni sat, dvostruko vrijeme događaja.
5. Tablica dopuštenih prijelaza: predaja bez deklaracije, ocjena prije predaje, zatvaranje znaka bez objašnjenja sustav ne dopušta. Nemoguć prijelaz u logu je kvar evidencije, ne znak protiv studenta.
6. Fail-safe evidencije: kvar loga vodi u najograničenije stanje, bez znaka i bez predaje dok se evidencija ne provjeri.
7. Stanje spremanja u ljudskom jeziku, ispravak bez prepisivanja, verzija aplikacije i pravila uz predaju.
8. Politika zadržavanja vidljiva prije predaje, pristup bez stalnih prava, zamrznute verzije pravila i profila.

Gotovo kad: ogledni rad ima potpun log bez rupa u redoslijedu, replay tekst u svakom trenutku jednak snimci tog trenutka, prekid veze ne gubi događaje. Testovi: invarijante replaya, zlatni logovi, svojstva sustava kao testovi izdanja.

### 6. Faza 2, sažetak i timeline, prvi ekran profesora

Kada: siječanj do veljača 2027. Funkcije faze 2 iz priloga, oko 30.

Radi se:
1. Sažetak nastanka: sesije, aktivno vrijeme, verzije, graf riječi po danima, faze rada, deklaracija, citati. Svaka tvrdnja sažetka ima link na trenutak u replayu.
2. Kronologija značajnih događaja umjesto popisa svega. Ključni trenuci, pet trenutaka koji objašnjavaju nastanak.
3. Čitanje u 30 sekundi, 2 minute i 10 minuta. Samo bitno način za mobitel, detalji iza klika, malo scrolla, natrag na vrh.
4. Timeline dana: sesije kao blokovi, markeri citat, komentar, deklaracija, znak, legenda, odabir razdoblja sužava sve prikaze. Trake po poglavljima.
5. Paritet pogleda s dokazom: prekidač Pogled studenta i Pogled profesora, točno isti prikaz, poruka da skrivenih polja nema.
6. Što se ne bilježi, na licu mjesta. Što log ne dokazuje, na kraju svakog izvještaja. Dokumentacija ograničenja uz svaki prikaz.
7. Tekstualna priča procesa za čitač ekrana i ispis, tablica umjesto grafa, replay bez pokreta.
8. Rupa u logu označena kao nepoznato, gramatika praznine, negativni nalaz, uvezeni rad nosi samo trag uvoza.
9. Opaženo, samoprijavljeno, zaključeno odvojeno na svakom znaku i tvrdnji. Rekonstrukcija označena kao zaključak.
10. Bilješka namjere sesije, plan rada i odstupanja, dosje nastanka, indeks procesa uz replay.

Gotovo kad: profesor na mobitelu u 30 sekundi vidi oblik nastanka, student vidi isto, kontrast AA, 360 točaka širine bez vodoravnog scrolla.

### 7. Faza 3, replay koji razumije rad

Kada: veljača do ožujka 2027. Funkcije faze 3 iz priloga.

Radi se:
1. Play, pauza, brzine 0,5 do 4, velik scrubber, markeri na traci, skok iz događaja, markera, citata i komentara u točan trenutak. Poveznica na trenutak.
2. Replay po poglavljima, klik na rečenicu skače na njezino nastajanje, markeri vezani uz odlomak.
3. Groblje odlomaka: obrisani odlomci vidljivi, vraćanje kao nova verzija, nikad prepisivanje loga. Grana rada bez gubitka, variant graph odlomka.
4. Diff po događaju, isječak trenutka s kontekstom prije i poslije, slojevi anotacije, dope sheet i onion skin odlomka, S-notacija procesa.
5. Mentor petlja: komentar, vrijeme do revizije, prije i poslije, zatvaranje, cue plan mentora za Nastavu.
6. Citati kroz vrijeme i namjera citata, podrijetlo odlomka po segmentu kod deklarirane AI pomoći.
7. Stanje prije intervencije alata, vrsta revizije površinska i značenjska, trag prethodnika odlomka.
8. Vjernost replaya kao zaseban test: test reprodukcije prikaza, desinkronizacija kao oznaka, invarijante.

Gotovo kad: klik na svaki marker pokazuje tekst kakav je tada bio, na oglednom radu i na pravom radu iz pilota pripreme, bez lažnog trenutka.

### 8. Faza 4, događaji, znak i pravila kolegija

Kada: ožujak do travnja 2027., prije pilota. Funkcije faze 4 iz priloga. Ovo je najosjetljivija faza, neovisan pregled obvezan.

Radi se:
1. Događaji s filterima: čipovi po vrsti, brojači, pretraga s označenom riječi, grupiranje pisanja, sortiranje, samo markeri, vidljiv filter, super timeline s objašnjivim filterom.
2. Životni ciklus znaka: detekcija, validacija signala, analiza, procjena, akcija odvojeni. Nevalidiran signal student ne nosi. Signal bez nazivnika nije nalaz.
3. Najviše četiri specifična razloga znaka, istinita prema logu, test uklanjanja razloga. Dva praga znaka, prag s kontekstom uloga, proračun nesigurnosti i zaštitni pojas.
4. Studentovo objašnjenje uz trenutak prije razgovora, izjava neslaganja, skup uvjerljivih objašnjenja, matrica konkurentnih objašnjenja, ključne pretpostavke ispisane.
5. Zatvaranje znaka u dvije faze, prvo pogreška sustava. Nedovoljno evidencije kao treće stanje. Suzdržavanje uz razlog.
6. Proračun lažnih znakova po kolegiju: brzo trošenje pauzira pravilo automatski, pauza vidljiva studentu i profesoru. Negativne kontrole, lažni znak kao podatak.
7. Vlastita referenca studenta umjesto populacije, uobičajena varijacija pisanja, kanal unosa kao evidencija bez dijagnoze, diktiranje i čitač ekrana ne smiju izgledati kao blok.
8. Provjera pravila kolegija iz loga bez ocjene studenta: razina AI, minimum, deklaracija, citati, rok. Deklaracija AI po odlomku, AI pomoć ponuđena i prihvaćena odvojeno, status prijedloga.
9. Red pregleda bez rangiranja, otkrivanje konteksta redom, profesor čita trenutak prije objašnjenja. Log pristupa u istom timelineu.
10. Kartica pravila znaka, promjena pravila kao pravilnik, upravljanje promjenom, privremeno pravilo s rokom isteka, klasifikacija odstupanja po učinku i CAPA na zadatak ili aplikaciju.
11. Sigurna luka samoprijave prije predaje, restorativni dogovor popravka, izvediv put popravka uz znak, postupak znaka i žalba u sučelju.
12. Status izvora nakon citiranja, ispravak i povlačenje izvora s tri datuma.

Gotovo kad: pošten rad kroz tjedne nema znakova, veliki blok s revizijom nije znak, premještanje vlastitog teksta nije znak, diktiran rad nije znak, bez lažnih pozitivnih na testnim poštenim slučajevima. Prag je i dalje označen kao nemjeren dok se ne izmjeri u pilotu.

### 9. Faza 5, razgovor, obrana i izvoz

Kada: travanj do svibnja 2027., spremno za pilot. Funkcije faze 5 iz priloga, najviše ih je, oko 40, pilot bira jezgru.

Pilot jezgra faze 5:
1. Pitanja za usmenu obranu iz loga, student ih vidi unaprijed, 8 do 12 minuta, rubrika odvojena od procesa. Priprema studenta, popis za označavanje, mjerač obrane, prompt knjiga obrane.
2. Razgovor kao postmortem bez krivnje, PEACE protokol, izjava o zatvaranju znaka s obrazloženjem, dokazni standard zaključka.
3. Potpisana potvrda predaje, lanac otisaka, izvoz JSON i PDF, offline provjera bez Ductura poslužitelja, manifest rada, primopredaja s otiskom.
4. Procjena procesa odvojena od ocjene, odgovor studenta točku po točku s replay poveznicom, povjeravanje aktivnosti pisanja.
5. Pregled procesa nakon predaje bez krivnje, refleksija studenta, minimalni tijek nastanka, dosje nastanka.
6. ALCOA provjera loga, tok pregleda koji se aritmetički slaže, obračun otkrivanja procesa.

Nakon pilota, faza 5 ostatak: playlist trenutaka, bisekcija odlomka, differential verzije, waterfall sesija, karta predanog rada, PROV izvoz, život teksta, slijepo drugo čitanje, razredi odgovora, krivulja neto koristi, mjerenje primjerenog oslanjanja profesora, obuka s ubačenom pogreškom.

Gotovo kad: izvoz sadrži isti log koji vide student i profesor, provjera offline radi, pitanja obrane iz pravog loga student vidi unaprijed.

### 10. Faza 6, ogledni rad, prezentacija i proširenja

Kada: pilot i nakon prvog plaćenog pilota. Funkcije faze 6 iz priloga.

Prije pilota:
1. Ogledni rad s punim procesom u aplikaciji, ogledni podaci označeni. Samohodni film nastanka u 3 minute i samohodna prezentacija 14 koraka koriste isti replay, bez klika na mobitelu.
2. Predregistrirani pilot: protokol, vrijeme nula pri dodjeli zadatka, pravila znaka, mjere koristi i štete, bazna stopa, diferencijalno funkcioniranje, pilot kao studija varijance. Analiza napisana prije podataka.
3. Kalibracija praga na anonimiziranim procesima i po kolegiju, hindcast pravila, negativne kontrole u pilotu.

Nakon plaćenog pilota:
1. Grupni replay po autoru, uloge doprinosa bez postotka, grana odlomka za grupni rad. Uvjet: kartica doprinosa spojena na produkcijske podatke.
2. Tehnički replay: formula, crtež, tablica, kod, protokol konstrukcije, drag test, stablo značajki. Uvjet: tehnički editor gotov.
3. Nastava uživo s replayom poslije, cue plan u praksi.
4. Anonimni i privatni agregati fakulteta, timeline za dekana, revizija kvalitete uzorkom. Bez rangiranja, diferencijalna privatnost.
5. Standardi i arhiva: xAPI i Caliper izvoz, C2PA manifest puni, PREMIS arhivski paket, razine dokaza predaje, vanjsko sidrenje po izboru fakulteta, selektivno pokazivanje tvrdnji, izlaz iz ugovora i proba izvoza.
6. Vodeni žig samo unutar deklarirane AI razine 3, stilometrija samo uz uvjete i granicu, nikad kao znak sam.

Gotovo kad: cijeli tok prezentacije ide bez klika na mobitelu, pilot mjerenje ima protokol i vrijeme nula, agregat ne otkriva pojedinca.

### 12. Testovi, svaka faza

1. Log: svaka promjena ima događaj, redoslijed bez rupa, offline povratak bez gubitka i duplikata, nemoguć prijelaz označen kao kvar.
2. Replay: tekst trenutka jednak snimci, skok iz markera točan, obrisani odlomak u povijesti, zlatni logovi, test reprodukcije prikaza.
3. Sažetak: brojevi iz loga, graf riječi zbraja se na ukupno, svaka tvrdnja ima link, kronologija ne izmišlja događaje.
4. Znak: pošten rad bez znakova, blok s revizijom nije znak, diktiranje nije znak, vlastiti tekst nije znak, razlozi istiniti prema logu, validacija prije profesora, proračun pauzira pravilo.
5. Paritet i prava: student i profesor isti log, drugi student ne vidi tuđi, log pristupa bilježi svako gledanje, izvoz isti kao prikaz, offline provjera.
6. Mobilno i pristupačnost: 360 točaka, tipkovnica, čitač ekrana, kontrast AA, smanjeno kretanje, replay bez pokreta.
7. Opterećenje: rad 100 stranica, 200 sesija, 10000 događaja, sažetak i timeline brzi, replay po poglavlju, događaji po stranici.
8. Pilot: predregistracija, vrijeme nula, bazna stopa, lažni znakovi po kanalu unosa, neto korist, povjerenje studenata i profesora.

### 14. Rizici i granice

1. Aplikacija još nije dokazano gotova u pravom toku. Faza 0 je uvjet svega.
2. AAI@EduHr i ISVU nisu odobreni ni gotovi, veza računa prema fakultetu fali. Pravila kolegija do tada ručno.
3. Prag znaka nemjeren. Uključivanje bez pilot mjerenja stvara lažne znakove i ruši povjerenje.
4. Korpus za podudaranje samo uz ugovor ustanove ili pristanak, hrvatski korpus tek s potpisanim ugovorom.
5. Pen test, backup s restore testom, GDPR i DPIA prije plaćenog ugovora s pravim podacima.
6. Daniel bez zamjene i trošak prije prihoda, faze se ne otvaraju paralelno bez kraja.
7. Mock nije aplikacija, ogledni podaci nisu dokaz fakultetu, sintetički brojevi nisu mjerenje.
