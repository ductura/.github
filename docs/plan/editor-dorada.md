# Plan dorade editora: student i nastavnik (7. 12. 2026.)

Daniel je plan odobrio 7. 12. 2026.

Plan se temelji na četiri pregleda: vizualnom (30 nalaza sa snimkama), interakcijskom (40 nalaza), pregledu kvalitete prototipa i inventuri nastavničke strane.

Za svaki dio vrijedi isto:
- jedan dio je jedan PR;
- Daniel ga prvo vidi lokalno (http://localhost:5180), a PR ide tek kad on kaže „gotovo”;
- uz PR idu snimke prije i poslije na 1440, 1250, 1050 i 400 px;
- testovi izgleda prema prototipu (`e2e/editor-prototip-izgled.spec.ts`) dobivaju jednakovrijedne provjere u istom PR-u koji mijenja ono što zaključavaju.

Veličina dijela: S do pola dana, M oko jedan dan, L više od jednog dana.
**K** znači kritično (predaja ili evidencija). Takav dio traži ODOBRENO neovisnog pregleda, pa je sporiji.

## Što sam utvrdio u kodu

- „Kako vidi nastavnik” (`TeacherViewPage.tsx`) ne prikazuje editor. Tekst crta zasebnim komponentama (`TeacherViewSheet` i `V4Blocks`).
- Nastavnikov pogled uživo (`/nastavnik/rad/[id]`) poslužuje `host/teacher/work/pages.tsx`. `src/components/teacher/LiveWorkView.tsx` se ne koristi nigdje u rutama i vjerojatno je mrtav kod.
- Tekst studenta crtaju četiri različita renderera. Zato student, „Kako vidi nastavnik” i nastavnik ne vide isti list.

Posljedica: dio 0 (zajednički list) je velik posao (L), a ne samo preusmjeravanje.

## Dan 1, prijepodne: popuniti rupe u pregledu

Bez ovoga bi redoslijed plana bio naslijepo. Ova stanja nisu snimljena:
- 400 px: dijalozi, slash izbornik, mjehurić odabira i izbornici alatne trake;
- pravo predano stanje editora;
- podijeljeni listovi i čitanje naglas;
- predaja, koraci 2 i 3, u svijetloj temi i na 400 px.

Snimam ih ručno u pregledniku na 5180, bez novog builda. Nakon toga ponovno slažem redoslijed.

## Dan 1: prekršaji pravila i brze vidljive dorade

| # | Dio | Što | Vel. |
|---|---|---|---|
| 1 | Prekršaji pravila | Statusna traka spaja tekst s „ · ” (`StatusBar.tsx:135,144`, zabranjeno), a njezini testovi to zaključavaju. Ostali prekršaji: zakucani „Student A” (`PagedSheet.tsx:47`) i „Zagreb” (`PrintExportDialog.tsx:52`) te proturječni tekst „sve provjereno u redu, 0 u redu”. | S |
| 2 | Svijetla tema | List, platno i rub su gotovo iste boje. Tamnije platno, rub i sjena lista; obrubi kartica najmanje 3:1; sekundarni tekst najmanje 4.5:1 (`--ink-muted` je sad oko 3.9:1). | S |
| 3 | Desni panel, kartice | Kartice su tijesne, a aktivna se jedva vidi. Treba jasan podcrtani aktivni tab i višak kartica u „Više”. | S |
| 4 | Statusna traka | Spremanje lijevo, broj riječi i provjere desno. Broj s razdjelnikom tisućica; rok dalji od godinu dana kao datum. Na 400 px samo broj riječi. | S |
| 5 | Obavijesti i izbornici | Obavijest se gasi nakon 4 s i pri promjeni fokusa. Izbornik „Prikaz” dobiva najveću visinu i naznaku pomicanja. Dijalog „Prečaci” dobiva sjenu za pomicanje i jednak font tipki. | S |

## Dan 2: pisanje i paneli

| # | Dio | Što | Vel. |
|---|---|---|---|
| 6 | Prazan rad | Naslovnica puni cijeli prvi ekran, pa student ne vidi gdje piše. Naslovnicu sklopiti u kompaktan blok, a kursor staviti u prvo poglavlje. | M |
| 7 | Slash izbornik | Grupe sa zaglavljima, opis ispod naslova i najviše 8 redaka. Tab više ne zarobljava fokus. | M |
| 8 | Mjehurić odabira | Tipkovnica: Esc više ne radi dvije stvari (`SelectionBubbleHost.tsx:76`, `EditorPanelLayout.tsx:90-96`). Ikone s opisom i razdjelnici grupa. | M |
| 9 | Komentari | Jedan primarni i jedan sekundarni stil gumba, akcije u jednom redu. Brzina panela kad ima puno komentara. | M |
| 10 | Asistent i Mentor | Kartice ne smiju izgledati onemogućeno. „Razgovori” u jednom stupcu, bez velikih slova. Onemogućeni gumbi dobivaju jasan obris i razlog. | M |
| 11 | Lijevi rub | Jedan stil naslova sekcija i jedna istaknuta akcijska kutija. Naznaka pomicanja pri dnu. Manje Tab zaustavljanja po poglavlju (sad 3 do 5). Nazivi Struktura, Kostur, Nacrt i Samo naslovi svesti na jasne pojmove. | M |
| 12 | Dijalozi | Zajednički uzorak dijaloga:<br>• `aria-labelledby`, zamka fokusa i povratak fokusa;<br>• isti izgled podnožja;<br>• vodič „Prvi koraci” dobiva `inert` za ostatak stranice;<br>• dijalog „Povijest” dobiva razmake i prazno stanje;<br>• dijalog „Prikaz i čitanje” dobiva isti ritam;<br>• popis prečaca ide iz jednog izvora, ne iz kopije u `ShortcutsDialog`. | M |
| 13 | Dijalog sukoba | Dvije razorne mogućnosti nisu više jednako istaknute: sigurna je primarna. | S |

## Dan 3: 400 px, dodir i nastavnik uživo

| # | Dio | Što | Vel. |
|---|---|---|---|
| 14 | 400 px | Izbornik „Umetni” i ostali izbornici kao donji list. Ladica panela na punoj širini, kartice koje se pomiču. Ciljevi dodira najmanje 44 px. Vodič ne prekriva zaglavlje. | M |
| 15 | Pokret i fokus | `prefers-reduced-motion` za sve animacije, ne samo `.tb-flash`. Isti okvir fokusa svuda. | S |
| 16 | Predaja (**K**) | Koraci predaje: veći, s brojem i jasnim stanjem. Onemogućeni „Predaj rad” s obrisom i uputom. Pozadina stranice potvrde ne staje na 100vh. Uključeni su nalazi iz zadatka „Fix non-blocking review findings in SubmitDialog”. | M |
| 0 | Jedan list za tri pogleda | Student, „Kako vidi nastavnik” i nastavnik uživo dobivaju isti list: editor u načinu samo za čitanje, s komentarom nastavnika, umjesto `TeacherViewSheet` i `V4Blocks`. | L |

Dio 0 je najvažniji za model koji si potvrdio, ali je i najveći. Zato ga ne stavljam prvog: počinje na dan 3 i vjerojatno prelazi u četvrti dan.

## Nastavnik nakon predaje: realno stanje

Raspored koji si potvrdio (zaključana verzija, slijed rada, „Zatraži doradu”, poveznice, pregledni alati) samo djelomično može ići bez poslužitelja.

**Ide samo na frontu, nakon dijela 0:**
- jedan okvir i stanja za sve nastavničke ekrane rada;
- tekst se crta jednim rendererom umjesto četiri;
- uklanja se dvostruki `/predaja` i mrtvi `LiveWorkView`;
- dodaje se poveznica na potvrdu predaje;
- ispravlja se tablica koja nakratko prikaže tekst.

Procjena: L, nakon tri dana.

**Traži poslužitelj (nalog Poslužitelju preko orkestratora):**
- nastavnik čita potvrdu predaje (N-07);
- rok dorade (N-07);
- popis verzija (N-11);
- konzultacije (N-12);
- ime studenta u predajama.

**Nova funkcija, tek nakon F4:**
- prijedlog izmjene nastavnika (N-08);
- izravna izmjena nastavnika;
- „Označi kao pregledano”.

## Treba potvrditi na pravom poslužitelju

Sljedeći nalazi vjerojatno su posljedica lažnih podataka:
- predani rad prikazuje „Rad još nema poglavlja”;
- crvena „Greška” u praznom radu;
- prazan dijalog „Povijest”.

Lokalni poslužitelj na 4010 je u drugoj sesiji i ja ga ne pokrećem. Ove nalaze provjeravam kad on radi.

## Poslije (nije u ova tri dana)

- Pisanje vlastitih pravila editora (tvoja odluka, kasnije).
- Brzina `PagedSheet`, `StudentToolbar` i `TriggerPopover`, ako ne stane u dijelove 9 i 14.
- Ujednačavanje veličina:
  - fontova (sad 20+);
  - visina kontrola (13);
  - radijusa (8);
  - tokena prema `packages/ui`.

  To je jedan veliki zahvat preko svih dijelova, pa ga radim tek kad oni sjednu.
