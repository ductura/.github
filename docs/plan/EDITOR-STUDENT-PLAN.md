# Studentski editor: plan popravaka i poboljšanja

Otvoreno 11. 12. 2026. Vlasnik plana: sesija lab-editor. Daniel je plan odobrio 11. 12. („Može, zapiši plan u docs/plan i kreni”).

Plan pokriva dio editora koji student vidi i u kojem piše (`packages/app/src/host/editor/**`, WEB). Reprodukcija rada i nastavnikov pogled imaju svoje zadatke i ovdje ih nema.

## Cilj

Student otvori rad i odmah piše: tekst je čitljiv na svakoj širini, oko lista je samo ono što mu u tom trenutku treba, a svaka poruka kaže jednu stvar na jednom mjestu.

## Pravila koja vrijede za svaki zadatak

- Jedan zadatak je jedan PR prema `main`. Posao dolazi iz `red.json`.
- Svaki vizualni dio Daniel prvo vidi lokalno; PR se otvara tek nakon toga.
- Dokaz uz SPREMAN su snimke prije i poslije na 1440, 1250, 1050 i 400 px. Axe, lint i testovi ostaju obvezni.
- Za editor je izvor istine sama aplikacija. `DIZAJN-PRAVILA.md` za editor ne vrijedi.
- Nikad obojen lijevi rub na obavijesti, navodu ni grešci. Bez točkica „·”. Ikone govore što znače.
- Ništa se ne dodaje dok se ne provjeri može li se isto postići micanjem ili grupiranjem postojećeg.
- Pravila predaje, evidencija i trag unosa ne mijenjaju se ovim planom. Mijenja se samo prikaz.

## Polazište

Nalaz je iz lokalnog pregleda 11. 12. 2026. na izmišljenom radu, u tamnoj temi, na 1440, 1250, 1050 i 400 px.

Nije pregledano: svijetla tema, „Kako vidi nastavnik”, navodi s @, bilješke, komentari, cijeli prolaz tipkovnicom i kontrast. To je korak 1.

## Koraci

### Korak 1: dovršiti pregled

Pregled onoga što nije pregledano (popis iznad), bez izmjena koda. Svaki novi nalaz ide orkestratoru kao prijedlog za `red.json`.

Gotovo je kad: za svaku stavku s popisa postoji snimka i rečenica o tome valja li ili ne, a novi nalazi su prijavljeni.

### Korak 2: list i raspored

Ovo ide prvo jer sve ostalo stoji na listu.

| Zadatak | Što ne valja | Gotovo je kad |
|---|---|---|
| ED-STUD-LIST-VELICINA | Na 1440 px list je širok 570 px, na 1050 px 482 px, a tekst je oko 15 px. Desni panel na 1050 px zauzima oko pola zaslona. | List je najveći dio zaslona na 1440, 1250 i 1050 px. Tekst rada je najmanje 16 px. Na 1050 px desni panel ne uzima listu više od trećine širine ili je ladica. |
| ED-STUD-MOBITEL-PRIJELOM | Na 400 px list je smanjena stranica i tekst je oko 8 px. | Na širini do 640 px tekst se prelama na širinu zaslona u veličini od najmanje 16 px. Nema vodoravnog pomicanja lista. Prijelomi stranica vide se kao tanka oznaka, a ne kao smanjena stranica. Usklađeno s ED-DIZ-MOBITEL-M1 do M4, bez dupliranja. |
| ED-STUD-MOB-RED-STANJA | Na 400 px donji red („Spremljeno na uređaju”, „Što se bilježi”) je iza donje alatne trake. | Stanje spremanja i „Što se bilježi” vide se cijeli na 400 px, i kad je tipkovnica otvorena. |

Za veličinu lista i mobitel Daniel dobiva dvije ili tri varijante lokalno i bira jednu. Ta dva zadatka dijele isti dio koda i istu odluku (kako se list ponaša po širini), pa se rade jedan za drugim.

### Korak 3: jasnoća

| Zadatak | Što ne valja | Gotovo je kad |
|---|---|---|
| ED-STUD-PRIJE-PREDAJE | Prozor istodobno piše da je predaja blokirana i da upozorenja ne blokiraju. Svih sedam stavki ima istu crvenu ikonu. | Na vrhu je jedna rečenica: može li se predati ili ne. Ono što blokira i ono što samo upozorava su dvije odvojene skupine s različitim ikonama. Svaka stavka vodi na mjesto u radu. Pravila predaje su ista. |
| ED-STUD-OBAVIJEST-OZNAKE | Obavijest o mjestima s oznakom [?] ili [izvor] stoji na listu iznad naslova, većim slovima od teksta. | Obavijest nije na listu. Ne pomiče tekst i nije veća od teksta rada. |
| ED-STUD-LIJEPLJENJE-PORUKA | Nakon lijepljenja student ne dobiva nikakvu poruku. | Nakon lijepljenja kratka poruka kaže što se dogodilo i što se bilježi. Provjereno pravim Ctrl+V. Evidencija i trag unosa se ne diraju. |
| ED-STUD-LITERATURA-PISMO | Naslov i stavke literature su u drugom pismu i veličini nego tekst rada. | Literatura je u pismu i veličini teksta rada. |

### Korak 4: manje buke

| Zadatak | Što ne valja | Gotovo je kad |
|---|---|---|
| ED-STUD-MANJE-KONTROLA | Na 1440 px vidljivo je 129 kontrola. Poruka „Za provjeru” stoji na četiri mjesta. | Poruka „Za provjeru” stoji na jednom mjestu. Rijetko korištene kontrole su iza jednog izbornika. Broj vidljivih kontrola na 1440 px je izmjeren prije i poslije i upisan u PR. Nijedna funkcija nije uklonjena. |
| ED-STUD-KONTROLE-IMENA | Pet kontrola nema ime. Neki ciljevi su 8×8 i 38×19 px. | Svaka kontrola ima ime koje čita čitač zaslona. Svaki cilj je najmanje 24×24 px, na dodir 44×44 px. |

### Korak 5: sitnice

| Zadatak | Što ne valja | Gotovo je kad |
|---|---|---|
| ED-STUD-OTVORI-ZADNJE | Rad se otvara na naslovnoj stranici. | Rad se otvara na mjestu gdje je student zadnje pisao. Položaj se pamti samo lokalno. |
| ED-STUD-VODIC-FOKUS | Vodič „Prvi koraci” prekriva vrh lista. Nakon „Preskoči vodič” fokus ne ide u tekst. | Vodič ne prekriva tekst rada. Nakon zatvaranja fokus je u tekstu. Usklađeno s ED-DIZ-OBILAZAK. |

## Redoslijed

1, zatim 2, 3, 4 i 5. Unutar koraka redom kako su zadaci navedeni. Daniel može redoslijed promijeniti u bilo kojem trenutku; promjena se upisuje ovdje.

## Stanje

Napredak zadataka čita se iz `brojke.mjs`, ne iz ovog dokumenta.
