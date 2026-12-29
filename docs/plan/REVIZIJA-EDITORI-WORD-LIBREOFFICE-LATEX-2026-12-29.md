# Revizija editora za studentske radove, 29.12.2026.

> Pravilo od 29.12.2026.: zadaci nemaju datumske rokove, radi se po redoslijedu, prioritetu, ovisnostima i valovima. Vanjski rokovi natječaja, konferencija i HZZ-a ostaju.

Usporedba: Microsoft Word zadnja verzija, LibreOffice Writer, LaTeX Overleaf, Google Docs, Apple Pages, Scrivener, Typst, Notion, iA Writer.
Ductura temelj: MASTER-5-DIO-2-EDITOR.md i plan-editor-reprodukcija-korak-po-korak-2026-12-29.md.
Provjereno prema službenoj dokumentaciji 29.12.2026. Neprovjereno je označeno.

## Kratki zaključak

Nijedan editor ne radi sve što studentu treba za hrvatski fakultet. Word je najjači za završni rad, fusnote, križne reference, jednadžbe i provjeru pristupačnosti. Google Docs je najjači za suradnju i verzije. LibreOffice Writer je najjači besplatan desktop za dugi rad, stilove stranice, master dokument i otvorene formate. Overleaf je standard za LaTeX i tehničke radove. Typst je brži i pristupačniji PDF prema zadanim postavkama, ali nema dovršeno praćenje izmjena i povijest verzija u web aplikaciji. Pages je jak na Apple mobitelu i za suradnju, slab za citiranje. Scrivener je jak za strukturu i kompilaciju, slab za suradnju i citiranje. Notion je jak za bilješke, baze i suradnju, slab za konačni rad. iA Writer je jak za fokus i Markdown, slab za fakultetsko oblikovanje.

Ductura prednost nije kopirati Word. Prednost je rad koji nastaje u sustavu fakulteta: zadatak, rubrika, AI razina, Lekta, citiranje po pravilima fakulteta, mentorovi komentari, predaja točne verzije, Replay nastanka i evidencija jednaka studentu i nastavniku. To nijedan od devet editora ne radi zajedno.

Važna istina o Ducturi: dokumenti ne potvrđuju nijednu editorsku funkciju kao prihvaćenu na stagingu. Postoji kod u PR-ovima, zeleni i crveni. Gotovo je tek kad radi na stagingu i Daniel vidi na mobitelu. Zato tablica imamo znači kod postoji ili je djelomično, ne prihvaćeno.

## 1. Što Ductura ima, što je u planu, što će implementirati

Kalendar plana: u prvom valu jezgra koja ne gubi rad, 16.1. pisanje, 1.2. revizija, uvoz, izvoz i tehničko pisanje, 16.2. u drugom valu komentari i nastavnik, proba na fakultetu druga kontrolna točka, prvi formalni pilot ljetni semestar 2027.

| Kategorija | Imamo, kod postoji, nije prihvaćeno na stagingu | U planu, implementirat ćemo |
| --- | --- | --- |
| Pouzdanost | PR-ovi za povratak verzije, mobilni editor, komentare, uvoz, izvoz, formulu | pouzdan autosave, stabilna prijava, sesija bez gubitka, offline oporavak bez duplikata, istinito stanje spremanja |
| Mobilno | PR mobilni editor i pristupačnost | cijeli tok na 390 bez vodoravnog pomicanja, velike mete, natrag na vrh, Danielova provjera na telefonu |
| Struktura | outline u planu | zadatak uz rad, struktura i naslovnica po fakultetu, outline, skok na poglavlje, broj riječi ukupno i po poglavlju, kostur iz zadatka i rubrike bez gotovog teksta |
| Citiranje i Lekta | PR argument i izvor, oznake izvora | argument, dokaz i stranica izvora, provjera izmišljenog citata, Lekta pravopis i dijakritike, popravak označen prije slanja, student prihvaća ili odbija, šest oznaka izvora, slike s natpisom i izvorom |
| Tablice i formule | PR formula | tablice i graf iz tablice s natpisom i izvorom, vizualna formula s LaTeX-om iza nje, crtež povlačenjem verzioniran kao tekst, promjene u povijesti |
| Komentari i mentor | PR komentari, revizija nakon komentara | opći i usidreni komentar, revizija prije i poslije, komentari otvoren riješen zatvoren, prijedlog izmjene student prihvaća ili odbija, draft checkpoint ista verzija oboma, red pregleda bez rangiranja, rubrika |
| Pristupačnost | PR mobilni editor i pristupačnost | tipkovnica i čitač, automatska provjera bez kritičnih nalaza, kontrast, ogledni rad identičan na 390, 768 i 1440 |
| Uvoz i izvoz | PR uvoz DOCX, izvoz | uvoz DOCX s evidencijom uvoza, izvoz DOCX, PDF i LaTeX vjeran oglednom radu, izvoz evidencije uz dodatnu potvrdu i dnevnik pristupa |
| Verzije i Replay | PR povratak verzije, dnevnik pristupa | povratak kao nova verzija, plan sesije, tihi znak za velik zalijepljeni blok, Replay dio 3, timeline, diff, sažetak nastanka, potpisana potvrda predaje |
| Predaja i AI razine | blokada predaje u fazi 0 | minimum na poslužitelju, provjera prije predaje, deklaracija, potvrda s otiskom, AI razine 0 do 3 vidljive i provedene, razina 3 samo uz deklaraciju i Danielovu odluku o trošku |

## 2. Oni imaju, mi nemamo, a trebali bi

Prioritet: P0 prije probe drugi val, P1 za pilot ljetni semestar, P2 poslije pilota.

| Funkcija | Tko ima | Zašto studentu treba | Ductura stanje | Prioritet |
|---|---|---|---|---|
| Automatski sadržaj iz naslova, ažuriranje | Word, LibreOffice, Docs, Pages, LaTeX, Typst, Notion, iA Writer | svaki završni rad ga traži, ručni sadržaj griješi | outline je u planu, sadržaj kao izlaz nije izričito naveden | P0 |
| Popis slika, tablica i jednadžbi | Word, LibreOffice, Docs od 11.2026., Typst outline | fakulteti traže popise, brojevi se mijenjaju | natpisi i izvor u planu, popis nije izričit | P0 |
| Križne reference slika 3, tablica 2, jednadžba 5 | Word, LibreOffice, Docs, LaTeX, Typst | bez toga tekst laže nakon premještanja | nije izričito u E01 do E34 | P0 |
| Fusnote i bilješke na kraju, numeriranje, pretvaranje | Word, LibreOffice, Pages, Scrivener, iA Writer | pravo i humanistika žive od fusnota | nije izričito u planu | P0 za pravo i humanistiku, inače P1 |
| Stilovi odlomka, znaka, stranice, popisa, tablice | Word, LibreOffice šest vrsta, Pages | naslovnica, margine, numeriranje po fakultetu | struktura po fakultetu u planu, puni stilovi nisu | P0 jezgra, P1 puno |
| Predložak fakulteta, jedan klik početak | Word, Docs, Pages, Overleaf galerija, Typst Universe | student ne smije slagati oblik ručno | dva sintetička profila kao dokaz u planu | P0 |
| Provjera pristupačnosti s popisom ispravaka | Word Accessibility Checker, LibreOffice Accessibility Check i PDF/UA | pristupačan PDF za predaju, kontrast, alt tekst | automatska provjera u planu, popis ispravaka studentu nije izričit | P0 |
| Alt tekst slike i opis formule za čitač | Word, LaTeX tagging, Typst alt i PDF/UA-1 | slika i formula bez opisa nevidljive su čitaču | slike s izvorom u planu, alt nije izričit | P0 |
| Pristupačan označen PDF prema zadanim postavkama | Typst od 0.14.0, LibreOffice PDF/UA, LaTeX PDF/UA-2 uz TeX Live 2025 | predaja mora biti čitljiva svima | izvoz PDF u planu, oznake strukture nisu izričite | P1 |
| Bibliografija iz baze, Zotero i Mendeley sinkronizacija | Overleaf premium, Typst Pro, LibreOffice baza i Zotero dodatak, Word ugrađeno | student već ima izvore u Zoteru | citiranje i Lekta u planu, uvoz Zotero nije izričit | P1, P0 ako pilot fakultet traži |
| CSL stilovi i vlastiti stil fakulteta | Typst ugrađeni i vlastiti CSL, LaTeX BibLaTeX | hrvatski stilovi nisu APA i MLA | pravila fakulteta u planu, CSL uvoz nije izričit | P1 |
| Istodobno pisanje više studenata | Docs, Word, Pages do oko 100, Overleaf, Typst, Notion | grupni rad | odgođeno poslije pilota, iza prekidača do IP-19 prema ranijoj odluci | P1 za grupni pilot, inače P2 |
| Komentari u nitima, @spominjanje, obavijesti | Docs, Word, Pages, Overleaf, Typst Pro, Notion | mentor i grupa ne smiju tražiti komentar | komentari u planu, @ i obavijesti nisu izričiti | P1 |
| Praćenje izmjena prihvati odbaci po izmjeni | Word, LibreOffice, Docs Suggesting, Pages, Overleaf premium | mentorova revizija poznata svima | prijedlog izmjene u planu, puni track changes nije | P1 |
| Povijest verzija s imenovanjem i vraćanjem | Docs, Pages, Notion, Overleaf premium, Word OneDrive 25 verzija | oporavak i dokaz razvoja | povratak verzije i Replay u planu, imenovanje verzija nije | P1 |
| Snimke poglavlja i usporedba po riječi | Scrivener Snapshots | student se boji brisati, snimka spašava | verzije u planu, snimka poglavlja nije | P2 |
| Organizacija karticama, Corkboard i Outliner s metapodacima | Scrivener | planiranje dugog rada | outline i kostur u planu, kartice nisu | P2 |
| Cilj broja riječi po poglavlju, sesiji i danu | Scrivener, iA Writer Windows | minimum i rok postaju vidljivi | broj riječi u planu, cilj sesije djelomično plan sesije | P1 |
| Fokus pisanje, priguši sve osim rečenice | iA Writer, Scrivener Composition i Focus, Pages Screen View | manje ometanja na mobitelu | nije u planu | P2, jeftino |
| Diktiranje i transkripcija, hrvatski | Word Dictate i Transcribe, Docs voice typing, Apple diktiranje, hrvatski neprovjeren | pristupačnost i prvi nacrt | nije u planu | P2, prvo provjeriti hrvatski |
| Rukopisna jednadžba u tipkanu, Ink to Math | Word Windows | tehnički studenti brže pišu rukom | vizualna formula u planu, rukopis nije | P2 |
| Grafikon povezan s tablicom podataka, osvježavanje | Word Excel, Docs Sheets, LibreOffice Calc ugrađivanje | brojke se mijenjaju, graf mora pratiti | graf iz tablice u planu, živa veza nije izričita | P1 |
| Sortiranje tablice, spajanje ćelija, zaglavlje na svakoj stranici | Word, LibreOffice, Docs, Pages, Typst header footer | duga tablica bez zaglavlja nečitljiva je | tablice u planu, detalji nisu izričiti | P0 jezgra |
| Master dokument po poglavljima, jedan sadržaj i bibliografija | LibreOffice.odm, Scrivener Compile | diplomski po datotekama poglavlja | jedan rad u sustavu, master nije | P2 |
| Compile, izgled pisanja različit od konačnog | Scrivener, LaTeX, Typst | student piše čisto, fakultet dobiva propisano | ogledni rad u planu, odvojen prikaz pisanja nije | P1 |
| Offline puni rad i sinkronizacija bez sukoba | LibreOffice lokalno, Pages, Docs offline, Word offline, Scrivener, iA Writer | vlak, dom, loš internet | offline oporavak u planu, puni offline editor nije dokazan | P0 oporavak, P1 puno |
| EPUB izvoz | LibreOffice, Pages, Scrivener, Docs sekundarni izvor | čitanje na mobitelu, pristupačnost | DOCX PDF LaTeX u planu, EPUB nije | P2 |
| ODT izvoz | LibreOffice, Docs sekundarni, Scrivener | otvoren format, javna uprava | nije u planu | P2 |
| Pretraživanje referenci i integracije literature | Overleaf premium, Typst Pro Zotero Mendeley | manje ručnog upisa, manje izmišljenih citata | provjera izmišljenog citata u planu | P1 |
| AI sažetak, prepisivanje, ton | Word Copilot, Docs Gemini, Pages Apple Intelligence, Overleaf Writefull | studenti će to tražiti | AI razine 0 do 3, bez gotovih rečenica na 0 do 2 | samo po razini kolegija, vidi namjerno ne |

## 3. Oni imaju, mi namjerno ne

| Funkcija | Tko ima | Zašto Ductura ne |
|---|---|---|
| AI postotak i presuda o autorstvu | neki AI alati, NoveltyAxis prema ranijem pregledu | Ductura pokazuje nastanak, tihi znak je razlog za razgovor, student vidi isti zapis |
| Neograničen AI koji piše tekst | Copilot, Gemini, Apple Intelligence u punom opsegu | razine kolegija 0 do 3, razina 3 samo uz deklaraciju, ograničenje i Danielovu odluku o trošku |
| Gotove rečenice na razinama 0 do 2 | AI pisanje općenito | pomoć ne smije prekršiti pravilo kolegija, kostur bez gotovog teksta |
| Mentor tiho mijenja studentov tekst | track changes bez studentova prihvata u praksi | prijedlog izmjene, student prihvaća ili odbija s razlogom |
| Službena ocjena u Ducturi | ocjenjivanje u editorima i LMS-u | službena ocjena ostaje u Merlinu, Ductura drži rubriku i trag |
| Rangiranje studenata po sumnji ili ocjeni | analitike i redovi pregleda | red pregleda po roku i statusu, rangiranje postaje presuda |
| Slanje teksta na vanjski AI bez znanja | AI funkcije koje šalju sadržaj trećima, Overleaf dokumentacija to navodi za neke AI mogućnosti | Lekta popravak označen prije slanja, student odlučuje |
| OIB i nepotrebni osobni podaci | AAI shema nosi OIB | ne traži se i odbacuje se |
| Predložak koji izgleda lijepo, a krši pravila fakulteta | generički predlošci Pages, Word, Docs | struktura po fakultetu i ogledni rad identičan na svim širinama |
| Zatvoren format kao jedini izlaz | Pages bez ODT, Notion bez DOCX i EPUB prema pregledu | izvoz DOCX, PDF i LaTeX, evidencija izvozna |

## 4. Usporedba po kategorijama

### Mobilno
Najjači: Pages pun rad iPhone iPad Mac i iCloud, Docs i Word aplikacije s komentarima i fusnotama, Notion offline stranice, iA Writer iPhone iPad. Slabiji: LibreOffice nema puni službeni mobilni Writer, upućuje na Collabora, Scrivener samo iOS i sinkronizacija Dropbox, Overleaf offline 2 minute besplatno i 10 premium, Typst web nema puni offline PWA. Ductura mora pobijediti na mobitelu jer je Daniel na telefonu i studenti pišu u hodu: cijeli tok na 390, velike mete, offline oporavak. To je P0 i već u planu E06 i E04.

Izvori: Microsoft Word mobile https://support.microsoft.com/en-us/word/what-s-new-in-word-on-mobile-platforms, Google Docs offline https://support.google.com/docs/answer/6388102, Pages App Store https://apps.apple.com/hr/app/pages-create-documents/id361309726, Overleaf offline https://docs.overleaf.com/writing-and-editing/working-offline.md, Typst roadmap https://typst.app/docs/roadmap

### Citiranje
Najjači: LaTeX BibLaTeX i Overleaf integracije, Typst CSL i više bibliografija, Word APA MLA Chicago, LibreOffice baza plus Zotero dodatak. Slabiji: Docs samo MLA 8, APA 7, Chicago Author-Date i bibliografija na engleskom, Pages samo EndNote na Macu, Notion bez ugrađenog citiranja prema pregledu, Scrivener vanjski upravitelj, iA Writer citati s ključem bez oblikovanja stila. Ductura prednost: pravila hrvatskog fakulteta, Lekta, provjera izmišljenog citata i stranica izvora. Nedostaje izričito Zotero uvoz i CSL vlastiti stil. P1.

Izvori: Overleaf bibliography https://docs.overleaf.com/citing-and-references/creating-a-bibliography.md, Typst bibliography https://typst.app/docs/reference/model/bibliography, Word bibliography https://support.microsoft.com/en-au/word/apa-mla-chicago-automatically-format-bibliographies, Docs citations https://support.google.com/docs/answer/10090962, LibreOffice bibliografija https://books.libreoffice.org/en/WG262/WG26215-TOCsIndexesBiblios.html

### Tablice i formule
Najjači: Word LaTeX i UnicodeMath jednadžbe, Ink to Math, Excel grafikon, LaTeX matrice i pgfplots, Typst tablice s header footer i alt formule, LibreOffice numerirana formula i križna referenca. Docs tablice do 20 puta 20 pri umetanju i Sheets grafikon koji se osvježava, jednadžbe simbolima bez punog LaTeX unosa prema službenoj stranici. Ductura plan ima tablice, graf, vizualnu formulu s LaTeX-om i crtež verzioniran. Nedostaju izričito križne reference, popis tablica i jednadžbi, zaglavlje tablice na svakoj stranici i živa veza grafa s podacima. P0 jezgra, P1 živa veza.

Izvori: Word equation https://support.microsoft.com/en-us/word/training/write-an-equation-or-formula, Docs tables https://support.google.com/docs/answer/1696711, Typst table https://www.typst.app/docs/reference/model/table/, LibreOffice tables https://books.libreoffice.org/en/WG262/WG26213-Tables.html

### Suradnja
Najjači: Docs istodobno, Suggesting, komentari i zadaci, Pages do oko 100 osoba i komentari u nitima, Word OneDrive i Track Changes, Overleaf istodobno i chat, Typst suradnja i komentari Pro, Notion komentari i razine pristupa. Slabiji: LibreOffice desktop bez istodobnog uređivanja u službenoj dokumentaciji, Collabora zasebno, Scrivener i iA Writer bez potvrđene suradnje. Ductura plan ima komentare, prijedlog izmjene i draft checkpoint, grupno živo uređivanje odgođeno. Za pilot s jednim mentorom to je dovoljno. Za grupni rad treba istodobno pisanje iza prekidača. P1 ako pilot traži grupu.

Izvori: Docs suggest https://support.google.com/docs/answer/6033474, Word feedback https://support.microsoft.com/en-us/word/give-and-receive-feedback-in-word, Overleaf collaborating https://docs.overleaf.com/collaborating/collaborating-in-overleaf.md, Typst pricing https://www.typst.app/pricing

### Pristupačnost
Najjači: Word Accessibility Checker i čitači Narrator JAWS NVDA, LibreOffice Accessibility Check i PDF/UA, Typst označen PDF zadano i PDF/UA-1, LaTeX PDF/UA-2 uz uvjete, Pages VoiceOver i Voice Control, iA Writer VoiceOver i shema za daltonizam. Ductura plan ima tipkovnicu, čitač, kontrast i automatsku provjeru. Nedostaju izričito alt tekst, opis formule, popis ispravaka pristupačnosti studentu i označen PDF. P0 alt i popis, P1 označen PDF.

Izvori: Word accessibility https://support.microsoft.com/en-us/accessibility/word/accessibility-tools-for-word, Typst PDF https://www.typst.app/docs/reference/pdf/, Overleaf accessible PDF https://docs.overleaf.com/writing-and-editing/creating-accessible-pdfs.md

### Izvoz
Najjači: LibreOffice ODT DOCX PDF EPUB i potpis, Scrivener Compile PDF DOCX RTF ODT EPUB, Word DOCX i PDF, Pages DOCX PDF EPUB RTF TXT, Typst PDF, PNG, SVG, eksperimentalni HTML, PDF/A i PDF/UA-1, Overleaf PDF i ZIP izvora. Slabiji: Notion DOCX i EPUB nisu potvrđeni, iA Writer EPUB nije u popisu. Ductura plan DOCX PDF LaTeX i evidencija. Nedostaju EPUB i ODT, niski prioritet P2. Važnije je vjeran izvoz oglednom radu i provjera prijeloma, fusnota, tablica i bibliografije nakon izvoza.

Izvori: LibreOffice Writer https://books.libreoffice.org/en/WG262/WG26201-IntroducingWriter.html, Pages convert https://support.apple.com/en-us/105050, Scrivener compile https://www.literatureandlatte.com/blog/compiling-your-scrivener-project-the-basics, Typst PDF https://www.typst.app/docs/reference/pdf/

## 5. Prioritetni popis za Ducturu

P0 prije probe druga kontrolna točka, uz postojeći plan:
1. Automatski sadržaj, popis slika, tablica i jednadžbi iz naslova i natpisa.
2. Križne reference na poglavlje, sliku, tablicu, jednadžbu i fusnotu, ažuriranje brojeva.
3. Fusnote i bilješke na kraju s numeriranjem, barem za pilot fakultete koji ih traže.
4. Stilovi jezgre i predložak fakulteta u jednom kliku, naslovnica, margine, numeriranje stranica.
5. Alt tekst slike, opis formule, popis ispravaka pristupačnosti studentu prije predaje.
6. Tablica zaglavlje na svakoj stranici, spajanje ćelija, sortiranje, natpis i izvor.
7. Offline oporavak dokazan na mobitelu, bez gubitka i duplikata.

P1 za pilot ljetni semestar 2027.:
1. Zotero i Mendeley uvoz, CSL vlastiti stil fakulteta.
2. Komentari u nitima, @spominjanje i obavijesti, puni prijedlog izmjene po odlomku.
3. Imenovane verzije, cilj broja riječi po poglavlju i sesiji.
4. Graf živo povezan s tablicom podataka.
5. Označen pristupačan PDF, PDF/UA cilj.
6. Istodobno grupno pisanje iza prekidača ako pilot ima grupni rad.
7. Compile prikaz, pisanje čisto, konačni oblik po fakultetu.

P2 poslije pilota:
1. Kartice strukture, snimke poglavlja, fokus pisanje.
2. Diktiranje hrvatski nakon provjere kvalitete, rukopisna formula.
3. EPUB i ODT izvoz, master dokument po poglavljima.

## 6. Verzije i ograničenja provjere

LibreOffice 26.8 nova grana od 26.8.2026., 26.2 održavanje, bez generativne AI funkcije prema TDF. Pages 16.0 traži iOS 26, iPadOS 26, macOS 26, dio AI funkcija traži Creator Studio i Apple Intelligence, Intelligent Assistant beta samo američki engleski. Word funkcije ovise o Microsoft 365 pretplati, Word 2024 jednokratna verzija bez stalnih nadogradnji, opseg Copilota neprovjeren u potpunosti. Docs natpisi, križne reference i popis natpisa novo od 18.11.2026. Typst komentari traže Pro ili Teams vlasnika, praćenje izmjena i povijest verzija planirani, ne dovršeni. Overleaf Track Changes, puna povijest i integracije literature premium, offline 2 minute besplatno. Hrvatski pravopis, gramatika i diktiranje u Word, Docs, Pages, LibreOffice, Overleaf i Typst nisu dokazani u ovoj provjeri. To je prostor za Lekta.

Izvori verzija: TDF blog https://blog.documentfoundation.org/blog/author/italovignoli/page/6/, Pages https://apps.apple.com/hr/app/pages-create-documents/id361309726, Docs captions https://support.google.com/docs/answer/18882431, Typst comments https://www.typst.app/docs/web-app/comments/, Overleaf limits https://docs.overleaf.com/getting-started/free-and-premium-plans/plan-limits.md

## 7. Odluke za Daniela

1. Fusnote P0 ili P1 ovisi o pilot fakultetu. Pravo i humanistika traže P0.
2. Grupno istodobno pisanje za pilot ili poslije. Plan ga odgađa.
3. Zotero uvoz za pilot ili poslije. Studenti ga već koriste.
4. Diktiranje hrvatski provjeriti na stvarnom uređaju prije obećanja.
5. AI razina 3 pružatelj i trošak, prag tihog znaka, oblik izvoza evidencije i zadržavanje loga i dalje čekaju iz plana editora.
