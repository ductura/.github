# Ductura Copilot, Faza 4: integracija u editor (desktop i mobitel)

Datum: 2026-12-28
Dio plana: DUCTURA-COPILOT.md
Zadatak: Institution_front_web_chrome#3688
Plan u repozitoriju: ductura/.github#330, grana docs/ductura-copilot-plan
Status: planirano, tek nakon dovršenih Faza 2 i 3
Vidljivost: isključivo student, bez ikakve promjene u mentorskom prikazu
Gdje se gradi: ductura/Institution_front_web_chrome, mapa packages/app/src/host/editor/, uz provjeru uskih zaslona i Institution_web_mobile

## 1. Cilj

Prikazati determinističke smjernice unutar postojećeg studentskog editora tiho, jasno i bez ometanja pisanja.

Student u svakom trenutku mora moći odgovoriti na tri pitanja:

1. Za koje područje i polje vrijede smjernice koje vidim?
2. Zašto baš ova kartica, to jest koji je točan okidač u mom radu?
3. Kako karticu prigušim, kako promijenim područje i kako se vratim na pisanje jednim klikom?

Faza 4 ne gradi novi motor i ne piše nova pravila. Faza 4 spaja gotov motor iz Faze 2 i gotove pakete pravila iz Faze 3 na postojeći editor, postojeći lijevi panel i postojeće kartice pomoći.

Načela koja vrijede kroz cijelu fazu:

- Bez crvenog alarma i bez ocjena. Smjernice su neutralna pomoć pri pisanju.
- Bez postotka kvalitete rada i bez zabranjenih pojmova iz Rječnika sučelja, PRODUCT.md odjeljak 5.
- Najviše 3 kartice vidljive odjednom, ostale iza gumba Prikaži sve (N).
- Svaka kartica ima objašnjenje Zašto ovo vidim, s točnim okidačem i verzijama.
- Ručni odabir područja uvijek pobjeđuje automatsko prepoznavanje.
- Prigušivanje vrijedi samo u tom radu i samo na tom uređaju.
- Kad Copilot nema prijedloga ili je isključen, editor radi identično kao prije faze.
- Mentor ne vidi ništa od ovoga: ni kartice, ni odabir područja, ni prigušena pravila, ni trag u evidenciji nastanka rada.

## 2. Ulaz i izlaz

### 2.1 Ulaz, što mora postojati prije početka

Iz Faze 1, ugovori u copilot-v1:

- ScientificAreaId, 8 krovnih područja po Pravilniku NN 3/2024, plus general.
- PilotDisciplineId, 6 pilot-polja: economics, law, psychology, mechanical, history, computing.
- MethodologyId, RulePredicate, CopilotRule, DisciplinePack, CopilotOutput, ManualOverride.
- Shema discipline-pack.schema.json i ogledni paket economics.sample.json.

Iz Faze 2, motor:

- Čista funkcija koja od CopilotInput i paketa pravila daje CopilotOutput.
- Isti ulaz, ista konfiguracija i ista verzija pravila daju isti izlaz, bez iznimke.
- detectionStatus s vrijednostima sigurno, uncertain i interdisciplinary, ili točan ekvivalent iz Faze 2.
- Svaka izlazna kartica nosi whyHr, ruleId, ruleVersion, packId, packVersion i rulesetHash.
- Motor radi u Web Workeru i ne blokira glavnu nit editora.

Iz Faze 3, paketi:

- Krovni paketi za 8 područja i general, pa svaki od 135 fakulteta iz Lekta paketa ima smislena pravila od prvog dana.
- Dubinski paketi za 6 pilot-polja, s nasljeđivanjem preko extends.
- Svako pravilo ima whyHr, to jest rečenicu koja studentu objašnjava okidač.
- Svako pravilo ima pozitivan i negativan testni primjer.

Iz postojećeg editora, provjereno u mainu:

- assist/ChapterHelp.tsx postoji i montiran je kroz left/ChapterPanel.tsx.
- assist/AssistCards.tsx postoji, s karticama BalancePanel, DeadlinesPanel, NextStepCard, QuickJump, ResumeCard i WhatsNewCard.
- assist/blocks.ts i left/chapter-help.ts postoje i adapter se naslanja na njih.
- Postojeći tabovi lijevog panela, Pregled, Sitnice, spremanje i reprodukcija nastanka rada rade i ne smiju se pokvariti.

### 2.2 Izlaz, što Faza 4 predaje

- Mapa packages/app/src/host/editor/copilot/ s adapterom, hookom, lokalnom pohranom, panelom, odabirom područja i akcijama.
- Kartica Smjernice za temu unutar postojećeg panela, na desktopu i na mobitelu.
- Ručni odabir i potvrda područja i metodologije, spremljeni lokalno po radu.
- Prigušivanje pravila u ovom radu, s popisom prigušenih i gumbom Vrati.
- Testovi: jedinice, DOM, E2E na 1440 px i 390 px, tipkovnica i čitač zaslona.
- Dokaz da mentorski prikaz, spremanje, reprodukcija i evidencija nastanka nisu promijenjeni.

### 2.3 Što Faza 4 izričito ne radi

- Ne zove nijedan AI model, LLM ni vanjski AI API.
- Ne šalje sadržaj rada na poslužitelj radi smjernica. Izračun je lokalan.
- Ne piše tekst umjesto studenta i ne predlaže rečenice za umetanje.
- Ne izmišlja izvore i ne provjerava istinitost tvrdnji. Akcija verify_source samo otvara pretragu izvora.
- Ne daje ocjenu, postotak ni poredak studenta.
- Ne mijenja mentorski prikaz, ocjenjivanje ni rubriku.
- Ne sprema odabir područja ni prigušena pravila na poslužitelj. To je Faza 5 ili kasnija odluka, ako uopće.

## 3. Ovisnosti i redoslijed unutar faze

Faza 4 kreće tek kad su Faze 2 i 3 dovršene i spojene u main. Prije toga nema na što se spojiti: u mainu trenutačno nema mape copilot, nema CopilotInput i nema motora.

Unutarnji redoslijed je strog, jer svaki zadatak ovisi o prethodnom:

1. COP-4.1 adapter, jer hook bez ulaza nema što slati motoru.
2. COP-4.2 hook i Worker, jer panel bez izlaza nema što prikazati.
3. COP-4.3 lokalna pohrana, jer odabir područja i prigušivanje moraju preživjeti ponovno učitavanje.
4. COP-4.4 kartica u panelu, prvi vidljivi dio.
5. COP-4.5 odabir područja, jer uncertain stanje mora imati izlaz.
6. COP-4.6 akcije na kartici, jer kartica bez akcije je samo tekst.
7. COP-4.7 mobitel, pristupačnost i završni testovi, jer se tek na gotovom sučelju provjerava cijeli tok.

Zadaci COP-4.1 do COP-4.3 nemaju vidljivo sučelje i mogu se spojiti bez ikakvog učinka na studenta. To je namjerno: rizik se dijeli, a prvi vidljivi PR dolazi tek kad je cijeli lanac podataka dokazan testovima.

## 4. Zadaci

### COP-4.1 Adapter iz dokumenta editora u CopilotInput

Što: čista funkcija koja od stanja editora gradi CopilotInput za motor, bez mutiranja dokumenta.

Gdje: packages/app/src/host/editor/copilot/from-editor.ts, uz test from-editor.test.ts u istoj mapi. Naslanja se na left/chapter-help.ts i assist/blocks.ts, ne duplicira njihovu logiku.

Kako, korak po korak:

1. Pročitaj ugovor CopilotInput iz Faze 1 i Faze 2 i zapiši točna polja u zaglavlje datoteke kao komentar, s poveznicom na izvor.
2. Ulaz funkcije je TipTap JSON dokumenta, naslov rada, ključne riječi ako postoje, aktivno poglavlje i metapodaci zadatka koji su već dostupni studentu, na primjer vrsta rada i kolegij.
3. Iz dokumenta izvuci strukturu: poglavlja, naslove, razinu naslova, sidro svakog poglavlja i broj riječi po poglavlju. Za to koristi assist/blocks.ts, ne piši novi prolaz kroz dokument.
4. Iz aktivnog poglavlja izvuci ono što motoru treba za okidače: ulogu poglavlja iz left/chapter-help.ts, prisutnost citata, prisutnost tablica i slika, prisutnost popisa literature. Samo činjenice, bez tumačenja.
5. Tekst šalji motoru samo u opsegu koji Faza 2 traži. Ako motor radi na naslovima i prvim rečenicama, ne šalji cijeli rad. Manji ulaz znači brži Worker i manje memorije na mobitelu.
6. Funkcija ne smije mijenjati ulazni JSON. Provjeri to testom koji zamrzne ulaz i uspoređuje ga prije i poslije poziva.
7. Prazan dokument, dokument bez naslova i dokument s jednim poglavljem moraju dati valjan CopilotInput, ne iznimku.
8. Adapter ne zna ništa o područjima ni pravilima. On samo opisuje rad. Tumačenje je posao motora.

Test:

- Jedinice: ogledni rad, prazan rad, rad bez naslova, rad s dubokom strukturom naslova, rad s citatima i bez citata.
- Test nemutiranja: ulaz zamrznut, izlaz ispravan, ulaz nepromijenjen.
- Test sidara: svako poglavlje u izlazu ima sidro koje akcija jump kasnije može pronaći u dokumentu.
- Test učinka: adapter na radu od 15000 riječi završava bez vidljivog zastoja, mjereno u testu s gornjom granicom.

Gotovo kad: from-editor.ts pretvara TipTap JSON u CopilotInput bez mutiranja dokumenta, svi testovi prolaze i nijedna postojeća funkcija editora nije promijenjena.

### COP-4.2 Asinkroni hook useCopilot nad Web Workerom

Što: hook koji šalje CopilotInput motoru u Web Workeru, čeka da student prestane tipkati i odbacuje zastarjele odgovore.

Gdje: packages/app/src/host/editor/copilot/use-copilot.ts, Worker u copilot/copilot-worker.ts, test use-copilot.test.ts.

Kako, korak po korak:

1. Hook prima dokument, aktivno poglavlje i ručni odabir područja iz COP-4.3. Vraća stanje: učitavanje, izlaz motora, pogreška ili isključeno.
2. Debounce 400 do 600 ms nakon zadnje izmjene. Točna vrijednost je jedna konstanta na vrhu datoteke, da se kasnije mjeri i mijenja na jednom mjestu.
3. Svaki zahtjev dobiva rastući requestId. Odgovor se prihvaća samo ako je requestId jednak zadnjem poslanom. Stariji odgovor se tiho odbacuje, bez treperenja sučelja.
4. Dok student tipka, kartice se ne mijenjaju. Nova izmjena ponovno pokreće debounce, ne šalje zahtjev odmah.
5. Worker se stvara jednom po otvaranju editora i gasi pri zatvaranju. Ako Worker ne može nastati, na primjer u starom pregledniku, hook vraća stanje isključeno i editor radi kao prije.
6. Pogreška u Workeru ne smije srušiti editor. Hook je hvata, bilježi je lokalno u konzolu i vraća stanje pogreške koje panel prikazuje kao tiho odsustvo kartica, bez alarma studentu.
7. Promjena ručnog odabira područja šalje novi zahtjev odmah, bez debouncea, jer je to svjesna radnja studenta i odgovor mora biti trenutan.
8. Hook ne sprema ništa i ne zove mrežu. Ulaz ide u Worker, izlaz se vraća u hook, to je cijeli tok.

Test:

- Jedinice s lažnim Workerom: debounce šalje jedan zahtjev nakon više brzih izmjena.
- Test zastarjelog odgovora: dva zahtjeva, odgovori stižu obrnutim redom, prikazuje se samo noviji.
- Test ručnog odabira: promjena područja šalje zahtjev bez čekanja debouncea.
- Test pogreške: Worker baca iznimku, hook vraća pogrešku, editor i dalje prima tipkanje.
- Test gašenja: zatvaranje editora gasi Worker i ne ostavlja slušače.

Gotovo kad: tipkanje nikad ne čeka motor, zastarjeli odgovori se odbacuju preko requestId i nijedan test postojećeg editora ne pada.

### COP-4.3 Lokalna pohrana odabira i prigušenih pravila

Što: spremanje ručnog odabira područja i popisa prigušenih pravila u IndexedDB, po radu, samo na uređaju.

Gdje: packages/app/src/host/editor/copilot/copilot-store.ts, test copilot-store.test.ts.

Kako, korak po korak:

1. Zapis po workId sadrži override, to jest ručno odabrano područje, polje i metodologiju, te mutedRuleIds, popis prigušenih pravila.
2. Zapis sadrži i verziju oblika zapisa, da se buduća promjena oblika može pročitati bez rušenja starih zapisa.
3. Čitanje pri otvaranju rada: ako zapisa nema, vraća se prazan odabir i prazan popis. Ako je zapis oštećen, vraća se prazan i zapis se prepisuje, bez poruke studentu.
4. Pisanje je asinkrono i ne blokira tipkanje ni spremanje rada. Neuspjelo pisanje, na primjer pun disk, ne smije spriječiti pisanje rada.
5. Reset jednim klikom briše zapis za taj workId i vraća automatsko prepoznavanje i sva pravila.
6. Nula mrežnih poziva. Ništa od ovoga ne ide na poslužitelj, ne ulazi u evidenciju nastanka rada i mentor to ne vidi.
7. Brisanje rada u aplikaciji mora obrisati i njegov Copilot zapis, ako takav tok već postoji. Ako ne postoji, zabilježi to kao poznatu granicu u kodu i u ovom planu, ne izmišljaj novi tok brisanja.
8. Pohrana ne sadrži tekst rada. Samo odabir i oznake pravila.

Test:

- Jedinice: zapis i čitanje, reset, oštećen zapis, nepoznata verzija oblika.
- Test odvojenosti: dva workId zapisa ne miješaju se.
- Test mreže: tijekom čitanja, pisanja i reseta nema mrežnih poziva, provjereno brojačem u testu.
- DOM test: ručni odabir ostaje nakon ponovnog učitavanja stranice.

Gotovo kad: override i mutedRuleIds spremaju se po workId isključivo lokalno, reset radi jednim klikom i test dokazuje 0 mrežnih poziva.

### COP-4.4 Kartica Smjernice za temu u postojećem panelu

Što: vidljivi dio. Kartica u postojećem panelu pomoći koja prikazuje područje, aktivne smjernice i objašnjenje svake kartice.

Gdje: nadogradnja assist/ChapterHelp.tsx i assist/AssistCards.tsx, ili nova komponenta copilot/CopilotPanel.tsx koju ChapterHelp montira. Odluka se donosi na početku zadatka i zapisuje u PR: prednost ima nova komponenta u mapi copilot, jer ChapterHelp tada raste za jedan redak, a cijela logika prikaza ostaje na jednom mjestu.

Kako, korak po korak:

1. Panel čita stanje iz useCopilot i odabir iz copilot-store. Sam ne računa ništa.
2. Na vrhu kartice stoji oznaka područja, na primjer Društvene znanosti, Ekonomija, i gumb za promjenu koji otvara COP-4.5.
3. Ispod oznake najviše 3 aktivne kartice, redom kako ih je motor poredao. Motor određuje redoslijed, panel ga ne mijenja.
4. Ako kartica ima više od 3, ispod stoji gumb Prikaži sve (N) koji otvara cijeli popis u istom panelu, bez novog ekrana. Gumb Prikaži manje vraća na 3.
5. Svaka kartica ima naslov, kratku smjernicu i poveznicu Zašto ovo vidim.
6. Klik na Zašto ovo vidim otkriva, na istoj kartici i bez modala: whyHr, to jest točan okidač na poglavlju, zatim ruleId i ruleVersion, packId i packVersion te prvih 8 znakova rulesetHash.
7. Tekstovi su na hrvatskom, u datoteci poruka po uzoru na assist/messages.hr.ts, ne rasuti po komponenti.
8. Kad nema kartica, kartica Smjernice za temu se ne prikazuje. Nema praznog okvira i nema poruke da je sve u redu, jer bi to bila ocjena.
9. Kad je Copilot isključen ili u pogrešci, panel izgleda identično kao prije Faze 4.
10. Prigušene kartice se ne prikazuju među aktivnima. Na dnu panela stoji tiha poveznica Prigušeno u ovom radu (N) koja otvara popis s gumbom Vrati uz svaku.

Test:

- DOM testovi: 0 kartica ne prikazuje panel, 2 kartice prikazuju obje, 7 kartica prikazuje 3 i gumb Prikaži sve (7).
- DOM test objašnjenja: klik na Zašto ovo vidim prikazuje whyHr, ruleId, ruleVersion, packId, packVersion i 8 znakova hasha.
- DOM test prigušenih: prigušena kartica nestaje iz aktivnih i pojavljuje se na popisu prigušenih s gumbom Vrati.
- Test zabranjenih pojmova: svi tekstovi kartice prolaze provjeru Rječnika sučelja iz Faze 1.
- E2E: student otvara rad, vidi karticu, otvara objašnjenje, zatvara ga i nastavlja pisati bez gubitka fokusa u tekstu.

Gotovo kad: panel prikazuje oznaku područja, 1 do 3 aktivne kartice, Prikaži sve (N) i Zašto ovo vidim s punim objašnjenjem, a bez prijedloga editor izgleda kao prije.

### COP-4.5 Ručni odabir i potvrda područja i metodologije

Što: izbor područja kad motor nije siguran i potvrda kad je rad interdisciplinaran.

Gdje: packages/app/src/host/editor/copilot/AreaPicker.tsx, test AreaPicker.dom.test.ts.

Kako, korak po korak:

1. Kad je detectionStatus jednak uncertain, panel prikazuje nenametljivu poruku da područje nije sigurno prepoznato i gumb Odaberi područje. Bez alarma, bez crvene boje, bez blokiranja pisanja.
2. Gumb otvara izbor: 8 područja po NN 3/2024, a unutar odabranog područja 6 pilot-polja gdje pripadaju, plus mogućnost ostanka na razini područja bez užeg polja.
3. Uz područje student može odabrati i metodologiju, ako je Faza 2 definira kao ulaz. Ako metodologija nije ulaz motora, ovaj korak se preskače i to se zapisuje u PR.
4. Kad je detectionStatus jednak interdisciplinary, panel prikazuje oba prepoznata područja i nudi potvrdu jednog, drugog ili oba. Potvrda oba znači da motor prima oba paketa, kako Faza 2 definira.
5. Odabir se sprema kroz COP-4.3, šalje motoru odmah kroz COP-4.2 i kartice se mijenjaju bez ponovnog učitavanja.
6. Ručni odabir vrijedi dok ga student ne promijeni ili ne resetira. Automatsko prepoznavanje ga ne prepisuje, čak ni kad naslov rada postane jasniji.
7. Na oznaci područja u panelu mora se vidjeti je li odabir ručni ili automatski, jednom riječju, na primjer ručno odabrano. Student mora znati tko je odlučio.
8. Izbor se zatvara tipkom Esc i klikom izvan, a fokus se vraća na gumb koji ga je otvorio.

Test:

- DOM test: uncertain prikazuje poruku i gumb, sigurno stanje ih ne prikazuje.
- DOM test: ručni odabir mijenja prikazane kartice odmah.
- DOM test: odabir ostaje nakon ponovnog učitavanja, preko COP-4.3.
- DOM test: interdisciplinary prikazuje oba područja i potvrda radi za jedno, drugo i oba.
- Test tipkovnice: izbor se otvara, prolazi tipkom Tab, potvrđuje tipkom Enter i zatvara tipkom Esc, fokus se vraća.

Gotovo kad: uncertain ima jasan izlaz u ručni odabir, interdisciplinary ima potvrdu oba područja i ručni odabir uvijek pobjeđuje automatsko prepoznavanje.

### COP-4.6 Akcije na kartici

Što: radnje koje karticu pretvaraju u pomoć, a ne u ukras.

Gdje: packages/app/src/host/editor/copilot/actions.ts, spajanje u CopilotPanel, test actions.test.ts.

Akcije, svaka zasebno:

1. jump: skok na poglavlje ili sidro na koje se kartica odnosi. Koristi postojeći mehanizam skoka iz assist/jump.ts. Nakon skoka fokus je u tekstu tog poglavlja, ne u panelu.
2. open_checklist: otvara metodološku listu za odabrano polje, sadržaj dolazi iz paketa pravila iz Faze 3. Lista je za čitanje i označavanje lokalno, bez slanja na poslužitelj.
3. show_structure_guide: kratke upute o strukturi za vrstu rada i polje, opet iz paketa, u istom panelu, bez novog ekrana.
4. verify_source: poveznica na pretragu izvora, otvara se u novoj kartici preglednika. Copilot ne tvrdi da izvor postoji ili ne postoji, samo vodi studenta na provjeru.
5. Priguši u ovom radu: skriva karticu, dodaje ruleId u mutedRuleIds kroz COP-4.3 i nudi Vrati na popisu prigušenih.

Kako, korak po korak:

1. Svaka kartica iz motora nosi popis akcija koje za nju vrijede. Panel prikazuje samo te akcije, ne sve akcije na svakoj kartici.
2. Akcije su gumbi s jasnim hrvatskim nazivom, ne ikone bez teksta.
3. jump na sidro koje više ne postoji, jer je student obrisao poglavlje, ne smije baciti pogrešku. Kartica tada nestaje pri sljedećem izračunu, a klik u međuvremenu ne radi ništa vidljivo.
4. Prigušivanje je trenutno i poništivo. Nema dijaloga potvrde, jer postoji Vrati.
5. Nijedna akcija ne mijenja tekst rada. jump pomiče pogled, ostale otvaraju pomoć. Pisanje ostaje studentovo.

Test:

- Jedinice: svaka akcija poziva pravi mehanizam, jump s nepostojećim sidrom ne baca iznimku.
- DOM test: klik na Priguši u ovom radu skriva karticu i dodaje je na popis prigušenih s gumbom Vrati, klik na Vrati je vraća.
- DOM test: verify_source otvara novu karticu i ne mijenja rad.
- E2E: student iz kartice skače na poglavlje, piše, vraća se u panel i kartica je ažurirana.

Gotovo kad: svih pet akcija radi, prigušivanje je poništivo i nijedna akcija ne mijenja tekst rada.

### COP-4.7 Mobitel, pristupačnost i završni testovi

Što: isti tok na uskom zaslonu, s tipkovnicom i čitačem zaslona, dokazan testovima.

Gdje: CSS moduli uz komponente iz COP-4.4 i COP-4.5, DOM i E2E testovi u mapi copilot i postojećoj E2E mapi, provjera u Institution_web_mobile ako se tamo gradi zaseban prikaz.

Kako, korak po korak:

1. Desktop 1440 px: kartica je u lijevom panelu, kao ostale kartice pomoći, bez preklapanja teksta.
2. Mobitel 390 px: sažeta traka na vrhu ili dnu editora, bez preklapanja tipkovnice. Traka prikazuje oznaku područja i broj kartica, klik otvara panel preko donjeg dijela zaslona.
3. Odabir područja na mobitelu otvara se u draweru na dnu zaslona, s velikim ciljevima za dodir, najmanje 44 px visine.
4. Dok je tipkovnica otvorena, traka ne smije pokrivati redak u kojem student piše. Provjeri na stvarnom prikazu, ne samo u testu.
5. Pristupačnost: gumbi Prikaži sve, Zašto ovo vidim i Odaberi područje imaju aria-expanded koji prati stanje.
6. Nakon zatvaranja izbora područja ili popisa kartica fokus se vraća na gumb koji ga je otvorio.
7. Čitač zaslona čita oznaku područja, naslov kartice i smjernicu redom, bez čitanja hasha naglas dok student ne otvori objašnjenje.
8. Kontrast teksta kartica prolazi istu provjeru kao ostatak editora. Blijed tekst je poznat problem staginga i ne smije se ponoviti ovdje.
9. Smanjeno kretanje: ako student ima uključeno smanjenje animacija, drawer i panel otvaraju se bez animacije.

Test:

- E2E na 1440 px: cijeli tok, od otvaranja rada do prigušivanja i vraćanja kartice.
- E2E na 390 px: isti tok, traka, drawer, odabir područja, kartice, objašnjenje.
- DOM test pristupačnosti: aria-expanded se mijenja, fokus se vraća, Esc zatvara.
- Test tipkovnice bez miša: cijeli tok prolazi samo tipkovnicom.
- Provjera na stagingu na mobitelu, rukom, prije spajanja zadnjeg PR-a faze.

Gotovo kad: tok radi na 1440 px i 390 px, tipkovnica i čitač zaslona prolaze i Daniel je vidio karticu na svom mobitelu na stagingu.

## 5. Redoslijed PR-ova

Pravilo je jedno: jedan zadatak, jedan PR, zelen CI prije spajanja, najnoviji kod ostaje.

1. PR za COP-4.1: adapter i testovi. Bez sučelja, bez učinka na studenta.
2. PR za COP-4.2: hook i Worker. Ovisi o COP-4.1, slaže se na njega ili čeka njegovo spajanje.
3. PR za COP-4.3: lokalna pohrana. Može ići usporedno s COP-4.2, jer ne dijele datoteke.
4. PR za COP-4.4: kartica u panelu. Prvi vidljivi PR, traži provjeru na stagingu i na mobitelu prije spajanja.
5. PR za COP-4.5: odabir područja. Ovisi o COP-4.3 i COP-4.4.
6. PR za COP-4.6: akcije. Ovisi o COP-4.4, prigušivanje ovisi o COP-4.3.
7. PR za COP-4.7: mobitel, pristupačnost i završni E2E. Zadnji, zatvara fazu.

Svaki PR u opisu ima: poveznicu na #3688, oznaku zadatka COP-4.x, što je napravljeno, kako je testirano i što izričito nije dirano, posebno mentorski prikaz i evidencija nastanka.

Vizualni PR-ovi, COP-4.4, COP-4.5 i COP-4.7, ne spajaju se bez Danielove provjere izgleda na mobitelu. Ostali se spajaju po uobičajenom pravilu, zelen CI i pregled kritičnih dijelova.

Ako Faze 2 i 3 kasne, PR-ovi COP-4.1 do COP-4.3 mogu se pripremiti na lažnom izlazu motora iz oglednog paketa economics.sample.json, ali se ne spajaju dok pravi motor ne uđe u main. Lažni izlaz u mainu bio bi dug koji se zaboravi.

## 6. Rizici

- Motor kasni ili mijenja ugovor. Ublažavanje: Faza 4 kreće tek na spojenim Fazama 2 i 3, adapter je jedino mjesto koje poznaje oblik dokumenta, hook jedino mjesto koje poznaje Worker.
- Kartice smetaju pisanju. Ublažavanje: najviše 3 kartice, debounce, bez promjene prikaza dok student tipka, prigušivanje jednim klikom.
- Lažno prepoznato područje daje krive smjernice. Ublažavanje: uncertain stanje s ručnim odabirom, oznaka ručno odabrano, Zašto ovo vidim na svakoj kartici.
- Učinak na slabom mobitelu. Ublažavanje: Worker, mali ulaz adaptera, debounce i mjerenje na radu od 15000 riječi.
- Curenje u mentorski prikaz. Ublažavanje: komponente žive u studentskom editoru, test koji provjerava da mentorski prikaz ne uvozi ništa iz mape copilot.
- Lokalni zapis postaje skrivena evidencija o studentu. Ublažavanje: zapis sadrži samo odabir i oznake pravila, bez teksta, bez mreže, s resetom jednim klikom.
- Zabranjeni pojmovi i ocjenjivački ton u tekstovima. Ublažavanje: tekstovi u jednoj datoteci poruka, provjera Rječnika sučelja u testu, Daniel čita tekstove prije prvog vidljivog PR-a.
- Preklapanje tipkovnice na mobitelu. Ublažavanje: traka i drawer iz COP-4.7, provjera rukom na stagingu, ne samo E2E.
- AssistCards kartice koje nitko ne montira. Poznata granica iz pregleda funkcija: dio kartica postoji, ali nije montiran. Faza 4 montira samo svoju karticu i ne popravlja tuđe nemontirane kartice u istom PR-u.

## 7. Odluke za Daniela

1. Položaj kartice: unutar ChapterHelp u lijevom panelu, kako plan predlaže, ili zaseban tab u panelu. Prijedlog: unutar ChapterHelp, jer je pomoć uz poglavlje već tamo.
2. Uključeno po zadanom ili isključeno po zadanom. Prijedlog: uključeno, ali tiho, s prigušivanjem i resetom, jer isključena funkcija ne pomaže nikome.
3. Debounce točna vrijednost unutar 400 do 600 ms. Prijedlog: 500 ms, mjeri se na stagingu.
4. verify_source cilj: opća tražilica, Hrčak, ili oboje po polju. Prijedlog: Hrčak za hrvatske radove, opća tražilica kao druga poveznica.
5. Metodologija kao dio odabira u COP-4.5, da ili ne, ovisi o ulazu motora iz Faze 2.
6. Tekstovi kartica i poruke uncertain stanja: Daniel odobrava hrvatski tekst prije PR-a COP-4.4.
7. Ostaje li odabir područja zauvijek samo lokalno, ili u Fazi 5 ide na poslužitelj uz privolu studenta. Za Fazu 4 ostaje lokalno, odluka je za kasnije.

## 8. Završna provjera faze

Faza 4 je gotova tek kad sve ovo vrijedi odjednom, na stagingu, ne samo u testovima:

- Student otvara rad i vidi oznaku područja i najviše 3 kartice, bez čekanja i bez zastoja tipkanja.
- Zašto ovo vidim na svakoj kartici prikazuje whyHr, ruleId, ruleVersion, packId, packVersion i prvih 8 znakova rulesetHash.
- Uncertain rad nudi ručni odabir, interdisciplinarni rad nudi potvrdu oba područja, odabir ostaje nakon ponovnog učitavanja.
- Prigušena kartica nestaje, stoji na popisu prigušenih i vraća se gumbom Vrati. Reset vraća sve.
- Akcije jump, open_checklist, show_structure_guide i verify_source rade i nijedna ne mijenja tekst rada.
- Tok radi na 1440 px i 390 px, tipkovnicom i čitačem zaslona, Daniel je vidio na svom mobitelu.
- Bez prijedloga ili s isključenim Copilotom editor izgleda i radi identično kao prije faze: tabovi, Pregled, Sitnice, spremanje i reprodukcija.
- Mentorski prikaz ne pokazuje ništa od Copilota i evidencija nastanka rada nema novih zapisa od Faze 4.
- Mrežni promet tijekom rada Copilota je nula poziva radi smjernica, provjereno u pregledniku.
- Svi PR-ovi faze spojeni su zelenim CI, svaki vezan na #3688 i svoj COP-4.x zadatak.

Tek tada Faza 4 prelazi u dovršene i otvara se Faza 5.

## Dodatak 2026-12-28, mentor i sinkronizacija odabira

Dvije odluke čekaju Daniela i ne upisuju se kao donesene. Prvo, vidi li mentor neutralnu oznaku odabranog područja rada, bez smjernica, bodova i prigušenih pravila. Prijedlog: u Fazi 4 ne vidi ništa, oznaka tek u Fazi 5 uz DPIA provjeru. Drugo, sinkronizira li se ručni odabir područja i prigušena pravila uz rad na poslužitelj, da student na drugom uređaju ne gubi odabir. Prijedlog: Faza 4 samo lokalno u IndexedDB, sinkronizacija kao zaseban zadatak Faze 5 uz privolu i bez teksta rada. Dok Daniel ne odluči, sučelje se gradi tako da obje odluke stanu bez promjene ugovora jezgre.

## Dodatak 2026-12-28, zadaci iz audita rupa, dio B

Zadaci iz audita rupa od 2026-12-28, dio B, upisani 2026-12-28 uz Danielovo odobrenje. Izvor: copilot-rupe-audit-2026-12-28.md, rupe R-04, R-05, R-08, R-11, R-12, R-13, R-19, R-28 i R-29. Redoslijed zatvaranja iz audita: prije pilota idu R-04, R-05, R-08 i R-19. Oznaka za mentora i sinkronizacija odabira ostaju Danielove odluke iz dodatka ove faze i ne upisuju se kao donesene.

### COP-4.8 Pravna odgovornost za savjet, ograda u kartici i uvjetima (R-04)

Faza: 4. Važnost: visoka. Izvor: audit rupa R-04.

Opis: Nijedna faza ne kaže što ako student slijedi smjernicu i rad mu bude odbijen, ili smjernica proturječi uputi mentora. U karticu i u uvjete ulazi tekst ograde da su upute fakulteta i mentora iznad Copilota. Pravna provjera teksta prije pilota. Oznaka za mentora i dalje je Danielova odluka iz dodatka ove faze, ovaj zadatak je ne uvodi. Prije pilota.

Vlasnik: izvođač Faze 4, tekst pravno provjeren i odobren od Daniela.

Kriterij gotovosti: Kartica i uvjeti nose ogradu, pravna provjera zapisana prije pilota, student vidi ogradu bez otvaranja postavki.

### COP-4.9 Testiranje s pravim studentima (R-05)

Faza: 4. Važnost: visoka. Izvor: audit rupa R-05.

Opis: Faza 2 ima 30 izmišljenih radova, Faza 4 E2E testove, a testa s pravim studentima nema, ni broja, ni privole, ni kriterija prolaza. Izmisljeni radovi ne pokazuju buku ni razumijevanje kartica. Radi se pilot test s najmanje 10 studenata iz 3 polja, mjeri se razumijevanje kartica i prigušivanje, uz privolu i GDPR osnovu. Prije pilota.

Vlasnik: Daniel odobrava test i privolu, provodi izvođač Faze 4.

Kriterij gotovosti: Najmanje 10 studenata iz 3 polja prošlo je test uz zapisanu privolu, rezultati razumijevanja i prigušivanja zapisani su s kriterijem prolaza, nalazi su zadaci ili prihvaćen dug.

### COP-4.10 Što ako student ignorira sve, gašenje po radu (R-08)

Faza: 4. Važnost: visoka. Izvor: audit rupa R-08.

Opis: Plan ima prigušivanje i najviše 3 kartice, ali nema odgovora na potpuno ignoriranje ni na isključivanje cijelog Copilota. Ako se ne može ugasiti, studenti ga mrze, ako se ugasi zauvijek, fakultet pita zašto plaća. Uvodi se gašenje po radu jednim klikom, tiho podsjećanje samo pred predaju, bez kažnjavanja i bez dojave mentoru. Prije pilota.

Vlasnik: izvođač Faze 4.

Kriterij gotovosti: Student jednim klikom gasi Copilot za rad, podsjećanje se javlja samo pred predaju, mentor ništa ne vidi, test pokriva gašenje i ponovno uključenje.

### COP-4.11 Grupni rad (R-11)

Faza: 4. Važnost: srednja. Izvor: audit rupa R-11.

Opis: Nijedna faza ne kaže čiji je odabir područja i prigušivanje u grupnom radu. Odabir područja i metodologije je po radu, prigušivanje je po studentu, bez postotka doprinosa.

Vlasnik: izvođač Faze 4.

Kriterij gotovosti: U grupnom radu odabir vrijedi za rad, prigušenje jednog studenta ne gasi kartice drugom, nigdje se ne računa postotak doprinosa, dokazano testom.

### COP-4.12 Pristupačnost izvan osnova (R-12)

Faza: 4. Važnost: srednja. Izvor: audit rupa R-12.

Opis: COP-4.7 ima aria-expanded i fokus, ali nema čitača zaslona na hrvatskom, kontrasta kartica ni smanjenog kretanja. Prije pilota radi se provjera s čitačem zaslona, kontrastom kartica i postavkom smanjenog kretanja.

Vlasnik: izvođač Faze 4.

Kriterij gotovosti: Kartica prolazi provjeru čitačem zaslona na hrvatskom, kontrast prolazi mjerenje, smanjeno kretanje gasi animacije kartice, nalazi zapisani.

### COP-4.13 Offline i slaba mreža, pad workera ili IndexedDB (R-13)

Faza: 4. Važnost: srednja. Izvor: audit rupa R-13.

Opis: Faza 5 ima rad bez mreze za pakete, Faza 4 ne kaže ponašanje kad worker ili IndexedDB ne radi. Copilot se tada tiho gasi bez greške studentu i bez utjecaja na editor i spremanje.

Vlasnik: izvođač Faze 4.

Kriterij gotovosti: Test s ugašenim IndexedDB i test s padom workera: editor radi kao bez Copilota, student ne vidi grešku, spremanje nije dirano.

### COP-4.14 GDPR i DPIA za lokalnu pohranu (R-19)

Faza: 4. Važnost: srednja. Izvor: audit rupa R-19.

Opis: Faza 5 spominje DPIA za server, a lokalni IndexedDB i sinkronizacija odabira nemaju pravnu osnovu ni rok brisanja. Radi se zapis obrade za lokalnu pohranu i brisanje odabira s brisanjem rada. Sinkronizacija odabira na poslužitelj i dalje je Danielova odluka iz dodatka ove faze i bez nje se ne gradi. Prije pilota.

Vlasnik: izvođač Faze 4, zapis obrade pravno provjeren.

Kriterij gotovosti: Zapis obrade postoji za lokalnu pohranu, brisanje rada briše odabir i prigušena pravila, test brisanja prolazi, sinkronizacija nije izgradena bez Danielove odluke.

### COP-4.15 Izvoz i ispis smjernica (R-28)

Faza: 4. Važnost: niska. Izvor: audit rupa R-28.

Opis: Student ne može izvesti popis smjernica za konzultacije. Uvodi se kopiranje popisa smjernica u tekst, bez slanja mentoru iz aplikacije.

Vlasnik: izvođač Faze 4.

Kriterij gotovosti: Kopirani tekst sadrži vidljive smjernice bez bodova i bez prigušenih pravila, radi na mobitelu i desktopu.

### COP-4.16 Tamna tema i veličina slova (R-29)

Faza: 4. Važnost: niska. Izvor: audit rupa R-29.

Opis: COP-4.7 ne spominje temu editora. Kartica prati temu editora, tamnu i svijetlu, i velicinu slova editora.

Vlasnik: izvođač Faze 4.

Kriterij gotovosti: Kartica u tamnoj i svijetloj temi i na većoj velicini slova ostaje čitljiva, kontrast iz COP-4.12 i dalje prolazi.
