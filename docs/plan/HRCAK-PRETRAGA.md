# Pretraga Hrčka iz uređivača (stavka 6b, D-340)

**Stanje 24. 12. 2026.: PLAN, bez koda.** Risk: critical. Plan napada: [Ductus#2085](https://github.com/danielrisavi77-create/Ductus/issues/2085). Gradnja počinje nakon stavke 1a. Funkcija ostaje isključena dok DPIA nije gotova.

## 1. Što student dobiva

Student u uređivaču upiše temu, naslov ili autora i dobije do deset članaka s Hrčka. Svaki rezultat vodi na zapis na Hrčku i može se dodati u literaturu. Danas uređivač samo otvara vanjsku pretragu (OC-347).

## 2. Što Hrčak dopušta

Pročitano 24. 12. 2026.:

- **Podaci o člancima** smiju se koristiti bez prethodne dozvole, uz poveznicu na zapis i izvor „Hrčak - Portal hrvatskih znanstvenih i stručnih časopisa” ([politike](https://hrcak.srce.hr/politike)).
- **Cijeli radovi** traže prethodnu obavijest. Ovaj plan ih ne preuzima.
- **Stranica za pretragu** zabranjena je programima ([robots.txt](https://hrcak.srce.hr/robots.txt)), pa se ne koristi.
- **OAI-PMH** daje podatke u skupinama po 100 i nema pretragu. Zato Ductura vodi vlastiti popis.

## 3. Kako radi

1. **Prvo preuzimanje.** Radnik čita OAI-PMH stranicu po stranicu, s najmanje pet sekundi razmaka. Za oko 319.000 radova to je oko 3.200 poziva, oko 1,4 GB prometa i procijenjenih 7 do 8 sati.
2. **Dnevno osvježavanje.** Preuzima samo promjene od zadnjeg dana, uz preklapanje jednog dana. U prosincu je to bilo oko 80 zapisa dnevno.
3. **Potpuni prolaz jednom mjesečno.** Hrčak ne javlja uklonjene zapise. Zato se zapis koji nedostaje u dovršenom potpunom prolazu miče iz pretrage. Nedovršen prolaz, ili prolaz s manje od 99 % prošlog broja zapisa, ne miče ništa i javlja kvar.
4. **Pretraga.** Ide samo nad vlastitim popisom. Upit ne izlazi iz Ducture i ne sprema se.

**Sprema se:** broj zapisa, naslov po jeziku, autori, časopis, ISSN, godina, svezak, broj, DOI i datum osvježavanja. **Ne sprema se:** sažetak, ključne riječi, tekst licencije ni datoteka.

## 4. Pretraga na hrvatskom

- Kvačice i velika slova ne smiju utjecati na rezultat: „skolstvo” nalazi „školstvo”.
- Padeže baza sama ne prepoznaje. Prva inačica traži i po početku riječi, a to ograničenje piše u pomoći.
- Redoslijed: podudaranje u naslovu, zatim autor, zatim časopis; kod izjednačenja noviji rad.

## 5. Zadaci

| # | Zadatak | Repo | Risk | Ovisi o |
|---|---|---|---|---|
| HR-1 | Ugovor rute `POST /api/v1/sources/hrcak/search` i lažni poslužitelj | SRV | critical | 1a |
| HR-2 | Tablica popisa, uloga za preuzimanje, RLS i matrica pristupa | SRV | critical | HR-1 |
| HR-3 | Radnik: prvo preuzimanje, dnevno osvježavanje, potpuni prolaz, prekidač | SRV | critical | HR-2 |
| HR-4 | Pretraga i ruta | SRV | critical | HR-2 |
| HR-5 | Prototip: mjesto pretrage u dodavanju izvora | prototip | low | – |
| HR-6 | Zaslon u uređivaču | WEB | standard | HR-1, HR-5 |
| HR-7 | Redak u popisu obrada za DPIA | `.github` | low | – |

Web koji prihvaća nova polja ide prije poslužitelja koji ih šalje.

## 6. Za DPIA

- Autori članaka su imenovane osobe. Podaci su javni, ali Ductura ih sprema, pa trebaju svrha, rok i način uklanjanja na zahtjev.
- O studentu se ne sprema ništa: ni upit ni činjenica da je pretraživao. Nastavnik to ne vidi.
- Hrčak ne dobiva nikakav podatak o studentu ni ustanovi.

## 7. Uključivanje

Funkcija se uključuje tek kad su ispunjena sva tri uvjeta: DPIA gotova, svi testovi iz plana napada prolaze, a slika zaslona ima Danielovo odobrenje. Do tada nema nijednog poziva prema Hrčku ni iz radnika ni s weba. Ako DPIA bude negativna, popis se briše cijeli.

## 8. Pretpostavke koje treba potvrditi pri gradnji

- Broj radova (oko 319.000) je iz [ranijeg istraživanja](PROVJERA-PODUDARNOSTI-ISTR.md), nije ponovno prebrojen.
- Promet i trajanje izračunati su iz jednog uzorka od 100 zapisa.
- Službeni kontakt u zaglavlju poziva mora biti adresa službe, ne osobna.
