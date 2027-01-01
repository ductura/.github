# Logovi, replay i reprodukcija: istraživanje i jedinstvene funkcije Ducture

Datum: 2026-12-24. Ideja Daniela: detaljno istražiti internet o logovima, replayu i reprodukciji, implementirati najbolje u Ducturu i na temelju toga napraviti posebne funkcije koje nigdje ne postoje.

Poštena granica tvrdnje: "nigdje ne postoje" ovdje znači da u pregledanim izvorima i proizvodima takva kombinacija nije nađena. To nije pravni dokaz novosti i nije provjera patenata. Prije javne tvrdnje "jedini na svijetu" treba zasebna provjera tržišta i pravnog stanja.

Načelo Ducture ostaje: log je evidencija nastanka rada, ne dokaz krivnje. Bez postotka AI, bez presude, bez rangiranja studenata, bez nadzora cijelog ekrana. Student vidi točno isto što vidi profesor.


## Kako čitati ovaj dokument

Dokument ima 13 krugova istraživanja i 204 funkcije. Ne treba ga čitati redom.

| Ako želiš | Čitaj |
|---|---|
| Zaključak u 2 minute | Sažetak zaključka i tablicu krugova ispod |
| Što graditi prvo | Redoslijed gradnje i prioritetne funkcije ispod |
| Usporedbu s konkurentima | Poglavlje 2.4 |
| Tehniku loga i replaya | Poglavlja 2.3, 2.6, 5 i 35 |
| Pravila znaka i pilot | Poglavlja 29 do 37 |
| Sve funkcije | Poglavlja 3, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39 i 42 |

### Krugovi istraživanja

| Krug | Tema | Funkcije |
|---|---|---|
| 1 | Igre, session replay, konkurenti, audit, process mining, pisanje | 1 do 24 |
| 2 | Standardi podrijetla i učenja, sport, crna kutija, LMS, regulacija | 25 do 40 |
| 3 | Time travel, medicinski zapis, forenzika, sidrenje, pristupačnost | 41 do 56 |
| 4 | Transparentnost, eIDAS, arhiva, anti-cheat, vjerodajnice | 57 do 72 |
| 5 | TAS, anotacija, kritika teksta, arheologija, EPCIS, partitura | 73 do 88 |
| 6 | Uzročno vrijeme, bitemporalnost, formalna provjera, super timeline | 89 do 104 |
| 7 | Znanost pisanja, genetička kritika, metrologija, PROV | 105 do 120 |
| 8 | LSU, VAR, Crossmark, CRediT, PEACE, dokazni standard | 121 do 139 |
| 9 | Bazna stopa, pravednost, asistivna tehnologija, žalba, izlaz iz ugovora | 140 do 156 |
| 10 | Neto korist, kartica pravila, privatnost agregata, predregistracija | 157 do 168 |
| 11 | Vjernost replaya, satovi, shema događaja, testiranje, nadzor čovjeka | 169 do 180 |
| 12 | Vlastita referenca, specifični razlozi, kronologija, segment, namjera citata | 181 do 192 |
| 13 | Prompt book, interlocking, proračun pogreške znaka, validacija signala, transparentna recenzija, odstupanje od protokola, ciljano ispitivanje, povjeravanje, izvorni redoslijed, upravljanje promjenom | 193 do 204 |

### Prioritet za pilot

1. Paritet pogleda studenta i profesora.
2. Sažetak, timeline, replay i događaji s filterima.
3. Životni ciklus znaka s objašnjenjem studenta i zatvaranjem mentora.
4. Citati i deklaracija AI kroz vrijeme.
5. Kartica pravila, negativne kontrole i predregistrirani pilot.
6. Potpisani izvoz i offline provjera.

Ostale funkcije ulaze po fazama gradnje, ne sve odjednom.


## 1. Sažetak zaključka

Tržište ima četiri odvojena svijeta i nijedan ne radi cijeli posao Ducture:

1. Igre, Warcraft Logs i šah: najbolji prikaz. Sažetak, timeline, replay, događaji, filteri, skok na trenutak, rekonstrukcija ključnog trenutka.
2. Session replay alati, FullStory, LogRocket, PostHog, rrweb: najbolja tehnika bilježenja. Snimka stanja plus male promjene, scrubber, heatmap aktivnosti, maskiranje, pretraga događaja.
3. Alati za dokaz pisanja, Turnitin Clarity, Draftback, Grammarly Authorship, GPTZero, Brisk: najbliži konkurenti. Replay pisanja, zalijepljeni blokovi, izvještaj nastavniku. Slabost: često postotak, oznaka sumnje, samo engleski, bez pravila kolegija, bez citata i bibliografije, bez mentora u petlji, bez usmene obrane.
4. Audit log i process mining: najbolja vjerodostojnost. Nepromjenjiv log, lanac otisaka, provjera cjelovitosti, usporedba stvarnog tijeka s očekivanim pravilima.

Ductura pobjeđuje spajanjem sva četiri svijeta u jedan hrvatski proizvod za fakultete: prikaz kao Warcraft Logs, tehnika kao rrweb, sadržaj kao Clarity ali bez presude, vjerodostojnost kao audit log, plus Lekta, citati, pravila AI po kolegiju, mentor, grupni rad, tehnički rad i usmena obrana. Ta kombinacija u pregledanim izvorima ne postoji.

## 2. Što postoji na internetu, po područjima

### 2.1 Warcraft Logs i logovi igara

Kako radi: igra piše combat log, svaki događaj s vremenom. Sama datoteka je nečitljiva. Warcraft Logs je pretvara u izvještaj: popis borbi, sažetak, tablice, timeline, events i replay. Replay rekonstruira borbu kao video, točke se miču po karti, brzina se mijenja, klik na događaj skače na taj trenutak. Deaths pogled rekonstruira zadnje sekunde prije smrti. Filteri po igraču, fazi i čaroliji, pinovi za usporedbu grafova, odabir razdoblja sužava sve prikaze.

Što Ductura uzima:
- sesija pisanja je jedna borba, popis sesija kao popis pokušaja
- sažetak kao prvi ekran, oblik cijelog rada u nekoliko brojeva
- timeline s fazama i markerima, odabir razdoblja sužava sve
- events s točnim vremenom i gumbom za skok u replay
- rekonstrukcija ključnog trenutka, kod nas veliki blok, komentar mentora i predaja, kao Deaths pogled ali bez krivnje
- filteri i pinovi, kod nas filter po vrsti događaja i usporedba dvije sesije

Što Ductura ne uzima: rangiranje, parse postotak, usporedbu s drugim studentima. U igrama je rangiranje poanta, u nastavi bi bilo štetno i nepravedno.

Izvori: https://www.archon.gg/wow-forever/articles/help/how-to-navigate-through-logs , https://www.icy-veins.com/wotlk-classic/how-to-analyze-wotlk-classic-raid-logs-with-warcraftlogs , https://www.parsecard.app/guides/reading-warcraftlogs-report , https://mechanicalpriest.com/self-improvement-warcraft-logs-basics

### 2.2 Šah, Lichess analiza

Kako radi: partija je log poteza. Analiza daje graf procjene po potezu, klik na graf skače na potez, oznake netočnosti, pogreške i previda, te način "nauči iz pogrešaka" koji prvo traži tvoj odgovor pa tek onda pokazuje bolji potez.

Što Ductura uzima:
- graf kroz vrijeme s klikom na trenutak, kod nas riječi, citati i revizije kroz dane, bez grafa "koliko je student dobar"
- ključni trenuci umjesto cijelog loga, profesor prvo vidi 5 trenutaka koji objašnjavaju nastanak
- priprema obrane kao "nauči iz pogrešaka": student prvo sam objasni trenutak, pa vidi pitanje, bez optužbe

Što Ductura ne uzima: ocjenu točnosti procesa u postotku. Proces pisanja nema motor koji zna najbolji potez.

Izvori: https://chessyapp.com/guides/how-to-analyze-lichess-games , https://deblunder.com/en/guides/lichess-game-analysis/

### 2.3 Session replay, FullStory, LogRocket, PostHog, rrweb

Kako radi: alat ne snima video. Uzme punu snimku stanja stranice, zatim bilježi samo male promjene s vremenom: klik, pomak, unos, promjena teksta. Player rekonstruira sesiju u pregledniku, sa scrubberom, brzinama, timeline listom događaja, heatmap trakom aktivnosti i markerima grešaka. rrweb je otvorena MIT knjižnica ispod mnogih takvih alata: FullSnapshot pa IncrementalSnapshot događaji, svaki čvor ima id, replay primjenjuje promjene redom. Privacy maskiranje radi u pregledniku prije slanja.

Što Ductura uzima:
- tehniku snimka plus promjene, ne video i ne cijeli ekran
- checkout snimke: povremena puna snimka teksta da replay ne mora ići od početka, kod nas kraj sesije i važni događaji
- heatmap aktivnosti iznad scrubbera, aktivno pisanje tamno, pauza svijetlo, markeri u boji
- maskiranje i minimizaciju: bilježi se samo rad u aplikaciji, ništa izvan
- pretragu i filtere događaja, skok iz događaja u replay
- sigurnost replaya: tekst se prikazuje kao tekst, nikad se ne izvršava sadržaj iz loga

Što Ductura ne uzima: praćenje klikanja po cijeloj aplikaciji, rage click, funnel, heatmap klikova studenata za analitiku. To je nadzor ponašanja, ne evidencija nastanka rada.

Licenca: rrweb je MIT, dopuštena po pravilima projekta, ali Ductura već ima vlastiti replay po promjenama teksta, pa rrweb vjerojatno ne treba uvoditi. Uzeti obrazac, ne nužno kod. Odluka tek nakon provjere postojećeg ReplayView koda.

Izvori: https://posthog.com/compare/best-session-replay-tools , https://userpilot.com/blog/logrocket-session-replay/ , https://www.plainreplay.com/guides/rrweb , https://rrweb.com/blog/open-source-session-replay

### 2.4 Alati za dokaz pisanja, najbliži konkurenti

Pregledani: Google Docs povijest verzija, Draftback, Grammarly Authorship, GPTZero Writing Report, Brisk Inspect Writing, Turnitin Clarity, Colophon, ExtraProof, Process Feedback, Revision History.

Zajedničko: replay pisanja, prikaz zalijepljenog teksta, vrijeme pisanja, sesije, izvještaj ili poveznica za nastavnika. Clarity je prostor pisanja unutar Turnitina: nastavnik vidi sesije, aktivno vrijeme, zalijepljene odlomke i je li zalijepljeno kasnije mijenjano, playback od prvog tipkanja do predaje, po potrebi ugrađeni AI chat. Draftback samo reproducira Google Docs povijest i traži pristup za uređivanje. Grammarly boja tekst po izvoru: tipkano, zalijepljeno, AI. GPTZero daje replay, markere lijepljenja i analizu tipkanja. Colophon izvozi sesiju u datoteku s logom procesa. ExtraProof daje potpisan zapis nastanka koji se može provjeriti prema predanoj datoteci.

Slabosti tog tržišta, prilika za Ducturu:
1. Postotak i oznaka sumnje. Više alata daje AI postotak, udio tipkanog ili ocjenu. Fakulteti to javno odbijaju kao dokaz, Ductura namjerno nema presudu.
2. Samo tekst. Nema formula, crteža, tablica, koda, citata i bibliografije kao događaja prvog reda.
3. Bez pravila kolegija. Ne znaju razinu AI 0 do 3 za taj kolegij, rok, minimum riječi, pravila fakulteta.
4. Bez hrvatskog. Pravopis, citiranje i bibliografija po hrvatskim profilima fakulteta ne postoje kod njih, to je Lekta.
5. Mentor izvan petlje. Komentar, revizija nakon komentara i zatvaranje znaka nisu središte prikaza.
6. Bez usmene obrane. Log se pokazuje, ali se iz njega ne grade pitanja za razgovor koja student vidi unaprijed.
7. Student često ne vidi isto. Izvještaj ide nastavniku, student ne zna što se vidi. Ductura ima paritet pogleda.
8. Grupni rad slab. Doprinos po autoru kroz vrijeme, tko je gradio na čijem odlomku, nije razrađen.
9. Izvoz i arhiva slabi. Potpisan log koji fakultet može arhivirati i provjeriti bez Ductura poslužitelja rijetko postoji, ExtraProof je najbliži.

Izvori: https://lisabraswick.com/writing/writing-process-tools , https://extraara.eu/news/writing-process-tools-compared/ , https://truewrote.com/blog/ways-to-prove-you-wrote-it , https://veripost.ai/blog/document-editors-that-track-copy-paste-history , https://insightwiremedia.com/can-turnitin-see-edit-history/

### 2.5 Povijest verzija dokumenata, Google Docs, Word, Overleaf, Figma

Kako radi: verzije s vremenom i autorom, imenovane verzije kao prekretnice, usporedba dvije verzije s istaknutim dodanim i obrisanim, vraćanje jedne datoteke ili cijelog projekta, oporavak obrisanog. Overleaf ima oznake verzija i usporedbu raspona verzija.

Što Ductura uzima:
- imenovane prekretnice, automatski: prvi nacrt, komentar mentora, deklaracija, predaja, plus studentova vlastita oznaka
- usporedbu bilo koje dvije snimke, ne samo susjedne
- oporavak obrisanog odlomka u povijesti, već postoji u ReplayView
- vraćanje kao novu verziju, nikad prepisivanje loga

Izvor: https://no.overleaf.com/learn/latex/Using_the_History_feature

### 2.6 Audit log, lanac otisaka i potpisani izvoz

Kako radi: append only log, svaki zapis nosi otisak prethodnog, promjena bilo kojeg zapisa lomi lanac i vidi se gdje. Provjera je jedan klik i ljudska rečenica, ne zid hashova. Jači oblik: vanjsko vremensko sidrenje, RFC 3161, da ni operater ne može prepisati povijest unatrag. Izvoz je paket dokaza: narativni prikaz, snimke, provjera lanca.

Što Ductura uzima:
- lanac otisaka po radu, snimka po snimka, provjera u prikazu i u izvozu
- potvrdu predaje s otiskom loga u trenutku predaje
- izvoz koji fakultet može provjeriti bez pristupa Ductura poslužitelju, JSON plus PDF prikaz plus uputa za provjeru
- poštenu granicu: lanac dokazuje da zapis nije mijenjan nakon nastanka, ne dokazuje da je zapis potpun ni da je student sam pisao

Izvori: https://docs.flezise.com/26.09/administration/audit-trail , http://accountability-lab.studio/patterns/audit-trail-ux , https://docs.kubemanta.com/v1.2/features/activity-audit/

### 2.7 Process mining i conformance checking

Kako radi: event log se uspoređuje s modelom očekivanog procesa. Token replay i alignments nalaze gdje stvarni tijek odstupa od modela, s mjerama fitness, precision i dijagnozom odstupanja. Log treba samo id slučaja, aktivnost i vrijeme.

Što Ductura uzima, pažljivo:
- usporedbu tijeka s pravilima kolegija, ne s idealnim studentom: razina AI poštovana, deklaracija postoji, minimum riječi, citati prisutni, rok poštovan
- prikaz odstupanja kao činjenice s linkom na trenutak, bez fitness postotka studenta
- agregat za fakultet: gdje studenti zapinju, na primjer citati se dodaju zadnji dan, to je povratna informacija za nastavu, ne rangiranje

Izvori: https://en.wikipedia.org/wiki/Conformance_checking , https://smpi-islab-uniwa.github.io/Smyrida/int_Conformance%20checking.html

### 2.8 Istraživanje procesa pisanja, keystroke logging

Kako radi: Inputlog i slični alati bilježe tipke, pauze i revizije s milisekundama. Istraživanje mjeri pauze po mjestu, unutar riječi, prije riječi, na početku rečenice i odlomka, te burstove, nizove pisanja između pauza, često s pragom 2 sekunde. Pauze na početku rečenice i odlomka vežu se uz planiranje, kraće češće pauze uz reviziju, revision burstovi vežu se uz kvalitetu teksta u nekim studijama.

Što Ductura uzima, bez pretvaranja u nadzor:
- ritam sesije u sažetku: aktivno pisanje, pauze, revizije, kao opis procesa, ne ocjena
- faze izvedene iz ponašanja: planiranje, pisanje, revizija, uz mogućnost da student ispravi fazu
- pragove mjeriti na pravim radovima u pilotu, ne preuzimati tuđe pragove kao presudu
- ne bilježiti svaku tipku kao sirovi log za profesora. Događaji se sažimaju u intervale, profesor vidi proces, ne tipkovnicu

Izvori: https://writtencheck.com/blog/keystroke-logging , https://www.researchgate.net/publication/395006686_From_pauses_to_processes_Automating_the_classification_of_L2_writing_processes_from_keystroke_logs , https://aclanthology.org/2025.jeptalnrecital-dyntal.4.pdf

### 2.9 Ostala područja vrijedna uzimanja

1. Video i sportski replay: scrubber, usporeno, ključni trenuci, više kamera. Kod nas više pogleda istog trenutka: tekst, događaji, citati, deklaracija.
2. CAD i dizajn povijest: svaka promjena crteža je korak, vraćanje na korak, grane. Kod nas formula i tehnički crtež kao događaji s replayom korak po korak.
3. DAW i glazba: timeline traka po kanalu, automatizacija. Kod nas traka po poglavlju, svako poglavlje svoja traka aktivnosti.
4. Git: grane, diff, blame po retku, potpisani commit. Kod nas doprinos po odlomku i autoru, odbačene grane teksta, potpisana predaja. Bez git složenosti za studenta.
5. Forenzika i timeline analiza: korelacija događaja iz više izvora u jedan timeline, srodni događaji u prozoru od nekoliko minuta. Kod nas klik na znak pokazuje što se dogodilo prije i poslije u istoj sesiji.
6. Učenje i ponavljanje: pitanja iz vlastitog procesa, razmaknuto ponavljanje. Kod nas priprema obrane iz vlastitih trenutaka rada.

## 3. Jedinstvene funkcije Ducture, popis za gradnju

Svaka funkcija: što je, zašto je jedinstvena u pregledanim izvorima, vrijednost, faza. Faze prate plan logovi-proces-rada: 1 log i sesija, 2 sažetak i timeline, 3 replay, 4 događaji i filteri, 5 usporedba i izvoz, 6 ogledni rad i prezentacija.

### A. Povjerenje i paritet, nitko to ne radi ovako

1. Paritet pogleda s dokazom. Prekidač Pogled studenta i Pogled profesora pokazuje točno isti prikaz, uz poruku da skrivenih polja nema. Jedinstveno jer konkurenti izvještaj šalju nastavniku, student ne vidi isto. Vrijednost: povjerenje fakulteta i studenata, GDPR priča u jednoj rečenici. Faza 2.
2. Što se ne bilježi, na licu mjesta. Kartica u prikazu: druge kartice ne, cijeli ekran ne, kamera ne, svako slovo zasebno ne. Jedinstveno kao dio proizvoda, ne samo u pravilima privatnosti. Faza 2.
3. Životni ciklus znaka. Veliki blok nije zastavica nego priča: umetnut, revidiran ili nerevidiran, studentovo objašnjenje, mentorovo zatvaranje nakon razgovora, sve na timelineu. Konkurenti daju marker lijepljenja i stanu. Faza 3 i 4.
4. Studentovo objašnjenje uz trenutak. Student pričvršćuje objašnjenje i refleksiju na točan događaj prije predaje, profesor to vidi uz znak prije razgovora. Faza 4.
5. Potpisana potvrda predaje s offline provjerom. Otisak loga, lanac snimki, izvoz JSON i PDF, provjera bez Ductura poslužitelja. ExtraProof ima potpisan zapis, ali bez replaya, citata, mentora i pravila kolegija u istom paketu. Faza 5.
6. Log pristupa u istom timelineu. Tko je gledao rad i proces, student vidi svaki pristup, u istom prikazu kao pisanje. Faza 4.

### B. Replay koji razumije akademski rad

7. Replay po poglavljima kao trake. Svako poglavlje svoja traka aktivnosti, klik otvara replay tog poglavlja, vidi se redoslijed nastanka, na primjer zaključak pisan prije uvoda. Nitko od konkurenata ne prikazuje strukturu rada kroz vrijeme. Faza 2 i 3.
8. Citati kroz vrijeme s provjerom u trenutku dodavanja. Svaki izvor: kad je dodan, gdje je citiran, je li tada pronađen u katalogu, je li kasnije uklonjen. Replay skače na trenutak dodavanja citata. Spoj Lekte, bibliografije i loga, u pregledanim izvorima ne postoji. Faza 3 i 4.
9. Deklaracija AI kroz vrijeme po odlomku. Razina AI kolegija, prijedlozi razine 2 prihvaćeni i odbijeni, AI tekst razine 3 deklariran po odlomku, promjena deklaracije ostaje vidljiva. Konkurenti boje tekst po izvoru, ali bez razina po kolegiju i bez pravila fakulteta. Faza 4.
10. Mentor petlja u replayu. Komentar, vrijeme do revizije, revizija prije i poslije, zatvaranje komentara, sve kao nit na timelineu. Faza 3 i 5.
11. Tehnički replay. Formula se gradi korak po korak s LaTeX-om iza vizualnog prikaza, crtež se miče i mijenja kroz verzije, tablica i graf iz tablice imaju svoje događaje. Za tehničke fakultete, u pregledanim izvorima ne postoji. Faza 6, nakon pilot jezgre.
12. Groblje odlomaka. Obrisani odlomci kao grane koje se mogu pogledati i vratiti kao nova verzija, s razlogom brisanja ako ga student ostavi. Pokazuje rad koji se ne vidi u završnom tekstu. Temelj već postoji u ReplayView. Faza 3.
13. Samohodni film nastanka u 3 minute. Sustav sam bira ključne trenutke, sesije, citat, komentar, reviziju, deklaraciju, predaju, i pušta replay s titlovima bez klikanja, za prezentaciju fakultetu i za profesora koji nema vremena. Faza 6, veže se na samohodnu prezentaciju.

### C. Razgovor i obrana, log postaje nastava

14. Pitanja za usmenu obranu iz loga, student ih vidi unaprijed. Pitanja iz procesa, citata, ključnih tvrdnji i deklaracije, 8 do 12 minuta, rubrika odvojena od procesa. U pregledanim izvorima ne postoji. Faza 5.
15. Priprema studenta iz vlastitog procesa. Popis za označavanje, mjerač obrane, vježba objašnjavanja ključnih trenutaka. Student se priprema iz dokaza, ne iz straha. Faza 5.
16. Ključni trenuci umjesto cijelog loga. Pet trenutaka koji objašnjavaju nastanak, svaki s linkom u replay, kao šahovske prekretnice i Warcraft Deaths, ali za razumijevanje, ne krivnju. Faza 2.
17. Čitanje u 30 sekundi, 2 minute i 10 minuta. Isti log, tri dubine, profesor bira vrijeme, student vidi isto. Faza 2.

### D. Pravila kolegija i fakultet

18. Provjera pravila kolegija iz loga, bez ocjene studenta. Razina AI, minimum riječi, deklaracija, citati, rok, svaka stavka činjenica s linkom na trenutak. Process mining conformance preveden u nastavu, bez fitness postotka. Faza 4.
19. Anonimni agregat za fakultet. Samo zbrojevi: kad se piše, kad se dodaju citati, gdje se zapinje, bez rangiranja i bez pojedinačnih studenata. Povratna informacija za nastavu i za prodaju ministarstvu. Faza 6.
20. Red pregleda bez rangiranja. Profesor vidi radove po vremenu predaje, filter s markerom ili bez, bez sortiranja po sumnji. Namjerna suprotnost tržištu. Faza 4.

### E. Grupni rad i suradnja

21. Grupni replay po autoru. Trake po članu, tko je pisao koje poglavlje, tko je gradio na čijem odlomku, preklapanje sesija, doprinos kao trag za razgovor, ne ocjena doprinosa. Faza 6, traži žičani doprinos u proizvodnji.
22. Nastava uživo s replayom poslije. Profesor vidi rad uživo u aplikaciji, student vidi oznaku pogleda, sesija se poslije može reproducirati kao svaka druga. Faza 6.

### F. Pristupačnost i mobilno kao prednost

23. Tekstualna priča procesa. Cijeli log kao čitljiva priča za čitač ekrana i za ispis, tablica umjesto grafa, replay bez animacije korak po koraku. Konkurenti su vizualni i desktop. Faza 2 i 3.
24. Samo bitno način za mobitel. Priča, ključni trenuci i deklaracija na jednom ekranu, detalji iza klika. Faza 2.

## 4. Što namjerno ne graditi

1. AI postotak, postotak sličnosti kao presuda, ocjena procesa, fitness studenta.
2. Rangiranje studenata, usporedba s prosjekom razreda, sortiranje po sumnji.
3. Nadzor cijelog ekrana, drugih kartica, kamere, tipkovnice izvan editora.
4. Sirovi keystroke log za profesora. Sažeti događaji, ne tipke.
5. Heatmap klikova i analitika ponašanja studenata.
6. Automatski zaključak o plagijatu iz loga. Log plus podudaranje plus citati plus razgovor, odluka je čovjekova.

## 5. Tehnika implementacije, iz istraživanja

1. Model: događaj je nepromjenjiva činjenica, sesija je borba, snimka je checkout. Vrste događaja i polja već su u detaljnoj razradi, 17 vrsta.
2. Bilježenje: promjene teksta sažete u intervale, važni događaji pojedinačno, redoslijed bez rupa, prekid veze ne gubi događaje.
3. Replay: rekonstrukcija iz snimke i promjena, poglavlje po poglavlje, virtualizacija za tisuće događaja, scrubber s heatmap trakom aktivnosti i markerima.
4. Cjelovitost: lanac otisaka snimka po snimka, potvrda predaje, izvoz s provjerom offline. Vanjsko vremensko sidrenje tek ako fakultet traži jači dokaz, ima trošak i pravna pitanja.
5. Sigurnost: replay prikazuje tekst kao tekst, bez izvršavanja sadržaja iz loga, pristup po ulozi, log pristupa, brisanje po ugovoru, DPIA prije pilota.
6. Performanse: sažetak i timeline prvi, replay po poglavlju, događaji po stranici, test s radom od 100 stranica, 200 sesija i 10000 događaja.
7. Testovi: replay tekst jednak snimci, skok iz markera točan, pošten rad bez znakova, bez lažnih pozitivnih, paritet pogleda, mobilno 360 točaka, čitač ekrana, kontrast AA.

## 6. Redoslijed gradnje jedinstvenih funkcija

1. Uz fazu 1 i 2: paritet pogleda, što se ne bilježi, ključni trenuci, čitanje u tri dubine, tekstualna priča, samo bitno.
2. Uz fazu 3: replay po poglavljima, groblje odlomaka, mentor petlja, životni ciklus znaka.
3. Uz fazu 4: citati kroz vrijeme, deklaracija po odlomku, objašnjenje uz trenutak, provjera pravila kolegija, red pregleda bez rangiranja, log pristupa.
4. Uz fazu 5: pitanja za obranu, priprema studenta, potpisani izvoz s offline provjerom.
5. Uz fazu 6: samohodni film nastanka, grupni replay, tehnički replay, Nastava replay, anonimni agregat.

Prodajna rečenica iz svega: drugi pokazuju postotak, Ductura pokazuje kako je rad nastao, student i profesor vide isto, a razgovor zamjenjuje presudu.

## 7. Izvori

- Warcraft Logs navigacija: https://www.archon.gg/wow-forever/articles/help/how-to-navigate-through-logs
- Warcraft Logs analiza: https://www.icy-veins.com/wotlk-classic/how-to-analyze-wotlk-classic-raid-logs-with-warcraftlogs
- Warcraft Logs izvještaj: https://www.parsecard.app/guides/reading-warcraftlogs-report
- Session replay usporedba: https://posthog.com/compare/best-session-replay-tools
- LogRocket pregled: https://userpilot.com/blog/logrocket-session-replay/
- rrweb objašnjenje: https://www.plainreplay.com/guides/rrweb
- rrweb otvoreni kod: https://rrweb.com/blog/open-source-session-replay
- Alati za dokaz pisanja: https://lisabraswick.com/writing/writing-process-tools
- Draftback, Clarity, Colophon, ExtraProof: https://extraara.eu/news/writing-process-tools-compared/
- Načini dokaza autorstva: https://truewrote.com/blog/ways-to-prove-you-wrote-it
- Editori koji prate lijepljenje: https://veripost.ai/blog/document-editors-that-track-copy-paste-history
- Overleaf povijest: https://no.overleaf.com/learn/latex/Using_the_History_feature
- Audit trail lanac otisaka: https://docs.flezise.com/26.09/administration/audit-trail
- Audit trail UX: http://accountability-lab.studio/patterns/audit-trail-ux
- Conformance checking: https://en.wikipedia.org/wiki/Conformance_checking
- Keystroke logging: https://writtencheck.com/blog/keystroke-logging
- Pauze i procesi pisanja: https://www.researchgate.net/publication/395006686_From_pauses_to_processes_Automating_the_classification_of_L2_writing_processes_from_keystroke_logs
- Lichess analiza: https://deblunder.com/en/guides/lichess-game-analysis/

Napomena o izvorima: dio stranica nema datum objave ili je pregled treće strane, ne službena dokumentacija proizvođača. Tvrdnje o konkurentima prije prodajne upotrebe provjeriti na službenim stranicama i u vlastitom testu.

## 8. Proširenje istraživanja, drugi krug 2026-12-24

Daniel je tražio nastaviti dok se ne pretraži apsolutno sve. Pošteno: apsolutno sve na internetu ne može se pretražiti, ali ovaj krug pokriva kategorije koje u prvom krugu nisu bile: standard podrijetla sadržaja, standardi učenja, arhitektura loga, promatranje sustava, sport, crna kutija, lanac čuvanja dokaza, suradničko uređivanje, LMS, video montaža, laboratorijski dnevnik, bilježnice s kodom i regulacija AI. Time je mapa područja zatvorena: prikaz, tehnika, sadržaj, vjerodostojnost, standardi, regulacija.

### 8.1 C2PA Content Credentials, standard podrijetla sadržaja

Kako radi: potpisani manifest putuje s datotekom, tvrdnje o nastanku i izmjenama, svaka nova izmjena dodaje manifest koji pokazuje na prethodni, validator provjerava hash i potpis. Standard izričito kaže da ne sudi o istini, manifest se može ukloniti, datoteka bez vjerodajnice ne govori ništa o podrijetlu.

Što Ductura uzima: oblik izvoza kompatibilan s idejom manifesta, tvrdnje po odlomku, deklaracija AI kao tvrdnja, provjera u jednom kliku, ikona pa detalji. Što ne uzima: oslanjanje samo na datoteku, jer se manifest može skinuti, zato log živi i na poslužitelju uz ugovor.

Izvori: https://alan-turing-institute.github.io/tea-techniques/techniques/c2pa-content-credentials/ , https://www.authmarks.com/learn/what-is-c2pa-content-credentials

### 8.2 xAPI i Caliper, standardi događaja učenja

Kako radi: događaj učenja je izjava tko, što, na čemu, kada, sprema se u Learning Record Store. Caliper ima događaje i entitete za sesiju, navigaciju, zadatak i ocjenu. Novi prijedlozi razlikuju pomoć zatraženu, ponuđenu, generiranu, prikazanu i prihvaćenu, te opaženo, samoprijavljeno i zaključeno.

Što Ductura uzima: rječnik događaja kompatibilan s xAPI i Caliper za izvoz prema fakultetskom sustavu, razliku opaženo i zaključeno u svakom znaku, razliku AI pomoć ponuđena i prihvaćena. To je prodajni argument prema Srce i Merlin svijetu, bez tvrdnje da integracija postoji.

Izvori: https://www.ietf.org/archive/id/draft-srivastava-learnlog-03.html , https://link.springer.com/article/10.1186/s40561-025-00380-7

### 8.3 Event sourcing, log kao izvor istine

Kako radi: stanje se ne sprema, sprema se slijed činjenica, trenutno stanje je fold preko loga, snimka je samo ubrzanje, ispravak je novi događaj, povijesni upit je replay do trenutka.

Što Ductura uzima: to je točna arhitektura loga rada. Rad je agregat, događaji su činjenice, sažetak i timeline su projekcije koje se mogu ponovno izgraditi iz loga, ispravak znaka je novi događaj, nikad uređivanje starog. Test: replay iz loga mora dati točno predani tekst.

Izvori: https://vercel.com/i/event-sourcing , https://www.coddykit.com/courses/nodejs/events-as-the-source-of-truth-and-the-append-only-log-9361132

### 8.4 Promatranje sustava, OpenTelemetry tragovi

Kako radi: trag je stablo raspona na zajedničkoj vremenskoj osi, waterfall prikaz, klik na raspon daje detalje, usporedba dva traga poravnava raspone i pokazuje razlike, replay pomiče scrubber kroz trag.

Što Ductura uzima: waterfall sesija, sesija kao roditelj, poglavlja i događaji kao djeca, usporedba dvije sesije poravnata po poglavljima, poveznica na točan korak u adresi.

Izvori: https://github.com/logaretm/teley , https://koaning.github.io/wigglystuff/reference/trace-view/

### 8.5 Sportski replay, Hudl i Sportscode

Kako radi: analitičar označava trenutke tipkom, oznaka plus vrijeme daje isječak, lead i lag vrijeme dodaju kontekst prije i poslije, playlist slaže isječke u priču, telestration crta preko zamrznutog trenutka.

Što Ductura uzima: isječak trenutka s kontekstom prije i poslije znaka, playlist ključnih trenutaka kao samohodni film, crtanje preko trenutka kod tehničkog crteža, pozitivno prvo u prikazu za studenta.

Izvori: https://book.insporta.app/football/level-8/video-analysis-software/ , https://www.socceredu.com/en-US/blog/hudl-sportscode

### 8.6 Crna kutija, rekonstrukcija iz više izvora

Kako radi: snimač podataka i snimač glasa koreliraju se s trećim izvorom u jedan timeline, prvo se gradi timeline pa se tek onda testira teorija, cilj je prevencija, ne krivnja, transkript se objavljuje, sirova snimka se štiti.

Što Ductura uzima: isti redoslijed, prvo činjenice pa razgovor, korelacija loga, citata, komentara i deklaracije u jedan timeline, sirovi log zaštićen, prikaz je transkript procesa, cilj je učenje.

Izvor: https://www.ntsb.gov/news/pages/cvr_fdr.aspx

### 8.7 Lanac čuvanja dokaza

Kako radi: svaka primopredaja je zapis s hashom, korekcija je novi red, izvještaj odvaja činjenice, analizu i mišljenje, svaka tvrdnja pokazuje na dokaz, zadnji korak kaže što dokaz ne može dokazati.

Što Ductura uzima: primopredaje rada, student predaje, mentor otvara, fakultet arhivira, svaka s otiskom, izvještaj procesa odvaja činjenice i pitanja, na kraju izričito što log ne dokazuje.

Izvori: https://inferensys.com/glossary/retrieval-bot-access-management/ai-audit-logging/chain-of-custody , https://app.skillstechtalk.com/lessons/sec-dfir-05/read

### 8.8 CRDT i suradničko uređivanje, Automerge i Yjs

Kako radi: svaka promjena ima hash i pokazuje na prethodne, povijest je graf, grane se spajaju, vraćanje je nova promjena, snimka verzije je imenovana točka.

Što Ductura uzima: grupni rad kao graf promjena po autoru, grana odlomka, spajanje bez gubitka, vraćanje kao nova verzija. Oprez: CRDT sam ne daje kontrolu pristupa, poslužitelj mora provjeravati uloge.

Izvori: https://system-design.knowledge-base.dev/technologies/automerge , https://davidecarvalho.github.io/agora/docs/collaboration/concepts/versions

### 8.9 LMS logovi, Moodle i Merlin svijet

Kako radi: log pristupa aktivnostima, izvještaji sudjelovanja, završetka i uvida, prediktivni modeli označavaju studente u riziku. Podatak ne dokazuje da je učenje nastalo.

Što Ductura uzima: dopunu, ne zamjenu LMS-a, izvoz događaja prema kolegiju, upozorenje mentoru kad rad dugo stoji, uz pristanak i bez predviđanja ocjene. Što ne uzima: prediktivno označavanje studenta.

Izvori: https://teachinghub.bath.ac.uk/guide/moodle-zoom-teams-panopto-reporting-tools/ , https://www.lambdalearn.io/en/blog/moodle-reporting-features-whats-available-how-to-get-more

### 8.10 Video montaža po transkriptu, Descript

Kako radi: tekst je površina uređivanja, brisanje riječi briše snimku, poglavlja se vežu uz riječi pa preživljavaju izmjene, titlovi i bilješke nastaju iz transkripta.

Što Ductura uzima: navigaciju replaya čitanjem, klik na rečenicu skače na trenutak nastanka te rečenice, markeri vezani uz odlomak, ne uz vrijeme, pa preživljavaju kasnije izmjene, titlovi samohodnog filma iz događaja.

Izvor: https://www.descript.com/features

### 8.11 Elektronički laboratorijski dnevnik, ALCOA

Kako radi: zapis mora biti pripisan, čitljiv, suvremen, izvoran, točan, potpun, dosljedan, trajan i dostupan, ispravak ne zaklanja original, razlog promjene obavezan, potpis vezan uz točnu verziju.

Što Ductura uzima: ALCOA kao checklistu kvalitete loga u dokumentaciji za fakultet, razlog uz važnu promjenu deklaracije, potpis predaje vezan uz točnu verziju rada.

Izvori: https://www.igorlabapp.com/glossary/audit-trail , https://codephusion.com/insights/21-cfr-part-11-compliant-eln

### 8.12 Bilježnice s kodom, Jupyter provenance

Kako radi: svako izvršavanje ćelije bilježi početak, kraj, kod i izlaz, klizač pokazuje povijest ćelije, usporedba izvršavanja, lineage upozorava kad izlaz više ne odgovara ulazu.

Što Ductura uzima: za tehničke radove, tablica, graf i izračun imaju povijest ulaza i izlaza, upozorenje kad se podatak promijenio a graf nije obnovljen, replay izračuna korak po korak.

Izvori: https://github.com/Sheeba-Samuel/ProvBook , https://apis.emri.workers.dev/http-www.vldb.org/pvldb/vol14/p1093-macke.pdf

### 8.13 Regulacija AI, EU AI Act

Kako radi: transparentnost interakcije i označavanje generiranog sadržaja, za visokorizične sustave u obrazovanju tehnička dokumentacija, ljudski nadzor i automatsko bilježenje događaja s čuvanjem logova.

Što Ductura uzima: log kao dokaz ljudskog nadzora i transparentnosti po kolegiju, dokumentacija ograničenja sustava, čuvanje loga po ugovoru. Oprez: pravna klasifikacija Ducture traži pravni pregled, ovo nije pravni savjet i ne tvrditi usklađenost bez njega.

Izvor: https://menuagentic.com/operations/governance-compliance/eu-ai-act-for-agents

## 9. Nove jedinstvene funkcije, nastavak popisa od 25

25. Manifest rada po uzoru na C2PA. Izvezeni rad nosi potpisane tvrdnje o nastanku, deklaraciji i predaji, validator ih provjerava bez Ductura računa. Faza 5.
26. Izvoz događaja u xAPI i Caliper oblik. Fakultet može primiti događaje kolegija u standardnom obliku, bez sirovog teksta. Faza 6.
27. Opaženo, samoprijavljeno, zaključeno. Svaki znak nosi oznaku vrste tvrdnje, zaključeno se nikad ne prikazuje kao činjenica. Faza 2.
28. AI pomoć ponuđena i prihvaćena odvojeno. Prijedlog razine 2 koji je odbijen ostaje trag učenja, ne trag krivnje. Faza 4.
29. Isječak trenutka s kontekstom. Znak se otvara s minutama prije i poslije, kao lead i lag u sportu, da se trenutak ne čita izvan konteksta. Faza 3.
30. Playlist ključnih trenutaka za mentora. Mentor slaže trenutke u red za razgovor, student vidi isti red unaprijed. Faza 5.
31. Primopredaja rada s otiskom. Predaja, otvaranje, arhiviranje, svaki korak zapis s otiskom, student vidi lanac. Faza 5.
32. Što log ne dokazuje, na kraju svakog izvještaja. Izričita granica dokaza, kao u forenzičkom izvještaju. Faza 2.
33. Klik na rečenicu skače na njezino nastajanje. Navigacija replaya čitanjem završnog teksta. Faza 3.
34. Markeri vezani uz odlomak. Znak i komentar preživljavaju pomicanje teksta jer su vezani uz odlomak, ne uz poziciju. Faza 3.
35. ALCOA provjera loga. Devet provjera kvalitete zapisa vidljivih fakultetu u dokumentaciji i u izvozu. Faza 5.
36. Graf koji kasni za podatkom. Upozorenje kad je tablica mijenjana a graf iz nje nije obnovljen, za tehničke radove. Faza 6.
37. Waterfall sesija s usporedbom. Dvije sesije poravnate po poglavljima, razlike istaknute. Faza 5.
38. Upozorenje o zastoju uz pristanak. Student bira hoće li mentor vidjeti da rad dugo stoji, pomoć umjesto nadzora. Faza 6.
39. Grana odlomka za grupni rad. Član radi na grani, spajanje je događaj s autorima obje strane. Faza 6.
40. Dokumentacija ograničenja uz svaki prikaz. Što sustav ne vidi i ne bilježi, uz ljudski nadzor kao zadnji korak. Faza 2.

## 10. Što je ovim krugom zatvoreno i što ostaje

Zatvoreno: mapa područja loga i replaya, od igre i sporta do standarda, regulacije i laboratorija. Novi proizvod u tim kategorijama ne mijenja zaključak, kombinacija Ducture ostaje jedinstvena u pregledanim izvorima.

Ostaje za pravu provjeru prije prodaje: službene stranice konkurenata, vlastiti test Clarity i Draftback toka, pravni pregled klasifikacije i DPIA, prag velikog bloka mjeren u pilotu, test s profesorima i studentima na mobitelu.

## 11. Proširenje istraživanja, treći krug 2026-12-24

Daniel je tražio nastaviti. Ovaj krug pokriva kategorije koje u prva dva nisu bile: time travel debugging, profiler i flame graph, medicinski zapis i pravo na ispravak, pravno otkrivanje i forenzika cloud dokumenata, vanjsko vremensko sidrenje bez povjerenja u operatera, baza podataka i oporavak u trenutak, UX istraživanje i think aloud, znanstvena reproducibilnost i lineage, novinarska provjerljiva kronologija i pristupačnost pokreta. Zaključak se ne mijenja, ali funkcije postaju jače i poštenije.

### 11.1 Time travel debugging, Redux DevTools i rr

Kako radi: povijest izvršavanja je objekt kroz koji se hoda naprijed i natrag. Redux DevTools drži popis akcija, svaka akcija ima payload i diff stanja, klik skače na stanje nakon akcije, akcija se može privremeno isključiti i replay ponoviti bez nje, sesija se izvozi i uvozi. rr snima nedeterminističke ulaze i replay je deterministički, watchpoint i reverse continue nalaze zadnji upis u vrijednost, timeline se bisektira kao git bisect.

Što Ductura uzima: diff po događaju kao standardni pogled, ne samo tekst u trenutku. Bisekcija nastanka: profesor ili student označi dobro i loše stanje odlomka, sustav sužava trenutak promjene. Isključi događaj samo u prikazu: kako bi rad izgledao bez tog bloka, bez brisanja loga. Izvoz sesije procesa za razgovor, s maskiranim osjetljivim poljima. Što ne uzima: mijenjanje prošlosti. Replay je samo čitanje, ispravak je nova verzija.

Izvori: https://abstractopedia.org/domain-specific/time_travel_debugging/ , https://tutorialscenter.com/redux/devtools-and-debugging

### 11.2 Profiler, flame graph i timeline aktivnosti

Kako radi: flame graph spaja uzorke u sliku gdje širina znači udio vremena, a redoslijed slijeva nadesno nije vrijeme. Timeline suprotno čuva redoslijed, događaji, gustoća, filteri, klik daje detalje. Differential flame graph uspoređuje dva snimka, crveno gore, plavo dolje.

Što Ductura uzima: dva odvojena pogleda i jasno ih imenovati. Gdje je vrijeme otišlo: udio aktivnog pisanja po poglavlju, bez redoslijeda. Kada se dogodilo: timeline sesija. Differential pogled dvije verzije rada: što je naraslo, što je smanjeno, po poglavlju. Oprez: širina nije kvaliteta i udio vremena nije ocjena studenta.

Izvori: https://www.systemdesign.academy/glossary/flame-graph , https://www.jetbrains.com/help/idea/2023.1/read-the-profiling-report.html

### 11.3 Medicinski zapis, izmjena i pravo na neslaganje

Kako radi: izmjena ne prepisuje original, označeni u krivu zapis skriven je iz aktivnog pogleda ali ostaje u audit tragu, pacijent može tražiti izmjenu i ako je odbijena priložiti izjavu neslaganja koja prati buduća otkrivanja, postoji obračun otkrivanja, tko je vidio zapis i zašto.

Što Ductura uzima: studentova izjava neslaganja uz znak koji mentor nije zatvorio, prati izvoz procesa. Obračun otkrivanja procesa: tko je otvorio, izvezao, ispisao, s razlogom pristupa. Označeno u krivu: pogrešno spojen događaj skriva se iz prikaza, ostaje u logu s razlogom. To je jače od samog loga pristupa iz prvog kruga.

Izvori: https://www.ccmshub.my/docs/faq-tutorials/security/howto-view-audit-trail/ , https://www.myrxwallet.io/legal/patient-rights.html , https://www.astral.clinic/auditing

### 11.4 Pravno otkrivanje i forenzika cloud dokumenata

Kako radi: verzija dokumenta je jedan kadar, povijest je film. Forenzika korelira povijest verzija s audit logom pristupa, dijeljenja i dozvola, poslužiteljsko vrijeme razotkriva backdating, kopija i premještaj mogu skinuti povijest, limiti verzija i retention brišu dokaz, izvoz mora sačuvati povijest netaknutu.

Što Ductura uzima: upozorenje u proizvodu da uvezeni rad nosi samo trag uvoza, ne povijest nastanka izvan Ducture. Retention pravila vidljiva prije predaje, koliko verzija i koliko dugo. Izvoz procesa kao forenzički paket: verzije, log pristupa, dozvole, otisci, uputa za provjeru. Razlika major i minor verzije: prekretnica i automatsko spremanje nisu isto.

Izvori: https://cflab.uk/blog/sharepoint-document-history-evidence , https://pages.cs.oslomet.no/abi/bytewitness/module1/cloud_forensics.html , https://txt1.com/resource/the-legal-admissibility-of-version-history

### 11.5 Vanjsko vremensko sidrenje, OpenTimestamps

Kako radi: otisak datoteke s nonceom ide kalendarskim poslužiteljima, Merkle stablo spaja tisuće otisaka, korijen ulazi u Bitcoin transakciju, dokaz .ots provjerava se offline prema zaglavljima blokova. Dokazuje da su točni bajtovi postojali najkasnije do bloka. Ne dokazuje tko je pisao, kada je nastalo, je li točno ni originalno.

Što Ductura uzima: opcijsko vanjsko sidrenje otiska predaje za fakultet koji traži jači dokaz od povjerenja u operatera, bez objave teksta rada. Uz to obavezna rečenica što sidrenje ne dokazuje. Oprez: trošak, privatnost otiska kratkog teksta, pravni pregled i odluka Daniela, ne graditi prije pilota ako fakultet ne traži.

Izvori: https://en.wikipedia.org/wiki/OpenTimestamps , https://papex.org/blog/what-a-bitcoin-timestamp-proves , https://ot.whisper.online/docs/opentimestamps

### 11.6 Baza podataka, WAL i oporavak u trenutak

Kako radi: log se piše prije podatka, svaki zapis ima redni broj, checkpoint ograničava replay, oporavak ponavlja povijest pa poništava nedovršeno, point in time recovery staje točno prije loše transakcije. Netestirana sigurnosna kopija nije sigurnosna kopija.

Što Ductura uzima: redni broj događaja bez rupa kao dokaz potpunosti, checkpoint snimke, oporavak rada u trenutak prije brisanja, test obnove loga kao redoviti test, ne tvrdnja. RPO u ljudskom jeziku: koliko zadnjih minuta pisanja može nestati kod prekida veze, vidljivo studentu kao stanje spremanja.

Izvori: https://next.laranevans.com/topics/databases/write-ahead-log/ , https://shellhacks.dev/library/point-time-recovery

### 11.7 UX istraživanje, think aloud i highlights

Kako radi: sesija postaje transkript s vremenima, highlights su klipovi s oznakama, sinteza citira točan klip, tvrdnja bez klipa je anegdota, klip se mora pogledati prije zaključka. Think aloud daje zašto, ne samo što.

Što Ductura uzima: svaka rečenica sažetka procesa mora imati link na trenutak, inače se ne prikazuje. Studentov think aloud u pisanom obliku: kratka bilješka namjere na početku sesije, što danas radim, vidljiva u replayu. To objašnjava pauze i revizije bolje od nagađanja sustava. Oprez: bilješka je dobrovoljna, ne obavezna ispovijed.

Izvori: https://dovetail.com/research/maze-alternatives/ , http://bxup.in/read/aiatwork/ux-design/pb-15/

### 11.8 Znanstvena reproducibilnost i lineage

Kako radi: izlaz se veže uz točne ulaze, verziju transformacije i okruženje, lineage graf pokazuje podrijetlo, aktivna reproducibilnost rekonstruira minimalni uzročni tijek iz kaotičnog istraživanja, odbačeni putevi ostaju dio povijesti ali ne ulaze u minimalni tijek.

Što Ductura uzima: minimalni tijek nastanka predanog rada, samo događaji koji su doveli do predanog teksta, odbačene grane odvojeno. Za tehnički rad: ulaz, tablica, graf i zaključak povezani lineageom, promjena ulaza označava zastarjeli izlaz. To jača funkciju graf koji kasni za podatkom iz drugog kruga.

Izvori: https://www.noahcui.com/papers/2026-active-reproducibility.pdf , https://sempervent.github.io/best-practices/data/reproducible-data-pipelines/ , https://arxiv.org/html/2610.39981

### 11.9 Novinarska provjerljiva kronologija

Kako radi: svaki red kronologije nosi što, kada, koliko precizno, vremensku zonu, izvor, vrstu izvora i status potvrđeno, tvrđeno ili sporno. Vrijeme događaja, vrijeme objave i vrijeme ažuriranja odvojeni su. Nesigurnost je u tablici, ne skrivena.

Što Ductura uzima: preciznost vremena u logu, poslužiteljsko vrijeme, vrijeme uređaja i razlika, kad je događaj nastao, kad je stigao na poslužitelj, kad je prikazan mentoru. Status znaka: opaženo, objašnjeno, sporno, zatvoreno. Timeline koji priznaje rupe: razdoblje bez podataka označeno kao nepoznato, ne kao mir.

Izvori: https://dapp.expert/analytics/building-a-verifiable-timeline-1795517187-798452 , https://dailyarchive.net/create-news-event-timeline

### 11.10 Pristupačnost pokreta, WCAG

Kako radi: automatsko kretanje dulje od pet sekundi mora imati pauzu, zaustavljanje ili skrivanje, animacija iz interakcije mora se moći isključiti, prefers reduced motion zamjenjuje kretanje fadeom ili trenutnim rezom, završno stanje je informacija, animacija je ukras.

Što Ductura uzima: replay nikad ne kreće sam bez gumba, samohodni film ima pauzu i tekstualnu verziju, reduced motion gasi animaciju teksta i ostavlja korake, scrubber radi tipkovnicom i čitačem ekrana s najavom koraka. Kontrast i fokus nisu dodatak, uvjet su pilota.

Izvori: https://lucky.graphics/learn/prefers-reduced-motion-remove-replace-keep-guide-2026/ , https://www.modern-framework-accessibility.com/core-accessibility-principles-for-modern-frameworks/reduced-motion-and-animation-accessibility

## 12. Nove jedinstvene funkcije, nastavak popisa od 41

41. Diff po događaju. Svaki događaj pokazuje što se točno promijenilo, dodano, obrisano, citat, deklaracija, ne samo stanje teksta. Faza 3.
42. Bisekcija odlomka. Označi dobro i loše stanje, sustav sužava trenutak promjene u nekoliko koraka. Faza 5.
43. Sakrij događaj u prikazu. Kako bi rad izgledao bez tog bloka, log netaknut, prikaz označen kao hipotetski. Faza 5.
44. Gdje je vrijeme otišlo. Udio aktivnog pisanja po poglavlju, odvojeno od timelinea, bez ocjene. Faza 2.
45. Differential verzije. Dvije verzije uspoređene po poglavlju, naraslo i smanjeno u boji s tekstualnom tablicom. Faza 5.
46. Izjava neslaganja studenta. Prati znak i izvoz dok se ne zatvori razgovorom. Faza 4.
47. Obračun otkrivanja procesa. Otvaranje, izvoz, ispis i dijeljenje s razlogom, student vidi sve. Faza 4.
48. Uvezeni rad nosi samo trag uvoza. Jasna oznaka granice dokaza za tekst nastao izvan Ducture. Faza 2.
49. Retention vidljiv prije predaje. Koliko verzija, koliko dugo, što se briše i kada, po ugovoru fakulteta. Faza 2.
50. Vanjsko sidrenje predaje po izboru fakulteta. Otisak bez teksta, offline provjera, rečenica što ne dokazuje. Faza 6, odluka Daniela.
51. Stanje spremanja u ljudskom jeziku. Spremljeno, čeka vezu, zadnji potvrđeni trenutak, bez tehničkog žargona. Faza 1.
52. Bilješka namjere sesije. Dobrovoljno što danas radim, u replayu uz sesiju. Faza 2.
53. Svaka tvrdnja sažetka ima link na trenutak. Bez linka nema tvrdnje u prikazu. Faza 2.
54. Minimalni tijek nastanka. Događaji koji su doveli do predanog teksta, odbačene grane odvojeno. Faza 5.
55. Rupa u logu označena kao nepoznato. Razdoblje bez podataka nije mir i nije znak. Faza 2.
56. Replay bez pokreta. Reduced motion, korak po korak, tekstualna najava, samohodni film s pauzom. Faza 3.

## 13. Što je trećim krugom zatvoreno i što ostaje

Zatvoreno: debugging, profiler, medicina, pravo, sidrenje, baza, UX istraživanje, reproducibilnost, novinarstvo i pristupačnost pokreta. Mapa je sada prikaz, tehnika, sadržaj, vjerodostojnost, standardi, regulacija, prava osobe i pristupačnost. Novi izvor u tim kategorijama vjerojatno daje varijantu, ne novi zaključak.

Ostaje isto kao nakon drugog kruga, plus: odluka o vanjskom sidrenju, test obnove loga i oporavka u trenutak, pravni pregled izjave neslaganja i obračuna otkrivanja, test replaya s čitačem ekrana i reduced motion postavkom.

## 14. Proširenje istraživanja, četvrti krug 2026-12-24

Daniel je tražio nastaviti dalje ovako detaljno. Četvrti krug pokriva kategorije kojih u prva tri nije bilo: log transparentnosti, kvalificirano vrijeme i dugoročna provjera potpisa, digitalno očuvanje OAIS i PREMIS, industrijski historian, financijski tick replay, anti-cheat pregled replaya, fotografski history stack, filmska lista odluka o montaži, verzioniranje podataka, postmortem bez krivnje, proctoring kao suprotnost, vodeni žig AI sadržaja, BIM i digitalni blizanac, pomorski VDR i provjerljive vjerodajnice sa selektivnim otkrivanjem. Zaključak se ne mijenja, ali dokaz postaje jači, arhiva dulja, a granica prema nadzoru oštrija.

### 14.1 Log transparentnosti, Sigstore Rekor i Certificate Transparency

Kako radi: append only javni log, svaki upis je list Merkle stabla, korijen potpisuje operater, inclusion proof dokazuje da je upis u logu bez preuzimanja cijelog loga, consistency proof dokazuje da je novi log nastavak starog, monitor prati upise za tuđi identitet i javlja zlouporabu. Rekor to radi za potpise softvera, Certificate Transparency za TLS certifikate.

Što Ductura uzima: isti obrazac unutar fakulteta, ne javni log studenata. Checkpoint otiska svih predaja kolegija, inclusion proof za jednu predaju bez otkrivanja tuđih radova, monitor koji studentu javlja ako se pojavi upis s njegovim radom koji nije napravio. Što ne uzima: javno objavljivanje loga pisanja. Transparentnost ovdje znači provjerljivost, ne javnost.

Izvori: https://www.stephane-robert.info/en/docs/devsecops/supply-chain/rekor/ , https://github.com/sigstore/architecture-docs/blob/HEAD/rekor-v2-spec.md , https://safeguard.sh/resources/blog/sigstore-rekor-transparency-log-operations

### 14.2 eIDAS, kvalificirani vremenski žig i dugoročna provjera

Kako radi: kvalificirani elektronički vremenski žig ima zakonsku pretpostavku točnog datuma, vremena i cjelovitosti podataka. Sam žig nije dovoljan za deset godina, jer certifikati isteknu i opozovu se, pa PAdES razine B-LT i B-LTA u datoteku spremaju lanac certifikata i podatke o opozovu, a arhivski žig se obnavlja prije nego kriptografija zastari. Kvalificirano očuvanje je zasebna usluga povjerenja.

Što Ductura uzima: razine dokaza predaje po potrebi fakulteta, od običnog otiska do kvalificiranog žiga, i plan obnavljanja arhivskog žiga dok traje retention. Izvoz mora nositi materijal za provjeru, ne slati provjeravatelja na poslužitelj koji možda više ne postoji. Oprez: trošak po žigu, pravni pregled, ne tvrditi kvalificiranost bez kvalificiranog pružatelja.

Izvori: https://www.collobr.com/en/blog/timestamps-and-ltv-long-term-validity , https://www.zealid.com/en/glossary/long-term-validation , https://www.swipesign.io/resources/blog/ltv-vs-lta-qualified-electronic-signatures

### 14.3 Digitalno očuvanje, OAIS i PREMIS

Kako radi: arhiv ne čuva samo datoteku nego događaje o njoj, objekt, događaj, agent i prava. Svaka akcija, primitak, izračun otiska, provjera cjelovitosti, migracija formata, ima tip iz kontroliranog rječnika, vrijeme, ishod i agenta. Fiksnost se provjerava po rasporedu, stari otisak se ne prepisuje nego se dodaje nova provjera. OAIS treće izdanje dodaje Preservation Watch, praćenje formata koji zastarijevaju.

Što Ductura uzima: PREMIS oblik arhivskog paketa rada, kontrolirani rječnik događaja umjesto slobodnog teksta, zakazana provjera cjelovitosti arhive s ishodom u logu, migracija formata kao novi objekt povezan sa starim, prava studenta i fakulteta kao zaseban entitet. To je jezik koji knjižnice i repozitoriji fakulteta razumiju, Dabar svijet.

Izvori: https://www.archival-digitization.org/oais-compliant-digital-preservation-architecture/preservation-action-logging/ , https://digitalrelics.uk/posts/metadata-standards/premis-preservation-metadata , https://metaarchivist.substack.com/p/the-standard-that-outgrew-space

### 14.4 Industrijski historian, SCADA i kompresija trenda

Kako radi: historian sprema vremenske nizove godinama, svaka vrijednost ima vrijeme i kvalitetu, dobro, loše, nesigurno. Deadband filtrira šum na izvoru, swinging door kompresija sprema samo točke koje ravna crta ne može predvidjeti unutar odstupanja, maksimalni interval daje heartbeat i kad je signal ravan, store and forward čuva podatke kod prekida veze. Gubitak je postavka, što nije spremljeno ne može se vratiti.

Što Ductura uzima: kvalitetu uz svaki događaj, potvrđeno, čeka vezu, nesigurno vrijeme. Sažimanje tipkanja u intervale s jasnim pragom i heartbeat sesije, offline red s rednim brojevima koji se šalje kad se veza vrati. Što ne uzima: gubitnu kompresiju dokaza. Trend riječi smije biti sažet, događaji predaje, deklaracije i komentara nikad.

Izvori: https://itotconvergentie.nl/en/historian , https://www.currycontrols.com/controls/scada-hmi/historian-data/compression/ , https://www.captiatechnology.com/en/glossary/historian/

### 14.5 Financijski tick replay i rekonstrukcija knjige naloga

Kako radi: replay nije puštanje cijena nego ponovna primjena poruka redom, dodaj, otkaži, zamijeni, izvrši, stanje se gradi korak po korak. Redni broj je autoritativan, vrijeme dolaska je zasebno polje, rupa u slijedu znači da se kanal odbacuje do nove snimke, snimka se uspoređuje s rekonstruiranim stanjem. Razina podataka određuje što se smije zaključiti.

Što Ductura uzima: invarijante replaya kao testove, broj riječi nikad negativan, citat pokazuje na postojeći izvor, deklaracija pokriva odlomak koji postoji. Kod rupe u slijedu replay staje i kaže nepoznato, ne popunjava priču. Razina dokaza u prikazu: sesija, događaj, snimka, svaka razina nosi što smije tvrditi.

Izvori: https://www.cube.exchange/what-is/historical-data-replay , https://www.quantrading.space/post.php?slug=order-book-reconstruction

### 14.6 Anti-cheat pregled replaya, Overwatch obrazac

Kako radi: iskusni pregledavatelji gledaju anonimizirani demo segment, imena i chat uklonjeni, presuda po kategoriji, nedovoljno dokaza je punopravan ishod, više pregledavatelja mora se složiti, test slučajevi mjere točnost pregledavatelja.

Što Ductura uzima, suprotno od presude: anonimizirani pregled za kalibraciju pragova, profesori gledaju ogledne procese bez imena i kažu bi li razgovarali, tako se prag velikog bloka mjeri na ljudima, ne nagađa. Nedovoljno dokaza kao izričit ishod pregleda znaka. Što ne uzima: glasovanje o krivnji studenta i kaznu iz replaya.

Izvori: https://counterstrike.fandom.com/wiki/Overwatch , https://counterstrikego.com/guides/cs2-vac-and-overwatch/

### 14.7 Fotografski history stack i snapshoti

Kako radi: original se ne dira, svaka prilagodba je uputa u katalogu, history panel je linearan popis stanja s vremenom, hover daje pregled bez primjene, snapshot je imenovano stanje koje preživljava čišćenje historyja i putuje s datotekom, virtual copy je grana bez kopiranja originala. Slabost: povratak na staro stanje i nova izmjena briše kasnija stanja iz linearnog popisa.

Što Ductura uzima: pregled stanja na hover ili dodir bez ulaska u replay, imenovani snapshot studenta koji putuje s izvozom, virtualna kopija rada za vježbu obrane bez diranja predanog. Što ne uzima: brisanje budućih stanja. U Ducturi grana, nikad brisanje povijesti.

Izvori: https://helpx.adobe.com/lightroom-classic/desktop/process-and-develop-photos/develop-module-options.html , https://frameandfocal.com/post-processing/adobe-lightroom-history-and-snapshots

### 14.8 Filmska lista odluka, EDL i conform

Kako radi: EDL je običan tekst, svaki događaj ima izvor, traku, prijelaz, izvorno vrijeme i vrijeme na timelineu, drugi sustav iz toga obnavlja istu montažu. Change list uspoređuje dvije verzije i kaže dodano, obrisano, pomaknuto. Pull list skuplja izvorne raspone koje treba dohvatiti.

Što Ductura uzima: popis odluka pisanja u običnom tekstu kao najjednostavniji izvoz, svaki događaj čitljiv bez Ductura softvera. Change list između dvije verzije rada za mentora, što se promijenilo od zadnjeg komentara, i pull list izvora koje treba provjeriti prije predaje. Dvije koordinate događaja: gdje je u sesiji i gdje je u završnom radu.

Izvori: https://webiano.digital/knowledge-base/video/video-editing/edit-decision-list/ , https://www.sanbila.com/glossary/edl , https://new-cinema.com/en/glossary/editing/cut-list/

### 14.9 Verzioniranje podataka, Delta time travel i lakeFS

Kako radi: transakcijski log tablice, svaki zapis nova verzija, čitanje po verziji ili vremenu, restore stvara novu verziju sa starim stanjem, vacuum briše stare datoteke nakon retentiona i time gasi putovanje. lakeFS diže isto na cijeli repozitorij datoteka s granama i oznakama.

Što Ductura uzima: čitanje rada po verziji i po vremenu kao dva ulaza u replay, restore kao nova verzija, oznaka predaje kao fiksni pokazivač, vacuum pravilo vidljivo unaprijed jer brisanje starih snimki gasi dokaz. Za grupni rad grana cijelog projekta, ne samo odlomka.

Izvori: https://delta.io/blog/2023-02-01-delta-lake-time-travel/ , https://lakefs.io/blog/databricks-time-travel/

### 14.10 Postmortem bez krivnje, SRE obrazac

Kako radi: timeline minutu po minutu u UTC, svaki red ima aktera i link na dokaz, odvojeni doprinoseći faktori umjesto jednog uzroka, što je prošlo dobro, akcije s vlasnikom i rokom, pretpostavka da su ljudi radili najbolje s informacijama koje su imali.

Što Ductura uzima: razgovor o znaku vođen kao postmortem, timeline, što je student znao tada, doprinoseći faktori, zadatak, rok, pravila kolegija, akcija za sljedeći rad. Mentorova bilješka nakon razgovora u tom obliku, bez jezika krivnje. To je kultura koju fakultet kupuje, ne samo softver.

Izvor: https://incident.io/blog/sre-incident-postmortem-best-practices

### 14.11 Proctoring kao suprotnost, što Ductura namjerno nije

Kako radi: kamera, pogled, lice, zvuk i ekran daju zastavice, studije pokazuju mnogo lažnih pozitivnih, loše svjetlo, pogled u stranu dok se razmišlja, buka doma, slaba veza, pristranost detekcije lica. Zastavica postaje šteta kad se tretira kao presuda. EU AI Act nadzor ispita tretira kao visok rizik.

Što Ductura uzima: prodajni i pravni kontrast u jednoj rečenici, Ductura bilježi rad, ne tijelo. Mjerenje vlastitih lažnih znakova na pilotu i objavljivanje fakultetu, omjer znakova i potvrđenih razgovora, kao što proctoring to duguje a rijetko radi. Prilagodbe za studente s invaliditetom u dizajnu znaka, ne kao iznimka poslije.

Izvori: https://edprocto.com/guides/false-positives-in-proctoring-what-the-studies-found , https://proctorly.ai/blog/ai-proctoring-false-positives/

### 14.12 Vodeni žig AI sadržaja, SynthID

Kako radi: model u generiranju lagano pomiče izbor riječi prema ključu, detektor statistički nalazi signal. Granice su jasne: samo označeni modeli, negativan rezultat ne znači čovjek, parafraza i prijevod signal uglavnom uništavaju, kratak i činjeničan tekst slab signal, moguć je i lažni signal.

Što Ductura uzima: vodeni žig samo kao dodatni signal unutar deklaracije razine 3, kad AI dolazi iz Ductura alata, nikad kao detektor tuđeg teksta. U prikazu piše što negativan rezultat ne znači. Spoj s C2PA manifestom iz drugog kruga, žig preživljava kopiranje, manifest nosi bogatije tvrdnje.

Izvori: https://lacewingtechllc.com/ai-watermarking-provenance , https://aicontentauthenticity.com/blog/what-is-synthid/

### 14.13 BIM, digitalni blizanac i prostorna povijest

Kako radi: model ima elemente s identitetom, svaka objava verzije uspoređuje dodano, mijenjano, uklonjeno po kategoriji, promjena se vidi u modelu i u popisu, prostorna snimka na isti datum daje prije i poslije istog mjesta, timeline za vlasnika prevodi tehničke događaje u običan jezik.

Što Ductura uzima: elementi rada s identitetom, odlomak, citat, formula, crtež, tablica, promjena po kategoriji između verzija, prije i poslije istog odlomka na istom mjestu u tekstu, timeline za dekana u običnom jeziku bez tehničkih događaja. Za tehničke fakultete crtež kao element, ne slika.

Izvori: https://www.skylens.co.il/en/insights/indoor-reality-continuous-spatial-history , https://www.meritdata-tech.com/resources-post/digital-twins-in-construction-integrating-bim

### 14.14 Pomorski VDR, kanali, satovi i nedostajući podaci

Kako radi: više kanala, radar, audio, položaj, naredbe, svaki s UTC vremenom, zaštićene kapsule, replay sinkronizira kanale na sekundu incidenta. Rekonstrukcija traži mapu kanala kao dokaz, kanal može nedostajati, biti zastario ili krivo dekodiran, ispravak sata ne uklanja kašnjenje senzora, izvorni zapis se ne prepisuje nego se ispravak radi u izvedenom skupu.

Što Ductura uzima: mapu kanala loga, tekst, citati, komentari, deklaracija, pristup, svaki kanal s izvorom i poznatim rupama. Ispravak vremena uređaja kao izvedeni sloj, izvorno vrijeme netaknuto. Dvije kopije dokaza, radna i arhivska, kao fiksna i plutajuća kapsula.

Izvori: https://www.aredel.com/i/maritime/vdr.php , https://bedirunver.com/en/knowledge/navigation-and-simulation/vdr-incident-time-channel-evidence/

### 14.15 Provjerljive vjerodajnice i selektivno otkrivanje

Kako radi: izdavatelj potpisuje tvrdnje, nositelj ih čuva i pokazuje samo potrebne, provjeravatelj provjerava potpis bez pozivanja izdavatelja. SD-JWT otkriva odabrane tvrdnje soljenim hashovima, BBS daje nepovezive prezentacije.

Što Ductura uzima: student pokazuje budućem fakultetu ili poslodavcu samo odabrane tvrdnje procesa, rad predan na vrijeme, deklaracija razine, obrana održana, bez cijelog loga i bez teksta rada. Fakultet izdaje tvrdnju, student je nositelj. To pretvara log iz nadzora u studentovu imovinu.

Izvori: https://ungovernable.tech/kb/verifiable-credentials/ , https://www.daltondaniel.com/learning/payment-privacy-tools

## 15. Nove jedinstvene funkcije, nastavak popisa od 57

57. Checkpoint predaja kolegija. Otisak svih predaja, inclusion proof za jednu bez tuđih radova, monitor javlja studentu nepoznat upis. Faza 5.
58. Razine dokaza predaje. Od otiska do kvalificiranog vremenskog žiga po izboru fakulteta, s planom obnavljanja arhivskog žiga. Faza 6, odluka Daniela i pravni pregled.
59. PREMIS arhivski paket. Objekt, događaj, agent, prava, kontrolirani rječnik, zakazana provjera cjelovitosti. Faza 5.
60. Kvaliteta događaja. Potvrđeno, čeka vezu, nesigurno vrijeme, uz svaki događaj, offline red bez gubitka. Faza 1.
61. Invarijante replaya kao testovi. Rupa u slijedu zaustavlja replay s oznakom nepoznato, razina dokaza uz svaku tvrdnju. Faza 3.
62. Kalibracija praga na anonimiziranim procesima. Profesori ocjenjuju bi li razgovarali, prag se mjeri, nedovoljno dokaza je ishod. Faza 6, pilot.
63. Pregled stanja bez ulaska i virtualna kopija za obranu. Hover ili dodir daje stanje, vježba ne dira predano. Faza 3.
64. Popis odluka pisanja u običnom tekstu. Change list od zadnjeg komentara i pull list izvora za provjeru. Faza 5.
65. Čitanje po verziji i po vremenu. Restore kao nova verzija, oznaka predaje fiksna, vacuum pravilo vidljivo. Faza 3.
66. Razgovor kao postmortem bez krivnje. Timeline, doprinoseći faktori, akcija za sljedeći rad, mentorova bilješka u tom obliku. Faza 5.
67. Omjer znakova i potvrđenih razgovora. Vlastiti lažni znakovi mjereni i pokazani fakultetu, prilagodbe u dizajnu znaka. Faza 6, pilot.
68. Vodeni žig samo unutar deklarirane AI razine 3. Signal iz Ductura alata, negativan rezultat bez zaključka. Faza 6.
69. Elementi rada s identitetom. Odlomak, citat, formula, crtež i tablica, promjena po kategoriji, prije i poslije istog mjesta. Faza 4 i 6.
70. Mapa kanala loga i izvedeni ispravak sata. Izvorno vrijeme netaknuto, rupe po kanalu vidljive, dvije kopije dokaza. Faza 2.
71. Selektivno pokazivanje tvrdnji procesa. Student pokazuje odabrane tvrdnje bez loga i bez teksta, fakultet izdavatelj, student nositelj. Faza 6.
72. Timeline za dekana u običnom jeziku. Tehnički događaji prevedeni u priču kolegija, bez pojedinačnih studenata. Faza 6.

## 16. Što je četvrtim krugom zatvoreno i što ostaje

Zatvoreno: transparentnost bez javnosti, kvalificirano vrijeme, arhiviranje po OAIS i PREMIS, industrija, financije, anti-cheat kalibracija, fotografija, film, podaci, SRE kultura, proctoring kontrast, vodeni žig, BIM, pomorstvo i vjerodajnice. Mapa je sada prikaz, tehnika, sadržaj, vjerodostojnost, standardi, regulacija, prava osobe, pristupačnost, arhiva i studentova imovina. Daljnji krugovi vjerojatno daju varijante istih obrazaca, ne novi zaključak, i to treba reći Danielu pošteno umjesto beskonačnog istraživanja.

Ostaje za gradnju i pilot, ne za istraživanje: prag velikog bloka mjeren kalibracijom, omjer lažnih znakova, pravni pregled eIDAS i vjerodajnica, trošak kvalificiranog žiga, test arhivskog paketa s knjižnicom fakulteta, test s profesorima i studentima na mobitelu.

## 17. Proširenje istraživanja, peti krug 2026-12-24

Daniel je tražio još jedan krug. Peti krug pokriva kategorije kojih u prva četiri nije bilo: deterministički replay ulaza u igrama, slojevita anotacija u lingvistici, usmena povijest s vremenskim kodom, kritika teksta i genetika rukopisa, arheološka stratigrafija, izborna revizija s ograničenim rizikom, standard događaja opskrbnog lanca, robotski rosbag, astronomsko podrijetlo podataka, stanična loza, vremenska reanaliza, paradaci anketa i notacija plesa. Zaključak se ne mijenja. Novo je da log Ducture dobiva jači jezik za anotaciju, djelomični redoslijed umjesto lažne linearne sigurnosti, uzorkovanje za provjeru kvalitete i odvajanje opažanja od rekonstrukcije.

### 17.1 TAS, deterministički replay ulaza

Kako radi: datoteka filma nije video nego slijed ulaza po okviru, uz hash igre i referencu emulatora. Isti ulazi na determinističkom sustavu uvijek daju isti rezultat, pa se tvrdnja provjerava ponovnim puštanjem. Desinkronizacija znači da se stanje u nekom trenutku više ne podudara s izvornim, i tada replay više ne dokazuje isto.

Što Ductura uzima: provjeru replaya kao test, log plus početna snimka plus verzija pravila mora dati točno predani tekst. U izvozu zapisati verziju aplikacije, pravila kolegija i formata loga, kao što TAS zapisuje emulator i hash. Desinkronizacija kao poštena oznaka: ako se rekonstrukcija ne podudara sa snimkom, prikaz staje i kaže gdje, ne nastavlja priču. Što ne uzima: ulaz po tipki za profesora. Determinizam je za provjeru sustava, ne za nadzor studenta.

Izvori: https://en.wikipedia.org/wiki/Tool-assisted_speedrun , https://www.nesdev.org/wiki/TAS

### 17.2 ELAN, slojevi anotacije vezani uz vrijeme

Kako radi: anotacija je tekst vezan uz odsječak vremena, slojevi se zovu tiers, svaki sloj jedna vrsta pojave, slojevi mogu biti hijerarhijski, podređeni sloj dijeli ili nasljeđuje vrijeme nadređenog. Anotacije na istom sloju ne preklapaju se, na različitim slojevima smiju. Primarni podatak i anotacija odvojeni su, stand-off model.

Što Ductura uzima: slojeve umjesto jednog ravnog popisa događaja. Sloj teksta, sloj citata, sloj deklaracije, sloj komentara mentora, sloj znakova, sloj objašnjenja studenta, svaki se pali i gasi. Anotacija mentora i studenta ne upisuje se u log pisanja nego stoji uz njega, pa se izvorni log ne dira. Pravila sloja: znak ne smije preklapati drugi znak istog tipa bez spajanja, komentar nasljeđuje odlomak. To je jači model od filter čipova iz mocka.

Izvori: https://standards.clarin.eu/sis/views/view-spec.xq?id=SpecEAF , https://www.lrec-conf.org/proceedings/lrec2008/pdf/208_paper.pdf

### 17.3 Usmena povijest, OHMS vremenski indeks

Kako radi: transkript se sinkronizira s vremenom snimke, indeks dijeli razgovor u teme s vremenskim kodom, pretraga riječi vodi na točan trenutak u snimci. Dva pogleda, sinkronizirani transkript i indeks, nad istim materijalom.

Što Ductura uzima: indeks procesa uz replay, teme su faze i poglavlja, svaka s početkom i kratkim opisom, pretraga u završnom tekstu vodi na trenutak nastanka, ne samo na događaj. Za usmenu obranu isti obrazac obrnuto: pitanje u indeksu vodi na trenutak procesa o kojem se razgovara. Dvojezični transkript kod OHMS podsjeća da prikaz procesa mora raditi na hrvatskom i engleskom bez gubitka veze na trenutak.

Izvori: https://www.oralhistoryonline.org/ , https://journal.code4lib.org/articles/10643

### 17.4 Kritika teksta, variant graph i stemma

Kako radi: genetička kritika gleda tekst kao dinamičan, dokumenti se slažu u kronološki slijed od bilješke do izdanja, promjene unutar dokumenta grupiraju se u slijedove. CollateX uspoređuje verzije i gradi variant graph na razini tokena, svaka verzija je put kroz graf. Stemma je obiteljsko stablo rukopisa, zajedničke pogreške pokazuju zajedničkog pretka, ali grana bez potpore u aparatu ostaje prosudba urednika.

Što Ductura uzima: variant graph odlomka kroz verzije, profesor vidi put predanog odlomka i odbačene varijante kao grane grafa, ne kao popis diffova. Karta dokaza za svaku tvrdnju prikaza, koja grana je potkrijepljena logom, a koja je zaključak. Što ne uzima: zajedničku pogrešku kao dokaz prepisivanja među studentima. Sličnost dvaju radova je razlog za razgovor, ne stemma krivnje, i to treba pisati u proizvodu.

Izvori: https://dh-abstracts.library.virginia.edu/works/10063 , https://omicverse.github.io/socialverse/tutorials/notebooks/06_text_philology.html

### 17.5 Arheologija, Harrisova matrica i djelomični redoslijed

Kako radi: svaki kontekst je kutija, linija znači izravno kasnije, redundantne veze se izostavljaju iz crteža ali ostaju u zapisu, petlja znači pogrešku bilježenja. Matrica bilježi samo redoslijed, datumi dolaze iz nalaza i laboratorija. Dva konteksta bez veze stoje jedan kraj drugoga, redoslijed među njima nije poznat i ne izmišlja se.

Što Ductura uzima: djelomični redoslijed kao pošten prikaz. Poglavlja pisana paralelno, grupni rad bez dodira, događaji s nesigurnim vremenom, sve stoji jedno kraj drugoga bez lažne strelice. Minimalni crtež za profesora, puni zapis u logu. Petlja u odnosima, na primjer komentar zatvoren prije revizije koju traži, označava se kao pogreška podataka koju treba istražiti, ne kao znak protiv studenta.

Izvori: https://www.4archaeology.com/articles/the-harris-matrix-explained-with-a-worked-example/ , https://archmasterclass.org/blog/what-a-harris-matrix-is-and-how-to-draw-one

### 17.6 Izborna revizija s ograničenim rizikom

Kako radi: manifest popisuje sve listiće po spremniku, slučajni uzorak iz javno izvučenog sjemena provjerava ishod, revizija staje kad dokaz postane dovoljno jak, inače se širi do punog brojanja. Granica rizika je najveća vjerojatnost da revizija neće ispraviti pogrešan ishod. Revizija ne dokazuje da je svaki listić točno brojen.

Što Ductura uzima: uzorkovanje za provjeru kvalitete loga i znakova na razini kolegija, ne studenta. Manifest predaja, javno sjeme uzorka, ručna provjera odabranih procesa, širenje uzorka kad se nađe pogreška sustava. To mjeri pouzdanost Ducture pred fakultetom bez pregledavanja svih studenata i bez rangiranja. Rečenica granice obavezna: uzorak provjerava sustav, ne dokazuje pojedinačni rad.

Izvori: https://www.stat.berkeley.edu/users/stark/Preprints/gentle12.pdf , https://voter.engr.uconn.edu/reports-publications/introduction-to-risk-limiting-audits/

### 17.7 GS1 EPCIS, događaj što, kada, gdje, zašto, kako

Kako radi: standard događaja opskrbnog lanca, svaki događaj odgovara što se dogodilo kojim objektima, kada, gdje, zašto u poslovnom kontekstu i kako, u kakvim uvjetima. Vrste događaja: objekt, agregacija, transakcija, transformacija, gdje ulazi postaju izlazi. Praćenje gleda zadnji događaj, trag unatrag gleda sve događaje do podrijetla.

Što Ductura uzima: pet pitanja kao obavezna shema događaja u dokumentaciji. Što je odlomak, citat ili formula, kada, gdje u radu i u kojoj sesiji, zašto u kontekstu kolegija, korak zadatka i stanje poslije, kako, razina AI i alat. Transformacija kao vrsta događaja: bilješke i izvori postaju odlomak, tablica postaje graf. Agregacija: odlomci postaju poglavlje, poglavlja rad. To daje rječnik koji fakultet i integrator razumiju bez učenja Ductura žargona.

Izvori: https://openepcis.io/docs/epcis/ , https://www.veribl.com/glossary/epcis

### 17.8 Robotika, rosbag i simulirano vrijeme

Kako radi: bag je vremenski označen slijed poruka po temama, replay ih ponovno objavljuje istim ritmom, brzina se mijenja, teme se biraju, simulirano vrijeme dolazi iz snimke pa svi čvorovi vide isto vrijeme. Prije replaya radi se info, trajanje, broj poruka po temi, format. Bilježenje svega rijetko je dobro, popis tema bira se namjerno.

Što Ductura uzima: info karticu prije replaya, trajanje procesa, broj događaja po sloju, format i verzija loga, rupe. Replay po slojevima kao po temama, samo citati, samo komentari, samo deklaracija. Jedno vrijeme replaya za sve poglede, tekst, timeline i događaji nikad ne pokazuju različite trenutke. Popis bilježenja kao namjerna odluka u dokumentaciji, što se bilježi i što se namjerno ne bilježi, što jača karticu što se ne bilježi iz prvog kruga.

Izvori: https://docs.robotic-suite.advantech.com/docs/Tutorial/ros/rosbag/ , https://github.com/ros2/rosbag2

### 17.9 Astronomija, IVOA podrijetlo i minimalno podrijetlo

Kako radi: entitet, aktivnost i agent, odnosi used, wasGeneratedBy, wasDerivedFrom, wasAttributedTo, wasAssociatedWith, opis aktivnosti odvojen od izvršenja, parametri konfiguracije uz svako izvršenje. Puno podrijetlo je graf do sirovih podataka, minimalno podrijetlo zadnjeg koraka ugrađeno je u sam proizvod.

Što Ductura uzima: dva sloja podrijetla. Minimalno podrijetlo u izvezenom radu, autor, kolegij, deklaracija, otisak predaje, zadnja aktivnost. Puno podrijetlo kao graf u prikazu procesa, izvori, aktivnosti pisanja, mentor, alati. Opis aktivnosti odvojen od izvršenja znači da se pravilo kolegija i verzija Lekta profila zapisuju kao opis, a konkretna sesija kao izvršenje s parametrima, razina AI, profil fakulteta, verzija pravila. Kad se pravilo promijeni usred semestra, stari rad se čita po starom opisu.

Izvori: https://export.arxiv.org/pdf/2109.07751 , https://wiki.ivoa.net/internal/IVOA/ObservationProvenanceDataModel/ADASSXXVI_Riebe_O10-4_v3.pdf

### 17.10 Stanična loza, barcode i rekonstrukcija stabla

Kako radi: nasljedni barcode bilježi diobe, mutacije se nakupljaju i prenose, iz završnog stanja rekonstruira se stablo loze. Rekonstrukcija je statistička, dropout gubi informaciju, lažne hijerarhije nastaju kad se uvjeti metode ne poštuju, simetrije služe kao provjera valjanosti.

Što Ductura uzima: upozorenje o rekonstrukciji. Gdje log postoji, proces se čita, ne rekonstruira. Gdje loga nema, uvezeni rad, rad izvan aplikacije, svaka rekonstrukcija iz završnog teksta je zaključak s nesigurnošću i mora se tako označiti. Provjera simetrije kao test sustava: isti proces prikazan studentu i profesoru mora dati isti sažetak, inače je pogreška prikaza. Što ne uzima: filogeniju studenata iz sličnosti radova.

Izvori: https://www.pnas.org/doi/10.1073/pnas.2000238117?cookieSet=1 , https://www.nature.com/articles/s41467-023-44173-3?error=cookies_not_supported&code=307d4cee-046d-4fe4-8d1f-0a3b571a0130

### 17.11 Vremenska reanaliza i hindcast

Kako radi: reanaliza spaja opažanja i model u dosljednu prošlost, ansambl daje nesigurnost, hindcast ponovno pušta prošlost modelom i uspoređuje s opažanjima. Rezultat nije opažanje nego procjena uvjetovana modelom i rezolucijom.

Što Ductura uzima: odvajanje opaženog loga od izvedenog sažetka kao reanalize. Faze rada, ritam i ključni trenuci izvedeni su modelom pravila, prikaz mora reći kojim pravilom i s kojom nesigurnošću. Ansambl kao više čitanja istog procesa: sažetak po sesijama, po poglavljima i po izvorima, razlike među čitanjima pokazuju gdje je zaključak slab. Hindcast test: pravilo znaka pušta se na starim poštenim procesima prije uvođenja, mjeri se koliko bi lažnih znakova dalo.

Izvori: https://iris.cnr.it/bitstream/20.500.14243/534570/1/s00382-022-06633-2.pdf , https://os.copernicus.org/preprints/os-2019-76/os-2019-76-manuscript-version3.pdf

### 17.12 Paradaci i logovi procjene znanja

Kako radi: paradaci opisuju proces prikupljanja, ne sadržaj, nastaju kao nusproizvod, dijele se na pristup, odgovor i proces. Log događaj nije isto što i stanje procesa, stanja se definiraju teorijski i slažu iz više događaja konačnim automatom, indikator traži slijed, ne jednu točku.

Što Ductura uzima: rječnik paradaci za razgovor s fakultetom i DPIA, log je procesni podatak, ne sadržaj rada, i tako se štiti. Stanja procesa definirana unaprijed: planiranje, pisanje, revizija, čekanje mentora, predaja, svako stanje ima pravilo ulaza i izlaza iz događaja, student može osporiti stanje. Indikator nikad iz jednog događaja, veliki blok sam nije znak dok se ne vidi slijed poslije njega, revizija ili izostanak revizije.

Izvori: https://www.gesis.org/fileadmin/admin/Dateikatalog/pdf/guidelines/web_paradata_survey_research_kunz_2020.pdf , https://link.springer.com/article/10.1007/s41237-018-0063-y

### 17.13 Notacija plesa i rekonstrukcija iz zapisa

Kako radi: Labanotation zapisuje pokret po dijelovima tijela, smjeru, razini i dinamici na vremenskoj osi, partitura omogućuje rekonstrukciju ljudima koji izvedbu nisu vidjeli. Notacija čuva ono za što je sustav napravljen, rekonstrukcija je čitanje i tumačenje, ne ponovno puštanje izvorne izvedbe. Video potkrepljuje, ali ne zamjenjuje partituru.

Što Ductura uzima: partituru procesa kao čitljiv zapis uz replay, simboli za pisanje, citiranje, reviziju, komentar, deklaraciju na vremenskoj osi, čitljivo bez softvera i naglas za čitač ekrana. Poštena rečenica u prikazu: zapis procesa nije proces, replay je rekonstrukcija iz zapisa. Za tehnički rad i crtež ista logika, zapis koraka čuva redoslijed i odnose, ne ruku studenta.

Izvori: https://www.lib.uidaho.edu/pdfs/DocumentingDance.pdf , https://dl.acm.org/doi/10.1145/3708319.3733657

## 18. Nove jedinstvene funkcije, nastavak popisa od 73

73. Desinkronizacija replaya kao oznaka. Rekonstrukcija se uspoređuje sa snimkama, odstupanje staje prikaz i pokazuje gdje, verzija aplikacije i pravila u izvozu. Faza 3.
74. Slojevi anotacije. Tekst, citati, deklaracija, komentari, znakovi i objašnjenja kao odvojeni slojevi koji se pale i gase, anotacija ne dira izvorni log. Faza 3 i 4.
75. Indeks procesa uz replay. Faze i poglavlja kao teme s vremenom i opisom, pretraga završnog teksta vodi na trenutak nastanka. Faza 2.
76. Variant graph odlomka. Put predanog odlomka kroz verzije i odbačene varijante kao grane, karta dokaza uz svaku tvrdnju. Faza 5.
77. Djelomični redoslijed bez lažne strelice. Paralelna poglavlja i nesigurna vremena stoje jedno kraj drugoga, petlja odnosa označena kao pogreška podataka. Faza 2.
78. Revizija kvalitete uzorkom. Manifest predaja, javno sjeme, ručna provjera uzorka procesa, širenje kod pogreške sustava, bez rangiranja studenata. Faza 6, pilot.
79. Događaj u pet pitanja. Što, kada, gdje, zašto, kako, uz transformaciju izvora u odlomak i agregaciju odlomaka u rad. Faza 1 i 2.
80. Info kartica i replay po slojevima. Trajanje, događaji po sloju, format i rupe prije replaya, jedno vrijeme za sve poglede. Faza 3.
81. Minimalno i puno podrijetlo. Kratko podrijetlo u izvezenom radu, puni graf u prikazu, opis pravila odvojen od izvršenja sesije. Faza 5.
82. Rekonstrukcija označena kao zaključak. Gdje loga nema, prikaz kaže da je riječ o zaključku s nesigurnošću, ne o zapisu. Faza 2.
83. Hindcast pravila znaka. Novo pravilo pušta se na starim poštenim procesima prije uvođenja, lažni znakovi mjere se unaprijed. Faza 6, pilot.
84. Stanja procesa konačnim automatom. Planiranje, pisanje, revizija, čekanje, predaja, pravila ulaza i izlaza, student osporava stanje. Faza 2.
85. Partitura procesa. Simboli događaja na vremenskoj osi, čitljivo bez softvera i naglas, uz rečenicu da zapis nije proces. Faza 2.
86. Više čitanja istog procesa. Sažetak po sesijama, poglavljima i izvorima, razlike pokazuju slab zaključak. Faza 5.
87. Pravilo kolegija kao opis, sesija kao izvršenje. Promjena pravila usred semestra ne mijenja čitanje starog rada. Faza 4.
88. Znak samo iz slijeda. Jedan događaj nikad nije znak, znak traži slijed i kontekst poslije događaja. Faza 4.

## 19. Što je petim krugom zatvoreno i što ostaje

Zatvoreno: determinizam i desinkronizacija, slojevita anotacija, vremenski indeks, graf varijanti, djelomični redoslijed, revizija uzorkom, standard događaja u pet pitanja, replay po slojevima, minimalno i puno podrijetlo, granica rekonstrukcije, hindcast pravila, stanja procesa, partitura procesa. Mapa je sada prikaz, tehnika, sadržaj, vjerodostojnost, standardi, regulacija, prava osobe, pristupačnost, arhiva, studentova imovina, anotacija i mjerenje kvalitete sustava.

Poštena granica ostaje ista i jača: pet krugova pokriva područja koja se međusobno ne preklapaju, šesti krug bi gotovo sigurno dao varijante ovih obrazaca. Vrijednost daljnjeg istraživanja sada je manja od vrijednosti pilota. Ostaje za gradnju i pilot: slojevi u prikazu, info kartica replaya, hindcast na poštenim procesima, revizija uzorkom s profesorima, test partiture s čitačem ekrana i odluka Daniela da se istraživanje zatvori i prijeđe na gradnju.

## 20. Proširenje istraživanja, šesti krug 2026-12-24

Daniel je tražio još šesti krug. Šesti krug pokriva kategorije kojih u prvih pet nije bilo: uzročno vrijeme i vektorski satovi, dvije vremenske osi podataka, animacija i dope sheet, telemetrija utrka, formalna provjera i protuprimjer, source map, praćenje pogleda, računovodstvena glavna knjiga, zakonodavni amandmani, FHIR razlika revizije i podrijetla, kazališna prompt knjiga, MIDI piano roll, prostorno vremenska kocka i forenzički super timeline. Zaključak se ne mijenja. Novo je da log dobiva točan jezik uzročnosti bez lažnog totalnog reda, dvije osi istine i znanja, i prikaz koji profesor čita kao partituru, a ne kao nadzornu ploču.

### 20.1 Uzročno vrijeme, Lamport i vektorski satovi

Kako radi: događaj A dogodio se prije B ako su na istom procesu redom, ako je A slanje a B primanje poruke, ili postoji lanac takvih koraka. Ako ni jedno ne vrijedi, događaji su istodobni i nijedan nije mogao utjecati na drugi. Lamportov sat daje red koji poštuje uzročnost, ali iz manjeg broja ne slijedi uzrok. Vektorski sat, brojač po sudioniku, uzročnost i istodobnost razlikuje točno. Hibridni logički sat spaja zidno vrijeme i logički brojač.

Što Ductura uzima: uzročnu vezu kao zasebno polje događaja, ne samo vrijeme. Komentar mentora uzrokuje reviziju tek kad ga je student otvorio, citat uzrokuje odlomak tek kad je dodan prije pisanja, deklaracija vrijedi za odlomak nastao poslije nje. Grupni rad: dvije izmjene bez uzročne veze prikazuju se kao istodobne, ne kao sukob krivnje. Hibridni sat za offline rad na dva uređaja, zidno vrijeme za čitanje, logički brojač za red. Što ne uzima: totalni red svih događaja po zidnom satu kao da je istina.

Izvori: https://learn.sehaj.tech/system-design/clocks-and-ordering , https://alivedise.github.io/backend-engineering-essentials/distributed-systems/vector-clocks-and-logical-timestamps

### 20.2 Dvije vremenske osi, bitemporalni podaci

Kako radi: svaka činjenica ima vrijeme kad je bila istinita u svijetu i vrijeme kad ju je sustav zabilježio i vjerovao. Ispravak ne briše staru činjenicu nego zatvara njezino razdoblje znanja i dodaje novu. Upit ima četiri oblika, što je istina za taj datum, što smo vjerovali taj datum, i obje osi zajedno.

Što Ductura uzima: dvije osi za pravilo kolegija, deklaraciju i znak. Što je vrijedilo kad je student pisao i što sustav danas zna o tom trenutku. Kad se pravilo ili profil fakulteta ispravi poslije predaje, stari rad čita se po znanju iz vremena predaje, a ispravak ostaje vidljiv kao nova činjenica. Mentorova odluka objašnjava se informacijom koju je imao tada, ne naknadnim znanjem. To štiti studenta od retroaktivnog pravila.

Izvori: https://grimoire.fintechengineer.io/chapters/data-infrastructure/bitemporal-data-patterns.html , https://cloudparts.dev/concepts/bitemporal/

### 20.3 Animacija, dope sheet, graph editor i onion skin

Kako radi: ključni kadrovi nose stanje, dope sheet je tablica vremena, red po dijelu, dijamanti su ključevi, graph editor crta krivulju vrijednosti i nagib je brzina promjene. Onion skin pokazuje blijede kadrove prije i poslije trenutnog, interpolacija između ključeva je pravilo, ne snimka.

Što Ductura uzima: dope sheet procesa, red po poglavlju, dijamant po prekretnici, sesija, citat, komentar, deklaracija, predaja, na mobitelu čitljivo bez grafa. Onion skin odlomka: prethodna i sljedeća verzija blijedo uz trenutnu u replayu, student vidi kamo tekst ide. Graph editor samo za broj riječi i citata kroz vrijeme, nagib se imenuje kao tempo, ne kao kvaliteta. Što ne uzima: interpolaciju teksta. Između dvije snimke Ductura ne izmišlja međustanje, pokazuje samo zabilježeno.

Izvori: https://spritegrid.com/docs/guide/animation/ , https://foundryink.com/academy/timeline-tools-in-depth

### 20.4 Telemetrija utrka, kanali, math channel i overlay krugova

Kako radi: logger bilježi kanale svaki svojom brzinom, analiza slaže kanale na zajedničku os vremena ili udaljenosti, overlay poravnava krugove po istom zavoju, math channel izvodi novi kanal formulom iz zabilježenih, A i B markeri mjere razliku između dvije točke, svaki pogled dijeli isti kursor.

Što Ductura uzima: overlay sesija poravnat po poglavlju, ne po satu, isti odlomak u dvije sesije stoji na istom mjestu grafa. Math channel procesa kao izvedeni, imenovani i provjerljivi pokazatelj, na primjer udio revidiranog teksta poslije komentara, s formulom vidljivom profesoru i studentu. A i B markeri u replayu s razlikom u riječima, citatima i deklaraciji. Jedan kursor za sve poglede, tekst, timeline i događaji nikad ne pokazuju različite trenutke, što jača info karticu iz petog kruga. Što ne uzima: delta prema najboljem studentu i idealni krug. Usporedba je student sa samim sobom kroz vrijeme.

Izvori: https://www.bosch-motorsport.com/media/catalog_content/downloads_catalog/pdf_catalog/data_sheet_70956555_analysis_tool_windarab_v7.pdf , https://kinemoto.com/product/data

### 20.5 Formalna provjera, protuprimjer kao trag

Kako radi: model i svojstvo u vremenskoj logici, alat pretražuje sva dostupna stanja, ako svojstvo padne vraća konkretan protuprimjer, slijed stanja koji kršenje pokazuje i koji se može reproducirati. Protuprimjer može biti lažan ako je apstrakcija pregruba, tada se apstrakcija poboljšava, ne optužuje sustav.

Što Ductura uzima: pravilo kolegija kao provjerljivo svojstvo i kršenje kao najkraći trag koji ga pokazuje, na primjer deklaracija razine 3 bez odlomka ili citat bez izvora, s koracima do tog stanja. Lažni protuprimjer kao pošten ishod: pravilo je bilo pregrubo za ovaj rad, pravilo se ispravlja, student se ne kažnjava. Provjera sustava Ducture istim jezikom: paritet pogleda, replay jednak predanom tekstu i znak samo iz slijeda kao svojstva koja se testiraju na svakom izdanju.

Izvori: https://abstractopedia.org/domain-specific/model_checking/ , https://algorithm.tamnd.com/counterexample-generation/

### 20.6 Source map, karta od izlaza natrag do izvora

Kako radi: generirani kod nije kod koji je čovjek pisao, source map je tablica koja svaku poziciju izlaza veže uz poziciju, datoteku i ime u izvornom kodu. Karta vrijedi samo za točan izlaz s kojim je napravljena, zastarjela karta daje krive retke, a ugrađeni izvorni sadržaj u karti znači da karta nosi cijeli izvor.

Što Ductura uzima: kartu predanog rada, svaki odlomak, citat, formula i crtež u predanoj datoteci veže se uz događaj nastanka, sesiju i deklaraciju. Klik u predanom PDF prikazu skače u replay nastanka tog mjesta, što jača klik na rečenicu iz drugog kruga. Karta nosi otisak predane datoteke i bez podudaranja se ne primjenjuje. Što ne uzima: objavu karte s cijelim sirovim logom uz rad. Karta pokazuje vezu, log ostaje zaštićen po ugovoru.

Izvori: https://oneuptime.com/blog/post/2026-01-30-source-maps/view , https://zipkit.dev/glossary/source-map/

### 20.7 Praćenje pogleda, scanpath, i što Ductura ne bilježi

Kako radi: fiksacije i sakade slažu se u scanpath, slijed mjesta gledanja, replay ga pušta preko teksta koji je čitatelj vidio, heatmap zbraja trajanje po riječi, regresije su povratci unatrag. Istraživanje pokazuje da se slijed pogleda pri prisjećanju ponavlja, ali to je laboratorijski podatak o tijelu.

Što Ductura uzima: samo obrazac prikaza, ne podatak. Put čitanja procesa za profesora: ključni trenuci redom, povratak na komentar i reviziju kao regresija u priči, heatmap pažnje mentora po poglavljima iz komentara, ne iz očiju. Što izričito ne uzima: praćenje pogleda, kamere i tijela studenta. To je granica prema proctoringu iz četvrtog kruga i mora pisati u kartici što se ne bilježi.

Izvori: https://pmc.ncbi.nlm.nih.gov/articles/PMC9198773/ , https://pypi.org/project/scanpath-studio/0.25.0/

### 20.8 Računovodstvo, glavna knjiga i poništavajući upis

Kako radi: upis se ne uređuje i ne briše, pogreška se ispravlja poništavajućim upisom koji zrcali original i novim ispravnim upisom, svaki upis ima tko, kada, izvor, razdoblje i razlog, zatvoreno razdoblje se zaključava i ispravak ide u otvoreno razdoblje s vezom na original. Stanje je zbroj upisa, može se ponovno izgraditi iz knjige.

Što Ductura uzima: zaključavanje predaje kao zatvaranje razdoblja. Poslije predaje nema uređivanja loga, ispravak znaka, deklaracije ili ocjene je novi upis u otvorenom razdoblju s razlogom i vezom na original, student vidi sva tri koraka. Sažetak procesa je stanje izvedeno iz loga i mora se moći ponovno izgraditi, inače je pogreška sustava. Idempotentnost upisa: dvostruka predaja istog rada ne stvara dvije predaje.

Izvori: https://accountancypath.com/accounting-for-developers/reversals-and-audit-trails/ , https://www.arfinex.com/en/insights/immutable-double-entry-ledger-audit-trail

### 20.9 Zakonodavstvo, amandmani i redline

Kako radi: verzije zakona prate se po fazi, prijedlog, odbor, izglasano, stupanje na snagu, amandman ima status predložen, prihvaćen, odbijen, povučen i ugrađen, redline pokazuje umetnuto i obrisano, ali renumeriranje i definicije mijenjaju učinak bez vidljive promjene teksta, sažetak učinka odvojen je od starog i novog teksta.

Što Ductura uzima: status prijedloga u radu. AI prijedlog razine 2, komentar mentora i studentova revizija imaju status predloženo, prihvaćeno, odbijeno, povučeno, ugrađeno, pa se ne pretpostavlja da je svaki prijedlog ušao u rad. Promjena definicije u radu, pojam koji se kasnije rabi drukčije, kao poseban događaj za razgovor. Stupanje na snagu odvojeno od predaje: pravilo kolegija vrijedi od datuma, rad predan prije čita se po starom pravilu, što spaja bitemporalnu os.

Izvori: https://legislation.live/compare-bill-versions-identify-changes , https://legislation.live/how-to-compare-bill-versions-and-amendments

### 20.10 FHIR, AuditEvent nasuprot Provenance

Kako radi: AuditEvent je sigurnosni zapis da se događaj zbio, tko, što, kada, ishod, piše ga svaki sudionik, pokriva i čitanja. Provenance je tvrdnja aplikacije koja je promjenu pokrenula, kako je ova verzija nastala, od kojih ulaza, po kojoj politici, s potpisom. Preklapaju se, ali nisu zamjenjivi, neslaganje među zapisima samo je nalaz.

Što Ductura uzima: dva odvojena zapisa s dva čitatelja. Revizijski zapis pristupa za fakultet i studenta, tko je otvorio, izvezao, ispisao, s ishodom. Podrijetlo verzije za profesora, kako je predana verzija nastala, ulazi, politika kolegija, potpis predaje. Neslaganje zapisa, na primjer izvoz bez revizijskog traga, označava se kao pogreška sustava koju fakultet vidi, ne skriva se. Operativni log grešaka treći je zapis i ne miješa se s procesom studenta.

Izvori: https://deedglass.com/blog/fhir-auditevent-vs-provenance , https://build.fhir.org/auditevent.html

### 20.11 Kazalište, prompt knjiga i cue lista

Kako radi: prompt knjiga je majstorska kopija predstave, tekst s blokiranjem i cueovima u margini vezanim uz točnu riječ, standby upozorenje dolazi prije cuea, go je trenutak izvršenja, cue lista sažima sve odjele u redoslijed izvođenja, izvještaj s probe i predstave ide u knjigu po datumu.

Što Ductura uzima: prompt knjigu obrane. Završni tekst s markerima u margini vezanim uz rečenicu, pitanje za razgovor kao cue, standby kao studentova priprema unaprijed, go kao trenutak u obrani. Cue lista procesa za profesora, svi ključni trenuci u redoslijedu s vremenom i trajanjem, kao playlist iz drugog kruga ali vezana uz tekst. Izvještaj poslije obrane ulazi u isti zapis po datumu, s akcijom za sljedeći rad.

Izvori: https://cueonelabs.com/learn/stage-management/prompt-book/ , https://cueonelabs.com/learn/stage-management/cue-sheet/

### 20.12 Glazba, MIDI piano roll i automation lane

Kako radi: nota je traka u vremenu, visina je okomita os, duljina je trajanje, boja je jačina, ispod je lane s jednom vrijednošću po noti ili kontinuiranom krivuljom kontrolera, quantize pomiče note na mrežu, svaka gesta je jedan korak poništavanja.

Što Ductura uzima: piano roll poglavlja, odlomak je traka, početak i trajanje nastanka, boja je vrsta događaja, lane ispod je broj citata ili revizija po odlomku. Poništavanje kao događaj, ne brisanje povijesti. Što ne uzima: quantize procesa. Ductura ne poravnava studentov ritam na mrežu očekivanog pisanja i ne ocjenjuje odstupanje od mreže.

Izvori: https://beatkitchen.io/guides/logic/14-midi-editing/ , https://www.soundonsound.com/techniques/studio-one-music-editor-tricks?amp

### 20.13 Prostorno vremenska kocka i rezanje kocke

Kako radi: dvije osi prostora i jedna vremena, putanja objekta je crta kroz kocku, rez u trenutku daje kartu tog trenutka, rez na mjestu daje vremenski niz tog mjesta, grupiranje putanja smanjuje nered, preoblikovanje vremena uspoređuje putanje različite duljine.

Što Ductura uzima: kocku rada bez 3D prikaza na mobitelu. Rez u trenutku je stanje cijelog rada taj dan, rez na poglavlju je povijest tog poglavlja, putanja odlomka kroz poglavlja kad se premješta. Grupiranje sesija po fazi umjesto svih sesija odjednom. Preoblikovanje vremena samo za usporedbu dva rada istog studenta kroz semestar, nikad za rangiranje razreda.

Izvori: https://ar5iv.labs.arxiv.org/html/2308.12628 , https://doc.esri.com/en/arcgis-pro/latest/tool-reference/space-time-pattern-mining/visualizing-cube-data.html

### 20.14 Forenzika, super timeline i korelacija izvora

Kako radi: super timeline spaja sve vremenske oznake iz mnogo izvora u jedan sortirani popis, vrijednost je u filtriranju koje se može objasniti, sidro je poznati trenutak, prozor oko sidra širi se po potrebi, isti trenutak iz tri neovisna izvora jači je dokaz od jednog, faze priče bez dokaza označavaju se nepoznato, vremenska zona i pomak svakog izvora dokumentiraju se.

Što Ductura uzima: super timeline rada iz kanala teksta, citata, komentara, deklaracije i pristupa, s filterom koji profesor može objasniti studentu u jednoj rečenici. Sidro predaje i prozor prije i poslije znaka. Potkrepa iz više kanala: veliki blok plus izostanak revizije plus deklaracija bez tog odlomka jači je razlog za razgovor od bilo kojeg samog, i prikaz to kaže kao potkrepu, ne kao zbroj krivnje. Označavanje i tagiranje trenutaka za razgovor, student vidi iste oznake.

Izvori: https://tutorialscenter.com/digital-forensics/super-timelines-and-correlation , https://www.skyvanguard.com.py/en/courses/incident-response-dfir/11-timeline-analysis

## 21. Nove jedinstvene funkcije, nastavak popisa od 89

89. Uzročna veza događaja. Komentar, citat i deklaracija djeluju tek kad postoji uzročni put do odlomka, istodobne izmjene u grupi nisu sukob. Faza 4.
90. Dvije osi istine i znanja. Pravilo i deklaracija čitaju se po vremenu pisanja i po znanju sustava tada, retroaktivno pravilo ne vrijedi. Faza 4.
91. Dope sheet procesa i onion skin odlomka. Red po poglavlju, dijamant po prekretnici, prethodna i sljedeća verzija blijedo uz trenutnu. Faza 2 i 3.
92. Overlay sesija po poglavlju i math channel s formulom. Izvedeni pokazatelj imenovan, formula vidljiva, usporedba studenta sa samim sobom. Faza 5.
93. Kršenje pravila kao najkraći trag. Protuprimjer s koracima, lažni protuprimjer ispravlja pravilo, ne kažnjava studenta. Faza 4.
94. Karta predanog rada. Svako mjesto predane datoteke veže se uz nastanak, karta vrijedi samo uz otisak te datoteke. Faza 5.
95. Put čitanja procesa bez praćenja tijela. Ključni trenuci i povratci kao priča, pogled i kamera izričito se ne bilježe. Faza 2.
96. Zaključana predaja i ispravak novim upisom. Zatvoreno razdoblje, poništavajući upis s razlogom, dvostruka predaja ne duplicira. Faza 5.
97. Status prijedloga u radu. Predloženo, prihvaćeno, odbijeno, povučeno, ugrađeno, za AI prijedlog, komentar i reviziju. Faza 4.
98. Dva zapisa, revizija i podrijetlo. Pristup s ishodom odvojeno od nastanka verzije, neslaganje zapisa je nalaz sustava. Faza 4 i 5.
99. Prompt knjiga obrane. Markeri u margini završnog teksta, pitanje kao cue, priprema kao standby, izvještaj poslije obrane u istom zapisu. Faza 5.
100. Piano roll poglavlja bez quantizea. Odlomak kao traka nastanka, lane citata i revizija, ritam se ne poravnava na očekivanu mrežu. Faza 2.
101. Rez kocke rada. Stanje cijelog rada taj dan i povijest jednog poglavlja kao dva reza istog loga. Faza 2.
102. Super timeline s objašnjivim filterom. Sidro, prozor, potkrepa iz više kanala imenovana kao potkrepa, ne zbroj krivnje. Faza 4.
103. Hibridni sat offline rada. Zidno vrijeme za čitanje, logički brojač za red, dva uređaja bez lažnog totalnog reda. Faza 1.
104. Svojstva sustava kao testovi izdanja. Paritet pogleda, replay jednak predanom tekstu, znak samo iz slijeda, provjera na svakom izdanju. Faza 1 do 6.

## 22. Što je šestim krugom zatvoreno i što ostaje

Zatvoreno: uzročnost, dvije vremenske osi, animacija, telemetrija, formalna provjera, source map, granica tijela, računovodstvo, zakonodavstvo, FHIR, kazalište, glazba, prostorno vrijeme i forenzički super timeline. Mapa je sada prikaz, tehnika, sadržaj, vjerodostojnost, standardi, regulacija, prava osobe, pristupačnost, arhiva, studentova imovina, anotacija, mjerenje kvalitete sustava, uzročnost i dvije osi znanja.

Poštena granica: šest krugova, 104 funkcije. Ovaj krug je dao prave nove obrasce, uzročnu vezu, bitemporalno čitanje i zaključanu predaju, ali svaki sljedeći krug sve više daje novi rječnik za isti zaključak. Vrijednost sedmog kruga manja je od vrijednosti gradnje dope sheeta, karte predanog rada i prompt knjige obrane u pilotu. Ostaje odluka Daniela da se istraživanje zatvori, a funkcije 89 do 104 uđu u plan gradnje po fazama.

## 23. Proširenje istraživanja, sedmi krug 2026-12-24

Daniel je tražio sedmi krug. Sedmi krug pokriva kategorije kojih u prvih šest nije bilo: istraživanje procesa pisanja keystroke loggingom, process mining, genetičku kritiku rukopisa, CAD stablo značajki, GeoGebra protokol konstrukcije, otvoreni model učenika, selektivno poništavanje i grananje povijesti, procesne podatke procjene znanja, metrologiju i proračun nesigurnosti, zamor alarmima, W3C PROV model podrijetla, analizu preživljavanja, tail sampling zadržavanja loga, životni ciklus znanstvene verzije i analizu konkurentnih objašnjenja. Zaključak se ne mijenja. Novo je da Ductura dobiva znanstvenu disciplinu samog pisanja kao predmeta, mjerni jezik nesigurnosti za svaki pokazatelj i postupak razgovora koji aktivno traži pošteno objašnjenje znaka, a ne samo prikaz znaka.

### 23.1 Istraživanje procesa pisanja, Inputlog i S-notacija

Kako radi: Inputlog bilježi tipkovnicu, miš i govor s vremenom u milisekundama i rekonstruira sesiju pisanja. Analiza ima opći i linearni log, S-notaciju u kojoj su umetanja, brisanja i pauze numerirani redom nastanka, sažetak procesa i proizvoda, analizu pauza po trajanju, mjestu i P-burstovima, analizu revizija i izvora te process graph koji u svakom trenutku pokazuje proizvodnju teksta, kretanje po tekstu, stanje proizvoda i interakciju s izvorom. Play modul pušta sesiju po vremenu ili po reviziji. Istraživanja povezuju mjesto pauze s podprocesom, pauza unutar i prije riječi češće uz formulaciju, pauza na početku rečenice i odlomka uz planiranje, revizija ima kraće i češće pauze. To je vjerojatnosna veza u istraživačkom uzorku, ne čitanje misli pojedinca.

Što Ductura uzima: S-notaciju kao tekstualni, ispisljiv i pristupačan zapis procesa uz vizualni replay, process graph s četiri kanala, tekst, kretanje, proizvod i izvor, i omjer procesa i proizvoda kao opis, na primjer koliko je teksta napisano prema koliko je ostalo. Pauza se prikazuje po mjestu u tekstu, ne samo po trajanju, i uvijek s oznakom da je tumačenje podprocesa zaključeno, ne opaženo, što spaja vrstu tvrdnje iz drugog kruga. Što izričito ne uzima: bilježenje svakog pritiska tipke i miša kao zadano stanje za fakultet. Istraživačka granularnost traži pristanak i istraživačku svrhu, Ductura za nastavu bilježi događaje rada, a finija granularnost je zasebna, izričito uključena mogućnost s rokom brisanja.

Izvori: https://www.inputlog.net/overview/ , https://www.researchgate.net/publication/395006686_From_pauses_to_processes_Automating_the_classification_of_L2_writing_processes_from_keystroke_logs

### 23.2 Process mining, otkrivanje, usklađenost i varijante

Kako radi: event log ima slučaj, aktivnost i vrijeme. Otkrivanje iz loga gradi model stvarnog toka, directly-follows graph spaja aktivnosti koje neposredno slijede jedna drugu s težinom učestalosti ili vremena. Varijanta je skup slučajeva s istim slijedom aktivnosti. Provjera usklađenosti uspoređuje trag s modelom ili pravilom i locira gdje odstupa, replay i alignment pokazuju razliku korak po korak. Object-centric event log veže događaj uz više objekata odjednom, pa se odnos ne gubi svođenjem na jedan slučaj. DFG ima zamku, spajanjem rubova može se proći put kojim nijedan slučaj nije prošao.

Što Ductura uzima: varijante procesa rada za fakultet u agregatu, na primjer izvor pa pisanje pa revizija nasuprot pisanje pa izvor na kraju, bez imena studenta i bez rangiranja, za poboljšanje zadatka i nastave. Za pojedini rad alignment traga i očekivanog tijeka kolegija pokazuje gdje se tijek razlikuje, kao pitanje za razgovor, ne kao odstupanje od norme. Object-centric veza događaja uz rad, odlomak, izvor, komentar i deklaraciju odjednom, što jača super timeline. Što ne uzima: fitness postotak usklađenosti studenta i otkrivanje norme iz većine. Najčešća varijanta nije ispravna varijanta.

Izvori: https://www.vdaalst.com/publications/p969.pdf , https://openskills.info/it/process-mining

### 23.3 Genetička kritika, avant-texte i dosje nastanka

Kako radi: genetička kritika proučava rukopise i nacrte kao proces, ne samo završni tekst. Avant-texte je sav pisani materijal prije uspostavljenog djela, bilješke, planovi, nacrti i ispravci, organiziran kritičkim radom u dosje. Mikroanaliza prati nastanak kratkog fragmenta, makroanaliza cijeli korpus dokumentacije i velike faze. Nacrt je karika u lancu transformacija od projekta djela do konačnog teksta, a brisanja i precrtavanja su dokaz, ne otpad.

Što Ductura uzima: dosje nastanka rada kao imenovanu cjelinu, zadatak, plan, bilješke u aplikaciji, izvori, nacrti, komentari i predana verzija, s mikro pogledom na jedan odlomak i makro pogledom na cijeli rad. Obrisani tekst u replayu ima status genetičkog dokumenta, student ga može pokazati kao dokaz razvoja argumenta, a profesor ga čita kao razvoj, ne kao sumnju. Tipologija nacrta po funkciji, plan, istraživanje, pisanje, revizija, završna obrada, student je može potvrditi ili ispraviti. Što ne uzima: psihološko tumačenje nesvjesnog iz brisanja. Ductura opisuje transformaciju teksta, ne dijagnosticira autora.

Izvori: https://scholarworks.iu.edu/journals/index.php/textual/article/download/19525/28917 , http://www.pierre-marc-debiasi.com/textes_pdf/2019.pdf

### 23.4 CAD stablo značajki, namjera, potiskivanje i regeneracija

Kako radi: parametarski CAD ne sprema samo konačni oblik nego slijed značajki, skica, ograničenja, dimenzija i operacija. Stablo značajki je recept, promjena ranog koraka i replay recepta regenerira kasniju geometriju. Namjera dizajna je odnos koji mora ostati, rupa u sredini ploče, a ne fiksna koordinata. Značajka se može potisnuti i vratiti, model se može vratiti na raniju točku, a regeneracija može pasti kad referenca nestane, što je pogreška modela s mjestom i uzrokom.

Što Ductura uzima: tehnički rad kao stablo značajki, skica, dimenzija, formula, crtež i tablica kao koraci s ovisnostima, potiskivanje koraka za usporedbu bez brisanja i regeneracija prikaza kad se parametar promijeni, s vidljivim padom regeneracije kao pitanjem, ne kao ocjenom. Namjera tehničkog elementa kao polje, što mora ostati kad se broj promijeni, student je zapisuje, profesor je vidi u obrani. Uvezeni crtež bez stabla označava se kao oblik bez recepta, granica dokaza, što spaja uvezeni rad iz trećeg kruga. Što ne uzima: ocjenu kvalitete namjere iz duljine stabla.

Izvori: https://axiomsim.normetry.com/wiki/en/a/understanding-feature-history-tree-parametric-cad , https://cadagen.com/en/blog/parametric-cad-explained

### 23.5 GeoGebra protokol konstrukcije i drag test

Kako radi: konstrukcija ima slobodne objekte koje je korisnik postavio i zavisne objekte izračunate iz drugih, redoslijed zapisa je redoslijed koraka, protokol konstrukcije prikazuje korake i pušta ih jedan po jedan ili automatski s intervalom, a graf ovisnosti preračunava zavisne objekte kad se slobodni pomakne. Drag test provjerava konstrukciju pomicanjem slobodnih točaka, ispravna konstrukcija zadržava odnos, nacrtana slika se raspada.

Što Ductura uzima: protokol konstrukcije za formulu, crtež i izračun u tehničkom radu, korak po korak replay s ovisnostima i drag test kao provjeru razumijevanja u obrani, promijeni ulaz i pokaži što se događa s rezultatom, student to radi uživo iz vlastitog rada. Slobodni i zavisni elementi rada imenuju se odvojeno, pretpostavka je slobodna, zaključak je zavisan, pa profesor vidi što nosi što. Što ne uzima: drag test kao automatsku presudu točnosti cijelog rada. Test provjerava jedan odnos koji je student izgradio.

Izvori: https://www.linux.com/news/learn-and-teach-geometry-and-algebra-geogebra/ , https://www.geogebra.org/m/bdwU1AKA

### 23.6 Otvoreni model učenika, pregledljiv, pregovarački, urediv

Kako radi: otvoreni model učenika čini sustavov prikaz učenika vidljivim učeniku. Kontinuum ide od pregledljivog, student vidi, preko pregovaračkog, student osporava i kalibrira, i uredivog, student postavlja ciljeve, do prilagodljivog koji nudi potporu. Pregovarački modeli potiču aktivnu kalibraciju i dijalošku povratnu informaciju, model je posrednik metakognicije, ne samo analitička ploča.

Što Ductura uzima: procesni model studenta kao otvoren i pregovarački. Student vidi svaku tvrdnju sažetka, fazu, znak, tempo i deklaraciju, može je osporiti, dodati kontekst i postaviti cilj za sljedeći rad, a osporavanje ostaje u zapisu uz tvrdnju, što jača pravo na neslaganje iz trećeg kruga. Profesor vidi tvrdnju i studentov odgovor zajedno, nikad tvrdnju samu. Što ne uzima: skriveni model učenika koji utječe na ocjenu, preporuku ili red pregleda bez studentova uvida. Ako model postoji, student ga vidi.

Izvori: https://www.frontiersin.org/journals/education/articles/10.3389/feduc.2025.1760183/full , https://ceur-ws.org/Vol-1596/intro1.pdf

### 23.7 Selektivno poništavanje i grananje povijesti

Kako radi: linearno poništavanje vraća samo zadnji korak i nova izmjena baca granu poništenih koraka. Selektivno poništavanje bira bilo koji učinjeni događaj, grananje povijesti čuva alternativne scenarije kao stablo, stanje se rekonstruira replayem puta do čvora, a selektivno ponavljanje podskupa akcija iz ranijeg stanja stvara novo stanje. Povijest istraživanja tretira se kao skup podataka sam po sebi, jer istraživanje nije monotono napredovanje nego vraćanje i revizija cilja.

Što Ductura uzima: granu rada bez gubitka, student isprobava drugi argument ili strukturu kao granu, uspoređuje grane i spaja odabrano, a odbačena grana ostaje u dosjeu kao dokaz istraživanja, ne kao nered. Selektivno vraćanje jednog odlomka ili citata bez poništavanja kasnijeg rada. Replay puta do čvora kao tehnička osnova snimki. Što ne uzima: obvezu studenta da objasni svaku odbačenu granu. Grana je studentov radni prostor, u predani dosje ulazi što student odabere i što pravilo kolegija traži.

Izvori: http://www.cs.cmu.edu/~sage/papers/KBS/KBS.pdf , https://www.mdpi.com/2220-9964/4/2/493

### 23.8 Procesni podaci procjene znanja i valjanost praga

Kako radi: računalna procjena bilježi vrijeme odgovora i slijed događaja. Brzo pogađanje u procjeni s malim posljedicama otkriva se pragom vremena po zadatku, prag se postavlja normativno ili iz podataka, a metoda mijenja koliko se odgovora označi. Slijed događaja u konačnom automatu razlikuje brzo pogađanje, brzo preskakanje i slučajni klik po onome što slijedi. Cilj je valjanost rezultata, ne kažnjavanje, a ulog procjene mijenja tumačenje istog ponašanja.

Što Ductura uzima: prag znaka uvijek s kontekstom uloga, vrste zadatka i posljedice, prag za seminarski nije prag za doktorski, i metodu postavljanja praga zapisanu uz znak. Slijed poslije događaja kao dio znaka, veliki blok pa revizija i citat nije isti slijed kao veliki blok pa predaja. Valjanost kao pitanje znaka, što ovaj znak čini tumačenju rada, a ne je li student kriv. Što ne uzima: normativni prag iz tuđeg uzorka kao pravilo za hrvatski fakultet i oznaku neangažiranosti studenta.

Izvori: https://www.frontiersin.org/journals/education/articles/10.3389/feduc.2023.1127644/pdf , https://www.researchgate.net/profile/Joseph-Rios-2/publication/301278785_A_New_Procedure_for_Detection_of_Students'_Rapid_Guessing_Responses_Using_Response_Time/links/5f048d7492851c52d61df683/A-New-Procedure-for-Detection-of-Students-Rapid-Guessing-Responses-Using-Response_Time.pdf

### 23.9 Metrologija, proračun nesigurnosti i pravilo odlučivanja

Kako radi: rezultat mjerenja je vrijednost i interval, ne jedan broj. Proračun nesigurnosti imenuje ulaze, svaki sa standardnom nesigurnošću i koeficijentom osjetljivosti, kombinira ih u složenu nesigurnost i proširuje faktorom pokrivanja. Sljedivost je neprekinuti dokumentirani lanac kalibracija do reference, svaka karika dodaje nesigurnost, oznaka sljedivosti kvantificira nesigurnost, ne uklanja je. Izjava o sukladnosti traži pravilo odlučivanja i zaštitni pojas kad je vrijednost blizu granice.

Što Ductura uzima: svaki procesni pokazatelj s proračunom nesigurnosti u ljudskom jeziku, što ulazi u broj, što nedostaje, koliko se broj pomiče ako se pretpostavka promijeni. Znak blizu praga ulazi u zaštitni pojas i prikazuje se kao graničan, razgovor prvo, bez oznake znaka dok se ne razjasni. Lanac sljedivosti pokazatelja od događaja do sažetka, svaka karika imenovana, što jača link tvrdnje na trenutak. Kalibracija praga u pilotu kao dokumentirana karika s datumom i uzorkom. Što ne uzima: lažnu preciznost, pokazatelj na dvije decimale iz grubog loga.

Izvori: https://defianceinternational.io/education/measurement-uncertainty , https://calculator-toolbox.com/apps/learn/ee-measurements/calibration-traceability/

### 23.10 Zamor alarmima i kriterij detekcije signala

Kako radi: teorija detekcije signala ima pogodak, promašaj, lažni alarm i točno odbijanje, kriterij je koliko dokaza operater traži prije nego kaže da signal postoji. Previše alarma od kojih većina ne traži intervenciju stvara zamor alarmima, ljudi nauče stopu lažnih alarma i odgovaraju otprilike tom stopom. Lijek je da svaki alarm bude akcijski, s kontekstom za odluku, ili se podešava, zbraja i briše.

Što Ductura uzima: proračun znakova po profesoru i kolegiju, znak koji ne traži razgovor ne prikazuje se kao znak, znakovi se zbrajaju u jedan razgovor po radu, a stopa znakova zatvorenih poštenim objašnjenjem mjeri se i objavljuje fakultetu kao kvaliteta sustava. Kriterij znaka postavlja se svjesno, cijena lažnog znaka za studenta ulazi u prag, ne samo cijena promašaja za fakultet. Što ne uzima: crvenu oznaku za svaki događaj i brojač znakova kao rangiranje studenata ili profesora.

Izvori: https://www.chathonu.com/learn/topic-psychology-human-factors.html , https://seekanddeploy.io/news/alert-fatigue-is-a-design-problem

### 23.11 W3C PROV, entitet, aktivnost, agent i izvođenje

Kako radi: PROV je W3C model podrijetla. Entitet je stvar s fiksnim aspektima, aktivnost se zbiva u vremenu i djeluje na entitete, agent nosi odgovornost. Odnosi su wasGeneratedBy, used, wasDerivedFrom, wasAttributedTo, wasAssociatedWith, actedOnBehalfOf i wasInformedBy. Izvođenje ima vrste, revizija, citat i primarni izvor. Plan uz aktivnost kaže po kojem je planu agent djelovao, bundle je imenovani skup tvrdnji podrijetla.

Što Ductura uzima: PROV kao izvozni rječnik dosjea, odlomak je entitet, sesija aktivnost, student, mentor i AI alat agenti s ulogom, citat je wasQuotedFrom, revizija wasRevisionOf, deklaracija je plan aktivnosti, AI alat actedOnBehalfOf studenta samo unutar deklarirane razine kolegija. Bundle po predaji nosi tvrdnje i potpis. To daje interoperabilnost s istraživačkim sustavima bez izmišljanja vlastitog formata. Što ne uzima: pripisivanje odgovornosti agentu bez aktivnosti. Atribucija bez traga aktivnosti je tvrdnja, ne dokaz.

Izvori: https://prov.readthedocs.io/en/3.2.3/explanation/prov-dm.html , https://www.w3.org/TR/2012/WD-prov-dm-20120503/

### 23.12 Analiza preživljavanja, cenzuriranje i život teksta

Kako radi: analiza preživljavanja prati vrijeme do događaja kad dio subjekata događaj nije doživio do kraja praćenja. Cenzurirano opažanje zna se da je preživjelo barem do tog trenutka i ulazi u skup rizika do tada, brisanje cenzuriranih pristranjuje rezultat. Kaplan-Meier krivulja pada samo na događajima, hazard je trenutna stopa među onima koji su još u riziku, rep krivulje s malo subjekata nepouzdan je i traži tablicu broja u riziku.

Što Ductura uzima: život teksta, koliko napisanog teksta preživi do predaje, po poglavlju i fazi, s cenzuriranjem za tekst napisan pred predaju koji nije imao priliku biti revidiran. Medijan života odlomka kao opis razvoja, ne kao ocjena. Tablica broja odlomaka u riziku uz svaku krivulju da se rep ne čita kao istina. Za fakultet u agregatu, gdje u semestru tekst najviše umire, zadatak se može popraviti. Što ne uzima: hazard studenta i usporedbu preživljavanja među studentima kao ljestvicu.

Izvori: https://scisim.org/sims/statistics/43_survival_analysis , https://statharboranalytics.com/books/applied-statistics/chapter-22

### 23.13 Tail sampling, politika zadržavanja i pristranost zadržanog

Kako radi: head sampling odlučuje na početku traga, prije ishoda, i baca greške istom stopom kao dosadan promet. Tail sampling čeka završetak traga, pa zadržava sve greške, spore i kritične tragove i mali postotak zdravog ostatka kao osnovu za usporedbu. Cijena je međuspremnik i afinitet traga. Zadržani tragovi više ne mogu odgovoriti koliko, greške su namjerno prezastupljene, stope ostaju posao metrika.

Što Ductura uzima: politiku granularnosti i zadržavanja loga po događaju, markeri, deklaracije, komentari i predaja zadržavaju se cijeli rok, rutinski događaji sažimaju se u agregat sesije, a uzorak sesija u pilotu zadržava se finije uz pristanak za kalibraciju. Politika je zapisana i student je vidi prije pisanja. Upozorenje o pristranosti zadržanog ugrađeno je u svaki agregat, zadržano nije reprezentativno. Što ne uzima: tiho bacanje događaja koji bi studenta oslobodili znaka. Zadržavanje ne smije brisati dokaz u korist studenta.

Izvori: https://dzone.com:443/articles/tail-based-opentelemetry-collector-sampling , https://itplaybook.org/courses/observability-deep-dive/chapter008/trace-sampling.html

### 23.14 Životni ciklus znanstvene verzije i status koji putuje

Kako radi: NISO faze članka idu od autorovog originala, rukopisa u recenziji, prihvaćenog rukopisa i korekture do verzije zapisa, ispravljene i poboljšane verzije zapisa. Status se mijenja poslije objave, ispravak, izraz zabrinutosti i povlačenje, a preuzeti PDF status ne pokazuje. Crossmark metadata veže obavijest o ažuriranju uz DOI, pa čitatelj stare kopije vidi trenutni status, strojevi čitaju metapodatke i bez gumba.

Što Ductura uzima: imenovane faze studentskog rada, prijedlog teme, nacrt, rad u recenziji mentora, prihvaćena verzija, predana verzija zapisa, ispravljena verzija poslije obrane, svaka sa statusom koji putuje s izvozom. Stara kopija rada nosi provjeru statusa, ispravak i povlačenje predaje vidljivi su i na kopiji izvan sustava, bez otkrivanja sadržaja. Recenzija mentora veže se uz točnu verziju koju je mentor vidio. Što ne uzima: javni status studentskog rada. Status putuje samo ovlaštenom čitatelju po ugovoru.

Izvori: https://belmontpeptides.ca/guides/preprints-peer-review-and-retractions , https://jcfcorp.com/media/article/trust-should-be-designed-into-scholarly-publishing

### 23.15 Analiza konkurentnih objašnjenja i ključne pretpostavke

Kako radi: analiza konkurentnih objašnjenja nabraja sva razumna objašnjenja, gradi matricu dokaza i objašnjenja, svaki dokaz ocjenjuje kao sukladan, nesukladan ili neutralan za svako objašnjenje, uklanja dokaz koji pristaje svima jer ne razlučuje, i traži objašnjenje s najmanje nesukladnosti, ne s najviše potpore. Provjera ključnih pretpostavki imenuje pretpostavke, potporu i posljedicu ako su krive. Izlaz kaže koji bi novi dokaz najviše razlučio.

Što Ductura uzima: matricu objašnjenja znaka kao obvezni korak prije razgovora, pošteno objašnjenje, uvoz vlastitog nacrta, rad iz bilješki, deklarirana AI razina, tehnička pogreška sustava i nedopušteno pisanje stoje u istim stupcima, dokaz se ocjenjuje za svaki, a pitanje za obranu bira se po tome što razlučuje objašnjenja. Ključne pretpostavke znaka ispisane su uz znak. Matrica se ne zbraja u bodove. Student vidi matricu i može dodati objašnjenje. Što ne uzima: zaključak matrice kao presudu. Matrica priprema razgovor, odluku donosi čovjek po pravilniku fakulteta.

Izvori: https://permanent.access.gpo.gov/lps19742/www.cia.gov/csi/books/19104/art11.html , https://staging2.analyst1.com/cyberpedia/intelligence-analysis-methods/

## 24. Nove jedinstvene funkcije, nastavak popisa od 105

105. S-notacija procesa i process graph. Tekstualni numerirani zapis umetanja, brisanja i pauza uz replay, četiri kanala tekst, kretanje, proizvod i izvor, pauza po mjestu s oznakom zaključenog tumačenja. Faza 2 i 3.
106. Varijante procesa bez norme. Agregatne varijante tijeka za poboljšanje zadatka, alignment pojedinog rada kao pitanje, najčešće nije ispravno. Faza 5.
107. Dosje nastanka rada. Avant-texte studentskog rada, mikro odlomak i makro cijeli rad, obrisano kao genetički dokument razvoja. Faza 2.
108. Stablo značajki tehničkog rada. Koraci s ovisnostima, potiskivanje, regeneracija i namjera elementa, uvezeni oblik bez recepta označen. Faza 4 i 5.
109. Protokol konstrukcije i drag test. Slobodni i zavisni elementi, replay koraka, promjena ulaza u obrani kao provjera odnosa. Faza 5.
110. Pregovarački model procesa studenta. Svaka tvrdnja sažetka osporiva, kontekst i cilj studenta uz tvrdnju, profesor nikad ne vidi tvrdnju samu. Faza 2.
111. Grana rada bez gubitka. Alternativni argument kao grana, usporedba i spajanje, odbačena grana u dosjeu po studentovu odabiru. Faza 3 i 4.
112. Prag znaka s kontekstom uloga. Vrsta zadatka, posljedica i metoda praga uz znak, slijed poslije događaja dio je znaka. Faza 4.
113. Proračun nesigurnosti pokazatelja i zaštitni pojas. Ulazi, osjetljivost i granično područje u ljudskom jeziku, bez lažne preciznosti. Faza 4.
114. Proračun znakova i stopa poštenog zatvaranja. Akcijski znakovi, jedan razgovor po radu, kvaliteta znakova objavljena fakultetu. Faza 4 i 5.
115. PROV izvoz dosjea. Entitet, aktivnost, agent, citat, revizija, plan deklaracije i bundle predaje u W3C rječniku. Faza 5.
116. Život teksta s cenzuriranjem. Preživljavanje napisanog do predaje po poglavlju, tablica u riziku, bez ljestvice studenata. Faza 5.
117. Politika zadržavanja s upozorenjem o pristranosti. Markeri cijeli rok, rutina u agregat, zadržano nije reprezentativno, dokaz u korist studenta ne briše se. Faza 1 i 4.
118. Faze rada i status koji putuje s kopijom. Verzija zapisa predaje, ispravak vidljiv na staroj kopiji ovlaštenom čitatelju, recenzija vezana uz verziju. Faza 5.
119. Matrica konkurentnih objašnjenja znaka. Poštena i nedopuštena objašnjenja u istim stupcima, pitanje obrane po razlučivosti, bez zbrajanja u bodove. Faza 4 i 5.
120. Ključne pretpostavke znaka ispisane. Pretpostavka, potpora i posljedica ako je kriva, uz svaki znak i u prompt knjizi obrane. Faza 4.

## 25. Što je sedmim krugom zatvoreno i što ostaje

Zatvoreno: znanost procesa pisanja, process mining, genetička kritika, CAD i GeoGebra tehnički replay, otvoreni model učenika, grananje povijesti, procesni podaci procjene, metrologija nesigurnosti, zamor alarmima, W3C PROV, preživljavanje teksta, politika zadržavanja, životni ciklus verzije i konkurentna objašnjenja. Mapa je sada prikaz, tehnika, sadržaj, vjerodostojnost, standardi, regulacija, prava osobe, pristupačnost, arhiva, studentova imovina, anotacija, mjerenje kvalitete sustava, uzročnost, dvije osi znanja, znanost pisanja, mjerna nesigurnost i postupak poštenog razgovora.

Poštena granica: sedam krugova, 120 funkcija. Ovaj krug je dao prave nove obrasce, S-notaciju, pregovarački model, proračun nesigurnosti i matricu objašnjenja, ali svaki sljedeći krug sve više daje novi rječnik za isti zaključak. Vrijednost osmog kruga manja je od vrijednosti gradnje S-notacije, matrice objašnjenja i zaštitnog pojasa praga u pilotu. Ostaje odluka Daniela da se istraživanje zatvori, a funkcije 105 do 120 uđu u plan gradnje po fazama.

## 26. Proširenje istraživanja, osmi krug 2026-12-24

Daniel je tražio i osmi krug. Ovaj krug namjerno izbjegava područja iz prvih sedam i uzima postupke odlučivanja pod nesigurnošću: forenzičko upravljanje kontekstom, VAR prag intervencije, registrirani plan rada, statistička kontrola procesa, status izvora nakon citiranja, taksonomija revizije, uloge doprinosa, kvalitativni audit trag, istraga rezultata izvan specifikacije, suzdržavanje sustava, replikacija loga, kasni događaji, muzejsko podrijetlo, drugo ocjenjivanje, razgovor bez optužbe, izjava o neprimjenjivosti znaka, dokazni standard, tok pregleda i konzervacija. Zaključak se opet ne mijenja, ali se mijenja postupak: Ductura ne smije samo pokazati log, mora urediti redoslijed viđenja, prag intervencije, razlog zatvaranja znaka i pravo na odgovor.

### 26.1 Linearno sekvencijalno otkrivanje konteksta, LSU

Kako radi: forenzički ispitivač prvo pregleda i zapiše trag bez referentnog materijala i bez priče o slučaju, pa tek onda redom prima kontekst, od najobjektivnijeg i najrelevantnijeg prema najpristranijem. Promjena početnog čitanja nakon konteksta mora se zapisati i obrazložiti, a jako siguran početni sud teže se mijenja bez drugog pregleda. Cilj nije čovjek bez konteksta nego vidljiva revizija mišljenja.

Što Ductura uzima: redoslijed otvaranja znaka. Profesor prvo vidi sam trenutak i okolni proces, zapiše kratko čitanje, tek onda otvara studentovo objašnjenje, deklaraciju, podudaranje i ranije znakove. Svako otkrivanje je događaj u logu pristupa, promjena zaključka traži razlog. Student vidi isti redoslijed i što je kada otvoreno. To je jače od pariteta pogleda iz prvog kruga: paritet kaže isto, LSU kaže i istim redom. Što ne uzima: skrivanje relevantnog konteksta zauvijek. Kontekst dolazi, ali kasnije i zapisano.

Izvori: https://escholarship.org/content/qt5xw0f0qw/qt5xw0f0qw_noSplash_a24e85f14e8441292286b6b1c7685910.pdf , https://www.koji.so/docs/linear-sequential-unmasking-research

### 26.2 VAR, prag intervencije i kategorije pregleda

Kako radi: video sudac ne traži savršenu odluku nego jasnu i očitu pogrešku ili ozbiljan propušten incident, samo u unaprijed određenim kategorijama. Izvorna odluka ostaje ako pregled jasno ne pokaže pogrešku. Činjenične odluke, položaj i linija, imaju drugi prag od subjektivnih, jačina kontakta. Konačnu odluku donosi sudac na terenu, sustav savjetuje.

Što Ductura uzima: prag intervencije znaka u dvije razine. Činjenica iz loga, blok umetnut, deklaracija nedostaje, citat ne postoji, smije se istaknuti odmah. Tumačenje, rad nastao bez razumijevanja, nikad ne istakne sustav, to je pitanje za razgovor. Kategorije znaka zatvorene su unaprijed pravilom kolegija, sustav ne izmišlja novu kategoriju usred semestra. Zadano stanje je bez znaka, teret je na znaku da pokaže razlog, ne na studentu da dokazuje nevinost. Što ne uzima: poništavanje ocjene iz replaya. Replay savjetuje, profesor odlučuje.

Izvori: https://www.sportsgoogly.com/how-var-works/ , https://tcsra.arbitersports.com/front/104768/Site/Whats-New/IFAB-CIRC-17-2019-2020-Clarifications

### 26.3 Registrirani izvještaji i plan rada prije pisanja

Kako radi: pitanje, metoda i plan analize recenziraju se prije istraživanja, prihvaćanje u načelu veže časopis uz objavu ako se protokol poštuje, odstupanja od protokola prijavljuju se i objašnjavaju, planirane i naknadne analize odvojene su.

Što Ductura uzima: plan rada kao prvi događaj, ne kao birokracija. Student na početku zapiše pitanje, strukturu, izvore i razinu AI, mentor može odobriti u načelu, promjena plana je normalan događaj s razlogom, završni prikaz odvaja što je planirano, što je promijenjeno i što je dodano naknadno. Time se naknadno racionaliziranje vidi bez optužbe, a dobar plan štiti studenta kad se smjer promijeni iz opravdanog razloga. Za seminarski plan je jedna rečenica, za diplomski cijela prijava teme, ista mehanika, druga dubina.

Izvor: https://www.nature.com/nature/for-authors/registered-reports?error=cookies_not_supported&code=1182de50-f836-4e82-ab6e-6a461a237936

### 26.4 Statistička kontrola procesa, uobičajeni i posebni uzrok

Kako radi: stabilan proces sam proizvodi varijaciju. Kontrolna karta odvaja uobičajene uzroke, šum sustava, od posebnog uzroka, promjene mehanizma. Reakcija na šum kao da je poseban uzrok zove se tampering i dokazano povećava varijaciju, Demingov pokus lijevka. Karta prije svega kaže kada ne djelovati.

Što Ductura uzima: jezik i pravilo za ritam pisanja. Pauze, naleti, pisanje zadnji dan i neujednačene sesije uobičajena su varijacija studentskog pisanja dok mjerenje u pilotu ne pokaže drukčije. Znak smije nastati samo na obrascu koji odstupa od izmjerenog uobičajenog, ne na osjećaju profesora. Agregat fakulteta čita se kao karta procesa nastave: ako svi dodaju citate zadnji dan, to je sustav, rok i uputa, ne tisuću sumnjivih studenata. Što ne uzima: kontrolne granice po studentu kao ocjenu. Granica vrijedi za pravilo znaka, ne za čovjeka.

Izvori: https://world-of-mathematics.com/people/deming/ , https://www.koji.so/docs/common-cause-special-cause-research-metrics

### 26.5 Crossmark, status izvora nakon citiranja

Kako radi: gumb uz članak pokazuje je li rad ispravljen, povučen ili ažuriran nakon objave, obavijest ima vlastiti DOI i veže se uz original, metapodaci idu kroz javni API, prisutnost gumba sama nije jamstvo da je sadržaj ažuran.

Što Ductura uzima: status izvora kroz vrijeme, ne samo u trenutku dodavanja citata iz prvog kruga. Izvor citiran u ožujku, povučen u svibnju, predaja u lipnju: prikaz pokazuje sva tri datuma i student ne može biti kriv za povlačenje nakon citiranja, ali mora reagirati ako je povlačenje bilo prije predaje i sustav ga je pokazao. Provjera statusa događaj je u logu, s izvorom provjere i datumom, bez tvrdnje da je baza potpuna. Za hrvatske izvore bez DOI-ja status je nepoznat i tako se piše.

Izvor: https://www.Crossref.org/pdfs/about-crossmark.pdf

### 26.6 Taksonomija revizije, površinska i značenjska promjena

Kako radi: Faigley i Witte dijele revizije na površinske, pravopis, interpunkcija, preformulacija bez promjene značenja, i značenjske, mikrostrukturne unutar odlomka i makrostrukturne koje mijenjaju sažetak cijelog rada. Operacije su iste, dodavanje, brisanje, zamjena, premještanje, dubina je različita. Iskusni pisci rade više značenjskih revizija, početnici uglavnom površinske.

Što Ductura uzima: vrstu revizije kao događaj, ne samo broj izmjena. Sažetak procesa razlikuje lekturu, preformulaciju, lokalnu promjenu značenja i promjenu argumenta ili strukture, pa profesor vidi je li revizija nakon komentara mentora bila kozmetička ili stvarna, a student vidi vlastiti razvoj pisanja. Klasifikacija je izvedena i označena kao zaključena, student je može ispraviti. Što ne uzima: bodovanje revizije. Više makro revizija nije automatski bolji rad.

Izvori: https://seandavi.github.io/scriptorium/concepts/knowledge/editing/revision-research/ , https://preview.aclanthology.org/fix-old-resolve/U15-1012.pdf

### 26.7 CRediT, uloge doprinosa umjesto postotka autorstva

Kako radi: četrnaest uloga, konceptualizacija, metodologija, istraživanje, analiza, pisanje izvornog nacrta, pregled i uređivanje, vizualizacija i druge, uz stupanj vodeći, jednak, podupirući. Taksonomija ne odlučuje tko je autor, daje zajednički jezik za razgovor o doprinosu.

Što Ductura uzima: grupni rad izražava se ulogama, ne postotkom doprinosa. Log predlaže uloge iz tragova, tko je pisao nacrt, tko je uređivao, tko je radio tablicu, tim potvrđuje ili ispravlja prije predaje, neslaganje ostaje vidljivo mentoru. Time se izbjegava lažna preciznost postotka i svađa oko broja, a razgovor ide na uloge. Za pojedinačni rad ista taksonomija opisuje pomoć: lektura, mentor, AI razina, svaka sa svojom ulogom u deklaraciji.

Izvori: https://publishingsupport.iopscience.iop.org/questions/credit/ , https://research.mit.edu/security-integrity-and-compliance/research-integrity/mits-guidelines-ethical-authorship-and-publication-practices/identifying-contributions

### 26.8 Kvalitativni audit trag, ovisnost i potvrdljivost

Kako radi: Lincoln i Guba traže trag kojim vanjski revizor može pratiti put od sirovih podataka do zaključka. Fizički trag dokumentira korake i odluke, intelektualni trag pokazuje kako se mišljenje mijenjalo i zašto, refleksivne bilješke čine utjecaj istraživača vidljivim umjesto da ga poriču. Trag se gradi tijekom rada, naknadno sastavljen trag prepoznaje se.

Što Ductura uzima: dva traga odvojeno. Fizički trag je log događaja, intelektualni trag su bilješka namjere, plan, objašnjenja i refleksija studenta. Prikaz procesa mora pokazati oba, inače profesor vidi klikove bez mišljenja. Za fakultet je to jezik koji već poznaje iz kvalitativne metodologije: ovisnost znači da se proces može pratiti, potvrdljivost da zaključak dolazi iz zapisa, ne iz pretpostavke o studentu. Oprez: refleksija je dobrovoljna i ne ocjenjuje se, prisilna ispovijed uništava vrijednost traga.

Izvori: https://www.jospt.org/doi/10.2519/jospt.2022.10487 , https://www.koji.so/docs/qualitative-research-audit-trail

### 26.9 Istraga rezultata izvan specifikacije, OOS

Kako radi: laboratorijski rezultat izvan specifikacije istražuje se u dvije faze. Prva faza traži dokaziv laboratorijski uzrok, pogrešku mjerenja. Rezultat se poništava samo uz dokumentiran konkretan uzrok, neočekivan rezultat nije uzrok, ponovno mjerenje dok ne prođe zabranjeno je, poništeni rezultat ostaje u zapisu. Bez laboratorijskog uzroka rezultat se smatra valjanim i istraga ide na proces.

Što Ductura uzima: postupak zatvaranja znaka u dvije faze. Prva faza provjerava sustav: je li znak nastao pogreškom bilježenja, uvoza, sinkronizacije ili pravila, uz konkretan dokaz. Tek ako sustav nije uzrok, druga faza je razgovor o procesu sa studentom. Znak se ne briše ponovnim pokretanjem provjere dok ne nestane, poništeni znak ostaje u logu s razlogom, student vidi obje faze. To štiti i fakultet, jer se znak ne može tiho ukloniti ni tiho zadržati.

Izvori: https://cmcfy.com/blog/oos-investigation-phase-1-checklist , https://www.arca.inc/glossary/out-of-specification-investigation

### 26.10 Suzdržavanje sustava i konformalni skupovi

Kako radi: klasifikator s opcijom odbijanja ne odgovara kad je nesiguran i prepušta čovjeku, omjer pokrivenosti i rizika bira se prema cijeni pogreške. Konformalna predikcija daje skup mogućih oznaka s jamstvom pokrivenosti uz pretpostavku razmjenjivosti, skup s više oznaka znači dvosmislenost, prazan skup novost. Jamstvo je marginalno, prosjek preko populacije, ne jamstvo za pojedini slučaj ni za svaku skupinu bez posebne kalibracije.

Što Ductura uzima: treće stanje sustava uz znak i bez znaka: nedovoljno evidencije. Kratak rad, uvezeni rad, rad s rupom u logu ne dobiva ni prolaz ni znak nego izričito suzdržavanje s razlogom. Kalibracija pravila znaka radi se na poštenim procesima pilota, pokrivenost i udio suzdržavanja objavljuju se fakultetu, provjera po skupinama, smjer, jezik, pristupačnost, obavezna je prije tvrdnje da pravilo radi jednako. Što ne uzima: vjerojatnost krivnje. Skup mogućih objašnjenja iz sedmog kruga ostaje skup, ne postotak.

Izvori: https://www.datasciencebase.com/supervised-ml/responsible-ml/uncertainty-and-abstention/ , https://vikasgoyal.github.io/agentic/patterns/math/conformal-prediction/

### 26.11 Raft, usklađivanje replika loga i potvrđeni upis

Kako radi: vođa dodaje upise, sljedbenici prihvaćaju samo ako se prethodni indeks i mandat podudaraju, svojstvo usklađenosti loga kaže da isti indeks i mandat znače identičan prefiks, potvrđen upis ne nestaje promjenom vođe, nepotvrđeni rep može se prepisati. Log nema rupa.

Što Ductura uzima: pravilo za offline pisanje i više uređaja. Svaki upis nosi prethodni indeks i otisak, poslužitelj prihvaća samo nastavak koji se nadovezuje, razilaženje ne prepisuje potvrđenu povijest nego postaje grana koju student vidi i spaja. Stanje spremanja iz trećeg kruga dobiva točna imena: zapisano na uređaju, potvrđeno na poslužitelju, u sukobu. Predaja zaključava potvrđeni prefiks, kasni upisi ne ulaze u predani rad. To je tehnički uvjet da log uopće bude dokaz.

Izvori: https://web.stanford.edu/~ouster/cs190-winter24/lectures/raft/ , https://www.engineerscodex.com/raft-understandable-consensus/

### 26.12 Vodeni žig toka, kasni događaji i bočni izlaz

Kako radi: obrada toka razlikuje vrijeme događaja i vrijeme dolaska, vodeni žig procjenjuje da stariji događaji više neće stići, dopuštena kasnost drži prozor otvorenim, prekasni događaji idu u bočni izlaz, ne u ništavilo, duplikati se uklanjaju po identifikatoru događaja, točno jednom učinak traži checkpoint i transakcijski izlaz zajedno.

Što Ductura uzima: kasni offline događaji ne nestaju i ne mijenjaju tiho sažetak. Događaj nastao prije predaje, stigao poslije, ulazi u bočni prikaz kasnih upisa s oba vremena, sažetak se ponovno izdaje kao nova verzija prikaza, stara ostaje. Duplikat slanja istog događaja ne broji se dvaput. Profesor vidi je li prikaz koji čita potpun do kojeg trenutka, kao vodeni žig procesa: evidencija potpuna do tog vremena, kasniji upisi mogu postojati.

Izvori: https://www.calm.rocks/resources/prepare-interview/system-design/concepts/stream-processing/ , https://www.schoolabe.com/interview-prep/system-design/explain-the-core-ideas-of-stream-processing-event-time-versus-processing-time-tu

### 26.13 Muzejsko podrijetlo i gramatika praznine

Kako radi: lanac vlasništva piše se kronološki, točka zarez znači izravan prijenos, točka znači prijenos nije izravan ili nije poznat, riječi vjerojatno i navodno označavaju nepotvrđeno, posrednik koji nije vlasnik piše se u zagradi, negativne pretrage, gdje se tražilo i nije našlo, dio su dosjea. Praznina ne znači krađu, potpun lanac ne jamči pravo.

Što Ductura uzima: gramatiku prikaza procesa. Izravan nastavak pisanja, praznina bez evidencije i uvezeni blok vizualno se razlikuju i u tekstualnoj priči, pomoćnik i alat označeni su kao posrednici, ne autori, nepotvrđeno se piše riječju, ne bojom samom. Dosje znaka bilježi i provjere koje nisu našle ništa: korpus provjeren, podudaranja nema, katalog provjeren, izvor postoji. Negativan nalaz je evidencija u korist studenta i ne smije nestati iz prikaza.

Izvori: http://registrapp.com/blog/how-to-document-provenance , https://arttattler.com/collecting/provenance-at-auction

### 26.14 Drugo ocjenjivanje, moderacija i kalibracija ocjenjivača

Kako radi: slijepo drugo ocjenjivanje ne vidi prvu ocjenu ni komentare, viđeno ih vidi, moderacija uzorkuje raspon, sve padove i granične radove, kalibracija prije ocjenjivanja usklađuje tim na primjerima, neslaganje iznad dogovorene tolerancije rješava razgovor ili treći ocjenjivač, razlozi se zapisuju.

Što Ductura uzima: postupak za sporni znak. Drugi profesor čita proces slijepo, bez zaključka prvog i bez imena studenta gdje je moguće, kalibracijski primjeri poštenih i spornih procesa usklađuju tim prije semestra, tolerancija neslaganja dogovara se unaprijed, treći glas rješava. Agregat neslaganja ocjenjivača mjeri kvalitetu pravila znaka, ne studente. To je fakultetu poznat postupak, Ductura ga samo nosi u log.

Izvori: https://info.lse.ac.uk/staff/divisions/Eden-Centre/Assessment-and-Feedback-Toolkit/Marking-and-moderation , https://www.deepmarking.com/guides/moderation-and-marker-consistency

### 26.15 PEACE, razgovor koji prikuplja, ne iznuđuje

Kako radi: priprema, uspostava odnosa i objašnjenje postupka, slobodan iskaz bez prekidanja, tek onda pojašnjenje i suočavanje s nedosljednošću, zatvaranje i evaluacija. Cilj je točan i pouzdan iskaz, ne priznanje, obmana o dokazima i pritisak zabranjeni su, nedosljednost je trag za istraživanje, ne poluga.

Što Ductura uzima: protokol usmene obrane i razgovora o znaku. Student prvo slobodno ispriča nastanak rada uz replay, profesor tek onda pita o ključnim trenucima i znaku, pitanja poznata unaprijed iz petog kruga ostaju, zapis razgovora student vidi i može ispraviti. Sustav ne predlaže pitanja zamke ni tvrdnje o dokazu koji ne postoji. Time obrana postaje provjera razumijevanja, što je jedini legitiman cilj.

Izvori: https://gateleyplc.com/insight/article/effective-interview-techniques-how-to-get-the-information-you-need/ , https://en.wikipedia.org/wiki/PEACE_method_of_interrogation

### 26.16 VEX, izjava da se znak ne primjenjuje, s obrazloženjem

Kako radi: skener prijavi ranjivost komponente, dobavljač strojno čitljivom izjavom kaže status za ovaj proizvod: nije pogođen, pogođen, ispravljeno, u istrazi. Status nije pogođen traži obrazloženje s zatvorenog popisa ili izjavu o učinku, izjava putuje s proizvodom i alati je mogu provjeriti, skrivanje nalaza bez obrazloženja nije dopušteno.

Što Ductura uzima: zatvaranje znaka kao izjavu s obrazloženjem s zatvorenog popisa: blok je vlastiti raniji tekst, blok je citat s izvorom, blok je deklariran po razini kolegija, pogreška bilježenja dokazana, objašnjeno u razgovoru, u istrazi. Svako zatvaranje nosi tko, kada, na temelju čega i link na trenutak, izjava putuje u izvoz procesa, budući čitatelj ne mora ponovno otvarati isti znak bez novog razloga. Status u istrazi ima rok, znak ne smije visjeti bez vlasnika.

Izvori: https://craci.com/vex , https://devguard.org/blog/vex-vulnerability-management-cra

### 26.17 Dokazni standard, korelacija i sukob evidencije

Kako radi: genealogijski dokazni standard traži razumno iscrpnu pretragu, točne citate izvora, analizu i korelaciju, rješavanje sukoba evidencije i obrazložen pisani zaključak. Izvor, informacija i evidencija ocjenjuju se odvojeno, negativna evidencija je odsutnost tamo gdje se prisutnost očekuje, zaključak ne traži apsolutnu sigurnost nego poštenu potporu svega što se razumno moglo naći.

Što Ductura uzima: standard za zaključak o znaku koji fakultet može braniti. Prije zaključka provjereni su log, deklaracija, citati, podudaranje i studentovo objašnjenje, sukob među njima objašnjen je, ne preskočen, zaključak je pisan i pokazuje na trenutke. Odsutnost revizije negativna je evidencija samo ako se revizija u tom kontekstu očekuje, što se mora reći. Standard štiti studenta od zaključka iz jednog traga i fakultet od zaključka koji padne na žalbi.

Izvori: https://lineagelibrary.com/learn/genealogical-proof-standard/ , https://www.ancestoros.com/guides/genealogical-proof-standard

### 26.18 PRISMA tok, brojevi koji se moraju slagati

Kako radi: sustavni pregled prikazuje tok zapisa od identifikacije do uključenja, svaki broj je prethodni minus isključeni, isključenja u punom tekstu imaju razlog i svaki zapis broji se jednom pod jednim razlogom, dva pregledavača rade neovisno, neslaganje rješava treći, dijagram je aritmetika, ne ukras.

Što Ductura uzima: tok pregleda radova kolegija i tok znakova. Predano, pregledano, znak otvoren, zatvoren po razlogu, u razgovoru, svaki broj izveden iz loga i provjerljiv, rad se broji jednom. Fakultet vidi opterećenje i ishode bez rangiranja studenata, a broj koji se ne slaže otkriva pogrešku sustava prije nego postane nepravda. Isti tok vrijedi za izvore rada: pronađeni, citirani, uklonjeni, povučeni, s razlogom.

Izvori: https://schematex.js.org/docs/prisma , https://verflux.com/prisma-generator.php

### 26.19 Konzervacija, stanje prije zahvata i razlučivost dodatka

Kako radi: prije tretmana radi se izvještaj o stanju s fotografijama, izvorni materijal koji nosi identitet odvaja se od kasnijih dodataka, tretman je gdje je moguće reverzibilan, dodatak je vizualno uklopljen ali razlučiv uvježbanom oku, dokumentacija je dio tretmana i trajna je.

Što Ductura uzima: stanje rada prije svake velike intervencije sustava ili mentora, uvoz, spajanje grane, primjena prijedloga razine 2, Lekta popravak, snimka prije i poslije s razlogom. Dodani tekst alata razlučiv je u replayu i nakon prihvaćanja, ne stapa se nevidljivo s izvornim. Vraćanje intervencije nova je verzija, ne brisanje povijesti. Identitet rada čuva se dokumentiranim lancem ograničenih promjena, ne tvrdnjom da se ništa nije mijenjalo.

Izvori: https://artcollections.wfu.edu/engagement/conservation-2/ , https://collectaneum.com/knowledge/restoration/reversibility/recording-pre-restoration-condition

## 27. Nove jedinstvene funkcije, nastavak popisa od 121

121. Otkrivanje konteksta redom. Profesor čita trenutak prije objašnjenja i podudaranja, svako otkrivanje i promjena čitanja zapisani, student vidi isti red. Faza 4.
122. Dva praga znaka. Činjenica iz loga istakne se odmah, tumačenje nikad, kategorije zatvorene pravilom kolegija. Faza 4.
123. Plan rada i odstupanja. Plan na početku, odobrenje u načelu, promjene s razlogom, planirano i naknadno odvojeno. Faza 2.
124. Uobičajena varijacija pisanja. Pauze i naleti ne postaju znak bez izmjerenog odstupanja, agregat čita sustav nastave. Faza 4 i 6.
125. Status izvora nakon citiranja. Ispravak i povlačenje izvora s tri datuma, citat, promjena statusa, predaja. Faza 4.
126. Vrsta revizije. Površinska, preformulacija, lokalna i makro značenjska revizija u sažetku, student ispravlja klasifikaciju. Faza 3.
127. Uloge doprinosa tima. CRediT uloge predložene iz loga, tim potvrđuje, bez postotka doprinosa. Faza 6.
128. Fizički i intelektualni trag. Log događaja i bilješke mišljenja odvojeno prikazani, refleksija dobrovoljna i neocjenjivana. Faza 2.
129. Zatvaranje znaka u dvije faze. Prvo pogreška sustava uz dokaz, tek onda razgovor, poništeni znak ostaje u zapisu. Faza 4.
130. Nedovoljno evidencije kao stanje. Sustav se suzdrži s razlogom, pokrivenost i suzdržavanje objavljeni fakultetu. Faza 4.
131. Potvrđeni prefiks loga. Offline grana ne prepisuje potvrđenu povijest, sukob vidljiv studentu, predaja zaključava prefiks. Faza 1.
132. Vodeni žig evidencije i kasni upisi. Prikaz kaže do kada je potpun, kasni događaj u bočnom prikazu s oba vremena. Faza 1 i 4.
133. Gramatika praznine i negativni nalaz. Izravan nastavak, praznina i uvoz različiti u prikazu, provjera bez nalaza ostaje evidencija. Faza 2.
134. Slijepo drugo čitanje znaka. Drugi profesor bez prvog zaključka, kalibracija tima, treći glas kod neslaganja. Faza 5.
135. Razgovor po PEACE protokolu. Slobodan iskaz studenta prije pitanja o znaku, zapis razgovora student vidi i ispravlja. Faza 5.
136. Izjava o zatvaranju znaka s obrazloženjem. Zatvoren popis razloga, vlasnik i rok za znak u istrazi, izjava putuje u izvoz. Faza 4 i 5.
137. Dokazni standard zaključka. Provjerene sve vrste evidencije, sukob objašnjen, pisani zaključak s linkovima na trenutke. Faza 5.
138. Tok pregleda koji se aritmetički slaže. Predano, pregledano, znakovi po ishodu, svaki broj iz loga, bez rangiranja. Faza 4 i 6.
139. Stanje prije intervencije alata. Snimka prije uvoza, spajanja i popravka, dodatak alata razlučiv u replayu zauvijek. Faza 3.

## 28. Što je osmim krugom zatvoreno i što ostaje

Zatvoreno: postupak odlučivanja oko znaka. Prvih sedam krugova dalo je prikaz, tehniku, sadržaj, vjerodostojnost, standarde, regulaciju, prava, pristupačnost, arhivu, anotaciju, mjerenje, uzročnost, znanost pisanja i nesigurnost. Osmi krug dodaje redoslijed viđenja, prag intervencije, plan prije pisanja, uobičajenu varijaciju, status izvora kroz vrijeme, vrstu revizije, uloge doprinosa, intelektualni trag, dvofazno zatvaranje znaka, suzdržavanje, potvrđeni log, kasne upise, gramatiku praznine, drugo čitanje, protokol razgovora, izjavu o zatvaranju, dokazni standard, tok pregleda i stanje prije intervencije.

Poštena granica: osam krugova, 139 funkcija. Ovaj krug dao je prave nove postupke, LSU redoslijed, VAR prag, OOS zatvaranje i suzdržavanje sustava najjači su, ali funkcije se sada preklapaju u provedbi: više funkcija traži isti ekran znaka, isti zapis odluke i istu kalibraciju u pilotu. Deveti krug vjerojatno daje novi naziv za postupak koji već ima mjesto u prikazu znaka. Vrijednost daljnjeg istraživanja manja je od gradnje ekrana znaka po ovim pravilima i mjerenja s profesorima: koliko znakova, koliko zatvorenih u prvoj fazi, koliko suzdržavanja, koliko neslaganja drugog čitanja. Ostaje odluka Daniela da se istraživanje zatvori i funkcije 121 do 139 uđu u plan gradnje po fazama.

## 29. Proširenje istraživanja, deveti krug 2026-12-24

Daniel je tražio i deveti krug. Ovaj krug namjerno izbjegava područja iz prvih osam i uzima valjanost mjerenja, pravednost konteksta i dizajn postupka: bazna stopa i prediktivna vrijednost znaka, diferencijalno funkcioniranje pravila, teorija generalizabilnosti, mehanizmi nedostajanja evidencije, Goodhartovo igranje procesnih metrika, asistivna tehnologija i diktiranje, restorativni odgovor i sigurna luka samoprijave, proceduralna pravednost i žalba, dizajn usmjeren na evidenciju, trag prethodnika u tablici, karta izvora predanog teksta, pravna zadrška i zapis uskraćivanja, pristup za nuždu, kvaliteta odluke odvojena od ishoda, zamrznuta verzija pravila i prikaza te izlaz iz ugovora i kontinuitet fakulteta. Zaključak se opet ne mijenja, ali se mijenja uvjet poštenja: isti znak ne znači isto u svakom kontekstu, a sustav mora dokazati da pravilo radi jednako za studente koji pišu drukčije iz legitimnih razloga.

### 29.1 Bazna stopa, prediktivna vrijednost znaka

Kako radi: osjetljivost i specifičnost opisuju test uz poznato stanje, a pozitivna prediktivna vrijednost opisuje koliko pozitivnih nalaza stvarno znači stanje i jako ovisi o prevalenciji. Test od 99 posto osjetljivosti i 99 posto specifičnosti pri prevalenciji 0,1 posto daje pozitivnu prediktivnu vrijednost oko 9 posto: većina pozitivnih nalaza lažna je iako test zvuči izvrstan. Zato rijetko stanje traži potvrdu drugim, specifičnijim korakom.

Što Ductura uzima: znak se nikad ne prodaje postotkom točnosti pravila. Za svako pravilo znaka fakultet vidi tri broja iz pilota: koliko je radova dobilo znak, koliko je znakova zatvoreno kao pogreška sustava ili objašnjeno i koliko je završilo razgovorom bez nalaza, uz razdoblje i nazivnik. Ako je nedopušteno pisanje rijetko na kolegiju, i dobro pravilo daje mnogo lažnih znakova, pa drugi korak, drugo čitanje i razgovor iz osmoga kruga, nije ljubaznost nego matematička nužnost. Prikaz znaka ne pokazuje vjerojatnost krivnje studenta, pokazuje učestalost ishoda istog znaka u prošlosti kao kontekst za profesora i studenta jednako. Što ne uzima: procjenu prevalencije po studentu, smjeru ili podrijetlu. Bazna stopa je svojstvo kolegija i pravila, ne profil osobe.

Izvori: https://notes.milesaron.com/biostatistics/classification/sensitivity-specificity/ , https://www.theorempath.com/topics/base-rate-fallacy

### 29.2 Diferencijalno funkcioniranje pravila i mjerna invarijantnost

Kako radi: stavka pokazuje diferencijalno funkcioniranje kad dvije osobe iste razine mjerenog svojstva, ali različitih skupina, sustavno različito odgovaraju na tu stavku. Mjerna invarijantnost pita mjeri li instrument isti konstrukt na isti način u skupinama, od iste strukture do istih polazišta, a tek najjača razina dopušta usporedbu prosjeka. Razlika prosjeka sama nije pristranost, pristranost je različit tretman jednakih.

Što Ductura uzima: svako pravilo znaka prolazi provjeru diferencijalnog funkcioniranja prije uporabe i svaki semestar. Uspoređuju se studenti sličnog procesa i ishoda, a različita načina pisanja: diktiranje, čitač ekrana, hrvatski kao drugi jezik, tehnički rad, rad na dijeljenom računalu, izvanredni studij. Ako pravilo velikog bloka češće pogađa diktiranje nego tipkanje uz isti proces, pravilo mjeri način unosa, ne autorstvo, i mora se popraviti ili povući. Izvještaj pravednosti pravila dio je dokumentacije fakultetu, s veličinom učinka, ne samo značajnošću, i s odlukom što je promijenjeno. Što ne uzima: posebne pragove po zaštićenim obilježjima bez pravnog i stručnog pregleda. Cilj je pravilo koje ne treba iznimku jer mjeri pravu stvar.

Izvori: https://www.koji.so/edu/docs/differential-item-functioning-detection-course-evaluation-items , https://www.koji.so/edu/blog/measurement-invariance-dif-course-evaluation-comparability

### 29.3 Teorija generalizabilnosti, odakle dolazi varijacija zaključka

Kako radi: opaženi rezultat varira zbog osobe, zadatka, ocjenjivača, prilike i njihovih interakcija. Studija generalizabilnosti procjenjuje komponente varijance, a studija odluke projicira koliko zadataka ili ocjenjivača treba za pouzdanu odluku. Relativna odluka, poredak, i apsolutna odluka, prag, traže različitu pogrešku.

Što Ductura uzima: pilot se dizajnira kao studija varijance, ne kao zbirka dojmova. Isti procesi čitaju dva profesora, na više vrsta zadataka i u više prilika, pa se vidi dolazi li neslaganje od profesora, zadatka, vrste rada ili samog prikaza. Ako najviše varira profesor, lijek je kalibracija i drugo čitanje. Ako najviše varira zadatak, lijek je pravilo po vrsti zadatka. Ako varira prilika, jedan rad ne smije nositi težak zaključak. Broj radova i čitača u pilotu bira se iz željene pouzdanosti, ne iz raspoloživog vremena. Što ne uzima: koeficijent pouzdanosti kao ocjenu studenta. Varijanca opisuje sustav odlučivanja.

Izvori: https://mikeydoes.com/glossary/generalizability-theory/ , https://www.quorant.io/methods/generalizability-theory-g-study-d-study/

### 29.4 Mehanizmi nedostajanja, rupa u logu ima uzrok

Kako radi: podaci nedostaju potpuno slučajno, ovisno o opaženim varijablama ili ovisno o samoj neopaženoj vrijednosti. Mehanizam, ne postotak nedostajanja, određuje pristranost: pet posto sustavno nedostajućih može štetiti više od dvadeset pet posto slučajnih. Mehanizam se ne može dokazati samo iz opaženih podataka, treba znanje o procesu i analiza osjetljivosti.

Što Ductura uzima: svaka rupa u logu nosi razred uzroka kad je poznat: pad poslužitelja, offline rad, uvoz, dijeljeni uređaj, pristupačnost, nepoznato. Sažetak procesa kaže koliko evidencije nedostaje i gdje, a pravilo znaka ne smije tretirati nedostajanje kao sumnju dok se ne pokaže da nedostajanje nije povezano s legitimnim kontekstom, primjerice slabom vezom ili radom izvan aplikacije po uputi mentora. Agregat fakulteta prati nedostajanje po kolegiju kao pokazatelj infrastrukture, ne studenata. Analiza osjetljivosti u pilotu pita mijenja li se zaključak o pravilu ako se rupe tumače najpovoljnije i najnepovoljnije za studenta. Što ne uzima: imputiranje procesa. Ductura ne izmišlja što se dogodilo u rupi.

Izvori: https://www.methodslab.uni-osnabrueck.de/en/Missing_Data.html , https://francescoferrini.github.io/blog/2026/mcar-mar-mnar-missing-data-mechanisms/

### 29.5 Goodhart i Campbell, procesna metrika postaje meta

Kako radi: kad mjera postane meta nagrade ili kazne, ponašanje se pomiče na igranje zamjenske mjere i veza mjere i stvarnog cilja puca. Campbellov zakon kaže da što se društveni pokazatelj više koristi za odlučivanje, to više iskrivljuje proces koji prati. Lijek nije jedna bolja metrika nego par metrika, zaštitne mjere i kvalitativna provjera.

Što Ductura uzima: nijedan procesni broj ne postaje cilj studentu. Broj sesija, dana pisanja, revizija i riječi po danu ne boduje se, ne rangira i ne prikazuje kao ljestvica, jer bi studenti glumili proces, a pošteni brzi pisci bili kažnjeni. Svaka metrika u prikazu ima zaštitnu mjeru: uz znak stoji stopa zatvaranja znaka, uz opterećenje profesora stoji vrijeme do zatvaranja, uz deklaraciju stoji lakoća ispravka deklaracije. U pilotu se aktivno traži igranje: umjetne sesije, sitne revizije bez značenja, kopiranje u malim blokovima. Nalaz igranja mijenja pravilo i uputu zadatka, ne postaje novi znak protiv studenta bez mjerenja. Što ne uzima: tajne metrike. Skrivena meta i dalje upravlja ponašanjem čim se nasluti, a krši paritet pogleda.

Izvori: https://crvscience.com/wiki/goodhart-law , https://analyticsmadesimple.com/analytics/gaming-goodhart-unintended-incentives/

### 29.6 Asistivna tehnologija, diktiranje izgleda kao blok

Kako radi: pretvaranje govora u tekst legitimna je prilagodba za studente kojima pravopis, rukopis ili tipkanje otežavaju pisanje. Proces je planiraj, izgovori cijelu rečenicu, poslušaj, ispravi pogreške prepoznavanja. Tekst nastaje u rečenicama i odlomcima odjednom, s naknadnim ispravcima prepoznavanja, što se u logu razlikuje od tipkanja slovo po slovo.

Što Ductura uzima: način unosa dio je evidencije procesa, uz pristanak studenta i bez dijagnoze. Diktiranje, čitač ekrana, prebacivanje sklopkom, predviđanje riječi i tipkovnica ravnopravni su kanali pisanja, svaki sa svojim ritmom u replayu. Pravilo velikog bloka mora znati kanal: izgovoreni odlomak nije umetnuti blok. Student ne mora otkriti razlog prilagodbe profesoru, prikaz kaže samo kanal unosa kad je relevantan za znak. Testiranje pravila uključuje korisnike asistivne tehnologije od prvog pilota, ne kao naknadnu provjeru. Što ne uzima: snimanje glasa kao evidenciju. Bilježi se tekst i kanal, ne zvuk, osim ako student izričito ne spremi bilješku.

Izvori: https://acentral.education/accommodations/spelling-assistance-speech-to-text-software , https://qiat.org/new/wp-content/uploads/2020/09/Speech-Recognition-as-AT-for-Writing.pdf

### 29.7 Restorativni odgovor i sigurna luka samoprijave

Kako radi: restorativni pristup pita tko je pogođen, kako su učenje, povjerenje i pravednost narušeni i što popravlja štetu i sprječava ponavljanje, umjesto samo koje je pravilo prekršeno i koja je kazna. Ne traži sigurnost krivnje, ne isključuje posljedice ni prijavu, a najjači je kad je namjera nejasna ili je propust ograničen. Samoprijava prije nego itko drugi uoči pogrešku u praksi vodi blažem ishodu.

Što Ductura uzima: sigurnu luku prije predaje i jasan put samoprijave poslije predaje. Prije predaje student može ispraviti deklaraciju, dodati izvor, označiti uvezeni vlastiti tekst i zatražiti pomoć bez znaka, jer nacrt nije predani rad. Poslije predaje gumb samoprijave vodi mentoru s točnim mjestom i izvorom, a vrijeme samoprijave u odnosu na otvaranje znaka vidljivo je u logu. Ishod po pravilniku fakulteta može biti ispravak, ponovno pisanje dijela, edukacija o citiranju ili formalni postupak, a dogovoreni popravak bilježi se i zatvara. Sustav ne obećava blaži ishod, to odlučuje fakultet, ali čini pošten put najlakšim putem. Što ne uzima: prisilno priznanje kao uvjet razgovora. Student može osporavati znak i dalje imati pravedan postupak.

Izvori: https://www.colorado.edu/center/teaching-learning/technology-ai/teaching-learning-ai/ai-academic-integrity/addressing-academic-misconduct , https://citeowl.com/blog/i-accidentally-plagiarized-what-happens-now

### 29.8 Proceduralna pravednost, pravo znati, odgovoriti i žaliti se

Kako radi: student ima pravo znati navod i dokaze, odgovoriti prije odluke, znati postupak i podršku, dobiti odluku nepristranog odlučitelja s razlozima i žaliti se zbog pogreške postupka, pristranosti, novog dokaza ili nerazmjernog ishoda. Teža posljedica traži opsežniji postupak.

Što Ductura uzima: postupak znaka ugrađen je u sučelje, ne u PDF pravilnika. Student vidi navod, dokaz, rok za odgovor, tko odlučuje, je li odlučitelj bio uključen ranije, razloge odluke i put žalbe s rokovima, sve na istom ekranu znaka. Odluka se ne može zaključati prije isteka roka za odgovor ili studentova odgovora, osim privremene mjere s razlogom. Žalba otvara isti dosje novom odlučitelju, s poviješću pristupa, bez ponovnog prikupljanja dokaza od studenta. Zatvoren znak ne otvara se ponovno bez novog dokaza, a zapis znaka ima rok čuvanja i brisanja po pravilniku. Što ne uzima: pravni savjet studentu ili fakultetu. Sustav nosi postupak, sadržaj odluke ostaje na ustanovi.

Izvori: https://mybcom.sauder.ubc.ca/file/6888/download?token=iAvyVLJy , https://publicpolicydms.monash.edu/Monash/documents/1909247

### 29.9 Dizajn usmjeren na evidenciju, tvrdnja prije loga

Kako radi: dizajn usmjeren na evidenciju kreće od tvrdnje o studentu, pa modela evidencije koji kaže koja opažljiva ponašanja podupiru tvrdnju i kako se boduju, pa modela zadatka koji ta ponašanja izaziva. Skrivena procjena ugrađuje prikupljanje u aktivnost bez zasebnog testa. Redoslijed je metoda: zadatak bez modela evidencije daje aktivnost koju nitko ne može braniti.

Što Ductura uzima: svaki znak i svaki sažetak procesa ima pisanu tvrdnju, evidenciju i zadatak. Tvrdnja nije student je pošten, nego uži i obranjiv iskaz: tekst je nastajao u sesijama, izvori su dodavani tijekom pisanja, revizija je slijedila komentar. Zadatak se dizajnira da evidenciju izazove pošteno: plan, bilješke, nacrt, komentar, revizija. Gdje zadatak evidenciju ne može izazvati, primjerice terenski rad izvan aplikacije, prikaz kaže da evidencije nema po dizajnu zadatka. Što ne uzima: skrivenost. Ductura nije stealth procjena: student zna što se bilježi, vidi isti prikaz i može osporiti tvrdnju, jer je povjerenje dio valjanosti.

Izvori: https://www.tandfonline.com/doi/full/10.1080/15391523.2025.2587551 , https://wiki.learningdesignalliance.org/methods/evidence-centered-design/

### 29.10 Trag prethodnika i sljedbenika, odlomak ima rodoslovlje

Kako radi: revizija formule pokazuje ćelije koje hrane formulu i ćelije koje formula hrani, razinu po razinu, strelicama. Provjeravatelj prati iznos unatrag do ulaza i unaprijed do posljedica promjene ulaza. Vrijednost upisana rukom razlikuje se od izračunate.

Što Ductura uzima: trag prethodnika za svaki odlomak, tablicu, formulu i tvrdnju u zaključku. Klik na rečenicu u predanom radu pokazuje prethodnike: bilješku, izvor, raniju verziju, komentar mentora, deklariranu pomoć. Klik na izvor pokazuje sljedbenike: sve odlomke, tablice i zaključke koji o njemu ovise. Promjena izvora ili podatka upozorava na ovisne dijelove koji možda trebaju reviziju, kao slomljena referenca. U tehničkom radu broj u tablici, formula i graf čine isti lanac, pa se vidi je li zaključak ažuriran nakon promjene podatka. Što ne uzima: automatsko prepisivanje ovisnih dijelova. Sustav pokazuje ovisnost, student odlučuje.

Izvori: https://support.microsoft.com/en-us/excel/display-the-relationships-between-formulas-and-cells , https://www.journalofaccountancy.com/issues/2026/dec/using-excels-formula-auditing-tools-to-find-hidden-spreadsheet-errors/

### 29.11 Karta izvora predanog teksta, od PDF-a natrag do nastanka

Kako radi: karta izvora preslikava položaj u generiranoj datoteci natrag na izvorni položaj, pa alat pokazuje izvorni kod umjesto minificiranog. Karta vrijedi samo za točnu datoteku s kojom je građena, zastarjela karta daje uvjerljiv odgovor na krivo pitanje, a ugrađeni izvorni sadržaj može procuriti ako se karta objavi.

Što Ductura uzima: kartu nastanka predanog dokumenta. Svaki odlomak u izvezenom PDF-u ili DOCX-u nosi identifikator koji ovlaštenom čitatelju otvara točan trenutak nastanka, verziju i deklaraciju tog odlomka. Karta se veže uz otisak predane datoteke: ako se datoteka mijenja izvan sustava, karta kaže da se ne podudara, ne pokazuje krivi trenutak. Javna kopija rada nema kartu, karta živi u sustavu uz prava pristupa, jer bi objavljena karta otkrila proces svakome. Time profesor iz predanog dokumenta dolazi do procesa jednim klikom, a student iz istog dokumenta vidi što profesor može otvoriti. Što ne uzima: skrivene oznake u tekstu studenta. Identifikator je metapodatak predaje, ne vodeni žig u rečenicama.

Izvori: https://devholster.com/blog/source-maps-explained/ , https://zipkit.dev/glossary/source-map/

### 29.12 Pravna zadrška i zapis uskraćivanja, što se ne pokazuje ima zapis

Kako radi: kad spor postane razumno očekivan, nastaje dužnost čuvanja, rutinsko brisanje se obustavlja, skrbnici i sustavi se imenuju. Materijal koji se uskraćuje zbog povlaštenosti popisuje se zapisom koji drugoj strani omogućuje provjeru tvrdnje bez otkrivanja sadržaja: datum, autor, vrsta, predmet, temelj uskraćivanja. Šutnja o uskraćenom materijalu može značiti odricanje.

Što Ductura uzima: dva mehanizma. Pravna zadrška: kad fakultet otvori formalni postupak, brisanje loga, verzija i pristupa tog rada obustavlja se do zatvaranja, uz zapis tko je zadršku postavio i skinuo. Zapis uskraćivanja: kad se dio procesa ne pokazuje, primjerice bilješka studenta označena privatnom, zdravstveni razlog prilagodbe ili materijal drugog studenta u grupnom radu, prikaz kaže da stavka postoji, vrstu, datum i temelj uskraćivanja, bez sadržaja. Time praznina u prikazu nije tiha rupa nego obrazložena odluka koju ovlaštena osoba može preispitati. Što ne uzima: američka pravila discoveryja kao hrvatsko pravo. Obrazac se preuzima, pravni temelj određuje fakultet i hrvatski propisi uz pravni pregled.

Izvori: https://www.litigify.com/privilege-log/ , https://www.pastpaperhero.com/resources/us-legal-terms-evidence-production-of-documents

### 29.13 Pristup za nuždu, administrator nema stalna prava

Kako radi: privilegirani pristup daje se just in time, na zahtjev s razlogom, odobrenje i kratak rok, pa se automatski ukida. Pristup za nuždu unaprijed je definiran, vezan uz incident, pod pravim identitetom, glasno zapisan i naknadno pregledan. Brzina dolazi od revizije, ne od izostanka kontrole.

Što Ductura uzima: nitko, ni Daniel ni administrator fakulteta, nema stalan pristup procesu studenta. Pristup se traži po radu i razlogu, odobrava, istječe i ulazi u log pristupa koji student vidi. Hitni pristup za incident, primjerice predaja zaključana pred rok, unaprijed je definiran, vremenski ograničen, obavještava fakultet i studenta i automatski otvara naknadni pregled. Podrška vidi metapodatke bez sadržaja dok razlog ne traži sadržaj. Time se rješava najosjetljivije pitanje prodaje fakultetu: tko sve može vidjeti rad i kako se to dokazuje. Što ne uzima: snimanje sesije administratora kao nadzor osobe. Bilježe se radnje nad podacima, ne ekran zaposlenika.

Izvori: https://docs.cyferio.com/privileged/break-glass/ , http://algorung.com/security/company-security/privileged-access-management

### 29.14 Kvaliteta odluke odvojena od ishoda, pregled bez naknadne pameti

Kako radi: pregled poker ruke ocjenjuje odluku po informacijama dostupnima u trenutku, ne po karti koja je došla. Dobra odluka može izgubiti, loša može pobijediti, a pregled koji kreće od ishoda trenira krivi instinkt. Replayer se zaustavlja prije otkrivanja ishoda, odluka se izgovara prije sljedećeg koraka.

Što Ductura uzima: pregled procesa odvaja odluku studenta od ishoda rada. Replay se može zaustaviti prije komentara mentora, ocjene ili znaka, pa profesor prvo čita što je student znao i odlučio tada: plan, izvore, deklaraciju. Tek onda se otvara ishod. Isti mehanizam štiti profesora: odluka o znaku ocjenjuje se po evidenciji dostupnoj tada, ne po kasnijem priznanju ili žalbi. Za učenje pisanja student u replayu vidi vlastite odluke bez ocjene koja sve boji unatrag. Što ne uzima: bodovanje odluka studenta kao skrivenu ocjenu procesa. Odvajanje služi pravednom čitanju, ne novoj ljestvici.

Izvori: https://potsharp.com/hand-analysis/poker-hand-analysis-guide/ , https://www.trinitypoker.com/blog/review-a-hand

### 29.15 Zamrznuta verzija pravila, profila i prikaza

Kako radi: karta izvora vrijedi samo za točnu građenu datoteku, a pravilo mjerenja vrijedi samo u kontekstu u kojem je kalibrirano. Promjena alata, profila fakulteta, pravila kolegija ili prikaza usred semestra mijenja značenje evidencije prikupljene prije promjene.

Što Ductura uzima: svaki rad nosi zamrznute verzije: pravila kolegija i razine AI, Lekta profila fakulteta, pravila znaka, inačice prikaza procesa i modela deklaracije, sve s datumom početka zadatka. Promjena pravila vrijedi za nove zadatke, stari rad čita se po pravilima koja su vrijedila kad je pisan, a prikaz kaže razliku ako se pravilo u međuvremenu promijenilo. Replay prikazuje tekst kako je izgledao tada, font, formule i tablice, ili kaže gdje se prikaz razlikuje od izvornog. Time se sprječava retroaktivno pravilo iz šestoga kruga na razini cijelog sustava. Što ne uzima: vječno čuvanje svake inačice sučelja. Čuva se značenje evidencije i vjeran prikaz sadržaja, ne svaki piksel.

Izvori: https://zipkit.dev/glossary/source-map/ , https://www.koji.so/edu/blog/measurement-invariance-dif-course-evaluation-comparability

### 29.16 Izlaz iz ugovora i kontinuitet, fakultet ne ostaje zaključan

Kako radi: privilegirani pristup, zadrška i zapis uskraćivanja pokazuju da povjerenje traži postupak i kad odnos prestane. Sustav evidencije koji fakultet ne može izvesti, provjeriti ni nastaviti čitati bez dobavljača stvara rizik zaključavanja, osobito kad je dobavljač mala tvrtka u osnivanju.

Što Ductura uzima: izlaz kao funkciju proizvoda, ne kao pregovaračku točku. Fakultet može izvesti radove, logove, deklaracije, odluke o znakovima i log pristupa u otvorenim formatima s otiscima, provjeriti izvoz bez Ductura poslužitelja i odrediti brisanje nakon roka čuvanja. Ugovor unaprijed kaže što se događa pri prestanku, stečaju ili promjeni vlasnika, uključujući prijelazno razdoblje čitanja i predaju ključeva provjere. Pilot završava probom izvoza, ne samo prezentacijom. To je prodajni argument upravo zato što je Daniel sam: kontinuitet se dokazuje mehanizmom, ne obećanjem. Što ne uzima: izvoz podataka drugog fakulteta ili zajedničkog korpusa bez ugovorne osnove. Izlaz poštuje iste granice kao rad.

Izvori: https://docs.cyferio.com/privileged/break-glass/ , https://www.pastpaperhero.com/resources/us-legal-terms-evidence-production-of-documents

## 30. Nove jedinstvene funkcije, nastavak popisa od 140

140. Ishodi istog znaka kao kontekst. Koliko je znakova zatvoreno, objašnjeno i završilo bez nalaza, s nazivnikom i razdobljem, bez vjerojatnosti krivnje. Faza 4 i 6.
141. Provjera diferencijalnog funkcioniranja pravila. Pravilo znaka testira se na diktiranje, čitač ekrana, drugi jezik i tehnički rad prije uporabe i svaki semestar. Faza 4.
142. Pilot kao studija varijance. Isti procesi, dva čitača, više zadataka i prilika, lijek prema izvoru varijacije. Faza 6.
143. Razred uzroka rupe u logu. Pad, offline, uvoz, dijeljeni uređaj, nepoznato, nedostajanje nije sumnja bez dokaza. Faza 1 i 4.
144. Zaštitne mjere protiv igranja procesa. Nijedan procesni broj nije meta ni bod, svaka metrika ima par i provjeru igranja u pilotu. Faza 4 i 6.
145. Kanal unosa kao evidencija. Diktiranje i asistivna tehnologija ravnopravni kanali s vlastitim ritmom, bez dijagnoze i bez zvuka. Faza 2 i 4.
146. Sigurna luka prije predaje. Ispravak deklaracije i izvora u nacrtu bez znaka, samoprijava poslije predaje s vremenom u logu. Faza 4 i 5.
147. Restorativni dogovor popravka. Šteta, obveza i popravak bilježe se i zatvaraju, bez prisilnog priznanja. Faza 5.
148. Postupak znaka u sučelju. Navod, dokaz, rok odgovora, odlučitelj, razlozi i žalba na istom ekranu, odluka ne prije odgovora. Faza 5.
149. Tvrdnja, evidencija, zadatak za svaki znak. Uži obranjiv iskaz, zadatak dizajniran da evidenciju izazove, bez skrivene procjene. Faza 4.
150. Trag prethodnika i sljedbenika odlomka. Bilješka, izvor, verzija i komentar unatrag, ovisni zaključci unaprijed, upozorenje na slomljenu ovisnost. Faza 3 i 5.
151. Karta nastanka predanog dokumenta. Odlomak u PDF-u otvara trenutak nastanka ovlaštenom čitatelju, vezano uz otisak datoteke, javna kopija bez karte. Faza 5.
152. Pravna zadrška i zapis uskraćivanja. Brisanje obustavljeno u postupku, nevidljiva stavka ima vrstu, datum i temelj bez sadržaja. Faza 5.
153. Pristup bez stalnih prava. Po radu, razlogu i roku, hitni pristup glasan i naknadno pregledan, student vidi log pristupa. Faza 1 i 5.
154. Replay bez naknadne pameti. Zaustavljanje prije ishoda, odluka studenta i profesora čita se po informacijama tada. Faza 3 i 5.
155. Zamrznute verzije pravila i profila. Rad se čita po pravilima s početka zadatka, promjena vrijedi za nove zadatke. Faza 1 i 4.
156. Izlaz i proba izvoza. Otvoreni formati s otiscima, provjera bez poslužitelja, kontinuitet pri prestanku ugovora. Faza 6.

## 31. Što je devetim krugom zatvoreno i što ostaje

Zatvoreno: valjanost i pravednost mjerenja znaka te dizajn postupka oko njega. Prvih osam krugova dalo je prikaz, tehniku, sadržaj, vjerodostojnost, standarde, regulaciju, prava, pristupačnost, arhivu, anotaciju, mjerenje, uzročnost, znanost pisanja, nesigurnost i postupak odlučivanja. Deveti krug dodaje baznu stopu, diferencijalno funkcioniranje, varijancu zaključka, mehanizam nedostajanja, igranje metrika, kanal unosa, sigurnu luku, restorativni popravak, proceduralnu pravednost u sučelju, tvrdnju prije loga, rodoslovlje odlomka, kartu predanog dokumenta, zadršku i uskraćivanje, pristup bez stalnih prava, odluku bez naknadne pameti, zamrznuta pravila i izlaz iz ugovora.

Poštena granica: devet krugova, 156 funkcija. Ovaj krug dao je prave nove uvjete, bazna stopa i diferencijalno funkcioniranje najjači su jer mogu poništiti pravilo znaka koje izgleda dobro, a kanal unosa i sigurna luka mijenjaju proizvod, ne samo prikaz. Ali funkcije se sada gomilaju na istim mjestima provedbe: ekran znaka, pilot mjerenje i ugovor s fakultetom. Deseti krug vjerojatno daje novo ime za uvjet koji već ima mjesto u jednom od ta tri. Vrijednost daljnjeg istraživanja manja je od gradnje ekrana znaka s postupkom, pilota dizajniranog kao studije varijance i pravednosti te ugovora s izlazom. Ostaje odluka Daniela da se istraživanje zatvori i funkcije 140 do 156 uđu u plan gradnje po fazama.

## 32. Proširenje istraživanja, deseti krug 2026-12-24

Daniel je tražio i deseti krug. Ovaj krug uzima pouzdanost odluke u uporabi: pravedna kultura prijavljivanja, neto korist pravila znaka, konformalno suzdržavanje, pristranost automatizacije kod profesora, dokumentacija pravila kao model card, diferencijalna privatnost agregata, predregistracija pilota, protufaktični put popravka, stilometrija kao granica, proračun pogreške evidencije, negativne kontrole, kalibracija prikaza, učenje iz zatvorenih znakova i upravljanje promjenom pravila. Zaključak: znak je intervencija u nastavi, pa se mjeri kao intervencija, s koristima, štetama, opterećenjem i povjerenjem, ne kao točnost klasifikatora.

### 32.1 Pravedna kultura, prijava bez straha

Kako radi: pravedna kultura ne kažnjava poštene pogreške razmjerne iskustvu i obuci, ali ne tolerira grubu nepažnju i namjerna kršenja. Cilj je rano prijavljivanje, pa organizacija uči prije štete. Nije kultura bez odgovornosti, granica između pogreške, rizičnog ponašanja i bezobzirnosti mora biti predvidiva.

Što Ductura uzima: pravila kolegija unaprijed razdvajaju pogrešku citiranja, rizično oslanjanje na AI bez deklaracije i namjerno predavanje tuđeg rada, s različitim odgovorom za svako. Student koji sam prijavi pogrešku prije znaka ulazi u put učenja iz devetoga kruga, a profesor koji prijavi lažni znak ne kažnjava se statistikom. Agregat znakova čita se kao prijava o sustavu nastave: zadatak, uputa, rok i pravilo. Što ne uzima: obećanje da samoprijava uvijek briše posljedicu. Granicu određuje pravilnik fakulteta, sustav je čini predvidivom.

Izvori: https://sophirahub.com/just-culture-at-work/ , https://www.scoutehs.com/blog/just-culture-101

### 32.2 Neto korist pravila znaka

Kako radi: analiza krivulje odluke uspoređuje strategiju po pravilu s označi sve i označi nikoga, preko praga koji izražava omjer štete lažnog znaka i koristi pronađenog problema. Pravilo s većom točnošću može biti lošije u uporabi ako stvara previše lažnih intervencija.

Što Ductura uzima: svako pravilo znaka u pilotu ima krivulju neto koristi. Fakultet bira prag štete: koliko lažnih razgovora prihvaća za jedan stvarno pronađen problem. Ako pravilo ne pobjeđuje označi nikoga u razumnom rasponu praga, pravilo se ne uključuje, bez obzira na osjetljivost. Prikaz za fakultet pokazuje neto korist, opterećenje profesora i broj studenata pozvanih na razgovor bez nalaza. Što ne uzima: novčanu vrijednost studentova povjerenja. Prag je odluka fakulteta, ne tehnički parametar.

Izvori: https://en.wikipedia.org/wiki/Decision_curve_analysis , https://healtheconomics.wiki/concept/decision-curve-analysis

### 32.3 Konformalni skup objašnjenja i suzdržavanje

Kako radi: konformalno predviđanje daje skup uvjerljivih odgovora s jamstvom pokrivenosti uz pretpostavku razmjenjivosti kalibracijskih i novih primjera. Kad skup ima više odgovora, sustav se suzdržava ili predaje čovjeku. Jamstvo je prosječno, ne po skupini, i puca pri pomaku distribucije.

Što Ductura uzima: umjesto jednog objašnjenja znaka, prikaz pokazuje skup uvjerljivih objašnjenja: diktiranje, uvoz vlastitog nacrta, predložak, tuđi tekst, deklarirana pomoć. Kad skup ostaje širok nakon provjere konteksta, sustav se suzdržava i traži razgovor, ne bira najsumnjivije. Kalibracija se radi po vrsti zadatka i kanalu unosa, a pokrivenost se prati po skupinama iz devetoga kruga. Što ne uzima: postotak vjerojatnosti krivnje. Skup objašnjenja nije presuda.

Izvori: https://vikasgoyal.github.io/agentic/patterns/math/conformal-prediction/ , https://www.emergentmind.com/topics/conformal-abstention

### 32.4 Pristranost automatizacije kod profesora

Kako radi: ljudi prihvaćaju preporuku sustava i kad je kriva, ili propuste problem koji sustav nije označio. Objašnjenje ponekad povećava prihvaćanje bez obzira na točnost. Mjera je primjereno oslanjanje: prihvatiti točno, uhvatiti krivo.

Što Ductura uzima: ekran znaka dizajnira se protiv slijepog prihvaćanja. Profesor prvo vidi trenutak i kontekst, pa znak, pa suprotno objašnjenje, po redoslijedu iz osmoga kruga. U pilotu se ubacuju poznati pošteni procesi sa znakom i problematični bez znaka, pa se mjeri hvata li profesor pogrešku sustava. Stopa prihvaćanja znaka nije uspjeh, uspjeh je primjereno oslanjanje. Što ne uzima: tajno testiranje profesora u produkciji. Test prihvaćanja radi se u pilotu uz pristanak i obuku.

Izvori: https://www.koji.so/docs/ai-overreliance-automation-bias-research , https://resources.rework.com/libraries/cognitive-biases-at-work/automation-bias

### 32.5 Kartica pravila znaka

Kako radi: model card dokumentira namjenu, zabranjene uporabe, podatke, metrike po skupinama i ograničenja. Datasheet dokumentira podrijetlo i sastav podataka. Procjena učinka pita koga sustav pogađa i kako se šteta ublažava.

Što Ductura uzima: svako pravilo znaka ima karticu vidljivu fakultetu i studentu: što mjeri, što ne mjeri, na kojim je zadacima kalibrirano, ishodi po kanalu unosa i vrsti rada, poznati lažni uzroci, datum zadnje provjere i uvjet povlačenja. Korpus za podudaranje ima datasheet: izvor, pravna osnova, sastav, rupe. Kartica putuje s izvozom, pa odluka o znaku ostaje čitljiva godinama poslije. Što ne uzima: marketinšku karticu bez loših brojeva. Kartica bez lažnih znakova nije kartica.

Izvori: https://privacyprep.app/aigp-study-guide/domain-iii-understanding-how-to-govern-ai-development/documentation-standards , https://zi-yue-1129.github.io/ai-wiki/society/ethics/algorithmic-auditing/

### 32.6 Diferencijalna privatnost agregata fakulteta

Kako radi: agregat s filterima može otkriti jednu osobu usporedbom dvaju upita. Diferencijalna privatnost dodaje šum prema proračunu privatnosti epsilon, male skupine postaju neupotrebljive ili se ispuštaju, a svako objavljivanje troši proračun.

Što Ductura uzima: agregati za fakultet, znakovi po kolegiju, kanalu i ishodu, objavljuju se s pragom veličine skupine i, gdje treba, šumom i proračunom upita. Mali seminar ne dobiva tablicu iz koje se vidi jedan student. Student vidi vlastite podatke točno, fakultet vidi trend bez osobe. Što ne uzima: šum u pojedinačnom dosjeu studenta. Privatnost agregata ne mijenja evidenciju osobe.

Izvori: https://alan-turing-institute.github.io/tea-techniques/techniques/differential-privacy/ , http://algorung.com/privacy-engineering/pets/differential-privacy-intuition

### 32.7 Predregistracija pilota i pravila znaka

Kako radi: predregistracija vremenski bilježi hipoteze, metode i analize prije podataka, pa razdvaja potvrđivanje od istraživanja. Registrirani izvještaj recenzima plan prije rezultata.

Što Ductura uzima: pilot s fakultetom predregistrira se prije prvog znaka: pravila, pragovi, ishodi, analiza pravednosti, uvjeti zaustavljanja i što se smatra uspjehom. Promjena pravila usred pilota bilježi se kao odstupanje s razlogom, ne prepisuje plan. Izvještaj fakultetu pokazuje plan, odstupanja i rezultate, uključujući pravila koja su povučena. Što ne uzima: javnu objavu osjetljivih detalja pilota. Registar je ugovorni dokument, ne marketing.

Izvori: https://www.bna.org.uk/policy-advocacy/our-campaigns/credibility-in-neuroscience/preregistration-and-registered-reports.html , https://www.nature.com/nature/for-authors/registered-reports?error=cookies_not_supported&code=1182de50-f836-4e82-ab6e-6a461a237936

### 32.8 Protufaktični put popravka

Kako radi: protufaktično objašnjenje kaže što bi se moralo promijeniti za drugu odluku. Recourse traži izvedive radnje osobe, uz nepromjenjiva obilježja, i provjerava je li put jednako dostupan skupinama.

Što Ductura uzima: student uz znak dobiva izvediv put popravka, ne uputu kako izbjeći znak. Primjer: dodaj izvor, deklariraj pomoć, priloži bilješke, objasni uvoz, ponovno napiši odlomak u sesiji. Put ne smije tražiti promjenu kanala unosa, jezika ili prilagodbe. Trošak puta prati se po skupinama, jer pravilo može biti pravedno u pogreškama, a nepravedno u teretu popravka. Što ne uzima: savjet za igranje praga. Protufakt služi popravku rada, ne izbjegavanju evidencije.

Izvori: https://www.datasciencebase.com/supervised-ml/responsible-ml/counterfactual-explanations/ , https://praveentn.live/learn/concepts/counterfactual-explanations-and-algorithmic-recourse

### 32.9 Stilometrija kao granica, ne kao znak

Kako radi: stilometrija uspoređuje navike pisanja s poznatim uzorcima. Kratak tekst, promjena žanra, uređivanje drugoga, prerušavanje i skup kandidata bez pravog autora dižu lažne zaključke. Razlika stila ne kaže uzrok razlike.

Što Ductura uzima: stil se ne koristi kao znak autorstva u pilotu. Ako fakultet traži stilsku usporedbu, prikaz nosi uvjete: duljina uzorka, žanr, uređivanje, jezik i izričitu rečenicu da razlika nije dokaz AI ni tuđeg rada. Proces nastanka ostaje primarna evidencija, stil najviše pitanje za razgovor uz drugu evidenciju. Što ne uzima: profil studenta iz stila, podrijetlo, obrazovanje ili osobine. To je zabranjena uporaba na kartici pravila.

Izvori: https://afip.org/guides/stylometry-authorship-analysis/ , https://obsidaltv.com/glossary/forensic-linguistics-authorship-limits/

### 32.10 Proračun pogreške evidencije

Kako radi: SLO definira cilj pouzdanosti, proračun pogreške dopušteni neuspjeh, a burn rate brzinu trošenja proračuna. Alarm na simptom koji korisnik osjeća, ne na uzrok. Kad se proračun potroši, zaustavljaju se rizične promjene.

Što Ductura uzima: evidencija ima proračun pogreške: izgubljene sesije, kasni upisi, pad spremanja, krivi prikaz verzije. Fakultet vidi cilj, potrošnju i incidente koji pogađaju predaju. Kad evidencija gori prebrzo, znakovi se pauziraju jer log nije pouzdan, a rad studenta ne nosi posljedicu kvara sustava. Što ne uzima: cilj od sto posto kao obećanje. Pouzdanost se mjeri i priznaje.

Izvori: https://archidepth.io/learn/reliability-security/monitoring-and-alerting , https://sematext.com/glossary/slo-burn-rate/

### 32.11 Negativne kontrole i lažni znak kao podatak

Kako radi: negativna kontrola provjerava pojavljuje li se učinak i gdje ga ne bi smjelo biti. Ako se pojavljuje, mjerenje ili kontekst objašnjava nalaz, ne ciljani uzrok.

Što Ductura uzima: svako pravilo znaka testira se na procesima gdje problema po dizajnu nema: diktirani rad, rad iz predloška, tehnički rad s formulama, grupni rad s ulogama, rad na drugom jeziku. Znak u negativnoj kontroli zaustavlja pravilo. Zatvoreni lažni znakovi postaju kalibracijski skup s pristankom i anonimizacijom, ne sramota studenta. Što ne uzima: učenje pravila na dosjeima bez pravne osnove. Kalibracija ima datasheet i rok čuvanja.

Izvori: https://en.wikipedia.org/wiki/Decision_curve_analysis , https://www.bna.org.uk/policy-advocacy/our-campaigns/credibility-in-neuroscience/preregistration-and-registered-reports.html

### 32.12 Upravljanje promjenom pravila

Kako radi: kartica pravila, predregistracija i zamrznute verzije iz devetoga kruga traže postupak promjene: prijedlog, dokaz, odobrenje, datum stupanja, povratak na staro i obavijest pogođenima.

Što Ductura uzima: promjena pravila znaka prolazi kao promjena pravilnika, ne kao tiha postavka. Prijedlog nosi neto korist, pravednost po kanalu, opterećenje i negativne kontrole. Novo pravilo vrijedi za nove zadatke, stari znakovi čitaju se po staroj kartici. Povlačenje pravila obavještava fakultete koji su ga koristili i označuje znakove donesene pod njim. Što ne uzima: A/B testiranje znakova na studentima bez znanja fakulteta i etičkog pregleda.

Izvori: https://zi-yue-1129.github.io/ai-wiki/society/ethics/algorithmic-auditing/ , https://privacyprep.app/aigp-study-guide/domain-iii-understanding-how-to-govern-ai-development/documentation-standards

## 33. Nove jedinstvene funkcije, nastavak popisa od 157

157. Razredi odgovora unaprijed. Pogreška, rizično ponašanje i namjerno kršenje s predvidivim odgovorom po pravilniku. Faza 5.
158. Krivulja neto koristi pravila. Pravilo se uključuje samo ako pobjeđuje označi nikoga uz prag štete fakulteta. Faza 4 i 6.
159. Skup uvjerljivih objašnjenja znaka. Više objašnjenja ostaje otvoreno, širok skup vodi suzdržavanju i razgovoru. Faza 4.
160. Mjerenje primjerenog oslanjanja profesora. Pilot s poznatim lažnim i propuštenim znakovima, stopa prihvaćanja nije uspjeh. Faza 6.
161. Kartica pravila i datasheet korpusa. Namjena, zabranjene uporabe, ishodi po skupinama, uvjet povlačenja. Faza 4 i 6.
162. Privatni agregati fakulteta. Prag skupine, šum i proračun upita, pojedinačni dosje točan. Faza 6.
163. Predregistrirani pilot. Pravila, pragovi, analiza i zaustavljanje prije prvog znaka, odstupanja vidljiva. Faza 6.
164. Izvediv put popravka uz znak. Radnje studenta bez promjene prilagodbe, teret puta prati se po skupinama. Faza 5.
165. Stil samo uz uvjete i granicu. Bez znaka autorstva, razlika stila nije dokaz uzroka. Faza 4.
166. Proračun pogreške evidencije. Cilj, burn rate i pauza znakova kad log nije pouzdan. Faza 1 i 6.
167. Negativne kontrole pravila. Diktiranje, predložak, tehnički i grupni rad bez problema po dizajnu. Faza 4 i 6.
168. Promjena pravila kao pravilnik. Dokaz, odobrenje, novi zadaci, obavijest i povlačenje sa tragom. Faza 6.

## 34. Što je desetim krugom zatvoreno i što ostaje

Zatvoreno: znak kao intervencija u nastavi. Prvih devet krugova dalo je prikaz, tehniku, sadržaj, vjerodostojnost, standarde, regulaciju, prava, pristupačnost, arhivu, anotaciju, mjerenje, uzročnost, znanost pisanja, nesigurnost, postupak odlučivanja, valjanost i pravednost. Deseti krug dodaje pravednu kulturu, neto korist, skup objašnjenja, pristranost automatizacije, karticu pravila, privatnost agregata, predregistraciju pilota, put popravka, granicu stilometrije, proračun pogreške evidencije, negativne kontrole i upravljanje promjenom pravila.

Poštena granica: deset krugova, 168 funkcija. Ovaj krug dao je upravljački okvir koji nedostaje većini alata za plagijat i AI: pravilo se ne uključuje jer postoji, nego jer neto korist, pravednost i pouzdanost evidencije to dopuštaju. Ali funkcije se sada gomilaju na pilotu, kartici pravila i ugovoru. Jedanaesti krug vjerojatno daje novi naziv za uvjet koji već ima mjesto. Vrijednost daljnjeg istraživanja manja je od predregistriranog pilota s jednim pravilom, negativnim kontrolama i mjerenjem primjerenog oslanjanja profesora. Ostaje odluka Daniela da se istraživanje zatvori i funkcije 157 do 168 uđu u plan gradnje po fazama.

## 35. Proširenje istraživanja, jedanaesti krug 2026-12-24

Daniel je odabrao sve: jedanaesti krug i pregledniji dokument. Ovaj krug ne dodaje novu vrstu prikaza. Dodaje uvjete da replay bude vjeran, usporediv i siguran u uporabi: normalizacija vremena i satovi, shema događaja i njezina evolucija, deterministička rekonstrukcija, testiranje vjernosti, validnost procesnih mjera po kontekstu, nadzor čovjeka bez slijepog prihvaćanja i granica između evidencije, tumačenja i odluke.

### 35.1 Forenzička timeline analiza, normalizacija vremena

Kako radi: događaji iz više izvora spajaju se u jedan timeline tek nakon normalizacije vremena, uz izvorno vrijeme, vremensku zonu i provjeru pomaka sata. Metoda kreće od poznate činjenice, širi prozor oko nje, filtrira šum uz zapis što je isključeno i korelira isti događaj u više izvora. Zamke su vremenska zona koja izmišlja redoslijed i namjerno mijenjanje vremena.

Što Ductura uzima: svaki događaj nosi vrijeme poslužitelja, vrijeme klijenta, vremensku zonu i redni broj u logu. Replay se slaže po rednom broju i uzročnoj vezi, ne samo po satu uređaja. Filter događaja uvijek pokazuje koliko je događaja skriveno i zašto. Sidro pregleda je predaja, komentar mentora ili znak, pa se prozor širi prije i poslije. Što ne uzima: zaključak da blizina u vremenu dokazuje uzrok. Korelacija je pitanje za razgovor.

Izvori: https://pwnversity.online/en/dfir/dfir-timeline/ , https://www.plaintextsecurity.org/03-forensics/modules/07-timeline-analysis/ , https://hackersmanifest.com/dfir/09-timeline-analysis/

### 35.2 Validnost procesnih mjera pisanja po kontekstu

Kako radi: istraživanja keystroke procesnih podataka pokazuju da neke mjere prate vještinu pisanja, ali stabilnost i značenje ovise o školi, razredu, zadatku, žanru i kontekstu. Dio mjera je stabilniji, dio uglavnom mjeri prilagodbu zadatku. Zato se traže lokalna validacija, dovoljan uzorak i provjera pravednosti prije uporabe.

Što Ductura uzima: procesne mjere u sažetku nose kontekst zadatka, vrste rada, kanala unosa i razine AI. Prag se ne prenosi s jednog kolegija na drugi bez kalibracije. Pilot mjeri stabilnost iste mjere kroz zadatke istog studenta i razliku među kontekstima, pa se mjera koja uglavnom mjeri zadatak ne koristi kao znak. Što ne uzima: ocjenu vještine studenta iz ritma tipkanja.

Izvori: https://aclanthology.org/2026.aimecon-wip.46.pdf , https://educationaldatamining.org/edm2026/proceedings/2026.EDM.full-papers.105/index.html , http://link.springer.com/article/10.1186/s40862-026-00475-9

### 35.3 Podrijetlo, shema i reprodukcija

Kako radi: provenance zapisuje entitete, aktivnosti i agente, ulaze, verzije alata, parametre, redoslijed i okruženje. Razlikuje se od metapodataka, run loga, verzioniranja i same reprodukcije. Bez sheme i verzija, kasnija rekonstrukcija ovisi o sjećanju i tiho puca pri promjeni ulaza ili koda.

Što Ductura uzima: shema događaja ima verziju, svaka promjena sheme ima migraciju i test da stari log i dalje daje isti replay. Izvoz nosi verziju sheme, verziju pravila, verziju prikaza i otiske snimki. Test reprodukcije: isti log, ista shema i ista pravila moraju dati isti sažetak, iste markere i isti tekst na svakom koraku replaya. Što ne uzima: obećanje da reprodukcija dokazuje istinu procesa. Dokazuje da prikaz vjerno slijedi zapis.

Izvori: https://www.zubairkhalid.com/knowledge/bioinformatics/provenance-capture-bioinformatics , https://www.dlib.org/dlib/january17/wang/01wang.html

### 35.4 Nadzor čovjeka, suzdržavanje i osporivost

Kako radi: sustavi potpore odluci trebaju evidenciju iza tvrdnje, komunikaciju nesigurnosti, provjeru pristranosti, validaciju izlaza, privatnost i ljudsko odobrenje. Kvaliteta suzdržavanja važna je kao i točnost: kad evidencije nema, sustav eskalira umjesto da odgovori. Pilot mjeri može li korisnik naći evidenciju, uhvatiti ubačenu pogrešku i objasniti zašto je preporuku prihvatio ili odbio.

Što Ductura uzima: svaka tvrdnja sažetka ima link na trenutak, svaki znak ima suprotno objašnjenje i put žalbe, a sustav se suzdržava kad je evidencija tanka. Obuka profesora uključuje namjerno ubačen lažni znak i propušten problem, pa se mjeri primjereno oslanjanje iz desetoga kruga. Što ne uzima: objašnjenje koje samo povećava povjerenje bez provjere. Objašnjenje mora voditi do evidencije.

Izvori: https://www.computersciencejournals.com/ijecs/special-issue/2026.v8.i4S.B.345 , https://scixa.com/en/article/hybrid-human-ai-oversight-regimes-and-their-risks-a-study-in-trade-offs

### 35.5 Vjernost replaya kao zaseban test

Kako radi: replay je tvrdnja da rekonstrukcija odgovara zapisu. Vjernost se testira usporedbom snimke i rekonstrukcije na svakom koraku, skokom na marker, filterom, izvozom i ponovnim uvozom, na velikom radu i na slaboj vezi. Pogreška prikaza nije pogreška studenta.

Što Ductura uzima: zlatni logovi za test: pošten rad, diktiran rad, grupni rad, tehnički rad, rad s prekidom veze i rad s uvozom vlastitog nacrta. Svaki ima očekivani sažetak, markere i tekst po koraku. Promjena prikaza koja mijenja zaključak prolazi isti pregled kao promjena pravila. Što ne uzima: vizualnu sličnost kao dokaz. Test je tekst, redoslijed, marker i izvoz.

## 36. Nove jedinstvene funkcije, nastavak popisa od 169

169. Dvostruko vrijeme događaja. Vrijeme poslužitelja, vrijeme klijenta, zona i redni broj, replay po redoslijedu i uzroku. Faza 1.
170. Vidljiv filter. Svaki filter pokazuje koliko je događaja skriveno i zašto, bez tihog sužavanja evidencije. Faza 4.
171. Sidro i prozor pregleda. Predaja, komentar ili znak kao sidro, širenje prozora prije i poslije uz zapis. Faza 4.
172. Kontekst mjere uz svaki broj. Zadatak, vrsta rada, kanal unosa i razina AI uz procesnu mjeru. Faza 2 i 4.
173. Kalibracija po kolegiju. Prag se ne prenosi bez lokalne provjere stabilnosti i pravednosti. Faza 6.
174. Verzija sheme događaja. Shema, migracija i test da stari log daje isti replay. Faza 1 i 5.
175. Test reprodukcije prikaza. Isti log i pravila daju isti sažetak, markere i tekst po koraku. Faza 3 i 5.
176. Tvrdnja s linkom na trenutak. Nema rečenice sažetka bez skoka u evidenciju. Faza 2.
177. Suzdržavanje uz razlog. Tanko evidencije vodi stanju nedovoljno evidencije, ne znaku. Faza 4.
178. Obuka s ubačenom pogreškom. Profesor vježba hvatanje lažnog znaka prije pilota. Faza 6.
179. Zlatni logovi vjernosti. Pošten, diktiran, grupni, tehnički i offline rad kao testni skup. Faza 3 i 6.
180. Promjena prikaza kao promjena pravila. Prikaz koji mijenja zaključak prolazi pregled, karticu i obavijest. Faza 6.

## 37. Što je jedanaestim krugom zatvoreno i što ostaje

Zatvoreno: vjernost i uporaba. Prvih deset krugova dalo je prikaz, tehniku, sadržaj, vjerodostojnost, standarde, regulaciju, prava, pristupačnost, arhivu, anotaciju, mjerenje, uzročnost, znanost pisanja, nesigurnost, postupak, valjanost, pravednost i upravljanje pravilom. Jedanaesti krug dodaje normalizaciju vremena, vidljiv filter, kontekst mjere, kalibraciju po kolegiju, verziju sheme, test reprodukcije, tvrdnju s linkom, suzdržavanje, obuku s pogreškom, zlatne logove i promjenu prikaza kao promjenu pravila.

Poštena granica: jedanaest krugova, 180 funkcija. Dokument je sada pregledniji s navigacijom, tablicom krugova i prioritetom za pilot na vrhu. Daljnji krug vjerojatno daje novi naziv za uvjet koji već ima mjesto. Vrijednost je sada u gradnji pilot jezgre i predregistriranom pilotu s jednim pravilom, negativnim kontrolama, zlatnim logovima i mjerenjem primjerenog oslanjanja profesora.


## 38. Proširenje istraživanja, dvanaesti krug 2026-12-24

Daniel je tražio i dvanaesti krug. Ovaj krug uzima područja koja prethodnih jedanaest nisu pokrila kao sustav: biološku putovnicu sportaša s individualnim rasponom, specifične razloge nepovoljne odluke, kronologiju značajnih događaja, pregled nakon akcije, pravilo prikaza pregled pa detalji, prijevod i naknadno uređivanje po segmentu, proces programiranja po snimkama, elektronički laboratorijski dnevnik, lanac opskrbe softvera i namjeru citata. Zaključak: Ductura ne uspoređuje studenta s populacijom, nego rad s njegovim vlastitim tijekom, svaka nepovoljna oznaka ima specifičan razlog, a replay je kronologija značajnih događaja, ne popis svega.

### 38.1 Biološka putovnica, student kao vlastita referenca

Kako radi: Athlete Biological Passport prati markere istog sportaša kroz vrijeme. Adaptivni model predviđa individualni raspon, atipičan nalaz nije optužba nego okidač za stručni pregled, prvo jedan stručnjak, pa panel, uz objašnjenje sportaša.

Što Ductura uzima: ritam i način rada uspoređuju se s vlastitim ranijim radovima istog studenta u istom kolegiju, ne s prosjekom razreda. Odstupanje od vlastitog obrasca, na primjer nagli prijelaz s diktiranja na velike blokove bez revizije, razlog je za razgovor, ne nalaz. Prvi rad nema povijest, pa nema ni usporedbe. Što ne uzima: biometrijski profil studenta, prag u postotku i zaključak iz jednog odstupanja. Individualna referenca smanjuje lažne znakove, ali ne dokazuje autorstvo.

Izvori: https://www.lexology.com/library/detail.aspx?g=a70d3c36-7549-474c-834e-ba744f90da4d

### 38.2 Specifični razlozi nepovoljne odluke

Kako radi: kod odbijanja kredita razlozi moraju biti specifični, glavni i istiniti prema faktorima koji su stvarno bodovani. Nije dovoljno reći interni standard ili nedovoljan rezultat. Više od četiri razloga obično ne pomaže.

Što Ductura uzima: svaki znak studentu daje najviše četiri specifična razloga vezana uz stvarne događaje, na primjer blok od 900 riječi bez revizije 12. prosinca, citat dodan bez izvora, deklaracija promijenjena nakon predaje. Razlog koji nije u logu ne smije se prikazati. Profesor vidi iste razloge. Što ne uzima: generički razlog sumnjiv proces. To je interni standard pod drugim imenom.

Izvori: https://labs.pol.finance/guides/adverse-action-reasons-machine-learning

### 38.3 Kronologija značajnih događaja, ne popis svega

Kako radi: kronologija u zaštiti djece nije prepisivanje dosjea. Samo značajni događaji, činjenično, s izvorom, radnjom, ishodom i analizom, uključujući pozitivne događaje i praznine. Obrazac se vidi tek kad se agencije spoje.

Što Ductura uzima: sažetak nastanka je kronologija značajnih događaja: početak, izvor, komentar, revizija, blok, deklaracija, predaja, svaki s radnjom i ishodom. Pozitivni događaji, revizija nakon komentara i ispravljen citat, ulaze ravnopravno. Praznina se označuje kao praznina. Što ne uzima: kronologiju kao procjenu studenta. Kronologija podupire analizu, nije zamjena za razgovor.

Izvori: https://chat.org.uk/guides/safeguarding-chronology.html

### 38.4 Pregled nakon akcije, učenje bez krivnje

Kako radi: after action review pita redom što je trebalo biti, što se dogodilo, zašto je razlika i što sljedeći put zadržati ili promijeniti. Činjenice prije uzroka, proces ne osoba.

Što Ductura uzima: nakon predaje student i mentor mogu napraviti kratak pregled procesa iz loga: plan iz zadatka, stvarni tijek, razlika i jedna stvar za zadržati i jedna za promijeniti na sljedećem radu. To pretvara evidenciju u nastavu. Što ne uzima: pregled kao priznanje. Sudjelovanje i sadržaj ne smiju postati dokaz u postupku znaka bez pravila fakulteta.

Izvori: https://institutionalmemorylab.com/guides/after-action-review

### 38.5 Pregled prvo, detalji na zahtjev

Kako radi: Shneidermanova mantra: overview first, zoom and filter, then details-on-demand, uz relate, history i extract. Pregled smanjuje traženje i pokazuje obrazac, detalji dolaze kad ih čitatelj zatraži.

Što Ductura uzima: prvi ekran je oblik cijelog nastanka, timeline sužava, događaj otvara detalje, relate povezuje citat, komentar i odlomak, history vraća prethodni pogled, extract izvozi odabrano. Na mobitelu to znači jedan pogled odjednom. Što ne uzima: mantra kao dokaz. To je pravilo dizajna, testira se s profesorima mjerenjem vremena do točnog zaključka.

Izvori: https://usefuldatatips.com/tips/visualization/visual-information-seeking-mantra

### 38.6 Prijevod po segmentu, podrijetlo svake rečenice

Kako radi: strojno prevođenje i naknadno uređivanje rade po segmentu. Svaki segment nosi izvor, motor i verziju, memoriju prijevoda, terminologiju, sirovi izlaz, ljudsku izmjenu i razlog. Ocjena kvalitete nije presuda.

Što Ductura uzima: za rad na drugom jeziku i deklariranu AI pomoć razine 2 i 3, odlomak nosi podrijetlo: studentov nacrt, prijedlog alata, studentova izmjena, prihvaćeno ili odbijeno. Profesor vidi koliko je student mijenjao, ne samo da je alat korišten. Što ne uzima: postotak strojnosti teksta. Podrijetlo segmenta je evidencija, ne ocjena.

Izvori: https://skill.re/course/skill-re/localization-l3/the-quality-record-and-provenance/

### 38.7 Proces programiranja, snimka pri svakom pokretanju

Kako radi: istraživanje programiranja bilježi snimku koda pri svakom kompajliranju i pokretanju, s izlazom i pogreškama. Napredak se čita iz međustanja, ne samo iz predanog koda. Inkrementalni razvoj znači mali korak pa test.

Što Ductura uzima: za tehnički i programski rad događaji su pokretanje, test, pogreška, formula i crtež, svaki sa snimkom stanja. Replay pokazuje kako je rješenje raslo i gdje se student zaglavio, što je nastava, ne nadzor. Što ne uzima: ocjenu stila razvoja kao znak. Veliki korak bez testa nije dokaz tuđeg koda.

Izvori: https://jadud.com/dl/pdf/2006-icer-jadud.pdf , http://stanford.edu/~cpiech/bio/papers/pyramidChallenge.pdf

### 38.8 Laboratorijski dnevnik, izvorni zapis i razlog izmjene

Kako radi: elektronički laboratorijski dnevnik drži izvorni zapis, audit trail sa starom i novom vrijednosti, tko, kada i zašto, potpis sa značenjem i pregled audit traila prije odobrenja. ALCOA plus traži pripisivo, čitljivo, istodobno, izvorno, točno, potpuno, dosljedno, trajno i dostupno.

Što Ductura uzima: ispravak deklaracije, citata ili podatka rada nikad ne prepisuje izvor. Stara vrijednost, nova vrijednost, razlog i vrijeme ostaju vidljivi studentu i profesoru. Potpis predaje kaže što znači: autorstvo, deklaracija ili odobrenje mentora. Što ne uzima: farmaceutsku regulaciju kao tvrdnju. Obrazac zapisa da, oznaka usklađenosti ne bez pregleda.

Izvori: https://labsoftwareguide.com/eln-compliance/

### 38.9 Lanac opskrbe same aplikacije

Kako radi: SLSA i SBOM dokazuju od čega je softver građen, tko ga je gradio i je li artefakt isti kao izvor. Potpisana atestacija povezuje izvor, gradnju i artefakt.

Što Ductura uzima: fakultet može provjeriti koju verziju aplikacije i pravila je student koristio u trenutku predaje, s popisom komponenti i potpisom gradnje. Kad se pravilo ili prikaz promijeni, stari rad čita se po staroj verziji. Što ne uzima: sigurnosnu tvrdnju bez provjere. Atestacija je evidencija gradnje, ne pen test.

Izvori: https://craci.com/slsa

### 38.10 Namjera citata, zašto je izvor tu

Kako radi: CiTO opisuje odnos citata: koristi metodu, koristi podatke, podupire, osporava, ispravlja, daje pozadinu. Isti izvor može imati više odnosa.

Što Ductura uzima: pri dodavanju citata student bira namjeru iz kratkog popisa, metoda, podaci, potpora, osporavanje, pozadina. Replay citata kroz vrijeme tada pokazuje gradi li se argument ili se izvori lijepe na kraju. Mentor vidi namjeru uz trenutak dodavanja. Što ne uzima: automatsko zaključivanje namjere iz teksta kao činjenicu. Namjera je studentova izjava, provjerljiva u razgovoru.

Izvori: https://link.springer.com/article/10.1186/2041-1480-1-S1-S6

## 39. Nove jedinstvene funkcije, nastavak popisa od 181

181. Vlastita referenca studenta. Odstupanje od vlastitog obrasca u istom kolegiju, bez usporedbe s razredom i bez biometrije. Faza 4 i 6.
182. Najviše četiri specifična razloga znaka. Svaki vezan uz stvaran događaj, generički razlog zabranjen. Faza 4.
183. Kronologija značajnih događaja. Događaj, radnja, ishod i analiza, pozitivni događaji i praznine ravnopravno. Faza 2.
184. Pregled procesa nakon predaje. Plan, stvarni tijek, razlika, zadržati i promijeniti, bez krivnje. Faza 5.
185. Pregled, sužavanje, detalji, povezivanje, povijest pogleda i izvoz odabranog kao pravilo sučelja. Faza 2 i 3.
186. Podrijetlo odlomka po segmentu. Nacrt, prijedlog alata, studentova izmjena, prihvaćeno ili odbijeno. Faza 3 i 4.
187. Tehnički replay po pokretanju. Kod, test, pogreška, formula i crtež sa snimkom stanja. Faza 3.
188. Ispravak bez prepisivanja. Stara i nova vrijednost, razlog, vrijeme i značenje potpisa. Faza 1 i 5.
189. Verzija aplikacije i pravila uz predaju. Popis komponenti i potpis gradnje, stari rad po staroj verziji. Faza 1 i 6.
190. Namjera citata pri dodavanju. Metoda, podaci, potpora, osporavanje, pozadina, vidljiva u replayu. Faza 2 i 3.
191. Atipičan nalaz kao okidač, ne optužba. Prvo pregled konteksta, pa razgovor, panel tek u postupku fakulteta. Faza 4 i 5.
192. Razlog znaka istinit prema logu. Test uklanjanja razloga, stabilnosti i smjera prije uključivanja pravila. Faza 4 i 6.

## 40. Što je dvanaestim krugom zatvoreno i što ostaje

Zatvoreno: odnos prema studentu kao osobi s vlastitim obrascem, specifičnost razloga, kronologija umjesto popisa, učenje nakon predaje, pravilo sučelja, podrijetlo segmenta, tehnički proces, ispravak bez prepisivanja, lanac opskrbe aplikacije i namjera citata.

Poštena granica: dvanaest krugova, 192 funkcije. Ovaj krug dao je tri stvari koje mijenjaju proizvod: vlastitu referencu umjesto populacije, najviše četiri specifična razloga i kronologiju značajnih događaja kao sažetak. Ostalo su važni obrasci koji se slažu na postojeće ekrane. Trinaesti krug vjerojatno daje novi naziv za uvjet koji već ima mjesto. Vrijednost je sada u gradnji pilot jezgre: paritet pogleda, kronologija, replay, znak sa specifičnim razlozima i predregistrirani pilot.

## 41. Proširenje istraživanja, trinaesti krug 2026-12-24

Daniel je tražio i trinaesti krug, nakon upozorenja da se stvari počinju ponavljati. Ovaj krug zato uzima samo područja koja prethodnih dvanaest nisu pokrila kao sustav: kazališni prompt book i cue listu, željezničko blokiranje ruta, SRE proračun pogreške, farmakovigilanciju i validaciju signala, transparentnu recenziju bez odluke prihvaćanja, kliničko odstupanje od protokola i CAPA, emulaciju ciljanog ispitivanja i besmrtnost vremena, povjeravanje aktivnosti u medicinskom obrazovanju, arhivski izvorni redoslijed i upravljanje promjenom u procesnoj sigurnosti. Zaključak: znak nije događaj nego signal koji prolazi validaciju, nemoguć prijelaz u logu je pogreška sustava a ne studenta, a svaka privremena promjena pravila ima rok isteka.

### 41.1 Prompt book, cue lista i izvještaj o izvedbi

Kako radi: prompt book je glavni zapis predstave, tekst s blokiranjem, cue oznakama, odlukama s proba i izvještajima. Svaki cue ima broj, odjel, točan okidač u tekstu, standby upozorenje i go trenutak. Nakon izvedbe piše se show report: trajanje, odstupanja, tehnički problemi i sigurnosne napomene. Knjiga mora raditi i za zamjenu koja predstavu nikad nije vidjela, stare stranice izlaze, promjene se datiraju.

Što Ductura uzima: Nastava uživo i sesija s mentorom imaju cue plan: standby je najava komentara ili provjere, go je trenutak kad mentor ulazi u rad. Svaka mentorska intervencija ima broj, okidač i razlog, a nakon sesije nastaje kratak izvještaj o odstupanjima od plana. Zamjenski mentor iz zapisa vidi cijeli tijek bez usmene predaje. Što ne uzima: režiju studenta. Cue je intervencija mentora, ne naredba studentu kako pisati.

Izvori: https://help.cuepad.app/guides/how-to-make-a-prompt-book , https://bozzedelteatro.it/common-stage-management-paperwork-mistakes-and-how-to-avoid-them/

### 41.2 Željezničko blokiranje, nemoguć prijelaz je pogreška sustava

Kako radi: interlocking je stroj stanja koji sprječava sukobljene rute. Signal smije pokazati slobodno tek kad je ruta slobodna, skretnice postavljene i zaključane, a sukobljene rute isključene. Uvjeti se ne trguju, svi moraju vrijediti zajedno. Kvar vodi u najograničenije stanje, fail-safe.

Što Ductura uzima: stanja rada, zadatka, deklaracije i predaje imaju tablicu dopuštenih prijelaza. Predaja bez deklaracije, ocjena prije predaje, zatvaranje znaka bez objašnjenja studenta i izvoz bez prava sukobljene su rute i sustav ih ne dopušta. Ako se nemoguć prijelaz ipak nađe u logu, to je dokaz pogreške sustava ili migracije, nikad znak protiv studenta, i replay ga označuje kao kvar evidencije. Što ne uzima: sigurnosnu certifikaciju željeznice. Obrazac tablice uvjeta da, tvrdnja o sigurnosti ne.

Izvori: https://railwayengineering.no/chapters/13-signal-and-interlocking-system/ , https://en.wikipedia.org/wiki/Electronic_interlocking

### 41.3 Proračun pogreške, znak troši povjerenje

Kako radi: SRE proračun pogreške je dopuštena nepouzdanost u razdoblju. Brzina trošenja, burn rate, mjeri koliko se brzo proračun troši, alarmi kombiniraju dugi i kratki prozor. Kad se proračun potroši, politika unaprijed dogovorena zaustavlja izdanja osim popravaka, dok se pouzdanost ne vrati.

Što Ductura uzima: svako pravilo znaka ima proračun lažnih znakova po kolegiju i semestru, dogovoren s fakultetom prije pilota. Brzo trošenje, na primjer znak na svakom diktiranom radu u tjedan dana, automatski pauzira pravilo i otvara pregled, bez čekanja žalbi. Pauza je vidljiva studentima i profesoru, s razlogom. Što ne uzima: proračun kao kvotu sumnje. Proračun štiti studente od pravila, ne daje pravo potrošiti ga.

Izvori: https://treehouseintheforest.nl/fundamentals/observability/error-budgets-and-burn-rate-alerts.html , https://02ops.com/en/learn/operate/sre-error-budget-policy

### 41.4 Validacija signala, detekcija nije zaključak

Kako radi: farmakovigilancija odvaja detekciju, validaciju, analizu, procjenu i akciju. Statistička disproporcionalnost kaže samo da se par lijek i događaj prijavljuje češće nego što se očekuje, ne dokazuje uzročnost i nema nazivnik izloženosti. Validacija pita ima li dovoljno dokaza za daljnju analizu, uz kvalitetu slučajeva, alternativne uzroke i dosljednost niza slučajeva.

Što Ductura uzima: veliki blok, podudaranje i izmišljen citat su detekcija. Prije nego znak dođe profesoru, prolazi validaciju: kvaliteta loga, kanal unosa, deklarirana razina AI, alternativna objašnjenja i je li isti obrazac već zatvoren kao pošten. Tek validiran znak postaje razlog za razgovor, nevalidiran ostaje u evidenciji sustava i student ga ne nosi. Što ne uzima: disproporcionalnost prema razredu kao znak. Bez nazivnika i uz pristranost prijavljivanja to je generator hipoteza, ne nalaz.

Izvori: https://qppv.com/signal-validation , https://qppv.com/data-sources-for-signal-management

### 41.5 Transparentna recenzija, procjena odvojena od odluke

Kako radi: eLife je ukinuo odluku prihvaćanja ili odbijanja nakon recenzije. Recenzije i procjena značaja i snage dokaza objavljuju se uz rad, autor odgovara točku po točku, revizija dobiva novu procjenu, autor odlučuje o konačnoj verziji.

Što Ductura uzima: mentorska procjena procesa odvojena je od ocjene i od postupka znaka. Student vidi recenziju, odgovara točku po točku s poveznicom na trenutak u replayu i reviziju, nova procjena zamjenjuje staru uz vidljivu povijest. Procjena kaže snagu evidencije nastanka, ne presudu o autorstvu. Što ne uzima: javnu objavu studentskog rada i recenzije. Transparentnost vrijedi unutar kolegija, ne prema internetu.

Izvori: https://elifesciences.org/inside-elife/54d63486/elife-s-new-model-changing-the-way-you-share-your-research , https://pmc.ncbi.nlm.nih.gov/articles/PMC9584602/

### 41.6 Odstupanje od protokola i CAPA, popravak sustava

Kako radi: kliničko ispitivanje dokumentira svako odstupanje od protokola, važno odstupanje je ono koje utječe na prava, sigurnost ili pouzdanost podataka. Odgovor je razmjeran: objašnjenje, analiza uzroka, korektivna i preventivna akcija CAPA i provjera da akcija radi. Ponavljanje istog odstupanja postaje ozbiljno nepridržavanje sustava, ne zbroj krivnji pojedinaca.

Što Ductura uzima: odstupanje od pravila kolegija, zadatka ili deklaracije klasificira se po učinku na evidenciju, ne po sumnji. Kad se isto odstupanje ponavlja kod više studenata, otvara se CAPA na zadatak, uputu ili aplikaciju, s provjerom učinka u sljedećem zadatku. Studentovo objašnjenje dio je zapisa, prikrivanje je teže od odstupanja. Što ne uzima: regulatorne prijave i kazne kliničkih ispitivanja. Ljestvica razmjernosti da, pravni okvir ne.

Izvori: https://crln-practice-lab.crln-learn.com/learn/unblinded-clinical-staff-training/02-regulatory-requirements-and-compliance/what-happens-when-it-goes-wrong , https://legalclarity.org/fda-guidance-on-protocol-deviations-in-clinical-trials/

### 41.7 Ciljano ispitivanje, vrijeme nula i besmrtnost vremena

Kako radi: emulacija ciljanog ispitivanja prvo napiše protokol zamišljenog pokusa, pa ga preslika na opažene podatke. Uvjeti ulaska, dodjela i početak praćenja moraju se poklopiti u vremenu nula. Ako se skupina određuje budućim događajem, nastaje besmrtno vrijeme, razdoblje u kojem se događaj po definiciji ne može dogoditi, i zaključak je pristran iako je račun točan.

Što Ductura uzima: svaka usporedba procesa u pilotu ima vrijeme nula, trenutak dodjele zadatka, i skupinu određenu tada, ne kasnijim ponašanjem. Student koji je predao ne smije se uspoređivati sa studentom koji je odustao kao da su imali isto vrijeme. Analiza pilota piše protokol prije podataka, s uvjetima, praćenjem i kontrastom. Što ne uzima: uzročnu tvrdnju o AI razini iz opaženog loga bez dizajna. Replay pokazuje slijed, ne učinak.

Izvori: https://pmc.ncbi.nlm.nih.gov/articles/PMC11598638/ , https://www.bmj.com/node/1118464

### 41.8 Povjeravanje aktivnosti, nadzor koji se smanjuje

Kako radi: entrustable professional activity je jedinica stvarnog posla koju mentor povjerava studentu na razini nadzora, od promatranja, preko izravnog i neizravnog nadzora, do samostalnog rada i nadzora drugih. Odluka je o aktivnosti u kontekstu, ne o osobi općenito, i gradi se iz više promatranja.

Što Ductura uzima: mentor povjerava aktivnosti pisanja, na primjer samostalan izbor izvora, citiranje, reviziju nakon komentara i deklariranje AI pomoći, svaku na razini nadzora. Razina raste s evidencijom iz replaya i razgovora, pada samo uz obrazloženje. To je nastava i povjerenje, odvojeno od ocjene i znaka. Što ne uzima: razinu povjeravanja kao dokaz autorstva. Povjerenje je odluka mentora, ne mjerenje teksta.

Izvori: https://www.stfm.org/media/tizklhf4/20_entrustment.pdf , https://www.creatrixcampus.com/blog/ultimate-guide-entrustable-professional-activities

### 41.9 Izvorni redoslijed, studentov poredak je evidencija

Kako radi: arhivistika čuva provenijenciju i izvorni redoslijed, respect des fonds. Zapisi istog stvaratelja ne miješaju se s tuđima, redoslijed koji je stvaratelj dao čuva se jer je sam evidencija odnosa i načina rada. Opis prati raspored, ne nameće novi.

Što Ductura uzima: studentove bilješke, izvori, nacrti i poglavlja čuvaju njegov redoslijed i grupiranje, replay ga ne preslaguje u uredan tijek koji se nije dogodio. Filtrirani i sortirani pogledi označeni su kao izvedeni, izvorni redoslijed uvijek je dostupan. Grupni rad ne miješa fondove autora, doprinos ostaje pripisan. Što ne uzima: arhivsku trajnost bez roka. Izvorni redoslijed čuva se koliko i log, po pravilu zadržavanja fakulteta.

Izvori: https://libraryguides.unh.edu/special-collections-and-archives/how-are-archives-organized , https://www2.archivists.org/news/2002/statement-of-principles-for-the-custard-project

### 41.10 Upravljanje promjenom, privremeno ima rok isteka

Kako radi: management of change odlučuje prije provedbe je li promjena prihvatljiva, što dodiruje, tko odobrava i što se mora ažurirati prije puštanja. Privremena promjena ima istu provjeru kao trajna, plus datum isteka, odgovornu osobu za uklanjanje i provjeru povratka na osnovu. Zamjena u istovjetno jedina je iznimka.

Što Ductura uzima: promjena zadatka, pravila AI, roka ili praga znaka usred kolegija prolazi upravljanje promjenom: što se mijenja, koga dodiruje, od kada vrijedi, kako se studenti obavještavaju i što se događa s radovima u tijeku. Privremeno pravilo, na primjer blaži prag za jedan zadatak, ističe samo i replay pokazuje koje je pravilo vrijedilo u kojem trenutku. Što ne uzima: industrijsku razinu odobravanja za svaku sitnicu. Razmjernost po učinku na studente.

Izvori: https://ieptc.com/en/energy-industry-encyclopedia/management-of-change , https://www.pharmacheme.in/articles/management-of-change/

## 42. Nove jedinstvene funkcije, nastavak popisa od 193

193. Cue plan mentora. Standby i go intervencije s okidačem i razlogom, izvještaj o sesiji za zamjenskog mentora. Faza 3 i 5.
194. Tablica dopuštenih prijelaza. Sukobljena stanja sustav ne dopušta, nemoguć prijelaz u logu je kvar evidencije, ne znak. Faza 1 i 4.
195. Proračun lažnih znakova. Brzina trošenja pauzira pravilo automatski, pauza vidljiva studentu i profesoru. Faza 4 i 6.
196. Validacija signala prije znaka. Detekcija, validacija, analiza, procjena i akcija odvojeni, nevalidiran signal student ne nosi. Faza 4.
197. Procjena procesa odvojena od ocjene. Recenzija, odgovor studenta točku po točku s replay poveznicom, nova procjena uz povijest. Faza 5.
198. Klasifikacija odstupanja po učinku. Ponavljanje otvara CAPA na zadatak ili aplikaciju s provjerom učinka. Faza 4 i 6.
199. Vrijeme nula pilota. Skupina određena pri dodjeli zadatka, protokol analize prije podataka, bez besmrtnog vremena. Faza 6.
200. Povjeravanje aktivnosti pisanja. Razina nadzora po aktivnosti, raste s evidencijom, odvojeno od ocjene i znaka. Faza 5.
201. Izvorni redoslijed studenta. Njegovo grupiranje i slijed čuvaju se, izvedeni pogledi označeni, fondovi autora odvojeni. Faza 1 i 2.
202. Upravljanje promjenom pravila. Privremeno pravilo s rokom isteka, replay pokazuje pravilo važeće u trenutku. Faza 4 i 6.
203. Fail-safe evidencije. Kvar loga vodi u najograničenije stanje, bez znaka i bez predaje dok se evidencija ne provjeri. Faza 1.
204. Signal bez nazivnika nije nalaz. Disproporcionalnost prema razredu smije samo predložiti provjeru pravila, nikad znak studentu. Faza 4 i 6.

## 43. Što je trinaestim krugom zatvoreno i što ostaje

Zatvoreno: intervencija mentora kao cue, nemogući prijelazi kao kvar sustava, proračun lažnih znakova s automatskom pauzom pravila, validacija signala prije znaka, procjena odvojena od ocjene, odstupanje i CAPA, vrijeme nula pilota, povjeravanje aktivnosti, izvorni redoslijed i upravljanje promjenom s istekom privremenog pravila.

Poštena granica: trinaest krugova, 204 funkcije. Ovaj krug dao je četiri stvari koje mijenjaju proizvod: validaciju signala prije znaka, proračun lažnih znakova koji pauzira pravilo, nemoguć prijelaz kao kvar evidencije i privremeno pravilo s rokom isteka. Ostalo su važni obrasci koji se slažu na postojeće ekrane. Četrnaesti krug vjerojatno daje novi naziv za uvjet koji već ima mjesto. Vrijednost je sada u gradnji pilot jezgre: paritet pogleda, kronologija, replay, validiran znak sa specifičnim razlozima, proračun lažnih znakova i predregistrirani pilot s vremenom nula.
