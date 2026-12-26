# Razumijevanje rada bez slanja AI-ju: uloge rečenica i pitanja za obranu

Status: **ODLUČENO** (vlasnikov zahtjev 18. 12. 2026. Studentskoj sesiji; odluke iz §6 vlasnik je istog dana prepustio Studentskoj: „pogledaj sva ta pitanja, vidi šta je najbolje, najlogičnije”). Pravno mišljenje iz §6.6 ostaje otvoreno i ne blokira RAZ-1 do RAZ-4.

## 1. Što vlasnik traži

Ductura treba sama prepoznati što radi svaka rečenica rada (teza, definicija, metoda, rezultat, tvrdnja s izvorom, zaključak). Iz toga i iz načina na koji je rad nastao treba za bilo koji rad, napisan u Ducturi ili učitan, predložiti pitanja za obranu. Rad se pritom ne šalje vanjskom AI modelu. Model se nauči jednom, a zatim radi na našem poslužitelju: brzo, isto za isti ulaz i bez troška po radu.

## 2. Što već postoji (stanje 18. 12. 2026.)

| Što | Gdje | Napomena |
| --- | --- | --- |
| Pitanja koja mentor piše ručno, uz odlomak ili za cijeli rad | SRV `collaboration.teacher_defence_question` (SRV-PREDANO-2) | Vidi ih samo autor pitanja; nema broja ni ocjene |
| Obrana uživo (pitanje, odgovor, raspon teksta kao dokaz) | SRV `collaboration.work_defence_event` (STUDIO-15-SRV) | |
| Prijedlozi pitanja iz vanjskog AI modela | SRV `server/domain/assistant/interview-questions.ts` (PROC-RAZGOVOR-SRV) | Model dobiva samo tekst, nikad podatke o procesu; parser izbacuje pitanja o autorstvu, AI-ju i ocjeni |
| Priprema razgovora: deterministički popis mjesta (lijepljenja, uvoz, AI prijenosi, izmjene nakon prihvaćene revizije) | D-53, SRV `server/http/work-interview/` | Bez AI analize (pravilo 13); student vidi isti popis |
| Podrijetlo teksta po rasponu znakova | `evidence.origin_segment` (typed, assistant_inserted, assistant_match, imported_file, pasted_known, pasted_unknown) | |
| Blokovi teksta iz dokumenta v1–v4 | SRV `server/domain/document/text-blocks.ts` | Rečenice se na poslužitelju danas ne dijele |
| Hrvatski pravopis i gramatika, navodi, n-grami prema izvorima | WEB `packages/lekta` | Pravila i regexi, bez ML-a |

U repozitorijima nema ML ni NLP biblioteke ni označavanja uloga rečenica.

## 3. Granice koje se ne mijenjaju bez nove odluke

1. **Strojno učenje je AI u smislu AI Acta.** Članak 3. točka 1. kao AI sustav ubraja i modele naučene iz podataka. „Bez umjetne inteligencije, nego ML-om” pravno nije razlika: tehnički jest (nema vanjskog pružatelja, nema generiranja, isti ulaz daje isti izlaz), ali obveze ostaju.
2. **PRODUCT §5 pravilo 13: „Nema AI analize procesa pisanja”** (AI Act, Prilog III). Model ne smije čitati proces (vrijeme, lijepljenje, prijenose) kao ulaz. Podaci o procesu smiju ući samo kao deterministički popis mjesta, kako to već radi D-53.
3. **Pravila 1–3 i rječnik:** nikad tko je napisao, nikad postotak, vjerojatnost, sumnja ni procjena. Pitanje nikad ne glasi „jeste li ovo sami napisali”.
4. **C-38 / D-260: modeli se ne uče na studentskim radovima.** Do pilota vrijede samo javni tekstovi s dopuštenom licencom (npr. Hrčak, CC BY) i izmišljeni primjeri. Iznimka je RAZ-8 (§6.1), uz pravnu osnovu i izmjenu tih odluka.
5. **D-256:** izlaz ne ulazi u ocjenu, rubriku ni nastavnikov sažetak. Inače bi to bio Prilog III točka 3 (visok rizik), uz pravno mišljenje i DPIA (D-55, D-151).
6. **Pravilo 5:** ako student smije vidjeti pripremu za obranu (A-04), vidi isto što i mentor, iz iste funkcije.

## 4. Predložena arhitektura

Tri odvojena koraka; samo prvi je naučeni model.

### 4.1. Uloge rečenica (naučeni model, samo tekst)

- **Rečenice:** dijeljenje na poslužitelju (`Intl.Segmenter("hr")` plus pravila za kratice, navode i brojeve), s rasponom znakova u bloku. Isti format kao `origin_segment`, da se mjesta mogu poklopiti.
- **Oznake (prijedlog, 8):**
  - `teza` (cilj, istraživačko pitanje)
  - `definicija`
  - `metoda`
  - `rezultat` (podatak, nalaz)
  - `tvrdnja_s_izvorom` (rečenica s navodom)
  - `tvrdnja_bez_izvora`
  - `ogranicenje`
  - `zakljucak`
  - `ostalo`
- **Značajke:**
  - leme ili korijeni (hrvatski stemmer na pravilima, bez vanjske usluge);
  - znakovni n-grami;
  - signalne riječi („cilj ovog rada”, „definira se”, „pokazalo se”, „u zaključku”, „anketom”);
  - navod u rečenici (čvor citata u dokumentu v4);
  - brojevi i jedinice;
  - položaj (poglavlje, prvi ili zadnji odlomak, naslov iznad);
  - oznake susjednih rečenica.
- **Model:** linearni CRF ili logistička regresija s oznakom prethodne rečenice. Mali je (nekoliko MB), objašnjiv (zna se koja je riječ odlučila) i radi u Node.js bez GPU-a. Težine su verzionirana datoteka u repou, a za isti ulaz daje isti izlaz.
- **Učenje:** izvan aplikacije, skriptom, na javnom korpusu. Oznake daje čovjek na uzorku od oko 3.000–5.000 rečenica, uz dvostruko označavanje dijela radi mjere slaganja. Metrike (F1 po oznaci) i verzija modela upisuju se uz svaku izlaznu oznaku.

### 4.2. Pitanja za obranu (predlošci, bez modela)

Svaka uloga ima nekoliko predložaka. Ključne izraze daje izdvajanje (TF-IDF ili TextRank nad lemama rada, prema referentnom korpusu). Primjeri:

| Uloga | Predložak |
| --- | --- |
| teza | „Kako biste u dvije rečenice objasnili cilj rada: {izraz}?” |
| metoda | „Zašto ste za {izraz} odabrali ovu metodu, a ne neku drugu?” |
| rezultat | „Što bi značilo da je rezultat o {izraz} drukčiji?” |
| tvrdnja_s_izvorom | „Što tvrdi {autor} i slažete li se?” |
| tvrdnja_bez_izvora | „Na čemu temeljite tvrdnju o {izraz}?” |
| ogranicenje | „Kako bi se ograničenje {izraz} moglo ukloniti?” |
| zakljucak | „Koji dio rada najviše podupire zaključak o {izraz}?” |

Svako pitanje nosi sidro (raspon teksta), oznaku i predložak iz kojeg je nastalo. Mentor ga prihvaća, mijenja ili odbacuje. Prihvaćeno pitanje sprema se u postojeću `teacher_defence_question`, pa novu tablicu za pitanja ne treba.

### 4.3. Proces (deterministički, postojeći D-53)

Mjesta iz D-53 (lijepljenje nepoznatog izvora, uvoz, AI prijenos, izmjena nakon prihvaćene revizije) dobivaju neutralno pitanje o sadržaju tog mjesta. Ako je na tom mjestu prepoznata `metoda`, pitanje je ono iz §4.2 za metodu. Proces bira samo **gdje** se pita, nikad **što** se o studentu zaključuje. Model proces ne vidi, pa pravilo 13 ostaje netaknuto.

## 5. Faze

| ID | Repo | Opis | Ovisi o |
| --- | --- | --- | --- |
| RAZ-0-ODLUKA | Ductus docs | Vlasnikova odluka o §6, upis D-xxx; pravno mišljenje o Prilogu III ako izlaz vidi mentor | — |
| RAZ-1-KORPUS | .github / alati | Popis javnih izvora s licencom, alat za označavanje, upute za oznake, 3–5 tisuća označenih rečenica (bez studentskih radova) | RAZ-0 |
| RAZ-2-RECENICE-SRV | SRV | Dijeljenje na rečenice s rasponima, hrvatski stemmer, testovi na izmišljenim tekstovima | RAZ-0 |
| RAZ-3-MODEL | SRV (skripte) | Učenje CRF-a ili logističke regresije na slabim oznakama, izvještaj kappa i F1 na uzorku koji je slijepo označio agent (§6.5), verzionirane težine, test da isti ulaz daje isti izlaz | RAZ-1, RAZ-2, oznake uzorka (RAZ-2-OZNAKE-AGENT) |
| RAZ-4-ULOGE-SRV | SRV | Ruta `work.sentence-roles.get` (samo uz odnos mentor–rad, C-23), ugovor, bez upisa u dokaze | RAZ-3 |
| RAZ-5-PITANJA-SRV | SRV | Predlošci i ključni izrazi, ruta prijedloga, spajanje s mjestima iz D-53, prihvaćanje u postojeću tablicu | RAZ-4 |
| RAZ-6-PITANJA-WEB | WEB | Prijedlozi u nastavnikovom pregledu predanog rada; izgled radi Design Studio | RAZ-5 |
| RAZ-7-MJERENJE | Lab | Mjerenje na probnim radovima uz privolu (bez učenja na njima), procjena korisnosti s mentorima | RAZ-6 |
| RAZ-8-UCENJE-PILOT | SRV, Lab | Učenje na stvarnim radovima pilota; drži se do pravne osnove i Danielova „da”, uz izmjenu C-38 i D-260 | RAZ-7, pravna osnova |
| RAZ-9-UCENJE-ODLUKE | SRV, WEB | Učenje iz prihvaćenih i odbijenih prijedloga i upozorenja, bez teksta rada (§6.7) | RAZ-5 za pitanja; uređivač i reprodukcija; odgovor na C2 t. 1 i 2 u [popisu za pravnika](../pravno/popis-za-pravnika.md) prije stvarnih podataka |

Do pilota je realno stići do RAZ-2. Model traži označeni korpus, a to je ljudski posao od nekoliko dana.

## 6. Odluke (18. 12. 2026., vlasnik prepustio Studentskoj)

1. **Korpus za učenje:**
   - Do pilota se uči samo na javnim radovima otvorenog pristupa s licencom koja to dopušta (Hrčak, CC BY i CC BY-SA, uz zapis izvora i licence za svaki rad) i na izmišljenim primjerima.
   - Rangiranje pitanja uči iz toga što nastavnik prihvaća i odbacuje, bez čuvanja teksta rada. Algoritam čita rad samo u trenutku kad predlaže pitanja.
   - Daniel 18. 12. 2026. (Ductus#2074 c.7846530473): kad pilot krene, model uči i na stvarnim radovima. To je **RAZ-8**, a drži se dok ne postoji pravna osnova i Danielovo „da”. Pravnu osnovu čine ugovor s ustanovom, obavijest studentima, DPIA i pravno mišljenje. RAZ-8 mijenja C-38 i D-260 („radovi se nikad ne koriste za učenje modela”), pa ide s izmjenom tih odluka.
2. **Tko vidi:** prijedloge iz generatora vide mentor i student. Student ih vidi u pripremi za obranu (A-04), istom funkcijom (pravilo 5). Pitanja koja mentor prihvati, izmijeni ili napiše sam ostaju njegova privatna bilješka, kao danas (SRV-PREDANO-2). Razlog: prijedlozi nastaju samo iz teksta koji student već ima, pa ih nema smisla skrivati. Otvorenost uklanja dojam zamke, a mentorov izbor ostaje njegov.
3. **Proces:** samo bira mjesto pitanja (D-53). Model proces ne čita, a pitanje uz takvo mjesto govori samo o sadržaju. Pravilo 13 se ne mijenja.
4. **Postojeći AI predlagač (PROC-RAZGOVOR-SRV):** ostaje kao dodatna mogućnost, uključena samo kad ustanova uključi AI. Novi generator je zadan jer ništa ne šalje van i ne košta po radu.
5. **Označavanje korpusa:** slabi nadzor.
   - Pravila sa signalnim izrazima daju prve oznake.
   - Studentska sesija predoznačava javni korpus; to su tekstovi javnih autora pod CC licencom, ne studentski radovi.
   - Neovisni agent slijepo označava stalni slučajni uzorak od 500 rečenica (`docs/korpus/uzorak-500.jsonl`) u `docs/korpus/provjera-500.jsonl`. Ne vidi pravila, prijedloge, predprovjeru ni model. Te oznake su ispitni skup modela: na njima se model ne uči niti se prema njima ugađaju pravila ili postavke učenja.
   - Model se pušta tek kad je na tom ispitnom skupu slaganje modela s oznakama (Cohenova kappa) barem 0,7, a F1 po glavnim oznakama (teza, metoda, rezultat, zaključak) barem 0,75. Svaki izvještaj (`scripts/korpus/agreement.mjs`) navodi da je mjereno prema oznakama agenta, a ne čovjeka.
   - Daniel 18. 12. 2026.: prag mjeri model, ne pravila. Slijepa procjena agenta dala je pravilima kappa 0,33 (`docs/korpus/README.md`, „Stanje”), pa se pravila ne ugađaju do praga. Model iz RAZ-3 uči na slabim oznakama i izmišljenim primjerima, a oznake uzorka služe samo za mjerenje.
   - Daniel 18. 12. 2026., kasnije istog dana (preneseno preko orkestratora i potvrđeno Studentskoj), doslovno: „Da, agent ne ja, doslovno agent je pametniji od mene.” Ispitni uzorak zato označava neovisni slijepi agent, ne čovjek; retci u `provjera-500.jsonl` nose `"tko": "agent (Daniel 18. 12.)"` i `"slijepo": true`. Puštanje modela više ne čeka ljudske oznake; pragovi ostaju isti. Agentova predprovjera (`predprovjera-agent-500.jsonl`) ne može biti ispitni skup, jer su prema njoj odabrane postavke učenja RAZ-3.
   - Usklađeni ispitni skup (RAZ-ISPITNI-USKLADEN, orkestrator 18. 12. 2026., Ductus#2074, opcija B): `ispitni-500.jsonl` (`scripts/korpus/uskladi.mjs`). Glasaju `provjera-500.jsonl` i drugi slijepi agent drugog modela (`drugi-500.jsonl`): gdje se slažu (275 rečenica), ta oznaka vrijedi; gdje se razlikuju (225), presuđuje treći slijepi agent (`presuda-500.jsonl`). Svaki agent radio je u svježem kontekstu i vidio samo rečenice s rečenicom prije i poslije te OZNAKE.md, nikad tuđu oznaku, pravila ni model. Treći je vidio samo sporne rečenice. Predprovjera ne glasa: prvi pokušaj s njom kao glasačem dao je skup gotovo jednak njoj (treći agent presudio je u njezinu korist u 203 od 218 slučajeva), a prema njoj su odabrane postavke učenja RAZ-3. Glasači su određeni prije ikakvog rezultata i ne biraju se naknadno prema rezultatu. Pragovi ostaju 0,7 i 0,75.
   - Kappa po parovima: `provjera-500` i drugi agent 0,44; drugi agent i predprovjera 0,81; `provjera-500` i predprovjera 0,46. Usklađeni skup prema `provjera-500` 0,50, prema drugom agentu 0,85. Treći agent presudio je 24 puta uz `provjera-500`, 164 puta uz drugog agenta i 37 puta uz nijednog. `provjera-500` dakle odstupa od dvaju neovisnih agenata, pa je kappa 0,44 između glasača donja procjena gornje granice za model, ne strop. Usklađeni skup je i blizu predprovjere (kappa 0,93), prema kojoj su odabrane postavke RAZ-3; to treba imati na umu kad se čita mjerenje modela. Odluku o eventualnoj zamjeni `provjera-500` orkestrator donosi nakon PR-a, na ovim podacima. Ulazi agenata (sha256): svih 500 rečenica `c2585cef…e6b067`, sporne rečenice `49b148fd…b4bda5`, OZNAKE.md `6ec63176…0c9c6f`.
6. **Pravna kvalifikacija:** izlaz je prijedlog pitanja i nikad ne ulazi u ocjenu, rubriku ni sažetak (kao D-256). Zato se smatra izvan Priloga III točke 3. Prije RAZ-6 (prikaz u sučelju) treba dopuniti DPIA i zatražiti pravno mišljenje (uz D-55). Do tada se gradi samo poslužiteljski dio, bez prikaza.
7. **Učenje iz odluka, bez teksta (RAZ-9).** Daniel 26. 12. 2026.: „Može da”, na prijedlog da se u plan upiše učenje iz prihvaćenih i odbijenih prijedloga, a pitanje dobrovoljnog pristanka za radove doda na popis za pravnika.
   - **Što se uči:** koje predloženo pitanje za obranu nastavnik prihvati, izmijeni ili odbaci i koje upozorenje uređivača student prihvati ili odbaci kao pogrešno. Ishod je bolji redoslijed pitanja i manje pogrešnih upozorenja.
   - **Što se bilježi:** oznaka predloška ili pravila, njegova inačica i ishod. Ne bilježe se tekst rada, tekst pitanja, izmijenjeni tekst, naslov, sidro ni osoba, a prikaz i učenje rade samo na zbrojevima.
   - **Granice:** odluke studenta nisu podatak o procesu pisanja, ne prikazuju se nastavniku i ne ulaze u ocjenu, rubriku ni sažetak. Ishod mijenja samo redoslijed i prag prijedloga, za sve jednako, a ne po studentu.
   - **Kad:** izrada nakon osnovnih funkcija uređivača i reprodukcije. Do odgovora pravnika radi samo s izmišljenim podacima. Točka 2.1 nacrta [priloga pilot-ugovoru](../pravno/prilog-pilot-ugovoru-tocke.md) sada zabranjuje i učenje na anonimiziranim i zbirnim podacima iz radova i evidencije nastanka, pa prije stvarnih podataka treba potvrditi da ove odluke pod nju ne spadaju ili uskladiti tekst.
   - **Ne mijenja se:** C-38 i D-260 ostaju na snazi. Učenje na samim radovima i dalje je RAZ-8 i traži pravnu osnovu i zaseban Danielov „da”. Dobrovoljni pristanak studenta pitanje je C2 za pravnika, a ne donesena odluka.
