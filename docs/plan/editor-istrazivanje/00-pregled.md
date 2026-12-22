# Editor: drugi krug istraživanja (19. 12.)

Daniel je 19. 12. zatražio detaljno istraživanje u dva smjera: kako poboljšati sve postojeće funkcije editora i koje funkcije još nedostaju. Ovaj krug nastavlja `../editor-funkcije-istrazivanje.md`, koji ima 36 praznina i ED-FAK-01..10. Sve navedeno ovdje dolazi tek nakon ED-OGL-11..27, kad editor izgleda kao ogledni rad. Izgled ostaje ogledni rad, a sve dodatno otvara se u prozoru.

| Faza | Datoteka | Prijedlozi | A | B | C |
|---|---|---|---|---|---|
| A: miš, odabir, tipkovnica | `A-interakcija.md` | 17 | 6 | 9 | 2 |
| B: poboljšanje postojećih funkcija | `B-postojece-funkcije.md` | 114 | 47 | 42 | 25 |
| C: nove funkcije | `C-nove-funkcije.md` | 28 | 5 | 14 | 9 |
| D: tijek pisanja, mobitel, pristupačnost | `D-tijek-pristupacnost.md` | 27 | 11 | 11 | 5 |
| E: kružni izbornik (Design Studio) | `E-kruzni-izbornik.md` | 1 | | | |

Dopuna 23. 12.: rad izravno na listu i krug na klik su u `H-izravno-uredivanje.md`, a zadaci ED-POB-76 do 102 u `F-plan-zadataka.md`, odjeljak 10b.

Druga dopuna 23. 12.: usporedba s Wordom i LibreOfficeom, literatura po fakultetu i alati za sve struke su u `I-word-libreoffice-struke.md`, a zadaci ED-POB-103 do 162 u `F-plan-zadataka.md`, odjeljak 10c.

Treća dopuna 23. 12.: Lekta u editoru je u `J-lekta-u-editoru.md`, a zadaci ED-POB-163 do 181 u `F-plan-zadataka.md`, odjeljak 10d.

## Najveći dobici

1. **Izbornik nad odabirom ovisi o vrsti odabira** (A). Isti skup radnji vrijedi za desni klik i kružni izbornik (E). Desni klik dobiva Lekta ispravak, „Poveži izvor” i „Pitaj nastavnika”.
2. **Lijepljenje** (A, evidencija): „Zalijepi kao običan tekst” (Mod+Shift+V) i „Spoji retke” za tekst iz PDF-a. Oznaka izvora `paste` ostaje.
3. **Pregled bez klika** (A): miš ili fokus na navodu, fusnoti, poveznici ili unakrsnoj referenci otvara pregled.
4. **Lekta nad cijelim radom** (B): pravila paketa (numeracija, navodi i popis, DOI) s nalazima uz mjesto u tekstu.
5. **Word izvoz s pravim stilovima** (B, SRV): bilješke, polja SEQ/REF/TOC, OMML formule. Uvoz .docx čuva Zotero/Mendeley polja.
6. **Izvori** (B, shema): DOI/ISBN dohvat, CSL JSON i pravi BibTeX uvoz, izvještaj uvoza.
7. **Tablice i fusnote** (B): poravnanje stupaca, zaglavlje koje se ponavlja, bilješka ispod tablice, oblikovanje u fusnoti.
8. **Spremanje** (D, evidencija): stalna oznaka stanja, spremanje pri zatvaranju kartice, zaštita od sukoba dviju kartica.
9. **Dugi rad** (D): mjerenje tipkanja na 100, 200 i 300 stranica prije odluke o virtualizaciji; „Nastavi gdje si stao”.
10. **Mobitel i pristupačnost** (D): traka iznad tipkovnice na zaslonu, najave za čitač zaslona, smanjeno kretanje u cijelom editoru, ručni prolaz s NVDA i VoiceOver.
11. **Prije predaje** (C): provjera pristupačnosti dokumenta, provjera osobnih podataka u radu, metapodaci za repozitorij, pravilo brojanja riječi fakulteta.

## Napomene

- **Licence:** citeproc-js, `@citation-js/plugin-csl` i CSL XML stilovi ne ulaze (D-255). Ostaje vlastiti oblikovatelj navoda (D-83). CSL JSON smije kao format podataka za uvoz i izvoz.
- **Kritično (evidencija):** lijepljenje, drop, sukob kartica, oporavak i diktat. Svaki takav zadatak treba ODOBRENO.
- **SRV:** Word izvoz i uvoz, DOI dohvat i metapodaci idu Poslužitelju.
- **Neprovjereno:** upute FER-a i Arhitektonskog fakulteta, te dio ponašanja Worda, Overleafa i Notiona. U datotekama su označeni kao „provjeriti”.
- **Odluka (Daniel, 19. 12.):** u plan ide svih 186 prijedloga iz A do D. Raspored je u `F-plan-zadataka.md`, a 111 zadataka (ED-POB-*, ED-NOV-* i njihovi SRV parovi) u `F-red.json`. Prijedlozi koji tada nisu imali zadatak dobili su ga 23. 12. (F, odjeljak 11).
- **Otvoreno:** prečac kružnog izbornika Mod+. sudara se s „Načinom fokusa” (F, odjeljak 13).
