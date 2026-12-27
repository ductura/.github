# Krug u cijeloj aplikaciji

Uzor za brze radnje izvan uređivača (Daniel, 27. 12. 2026.: „sviđa mi se ova ideja za uloge, tako da može”). Otvori `krug-u-aplikaciji.html`; gore se bira uloga. Osobe i podaci su izmišljeni.

## Što mora biti isto

- Točka i krug izgledaju i kreću se kao u [uređivaču](../editor-krug/README.md). Koristi se ista komponenta, ne druga.
- Klik na red označi ga i pokaže točku uz pokazivač; klik na točku otvara krug s radnjama za taj red. Klik na prazno mjesto daje prečace stranice.
- Klik na naziv, kvačicu ili gumb radi što i dosad. Desni klik i Shift+F10 odmah otvaraju krug.
- Dok je krug otvoren, ostali redci se povuku. Sredina kruga kratko kaže što radnja radi.
- Kad je označeno više redaka, krug nudi samo ono što vrijedi za sve.
- Stranice nemaju kartica: naslov, redci i crta od 1 px.

## Što je u aplikaciji drukčije

- Nude se samo radnje koje u aplikaciji već postoje i na koje osoba ima pravo. Popis u prototipu je prijedlog, ne nalog za nove funkcije.
- Predaja, objava, vraćanje na doradu, produljenje roka, potvrda i opoziv uloge otvaraju postojeći prozor potvrde. Krug ih nikad ne provodi sam.
- S manje od tri radnje nema kruga; gumb ostaje vidljiv na stranici.
- Svaka radnja ima i drugi put, bez kruga. Krug radi i tipkovnicom, dodirom i s čitačem zaslona, a uz smanjeno kretanje nema animacija.

## Red izrade

Počinje nakon ED-KRUG-01 do 04 u uređivaču. Svaki korak je zaseban zadatak.

| Oznaka | Što |
|---|---|
| KRUG-1 | Student: Moji radovi i Moj tjedan |
| KRUG-2 | Nastavnik: predaje zadatka, jedna i više označenih |
| KRUG-3 | Administrator ustanove: Korisnici |
| KRUG-4 | Mrežni inženjer: Alarmi i incidenti |

Posebne radnje za svaki pojedini ekran dodaju se tek kad je cijela aplikacija gotova (Daniel, 27. 12. 2026.). Do tada se krug ne širi na druge ekrane. Administrator aplikacije nije u opsegu.
