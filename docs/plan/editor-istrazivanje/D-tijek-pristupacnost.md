# Faza D: tijek pisanja, brzina, mobitel i pristupačnost editora

Datum: 19. 12. 2026. Samo čitanje koda i web pretraga. Kod: `C:\ductura\wt-ed-oblik`. Granice: izgled ostaje ogledni rad, dodatno ide u prozor.

## Sažetak

1. Spremanje je već jače od uobičajenog: osam stanja (`packages/editor-core/src/sync/states.ts`), bez općenitog „Spremljeno", sukob i oporavak uvijek odlučuje autor. Nedostaje vidljivost: stanje treba biti stalno čitljivo i najavljeno čitaču zaslona.
2. Za duge radove postoji dobar uzorak (PERF-4, 7, 9, 11, 12: odgođeno brojanje, provjere u workeru), ali nema virtualizacije ni `content-visibility` u editoru; to je najveći rizik na 100+ stranica i mjeri se prije izmjene.
3. Tijek pisanja: pisaća mašina (`ogl-alati/typewriter.ts`, 42 %) i „Način fokusa" (Ctrl+.) postoje; nedostaju fokus na rečenicu/odlomak i sjećanje zadnjeg mjesta rada.
4. Mobitel: dodir 44 px i `pointer: coarse` pravila postoje (`shell/prototype-look.css`); nema obrade tipkovnice na zaslonu (`visualViewport`).
5. Pristupačnost: `aria-live` je gotovo samo u asistentu i panelima; nema potvrđene najave Lekta nalaza ni stanja spremanja; `prefers-reduced-motion` je u samo 2 datoteke editora. Disleksija, čitanje naglas i diktat postoje; dokazi za poseban font su slabi, razmak je jači.

Napomena o provjeri: spajanje `LocalDocumentSaver` (`editor-core/src/journal/local-document-saver.ts`) na sučelje studentskog editora nisam našao u `host/editor` ni `host/student/work/frame.tsx` pretragom; označeno kao „provjeriti" gdje se tiče.

## Tablica

Oznaka dira: EV = evidencija pisanja (kritično), SRV = poslužitelj/ugovor, SH = shema/migracija, WEB = samo sučelje.

| Tema | Sada (putanja) | Kako rade drugi | Prijedlog | Prioritet | Dira |
|---|---|---|---|---|---|
| Stanje spremanja | Osam stanja, bez „općenitog spremljeno" (`editor-core/src/sync/states.ts`); oznaka „Spremljeno na uređaju" (`host/editor/left/messages.hr.ts:63`) | Google Docs: „Saving…" pa „Saved to this device" izvan mreže; Word: oznaka u naslovnoj traci; Notion: tiho | Stalna mala oznaka stanja u statusnoj traci, jedna rečenica po stanju, bez kvačice-nagrade | A | WEB (čita stanje, ne mijenja ga) |
| Najava spremanja čitaču | Nije pronađeno `aria-live` za stanje spremanja | WCAG 4.1.3: poruke stanja bez pomaka fokusa (`role="status"`, polite) | Skriveni `role="status"` koji najavljuje samo prijelaze u pogrešku, sukob i oporavak, ne svako spremanje | A | WEB |
| Rad bez mreže | Dnevnik u IndexedDB (`journal/atomic-dexie-journal.ts`), stanje LOCAL_DURABLE do potvrde poslužitelja | Docs: lokalno spremanje i sinkronizacija pri povratku; upozorava da brisanje podataka preglednika briše nesinkronizirano | Jasna rečenica „Na uređaju, još nije na poslužitelju" i upozorenje pri odjavi s nesinkroniziranim; pitati `navigator.storage.persist()` | B | WEB; persist ne dira SRV |
| Sukob dviju kartica/uređaja | `sync/conflict.ts`: bez tihog last-write-wins, oba teksta se čuvaju, odluka autora; `SheetPage.tsx` koristi `navigator.locks` i `BroadcastChannel` | Docs: spajanje u stvarnom vremenu (OT/CRDT); Overleaf: stvarno vrijeme; Word: „Spoji ili zadrži" | Provjeriti da isti obrazac (lock + kanal) štiti i tekstni rad, ne samo tablicu; prozor „usporedi dvije verzije" uz pomak po odlomcima | A | EV (kritično), moguće SRV |
| Oporavak nakon pada | RECOVERY_REQUIRED, `salvage-local` ili `adopt-server`, samo autorov izbor (`states.ts`) | Word: ploča „Oporavak dokumenta"; Docs: povijest inačica | Nakon pada pri prvom otvaranju ponuditi usporedbu i „Zadrži oboje kao dvije inačice" | B | EV (kritično) |
| Spremanje pri zatvaranju/skrivanju | `pagehide` i `visibilitychange` u `DraftPanelHost.tsx` i `SheetPage.tsx` (flush) | Docs i Notion spremaju na `visibilitychange` | Provjeriti isti flush za glavni tekstni rad; test s `pagehide` | A | EV (kritično) |
| Brzina tipkanja, 100+ stranica | Odgođeni izračuni (PERF-4/9/11: `trailing-debounce.ts` 250 ms, `marks`, `hints`), provjere u workeru (PERF-12, `right/UputeGroup.tsx`) | Docs paginira i iscrtava samo vidljivo; Word računa raspored u pozadini; Overleaf prevodi odvojeno | Mjerni test 100, 200, 300 stranica (tipka do iscrtavanja, ms) kao stalni benchmark; granica npr. 50 ms po tipki | A | WEB |
| Virtualizacija / iscrtavanje | Nema `content-visibility`, nema virtualizacije u `host/editor` ni `editor-core` | Docs i Word iscrtavaju samo okolne stranice | `content-visibility: auto` + `contain-intrinsic-size` na stranicama izvan vidljivog dijela; tek ako benchmark pokaže potrebu | B | WEB |
| Lekta u pozadini | Provjere u workeru (PERF-12) i odgoda po zastoju u tipkanju | Grammarly i Word: provjera u pozadini, po odlomku | Provjeravati samo promijenjene odlomke (već djelomično, `pregled-tools.ts` po bloku); prekid pri tipkanju | B | WEB |
| Pisaća mašina | `host/editor/ogl-alati/typewriter.ts`, redak na 42 %, ne prati dok traje unos znakova (IME) | iA Writer: pisaća mašina neovisna o fokusu; Ulysses: crta fiksne pozicije vrh/sredina/dno; Scrivener: način kompozicije | Dodati izbor položaja (sredina, 42 %, donja trećina) u postojeći prozor postavki | C | WEB |
| Način fokusa | „Način fokusa" u izborniku Prikaz (`toolbar/view-menu.ts`), Ctrl+. (`toolbar/messages.hr.ts:180`) | iA Writer: fokus na rečenicu, odlomak ili pisaću mašinu, ostalo prigušeno; Scrivener: kompozicija | Fokus na rečenicu/odlomak (prigušiti ostalo, ne skrivati); isključiv u fazi uređivanja, kako savjetuje i iA | B | WEB |
| Tema, veličina, širina | Čitanje: font, širina, visina retka, razmak slova i odlomaka, gustoća (`host/shared/reading-prefs/model.ts`); tema svijetla/tamna (`prototype-look.css`); kontrast testovi (`shell/light-theme.contrast.test.ts`) | Word: zumiranje i „Čitanje"; iA: širina stupca; Docs: zum | Dodati zum teksta s postocima i pamćenje po uređaju; poštovati `prefers-color-scheme` pri prvom otvaranju | B | WEB |
| Visoki kontrast | `@media (forced-colors: active)` postoji (`prototype-look.css:356`) | Word i Docs slijede Windows visoki kontrast | Ručno provjeriti papir, oznake komentara i nalaze Lekte u forsiranim bojama | B | WEB |
| Sadržaj i skok na poglavlje | Ploča poglavlja (`left/ChapterPanel.tsx`, `outline-rows.css`), sadržaj (`toc/SheetToc`), poglavlja i oznake (`left/ChapterMarks.tsx`) | Docs: obris u rubu; Word: navigacijsko okno; Scrivener: Binder; Notion: sadržaj uz rub | Zadržati; dodati tipkovnički skok (npr. Ctrl+G na poglavlje) i oznaku trenutnog poglavlja pri pomicanju | B | WEB |
| Povratak na zadnje mjesto | Samo knjižne oznake (`toolbar/bookmarks.ts`, `bookmark-decorations.ts`); zadnji položaj nije pronađen | Word: Shift+F5 vraća na zadnju izmjenu; Docs: ne pamti; Scrivener: pamti dokument | Pamtiti položaj kursora po radu na uređaju (localStorage, bez poslužitelja) i pri otvaranju ponuditi „Nastavi gdje si stao" | A | WEB (ne EV: samo položaj, ne tekst) |
| Mobitel: raspored | Pravila `max-width: 640px`, ladice, 44 px ciljevi (`shell/prototype-look.css` 136, 315, 800) | Docs mobilna: jedna alatna traka iznad tipkovnice; Notion: traka nad tipkovnicom | Provjeriti sve prozore i ploče na 400 px s e2e snimkama (već pravilo) | B | WEB |
| Mobitel: tipkovnica | Nema `visualViewport` ni VirtualKeyboard API u `host/editor` | Docs i Notion drže traku nad tipkovnicom; iOS se ponaša drugačije od Chromea | `visualViewport` resize + `env(keyboard-inset-height)` kao rezervni put: kursor uvijek vidljiv, traka iznad tipkovnice | A | WEB |
| Dodir | `pointer: coarse` pravila, ciljevi 44 px | WCAG 2.5.8: najmanje 24x24 | Već iznad zahtjeva; zadržati e2e provjeru veličine | C | WEB |
| Čitač zaslona: sam tekst | ARIA samo u panelima i dijalozima (247 pojavnosti u 80 datoteka, asistent i komentari); polje teksta nije provjereno | NVDA i VoiceOver: `contenteditable` s `role="textbox"`, `aria-multiline` je očekivan obrazac | Provjeriti oznake i opis polja (naziv rada, broj stranice) ručno s NVDA i VoiceOver; upisati u Playwright axe | A | WEB |
| Najava Lekta nalaza | Nije pronađena najava čitaču | WordPress `speak()`: polite regija; Word: „Pravopis: x pogrešaka" | Polite regija „3 prijedloga u ovom odlomku" po zastoju u tipkanju, ne po tipki; popis nalaza dostupan tipkovnicom | A | WEB |
| Fokus u prozorima | Dijalozi `aria-modal` (`shell/ogl-dialog.module.css`), `<dialog>` | WCAG 2.4.11: fokus nije u potpunosti zaklonjen | Test: fokus ulazi, ostaje unutra, vraća se na okidač; ljepljiva traka ne zaklanja fokus pri tipkovničkom pomaku | A | WEB |
| Smanjeno kretanje | `prefers-reduced-motion` samo u `AssistantChat.module.css` i `StudentBibliography.module.css` | WCAG 2.3.3 (AAA) i praksa sustava | Globalno pravilo u editoru: bez klizanja pisaće mašine, bez animacija panela; pisaća mašina skače umjesto da klizi | A | WEB |
| Disleksija | Font „dyslexia" i razmaci slova, riječi, odlomaka (`reading-prefs/model.ts`) | BDA: bezserifni font, veći razmak; istraživanja: razmak pomaže malo, poseban font bez jasnog učinka | Zadržati; u opisu postavke naglasiti razmak, ne obećavati font; omogućiti proizvoljan razmak | C | WEB |
| Čitanje naglas | `host/editor/read-aloud/` (`speechSynthesis`, brzina 0,75 do 1,5 kroz `reading-settings/rate-store`, označavanje `highlight`) | Word: „Čitaj naglas" s označavanjem; Docs: preko čitača | Ponuditi glas hrvatskog jezika i upozorenje kad ga uređaj nema; tipke pauza i sljedeći odlomak | B | WEB |
| Diktat | Dostupan za komentare (`comments/CommentsPanel.tsx:168`, `speechSupport()`) i u izborniku „Diktiraj" | Docs: glasovno tipkanje u Chromeu; Word: Diktiraj (Dictate) | Proširiti na tekst rada samo uz sloj evidencije koji tekst bez tipki svrstava u „unos bez tipke" (`input-trace/model.ts:52`) | B | EV (kritično) |
| Podsjetnik na pauzu | Nije pronađen | Windows i macOS: opcionalne pauze za oči; iA/Ulysses nemaju | Tihi, isključiv podsjetnik (20-20-20) u prozoru postavki, bez nizova dana, bez bodova, ugašen prema zadanom | C | WEB |
| Tipkovnički prečaci i pomoć | Postoje (Ctrl+., paleta) | Docs: Ctrl+/ prikazuje sve | Prozor popisa prečaca s pretragom | C | WEB |

## 10 najvećih dobitaka

1. Najava stanja spremanja i sukoba čitaču (`role="status"`), uz stalno vidljivu oznaku stanja (A, WEB).
2. Benchmark tipkanja na 100/200/300 stranica kao stalni test; odluka o virtualizaciji tek po mjerenju (A).
3. Flush pri `pagehide`/`visibilitychange` i zaštita od dvije kartice i za glavni tekstni rad, ne samo tablicu (A, EV kritično).
4. „Nastavi gdje si stao": pamćenje položaja kursora po radu na uređaju (A).
5. Tipkovnica na zaslonu: `visualViewport` + traka iznad tipkovnice, kursor uvijek vidljiv (A).
6. Ručni prolaz NVDA i VoiceOver po polju teksta, plus axe u Playwrightu (A).
7. Polite najava broja Lekta nalaza po zastoju u tipkanju (A).
8. Globalno `prefers-reduced-motion` u editoru, pisaća mašina skače umjesto da klizi (A).
9. Provjera fokusa u prozorima: ulazak, zadržavanje, povratak, nezaklonjenost (WCAG 2.4.11) (A).
10. Fokus na rečenicu/odlomak kao nadogradnja postojećeg načina fokusa (B).

## Što dira kritično (evidenciju pisanja, SRV, shemu)

- EV: sukob kartica (tekstni rad), flush pri skrivanju, oporavak nakon pada, diktat u tekst rada. Svaki ide kao kritičan PR s neovisnim pregledom (CLAUDE.md §4).
- SRV i SH: nijedan prijedlog ne traži novu rutu ni migraciju; položaj kursora i postavke ostaju u pregledniku (kao `reading-prefs`).

## Izvori

- https://support.google.com/docs/answer/6388102 (Docs izvan mreže)
- https://workspaceupdates.googleblog.com/2020/06/new-save-status-online-offline-google-docs.html (oznaka stanja spremanja)
- https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/ (WCAG 2.2: 2.4.11, 2.5.8)
- https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_live_regions (live regije, 4.1.3)
- https://developer.wordpress.org/block-editor/reference-guides/packages/packages-a11y/ (`speak()`)
- https://ia.net/writer/support/editor/focus-mode (iA Writer fokus i pisaća mašina)
- https://tidbits.com/2016/08/13/writing-app-ulysses-blends-power-and-simplicity/ (Ulysses)
- https://developer.mozilla.org/en-US/docs/Web/API/VirtualKeyboard_API (tipkovnica na zaslonu)
- https://www.w3.org/TR/virtual-keyboard/ (VirtualKeyboard API)
- https://pubmed.ncbi.nlm.nih.gov/27194598/ (poseban font za disleksiju)
- https://pubmed.ncbi.nlm.nih.gov/30094714/ (razmak slova i čitanje)
- Za Word, Notion, Overleaf i Scrivener nema pročitanog izvora u ovom prolazu; tvrdnje su iz općeg znanja i treba ih provjeriti prije odluke.
