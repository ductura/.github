# Ductura · izvedba AR0–AR6

[Plan područja 8](posluzitelj-infrastruktura-i-ci.md) → [faze, ovisnosti i povrat](arhitektura-razrada.md) → radni koraci. Vrijede [PLAN.md](../PLAN.md) §§3–7 i 12, INT-10 / DAN-887, A01–A10 i ED-43. Osnova je ductura/.github na `a46eb12de181ffed9cd940f61ebbcb7ec8475701` (#463). Status se vodi samo u kvačicama izvornog priloga. Ovdje se razrađuju postojeća 21 zadatka bez promjene prioriteta i ovlasti.

## Što učiniti prvo

1. AR0.1 provjeriti na novim revizijama. Postojeći V2 je povijesni dokaz. Ako je V1 crven, prvo prijaviti i otkloniti pad prema planu. Dok se čeka, pripremiti ogledne podatke i popis uvoza bez promjene proizvoda.
2. AR0.2 snimiti očekivani tok i stvarne razlike. AR0.3 izmjeriti početno stanje. Izostanak uređaja bilježiti kao nedostupan rezultat.
3. Nakon AR0 voditi dva odvojena niza, AR1 i AR2. U AR2 se najprije reproducira ponašanje. Promjena ugovora dorade čeka AR1 i SRV-ED43-DORADA-POSALJI. AR3 čeka oba niza, AR4 samo AR1. AR5 čeka AR3 i AR4. AR6 zaključuje provjeru.
4. Redoslijed unutar faze određen je oznakama zadataka. Ako u zadatku nema dokazanog kvara ili koristi, priložiti mjerenje i obrazložiti zadržavanje postojećeg rješenja. Ne otvarati PR samo radi promjene broja datoteka.

## Pravila izvedbe i troška

Jedna odgovorna sesija po promjeni. Astra razrađuje zahtjeve, rubne slučajeve i odluke. Python i Node izračunavaju popise, usporedbe i izvještaje iz iste revizije. Luna ili Sol samo za izdvojenu ponovljivu provjeru kada skripta nije dovoljna. Neovisni pregled kritične promjene ostaje obvezan. Ne slati cijele repozitorije u drugi model. Dijeliti ID, relevantne putanje i sažetak razlike. Ne spajati optimizaciju, promjenu ugovora i preuređenje sučelja u isti PR.

Za svaki dokaz navesti ID, repo i puni SHA, naredbu ili ID CI izvođenja, verzije alata, ulazni scenarij, očekivano i opaženo, rezultat, odgovornu ulogu i pregledatelja. Izvještaji ispod su predloženi nazivi novih artefakata. Čuvati ih u odobrenom privatnom prostoru bez kolačića, stvarnih radova, korisničkih identiteta i sadržaja zahtjeva. U prilog upisati vezu na dokaz tek nakon pregleda. Izmjena zahvaćene revizije zahtijeva ponovnu provjeru. Svaka faza nasljeđuje postupak povrata iz [razrade](arhitektura-razrada.md).

## Polazište za usporedbu · 2. siječnja 2027.

| Izvor | Pregledana revizija |
|---|---|
| WEB · Institution_front_web_chrome | `33d3730a11219811737a06044948d73d1986d53e` |
| SRV · Institution_server | `04410df9ad4445821b7c2571e921cfd71d3e2cf0` |
| Preloader | `eeb56e6d8d2eb68875cb0a6df42172c8bad2ccbc` |

- [Pohranjeni V2](https://github.com/ductura/Institution_front_web_chrome/actions/runs/52897865176) navodi WEB fd3b0be5 i SRV f759080b. Obje su revizije drukčije. Ni server de8846bd iz WEB e2e/sistem/pins.json ne odgovara pregledanom SRV-u.
- U OpenAPI opisu je 1.026 operacija. Paket 3.3.0 ima 427, dopuna 947, zajedničkih 426. Unija pokriva 948. Razlika je 78, u ranijem presjeku 76. Razvrstati svaki ID prije zaključka o nedostatku.
- Statički pregled WEB-a obuhvatio je 4.669 datoteka i 13.118 jedinstvenih usmjerenih parova datoteka. Dva prolaza dubinom po grafu i obrnutom grafu daju osam jako povezanih komponenti s više od jednog člana, ukupno 25 datoteka, najveća ima devet. Izbrojeno je šest veza student → nastavnik i 26 u obrnutom smjeru. Tipove i odgođene uvoze tek treba odvojiti od veza pri pokretanju.
- Lokalna provjera sintetičkih pravila i samoprovjera izračuna statistike prošle su. Izvedba na stvarnom stogu, aktualni V2 i mjerenja na uređajima ostaju otvoreni.

## AR0 · Polazište

### AR0.1 · Zamrznuti revizije i provjeriti V1/V2

**Orkestrator · WEB/.github/workflows/sistem.yml, e2e/sistem/pins.json i e2e/vs-run/vs-run.json**

1. GitHubom očitati glave sva tri maina, točne push provjere, ci-ok i obveznost provjere. Zabilježiti verzije Nodea, upravitelja paketa, ugovora, OpenAPI te sažetke zaključanih datoteka.
2. Usporediti sha.web, sha.server i sha.preloader s manifestom. Za svako odstupanje ponoviti INT-10 preko Preloadera na izoliranom stogu s PostgreSQL-om i oglednom prijavom. Sačuvati PID prije i poslije restarta.
3. U kopiji dokaza zamijeniti jednu reviziju. Validator mora odbiti i takav ok=true. Provjeriti potvrdu primitka, ponavljanje i ID, reviziju, tekst i hash u čistom kontekstu.

**Prihvat.** V1 je potvrđen, a V2 vrijedi za sva tri ista SHA-a. Ako zaštita grane nije vidljiva, zabilježiti neprovjereno.

**Dokaz** `manifest.json + vs-run.json`

### AR0.2 · Dokazati tok jednog rada

**WEB i QA · e2e/sistem/zlatni-put-1-student.sistem.ts, zlatni-put-2-mentor.sistem.ts i dorada.sistem.ts**

1. Stvoriti izmišljeni kolegij K1, zadatak Z1, studenta S1, mentora M1 i nepovezanog S2. Pripremiti odvojene kontekste i zabilježiti početno stanje bez predaje.
2. S1 uređuje R1 i predaje P1. M1 otvara P1, komentira i vraća. S1 otvara doradu R2 i predaje P2. Nakon ponovne prijave usporediti tekst P1 i P2, identifikatore, ovlasti i vidljive akcije.
3. Nakon svakog prijelaza S2 pokušava otvoriti isti rad kroz sučelje i izravnu poveznicu. M1 prije prve potvrde ne smije vidjeti privatni nacrt. Provjeriti da P1 ostaje čitljiv i nepromijenjen.

**Prihvat.** Za svih pet prijelaza evidentirane su očekivane i stvarne ovlasti svih triju osoba. Razliku prijaviti kao blokadu zahvaćenog toka.

**Dokaz** `tok.csv`

### AR0.3 · Snimiti ovisnosti i brzinu

**WEB i QA · e2e/sistem/perf-budzet.sistem.ts, perf-mjera.ts i perf-budzet.json**

1. Izvesti operationId i popis lokalnih uvoza s putanjama. Za svaki rub označiti tip, statički ili dinamički uvoz. Izračunati jako povezane komponente prije i poslije uklanjanja veza koje postoje samo u tipovima.
2. Za svaki uređaj provesti 20 valjanih pokušaja u svježem kontekstu. Zadržati istu mrežu i obnoviti isti dokument prije pokušaja. Mjeriti od navigacije do spremnosti, od prve tipke do vidljive promjene i od pokretanja reprodukcije do prve promjene teksta.
3. Provjeriti da je prvi znak stvarno upisan i da se reprodukcija pomaknula. Neuspjehe čuvati zasebno. Za 20 sortiranih uzoraka medijan je prosjek 10. i 11., a p95 je 19. vrijednost. Emulaciju označiti odvojeno.

**Prihvat.** Najmanje 60 valjanih pokušaja i 180 mjera uz uređaj, verziju, mrežu i sirove vrijednosti. Postojeći normalizirani CI pragovi ostaju zasebni.

**Dokaz** `uvozi.csv + ciklusi.json + uzorci.csv`

## AR1 · API ugovori

### AR1.1 · Razvrstati svaku API operaciju

**SRV i WEB · openapi/v1.json, src/client/package.json i src/client/migration-contracts.generated.json**

1. Pročitati stvarno zaključani paket, zabilježiti integritet i izdvojiti operacije iz sva tri izvora. Provjeriti duplicirane i prazne ID-eve prije spajanja.
2. Napraviti puni vanjski spoj po ID-u i dodatno usporediti metodu i putanju. Svaku razliku povezati s potrošačem, odgovornom ekipom, razlogom, odlukom i datumom pregleda.
3. Isti put s drugom metodom i isti ID na drugom putu moraju biti zasebni nalazi. Nepostojanje doslovnog uvoza nije dokaz da se operacija ne koristi.

**Prihvat.** Svi ID-evi imaju status, uključujući operacije prisutne samo u klijentu. Zbrojevi se slažu s ulazima i nema nerazvrstanih razlika.

**Dokaz** `operacije.csv`

### AR1.2 · Provjeriti kompatibilnost podataka

**SRV · server/contracts/openapi.test.ts i WEB src/client**

1. Za spremanje, primitak, predaju i doradu pripremiti po jedan valjan zahtjev, uspješan odgovor i dokumentiranu pogrešku. Razriješiti reference na sheme i zadržati razliku između izostavljenog polja i null.
2. Usporediti stari klijent s novim serverom i novi klijent s podržanim serverom. Razvrstati promjene po smjeru zahtjeva i odgovora. Ako treba prijelaz, prvo proširiti server kompatibilnim odgovorom.
3. Simulirati novo obvezno polje zahtjeva, uklonjeno polje odgovora, promjenu tipa i nepoznat kod pogreške. Klijent ne smije proglasiti spremanje uspješnim bez valjane potvrde.

**Prihvat.** Svaka nekompatibilnost ima reproducirani primjer, red izdanja i prethodnu kompatibilnu kombinaciju. ED-43 ostaje blokiran dok njegov ugovor nije potvrđen.

**Dokaz** `kompatibilnost.json`

### AR1.3 · Uvesti provjeru i smanjiti dopune

**CI i WEB · provjera ugovora te generator migracijskih opisa**

1. Pokrenuti determinističku usporedbu bez mreže na zaključanim ulazima. Izvještaj prikazuje razliku po ID-u. Prihvaćene iznimke imaju datum i vlasnika.
2. Prvo usporediti rezultat s ručnim pregledom AR1.1. Zatim provjeru uključiti u postojeći CI. Premjestiti jednu skupinu na objavljeni paket, regenerirati dopunu i provjeriti sva mjesta poziva.
3. Namjerna promjena metode mora srušiti provjeru. Ponovljena generacija mora dati jednak izlaz. Ne ukloniti dopunu koju još traži podržani klijent.

**Prihvat.** Sačuvani su očekivani pad i zeleni prolaz na čistom ulazu, bez promjene pravila zaštite grane. Za neuspjelu skupinu vratiti dopunu.

**Dokaz** `ci-ugovori.json`

## AR2 · Predaja i oporavak

### AR2.1 · Odvojiti slanje od potvrđene predaje

**WEB i SRV · e2e/sistem/predaja-ponovno-citanje.sistem.ts i server/database/my-unconfirmed-submission-receipt.test.ts**

1. Nacrtati prijelaze nacrt → čeka → šalje → ishod nepoznat → potvrđeno ili sukob. Za svaki navesti tko ga pokreće, što je trajno zapisano i koje gumbe vidi korisnik.
2. Povezati pokušaj s korisnikom, radom i revizijom. Potvrdu provjeriti prema ugovoru prije uklanjanja lokalne kopije. Razdvojiti potvrdu spremanja od potvrde predaje.
3. Dostaviti zakašnjelu potvrdu za staru reviziju. Noviji nacrt mora ostati dostupan i ne smije dobiti status predanog rada.

**Prihvat.** Svaki prijelaz ima test. Bez odgovarajuće potvrde nema oznake uspjeha, brisanja nacrta ni otvaranja pregleda predanog rada.

**Dokaz** `prijelazi.csv`

### AR2.2 · Ponoviti slanje bez duplikata

**Integracijski QA · e2e/sistem/predaja-prekid.sistem.ts i SRV server/database/my-submission-confirmation-code.test.ts**

1. Prekinuti vezu prije upisa, poslije upisa prije primitka i za vrijeme ponavljanja. Za svaki slučaj zapisati broj pokušaja i trajnih zapisa prije oporavka.
2. Ponoviti isti zahtjev nakon dvoklika, ponovnog učitavanja, ponovne prijave istog korisnika i stvarnog restarta. Provjeriti da se vraća izvorna potvrda.
3. Poslati izmijenjen sadržaj pod istim ključem u testnoj bazi. Očekivati odbijanje bez prepisivanja. Nakon promjene računa blokirati nastavak tuđeg reda.

**Prihvat.** Jedna logička predaja ima jedan trajni zapis i isti primitak. Za prekid prije upisa očekivati nula zapisa do uspješnog ponavljanja.

**Dokaz** `prekidi.csv`

### AR2.3 · Razriješiti sukob i doradu

**WEB i mentorstvo · e2e/sistem/dorada.sistem.ts i predaja-izvoz-revizije.sistem.ts**

1. Otvoriti isti ogledni rad na A i B. Odspojiti B, na A spremiti noviju reviziju pa vratiti B s drukčijim tekstom. Sačuvati obje verzije za usporedbu.
2. Razriješiti sukob i predati P1. Mentor vraća na doradu. Iz R2 predati P2. Provjeriti vezu svake potvrde s verzijom i stanje nakon ponovnog otvaranja.
3. Stara kartica ne smije prepisati P2. Komentar vezan uz P1 ne smije se neoznačeno preseliti u P2. Ponoviti provjeru za S2.

**Prihvat.** Nema tihog gubitka. P1 se može rekonstruirati, P2 ima novu potvrdu, a svježa sesija prikazuje ispravno stanje i dopuštene akcije.

**Dokaz** `revizije.json`

## AR3 · Jezgra editora

### AR3.1 · Zabilježiti postojeće ponašanje prijenosa

**Editor · packages/editor-core/src/sync/runner/evidence-transport.ts**

1. Popisati ulaze i izlaze browserTransport, stvaranje protokola, provjeru primitka, otkazivanje i odluku o ponavljanju. Sačuvati očekivanja kao test prije premještanja.
2. Zadati valjan primitak, prekid, istek prijave, sukob, nevaljanu potvrdu i ograničenje učestalosti. Usporediti proslijeđene bajtove i stanje reda.
3. Testirati 426 u dvije kartice i 429 s Retry-After. Promjena protokola jedne kartice ne smije zahvatiti drugu. Ne ponavljati slanje prije isteka zadane odgode.

**Prihvat.** Za svaki ishod poznati su sljedeće stanje, broj poziva i uvjet nastavka. Svi slučajevi prolaze na staroj implementaciji ili je odstupanje evidentirano prije izdvajanja.

**Dokaz** `prijenos-prije.json`

### AR3.2 · Izdvojiti mrežni prijenos iz jezgre

**Editor i WEB · packages/editor-core/src/sync/runner i packages/app/src/host**

1. Definirati minimalno sučelje za slanje nepromijenjenog sadržaja, signal prekida i provjereni rezultat. Tipove iz mrežnog klijenta prevesti na granici WEB-a.
2. Stvarni prijenos sastaviti u WEB-u pri otvaranju sesije. Za test jezgre koristiti zamjenski prijenos bez preglednika. Zadržati životni vijek protokola po kartici.
3. Pokrenuti istu tablicu ishoda iz AR3.1 za stvarni i zamjenski prijenos. Ne slati podatke kroz dvije implementacije istodobno.

**Prihvat.** Za isti ulaz dobiveni su isti bajtovi, stanje, broj poziva i odluka o ponavljanju. Test jezgre prolazi bez mreže i globalnog objekta preglednika.

**Dokaz** `usporedba-prijenosa.json`

### AR3.3 · Prijeći na novo sučelje i zaštititi granicu

**WEB i CI · packages/editor-core i src/client**

1. Pronaći pozivatelje, prebaciti jedan put stvaranja sesije i provjeriti zatvaranje rada tijekom slanja. Potom prenijeti preostale putove.
2. Analizirati izravne uvoze, alias putanje, ponovne izvoze i dinamičke uvoze. Pokrenuti AR2 s redom nastalim prije promjene.
3. U testnom uzorku uvesti zabranjenu vezu. Provjera mora pasti. Zatvaranje i ponovno otvaranje rada ne smije stvoriti drugog aktivnog pošiljatelja za isti pokušaj.

**Prihvat.** Nula izravnih uvoza iz src/client u jezgri. Ponovljena matrica AR2 prolazi bez gubitka podataka i bez izmjene formata postojećeg reda.

**Dokaz** `granica-jezgre.json`

## AR4 · Granice uloga

### AR4.1 · Razvrstati veze među ulogama

**WEB · packages/app/src/host/student i teacher**

1. Za svaki par iz AR0.3 pronaći uvezeni simbol, putanju, vrstu uvoza, vlasnika i korištene ovlasti. Prvo pregledati MentorshipRequestPage.tsx → teacher/key-dates i AssignmentCards.tsx → student/home.
2. Odlučiti pripada li simbol zajedničkoj domeni, zajedničkom prikazu ili isključivo jednoj ulozi. Za zadnju skupinu predložiti prosljeđivanje podataka i akcija iz uloge.
3. Ponoviti analizu nakon uklanjanja uvoza tipova. Za tvrdnju o ciklusu prikazati zatvoren put od iste datoteke do nje same.

**Prihvat.** Svaki rub ima odluku i vlasnika. Zbroj odluka odgovara osvježenom popisu, uključujući iznimke i njihove rokove.

**Dokaz** `uloge.csv`

### AR4.2 · Izdvojiti zajedničke funkcije bez širenja ovlasti

**WEB · teacher/key-dates, student/home i zajednički prikazi reprodukcije**

1. Testirati isti datum prije roka, na granici, nakon roka i pri promjeni ljetnog vremena. Izdvojiti samo čistu logiku formatiranja i stanja bez pristupa korisničkoj sesiji.
2. Zasebno izdvojiti zajednički izračun položaja reprodukcije. Zadržati u ulozi dobavu podataka, identitet autora, prikaz privatnih bilježaka i dopuštene naredbe.
3. Usporediti oba prikaza prije i poslije na istim podacima. Provjeriti prijelaz sesije i anonimnu recenziju prije odobrenja.

**Prihvat.** Prikazi daju iste dopuštene rezultate. Zajednički modul ne uvozi student ili teacher, ne odlučuje o ovlastima i ne dohvaća dodatne podatke.

**Dokaz** `zajednicke-funkcije.json`

### AR4.3 · Provjeriti ovlasti i trajno ograničiti uvoze

**WEB, SRV i QA · e2e/sistem/zlatni-put-2-mentor.sistem.ts i zlatni-put-3-ustanova.sistem.ts**

1. Pripremiti vlasnika, drugog studenta, dodijeljenog i nedodijeljenog mentora te administratora s točno zadanim opsegom. Za svakoga navesti smije li čitati, mijenjati ili komentirati.
2. Provjeriti sučelje, izravnu poveznicu i odgovarajući API za svaku kombinaciju. Uvesti provjeru novih međusobnih uvoza i povratnih veza iz zajedničkog modula.
3. Nakon odjave i promjene korisnika provjeriti povratak u povijesti preglednika. Nedopušten odgovor ne smije sadržavati tekst rada, autora ili privatnu bilješku.

**Prihvat.** Svi zabranjeni pristupi odbijeni su i na serveru. Nema novih ciklusa ni neodobrenih uvoza. Iznimka s isteklim rokom ruši provjeru.

**Dokaz** `ovlasti.csv + rubovi-poslije.json`

## AR5 · Velike komponente

### AR5.1 · Pronaći trošak koji korisnik osjeća

**WEB i QA · StudentToolbar.tsx, WorkEditorPage.tsx i teacher/n09/ReplayPage.tsx**

1. Za svaku komponentu povezati graf uvoza s izgrađenim paketima, mrežnim zapisom, vremenom izvršenja i dugim zadacima glavne dretve. Početne vrijednosti 170, 126 i 117 su brojevi veza.
2. Usporediti hladno otvaranje, prvo uređivanje i pokretanje reprodukcije. Zabilježiti trenutak kad element postane upotrebljiv. Za svako usko grlo formulirati jednu hipotezu i mjeru uspjeha.
3. Ponoviti snimanje bez proširenja preglednika i uz jednaku brzinu mreže. Ne pripisivati trošak odgođenom dijelu koji se u promatranom toku uopće nije učitao.

**Prihvat.** Svaki kandidat ima trag do izvršenog koda i korisničke radnje ili obrazloženu odluku da se preskoči. Prije zahvata zapisati cilj i toleranciju.

**Dokaz** `profil.csv`

### AR5.2 · Izdvojiti samo dokazano skupe dijelove

**WEB · editor/toolbar/StudentToolbar.tsx, student/WorkEditorPage.tsx i teacher/n09/ReplayPage.tsx**

1. Prvo izdvojiti naredbe iz prikaza alatne trake uz očuvan odabir teksta. Zasebno razdvojiti životni ciklus dokumenta, potom upravljanje reprodukcijom. Svaki zahvat uvjetovati nalazom AR5.1.
2. Za rijedak dijalog usporediti početno i odgođeno učitavanje. Definirati ponašanje pri čekanju i ponovni pokušaj ako dio aplikacije nije dostupan.
3. Tijekom učitavanja zatvoriti dijalog ili promijeniti rad. Provjeriti da se stari dijalog ne otvori nad novim radom, da se fokus vraća i da poništavanje i prečaci i dalje rade.

**Prihvat.** Svaki PR ima jednu hipotezu, usporedbu i neovisan povrat. Bez opravdanog dobitka zadržati prethodni način učitavanja.

**Dokaz** `promjena-po-komponenti.csv`

### AR5.3 · Potvrditi dobitak na tri uređaja

**QA · WEB e2e/sistem/perf-budzet.sistem.ts i docs/ci/perf-budzet.md**

1. Pripremiti kratki i dugi ogledni rad. Po reviziji provesti 3 uređaja × 2 duljine × 2 stanja predmemorije × 20 ponavljanja. Početnu reviziju dopuniti za kombinacije koje AR0 nije mjerio.
2. Za istovjetne parove izmjenjivati redoslijed stare i nove verzije. Računati promjenu p95 kao 100 × (novo − staro) / staro. Nultu osnovu iskazati apsolutno.
3. Ponoviti pri rotaciji, dodiru, promjeni sesije i gubitku mreže. Prijaviti neuspjele pokušaje i nestabilne serije. Ne objedinjavati sporiji mobitel s računalom u jedan prosjek.

**Prihvat.** 240 valjanih pokušaja po reviziji. Ako su potvrđeni pragovi iz AR5, ciljani p95 pada barem 10 %, a ostale mjere rastu najviše 5 % po uređaju. Zasebno mora proći postojeći CI.

**Dokaz** `usporedba.csv`

## AR6 · Završna provjera

### AR6.1 · Provesti A01–A10 na usklađenim glavama

**Orkestrator i QA · PLAN.md §6 i faza3-provjere-razrada.md**

1. Očitati stvarne revizije. Za svaki A01–A10 preuzeti uvjet iz važećeg plana i imenovati izvršitelja. Ne pretpostaviti da je deset provjera pokriveno jednim zelenim poslom.
2. Potvrditi V1 pa V2 s ponovljenim INT-10 i pohranjenim dokazom. Nakon toga provjeriti V3 na tri uređaja, uključujući tipkovnicu, kontrast i fokus.
3. Usporediti revizije prije i nakon izvođenja. Ako se neka glava promijenila, zadržati povijesni izvještaj i ponoviti zahvaćene provjere prije prihvata.

**Prihvat.** Svaka stavka ima rezultat i poveznicu, a V1–V3 imaju aktualne dokaze prema PLAN.md. Preskočeni slučaj ostaje otvoren.

**Dokaz** `A01-A10.csv + vs-run.json`

### AR6.2 · Uvježbati povrat nakon predaje

**WEB, SRV i QA · izolirani stog iz AR0**

1. U testnom okruženju potvrditi P1, pripremiti neposlani nacrt i pokušaj bez primljenog odgovora. Snimiti broj zapisa, revizije i stanje reda.
2. Vratiti prethodni kompatibilni klijent uz isti testni server. Ponovno otvoriti dokument i uskladiti primitke prije slanja. Nastaviti na novijoj verziji i provjeriti obje revizije.
3. Simulirati nepodržanu verziju lokalnog reda. Zaustaviti slanje bez brisanja sadržaja. Prijaviti se kao drugi korisnik i provjeriti izolaciju. Ne vraćati migracije baze.

**Prihvat.** P1 ostaje čitljiv, nacrt postoji, pokušaj je razriješen točno jednom, nema pristupa tuđem radu. Zabilježiti trajanje i verzije kojima je povrat uspio.

**Dokaz** `proba-povrata.json`

### AR6.3 · Zaključiti nalaze i pripremiti odluku V4

**Vlasnici područja i neovisni pregledatelj · PLAN.md §§6, 7 i 12**

1. Za svako od pet područja priložiti prije i poslije, ostvareni učinak, preostali rizik, odgovornu osobu, uvjet povrata i vezu na provjeru. Razdvojiti završenu promjenu od zadržanog postojećeg stanja.
2. Provjeriti da je pregledana zadnja revizija svakog PR-a i da je ci-ok zelen. Popisati red spajanja po kompatibilnosti. Preloader ide zadnji ako se mijenjao.
3. Zastarjeli dokaz, otvorena kritična primjedba ili nepodudarnost SHA-a zaustavljaju zahvaćeni PR. Nakon spajanja provjeriti push CI i je li privatni graf preuzeo stvarnu reviziju.

**Prihvat.** Za svaki PR dokumentirati zasebnu odluku vlasnika prema V4. Bez automatskog spajanja, produkcijskog izdanja ili označavanja cijelog plana dovršenim na temelju jednog PR-a.

**Dokaz** `odluka.md`
