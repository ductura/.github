# Pretraga Hrčka iz uređivača (stavka 6b, D-340)

**Stanje 24. 12. 2026.: u gradnji.** HR-1 i HR-2 su spojeni. HR-3 čeka odobrenje [dopune plana napada](https://github.com/danielrisavi77-create/Ductus/issues/2085#issuecomment-8046248831). Risk: critical. Funkcija ostaje isključena dok DPIA nije gotova.

## 1. Što student dobiva

Student u uređivaču upiše temu, naslov ili autora i dobije do deset članaka s Hrčka. Svaki rezultat vodi na zapis na Hrčku i može se dodati u literaturu. Danas uređivač samo otvara vanjsku pretragu (OC-347).

## 2. Što Hrčak dopušta

Pročitano 24. 12. 2026.:

- **Podaci o člancima** smiju se koristiti bez prethodne dozvole, uz poveznicu na zapis i izvor „Hrčak - Portal hrvatskih znanstvenih i stručnih časopisa” ([politike](https://hrcak.srce.hr/politike)).
- **Cijeli radovi** traže prethodnu obavijest. Ovaj plan ih ne preuzima.
- **Stranica za pretragu** zabranjena je programima ([robots.txt](https://hrcak.srce.hr/robots.txt)), pa se ne koristi.
- **OAI-PMH** daje podatke u skupinama po 100 i nema pretragu. Zato Ductura vodi vlastiti popis.

## 3. Kako radi

1. **Jedan čitač.** Hrčak i Dabar čita samo servis za podudarnost (odluka orkestratora 24. 12. 2026.), da se nijedan katalog ne čita dvaput. Raspored, razmak između poziva i potpuni prolazi njegova su obveza.
2. **Preuzimanje.** Radnik Ducture od servisa preuzima gotove zapise, najviše 100 odjednom, i sprema ih u jedan popis za oba kataloga (Institution_server#1978).
3. **Uklanjanje.** Povučen zapis nestaje iz popisa. Zapis koji nedostaje uklanja se tek kad servis potvrdi da je katalog pročitan u cijelosti, i to samo ako je viđeno barem 99 % spremljenih zapisa.
4. **Pretraga.** Ide samo nad vlastitim popisom. Upit ne izlazi iz Ducture i ne sprema se.

**Sprema se:** katalog i oznaka zapisa, vrsta rada, naslov po jeziku, autori, godina, časopis, ISSN, svezak, broj, izdavač ili ustanova, DOI, URN, navedena licenca, oznaka pristupa i dan promjene. **Ne sprema se:** sažetak, ključne riječi, tekst o pravima ni datoteka.

## 4. Pretraga na hrvatskom

- Kvačice i velika slova ne smiju utjecati na rezultat: „skolstvo” nalazi „školstvo”.
- Padeže baza sama ne prepoznaje. Prva inačica traži i po početku riječi, a to ograničenje piše u pomoći.
- Redoslijed: podudaranje u naslovu, zatim autor, zatim časopis; kod izjednačenja noviji rad.

## 5. Zadaci

| # | Zadatak | Repo | Risk | Ovisi o |
|---|---|---|---|---|
| HR-1 | Ugovor rute `POST /api/v1/sources/hrcak/search` i lažni poslužitelj | SRV | critical | 1a |
| HR-2 | Tablica popisa za Hrčak i Dabar, RLS i matrica pristupa | SRV | critical | HR-1 |
| HR-3 | Preuzimanje od servisa: baza (a), radnik i prekidač (b), naredbe operatera (c) | SRV | critical | HR-2 |
| HR-4 | Pretraga i ruta | SRV | critical | HR-2 |
| HR-5 | Prototip: mjesto pretrage u dodavanju izvora | prototip | low | – |
| HR-6 | Zaslon u uređivaču | WEB | standard | HR-1, HR-5 |
| HR-7 | Redak u popisu obrada za DPIA | `.github` | low | – |

Web koji prihvaća nova polja ide prije poslužitelja koji ih šalje.

## 6. Za DPIA

- Autori članaka su imenovane osobe. Podaci su javni, ali Ductura ih sprema, pa trebaju svrha, rok i način uklanjanja na zahtjev.
- **Otvoreno:** kad se izvor isključi na zahtjev autora, njegov naslov i ime autora zasad ostaju u već izrađenim izvještajima o podudarnosti. Treba odlučiti ostaju li.
- **Otvoreno:** do odluke vrijedi stroži izbor, pa isključenje iz pretrage znači i prestanak uspoređivanja.
- Trag isključenja ima broj zapisa, dan i razlog iz zatvorenog popisa. Broj vodi na javni zapis s imenom, pa je i to osobni podatak.
- O studentu se ne sprema ništa: ni upit ni činjenica da je pretraživao. Nastavnik to ne vidi.
- Hrčak ne dobiva nikakav podatak o studentu ni ustanovi.

## 7. Uključivanje

Funkcija se uključuje tek kad su ispunjena sva tri uvjeta: DPIA gotova, svi testovi iz plana napada prolaze, a slika zaslona ima Danielovo odobrenje. Do tada u produkciji nema nijednog poziva prema Hrčku ni Dabru: ni iz servisa, ni iz radnika, ni s weba. Ako DPIA bude negativna, popis se briše cijeli, zajedno s kopijom kod servisa za podudarnost.

## 8. Pretpostavke koje treba potvrditi pri gradnji

- Službeni kontakt u zaglavlju poziva mora biti adresa službe, ne osobna.
