# Test svih programskih jezika za Ducturu

Datum: 29.12.2026. Stroj: Linux x86-64, 4 jezgre, 8 GB RAM. Izolirano, bez produkcije, Ductura kod nije diran. Kod svih programa: `test-svi-jezici-kod/` uz ovaj izvještaj.

## Zaključak

Blood je u ovom testu stvarno najbrži, ne samo na papiru. Zbroj četiri zadatka 366 ms, dvaput brže od Buna i Rusta, tri i pol puta brže od Nodea. JSON parsira 11 puta brže od Nodea. To je ozbiljan rezultat, ali Blood je i dalje pre-alpha 0.0.26 bez kompatibilnosti prije 1.0, s rupama u provjeri vlasništva i neprovjerenom kriptografijom. Za Ducturu danas ne, za praćenje i ponovni test da.

Rattle se ovdje nije mogao pokrenuti. Nema gotove binarne datoteke, prevoditelj se gradi iz izvora 4 do 6 sati na 12 jezgri uz 32 GiB RAM, a za samu uporabu traži 16 GiB. Ovaj stroj ima 4 jezgre i 8 GB. Nije testiran i to je sam po sebi nalaz o zrelosti.

Od zrelih jezika Rust je najbolji ukupno, Bun je najbolji TypeScript runtime i gotovo izjednačen s Rustom, Node je najsporiji TypeScript runtime u JSON-u. Python je dobar za skripte, ali tablica u čistom Pythonu traje 54 puta dulje nego u Nodeu.

## Kako je mjereno

Isti program u svakom jeziku, isti ulaz, ista provjera izlaza. Podaci se grade prije mjerenja, mjeri se samo petlja monotonim satom unutar programa. Svaki zadatak pokrenut je 5 puta kao zaseban proces, u tablici je medijan. Sva 72 mjerenja, 18 jezika i runtimea puta 4 zadatka, dala su točan checksum.

1. JSON: niz od 20 000 zapisa s id, words i score, parsiranje 90 puta, zbroj words i score. Checksum 538200000. Biblioteka je standardna ili uobičajena za ekosustav, pa ovaj zadatak mjeri biblioteku koliko i jezik.
2. Tekst: korpus od oko 2 MB, pet iglica, ductura, student, mentor, rad, evidencija, brojanje preklapajućih pojavljivanja, 60 ponavljanja. Checksum 3409200.
3. Tablica: 30 puta milijun redaka, zbroj tri stupca i brojanje redaka iznad praga, kao provjera zbrojeva i postotaka. Checksum 44969970000.
4. Replay log: 30 puta 200 000 događaja nad mapom od 5 000 ključeva, upis, brisanje i čitanje. Checksum 105000315000.

## Rezultati, medijan u milisekundama

| Jezik | JSON | Tekst | Tablica | Replay | Zbroj |
|---|---:|---:|---:|---:|---:|
| Blood | 51,3 | 113,9 | 142,2 | 58,9 | 366,3 |
| TypeScript (Bun) | 202,2 | 216,4 | 216,0 | 106,1 | 740,7 |
| Rust | 220,4 | 274,7 | 164,5 | 133,1 | 792,7 |
| TypeScript (Deno) | 339,5 | 355,4 | 277,3 | 110,8 | 1.083,0 |
| TypeScript (Node) | 575,0 | 341,9 | 261,8 | 116,8 | 1.295,5 |
| C# | 1.142,2 | 180,6 | 245,2 | 78,1 | 1.646,1 |
| Zig | 677,5 | 759,7 | 165,6 | 71,6 | 1.674,4 |
| Go | 1.077,6 | 463,9 | 203,9 | 134,3 | 1.879,7 |
| Java | 1.225,1 | 147,1 | 258,9 | 249,5 | 1.880,6 |
| Kotlin | 1.235,5 | 199,0 | 217,6 | 241,7 | 1.893,8 |
| C++ | 2.251,8 | 342,9 | 146,6 | 35,6 | 2.776,9 |
| Gleam (JS+Node) | 1.212,1 | 505,7 | 200,4 | 1.555,7 | 3.473,9 |
| OCaml | 2.541,3 | 959,6 | 237,6 | 288,8 | 4.027,3 |
| Dart | 1.933,0 | 3.419,2 | 182,9 | 131,4 | 5.666,5 |
| Elixir | 2.754,1 | 1.279,8 | 430,1 | 2.336,3 | 6.800,3 |
| Swift | 9.355,5 | 1.199,5 | 149,6 | 160,7 | 10.865,3 |
| Haskell | 8.713,3 | 1.688,7 | 356,8 | 1.335,9 | 12.094,7 |
| Python | 1.532,2 | 1.893,7 | 14.127,3 | 2.062,9 | 19.616,1 |

## Što se vidi

Blood pobjeđuje u JSON-u, tekstu i tablici, u Replayu je drugi iza C++-a. Binarna datoteka 229 KiB, ponovna gradnja 0,33 s, program je prošao check, build i lint iz prvog pokušaja bez ijedne greške prevoditelja. To je jak znak za agent-first jezik, ali jedan mali program ne dokazuje zrelost ekosustava.

Bun je 1,75 puta brži od Nodea u zbroju i 2,8 puta u JSON-u, isti TypeScript kod bez promjene. To je najjeftinije ubrzanje dostupno Ducturi danas, za skripte, testove i pozadinske radnike prvo, poslužitelj tek nakon provjere kompatibilnosti.

Rust je najbrži zreli nativni jezik ukupno i drugi u JSON-u. C++ je najbrži u Replay mapi, ali nlohmann JSON je spor, pa biblioteka ruši prosjek. Zig je brz u tablici i Replayu, spor u tekstu i JSON-u, a gradnja je trajala 33 s.

Java i Kotlin su brzi u tekstu, srednji ukupno, uz JVM zagrijavanje unutar mjerenja. C# je uravnotežen i brz u Replayu. Go je srednji svugdje, bez slabog mjesta.

Gleam je testiran na JavaScript cilju s Nodeom jer Erlang na stroju nije bio dostupan u trenutku gradnje, a dostupni OTP 25 je stariji od onoga što Gleam 1.19 traži. Replay mapa mu je spora na tom cilju. Elixir, OCaml i Haskell rade na starijim verzijama iz Ubuntu repozitorija, pa njihove brojke nisu slika najnovijih izdanja. Swift JSONSerialization na Linuxu i Haskell aeson u ovoj verziji izrazito su spori u JSON-u, dok su u tablici brzi. Dart je brz u tablici, spor u traženju teksta.

Python tablica 14,1 s pokazuje pravilo iz ranijeg izvještaja, čisto računanje u Pythonu ne ide, za to služe biblioteke u nativnom kodu ili drugi jezik.

## Verzije, gradnja i veličina

Gradnja je ponovna gradnja jednog programa, s toplim cacheom gdje ga alat ima. Veličina je binarna datoteka, jar, dll ili izvor, bez runtimea koji jezik traži na stroju.

| Jezik | Verzija | Gradnja | Veličina |
|---|---|---:|---:|
| Blood | 0.0.26 | 0,33 s | 223 KiB |
| TypeScript (Bun) | Bun 1.4.4 | bez gradnje, izvor se pokreće izravno | 1,7 KiB izvor |
| Rust | 1.101.0, serde_json 1.0.157 | 2,65 s | 578 KiB |
| TypeScript (Deno) | Deno 2.9.10 | bez gradnje, izvor se pokreće izravno | 1,7 KiB izvor |
| TypeScript (Node) | Node 24.22.1 | bez gradnje, izvor se pokreće izravno | 1,7 KiB izvor |
| C# | .NET 10.0.405 | 3,32 s | 8 KiB |
| Zig | 0.17.1 | 33,37 s | 4,3 MiB |
| Go | 1.27.5 | 1,14 s | 3,8 MiB |
| Java | Temurin 25.0.5.1, Jackson 2.23.1 | 2,22 s | 4 KiB |
| Kotlin | 2.5.0 na JVM 25, Jackson 2.23.1 | 12,14 s | 5,6 MiB |
| C++ | g++ 13.3.0, nlohmann json.hpp | 5,13 s | 143 KiB |
| Gleam (JS+Node) | 1.19.2, gleam_json 3.1.0, cilj JavaScript | 0,35 s | 1000 KiB |
| OCaml | 4.14.1, Yojson | 0,63 s | 1,9 MiB |
| Dart | 3.14.5 | 2,33 s | 6,3 MiB |
| Elixir | 1.14.0, OTP 25, Jason 1.4.5 | 2,24 s | 1,2 MiB |
| Swift | 6.4.4 | 4,56 s | 40 KiB |
| Haskell | GHC 9.4.7, aeson 2.1.2.1 | 0,87 s | 33,5 MiB |
| Python | 3.12.3 | bez gradnje | 1,8 KiB izvor |

## Greške i problemi tijekom testa

Blood, Go, Rust, C++, Zig, Dart i OCaml prošli su bez većih problema. Haskell program imao je jednu grešku tipa, dvosmislen tip dekodiranog JSON-a, ispravljena jednom anotacijom. Kotlin jar u prvom pokušaju nije imao Jackson na classpathu. C# publish traži DOTNET_ROOT jer nije samostalan. Swift, Elixir, OCaml i Haskell alati morali su se dovući naknadno jer je apt zrcalo bilo nedostupno, pa su verzije starije. Gleam je završio na JavaScript cilju umjesto Erlang cilja.

## Odluka za Ducturu

Ductura ostaje TypeScript. Prvo probati Bun na skriptama, testovima i pozadinskim zadacima gdje je isti kod. Rust ostaje izbor za izmjereni vrući modul, provjeru podudaranja, Replay izračun ili WebAssembly. Blood pratiti i ponoviti ovaj isti test na svakoj većoj verziji, ući tek kad izađe iz pre-alpha i kad sigurnosni dijelovi budu provjereni. Rattle ne dirati dok ne dobije gotovu binarnu datoteku i razumne zahtjeve. Python ostaje za skripte i podatke, ne za petlje.

Ovaj test mjeri sirovo računanje u jednom procesu. Ne mjeri bazu, mrežu, preglednik ni brzinu razvoja, a u Ducturi većina zahtjeva čeka bazu i mrežu. Zato ni 3,5 puta brži Blood ne znači 3,5 puta bržu aplikaciju.
