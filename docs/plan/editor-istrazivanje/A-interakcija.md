# Editor: interakcija mišem, odabirom i tipkovnicom (istraživanje, faza A, 19. 12. 2026.)

Kod: `C:\ductura\wt-ed-oblik` (grana ed/ogledni-sve). Metoda: čitanje koda i web pretraga; ništa nije pokretano. Prije svake tvrdnje „nema” provjeren je kod (Grep). Gdje nisam našao izvor za tvrdnju o drugom alatu, piše „nepotvrđeno”.

## Sažetak

1. Osnova je dobra: plutajući izbornik s 6 radnji (`selection-bubble/bubble-model.ts`), desni klik s dvije razine (`toolbar/context-menu-model.ts`), „/” i „@” (`triggers/items.ts`), popis prečaca iz jedne definicije (`commands/shortcut-definitions.ts`), traži i zamijeni, ponuda nakon lijepljenja (`paste-what/`, `paste-source/`).
2. Najveća praznina je lijepljenje: nema tihe obrade izvora (PDF lomovi redaka i crtice se ne popravljaju pri umetanju, `normal()` u `paste-source.ts` služi samo prepoznavanju), nema „zalijepi kao običan tekst” kao vidljive radnje i nema izbora u stilu Worda.
3. Bubble i desni klik ne ovise o vrsti odabira: `bubbleActions()` vraća isti popis za svaki tekst, a `textMenuEntries()` nema redaka za poveznicu, fusnotu, formulu ni sliku (tablica ima poseban izbornik za grafikon).
4. Pregled mišem (hover) ne postoji ni za navod, fusnotu, poveznicu ni unakrsnu referencu (jedini hover u editoru je u `right/thread/ThreadCard.tsx`); blokovi i poglavlja se ne mogu povlačiti (poglavlja samo tipkama i gumbima, `moveChapterInEditor`), a ručke bloka nema.
5. Evidencija pisanja je zaštićena (`editor-core/src/editor/source.ts` `handlePaste`/`handleDrop`, oznaka `paste`); svaki prijedlog o lijepljenju, povlačenju i umetanju mora proći isti put i označen je „evidencija”.

## Tablica

Oznake: Evid = dira evidenciju pisanja (kritično), Shema = dira shemu dokumenta, SRV = traži poslužitelj.

| Točka | Sada (putanja) | Kako rade drugi | Prijedlog | Prior. | Dira |
|---|---|---|---|---|---|
| Dvoklik (riječ) | Preglednikov i ProseMirrorov zadani; vlastiti dvoklik samo na formuli (`host/editor/formula/formula-view.ts`, otvara uređivanje). Nema vlastite obrade hrvatske riječi s crticom ili apostrofom | Word i Docs: riječ plus razmak desno; Docs: dvoklik na poveznicu otvara karticu | Test hr riječi (npr. „bi-bliografija”, „d'Alembert”) i dvoklik na navod/fusnotu otvara njezin prozor kao formula | C | ne |
| Troklik (odlomak) | Zadani PM (cijeli odlomak); nema vlastitog koda | Word: troklik odlomak, Ctrl+klik rečenica; Docs: troklik odlomak | Ctrl/Cmd+klik = rečenica preko postojećeg `selectUnit(editor,"sentence")` (`selection-bubble/selection-unit.ts`, već postoji za „Više”) | B | ne |
| Ctrl/Shift-klik, proširenje odabira | Zadano preglednikovo; rečenica i odlomak samo preko „Više” i plusa (`selection-unit.ts`); Alt+↑/↓ premješta rečenicu | Word: F8 proširi, Ctrl+Shift+strelice po riječi/odlomku; iA Writer: kretanje po rečenici i Shift za odabir (potvrđeno u pomoći, tipke nepotvrđene) | Dodati Mod+Shift+↑/↓ za proširenje odabira rečenica pa odlomak pa poglavlje (isti `sentenceSpans`); bez promjene izgleda | B | ne |
| Ctrl+A, blokovi | PM zadani Ctrl+A (cijeli dokument); nema odabira bloka | Notion: Esc odabire blok u kojem si, strelice i Shift šire (potvrđeno u pomoći); Docs: Ctrl+A cijeli | Esc u tekstu odabire trenutni blok (NodeSelection gdje je atom, inače TextSelection bloka) pa Shift+↑/↓ šire; Esc već zatvara prozore pa samo kad nema otvorenog | A | ne |
| Bubble: koje radnje | Uvijek isti: podebljano, kurziv, citiraj, odloži, kopiraj, komentar (`bubble-model.ts` `BUBBLE_ACTIONS`); „U blok-citat” i „U fusnotu” samo u desnom kliku i paleti | Docs/Notion: bubble ovisi o odabiru (poveznica: otvori, uredi, ukloni; slika: poravnanje, zamjena; tablica: stupci) | `bubbleActions(input)` već prima kontekst: dodati vrstu odabira. Poveznica: Otvori, Uredi, Ukloni. Naslov: razina gore/dolje. Citat: Navedi izvor. Slika/formula/tablica: „Uredi” (kao `contextButton` u `toolbar/context-button.ts`). Više odlomaka: bez „Citiraj”, s „U popis”. Isti gumbi, isti kompaktni oblik | A | ne (Evid samo ako se doda umetanje) |
| Bubble: fusnota, formula, slika, tablica | Odabir atoma ne daje bubble (`MIN_CHARS` čita tekst); kontekstni gumb na traci (`context-button.ts`) pokriva citat, tablicu, sliku, naslov, citat, popis | Overleaf/Word: lebdeći alati nad objektom | Pokazati isti bubble nad NodeSelection s 2 do 3 radnje iz `CONTEXT_ACTIONS` | B | ne |
| Desni klik | Postoji: `selection-bubble/TextMenu.tsx` + `toolbar/context-menu-model.ts`; student: komentar, navod nakon, podebljano, kurziv, U blok-citat, U fusnotu, Odloži, Izreži, Kopiraj; bez odabira: „Mjesto”, rupa, navod; nastavnik: komentar, privatna bilješka, zatraži potvrdu; Shift+desni klik = preglednikov (pravopis) | Word i Docs: ispravci pravopisa i sinonimi na vrhu, zatim zalijepi opcije, poveznica, komentar; Grammarly: kartica na podcrtanom | Dodati prvi blok „Lekta” kad je klik na nalaz (prihvati, odbaci, pravilo); „Zalijepi kao običan tekst”; „Poveži izvor” i „Pitaj nastavnika” (postoji `consult-request.ts` u `right/`); sinonimi samo ako Lekta ima rječnik (`packages/lekta`, sinonimi se danas ne nude u izborniku) | A | Evid za „Zalijepi” (ide kroz isti put) |
| Hover pregled | Ne postoji za navod, fusnotu, poveznicu, komentar, Lekta nalaz, unakrsnu referencu (Grep: samo `ThreadCard.tsx`) | Word: kartica nad poveznicom; Docs: kartica nad poveznicom, hover fusnote pokazuje tekst; Grammarly: hover podcrtanog otvara karticu; Overleaf: nepotvrđeno | Mali prozor (kompaktan, „dodatno kao prozor”) nakon 400 ms zadržavanja ili fokusa tipkom: navod pokaže izvor i stranicu, fusnota tekst, referenca naslov cilja; na dodir isti prozor na dodir. Čitač zaslona dobiva `aria-describedby` | A | ne (samo čitanje) |
| Povlačenje blokova/slika/poglavlja | Slika: samo promjena širine (`image/image-view.ts`); poglavlja: tipke Alt+Shift+↑/↓ i gumbi (`left/ChapterPanel.tsx`); bez ručke bloka; PM `handleDrop` samo bilježi izvor (`source.ts`) | Notion: ručka ⋮⋮ na hoveru, plave vodilice, Alt kopira (potvrđeno); Scrivener: povlačenje dokumenata i fusnota (potvrđeno) | (1) Povlačenje poglavlja u lijevoj strukturi (isto što i tipke, ista funkcija). (2) Ručka bloka tek nakon (1), uz Mod+Alt+↑/↓ kao tipkovnička zamjena. Drop mora ostati događaj izvora „drop” | B | Evid (drop), Shema ne |
| „/” i paleta | „/” i „@” (`triggers/items.ts`, `TriggerPopover.tsx` sa `role="listbox"` i `aria-activedescendant`); pretraga samo po početku (`startsWith`); „tablica” i „slika” siva dok ne bude v4; paleta Mod+K (`commands/palette.ts`, `AllTools.tsx`) | Notion: „/” traži bilo gdje u nazivu i sinonimima; Word: „Recite mi” | Traženje po sadržanom tekstu i hr sinonimima („rječnik” i „pojmovnik”), zadnje korištene prvo; „/” samo na početku retka ili iza razmaka (već: `triggerAt`) | B | ne |
| Prečaci | Jedna definicija (`commands/shortcut-definitions.ts`): Mod+B/I/U, Mod+Alt+0..3, Mod+Shift+7/8, Mod+Shift+K poveznica, Mod+K paleta, Mod+F, Alt+↑/↓, Mod+Alt+M ili Alt+M, Mod+\\ , Alt+F10, Shift+F10, Mod+/ | Docs: Ctrl+K poveznica (Docs i Word); Ctrl+Shift+V običan tekst (potvrđeno za Docs i Word) | Sukob: Mod+K je paleta, a u Wordu i Docsu poveznica (zato Mod+Shift+K; zapisati u popisu i u pomoći). Alt+M može biti sukob s preglednikom/izbornicima (Firefox na Windowsu: Alt otvara traku izbornika); Mod+Alt+M je siguran. Dodati Mod+Shift+V u popis | B | ne |
| Kursor oko posebnih čvorova | Formula i navod atomi; strelice rješavaju `editor-core/src/editor/arrow-collapse.test.ts` (test postoji); fusnota u `footnote/` | Word: strelica preskače polje, Shift odabire cijelo | Provjera e2e: Shift+strelica preko navoda i formule odabire cijeli atom; Backspace prvo odabere, drugi put briše (kao Word) | B | ne |
| Lijepljenje | Uređivač: `handlePaste` samo bilježi izvor (`source.ts`); `transformPasted` samo čisti nepohranjive znakove (`storable-input.ts`); HTML se čita samo ako prolazi shemu (`extensions-v4.ts`); ugniježđeni popisi postaju razine u v5 (`paste-levels-v5.test.ts`); kod je običan tekst; nakon lijepljenja ponuda „Što je ovo?” (`paste-what/paste-what.ts`, 3+ riječi) i „Prepoznat izvor” (`paste-source/paste-source.ts`, 8+ riječi). Nema tihog popravka tvrdih lomova redaka i crtica iz PDF-a pri umetanju | Word: tri izbora (zadrži izvor, spoji, samo tekst), zadani postavlja korisnik (potvrđeno); Docs: Ctrl+Shift+V običan tekst (potvrđeno) | (1) Ponuda „Spoji retke PDF-a” samo kad zalijepljeno ima tvrde lomove sredine rečenice; popravlja kao `normal()` (crtica+novi red+malo slovo = spoji). (2) Eksplicitni „Zalijepi kao običan tekst” (Mod+Shift+V) kao radnja izbornika i palete. (3) Dojava „Zalijepljeno iz Worda: stilovi uklonjeni”. Sve ostaje oznaka `paste` | A | **Evid** (kritično): izmjena teksta prije ili poslije mora biti `asAppChange` kao u `quotePasted`, a izvor ostati „paste”; ne smije skriti količinu zalijepljenog |
| Poništi i ponovi | Mod+Z, Ctrl+Y (Mac Cmd+Shift+Z) u popisu; svježa povijest nakon učitavanja (`startFreshHistory` u `LocalDocument.tsx`); izmjene tražilice nisu u povijesti pri pregledu, „zamijeni sve” je jedan korak | Word: gumb poništi s popisom radnji; Docs: isto | Gumb „Poništi” s imenom radnje u opisu („Poništi: lijepljenje”), isti korak poništava ponudu „Što je ovo?”; jedan korak poništava jedno lijepljenje i oznaku | C | Evid (ne smije poništiti zapis nego samo izmjenu) |
| Traži i zamijeni | `find-replace/use-find-replace.ts`, `find/FindRow.tsx`: razlikuj velika/mala, cijela riječ, opseg, zamijeni sve kao jedan korak, zaključan rad se samo pretražuje | Word: dijakritici, zamjenski znakovi; Docs: regex | Opcija „ignoriraj dijakritike” (c i č, važno za hr), pretraga i u fusnotama | B | ne |
| Dodir | Plus uz kursor 44 px na grubom pokazivaču (`SelectionBubble.module.css`); bubble ispod odabira na užem ekranu (`bubblePlace`, ≤700 px); čeka otpuštanje prsta (`DELAY_MS`) | iOS/Android: vlastite ručke odabira; Docs mobilni: alatna traka iznad tipkovnice | Provjera da bubble ne zaklanja sistemski izbornik (iOS „Kopiraj/Zalijepi”): staviti ispod i s 44 px ciljevima; dugi pritisak na navod/fusnotu otvara pregled (isti kao hover) | B | ne |
| Pristupačnost | Tekstno polje `role="textbox"`, `aria-multiline`, `aria-label` (`LocalDocument.tsx` r. 520); popis „/” je `listbox` s `aria-activedescendant`; 163 pojave `aria-live`/`role="status"` u host/editor; `spellcheck: "false"` zadano (Lekta umjesto preglednika) | WCAG 4.1.3: poruke stanja bez fokusa (živa regija mora postojati prije poruke) | Jedna trajna `role="status"` regija za editor: „Zalijepljeno 120 riječi”, „Poglavlje premješteno”, „Odabrana rečenica” (već postoje tekstovi, npr. `t.chapter.moved`); najava broja rezultata „/”; bubble s `role="toolbar"` i strelicama | A | ne |

## 10 najvećih dobitaka

1. Lijepljenje iz PDF-a: ponuda „Spoji retke” (crtice i lomovi) kroz `asAppChange`, uz očuvanu oznaku `paste` (A, Evid, kritično).
2. Zalijepi kao običan tekst (Mod+Shift+V, izbornik, paleta) (A, Evid).
3. Bubble ovisan o odabiru: poveznica, naslov, citat, slika, formula, tablica (A).
4. Desni klik: blok „Lekta” na nalazu, „Poveži izvor”, „Pitaj nastavnika” (A).
5. Hover/fokus kartica za navod, fusnotu, poveznicu, unakrsnu referencu (A).
6. Esc odabire blok, Shift+strelice šire (A).
7. Trajna živa regija za najave promjena (A, WCAG 4.1.3).
8. Ctrl/Cmd+klik odabire rečenicu i Mod+Shift+↑/↓ širi odabir koristeći postojeći `selectUnit` (B).
9. Traži i zamijeni bez razlike u dijakriticima (c/č) i u fusnotama (B).
10. Povlačenje poglavlja u strukturi, pa ručka bloka (B, Evid za drop).

## Brojke prijedloga

Tablica ima 17 redaka: A = 6 (Esc/odabir bloka, bubble po odabiru, desni klik, hover kartica, lijepljenje, pristupačnost), B = 9, C = 2 (dvoklik, poništi). Dodirnute evidencije: lijepljenje, desni klik („Zalijepi”), povlačenje (drop), poništavanje.

## Izvori

- https://support.google.com/docs/answer/179738 (prečaci Google Docs, običan tekst Ctrl+Shift+V)
- https://www.notion.com/help/keyboard-shortcuts (Esc odabire blok, ručka bloka)
- https://www.notion.com/help/writing-and-editing-basics (slash izbornik, povlačenje, Alt kopira)
- https://support.microsoft.com/office/control-the-formatting-when-you-paste-text-20156a41-520e-48a6-8680-fb9ce15bf3d6 (opcije lijepljenja u Wordu)
- https://techcommunity.microsoft.com/blog/microsoft365insiderblog/paste-text-only-shortcut-in-word/4218362 (Ctrl+Shift+V u Wordu)
- https://docs.overleaf.com/navigating-in-the-editor/keyboard-shortcuts (Overleaf prečaci; hover pregled nije potvrđen)
- https://ia.net/writer/support/basics/shortcuts (iA Writer: kretanje po rečenici, fokus)
- https://ia.net/writer/support/editor/focus-mode (fokus po rečenici/odlomku)
- https://www.literatureandlatte.com/blog/use-annotations-comments-footnotes-in-your-scrivener-projects (Scrivener komentari i fusnote, povlačenje fusnote)
- https://www.literatureandlatte.com/blog/scrivener-3-copyholders-and-layouts (Scrivener copyholder)
- https://support.grammarly.com/hc/en-us/articles/115000091592-Grammarly-s-browser-extension-user-guide (kartica nad podcrtanim)
- https://www.w3.org/TR/2021/NOTE-wai-aria-practices-1.2-20211129 (APG combobox i živa regija)
