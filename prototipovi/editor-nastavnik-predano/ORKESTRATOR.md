# Ductura | Nastavnički pregled nakon predaje

**Svrha paketa** je procijeniti što se iz prototipa može prenijeti u Ducturu. Prije zahvata provjeri aktualne projektne upute, Linear, odgovornosti i dopuštene putanje. Ovaj paket sam po sebi ne odobrava implementaciju, migraciju, nova prava, spajanje ni objavu u aplikaciji.

## Što nastavnik treba dobiti

Kada otvori predani rad, nastavnik odmah vidi koju verziju čita, tko ju je predao i kada. Može početi čitati bez dodatnog klika. Kroz sadržaj prelazi među poglavljima, označava što je pročitao i vraća se na točan odlomak. Iz istog odlomka može pogledati raniji razgovor, sačuvati privatnu misao ili pripremiti pitanje za obranu. Kad zaključi osvrt, može provjeriti što je dostupno studentu.

Neka izvorni tekst ostane dostupan u cijelosti. Izravno povezivanje na komentar, usporedbu ili potvrdu treba i dalje otvoriti željeno odredište. Mentorski rad u tijeku i reprodukcija ostaju zasebni načini rada. Zadržati sve postojeće opcije, uključujući izjavu i podrijetlo, u skladu s odobrenim ovlastima.

## Polazišta za procjenu

Provjeri na aktualnom stanju aplikacije. Poveznice na granu `main` služe orijentaciji.

| Područje | Nalaz iz pregleda koda | Preporuka |
| --- | --- | --- |
| [Stranice nastavnika](https://github.com/ductura/Institution_front_web_chrome/blob/main/packages/app/src/host/teacher/work/pages.tsx) | Rad, pregled, sažetak i potvrda imaju zasebne ulaze. | Za završenu predaju otvori prikaz teksta unutar postojećeg pregleda. Sačuvaj izravne poveznice. |
| [Pregled](https://github.com/ductura/Institution_front_web_chrome/blob/main/packages/app/src/host/teacher/work/review/ReviewPage.tsx) | Tekst, sažetak, podrijetlo, reprodukcija, usporedba i izjava dijele navigaciju. Za rad s komentarima postoji drugi prikaz. | Zadrži fokus na tekstu, na marginu dodaj oznaku rasprave i sačuvaj položaj pri povratku. |
| [Potvrda predaje](https://github.com/ductura/Institution_front_web_chrome/blob/main/packages/app/src/host/teacher/n07/ReceiptPage.tsx) | Aplikacija ima poslužiteljski zapis i PDF. | U „O predaji” poveži stvarnu potvrdu. Lokalni HTML primjer ostaje demonstracija. |
| [Tekstovi sučelja](https://github.com/ductura/Institution_front_web_chrome/blob/main/packages/app/src/host/teacher/work/review/messages.hr.ts) | Ocjena se vodi u Merlinu ili Studomatu. | Zaključivanje osvrta odvoji od ocjenjivanja. |

## Granice prijenosa

- Identitet predaje, izvorni dokument, datum i verziju preuzeti iz potvrđene predaje. I pri povratku na stariju predaju svi citati i razgovori pripadaju odabranoj verziji. Ako izvor nije dostupan, jasno prikazati stanje i mogućnost ponovnog učitavanja.
- Zadržati postojeći prikaz složenog dokumenta. Ovaj kratki primjer nema potpunu pokrivenost za tablice, jednadžbe, slike, fusnote, prijelome i vrlo duge radove. Prije odluke usporediti iste primjere s postojećim prikazom i izvozom.
- Vezati komentar uz identitet dokumenta i verzije, odlomak, raspon i točan citat. Ako se sidro ne može provjeriti, označiti poteškoću i omogućiti ovlašteni pregled izvornog mjesta. Ne pridruživati komentar na temelju prve pojave istog izraza.
- Privatne bilješke, nedovršeni nacrti, oznake i tijek čitanja pripadaju nastavniku. Za stvarni sustav odvojiti ovlaštenje i pohranu na poslužitelju. Studentski odgovor i izvoz trebaju sadržavati samo odobreni skup polja potvrđenog osvrta. Lokalna simulacija korisničkih uloga nije provjera ovlasti.
- Ako nedostaje ugovor za objavu osvrta, posebno evidentirati odluku o primatelju, izmjenama, povlačenju i obavijestima. Do tada zadržati pretpregled bez slanja.
- Na uskom zaslonu sadržaj i bilješke otvarati preko donje trake. Očuvati fokus, hrvatske znakove, odabir teksta, dodirnu alternativu i povratak nakon otvaranja tipkovnice. Ilustraciju izdvojiti iz samog dokumenta i službenog izvoza.

## Provjera prihvata pri mogućem prijenosu

1. Predaja se otvara iz nastavničkog popisa na točnoj predanoj verziji i nema kontrola za izmjenu izvornika. Prijelaz na reprodukciju zahtijeva zaseban odabir.
2. Sadržaj, rezultat pretrage, komentar i povratak iz usporedbe vode na željeno mjesto bez gubitka konteksta. Testirati s ponovljenim citatom u dvama odlomcima.
3. Provjeriti da privatni tekst i nacrt izostaju iz studentskog odgovora, izvoza, ispisa i obavijesti. Ponoviti s drugim nastavnikom, bez dodijeljenih ovlasti i s drugom predajom istog rada.
4. Izmjena nacrta nakon potvrde ne mijenja ranije prikazani osvrt. Ponovljena potvrda i istodoban rad u dvjema karticama ne smiju uzrokovati dvostruko slanje ni tihi gubitak izmjena.
5. U zasebnim preglednicima provjeriti čitanje tipkovnicom, povećanje teksta i telefonski prikaz s otvorenom tipkovnicom. Na sintetičkom dugom radu provjeriti ispis i vjernost složenih elemenata.
6. Rezultate razvrstati u ono što već postoji, izmjene samog sučelja i promjene koje traže odluku vlasnika ili poslužiteljski ugovor. Navesti putanje i dokaz za svaki zaključak.

## Što se može pokrenuti u ovom paketu

Iz raspakirane mape pokreni `node checks.cjs` za ranije mentorske funkcije i `node provjere.cjs` za model predanog rada. Obje provjere koriste ugrađene module Node.js. Druga provjerava sedam poglavlja, usporedbu 16 promijenjenih odlomaka V2 i V3, izdvajanje citata, vidljivost nacrta, privatnost bilježaka, odvojene HTML izvoze i neizmijenjeni izvorni tekst.

U pregledniku je isproban nastavni rad s oglednim podacima, uključujući odabir teksta, bilješku, pitanje, pretpregled, lokalnu potvrdu i povratak iz reprodukcije. Uski prikazi pregledani su u pregledniku na širinama 320, 390 i 430 px. Fizički uređaji, stvarni ispis, poslužiteljski pristup i integracija s aplikacijom ostaju neprovjereni.

**Izvor prototipa** je privatni nastavnički projekt. Početna revizija je `7e5b8897a7d7645d369131b5dca7b464b1146246`, a verzija iz ovog paketa `ef4d77f9c7412a14e1cb9b13661384df9dac887f`. Ove oznake odnose se na prototip. Novi prikaz je u `dist/predaja/`. U `dist/ui.js` i `dist/main.js` dodani su ulaz i prijelazi između načina rada. U paketu su i raniji nastavnički alati te licence korištenih fontova, ikona i PDF čitača.
