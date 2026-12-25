# Istodobno pisanje više osoba u istom radu: izvedba i zadaci

Datum: 24. 12. 2026. Temelj: vlasnikova odluka od 24. 12. 2026. da se gradi **sada**, ne nakon pilota. Prilog planu [PLAN-REPRODUKCIJA-I-EDITOR.md](../PLAN-REPRODUKCIJA-I-EDITOR.md). Kod je snimka `main` (WEB `5d6513013`, SRV `72afb3421`). Ovo je plan; ništa od njega nije u kodu.
Skraćenice: `MIG` = `srv/db/main/migrations/`, `ED` = `web/packages/editor-core/src/`, `ES` = `web/src/components/editor/evidence-session.ts`.

## 1. Preporuka u tri rečenice

Ostaje jedan rad i jedan lanac evidencije, a **poslužitelj određuje redoslijed promjena**. Tko zakasni, njegov editor preuzme tuđe promjene, svoje premjesti na novo mjesto i pošalje ih ponovno, bez pitanja „čija verzija vrijedi”. Za to se koristi gotov dodatak `prosemirror-collab` (MIT), jer naš zapis već čuva iste korake koje on premješta; Yjs bi tražio drugi zapis istog rada pokraj evidencije.

## 2. Kako danas radi

**Tko smije pisati.** Nastavnik bira način `shared_document`; tim ima 2 do 6 članova (`MIG 20261223260000_work_team_document.sql:51-52, 130-135`). Dokument tima je rad člana koji ga je prvi započeo, „nositelja” (`MIG 20261223380000_team_document_evidence.sql:7-13, 118-131`). Piše samo sadašnji član; provjera je pod bravom pri svakom slanju (isto, 464-481) i još jednom okidačem (173-198). Bivši član dobiva odgovor kao za tuđi rad. Zapise nastale dok je bio član zadržava (D-344).

**Zapis evidencije.**
- Editor bilježi svaki korak. Događaj se zatvara nakon 400 ms tišine, odsječak pokriva najviše 30 s (`ED/editor/capture.ts:56-62`).
- Odsječak nosi otisak prethodnog odsječka te otisak dokumenta prije i poslije svakog događaja (`ED/document/forensics/evidence-segment-v2.ts:75-128`). Računa se **na uređaju, prije slanja**, i takav se sprema u lokalni dnevnik (`ES:714-790`).
- Poslužitelj prima odsječak samo ako nastavlja točno na zadnje stanje: revizija, prethodni otisak, redni broj i otisak dokumenta (`srv/server/evidence/service.ts:415-428`; u bazi `20261223380000:571-592`). Zatim ponovi korake i usporedi ishod, najdulje 2 s (`service.ts:135, 185-202`), sprema cijeli tekst revizije i izdaje potvrdu.
- **Autor je po odsječku**: baza ga uzima iz sesije, ne od uređaja (`20261223380000:133-150, 687-693`). Potpisana potvrda navodi nositelja, ne autora (isto, 668).
- Predaja je moguća samo ako se dokument točno obnovi iz zapisa (pravilo 11). Predaje bilo koji član, svi dobivaju potvrdu (`MIG 20261224040000_team_submission.sql:6-29`).

**Kad dvoje piše.** Drugi dobiva `stale_base`, a uređaj prelazi u stanje sukoba i staje (`ES:202, 376-381, 897`). Osoba bira cijelu poslužiteljevu ili cijelu svoju verziju (`web/src/components/editor/conflict-resolution.ts:1-15`). Ugovor to izričito kaže: „Ništa se ne spaja automatski” (`srv/docs/contracts/work-team-v1.md:72`).

**Uživo za nastavnika.** Kartica svake sekunde šalje **cijeli** dokument (`web/src/client/live-publisher.ts:34, 198-202`), a nastavnik ga čita svake sekunde (`live-reader.ts:60-65`). Dva člana si međusobno prepisuju prikaz.

**Kartice i uređaji istog studenta.** Kartice istog preglednika čekaju u redu, jedna piše (`LocalDocument.tsx:948-960`). Dva uređaja završavaju u istom sukobu kao dva člana.

**Bez mreže.** Odsječci čekaju u dnevniku i šalju se redom. Poslužitelj sam označi one koji stignu više od 5 minuta kasnije (`srv/docs/contracts/evidence-received-offline-v1.md`). Oznaka ostaje točna i nakon premještanja, ako se zadrži izvorna minuta pisanja.

## 3. Što točno sprječava istodobno pisanje

| # | Prepreka | Dokaz |
| --- | --- | --- |
| 1 | Odsječak je zaključen na uređaju nad starim dokumentom; nakon tuđe promjene njegovi otisci više ne vrijede. Lokalni dnevnik čuva gotove odsječke, a ne promjene koje se mogu premjestiti | `ES:732-754` |
| 2 | Sukob zaustavlja pisanje i nudi samo sve ili ništa | `ES:202, 897` |
| 3 | Nema puta kojim član dobiva tuđe promjene dok piše. Poslužitelj nema ni WebSocket ni SSE | pretraga `srv/server` |
| 4 | Dodatak za oznake odlomaka tuđem novom odlomku daje **novu** oznaku, pa se dokumenti raziđu i zapis stane | `ED/editor/identity.ts:14-24, 572-601`; potvrđeno pokusom (§4) |
| 5 | Dva unutarnja koraka editora (`SetNodeIds`, `RepairRuns`) nemaju oblik za spremanje, pa se neposlane promjene ne mogu čuvati bez mreže | `ED/editor/storable-input.ts:122-128`, `identity.ts:462` |
| 6 | Popis izvora i naslovnica mijenjaju se kao cjelina: kad dvoje istodobno doda izvor, drugi briše prvog | `ED/editor/identity.ts:688, 716-717`, `capture.ts:297-309` |
| 7 | Tablica je jedan komad sa svim redcima, pa istodobno uređivanje dviju ćelija gubi jednu | `ED/editor/table-view.ts:2`, `extensions-v4.ts:435-437` |
| 8 | Brava za provjeru članstva je **po zadatku**, ne po timu, i pri izravnom potpisu traje dok servis za potpis ne odgovori. Svi timovi istog zadatka čekaju jedni druge | `MIG 20261219310000_work_team.sql:221-225`; `srv/server/database/commit-evidence.ts:243-274`; odgođeni potpis je isključen (`srv/docs/DEPLOY.md:63`) |
| 9 | Granice: izvoz 10 000 odsječaka, lanac i noćna provjera 20 000. Naizmjenično pisanje ih brzo troši (§5) | `evidence-export/format.ts:35`, `chain-source.ts:55` |
| 10 | Reprodukcija dijeli sesije pri svakoj promjeni `sessionId`, pa bi dvoje istodobno dalo tisuće „sesija”. Imena autora u čitanju reprodukcije nisam našao | `srv/docs/contracts/replay-sessions-v1.md`; `srv/server/evidence/replay.ts` |

## 4. Mali pokus koji sam već napravio

Dva editora s našom stvarnom shemom i dodacima, `prosemirror-collab` 1.3.1, naš zapisivač i naša obnova; sve u memoriji, samo osnovna shema v1, izmišljen tekst. Nije dokaz za v4/v5, bazu, mrežu ni brzinu.

- Bez ikakve prilagodbe rade: pisanje u raznim odlomcima, na istom mjestu, brisanje i podebljanje.
- **Enter jednog člana dok drugi piše ruši zapis** (`unsupported_step`) zbog prepreke 4. Kad dodatak preskoči tuđe korake, prolazi i to.
- 400 nasumičnih sudara dvaju pisaca (upis, brisanje, Enter, podebljanje) uz tu prilagodbu, u kojoj su za tuđe korake preskočeni **svi** dodaci editora: 392 dovršena, u svih 392 oba editora imaju isti tekst i obnova je točna. Osam je stalo: 5 kad premještena promjena više ne mijenja ništa, 3 jer se premješteni korak ne može zapisati. Za ta dva slučaja treba izričito ponašanje (IP-4).
- **Kad A obriše odlomak u kojem B upravo piše, B-ov tekst nestane bez traga.** Zato treba spašavanje teksta (IP-8). Kako se u tom slučaju ponaša Yjs, nisam isprobao.

Pokus je bio privremen; IP-1 ga ponavlja u repozitoriju.

## 5. Usporedba pristupa

| Mjerilo | A: poslužitelj određuje redoslijed (`prosemirror-collab`) | B: Yjs | C: zaključavanje odlomka |
| --- | --- | --- | --- |
| Točan autor | Svaki prihvaćeni odsječak ima jednog autora iz prijave. Postoji već danas | `clientID` označava uređaj, ne osobu; vezu s računom morali bismo graditi i štititi sami | Isto kao A |
| Lanac i točna obnova | Isti koraci, isti format, ista obnova; mijenja se samo trenutak kad se odsječak zaključi | Yjs ima vlastiti binarni zapis. Trebala bi dva zapisa istog rada ili nova evidencija; README upozorava da JSON ne čuva njegovu povijest | Bez promjene |
| Nedopušten sadržaj nakon spajanja | Korak se ne može primijeniti: vidimo ga i spasimo tekst | Dodatak sam izbacuje ono što ne odgovara shemi, dakle promjena bez autora | Ne nastaje |
| Bez mreže | Radi; nakon duge odsutnosti treba premjestiti mnogo koraka i pregledati spojeno | Najjači pristup | Ne radi: brava traži vezu |
| Rad od 100+ stranica | Dokument ostaje kakav jest; trošak je u broju odsječaka i slanja. Treba izmjeriti | Zapis raste s poviješću uređivanja, pa ga autori samo ublažavaju | Dobro |
| Uklonjen član | Odbija ga ista provjera kao danas | Treba posebna provjera svakog dodatka, jer se kasnija sinkronizacija inače spoji | Dobro |
| Poništavanje samo svojeg | Podržava naša postojeća povijest | Podržava, uz zamjenu povijesti | Dobro |
| Licenca | MIT, jedan mali paket | MIT, više paketa (`yjs`, `y-prosemirror`, poslužitelj) | Nema |
| Posao | Srednji: uređaj, dohvat promjena, prikaz | Velik: novi zapis, prijenos podataka, novi dokazi | Mali |
| Ispunjava odluku vlasnika | Da | Da | **Ne**: dvoje ne može u isti odlomak |

**Preporuka: A.** Zapis je srce proizvoda, a A ga ne mijenja. Prednost Yjs-a, rad bez poslužitelja, nama ne vrijedi, jer nam poslužitelj ionako treba za članstvo, potvrdu i predaju. C ostaje samo za tablice (§3, br. 7).

**Slaba točka A je broj odsječaka.** Autor je po odsječku, pa naizmjenično pisanje znači mnogo malih. Izračun, ne mjerenje: četiri člana koji neprekidno pišu i šalju svake 2 s potroše 10 000 odsječaka za oko 83 minute. Uz to se za svaku reviziju sprema cijeli tekst, a brisanje tih kopija nisam našao. Zato IP-1 to mjeri prije ostalog. Ako padne: poslužitelj prima sitne korake i sam slaže odsječke s autorom po događaju. To je nova verzija formata zapisa i bitno veći posao.

Kako brzo se vidi tuđi tekst: cilj 1 do 2 s, jer se prikazuje samo ono što je ušlo u zapis. Slovo po slovo bez čekanja tražilo bi drugi, nezapisani tok; ne preporučujem ga za prvu verziju.

Izvori: [prosemirror vodič, suradnja](https://prosemirror.net/docs/guide/#collab) (središnji redoslijed, premještanje, korak se nakon premještanja možda neće moći primijeniti), [referenca `collab`](https://prosemirror.net/docs/ref/#collab) (`receiveTransaction`; `sendableSteps` vraća i izvornu promjenu, pa se čuvaju izvor i vrijeme), [povijest](https://prosemirror.net/docs/ref/#history) (selektivno poništavanje), [M. Haverbeke o središnjem redoslijedu i CRDT-u](https://marijnhaverbeke.nl/blog/collaborative-editing-cm.html), [Yjs README](https://github.com/yjs/yjs) (MIT, rad bez mreže, rast zapisa), [y-prosemirror](https://github.com/yjs/y-prosemirror) (MIT, izbacivanje nedopuštenog sadržaja, poništavanje), [Render, WebSocket](https://render.com/docs/websocket) (veza ide na nasumičnu instancu i puca pri objavi).

## 6. Kako radi ono što se gradi

1. Uređaj drži zadnji **potvrđeni** dokument i popis svojih **neposlanih promjena** (korak, izvor, minuta). Odsječak se zaključi tek pred slanje, nad potvrđenim dokumentom.
2. Poslužitelj prihvati ili odgovori `stale_base`, kao danas. Uređaj tada dohvati odsječke od svoje revizije, provjeri ih, primijeni, premjesti svoje i pokuša ponovno.
3. **Pravilo protiv dvostrukog teksta:** ako odgovor izostane, isti se odsječak šalje ponovno bajt po bajt. Novi se slaže tek kad poslužitelj jasno kaže da stari nije primljen.
4. Tuđi koraci ulaze posebnim putem: ne bilježe se kao moji, ne ulaze u moje poništavanje i dodaci ih ne popravljaju.
5. Dok u radu piše samo jedna osoba, sve ostaje kao danas. Pojedinačni radovi se ne mijenjaju.

## 7. Što korisnik vidi

| Situacija | Ponašanje |
| --- | --- |
| Tko je tu | U gornjoj traci inicijali i imena članova koji imaju otvoren rad. Bez minuta, bez „zadnji put viđen”, bez povijesti. Nestaju 30 s nakon zadnjeg javljanja |
| Pokazivači | Tanka oznaka s imenom člana; boja nikad nije jedini znak. Može se isključiti. Ne sprema se i ne ulazi u evidenciju |
| Isti odlomak | Oboje pišu; oba teksta ostaju. Uz odlomak stoji „Ovdje piše i Ana” |
| Tablica, naslovnica | Uređuje jedna osoba odjednom: „Ana uređuje ovu tablicu”. Pravo istječe 30 s nakon zadnje izmjene ili prekida |
| Izvori | Dodavanje se spaja po pojedinom izvoru, nitko nikome ne briše |
| Poništi | Vraća samo moje promjene. Ako je tuđi tekst u međuvremenu ušao u moj odlomak, on ostaje |
| Netko obriše odlomak u kojem pišem | Poruka „Odlomak je obrisan dok ste pisali. Vaš tekst je sačuvan.” s gumbima „Vrati na kraj odlomka iznad” i „Kopiraj”. Isto vrijedi za moj već spremljen tekst i kad je obrisan samo dio odlomka |
| Prekid veze | Pišem dalje. Traka kaže „Bez veze. Vaše promjene čekaju, promjene drugih ne vidite.” |
| Povratak veze | Samo se spoji. Ako smo oboje mijenjali isti odlomak, dobiva oznaku „Provjerite spojeni odlomak”, a obje verzije ostaju dostupne. Dijalog „moje ili poslužitelj” ostaje samo kad spajanje ne uspije |
| Uklonjen iz tima | Pisanje staje odmah po prvom odbijanju. Neposlani tekst ostaje samo na uređaju i može se kopirati; u rad ne ulazi |
| Isti student, dva uređaja | U timskom radu isto spajanje, oba uređaja pod istim imenom |
| Čitač zaslona | Dolazak i odlazak te „Ana mijenja ovaj odlomak” najavljuju se mirno, najviše jednom u 10 s i nikad sadržaj. Tuđa promjena ne pomiče fokus ni čitanje. Popis prisutnih dostupan je tipkovnicom |
| Mobitel | Samo inicijali u traci i crta s imenom pri dodiru. Tuđi unos iznad ne smije pomaknuti redak koji pišem |
| Nastavnik uživo | Vidi zadnje prihvaćeno stanje zajedničkog rada. Ne vidi tko je prisutan ni pokazivače |
| Reprodukcija po osobi | Uz svaku promjenu ime člana i filtar „Prikaži promjene: svi / Ana / Ivo”. Trake abecedno, bez zbroja, postotka, trajanja i poretka |
| Predaja za grupu | Prije klika: „Predaje se rad cijelog tima.” Ako netko još piše ili ima nepotvrđeno, predaja nabroji imena i ponudi „Pričekaj” ili „Predaj ono što je spremljeno”. Nakon predaje svima se zaključava, a tko nije stigao ima svoj tekst sačuvan. Tuđa nepotpunost ne sprječava predaju (pravilo 11) |

## 8. Odluke i pravila koja se diraju

| Izvor | Što kaže danas | Što treba |
| --- | --- | --- |
| D-34 | „dokument uvijek ima jednog pisača” | **Dopuna:** vrijedi za pojedinačni rad; u timskom pišu svi članovi. Uz to jedno tehničko pravilo: nastavnikov prijedlog automatski primjenjuje samo jedan uređaj, inače se primijeni više puta |
| D-203 B1 | „Nema novog modela istodobnog uređivanja” | **Izmjena** novom odlukom od 24. 12. 2026. |
| D-78 | Grupni radovi izlaze iz pilota | Vlasnik je odlučio graditi sada. **Ulaze li i u pilot, nije rečeno** (§10) |
| Istraživanje grupnog rada §14, §15, §20 t. 6 | Živo pisanje je faza 6, preporučen Yjs | Zamijeniti vlastitom odlukom i ovim planom |
| `work-team-v1.md:72` | „Ništa se ne spaja automatski” | Izmjena ugovora |
| `docs/ARCHITECTURE.md` (retci o D-34 i „Yjs i pisanje više autora”), `FEATURES.md` S-12, `PROGRAM.md` | Jedan pisač, izvan pilota | Uskladiti s odlukom |
| D-24, D-96 | Odsječak do 30 s i do 2 MiB, bez vremena finijeg od minute | Bez promjene |
| D-56, D-143, D-239 | Reprodukcija prikazuje redoslijed; vrijeme samo za brzinu prikaza | Bez promjene. Prisutnost i pokazivači se **ne** spremaju |
| D-142, pravila 5 i 7 | Nastavnik i student vide isto | Bez promjene. Prikaz promjena po osobi mora biti isti članovima i nastavniku |
| PRODUCT §3 | Student ne smije „vidjeti tuđe radove ili tuđu evidenciju” | Dopisati iznimku: sadašnji član vidi zajednički rad i cijeli njegov zapis kao vlasnik (D-342; poslužitelj se usklađuje) |
| Pravilo 6 i 14 | Student prije rada zna što se vidi | Obavijest danas kaže da članovi vide promjene. Dopisati prisutnost i pokazivače te da svaki sadašnji član vidi cijelu reprodukciju zajedničkog rada, s ritmom pisanja i obrisanim tekstom, i dio prije svojeg ulaska (D-342, uz IP-14); tko je već potvrdio staru obavijest, taj se zadatak ne mijenja |
| Pravilo 8 | Svaka promjena ima autora | Vrijedi. Autor danas nije u potpisanoj potvrdi, samo u bazi; to rješava IP-13 |
| Pravilo 10 | Zapis bez mreže ostaje tako označen | Vrijedi i nakon premještanja, uz izvornu minutu |

## 9. Zadaci

Oko 400 redaka po PR-u. „U” = mijenja ugovor, „M” = migracija.

| Oznaka | Repo | Donosi | Ovisi o | Rizik | Gotovo kad | M / U |
| --- | --- | --- | --- | --- | --- | --- |
| **IP-1** | srv + web, samo plan i test | Plan napada (dvostruki tekst, uklonjen član, lažan autor, sat uređaja, prekid usred slanja, predaja usred pisanja) i pokus iz §4 u repou: sheme v4 i v5, prava baza, 2, 4 i 6 pisaca, rad od 100+ stranica | ničemu | kriticno | 10 000 nasumičnih sudara: isti tekst kod svih i točna obnova; izmjereno kašnjenje, broj odsječaka i veličina baze za sat pisanja. Zapisana odluka: A ide dalje ili prelazi na pričuvu iz §5. Prag za prolaz: 95 posto promjena vidljivo do 2 s | ne / ne |
| **IP-2** | Ductus | Odluka, dopune D-34, D-203 B1 i S-12, izmjena `work-team-v1.md` | IP-1 | kriticno | Nijedan dokument više ne kaže suprotno; vlasnik potvrdio tekst | ne / da |
| **IP-3** | web | Tuđi koraci ulaze posebnim putem: ne dobivaju nove oznake, ne bilježe se kao moji; svaki korak editora ima oblik za spremanje | IP-1 | kriticno | Enter, dijeljenje i spajanje odlomaka u dva editora daju iste oznake; zapis jednog pisca ostaje bajt po bajt isti | ne / ne |
| **IP-4** | web | Odsječak se slaže pred slanje iz neposlanih promjena; ponašanje kad promjena više ne mijenja ništa ili se ne može zapisati | IP-3 | kriticno | Nasumični test iz IP-1 bez ijednog prekida; izvor i minuta svake promjene sačuvani | ne / ne |
| **IP-5** | web | Lokalni dnevnik čuva potvrđeni dokument i neposlane promjene; prijelaz postojećih dnevnika | IP-4 | kriticno | Zatvaranje kartice u svakoj točki ne gubi i ne udvostručuje tekst; stari dnevnik se otvara | lokalna shema / ne |
| **IP-6** | srv | Dohvat promjena rada od zadane revizije, s autorom, samo za sadašnje članove | IP-2 | kriticno | Član dobiva točne bajtove; bivši član, drugi tim i druga ustanova dobivaju 404; pgTAP retci postoje | da / da |
| **IP-7** | srv | Slanje timova se više ne čeka međusobno: dijeljena brava za pisanje, isključiva za promjenu članstva | IP-1 | kriticno | Dva tima istog zadatka pišu usporedno; član se i dalje ne može ukloniti između provjere i zapisa | da / ne |
| **IP-8** | web | Automatsko spajanje umjesto sukoba u timskom radu; spašavanje teksta koji nestane s tuđim brisanjem, i neposlanog i već spremljenog | IP-5, IP-12a, IP-6, IP-17 | kriticno | Dva preglednika pišu u isti odlomak bez dijaloga; izgubljen odgovor ne daje dvostruki tekst; kad tuđe brisanje odnese moj tekst, i samo dio odlomka i kad je već spremljen, vidim što je nestalo i mogu to vratiti | ne / ne |
| **IP-9** | web + srv, dva PR-a | Izvori se spajaju pojedinačno; tablica i naslovnica imaju kratko pravo uređivanja | IP-8 | kriticno | Dva istodobno dodana izvora ostaju oba; istekla prava se oslobađaju; prekid ne zaključava trajno | da / da |
| **IP-10** | srv | Javljanje promjena bez stalnog ispitivanja: jedna otvorena veza s poslužitelja prema pregledniku, uz povratak na ispitivanje; radi s više instanci | IP-6 | kriticno | Promjena stiže do drugog člana unutar 2 s; uklonjenom članu veza se zatvara; za šestero pisaca ponovno izmjeren prag od 95 posto do 2 s; objava nove verzije ne gubi promjene. Razlog: 200 osoba s iste mreže uz jedno ispitivanje u sekundi doseže današnjih 12 000 zahtjeva u minuti (`institution-policy.ts:42, 71`) | da / da |
| **IP-11** | srv, pa web | Prisutnost i pokazivači; kratkotrajni podaci | IP-10 | kriticno (srv), obicno (web) | Nestaju za 30 s; ne postoje u izvozu, evidenciji ni zapisima; nastavnik ih ne dobiva | da / da |
| **IP-12a** | web | Poništavanje samo svojih promjena | IP-4 | kriticno | Poništi nikad ne briše tuđi tekst, ni kad je upisan u vlastito umetanje; nasumični test s dva pisca | ne / ne |
| **IP-12** | web | Čitač zaslona, tipkovnica, mobitel | IP-8, IP-11 | obicno | axe bez nalaza; provjera na 360 px i s jednim čitačem zaslona | ne / ne |
| **IP-13** | srv | Autor uz svaku promjenu u reprodukciji i sesije po osobi; popis autora vezan otiskom uz predaju i izvoz | IP-6 | kriticno | Provjera bez mreže otkriva zamijenjenog autora; stare predaje i izvozi čitaju se kao prije | da / da |
| **IP-14** | web | Reprodukcija s imenima i filtrom po osobi, isti prikaz nastavniku i članovima | IP-13 | obicno | Isti rad daje isti prikaz objema stranama; nema zbroja, postotka ni poretka | ne / ne |
| **IP-15** | srv + web, dva PR-a | Nastavnikov prikaz uživo iz zadnjeg prihvaćenog stanja; član više ne šalje cijeli dokument svake sekunde | IP-6 | kriticno | Dva člana pišu, prikaz ne skače unatrag; nakon predaje pokazuje predano | da / da |
| **IP-16** | srv + web, dva PR-a | Predaja dok drugi pišu: popis nespremnih, zaključavanje svima, sačuvan zakašnjeli tekst | IP-8, IP-11 | kriticno | Predani tekst je točno prikazana revizija; kasna promjena nije ni predana ni izgubljena | ne / da |
| **IP-17** | srv | Granice za dug rad: lanac, izvoz, noćna provjera i čuvanje kopija revizija prema brojkama iz IP-1 | IP-1 | kriticno | Timski rad najveće izmjerene duljine se predaje, izvozi i provjerava unutar roka od 30 s | ovisi / ovisi |
| **IP-18** | web + srv | Nastavnikovi prijedlozi u timskom radu primjenjuju se jednom; komentari ostaju na mjestu | IP-8 | kriticno | Dva otvorena uređaja, jedan prijedlog, jedna primjena s točnim izvorom | ne / ne |
| **IP-19** | web (`e2e/`) | Završna proba na stagingu: dva računala i mobitel, prekid veze, uklonjen član, predaja, reprodukcija; zatim uključivanje | svima | kriticno | Snimljen cijeli tok s izmišljenim osobama; prekidač uključen po ustanovi, zadano isključen | ne / ne |

Redoslijed: IP-1 → IP-2, IP-3, IP-7 → IP-4, IP-6 → IP-5, IP-12a, IP-13, IP-15 → IP-17 → IP-8, IP-10 → IP-9, IP-11, IP-14, IP-18 → IP-12, IP-16 → IP-19. IP-17 ide prije IP-8, a IP-7 je obvezan: tako je pokazalo mjerenje IP-1 (Institution_server#1961). IP-2 počinje kad nalaz IP-1 uđe u `main`. **Prvi vidljiv rezultat je IP-8:** dvoje piše u istom radu bez sukoba, uz obično ispitivanje svake sekunde. Do IP-19 sve stoji iza prekidača, a timski radovi rade kao danas.

Najviše rizika nose IP-4, IP-5 i IP-8 (gubitak ili udvostručen tekst). Ne raditi ih usporedno s drugim izmjenama `evidence-session.ts` i lokalnog dnevnika.

**Poništavanje ide prije prve stranice (pregled IP-3, Institution_front_web_chrome#3051).** Dok to nije riješeno, poništavanje vlastitog umetanja briše i tuđi tekst upisan u njega. Zato se poništavanje iz IP-12 izdvaja u **IP-12a**: nakon IP-4, a prije IP-8. Do IP-12a nijedna stranica ne poziva istodobno pisanje, ni iza prekidača; to vrijedi i za IP-4. Čuva ga test u `packages/editor-core/src/editor/foreign-steps.test.ts`, koji se miče tek s IP-12a. U IP-12 ostaju čitač zaslona, tipkovnica i mobitel.

## 10. Dvije točke koje vrijede ako vlasnik ne kaže drukčije

1. **Ulazi li istodobno pisanje u pilot ili se samo gradi sada?** D-78 i dalje drži grupne radove izvan pilota. Preporuka: gradi se sada, a u pilot ulazi tek kad IP-19 prođe.
2. **Smiju li članovi vidjeti tko je u radu i gdje piše?** To je nov podatak o studentima. Preporuka: da, samo članovi tima, bez spremanja, uz mogućnost isključivanja pokazivača; nastavnik ne vidi. Isto treba upisati u DPIA prije stvarnih studenata (D-55).

Sve ostalo je tehničko i ne čeka vlasnika.

## 11. Što nisam utvrdio

- Brzinu na stvarnoj bazi, servisu za potpis i stagingu; brojke u §5 su izračun.
- Ponašanje shema v4 i v5 pri premještanju; pokus je rađen na v1.
- Koliko instanci poslužitelja radi u produkciji; `render.yaml` broj ne navodi.
- Prezentacije i tablični radovi (vlastiti koraci i spremanje) nisu obuhvaćeni. Plan vrijedi za tekstualni rad.
- Kartica doprinosa za timski rad u v4 ne radi ni danas (`srv/server/evidence/team-document/README.md`, „Poznate granice”). To je zaseban posao.
