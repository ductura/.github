# LM-D4-POPIS: Ductura naspram Lekte, osam redaka tablice D4

19. 12. 2026. · zadatak LM-D4-POPIS (Linear DAN-1635) · izvor: `docs/plan/LEKTA-MOTOR.md`, odjeljak D4 · samo popis i prijedlog, bez zamjene koda.

## Što je provjereno i što nije

- Lektina strana je čitana iz kopije `packages/lekta` u Institution_front_web_chrome (pin `272ea0f`, 57 commita iza Lekte; vidi `LEKTA-PIN.json`). **Lekta repo oblaku nije dostupan.** Što u kopiji nema, u ovom popisu piše „nije provjereno”, a ne „ne postoji”.
- U kopiji **nema** mapa `src/declarations`, `src/preflight`, `src/submission`, niti modula `source-check` i `integrity-check`. Retci 2, 5 i 8 stoga imaju samo jednu provjerenu stranu; Lekta sesija mora potvrditi drugu.
- Ductura-plagijat (privatni repo) nije čitan; nije u dosegu ovog zadatka.
- Nije pokretan nijedan test; popis je iz čitanja koda (datoteke i opisi u zaglavljima). Brojevi redaka su orijentacijski.
- Prema pravilima: Lekta je uzvodno; ništa ovdje ne mijenja bodovanje profila ni sadržaj pravila. Što Lekti fali, ide kao L-zadatak Lekta sesiji (predlaže se niže; orkestrator ne dodjeljuje Lekta pisce, D-224).

## Sažetak odluka (za Daniela i orkestratora)

| # | Redak | Prijedlog | Zamjena u Ducturi |
| --- | --- | --- | --- |
| 1 | Naslovnica po fakultetu | Dvije različite stvari: Lekta generira naslovnicu iz predloška fakulteta; Ductura slaže naslovnicu iz činjenica rada. Nijedno ne briše drugo. Lekta uzima predloške, Ductura zadržava `cover-facts` kao ulaz. | tek nakon odluke, uz E1 |
| 2 | Izjava o izvornosti | Ne spajati. Ducturina izjava je ugovor (`declaration-v1`, JCS i SHA-256, privitci, odluke OD-1..OD-16), evidencijski dokument. Lektin dio (predložak teksta) čeka provjeru. | ne zamjenjivati |
| 3 | Provjera citata i literature | Najbolje preklapanje. Ductura već uvozi Lektin `citations`; SRV `domain/citation` je zaseban format stila. Prijedlog: jedan izvor stilova (`citation-specs/verified`), Ductura zadržava samo prikaz. | nakon L3 |
| 4 | Uvoz rada vjeran izvorniku | Dva različita cilja: Lekta čita .docx radi provjere i popravka, SRV uvozi u dokument v4 radi pisanja. Zajedničko samo čitanje OOXML-a; prijedlog je D0 (provjera), ne zamjena uvoza. | ne zamjenjivati uvoz |
| 5 | Probna predaja | Ductura ima samo ulaz (panel „Proba predaje”), Lektin `preflight`/`submission` nije u kopiji. Nije provjereno; prvo čitanje Lekte. | čeka Lektu |
| 6 | Otisci uvezenog rada | Lektin `fingerprint` (identitet rada iz naslova, autora, naslova poglavlja, skica sadržaja) i Ducturini hashevi (JCS, SHA-256) rješavaju različite probleme. Ne zamjenjuju se. | ne zamjenjivati |
| 7 | Mentorovi komentari kao zadaci | Lekta čita Word komentare iz .docx-a; Ductura ima komentare nativno u editoru. Lektin model zadatka (status, veza s nalazom) je uzor, ne zamjena. | prijedlog L-zadatka |
| 8 | Provjera izvora (odluka 5, LAB-SIGURNOST) | Lekta ima `source-overlap`, `source-cross-check`, `source-claim-check`; Ductura ima `ai-match`. Različiti izvori i različita pravila. Zasad uzeti Lektine doslovne provjere priloženih izvora, ostalo ostaje u Ducturi. Ductura-plagijat tek čitati. | tek nakon odluke 5 |

## 1. Naslovnica po fakultetu

**Ductura.**
- `src/components/editor/pages/cover.ts`, `cover-v4.ts`, `CoverPage.tsx`, `CoverCard.tsx`, `CoverDialog.tsx` (WEB): model `Cover` (sveučilište, jedinica, studij, vrsta, naslov, student, mentor, mjesto, datum); polja `CoverFields`.
- `packages/app/src/host/editor/paged/cover-facts.ts`: činjenice (student, ustanova, kolegij, mentor) iz sjednice i obavijesti zadatka; nepoznato se izostavlja.
- `packages/app/src/host/admin/work-template/*` i `teacher/assignment-form/TemplateField.tsx`: predložak rada (ne naslovnice).

**Lekta (provjereno u kopiji).**
- `src/title-pages/`: `template-schema.ts` (predložak po fakultetu: uloge, grupe, fiksni tekst, stil retka, podrijetlo elementa i status official/derived), `template-loader.ts`, `render-sheet.ts` (pregled), `title-page-params.ts`, `level-slugs.ts`.
- Podaci: `data/title-pages/templates-*.json`.
- `src/repair/title-page-fixer.ts`, `src/analysis/title-page-repair.ts`: popravak naslovnice u .docx-u.

**Razlike.**
- Lekta: predložak po fakultetu s izvorom (službeni obrazac ili konsenzus radova), generira i popravlja naslovnicu u .docx-u; zna razine studija i vrstu rada.
- Ductura: podaci iz sjednice i zadatka; naslovnica prati profil pravila (`student.assignment-format-rules.get`), ali nema vlastiti registar predložaka s izvorom.
- Ductura nema oznaku podrijetla predloška (službeno/izvedeno); Lekta ima.

**Prijedlog.** Predloške fakulteta uzeti iz Lekte (jedan izvor, već s podrijetlom); `cover-facts.ts` ostaje jer to je Ducturin ulaz (sjednica, zadatak). Veza: E1 (lokalni izvoz .docx) koristi Lektin `title-pages`. Lekti ne treba ništa novo osim javnog ulaza koji prima činjenice bez .docx-a (L-zadatak ako ga `title-page-web.ts` ne pokriva).

## 2. Izjava o izvornosti

**Ductura.**
- SRV `server/domain/declaration/` (README, `payload.ts`, `put-body.ts`, `form.ts`, `attachments.ts`, `reasons.ts`, `event-explanation.ts`): zatvoreni ugovor `declaration-v1`, JCS i SHA-256 payloada, privitci (razgovor, vanjski privitak, samo `text/plain` i `application/pdf`), razlozi iz tablice §2.2, objašnjenje događaja; službenog obrasca fakulteta nema (OD-11), samo izmišljen test obrazac.
- WEB `host/student/submission/declaration/*` (`DeclarationDialog`, `DeclarationStep`, `use-declaration-confirm`), `editor/right/DeclarationEntry.tsx`, `assistant-chat/declaration-attach.ts`.

**Lekta.** Mapa `src/declarations` **nije u kopiji**; u `packages/lekta` ima samo `repair/submission-metadata-fixer.ts` (metapodaci predaje). **Nije provjereno.**

**Razlike (provjereno samo za Ductura stranu).**
- Ducturina izjava nije tekstni predložak nego potvrda vezana uz evidenciju rada (hash, privitci razgovora, događaji). Pripada evidenciji i predaji; PRODUCT §5 i kritični gate.

**Prijedlog.** Ne zamjenjivati. Ako Lektin `declarations` generira tekst izjave za .docx paket predaje (D10), taj tekst može postati obrazac OD-11 tek uz odluku vlasnika i fakulteta; to nije posao ovog zadatka. Za Lekta sesiju: predati popis polja i tekstova iz `declarations` radi usporedbe s `declaration-v1` `form.ts`.

## 3. Provjera citata i literature, citatni stilovi

**Ductura.**
- SRV `server/domain/citation/` (`format.ts`, `style.ts`, `bibliography.ts`, `fpzg/`, 219+91+91 redaka, property testovi); `domain/bibliography-import/` (BibTeX, RIS, CSL, tekst).
- WEB `host/editor/bibliography/**` (uvoz i izvoz literature, `export-refs.ts`, `import-refs.ts`), plus ugovor `citation-check-v1`.
- Prema `PROVJERA-PODUDARNOSTI-ISTR.md` O-1: provjera citata je odlučena kao zasebna funkcija izvan D-260; deterministička pravila profila, bez postotka.

**Lekta (provjereno).** `src/citations/`: `author-year.ts` (318), `parse-reference.ts` (699), `citation-spec.ts`, `faculty-styles.ts`, `legal-citation.ts`, `import-references.ts` (382), `verify-existence.ts` (Crossref), `corpus-verify.ts`, `bibliography-enrichment.ts`, `surname-stems.ts`; podaci `data/tools/citation-specs/verified/*.json` (potvrđena pravila po fakultetu); popravci `bibliography-repair-fixer`, `citation-bibliography-sync-fixer`, `legal-footnote-repair-fixer`.

**Razlike.**
- Lekta provjerava .docx (navod bez unosa, unos bez navoda, stil po fakultetu, postojanje DOI-ja) i ima potvrđene specifikacije stilova s izvorom; Ductura formatira navode iz strukturiranog unosa i uvozi formate, a provjeru nad tekstom drži u `lekta-core` kopiji i `format-check`.
- Dva izvora stilova: `server/domain/citation/fpzg` (jedan fakultet) i Lektin `citation-specs/verified` (više fakulteta).
- Ductura sada samo posredno koristi Lektine citate (3 mjesta upotrebe paketa, prema LEKTA-MOTOR).

**Prijedlog.** Jedan izvor stilova: Lektin `citation-specs/verified`, objavljen kroz paket pravila (L3). Ductura zadržava strukturirani unos i prikaz; provjeru nad tekstom dobiva kroz D0. `verify-existence` (A4) kroz injektirani adapter (L2). Zamjena `domain/citation/fpzg` tek kad Lektin FPZG spec daje isti izlaz (jednakost se dokazuje testom).

## 4. Uvoz rada vjeran izvorniku

**Ductura.** SRV `server/import/docx/*` (`convert-v4.ts` 682, `omml-to-tex.ts`, `package.ts`, `zip.ts`, `xml.ts`, `append-v4.ts`, `prepare-v4.ts`), `import/odt`, `pdf`, `tex`, `markdown`, `text`, `file-facts`, `size-limits`. Prema zaglavlju: isti tekst, isti tragovi, ništa se ne izvodi ni dohvaća; fusnote u atome v4, tablice, formule (OMML u LaTeX), svaki tekst nosi oznaku `imported`; što se izostavlja broji se po vrstama (komentari, bilješke, polja, slike...), bez teksta. WEB: `host/editor/import/*` (ImportHost, `insert-imported.ts`).

**Lekta (provjereno).** `src/docx/parser.ts` (657, ZIP i OOXML u pregledniku, izvučen iz monolita, izlaz za provjere), `src/repair/*` (zip-codec, xml-patch, 16 vrsta popravaka, `package-integrity`, `docx-budget`).

**Razlike.**
- Različit cilj: Lekta čita da bi provjerila i vratila popravljeni .docx (vjernost izvorniku je OOXML); Ductura čita da bi izgradila dokument v4 u editoru (vjernost značenju, uz zapis što je izostavljeno).
- Ductura radi na poslužitelju (limiti, worker za PDF), Lekta u pregledniku.
- Preklapanje: ZIP, XML, ograničenja veličine, OOXML prolaz. Oboje ima vlastite proračune (`docx-budget` naspram `size-limits`).

**Prijedlog.** Ne zamjenjivati uvoz. Preporuka je D0: .docx izvezen iz editora ide u Lektin `analyze-docx`. Za čitanje OOXML-a nema smisla spajati dva parsera dok se ne dokaže da isti ulaz daje isti model; to je skup L-zadatak bez jasne koristi. Moguće manje: zajednički skup testnih .docx fixturea.

## 5. Probna predaja

**Ductura.** U kopiji postoji samo ulaz: panel `Proba predaje` u `editor/right/ProvjeraHome.tsx`, `PregledGroup.tsx`, `SubmitRow.tsx`, poruke u `right/messages.hr.ts`; u SRV nisam našao zasebnu domenu probne predaje (`domain/practice-journal` je dnevnik prakse, ne probna predaja). Mjesto je u vlaku `student/submission/*` (predaja s potvrdom, povlačenje, revizija).

**Lekta.** Mapa `src/preflight` i `src/submission` **nije u kopiji**; u kopiji `audits/submission-lint.ts`, `analysis/cross-file-submission-consistency.ts`, `repair/submission-metadata-fixer.ts`. **Nije provjereno.**

**Razlike.** Ne mogu ih popisati poštenom usporedbom bez Lektinih modula.

**Prijedlog.** Sljedeći korak je čitanje Lektinih `preflight` i `submission` (L-zadatak: izvadak javnog ugovora, ulazi i izlazi). Uz D0 Ductura već dobiva većinu probne predaje (Provjeri rad nad izvezenim .docx-om); ostaje samo prikaz u desnom panelu. Ne graditi vlastitu probnu predaju dok popis nije gotov (pravilo 2).

## 6. Otisci uvezenog rada

**Ductura.** Tri različite stvari pod imenom „otisak”:
- SRV `domain/forensics` (`canonicalizeJcs`, SHA-256, lanac dokaza, Merkle, potvrde) i `domain/evidence`: kriptografski dokaz nastanka; `declaration` i `provenance-share` koriste JCS hasheve.
- SRV `domain/analysis/fingerprint.ts`: otisak podataka analize (skup podataka i varijable).
- WEB `packages/ui/src/fingerprint` (prikaz hasha uz gumb za kopiranje), `editor/right/WorkDigest.tsx` i `digest-model.ts` (sažetak rada, nije hash), `editor-core/.../snapshot-hash.ts`.

**Lekta (provjereno).** `src/fingerprint/fingerprint.ts` (257): identitet rada iz signala koji preživljavaju uređivanje (normaliziran naslov, autor, naslovi H1/H2, broj sekcija; Jaccard naslova), uz otisak sadržaja (skica shinglova s FNV-1a 32 bita, bez teksta); namjerno labavo podudaranje (false-allow), za prepoznavanje istog rada kod ponovne provjere i naplate.

**Razlike.**
- Ducturini hashevi su točni i neosjetljivi na slučajno podudaranje; Lektin otisak je približan i služi protiv zloupotrebe naplate. Nemaju zajednički cilj.
- Ako se uvezeni rad treba prepoznati kao „isti rad” (npr. P1 „Nastavi pisati u Ducturi”), Lektin otisak je primjeren; za dokaz nastanka nije.

**Prijedlog.** Ne zamjenjivati. Lektin otisak koristiti samo ako P1 to traži (prepoznavanje isti rad); to ide kao zaseban zadatak s pravnom provjerom jer sadrži skicu sadržaja. Hashevi u evidenciji ostaju Ducturini (kritično, forenzika).

## 7. Mentorovi komentari kao zadaci

**Ductura.** WEB `packages/app/src/host/editor/comments/*` (CommentsPanel, CommentCard, StudentPlan, StudentResponse, `PlanTarget.ts`, `comment-step.ts`, model, ask-comment): komentari su nativni u editoru, vezani za položaj u tekstu (`place` s oznakom „izgubljeno”), studentov plan i odgovor, odgovor, riješeno.

**Lekta (provjereno).** `src/mentor/comment-tasks.ts` (147): Word komentari iz `word/comments.xml` kao lokalni zadaci studenta; sidro iz `document.xml`; `userStatus: open|addressed` je isključivo studentova oznaka; `verification: formal-check-passed` samo uz formalni nalaz koji stvarno prolazi, sadržajna primjedba ostaje `not-verified`; threaded komentari označeni `unsupported`; bez LLM-a i slanja.

**Razlike.**
- Različit izvor: Lekta iz .docx-a (mentor komentirao u Wordu), Ductura iz editora.
- Lektino pravilo „studentova oznaka nikad nije strojna potvrda kvalitete” vrijedi i za Ducturu; Ductura to provodi vlastitim modelom.
- Ductura nema vezu komentar ↔ formalni nalaz (`linkedFindingIds`).

**Prijedlog.** Ne zamjenjivati. Dva moguća, manja koraka: (a) kad student uveze .docx s mentorovim komentarima, Lektin `comment-tasks` ih pretvori u komentare u editoru (uvoz, vezano uz redak 4); (b) A5 (nalazi u mentorskom pogledu) može uzeti `linkedFindingIds` kao ideju za vezu komentar–nalaz. Oba traže zaseban zadatak i ne mijenjaju evidenciju.

## 8. Provjera izvora (odluka 5: usporedba s LAB-SIGURNOST, DAN-1632)

**Ductura.**
- SRV `domain/ai-match` (sufiksni automat nad predanim blokovima i odgovorima pomoćnika, najdulje podudaranje do kraja riječi, ugovor `provenance-share-v1`, obvezna napomena „nije dokaz autorstva”); `domain/provenance-share`, `domain/sources`, `domain/source-annotations`, `domain/assistant-match`.
- WEB `host/student/work/origin/*`, `host/teacher/paragraph-origin/*`, `host/institution/origin-thresholds/*` (zapis nastanka rada, pragovi).
- LAB-SIGURNOST: `docs/plan/PROVJERA-PODUDARNOSTI-ISTR.md` (12. 12.; O-1 do O-6 potvrđeni): provjera citata odmah; mehanizam podudarnosti s izvorima kao zaseban servis (O-4), tek uz Ustav v1.6, pravno mišljenje i DPIA; bez postotka dok ne bude odobreno.

**Lekta (provjereno u kopiji).** `src/analysis/source-overlap.ts` (doslovno preklapanje, n-grami od 8 riječi po odlomku naspram priloženih izvora, bez ocjene), `source-cross-check.ts` i `source-cross-check-client.ts` (je li tvrdnja ili broj iz rada u izvoru), `source-claim-check.ts`, `source-material-text.ts`, `citations/corpus-verify.ts`, `verify-existence.ts`. Moduli `source-check` i `integrity-check` iz LEKTA-MOTOR **nisu u kopiji**; **nije provjereno** pokrivaju li više od gore navedenog.

**Razlike.**
- Lekta radi nad izvorima koje je student sam priložio, u pregledniku; Ductura `ai-match` radi nad odgovorima pomoćnika koje poslužitelj zna, a LAB-SIGURNOST planira usporedbu s vanjskim izvorima (Hrčak, Dabar) na poslužitelju.
- Lektin sloj namjerno nije „Turnitin-razina” (komentar u kodu); LAB-SIGURNOST cilja na takvu razinu, uz pravne uvjete.
- Preklapanje je samo u doslovnom sloju (n-grami / sufiksni automat); oba ne smiju dati postotak bez odluke.

**Prijedlog.** Odluka 5 iz LEKTA-MOTOR: prvo usporedba, zatim bolji dio u Lektu.
1. Doslovni sloj nad studentovim izvorima: ostaje Lektin (`source-overlap`). Ductura ga uzima kroz D0 (nije novi kod).
2. Podudarnost s odgovorima pomoćnika: ostaje u Ducturi (poslužiteljski podaci, Ustav C-6); Lekti ne treba.
3. Vanjski korpus (Hrčak, Dabar) i semantički sloj: ostaje odluka LAB-SIGURNOST (O-2, O-3, O-4); ne ulazi u Lektu dok nema pravnog mišljenja i DPIA. Ako zaseban servis ikad nastane, Lektin `corpus-verify` je jedini korisni ulaz.
4. Ductura-plagijat (privatni repo): nije čitan; potreban je pregled nekoga s pristupom prije nego se išta iz njega prenese.
5. Lekta sesija mora potvrditi sadržaj `source-check` i `integrity-check` (nije u kopiji).

## Prijedlozi L-zadataka za Lekta sesiju

Ne otvaram ih; to radi Lekta sesija uz Linear tiket povezan s DAN-1635.

| Prijedlog | Redak | Zašto |
| --- | --- | --- |
| L-D4-A: javni ulaz za naslovnicu koji prima činjenice (bez .docx-a) | 1 | `cover-facts` ulaz u Lektin predložak |
| L-D4-B: popis polja i tekstova `declarations` (samo čitanje, bez promjene) | 2 | usporedba s `declaration-v1` `form.ts` |
| L-D4-C: izvadak javnog ugovora `preflight` i `submission` | 5 | usporedba nije moguća bez njega |
| L-D4-D: potvrda što pokrivaju `source-check` i `integrity-check` | 8 | odluka 5 |
| L-D4-E: `comment-tasks` s ulazom iz uvoza u editor | 7 | opcija (a) |

## Otvoreno

- Redovi 2, 5 i 8 imaju neprovjerenu Lektinu stranu.
- Pin je 57 commita iza Lekte (D1 sinkron pina ga smanjuje); neka od preklapanja mogla su se promijeniti.
- Nijedna zamjena nije predložena bez odluke; zamjena je odluka Daniela po retku.
