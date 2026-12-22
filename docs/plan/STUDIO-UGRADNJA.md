# Studio (60 radnji): kako ga ugraditi u aplikaciju bez prepisivanja (19. 12. 2026.)

## 1. Što već postoji

**Kod Studija je gotov.** Nalazi se u `packages/app/public/studio60/` i ima oko 1,3 MB.
- Napisan je kao statični HTML i čisti JavaScript, bez Reacta.
- Ima 49 alata i 60 radnji, u 5 skupina plus „Novo 31–60”:
  - **Argumentacija:** karta argumenata, uloga odlomka, hipoteze, raspored poglavlja, dosljednost.
  - **Istraživanje:** izvor uz tekst (PDF), usporedno čitanje, povezane vrijednosti, podaci i dokazi, pojmovnik, popisi.
  - **Pregled:** kriteriji i procjene, smjernice za doradu, mjerila, slijepi pregled, vršnjački pregled.
  - **Suradnja:** ploča za konzultacije, bilješka rukom, glasovna bilješka, dva mentora, nastavi na uređaju.
  - **Obrana:** proba obrane, priprema za pregled, portfelj.
  - **Novo 31–60:** dvije verzije, pitanja iz uvoda, polica odlomaka, dnevnik odluka, matrica literature, živi izračuni, „što smo razumjeli”, praćenje dogovora, radni stol, obrana uživo, prezentacija, proba predaje, putovnica rada i drugo.
- Ima tri ulaza:
  - `index.html`: mentorski pregled, sa `?studio=<alat>` i `?studio=home`;
  - `review.html`: ugrađivi pregled;
  - `draft.html`: ogledni nacrt za pisanje.
- Početna stranica (`home.js`) već ima pretragu, skupine, prekidač „Novo” i prijedloge alata prema označenom tekstu.
- **Most prema aplikaciji već postoji.** `live-host.js` i `studio-sync` govore s aplikacijom preko `postMessage` i `MessageChannel`. `client/studio-exchange` sprema glasovne bilješke, portfelj i mentorske parove.
- Postoje i e2e testovi: `e2e/teacher-studio*.spec.ts`, njih 9.

**Gdje je Studio danas:**
- **Nastavnik:** u pregledu rada (`StudioFrame` → `StudioWorkspace`) Studio se otvara kao prozor s ugrađenim `review.html`. Uz njega su poveznice „Otvori svih 60 radnji ↗”, „Otvori mentorski pregled ↗” i „Otvori nacrt za pisanje ↗”, koje vode u **novu karticu preglednika**.
- **Student:** Studio nema u aplikaciji. Postoji samo `draft.html` kao ogledni primjer koji nije vezan uz studentov rad.

## 2. Načelo ugradnje

**Studio se ne prepisuje.** Ugrađuje se kakav jest, kao prozor u aplikaciji, na isti način kao već kod nastavnika:
1. **Jedan prozor „Studio”** oglednog stila, gotovo preko cijelog zaslona. U njemu je izolirani `iframe` (`sandbox="allow-scripts"`) s postojećom stranicom Studija.
2. **Isti most** (`live-host.js`, `studio-sync`) šalje u Studio tekst rada i označeni odlomak, a natrag prima odluke i bilješke.
3. **Ulaz u Studio je na jednom mjestu po ekranu.** Studio se ne razbija na 60 gumba po aplikaciji. Početna stranica Studija sama nudi alate, pretragu i prijedloge.
4. **Uloga i trenutak biraju što se prvo vidi.** Na ulazu se predaju parametri koje Studio već poznaje: `?studio=<alat>`, uloga (`preview=student`) i označeni odlomak. Svih 60 radnji ostaje dostupno kroz pretragu.

Novih komponenti ne treba. Treba jedna zajednička React ljuska, „StudioProzor”, nastala izdvajanjem dijela postojećeg `StudioWorkspace`, i nekoliko ulaza.

## 3. Gdje se Studio nalazi

### Nastavnik (gotovo sve postoji)
| Gdje | Što promijeniti |
|---|---|
| Pregled rada (`/nastavnik/rad/[id]/pregled`) | Studio se već otvara. „Otvori svih 60 radnji ↗”, „mentorski pregled ↗” i „nacrt ↗” ne otvaraju novu karticu, nego isti prozor s drugim početnim alatom. |
| Desna traka pregleda (`StudioRail`) | Jedan gumb „Studio” s ikonom. Kad je odlomak označen, nude se 3 alata iz `home.js` (prijedlozi po tekstu već postoje). |
| Priprema razgovora i konzultacije | Ulaz izravno na „Obrana uživo” (`?studio=live`) i „Ploča za konzultacije” (`?studio=board`). |
| Recenzija (peer review) | Ulaz izravno na „Vršnjački pregled” (`?studio=peer`); `StudioPeerReview` već postoji. |
| Upute za nastavnike | Kratak opis „Što je Studio” i poveznica na `?studio=home` s primjerom rada (ogledni rad, bez stvarnih podataka). |

### Student (novo, ali samo ulazi)
| Gdje | Što | Početni alat |
|---|---|---|
| Editor, gornja traka | Gumb „Studio” otvara prozor nad radom. Tekst rada ide u Studio **samo za čitanje i analizu**. | početna Studija s prijedlozima prema označenom odlomku |
| Editor, izbornik odabira teksta | „Otvori u Studiju” s označenim odlomkom | alat koji `home.js` predloži za taj odlomak |
| Predaja → korak Pregled | „Proba predaje u Studiju” | `preflight` |
| Razgovor o radu | „Pripremi se za razgovor” | `defense`, poslije `live` |
| Tijek rada (novi ekran) | „Putovnica rada” uz svaki rad i „Portfelj napretka” | `passport`, `portfolio` |
| Moji radovi | „⋯” → „Portfelj napretka” | `portfolio` |

**Što se u studentskom Studiju ne vidi:**
- alati koji su samo nastavnički: slijepi pregled, dva mentora, mjerila, uputa za grupu;
- ograničenje se postiže parametrom uloge koji Studio već ima (`preview=student`).

## 4. Kako izgleda

1. **Prozor oglednog stila**:
   - zatamnjenje iza prozora kao u oglednom radu;
   - širina do 1240 px, visina 100 % minus razmak;
   - zaglavlje s „Studio · <naslov rada>”, prekidačem „Svi alati” i X;
   - na 400 px prozor zauzima cijeli zaslon.
2. **Unutra je postojeći Studio**, s istim izgledom kao danas. Njegov CSS je već iz oglednog rada, pa ne treba ništa precrtavati.
3. **Tema:** aplikacija pri otvaranju pošalje Studiju „svijetla” ili „tamna” kroz postojeći most. Ako Studio to ne podržava, dodaje se jedan atribut na `<html>`. To je jedina promjena u samom Studiju.
4. **Povratak:** X ili Esc vraća na isto mjesto u radu. Odluke iz Studija (npr. „dvije verzije → odabrana B”) dolaze kao prijedlog u editor, a student ih sam prihvati.

## 5. Što je osjetljivo (kritično)

1. **Ništa iz Studija ne ulazi u rad samo od sebe.** Svaki tekst koji student prenese iz Studija u rad mora se u evidenciji vidjeti kao „iz Studija”, jednako kao lijepljenje. Taj dio ide uz LAB-SIGURNOST (§4: evidencija).
2. **Podaci:**
   - Studio danas sprema u preglednik (`localStorage`);
   - za pilot to ostaje tako, uz rečenicu u prozoru „Bilješke Studija čuvaju se na ovom uređaju”;
   - sinkronizacija preko `studio-exchange` dolazi kasnije, uz Poslužitelja.
3. **Predani rad je samo za čitanje.** To već provjerava e2e: „never changes the submitted manuscript”.
4. **Izolacija:** `iframe` ostaje `sandbox="allow-scripts"`, bez `allow-same-origin`, kao danas.

## 6. Redoslijed (malo koda)

| Korak | Što | Tko | Veličina |
|---|---|---|---|
| S1 | Izdvojiti „StudioProzor” iz `StudioWorkspace`; nastavničke poveznice „↗” otvaraju prozor umjesto nove kartice | Lab-editor (nastavnički pregled je njegov editor) | mali |
| S2 | Ulazi kod nastavnika: priprema razgovora, konzultacije, recenzija, upute | Nastavnička (logika) + Design Studio (izgled gumba) | mali |
| S3 | Studentski ulaz u editoru (gumb i izbornik odabira), uz most samo za čitanje | Lab-editor | srednji |
| S4 | Prijenos teksta iz Studija u rad uz zapis u evidenciji | Lab-editor + LAB-SIGURNOST, neovisni pregled | srednji, kritično |
| S5 | Ulazi u Predaji, Razgovoru o radu, Tijeku rada i Mojim radovima | Studentska (logika) + Design Studio | mali |
| S6 | Tema svijetla/tamna kroz most | Design Studio | mali |
| S7 | Sinkronizacija bilješki na poslužitelj | Poslužitelj | kasnije |

## 7. Što je na ductura/.github

- Ondje nema ni plana ni prijedloga za Studio. Pretraga po „studio60”, „60 radnji” i „mentorski studio” ne nalazi nijedan dokument, issue ni PR.
- Postoje samo zadaci STUDIO-02..16 (te STUDIO-09-SRV i STUDIO-15-SRV), koji se spominju u ulogama Lab-editora i Poslužitelja.
- Ostali prijedlozi su već uzeti u obzir u `prijedlozi-*.md`:
  - `docs/plan/EDITOR-IDEJE.md`, `EDITOR-STUDENT-PLAN.md`, `editor-dorada.md`: editor;
  - `AGENT-MCP.md`: vlastiti AI agent preko MCP-a, pravna pitanja idu DPO-u;
  - `OPERATER-EKRANI.md`;
  - analitika ustanove i nastavnika;
  - `NADZOR-PRIJEDLOG.md`;
  - rokovi čuvanja podataka;
  - `INVENTAR-{student,nastavnik,editor}.md` ([povijest repozitorija](https://github.com/ductura/.github/tree/12410d841eacd4edbf5165c776adb18d4d4672b3/prototipovi/inventar); uklonjeno 22. 12. 2026.).
- Ovaj plan je zato prvi zapis o Studiju. Daniel je 19. 12. odobrio; zadaci S1–S7 idu u `red.json`.

Postojećih 9 e2e testova Studija ostaje. Svaki ulaz dobiva jedan e2e: otvori, pa je li početni alat ispravan, pa zatvori.
