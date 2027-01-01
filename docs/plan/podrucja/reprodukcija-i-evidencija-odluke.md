# Reprodukcija i evidencija: odluke, pravila i preostale stavke

Doslovno preneseni retci s odlukama, pravilima i otvorenim pitanjima te retci s ID-evima kojih nije bilo u planu. Područje: [reprodukcija-i-evidencija.md](reprodukcija-i-evidencija.md). Ostali tekst dokumenta nije ovdje; ostaje u izvoru. Stanje u kodu nije provjereno.

## [ISTR-2-TSA.md](../ISTR-2-TSA.md)

- **ADR [dnevnik potvrda po domeni](../../ductus/adr/2026-11-02-dnevnik-potvrda-po-domeni.md):**
- **Stanje u SRV-u (26. 11. 2026., grana `migracija/kopija-ductus-backend`):**
- Izlaz je u postojećem obliku (`ISPRAVNO` / `NEISPRAVNO: <kod>`) i nikad ne ispisuje ulaz.
- TSA-u ide samo hash. Nikad ne ide sadržaj, identifikator, ime ni drugi osobni podatak.
- Lažni TSA nikad ne primi ništa osim ispravnog `TimeStampReq` s imprintom od 32 bajta.

## [PLAN-PODUDARNOST.md](../PLAN-PODUDARNOST.md)

- Stanje 27. 12. 2026. Nalog: Daniel, 27. 12. 2026. („detaljno bi trebalo napraviti plan po fazama, ono točno što treba raditi”).
- Stanje 27. 12. 2026.: 42,6 milijuna dokumenata, 26,3 milijarde riječi, 88 GB u privatnoj arhivi zajedno sa spojenim indeksom. Do granice od 95 GB ostaje oko 7 GB, pa veće nove zbirke traže drugo mjesto ili manji indeks.
- Nalog: Daniel, 27. 12. 2026. („da vidiš gdje su sve rupe” i „da pronađe tu literaturu online, skine ih i da ih možemo zabilježiti za kasnije radove”).
- Novi zajednički indeks (27. 12. 2026.): 466 dijelova, 40.898.034 različita dokumenta (izostavljeno 1.727.027 ponovljenih), 22,8 GB. Na 13 radova s ubačenim odlomcima nađeno je doslovnih 39 od 39, a s promijenjenom svakom petom riječi 36 od 39.
- Van izlaze samo naslov, autor, godina, DOI i poveznica iz literature, nikad tekst rada.

| Odluka | Potrebna za |
|---|---|
| Prostor iznad 100 GB: vlastiti disk ili plaćena arhiva | fazu 4 |
| Dvadeset radova uz pristanak i pristup Turnitinu | fazu 7 |

## [TEST-BLOOD-RATTLE-2026-12-29.md](../istrazivanja/TEST-BLOOD-RATTLE-2026-12-29.md)

- Datum: 29.12.2026. Stroj: Linux x86-64, 4 jezgre, 8 GB RAM. Izolirano, bez produkcije, Ductura kod nije diran. Kod svih programa: `test-svi-jezici-kod/` uz ovaj izvještaj.
