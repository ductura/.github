# Programski jezici za Ducturu

Datum: 29.12.2026.

## Kratka odluka

Ducturu ne treba prebacivati u drugi jezik. Glavni proizvod ostaje TypeScript, poslužitelj ostaje Node, a Python ostaje za skripte, obradu podataka i istraživačke dijelove. Rust ima smisla samo za jasno izmjerene vruće dijelove, na primjer provjeru podudaranja, obradu velikih dokumenata, Replay izračune ili WebAssembly modul u pregledniku. Go ima smisla za buduće pozadinske servise i alate ako Node postane usko grlo. Elixir ima smisla samo ako suradnja uživo i prisutnost korisnika postanu toliko veliki da opravdaju poseban servis.

Blood i Rattle zanimljivi su za praćenje, ali nisu za Ducturu. Oba projekta izričito kažu da nisu spremna za produkciju. Blood je rani pre-alpha bez obećane kompatibilnosti prije verzije 1.0, s rupama u provjeri vlasništva i neprovjerenom kriptografijom i TLS-om. Rattle je istraživački pregled, bez održavanja i bez sigurnosne revizije, s poznatim rupama i samo za x86-64 Linux.

Najveća brzina za Ducturu ne dolazi od promjene jezika cijele aplikacije. Dolazi od manjeg broja upita prema bazi, dobrih indeksa, predmemorije, kraćeg puta od preglednika do poslužitelja, dijeljenja posla u pozadinske zadatke, manjih JavaScript paketa i mjerenja stvarnog uskog grla. Jezik postaje važan tek kad profil pokaže da procesor troši vrijeme u vlastitom kodu, a ne u čekanju baze, mreže, datoteka ili vanjskih servisa.

## Kako čitati brzinu

Brzina nije jedna brojka. Za Ducturu su važne četiri različite brzine:

1. Brzina sučelja u pregledniku. Tu odlučuju veličina paketa, broj ponovnih iscrtavanja, rad editora, slike, fontovi i mreža. TypeScript se prevodi u JavaScript, pa promjena poslužiteljskog jezika ne ubrzava editor.
2. Brzina API-ja. Većina zahtjeva čeka bazu, autentifikaciju, pohranu ili drugi servis. Tu su arhitektura i upiti važniji od sirove brzine jezika.
3. Brzina teškog računanja. Tu Rust, C++, Zig, Go, Java i C# mogu biti mnogo brži od TypeScripta i Pythona.
4. Brzina razvoja s AI agentima. Tu odlučuju količina primjera, kvaliteta dokumentacije, brzina testova, jasne pogreške prevoditelja i mogućnost da agent sam provjeri rezultat.

Mikrotestovi često mjere samo treću brzinu. Zato Rust može biti deset puta brži u petlji, a korisnik ne vidi gotovo nikakvu razliku ako zahtjev 180 milisekundi čeka bazu i 5 milisekundi računa.

## Ocjene

Ocjene su od 1 do 5. Kod cijene prebacivanja 5 znači najskuplje. Ocjene su prosudba za Ducturu, ne opća rang-lista jezika.

| Jezik ili runtime | Brzina računanja | Zrelost | Ekosustav | AI agenti | Cijena prebacivanja | Smisao u Ducturi |
|---|---:|---:|---:|---:|---:|---|
| Blood | 5 | 1 | 1 | 2 | 5 | Samo pratiti |
| Rust | 5 | 5 | 4 | 4 | 4 | Vrući moduli i WASM |
| Rattle | 5 | 1 | 1 | 2 | 5 | Samo pratiti |
| TypeScript | 3 | 5 | 5 | 5 | 1 | Glavni jezik proizvoda |
| Node | 3 | 5 | 5 | 5 | 1 | Glavni poslužitelj |
| Bun | 4 | 4 | 4 | 4 | 2 | Skripte, testovi, možda radnici |
| Deno | 3 | 4 | 3 | 4 | 3 | Sigurni izolirani zadaci |
| Go | 4 | 5 | 4 | 5 | 4 | Pozadinski servisi i alati |
| Python | 2 | 5 | 5 | 5 | 2 | Podaci, skripte, istraživanje |
| Zig | 5 | 3 | 2 | 3 | 5 | Nema praktičnog smisla sada |
| C++ | 5 | 5 | 5 | 3 | 5 | Samo postojeće biblioteke |
| Java | 4 | 5 | 5 | 4 | 5 | Nema smisla za prebacivanje |
| Kotlin | 4 | 5 | 4 | 4 | 5 | Android ili JVM servis |
| C# | 4 | 5 | 5 | 4 | 5 | Samo ako se ide na Microsoft |
| Elixir | 3 | 5 | 3 | 3 | 4 | Suradnja uživo u velikoj skali |
| Gleam | 3 | 3 | 2 | 2 | 5 | Nema smisla sada |
| OCaml | 4 | 4 | 2 | 2 | 5 | Alati i prevoditelji, ne Ductura |
| Haskell | 4 | 4 | 3 | 2 | 5 | Nema smisla za Ducturu |
| Swift | 4 | 5 | 4 | 3 | 4 | Nativna Apple aplikacija |
| Dart | 3 | 5 | 4 | 3 | 4 | Flutter mobilna i desktop aplikacija |

## Blood

Blood je novi sistemski jezik tima iza OpenCodea. Objavljen je u prosincu 2026. Ideja je privlačna: sigurnost memorije bez sakupljača smeća i bez ručnih oznaka životnog vijeka kao u Rustu. Funkcije mogu izjaviti koje vanjske usluge trebaju, što olakšava testiranje zamjenom usluga. Prevoditelj je brz u provjeri malih promjena, a WebAssembly moduli u objavljenim testovima bili su manji od Rustovih.

Problem je zrelost. Projekt sam kaže da je rani pre-alpha, da će se mnogo mijenjati, da nema kompatibilnosti prije 1.0, da provjera vlasništva ima rupe i da kriptografija i TLS nisu provjereni. Već su postojale verzije koje su tiho prevodile neke petlje u pogrešan kod. Za Ducturu, gdje su evidencija, sigurnost, privatnost i povjerenje fakulteta ključni, to je neprihvatljiv rizik.

AI agenti mogu pisati Blood jer je sintaksa slična Rustu i projekt je napravljen s agentima na umu, ali nema dovoljno javnih primjera, biblioteka, odgovora i stabilnih pravila. Agent će često pogađati API. Cijena prebacivanja bila bi ogromna jer bi se morali graditi i održavati dijelovi ekosustava koji drugdje već postoje.

Zaključak: pratiti. Ne koristiti za produkciju, ne koristiti za sigurnosno osjetljive dijelove, ne graditi proizvod na njemu.

## Rust

Rust je zreo sistemski jezik. Daje brzinu blizu C++-u, ali prevoditelj sprječava cijele klase pogrešaka s memorijom i utrkama podataka. Nema sakupljač smeća, pa je potrošnja memorije predvidljiva. Ekosustav je velik, posebno za mrežne servise, alate, WebAssembly, obradu teksta i sigurnosno osjetljiv kod.

Za Ducturu Rust ima smisla kao kirurški alat, ne kao novi temelj. Dobri kandidati su:

- provjera podudaranja i indeksiranje velikih zbirki radova;
- brza obrada PDF, DOCX i drugih dokumenata ako Node ili Python postanu spori;
- Replay izračuni nad velikim brojem događaja;
- provjera tablica, citata i tvrdnji kad se radi nad mnogo dokumenata;
- WebAssembly modul za Lekta provjere u pregledniku;
- desktop aplikacija kroz Tauri, gdje sučelje ostaje TypeScript, a Rust drži nativni dio.

AI agenti dobro rade Rust kad imaju testove i poruke prevoditelja, ali vlasništvo i životni vijek i dalje uzrokuju više krugova popravaka nego u TypeScriptu, Pythonu ili Gou. Zato Rust modul mora biti malen, s jasnim ulazom i izlazom, jakim testovima i mjerenjem prije i poslije.

Cijena prebacivanja cijele Ducture u Rust bila bi vrlo visoka i usporila bi razvoj funkcija. Cijena jednog vrućeg modula može biti opravdana ako mjerenje pokaže veliko ubrzanje ili manju potrošnju poslužitelja.

## Rattle

Rattle je Anthropicov istraživački jezik sličan Rustu. Glavna ideja nije samo brzina, nego dokaz ispravnosti. Funkcija može imati uvjete prije poziva i jamstva poslije poziva, a alat ih pokušava matematički dokazati sve do strojnog koda. To je važna ideja za doba u kojem AI piše mnogo koda.

Za Ducturu je danas neupotrebljiv kao proizvodna tehnologija. Nije održavan, ne prima doprinose, nije sigurnosno provjeren, ima poznate rupe i radi samo na x86-64 Linuxu. Ekosustav praktično ne postoji. AI agenti nemaju dovoljno primjera ni stabilnih pravila.

Vrijednost za Ducturu je u ideji, ne u jeziku. Ista načela mogu se primijeniti u TypeScriptu i Pythonu: ugovori na granicama modula, provjera invarijanti, svojstveni testovi, formalne specifikacije za evidenciju i Replay, te dokaz da se zapis ne može tiho promijeniti.

Zaključak: pratiti kao istraživanje. Ne graditi na njemu.

## TypeScript

TypeScript je pravi glavni jezik za Ducturu. Isti jezik pokriva preglednik, poslužitelj, zajedničke tipove, validaciju, testove i alate. To je velika prednost za malog vlasnika i mnogo AI sesija jer se ugovor između sučelja i poslužitelja ne prevodi ručno između jezika.

Brzina računanja je srednja. JavaScript enginei su brzi, ali duge petlje blokiraju nit i troše više memorije od Rusta ili Go. Za editor, obrasce, API, komentare, ocjenjivanje i većinu poslovne logike to nije glavno ograničenje.

Ekosustav je najveći za web. AI agenti imaju najviše primjera, najbolje poznaju obrasce i najbrže dobivaju povratnu informaciju iz testova, lint pravila i provjere tipova. Slabost je što tipovi nestaju u izvođenju, pa granice sustava trebaju provjeru u vrijeme izvođenja, na primjer sheme za ulazne podatke.

Cijena ostanka je najniža. Cijena napuštanja bila bi gubitak brzine razvoja, a ne samo prepisivanje koda.

## Node

Node je zreo runtime za TypeScript na poslužitelju. Dobar je za API, WebSocket, datoteke, JSON i mnogo istodobnih zahtjeva koji čekaju bazu ili mrežu. Ekosustav je ogroman i hosting je jednostavan.

Slabost je teško računanje na glavnoj niti. To se rješava radnicima, redovima zadataka i izdvajanjem vrućih dijelova, ne prepisivanjem cijelog poslužitelja.

Za Ducturu Node ostaje glavni poslužitelj dok mjerenje ne pokaže suprotno.

## Bun

Bun je brži runtime i alat za JavaScript i TypeScript. Posebno je dobar za instalaciju paketa, pokretanje skripti, testove, gradnju i jednostavne HTTP servise. U sintetičkim testovima često je brži od Nodea, ali razlika se smanjuje kad aplikacija čeka PostgreSQL.

Rizik je kompatibilnost s nativnim modulima i rubnim ponašanjem Node API-ja. Zato Bun ima smisla prvo za skripte, CI, testove i pozadinske radnike, a tek poslije za glavni API ako prođe cijeli skup testova i opterećenja.

Cijena probnog uvođenja je niska jer kod ostaje TypeScript.

## Deno

Deno je runtime s naglaskom na sigurnost, dozvole i ugrađene alate. Dobar je za izolirane skripte, obradu nepouzdanih datoteka i zadatke gdje se želi ograničiti pristup disku, mreži i okruženju.

Ekosustav je manji od Nodea, a kompatibilnost s npm paketima nije uvijek bez trenja. Za glavni Ductura poslužitelj nema dovoljnu prednost. Za sigurno pokretanje tuđih ili generiranih skripti može biti koristan.

## Go

Go je jednostavan, brz i zreo jezik za poslužitelje, alate i infrastrukturu. Prevodi se u jedan binarni program, dobro koristi više jezgri i ima dobar model istodobnosti. AI agenti ga pišu pouzdano jer je jezik malen, stil je ujednačen i poruke prevoditelja su jasne.

Za Ducturu Go ima smisla za buduće pozadinske servise: obrada datoteka, izvoz, obavijesti, sinkronizacija, provjere u pozadini, alati za orkestratora i servisi koji moraju jeftino raditi pod opterećenjem.

Prebacivanje cijelog API-ja u Go ne bi ubrzalo editor i ne bi riješilo loše upite prema bazi. Uvelo bi drugi jezik u poslovnu logiku i usporilo promjene koje diraju sučelje i poslužitelj zajedno.

## Python

Python je najbolji za podatke, skripte, istraživanje, obradu dokumenata, statistiku i AI povezane zadatke. Ekosustav za znanost, tekst, PDF, tablice i strojno učenje nema pravog suparnika. AI agenti ga pišu najbrže i najjeftinije za male zadatke.

Slabost je brzina čistog računanja i potrošnja memorije. To se ublažava bibliotekama napisanim u C-u, Rustu ili C++-u, vektorizacijom, radnicima i izdvajanjem vrućih petlji.

Za Ducturu Python ostaje za skripte, provjere radova, istraživačke prototipove, obradu zbirki i automatizaciju. Ne treba ga micati samo zato što je spor u mikrotestu.

## Zig

Zig je brz, jednostavan u namjeri i dobar za niski nivo i rad s C kodom. Daje kontrolu nad memorijom i malim binarnim programima. Problem je što još nije 1.0, ekosustav je manji, a ručno upravljanje memorijom traži disciplinu. Bunov prelazak sa Ziga na Rust pokazuje rizik kod velikog koda i mnogo suradnika.

AI agenti imaju manje primjera nego za Rust ili Go. Za Ducturu Zig nema prednost koja bi opravdala rizik.

## C++

C++ je najbrži i najzreliji za teško računanje, preglednike, baze, igre i postojeće biblioteke. Ekosustav je ogroman, ali jezik je složen, gradnja je fragmentirana, a pogreške s memorijom i dalje su moguće.

AI agenti mogu pisati C++, ali sigurnost i održavanje traže strogu recenziju, sanitizere i testove. Za Ducturu ima smisla samo koristiti gotove C++ biblioteke kroz postojeće veze, ne pisati novi proizvodni kod u C++-u.

## Java

Java je zrela, brza i jaka za velike poslovne sustave. JVM, virtualne niti, Spring i ogroman ekosustav čine je sigurnim izborom za banke, telekom i velike institucije. AI agenti je dobro poznaju.

Za Ducturu prebacivanje na Javu ne donosi prednost. Izgubio bi se zajednički TypeScript ugovor sa sučeljem, a razvoj bi postao teži. Java ima smisla samo ako budući kupac ili partner nametne JVM okruženje.

## Kotlin

Kotlin je moderniji jezik za JVM i Android. Ima sigurnost od null vrijednosti, korutine i dobru suradnju s Javom. Dobar je za Android aplikaciju i za poslužitelj ako tim već živi u JVM svijetu.

Za Ducturu Kotlin ima smisla samo za nativnu Android aplikaciju ili ako se kasnije odluči za Kotlin Multiplatform. Ne za prebacivanje web proizvoda.

## C#

C# i .NET su zreli, brzi i ugodni za poslovne aplikacije. ASP.NET Core je jak za API, a alati su izvrsni. AI agenti dobro rade C#.

Za Ducturu C# ima smisla samo ako prodaja ili hosting krenu prema Microsoft okruženju, Azureu i institucijama koje traže .NET. Inače bi prebacivanje bilo skupo bez korisničke koristi.

## Elixir

Elixir radi na BEAM virtualnom stroju iz Erlang svijeta. Jak je za mnogo istodobnih veza, prisutnost, razgovore, obavijesti i sustave koji se oporavljaju od pogrešaka. Phoenix i LiveView su zreli.

Brzina čistog računanja nije glavna snaga. Snaga je otpornost i istodobnost. AI agenti imaju manje primjera nego za TypeScript, ali jezik je čitljiv.

Za Ducturu Elixir postaje zanimljiv ako Nastava, suradnja uživo, prisutnost i komentari u stvarnom vremenu narastu do razine gdje Node servis postane skup ili nestabilan. Tada se izdvaja samo servis za stvarno vrijeme, ne cijela aplikacija.

## Gleam

Gleam je tipizirani funkcionalni jezik za BEAM i JavaScript. Ideja je dobra: sigurnost tipova uz Erlang otpornost. Ekosustav je još malen, zapošljavanje je teško, a AI agenti imaju malo primjera.

Za Ducturu nema smisla sada. Ako se ikada gradi BEAM servis, Elixir je sigurniji izbor.

## OCaml

OCaml je brz, siguran i jak za prevoditelje, alate i financijsku infrastrukturu. Sustav modula je izvrstan. Ekosustav za web proizvod je malen, a ljudi i AI primjera je malo.

Za Ducturu OCaml nema praktičnu ulogu. Može biti zanimljiv za alat koji analizira kod ili pravila, ali TypeScript, Python, Go i Rust to pokrivaju s manje rizika.

## Haskell

Haskell je jak za točnost, tipove i funkcionalno modeliranje. Može biti brz kad se dobro napiše, ali lijeno izvođenje, složenost i malen ekosustav čine ga skupim za proizvodni web tim. AI agenti često pišu kod koji izgleda uvjerljivo, ali teško se održava.

Za Ducturu nema smisla. Ideje iz Haskella, na primjer jasna stanja i nemogućnost nevažećih kombinacija, treba primijeniti u TypeScriptu.

## Swift

Swift je pravi jezik za Apple platforme. Brz je, siguran i ima najbolji pristup iOS i macOS funkcijama. Za poslužitelj je moguć, ali ekosustav je manji od Nodea, Go i .NET-a.

Za Ducturu Swift ima smisla samo za nativnu iPhone, iPad ili Mac aplikaciju ako web i PWA ne budu dovoljni. Ne za glavni proizvod.

## Dart

Dart je jezik Fluttera. Dobar je za jednu mobilnu i desktop aplikaciju za više platformi. Brzina sučelja je dobra, a razvoj je brži nego dvije nativne aplikacije. Web Flutter i dalje ima težak početni paket i slabiju pristupačnost i indeksiranje od pravog HTML sučelja.

Za Ducturu Dart ima smisla ako se odluči za Flutter aplikaciju poslije weba. Ne treba prebacivati editor u Flutter samo zbog brzine, jer editor treba HTML, tekst, pristupačnost, tipkovnicu, kopiranje i preciznu kontrolu preglednika.

## Gdje koji jezik ima smisla u Ducturi

| Dio Ducture | Sada | Kasnije ako mjerenje pokaže potrebu |
|---|---|---|
| Web sučelje i editor | TypeScript | Rust WebAssembly za uske izračune |
| Glavni API | TypeScript i Node | Bun za radnike, Go za odvojene servise |
| Baza i evidencija | PostgreSQL, TypeScript, SQL | Go ili Rust za teške pozadinske poslove |
| Replay | TypeScript i SQL | Rust za velike izračune i sažimanje događaja |
| Lekta provjere | TypeScript | Rust WebAssembly u pregledniku |
| Provjera podudaranja | Python i TypeScript prototip | Rust za indeks i pretraživanje |
| Obrada dokumenata | Python i Node | Go ili Rust radnici |
| Suradnja uživo | Node i WebSocket | Elixir servis za prisutnost i veze |
| Skripte i automatizacija | Python, Node, Bash, SQL | Go za trajne alate |
| Desktop | Web i PWA | Tauri s TypeScriptom i Rustom ili Flutter s Dartom |
| Mobilna aplikacija | PWA | Flutter s Dartom ili Swift i Kotlin nativno |
| Sigurnosno osjetljivi moduli | TypeScript uz stroge testove | Rust za male provjerene module |

## Cijena prebacivanja

Prebacivanje jezika nije prevođenje rečenica. Plaća se:

- ponovno pisanje poslovnih pravila;
- ponovno pisanje testova;
- nove pogreške na granicama sustava;
- novi hosting, nadzor, sigurnosne provjere i oporavak;
- gubitak zajedničkih tipova između sučelja i poslužitelja;
- sporiji razvoj dok AI sesije i ljudi ne nauče nove obrasce;
- dvostruko održavanje dok stari i novi sustav rade zajedno.

Zato je redoslijed cijene ovakav:

1. Ostati na TypeScriptu i Nodeu, najjeftinije.
2. Uvesti Bun za skripte i testove, jeftino i povratno.
3. Izdvojiti jedan Rust ili Go radnik, srednja cijena, mjerljiva korist.
4. Izdvojiti Elixir servis za stvarno vrijeme, srednja do visoka cijena, samo uz dokaz potrebe.
5. Prepisati cijeli poslužitelj, visoka cijena, slaba korisnička korist.
6. Prepisati cijeli proizvod u novi jezik, vrlo visoka cijena i rizik za pilot.
7. Graditi na Bloodu ili Rattleu, neprihvatljiv rizik.

## Pravilo za buduće odluke

Novi jezik ulazi u Ducturu samo ako prođe četiri provjere:

1. Mjerenje pokazuje da je sadašnji dio stvarno usko grlo.
2. Prototip na pravim podacima pokazuje veliku korist, ne samo mikrotest.
3. Modul ima jasnu granicu, testove i mogućnost povratka na staro.
4. AI agenti ga mogu održavati bez stalnog ljudskog spašavanja.

Ako jedan uvjet padne, ostaje TypeScript, Node, Python i SQL.

## Konačna preporuka

Glavni stack: TypeScript, Node, PostgreSQL, Python za skripte i obradu.

Prvi dodatak: Bun za skripte, testove i možda radnike.

Drugi dodatak: Rust za provjeru podudaranja, tešku obradu i WebAssembly, samo po mjerenju.

Treći dodatak: Go za pozadinske servise i alate ako Node postane skup.

Poseban slučaj: Elixir samo za suradnju uživo u velikoj skali.

Ne dirati: Blood, Rattle, Zig, Gleam, OCaml i Haskell za proizvod. Java, Kotlin, C#, Swift i Dart samo ako platforma ili kupac to izričito traži.

## Izvori

- Blood, upozorenja i testovi: https://dev.to/alexmikhalev/blood-against-goose-and-rattle-a-rust-speed-port-with-runtime-contracts-and-no-proofs-1g13
- Blood, zrelost i pogreške prevoditelja: https://systemcompass.com/blood-programming-language-pre-alpha-caveats/
- Rattle, istraživački status i dokazi: https://parsectix.com/insights/anthropic-rattle/
- Rattle, granice i platforme: https://codebumble.net/insights/anthropic-rattle-verified-programming-language-guide
- Izbor jezika po vrsti posla: https://slv.dev/en/news/2026/12/17/labo-language-runtime-selection-20261217/
- Bun, Node i Deno u stvarnoj API aplikaciji: https://www.devtoolreviews.com/reviews/bun-vs-node-vs-deno
- AI agenti po jezicima, mali test: https://github.com/mame/ai-coding-lang-bench
- Funkcionalni jezici i BEAM ekosustav: https://ttlab.hopto.org/blog/culture/2026-05-14-functional-languages-2026-survey-haskell-elm-roc-gleam-unison-ocaml-fsharp-deep-dive?lang=en
- Java, Kotlin i C# usporedba: https://zendevy.com/en/architecture/programming-languages-comparison-2026/
- Zig, Rust i C++ sigurnost i brzina: https://technewsdaily.com/software/zig-vs-rust-and-c-performance-and-safety-realities-in-2026/
- Python, Go i Rust po vrsti posla: https://bytepane.com/faq/python-vs-go-vs-rust-2026-when-to-use-each/
- Flutter, Dart i Swift: https://flutterappdevelopmentcompany.com/flutter-vs-swift/
