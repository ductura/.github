# Ductura Global Standard 2.1

Dopuna [§12.1 plana](../RAZRADA-5.0.md#g84-četiri-faze-provjere-ekrana) i [dizajna](../DIZAJN-PRAVILA.md#7-popisi-izbornici-i-dijalozi-u-aplikaciji) vrijedi za postojeće i nove ekrane svih uloga. Odobreni opseg ostaje granica izmjene. Pri neslaganju zaustavi prihvat, zapiši razliku i uskladi staru uputu. G86 određuje jednu sesiju za objavu i spajanje.

[Registar](REGISTAR.md) nastaje iz [kataloga](catalog.json) i [dokaza](evidence.json). Sačuvaj stabilne ID-ove, dodaj novi ekran na kraj i navedi stvarni scenarij. Katalog v153 potvrđuje nazive i putanje. Plan 1.0 određuje kontekste provjere, uključujući javne stranice. Pravo pristupa provjeri zasebno sa serverom.

## Vizualna provjera

### G87 Usporedba s uzorom
Zaključaj verziju i usporedi par za istu ulogu, stanje, temu, podatke i dimenzije. Spremi sažetak razlika, odluku pregledavatelja i privatnu poveznicu na snimke. Svako odstupanje riješi ili traži izričit prihvat prema G85. Ne osvježavaj uzor prema rezultatu testa.

### G88 Dimenzije
Za svaku komponentu zadaj mjeru po gustoći i širini u zajedničkom sustavu. Usporedi s izmjerenom vrijednošću uz najviše 1 CSS px za zaokruživanje. Za standardni jednoredni popis S001 na 390 i 820 px cilj je 52 px. Dopusti potrebnu visinu višerednom tekstu. Zadrži dodirne površine od najmanje 44 × 44 px za mobilne radnje.

### G89 Širine
Pri uvođenju predloška ili promjeni prijeloma provjeri raspon 320–1920 CSS px, sve prijelome i susjedne piksele. U oba smjera rotacije provjeri tablet i tipkovnicu. Snimi barem 320, 390, 820, 1024, 1440 i 1920 u obje teme. Izdvoji vodoravno pomicanje cijele stranice od namjernog pomicanja tablice. Ne pripisuj simulaciji status fizičkog uređaja.

### G90 Jedna komponenta
Prije izrade pronađi zajednički izvor, vlasnika i potrošače. Ponovno koristi komponentu ili izdvoji odobrenu dopunu. Ovisnost izvan opsega zabilježi. Ne stvaraj paralelnu lokalnu kopiju.

### G91 Stabilan raspored
Mjeri pomak tražilice, okidača i izbornika tijekom pretpregleda, učitavanja i praznog rezultata. Dopusti 1 CSS px za zaokruživanje. Nepomični pokazivač ne smije pokretati novi odabir kad se sadržaj promijeni.

### G92 Poravnanje
Usporedi središta pripadajućih stupaca i brojki u otvorenom i zatvorenom stanju s tolerancijom 1 CSS px. Za duge nazive provjeri prijelom i dostupnost sekundarne radnje.

## Funkcije

### G93 Interakcije
Iz pregleda kontrola i prečaca sastavi popis ID-ova. Za svaki zapiši radnju, očekivani učinak, stvarni učinak i dokaz. Provjeri tipkovnicu, dodir, povratak i nedopuštene radnje po ulozi.

### G94 Stanja
Provjeri početno, učitavanje, prazno, pogrešku, dugi sadržaj, otvoren detalj, povratak i prekid veze. Izostanak primjenjivog dokaza blokira prihvat. Neprimjenjivost obrazloži u kartici po G84.

### G95 Povratak
Usporedi identitet zapisa, položaj, fokus, upit i filtar prije odlaska i po povratku. Ako zapis nestane, provjeri unaprijed odobreno odredište i očuvanje unosa.

### G96 Pohrana
Za svaki podatak odredi privremenu, lokalnu ili serversku pohranu, odjavu i drugu sesiju. Za serverske promjene provjeri ponovno čitanje, sukob, oporavak i dvostruko slanje. Na zajedničkom uređaju ne smije ostati dostupan tuđi sadržaj.

### G97 Regresije
Svaki potvrđeni kvar poveži s testom koji ga reproducira i dokazom prolaza nakon popravka. Ako automatizacija nije moguća, priloži ponovljiv ručni scenarij i odgovornu osobu.

### G98 Brzina
Prije izmjene utvrdi prag po radnji i uređaju prema važećem proračunu performansi. Mjeri otvaranje, unos i povratak u najmanje 20 ponavljanja za p95, odvojeno za hladni i zagrijani početak. Ne povećavaj prag radi prolaza.

## Provedba

### G99 Lokalne provjere
Prije slanja objedini nalaze provjere tipova, teksta, fontova, pohrane, povezanih testova, pristupačnosti i primjenjive integracije. Zabilježi što se može izvršiti samo u CI-ju. Ne preskači obvezne provjere.

### G100 Usporedivi podaci
Zaključaj identifikator sintetičkog skupa, jezik, vrijeme, vremensku zonu, ulogu, temu i redoslijed. Isti identifikator vrijedi za obje strane samo ako su ti ulazi jednaki. Nikad ne objavljuj privatni prototip ili osobne podatke.

### G101 Utjecaj
Održavaj mapu putanja komponenti i ID-ova svih potrošača. Pri promjeni pokreni njihove regresije po ulozi. Nepoznata putanja zahtijeva dopunu mape prije prihvata.

### G102 Svi nalazi CI-ja
Prikupi sve stranice poslova istog pokušaja, pogreške i poveznice. Objasni preskočene poslove. Otkazani ili nepotpuni pokušaj ne vrijedi kao prolaz. Objedini ispravke prema G86.

### G103 Trošak i modeli
Usporedbe, popise i sažetke radi skriptama. Za rutinske zahvate odaberi ekonomičniji raspoloživ model, a za odluke i složene razlike jači model prema nalogu. Zabilježi stvarni način rada i dostupna mjerenja. Nepoznatu potrošnju označi nepoznatom. Ne pokreći dodatne sesije bez ovlasti.

### G104 Trajna odluka
Odobrenu promjenu u istom nalogu poveži s pravilom, planom, testom i pogođenim ekranima. Regeneriraj registar. Prijedlog se ne usvaja automatski. Pri promjeni pravila ažuriraj provjeru i sve proturječne upute.

### G105 Objavljena revizija
Razlikuj uzor, WEB SHA, spojeni main, staging i produkciju. Potvrdi ID objave, odgovarajući SHA i ishod provjere na stvarnom odredištu. Odvojeno označi okruženja koja nisu pokrenuta. Ovo pravilo ne daje dopuštenje za objavu.

### G106 Registar
Vodi po jedan redak za svaki par ekrana i uloge. Poveži dokaz s provjerenom revizijom i opsegom. Kada se promijeni relevantan kod ili ugovor, spremi stari dokaz u povijest PR-a i ukloni zastarjeli status prije ponovne provjere. Ne izračunavaj postotak dovršenosti cijele aplikacije.

### G107 Podekrani i povratak
Za svih 156 ekrana, svaku primjenjivu ulogu i buduće ekrane popiši radnje do zadnje razine. Kreni od zaključanog prototipa i usporedi inventar s WEB-om. Uključi bočnu navigaciju, pretraživanje, profil, sve kategorije postavki, Obavijesti i Izgled. Uključi i panele, izbornike, birače, dugi pritisak, potvrde, prazna stanja i pogreške. Provjeri prava i stvarno spremanje. Ogledni podaci ne potvrđuju rad poslužitelja.

U izvješću za audit navedi poveznicu `inventory` na pregledani inventar prototipa. Za svaku radnju u `actions` navedi `opens` (true za nov prikaz, false za radnju bez novog prikaza). Za svako otvaranje navedi `parent` (ID roditeljske radnje ili null za početnu razinu) i `captures`. Svaki zapis sadrži `width`, `theme`, privatne poveznice `pair` i `back` za otvoreno stanje i povratak, `review` s odlukom pregledavatelja i `approved: true` tek nakon provjere. Obuhvati sve kombinacije G89 u obje teme. Isti prikaz otvoren iz dva konteksta zahtijeva dvije provjere. Posebno provjeri pomicanje, fokus, odabir, tipkovnicu, dodir, Escape, X, Natrag, animaciju i vrijeme povratka. Poveži svaki povratak s radnjom preko `returns[].id` prema G95.

Nedostajući podekran, mrtva radnja ili odstupanje bez odobrenja prema G85 zaustavlja prihvat. Provjera strukture izvješća ne može otkriti prešućenu radnju. Neovisni pregledavatelj uspoređuje inventar i snimke s prototipom. Novim pravilom ne mijenjaj povijesne dokaze.


## Pokretanje iz korijena repozitorija

```sh
npm run ductura:verify -- student/moji-zadaci
node --test scripts/ductura-verify.test.mjs
npm run ductura:verify -- --write
npm run ductura:verify
```

Prva naredba prikazuje opseg i status. Treća regenerira Markdown nakon promjene kataloga ili dokaza. Postojeći self-test izvršava testove na PR-u i mainu bez novih ovisnosti. Provjera evidencije provjerava strukturu i konzistentnost. Za novu reviziju aplikacije treba prikupiti nove dokaze.

```sh
node scripts/ductura-checks.mjs local "$WEB" packages/app/src/host/student/home/TaskDesk.tsx
node scripts/ductura-checks.mjs impact docs/plan/ekrani/impact.json packages/app/src/host/student/home/TaskDesk.tsx
node scripts/ductura-checks.mjs ci ductura/Institution_front_web_chrome 52861291593 > ci.json
python scripts/screen-measure.py uzor web --review > parovi.json
npm run ductura:verify -- S001 izvjesce.json "$WEB_SHA"
```

Za local koristi pripremljenu WEB kopiju s pnpm i navedene izmijenjene putanje. Pokreni i primjenjive testove preglednika i servera iz WEB-a. Mapa pokriva izravne i posredne potrošače kontrola pilota. Pri novoj uporabi dopuni je i provjeri potrošače. Nepoznata putanja zaustavlja automatsku odluku. Za CI treba prijavljen gh s pravom čitanja. Kolektor čita poslove pojedinog pokušaja, a uzrok utvrdi iz povezanih zapisa. Kod ponovljenog pokušaja provjeri i prethodno uspješne obvezne poslove.

Za parove koristi Pillow i dva privatna direktorija s jednako imenovanim PNG datotekama. Bez opcije `--review` razlika daje izlaz 1. Uz opciju dobivaš mjerenje za pregled. Za Playwright u Pythonu učitaj modul s `runpy.run_path("scripts/screen-measure.py")`. Na pripremljenoj stranici pozovi `scan, widths = m["scan"], m["widths"]` pa `scan(page, selector, widths(dense=True), aligned=selector_brojki)`. Provjeri sve rezultate ok i usporedi visine. Mjeri samo odabrane elemente, zasebno za svako stanje.

Zadnja naredba provjerava cjelovit izvještaj nakon objave. Struktura je u funkciji `report()` u [testu](../../../scripts/ductura-verify.test.mjs). Svaku oglednu vrijednost zamijeni stvarnim mjerenjem i poveznicom. Provjera sadržaja poveznica i odluka ostaje odgovornost pregledavatelja. Nepotpun izvještaj smije se pohraniti u evidenciju kao djelomičan. Nikad ne izrađuj lažnu objavu radi prolaza. Nalog bez produkcijske objave može se spojiti po G85 i G86 uz zaseban status produkcije.

### Ažuriranje evidencije

Za uvoz jednog pregledanog zapisa pokreni `npm run ductura:verify -- --import zapis.json "$WEB_SHA"`. Oblik zapisa je jedan objekt iz evidence.json. Uvoz provjerava ulogu, rutu, očekivani SHA i poveznice prije zamjene jednog retka. Zatim ponovno generira registar. Pregledaj diff oba dokumenta u istom PR-u. Ne prenosi povijesni dokaz S001 na novu reviziju. Primjer iz pilota ostaje vezan uz 40d3400.

## Pilot S001

1. Provjeri scenarij, ovlasti i rutu u registru. Zaključaj SHA prototipa i WEB-a. Za usporedive popise kreni od stvarnog potrošača u WEB-u, student/home/TaskDesk.tsx. Pri promjeni zajedničke komponente provjeri sve uvoznike.
2. Preuzmi iz @ductura/ui kontrole DeskSearch, DeskCategories, DeskToolbar i DeskChoices. Zadrži podatke i dozvole na ekranu. Pridruži deskMetrics korijenu popisa s data-view i data-tile. Definicije u packages/ui/src/components/list-controls/Desk.module.css određuju dodir 44 px, osnovni redak 52 px, razmak mreže 14 px i prilagodbu na 600 px. Dugačak tekst mora moći proširiti redak. U katalogu provjeri pet stanja po kontroli.
3. Pokreni lokalne provjere G99. Pripremi dvije jednake ogledne stavke za WEB i privatne reference uzora. Provjeri naslove, rokove, poredak i istu temu. Čuvaj reference izvan repozitorija. Prvo zamijeni --reference i putanju opcijom --prepare. U izlaznom direktoriju dobit ćeš fixture.json iz istog pokretanja. Pomoću tih podataka snimi uzor u poddirektorij ref. Zatim navedi taj poddirektorij pod --reference i novi direktorij za izvještaj. Za pilot koristi Chromium, 100 % zum i omjer piksela 1. Dimenzije su 320×900, 390×844, 600×900, 601×900, 640×900, 641×900, 768×900, 820×1050, 899×768, 900×768, 1024×768, 1180×768, 1210×768, 1211×768, 1366×768, 1440×900 i 1920×1080. Nazivi su popis-390.png, mreza-390.png, light-popis-390.png i light-mreza-390.png za svaku širinu.
4. Prikupi jedan puni CI za potvrđeni SHA. Za već pokrenuti PR koristi --run. Za novo izričito pokretanje umjesto --run navedi --dispatch i granu. Potrebni su Node, Python 3.10+, Pillow i prijavljen GitHub CLI. Za izvanmrežnu analizu dodaj --archive i putanju ZIP-a uz --run. Za arhivu testnog spoja dodaj --tested i provjereni SHA spoja. Tada zasebno provjeri GitHub CI, revizije i sažetak arhive.

```sh
npm run ductura:verify -- S001 --pilot --sha "$WEB_SHA" --prototype "$PROTOTYPE_SHA" --run "$RUN_ID" --reference "$REFERENCE" --out "$NOVI_DIREKTORIJ"
```

5. Pregledaj report.md i report.json. Kod 2 znači razliku piksela, kod 1 neuspjelu provjeru, kod 0 podudaranje snimki. Provjeri svih sedam scenarija G84 i razlike po širini. Provjeri zasebno otvorena stanja i dodir. Snimke dvaju prikaza ne dokazuju sve interakcije. Razlike zabilježi i riješi prije prihvata u opsegu zadatka.
6. Pregledaj candidate.json i dopuni samo dokazane statuse, objašnjenje razlika i poveznice. Nakon zelenog CI-ja i potvrde spajanja upiši main.commit. Uvezi zapis naredbom za uvoz iznad i provjeri izmjene registra. Produkcija zahtijeva zaseban dokaz. Sljedeći ekran dobiva vlastiti prilagodnik, podatke i provjere. Zadržava iste kontrole gdje su radnje jednake.
