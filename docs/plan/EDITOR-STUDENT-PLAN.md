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

### Korak 6: naredbe u editoru (Daniel 19. 12.)

Izvor: dva pregleda koda 19. 12. 2026. (čitanje, bez pokretanja u pregledniku). Temelji su dobri: prečaci imaju jednu definiciju (`P/shortcuts/shortcut-definitions.ts`), paleta (Ctrl+K) traži bez dijakritika i pamti nedavne, desni klik i Shift+F10 postoje. Problem je što se ista naredba na različitim mjestima drukčije zove i radi, a dio je pokvaren ili skriven. P = `packages/app/src/host/editor`, C = `src/components/editor`.

| Zadatak | Što ne valja | Gotovo je kad |
|---|---|---|
| NAR-1 Pokvareno | "Podcrtano" i "Numerirani popis" sivi u paleti iako postoje (`palette.ts` nema akcije za `underline`, `numberedList`); `/runda` nema radnju (`C/triggers/items.ts`); gumb za kontekst ne pokreće radnje za navod, tablicu i sliku (`cursorPlaceOf` u `P/toolbar/StudentToolbar.tsx`); Ctrl+Shift+B za blok-citat (`editor-core/src/editor/quote.ts`) nije na popisu prečaca, a u Chromeu ga zauzima traka oznaka. | Sve četiri stavke rade ili su uklonjene; test za svaku. |
| NAR-2 Paleta pokazuje prečac i razlog | Prečaci u paleti su ručno upisani nizovi i vide se samo u `title` (`C/commands/AllTools.tsx`); razlog nedostupnosti je u skrivenom tekstu. | Prečac uz naredbu čita se iz `shortcut-definitions.ts` i vidljiv je; razlog nedostupnosti je vidljiv; nedavne naredbe na vrhu. |
| NAR-3 Sinonimi i hrvatska pretraga | Nema sinonima; kosa naredba filtrira po prefiksu bez uklanjanja dijakritika. | Polje `aliases` (fusnota/bilješka, literatura/izvori/bibliografija, sadržaj/kazalo, tablica/tabela); dj nalazi đ; ista pretraga u paleti i kosoj naredbi. |
| NAR-4 Jedan naziv za jednu naredbu | Komentar ima pet naziva; Odloži, "Spremi isječak" i "Označi mjesto" su ista radnja; "Za provjeru" i "Mjesto za dopunu" su ista naredba; "U blok-citat" i "U fusnotu" imaju po dvije izvedbe s različitim porukama (Uredi naspram desnog klika i palete). | Jedan naziv i jedna izvedba po naredbi na svim mjestima; test usklađenosti naziva. |
| NAR-5 Desni klik prema mjestu | Na tablici samo grafikon; slika, navod, fusnota i naslov nemaju svoj izbornik (`P/toolbar/context-menu-model.ts`). | Tablica: retci, stupci, zaglavlje, opis. Slika: opis, širina, zamijeni. Navod: izvor, stranica, uredi. Fusnota: idi na tekst. Naslov: razina, premjesti poglavlje. Radi i s Shift+F10 i tipkom Menu. |
| NAR-6 Prečaci na hrvatskoj tipkovnici | Ctrl+Alt+0 do 3, Ctrl+Alt+M i H te Ctrl+\ na Windowsu se sudaraju s AltGr (zaključak iz rasporeda, nije testirano). | Prečaci se vežu uz fizičku tipku (`e.code`), postoje zamjene bez interpunkcije (npr. Ctrl+Shift+O za strukturu); provjereno na stvarnoj hrvatskoj tipkovnici na Windowsu i macOS-u. |
| NAR-7 Kosa naredba za sve umetke | 17 stavki, nedostaju jednadžba, naslov 1 do 3, prijelom stranice. | Sve umetke s trake i iz Umetni moguće je dodati kosom naredbom, s istom pretragom kao paleta. |
| NAR-8 Jedan registar naredbi | Traka, paleta, kosa naredba, desni klik i mjehurić imaju odvojene popise. | Jedan registar (id, naziv, sinonimi, prečac, faza, mjesta, uvjet dostupnosti) puni sve površine; test čuva usklađenost; uvodi se skupinu po skupinu. |
| NAR-9 Stalna traka od 12 i faze rada | Previše kontrola na traci (vidi Polazište). | Stalno: Poništi i Ponovi, stil odlomka, podebljano, kurziv, popis, navod, fusnota, Umetni, komentar, provjera, paleta, izbornik faze. Faza (plan, pisanje, citiranje, provjera, predaja) mijenja samo 3 do 4 gumba zdesna. Ostalo u paleti, kosoj naredbi i desnom kliku. Daniel vidi lokalno prije spajanja. Usklađeno s ED-STUD zadacima iz Koraka 4. |
| NAR-10 Sitnice koje se osjete | Nema poticaja na prečace; strukturne naredbe nemaju brzo poništavanje; mjehurić se javlja već od prvog znaka. | Nakon trećeg klika mišem jednom se predloži prečac (može se isključiti); premještanje poglavlja i brisanje tablice nude Poništi; mjehurić tek od nekoliko znakova; ciljevi najmanje 24 px; provjera čitačem ekrana NVDA. |

## Redoslijed

1, zatim 2, 3, 4 i 5. Korak 6: NAR-1 do NAR-4 odmah (brze pobjede, mogu paralelno s koracima 2 do 5), zatim NAR-5 do NAR-7, a NAR-8 i NAR-9 zajedno s Korakom 4. Unutar koraka redom kako su zadaci navedeni. Daniel može redoslijed promijeniti u bilo kojem trenutku; promjena se upisuje ovdje.

## Stanje

Napredak zadataka čita se iz `brojke.mjs`, ne iz ovog dokumenta.
