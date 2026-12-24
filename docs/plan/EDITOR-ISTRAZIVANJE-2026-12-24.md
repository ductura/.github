# Editor, detaljno istraživanje, 24.12.2026.

Posebno za studenta, za nastavnika i za pisanje. Na isti način kao logovi i replay: prvo što postoji u kodu i što je napravljeno, pa tržište, pa jedinstvene funkcije Ducture, pa faze.

## Kako čitati

- Za odluku danas: sažetak i faza 0.
- Za gradnju: dijelovi student, nastavnik, pisanje, svaki s uvjetom gotovo.
- Za prodaju: usporedba s Clarityjem i Google Docsom, bez tvrdnje da je sve gotovo.

Granice: bez postotka AI i bez presude, student vidi isto što i nastavnik, AAI@EduHr nije odobren ni gotov, mock nije aplikacija, kod u repou nije dokaz da radi na stagingu.

## 1. Što već postoji u kodu i što je napravljeno

Izvor: pregled implementacije 23.12.2026., 80 stavki, student editor 30 posto, nastavnik 33 posto, verzije i dokaz 50 posto, Lekta 21 posto, predaja 21 posto, pristupačnost 33 posto, mobilno 25 posto. Staging provjera 23.12. navečer i ranije provjere 13. i 18.12.

Radi ili djelomično radi:
- Osnovni editor, autosave i spremanje na poslužitelj, pisanje radi.
- Vremenska crta verzija i reprodukcija 7.2, najjače područje.
- Usidreni komentar mentora radi, opći komentar tiho pada, panel komentara zastario.
- Odjava radi.
- Kolegiji, zadaci, pregled predaja i poruke u demo toku.
- Predaja u 3 koraka postoji, ali bez blokade ispod minimuma, 14 od 1500 riječi prošlo bez upozorenja.
- Lekta integrirana kao paket: pravopis hr-dict u pregledniku, provjere dokumenta, naslovnice, citiranje i bibliografija u kodu.
- AI razine 0 do 3 u poslužiteljskom kodu i deklaracija, provođenje u sučelju neprovjereno.
- Grupni rad u kodu: timovi 2 do 6, zajednički dokument, autor izmjene, kartica doprinosa nije spojena na podatke, nema živog istodobnog uređivanja s kursorima.
- LaTeX, tablice, graf iz tablice, slike crteža, uvoz i izvoz DOCX PDF LaTeX u kodu s granicama, neprovjereno na pravim radovima.

Ne radi ili nije napravljeno:
- Citiranje u pravom toku: citat se umetne i bibliografija složi, pa sinkronizacija stane, izvor nestane nakon učitavanja, greška ostaje. To je prvi popravak.
- Blokada predaje ispod minimuma na poslužitelju.
- Rubrika prazna na stagingu, nema kriterija, ocjenjivanje neprovjereno do kraja.
- Prijava nestabilna, demo profesor vodi na studenta, demo nastavnica bez kolegija.
- Kontrast, crne kartice nastavnika, ogledni rad crn, javne stranice 404.
- Studio 60 funkcija editora nije napravljen.
- Identičan student editor iz prototipa čeka ZIP ili popravak PR #191, dist nedostaje. Ne zamjenjivati prototipima koje je Daniel odbacio.
- Dnevnik pristupa nedostupan studentu.
- Veza AAI računa prema fakultetu nedostaje, profil se bira u sučelju.
- Mobilni klijent arhiviran, responzivni web neprovjeren na 390 768 1440.
- Vizualna formula i crtež povlačenjem samo plan, CAD uređivanje nema.

Samo plan: rad na listu i 87 funkcija ED-POB-76 do 162, popunjavanje prema fakultetu FAK-20 do 24, sažetak na dva jezika, Lekta popravci u editoru ED-POB-163 do 181, Nastava uživo, tihi znak velikog bloka, rubrika tijekom pisanja.

Zaključak: temelj editora postoji, ali pravi tok studenta puca na citiranju, predaji i rubrici. Novi editor se ne gradi od nule, popravlja se tok i dodaje prikaz u stilu logova.

## 2. Tržište, što drugi imaju

### Turnitin Clarity
Prostor pisanja u LMS-u, upute uz rad, autosave, tablice i slike, pravopis, gramatika i provjera citata ako nastavnik uključi, stilovi APA MLA Harvard Chicago, AI chat ako je uključen i vidljiv nastavniku, PDF preuzimanje, predaja i ponovna predaja prije roka. Izvještaj pisanja nakon roka: timeline, znakovi, AI chat, sličnost i AI izvještaj po licenci. Bilježi odlazak na drugu karticu, ne rad na njoj, nije nadzor cijelog ekrana. Slabost za Hrvatsku: gramatika i citati na engleskom, nema hrvatskih profila fakulteta, nema Lekta pravopisa, postotak i znak kao sumnja.

### Cadmus i alati procesa
Kontrolirano pisanje, trag procesa, zalijepljeni dio, rubrike, usmena provjera. Draftback i Process Feedback daju replay u Google Docsu. Zajedničko: replay sam više nije razlika.

### Google Docs i Word
Student ih već zna: autosave, komentari usidreni u tekst, prijedlozi i tracked changes s autorom, povijest verzija, outline iz naslova, citati i bibliografija, fusnote, prečaci tipkovnice, glasovno tipkanje, suradnja uživo s kursorima. Ductura ne smije biti lošija u osnovnom pisanju, inače student bježi u Docs i lijepi gotovo.

### Motori editora
Tiptap na ProseMirroru, MIT jezgra, komentari povijest DOCX i AI u plaćenim planovima. Lexical, MIT, React, bez plaćenog sloja, još 0.x. ProseMirror izravno, najviše kontrole, strmije učenje. Editora MIT s gotovim sučeljem, mlad paket, plan ostaje spremljen po Danielovoj odluci, ne ovisiti o njemu. TinyMCE i CKEditor padaju na licenci i trošku učitavanja. Ranija usporedba od 1569 redaka zaključila je: zadržati Ducturin editor i ogledni rad, Tiptap prvi kandidat ako se motor mijenja.

## 3. Editor za studenta

Cilj: student piše bez straha, vidi pravila kolegija i svog fakulteta, i zna što nastavnik vidi.

Osnovno, mora raditi bez greške:
1. Otvori zadatak, upute i rubrika uz rad, rok i minimum riječi vidljivi.
2. Naslovnica i struktura popunjeni prema fakultetu iz AAI računa, bez ručnog biranja profila.
3. Pisanje, autosave s jasnim stanjem spremljeno, offline poruka i oporavak bez gubitka.
4. Naslovi, outline, navigacija poglavljima, broj riječi po poglavlju i ukupno.
5. Citiranje jednim klikom, izvor ostaje u bibliografiji nakon učitavanja, stil fakulteta, provjera izmišljenog citata.
6. Lekta pravopis u pregledniku, dijakritike u stranim imenima uz padež, popravak označen prije slanja na poslužitelj.
7. Tablice, formule vizualno s LaTeX-om iza, crtež povlačenjem verzioniran, slike s natpisom i izvorom.
8. Komentari mentora usidreni, odgovor revizijom, zatvaranje komentara.
9. Verzije i replay vlastitog rada, povratak na stariju verziju kao nova verzija, ne brisanje povijesti.
10. Deklaracija AI po razini kolegija, po odlomku gdje treba, vidljiva prije predaje.
11. Provjera prije predaje: minimum, citati, deklaracija, komentari, zaključan log.
12. Predaja blokirana ispod minimuma s jasnim razlogom, potvrda predaje s otiskom.
13. Mobilno identično na svim širinama, velike mete za prst, malo scrolla, kartice.
14. Pristupačnost: kontrast, tipkovnica, čitač zaslona, veća slova, smanjeno kretanje, diktiranje i čitač ekrana nisu znak.

Jedinstveno za studenta:
- Što nastavnik vidi, isti prikaz procesa, bez skrivenih znakova.
- Što se ne bilježi, druge kartice, ekran, kamera, svako slovo, na licu mjesta.
- Objašnjenje znaka uz veliki blok, do 500 znakova, prije razgovora.
- Pitanja za usmenu obranu iz vlastitog procesa, unaprijed.
- Priprema za obranu iz verzija, popis za označavanje.
- Refleksija studenta uz predaju, što je mijenjao nakon komentara.
- Vlastita referenca pisanja umjesto populacije, pauze i naleti nisu znak bez mjerenja.

## 4. Editor za nastavnika

Cilj: nastavnik u 30 sekundi vidi priču, u 2 minute znakove, u 10 minuta cijeli proces, bez rangiranja studenata.

1. Red pregleda predaja bez rangiranja, po roku i kolegiju.
2. Sažetak nastanka, timeline sesija, replay, događaji s filterima, kao u planu logova.
3. Komentar usidren, prijedlog izmjene koji student prihvaća ili odbija, nit komentara do zatvaranja.
4. Rubrika uz rad tijekom ocjenjivanja, kriteriji vidljivi studentu od početka, ocjena spremljena i vidljiva.
5. Znak za razgovor s najviše četiri specifična razloga istinita prema logu, validacija signala prije nastavnika, proračun lažnih znakova pauzira pravilo.
6. Studentovo objašnjenje uz znak, zatvaranje u dvije faze, prvo pogreška sustava.
7. Pitanja za razgovor i usmenu obranu iz procesa, mjerač 8 do 12 minuta.
8. Grupni doprinos po autoru bez postotka i ranga, kartica spojena na podatke.
9. Nastava uživo: rad studenata u aplikaciji, ne cijeli ekran, pomoć u trenutku.
10. Izvoz evidencije uz dodatnu potvrdu, log pristupa vidljiv studentu.
11. Slijepo ocjenjivanje, moderacija, žalba i vršnjačko recenziranje kao kasnija faza.
12. AI razina kolegija postavka nastavnika po pravilima fakulteta, deklaracija vidljiva, limit razine 3.

Jedinstveno za nastavnika:
- Redoslijed otkrivanja: trenutak prije objašnjenja i podudaranja, VAR prag, činjenica se ističe, tumačenje nikad.
- Nedovoljno evidencije kao treće stanje, sustav se suzdržava.
- Matrica konkurentnih objašnjenja znaka.
- Playlist trenutaka za mentora, isječak s kontekstom prije i poslije.
- Anonimni agregat za fakultet bez prediktivnog označavanja studenta.

## 5. Editor za pisanje

Cilj: pisanje je posao, editor pomaže misliti, ne samo tipkati.

1. Kostur rada iz zadatka i rubrike, poglavlja s ciljem riječi.
2. Bilješke i izvori uz rad, izvor s datumom dodavanja i namjerom citata.
3. Plan sesije, namjera prije pisanja, odstupanje bez kazne.
4. Zapao sam: pitanja za razmišljanje, ne gotov tekst, po razini AI kolegija.
5. Revizija: površinska i značenjska, prije i poslije komentara, usporedba verzija.
6. Stil i jasnoća kroz Lektu, bez pisanja sadržaja za studenta na razinama 0 do 2.
7. Tehničko pisanje: formula, crtež, tablica, graf iz tablice, kod s testom, svaka promjena verzionirana.
8. Grupno pisanje: zajednički dokument, autor svake izmjene, grane i spajanje, uloge kasnije.
9. Uvoz postojećeg rada s evidencijom uvoza, granica uvezenog dijela vidljiva, ne znak protiv studenta.
10. Izvoz DOCX PDF LaTeX vjeran oglednom radu, provjeren na pravim radovima.
11. Prečaci tipkovnice kao Docs i Word, markdown prečaci, lijepljenje bez formatiranja, pronađi i zamijeni oprezno izvan citata.
12. Performanse na dugom radu, tisuće događaja, učitavanje bez praznog bljeska.

Jedinstveno za pisanje:
- Klik na rečenicu skače na trenutak nastajanja.
- Podrijetlo odlomka po segmentu kod deklarirane AI pomoći, boja bez postotka, oznaka revidirano.
- Citati kroz vrijeme s provjerom u trenutku dodavanja, status izvora nakon citiranja.
- Samohodni film nastanka u 3 minute za prezentaciju, ogledni podaci označeni.

## 6. Faze i kada

Faza 0, odmah: pravi tok bez greške na stagingu. Citiranje sinkronizacija, blokada predaje, stabilna prijava i demo nastavnik s kolegijima, rubrika s kriterijima, opći komentar, log pristupa, kontrast. Uvjet gotovo: prijava, pisanje, citat, komentar, predaja, ocjena, odjava bez greške na mobitelu i računalu.

Faza 1, siječanj 2027.: student jezgra. Ogledni rad identičan svugdje, upute i rubrika uz rad, outline, broj riječi, offline oporavak, provjera prije predaje, potvrda s otiskom.

Faza 2, siječanj do veljače: nastavnik jezgra. Sažetak, timeline, replay, komentari do zatvaranja, rubrika ocjenjivanja, red pregleda bez rangiranja.

Faza 3, veljača do ožujka: pisanje. Kostur, bilješke i izvori, zapao sam, revizija, tehnički elementi, izvoz provjeren.

Faza 4, ožujak do travnja: znak i pravila. Validacija signala, proračun lažnih znakova, objašnjenje studenta, dvofazno zatvaranje, AI razine u sučelju.

Faza 5, travanj do svibnja: pilot jezgra. Oblik prvog fakulteta, grupni doprinos spojen, Nastava uživo osnovna, pristupačnost provjerena, test s pravim profesorima i studentima.

Faza 6, pilot i nakon plaćenog pilota: živo istodobno uređivanje, slijepo ocjenjivanje, moderacija, žalba, mobilni klijent, proširenja po fakultetima.

Svaka faza: testovi, bez lažnih pozitivnih na poštenim radovima, mjerenje praga u pilotu, ne prije.

## 7. Odluke za Daniela

1. Motor editora: zadržati sadašnji ili Tiptap, odluka tek nakon faze 0 mjerenja.
2. Studio 60 funkcija: koje ulaze u pilot jezgru, ostale kasnije.
3. Faze rada izvedene ili student bira.
4. Rok zadržavanja loga i oblik izvoza.
5. Prag velikog bloka, mjerenjem u pilotu.

Poštena granica: istraživanje pokriva editor, studenta, nastavnika i pisanje iz postojećih dokumenata, staging provjera i javnih izvora o Clarityju, Docsu i motorima. Nije svježa provjera koda ni staginga danas, to je faza 0.

---

## Krugovi detaljnog istraživanja, 24.12.2026. nastavak

Način kao kod logova: svaki krug jedna tema, što tržište ima, što Ductura već ima, što nedostaje, što je jedinstveno. Jedinstvene funkcije numerirane su na kraju krugova, ukupno 60. Poštena granica: jedinstveno znači da kombinacija nije nađena u pregledanim izvorima, nije pravni dokaz novosti.

### Krug 1, editor za studenta, tok od zadatka do predaje

Tržište: Clarity drži upute uz rad, autosave najmanje svakih 5 sekundi, tablice i slike, PDF prije predaje, ponovnu predaju prije roka, gramatiku i citate samo na engleskom, bez offline načina, editor se zamrzne bez mreže. Cadmus ima pet dijelova student okruženja: upute, bilješke, rad, reference, priručnik, autosave, offline rad, reference formatirane po stilu zadatka, pregled prije predaje uz broj riječi i stanje spremanja.

Ductura već ima: osnovni editor i autosave na poslužitelj, kolegije i zadatke, predaju u 3 koraka, verzije i replay, usidreni komentar. Nema: blokadu predaje, provjeru prije predaje kao popis, offline oporavak provjeren, upute i rubriku uz rad dokazano na stagingu, naslovnicu iz AAI fakulteta.

Zaključak kruga: student tok mora biti jedan neprekinut put bez izlaska u Docs. Svaki izlazak u Docs i lijepljenje gotovog slabi dokaz nastanka i stvara znak koji nije studentova krivnja nego posljedica lošeg editora. Zato je kvaliteta osnovnog pisanja uvjet poštenog znaka.

Student funkcije po prioritetu:
1. Zadatak, upute, rubrika, rok, minimum i AI razina na jednom ekranu uz rad, bez traženja po kolegiju.
2. Stanje spremanja ljudskim jezikom: spremljeno, sprema se, offline, spremljeno lokalno, sinkronizirano, s vremenom.
3. Offline pisanje s lokalnim spremanjem i sinkronizacijom, bez zamrzavanja editora.
4. Broj riječi ukupno i po poglavlju, cilj po poglavlju iz kostura, bez crvenog alarma do predaje.
5. Outline iz naslova, skok na poglavlje, preimenovanje poglavlja u outlineu mijenja naslov.
6. Provjera prije predaje kao popis koji student prolazi: minimum, citati, bibliografija, deklaracija, komentari mentora, naslovnica, zaključan log.
7. Predaja blokirana ispod minimuma na poslužitelju, razlog rečenicom, ne kodom greške.
8. Potvrda predaje s otiskom, vremenom, brojem riječi i verzijom pravila kolegija.
9. Ponovna predaja prije roka kao nova verzija predaje, stara ostaje vidljiva, ocjena se veže uz zadnju.
10. Povratak na stariju verziju kao nova verzija, povijest se ne briše.

### Krug 2, editor za nastavnika, povratna informacija i ocjenjivanje

Tržište: Clarity nastavniku daje Writing Report tek nakon roka, timeline, znakove, AI chat, sličnost i AI izvještaj po licenci, prosjek razreda kad predaju najmanje tri studenta. Cadmus draft checkpointi: nacrt, povratna informacija, pa final, grupni rad s transparentnim doprinosom. Istraživanje povratne informacije: rubrika i anotirani primjer mogu dati napredak usporediv s komentarima nastavnika, rubrika prije zadatka potiče samoprocjenu, komentirati sve je štetno, prvo više razine argument, struktura, dokazi, pa jezik i forma.

Ductura već ima: pregled predaja, usidreni komentar, verzije. Nema: rubriku s kriterijima na stagingu, ocjenu dokazanu do kraja, prijedlog izmjene, red pregleda, draft checkpoint, grupnu karticu spojenu.

Nastavnik funkcije po prioritetu:
1. Rubrika vidljiva studentu od prvog dana, ista rubrika nastavniku pri ocjenjivanju, kriterij povezan s odlomkom.
2. Anotirani ogledni rad uz rubriku, student vidi što kriterij znači na tekstu.
3. Draft checkpoint: plan, dva odlomka ili cijeli nacrt, rok nacrta odvojen od finala, povratna informacija prije finala.
4. Komentar usidren, prijedlog izmjene, student prihvaća ili odbija s razlogom, nit do zatvaranja.
5. Komentari po vrsti: argument, struktura, dokaz, citat, jezik, forma. Filter po vrsti, student rješava redom važnosti.
6. Banka komentara nastavnika, vlastiti česti komentari jednim klikom, bez slanja istog generičkog teksta svima bez prilagodbe.
7. Red pregleda bez rangiranja studenata, po roku, kolegiju i statusu, ne po znaku.
8. Sažetak procesa 30 sekundi, znakovi 2 minute, cijeli proces 10 minuta, kao plan logova.
9. Ocjena s dodatnom potvrdom pri promjeni, povijest ocjene vidljiva, žalba u sučelju kasnije.
10. Grupni doprinos po autoru bez postotka i ranga, CRediT uloge, tko je pisao, tko revidirao, tko citirao.

### Krug 3, editor za pisanje, mišljenje prije tipkanja

Tržište i istraživanje: AI kao kognitivna skela, sokratovska pitanja umjesto gotovog teksta, AI kao kritički čitatelj, protuprimjer i perspektiva, strukturirane aktivnosti nastavnika uz slobodan razgovor. Clarity AI chat ako ga nastavnik uključi, do 250 poruka, odabir do 1000 znakova za povratnu informaciju, ne piše zadatak. Cadmus bilješke i priručnik uz rad.

Ductura već ima: Lekta provjere, AI razine u poslužiteljskom kodu. Nema: kostur iz rubrike, bilješke i izvore uz rad dokazano, zapao sam pomoć po razini, revizijski način.

Pisanje funkcije po prioritetu:
1. Kostur rada iz zadatka i rubrike, poglavlja s pitanjem na koje poglavlje odgovara i ciljem riječi.
2. Bilješke uz rad, odvojene od predanog teksta, nastavnik ih vidi samo ako student podijeli ili zadatak traži plan.
3. Izvori uz rad: izvor, datum dodavanja, namjera citata, bilješka što izvor dokazuje.
4. Plan sesije jednom rečenicom, odstupanje od plana bez kazne i bez znaka.
5. Zapao sam: pitanja, protuprimjer, što bi kritičar rekao, primjer strukture bez gotovog odlomka, po AI razini kolegija.
6. Način revizije: površinska i značenjska revizija odvojeno, prije i poslije komentara, usporedba verzija po poglavlju.
7. Čitanje naglas vlastitog teksta, označavanje rečenice koja se čita, za jasnoću.
8. Cilj sesije i ritam, pauza nije znak, nalet pisanja nije znak bez mjerenja.
9. Uvoz postojećeg rada s vidljivom granicom uvezenog dijela, evidencija uvoza, ne znak protiv studenta.
10. Izvoz DOCX PDF LaTeX vjeran oglednom radu, provjeren na pravim radovima, svaki izvoz zabilježen.

### Krug 4, motor, suradnja, offline i performanse

Tržište: Tiptap MIT jezgra na ProseMirroru, komentari povijest DOCX i AI u plaćenoj platformi od 49 USD mjesečno godišnje, suradnja besplatna uz vlastiti Hocuspocus MIT poslužitelj. Lexical MIT bez plaćenog sloja, još 0.x, API se mijenja. ProseMirror MIT najviše kontrole, strmije učenje. Editora MIT gotovo sučelje, mlad paket, plan spremljen po Danielovoj odluci. CRDT Yjs: offline izmjene spajaju se bez poslužiteljske arbitraže, stanje vektor, tombstone za brisanje, prisutnost kursorima odvojen prolazni kanal, dokument veći od čistog teksta, undo po korisniku poseban posao.

Ductura već ima: vlastiti editor, autosave, grupni dokument s autorom izmjene. Nema: živo istodobno uređivanje s kursorima, offline sinkronizaciju dokazanu, mjerenje performansi dugog rada.

Pravila kruga:
1. Motor se ne mijenja prije faze 0. Prvo tok bez greške na sadašnjem editoru, pa mjerenje.
2. Ako se motor mijenja, Tiptap prvi kandidat, bez plaćene platforme, komentari i povijest vlastiti jer su dokaz nastanka i ne smiju ovisiti o tuđem cloudu.
3. Suradnja tek nakon pilot jezgre, Yjs i vlastiti poslužitelj u EU, prisutnost ne ulazi u log procesa kao dokaz.
4. Offline: lokalno spremanje, red čekanja izmjena, sinkronizacija s potvrdom, sukob se prikazuje studentu ljudski, ne tihi gubitak.
5. Performanse: dug rad, tisuće događaja, učitavanje bez praznog bljeska, tipkanje bez kašnjenja na slabom mobitelu.
6. Shema dokumenta verzionirana, migracija starog rada bez gubitka citata, komentara i verzija.
7. Lijepljenje iz Worda i Docsa čisti formatiranje, zadržava naslove, liste, tablice, fusnote, citat ostaje citat ili se označi kao zalijepljen tekst.
8. Pronađi i zamijeni ne dira citate, bibliografiju, formule i kod bez izričite potvrde.

### Krug 5, pristupačnost i mobilno

Tržište: WCAG 2.2 AA cilj, alatna traka jedan tab stop, strelice po gumbima, Esc izlazi iz uređivanja, aria oznake i stanja, kontrast 4.5 prema 1 za tekst, zum 200 posto bez gubitka, reflow na 320 CSS px, čitač zaslona najavljuje komentar i prijedlog po autoru. Cadmus izjava WCAG 2.2 AA.

Ductura već ima: responzivni web neprovjeren, kontrast pada, crne kartice, mobilno 25 posto, pristupačnost 33 posto.

Pravila kruga:
1. Kontrast prije pilota, bez iznimke, ogledni rad i kartice nastavnika prvi.
2. Tipkovnica sve: pisanje, alatna traka, komentari, citat, predaja, replay, bez zamke fokusa.
3. Čitač zaslona: naslovi, komentari, stanje spremanja, znak i objašnjenje, predaja, najave live regijom bez prekidanja pisanja.
4. Diktiranje, čitač ekrana, povećalo i drugi jezik nisu znak i ne smiju aktivirati pravilo znaka.
5. Mobilno identično funkcijama na 390, 768 i 1440, velike mete, kartice, malo scrolla, natrag na vrh.
6. Veća slova, tamni način, smanjeno kretanje, replay bez pokreta kao popis.
7. Provjera pristupačnosti samog rada: alt tekst slike, naslovi redom, tablica s zaglavljem, poveznica s tekstom.
8. Test s pravim korisnicima pomoćne tehnologije prije tvrdnje usklađenosti.

### Krug 6, citati, bibliografija i tehničko pisanje

Tržište: CSL stilovi tisuće, Zotero knjižnica, DOI kao ključ, uvoz BibTeX RIS CSL-JSON, citiranje dok pišeš, bibliografija se gradi sama. Clarity citati samo engleski stilovi APA MLA Harvard Chicago. Cadmus reference po stilu zadatka.

Ductura već ima: citiranje i bibliografija u kodu, Lekta profili, LaTeX tablice graf slike uvoz izvoz s granicama. Puca: sinkronizacija citata u pravom toku, izvor nestane.

Pravila kruga:
1. Citat je podatak, ne tekst: izvor, stranica, namjera, stil fakulteta, bibliografija izvedena, nikad ručno pisana kopija.
2. Izvor ostaje nakon učitavanja, predaje i izvoza, test na svakom koraku toka.
3. Provjera izmišljenog citata u trenutku dodavanja: autor, godina, naslov, DOI, katalog, bez presude, razlog za razgovor.
4. Status izvora nakon citiranja: ispravak, povlačenje, tri datuma objave, citiranja i provjere.
5. Uvoz knjižnice BibTeX RIS i Zotero izvoz, duplikati po DOI, bez inventiranja ključa iz naslova.
6. Fusnote i bilješke na kraju po profilu fakulteta, numeracija sama, skok citat bibliografija obostrano.
7. Formula vizualno s LaTeX-om iza, svaka promjena verzionirana, jedinice i koraci kasnije.
8. Crtež povlačenjem verzioniran, slika s natpisom izvorom i alt tekstom, tablica s zaglavljem, graf iz tablice vezan uz podatke, kod s pokretanjem i testom verzioniran.

### Krug 7, AI razine u editoru

Pravila Ducture: razina 0 bez AI, 1 pravopis i jezik kroz Lektu, 2 prijedlozi bez pisanja teksta, 3 AI pisanje s deklaracijom vidljivom nastavniku i limitom potrošnje, neograničen AI se ne prodaje. Istraživanje: skela i pitanja bolji od gotovog teksta, AI čitatelj i protuprimjer, strukturirane aktivnosti nastavnika.

Editor po razini:
1. Razina vidljiva studentu i nastavniku uz zadatak, promjena razine verzionirana, bez retroaktivnog pravila.
2. Razine 0 i 1: nema AI chata, Lekta lokalno, popravak označen prije slanja na poslužitelj.
3. Razina 2: pitanja, povratna informacija na odabrani odlomak, protuprimjer, bez umetanja gotovog teksta jednim klikom.
4. Razina 3: AI tekst deklariran po odlomku, podrijetlo po segmentu, revizija studenta označena, limit vidljiv prije trošenja.
5. AI razgovor vidljiv nastavniku samo na razinama gdje postoji, student to zna prije prve poruke.
6. Deklaracija kroz vrijeme, ne samo na predaji, student ispravlja deklaraciju novim upisom.
7. Provjera pravila kolegija bez ocjene studenta: sustav kaže što je dopušteno, ne sudi.
8. Sigurna luka samoprijave i restorativni popravak prije znaka, kao u planu logova.

### Jedinstvene funkcije editora, 1 do 60

Student, 1 do 15:
1. Isti prikaz procesa studentu i nastavniku, dokaz pariteta na licu mjesta.
2. Što se ne bilježi na licu mjesta: druge kartice, ekran, kamera, svako slovo.
3. Provjera prije predaje vezana uz rubriku, citate, deklaraciju i log, jedan popis.
4. Potvrda predaje s otiskom, verzijom pravila i brojem riječi.
5. Objašnjenje znaka uz veliki blok prije razgovora.
6. Pitanja za usmenu obranu iz vlastitog procesa unaprijed.
7. Priprema za obranu iz verzija s popisom označavanja.
8. Vlastita referenca pisanja umjesto populacije.
9. Pauza i nalet nisu znak, zapisano uz ritam sesija.
10. Naslovnica i struktura iz AAI fakulteta bez ručnog profila.
11. Lekta pravopis lokalno, popravak označen prije slanja.
12. Dijakritike u stranim imenima uz padež i velika slova.
13. Klik na rečenicu skače na trenutak nastajanja.
14. Refleksija uz predaju povezana s komentarima i revizijom.
15. Izlaz iz ugovora: izvoz rada, verzija i loga u otvorenom obliku, proba izvoza.

Nastavnik, 16 do 30:
16. Red pregleda bez rangiranja studenata.
17. Redoslijed otkrivanja trenutka prije tumačenja.
18. Znak s najviše četiri razloga istinita prema logu.
19. Validacija signala prije nego znak dođe nastavniku.
20. Proračun lažnih znakova pauzira pravilo.
21. Nedovoljno evidencije kao treće stanje.
22. Matrica konkurentnih objašnjenja znaka.
23. Zatvaranje znaka u dvije faze, prvo pogreška sustava.
24. Playlist trenutaka i isječak s kontekstom.
25. Rubrika, anotirani primjer i komentar na istom ekranu.
26. Draft checkpoint s povratnom informacijom prije finala.
27. Grupni doprinos bez postotka, CRediT uloge.
28. Nastava uživo rad u aplikaciji, ne cijeli ekran.
29. Anonimni agregat za fakultet bez prediktivnog označavanja.
30. Log pristupa vidljiv studentu, izvoz uz dodatnu potvrdu.

Pisanje, 31 do 45:
31. Kostur iz rubrike s pitanjem po poglavlju.
32. Izvor s namjerom citata i datumom dodavanja.
33. Citati kroz vrijeme s provjerom u trenutku dodavanja.
34. Status izvora nakon citiranja, ispravak i povlačenje.
35. Zapao sam sokratovska pitanja po AI razini.
36. Protuprimjer kao aktivnost, ne gotov tekst.
37. Revizija površinska i značenjska odvojeno.
38. Podrijetlo odlomka po segmentu kod deklarirane AI pomoći.
39. Formula vizualno, LaTeX iza, verzionirano.
40. Crtež povlačenjem verzioniran kao tekst.
41. Graf vezan uz tablicu, promjena podatka mijenja graf i verziju.
42. Kod s pokretanjem i testom u verziji rada.
43. Granica uvezenog rada vidljiva, ne znak.
44. Samohodni film nastanka u 3 minute, ogledni podaci označeni.
45. Čitanje naglas s označavanjem rečenice za jasnoću.

Tehnika i povjerenje, 46 do 60:
46. Offline pisanje bez zamrzavanja, sinkronizacija s potvrdom.
47. Sukob sinkronizacije prikazan ljudski, bez tihog gubitka.
48. Shema dokumenta verzionirana, migracija bez gubitka citata i komentara.
49. Lijepljenje čisti format, citat ostaje citat.
50. Pronađi i zamijeni ne dira citate i formule bez potvrde.
51. Alatna traka jedan tab stop, Esc izlaz, čitač zaslona najavljuje komentar po autoru.
52. Diktiranje i pomoćna tehnologija nisu znak, pravilo to zna.
53. Mobilno identično na svim širinama, ogledni rad isti.
54. AI razina u sučelju, promjena verzionirana, bez retroaktivnog pravila.
55. Limit AI razine 3 vidljiv prije trošenja.
56. Deklaracija kroz vrijeme, ispravak novim upisom.
57. Sigurna luka samoprijave prije znaka.
58. Provjera pristupačnosti samog rada prije predaje.
59. Performanse dugog rada mjerene na slabom mobitelu.
60. Test reprodukcije editora: isti tok, isti rezultat, zlatni radovi za regresiju.

### Matrica, tko što ima

| Sposobnost | Clarity | Cadmus | Docs Word | Ductura danas | Ductura cilj |
|---|---|---|---|---|---|
| Upute uz rad | da | da | ne | djelomično | da |
| Offline pisanje | ne, zamrzne | da | da | neprovjereno | da |
| Hrvatski pravopis i profili | ne | ne | djelomično | Lekta u kodu | da, lokalno |
| Citati hrvatski stil fakulteta | ne, engleski | po zadatku | generički | puca sinkronizacija | da, podatak ne tekst |
| Rubrika uz rad | djelomično | da | ne | prazna na stagingu | da, od prvog dana |
| Draft checkpoint | ponovna predaja | da | ne | ne | da |
| Komentar i prijedlog | djelomično | da | da | komentar da, prijedlog ne | da, nit do zatvaranja |
| Replay procesa | da, nakon roka | da | povijest verzija | da, najjače | da, student vidi isto |
| Znak bez presude | znak sumnje | analitika | ne | plan | da, validacija i proračun |
| AI po razini kolegija | chat uključen ili ne | djelomično | generički | poslužitelj, sučelje ne | 0 do 3 u sučelju |
| Grupni doprinos | djelomično | da | suradnja uživo | kartica nije spojena | bez postotka, CRediT |
| Tehničko formula crtež | slika | djelomično | djelomično | kod s granicama | verzionirano |
| Pristupačnost WCAG 2.2 AA | izjava | izjava | da | kontrast pada | provjereno s korisnicima |

### Faze nakon krugova, dopuna

Faza 0 ostaje prva i ne preskače se: citiranje, blokada predaje, prijava, rubrika, komentar, log pristupa, kontrast. Bez faze 0 nijedan krug ne vrijedi na fakultetu.
Faza 1 student jezgra krug 1 i 5. Faza 2 nastavnik krug 2. Faza 3 pisanje i citati krug 3 i 6. Faza 4 AI razine i znak krug 7. Faza 5 pilot jezgra, grupni doprinos, Nastava osnovna, test s profesorima i studentima. Faza 6 suradnja uživo krug 4, slijepo ocjenjivanje, moderacija, žalba, mobilni klijent.

Uvjet gotovo svake faze: pravi tok na stagingu bez greške na mobitelu i računalu, testovi, bez lažnih pozitivnih na poštenim radovima, prag znaka mjeren u pilotu ne prije.

### Izvori krugova

- Turnitin Clarity vodič za nastavnike: https://guides.turnitin.com/hc/en-us/articles/37195716344205-Introduction-to-the-Clarity-Assignment
- Cadmus student okruženje: https://support.cadmus.io/students/intro-to-the-cadmus-student-environment
- Cadmus draft povratna informacija: https://cadmus.io/guides/using-drafts-for-formative-feedback/
- Usporedba alata procesa: https://matchawriter.com/compare
- Tiptap i Lexical usporedba: https://docs.editorakit.dev/docs/compare/lexical-vs-tiptap
- CRDT suradnja: https://blog.redlinesoft.net/posts/real-time-collaboration-crdts/
- Pristupačnost editora: https://richtexteditor.com/docs/accessibility
- Rubrika i primjer istraživanje: https://cee.ucdavis.edu/strategies-increasing-efficiency-grading-and-feedback-process
- AI skela istraživanje: https://yuqingxing.com/papers/rethinking-education-ai-flairs-2026.pdf

Poštena granica krugova: istraživanje je iz javnih izvora i postojećih Ductura dokumenata, nije svježa provjera koda ni staginga danas. Sljedeći korak nije osmi krug nego faza 0 i test s pravim profesorima i studentima.

---

## Krugovi 8 do 13, nastavak detaljnog istraživanja

### Krug 8, povratna informacija svjesna procesa i revizija

Tržište i istraživanje: sustavi koji gledaju samo predani tekst daju povratnu informaciju o proizvodu, sustavi svjesni procesa koriste međuverzije i trag interakcije. Istraživanje process-aware povratne informacije: studenti je doživljavaju korisnom kad odgovara njihovoj reviziji, ali slabije kad tumači zašto su revidirali. Razlika opaženo i zaključeno mora ostati vidljiva. Adaptivna povratna informacija mijenja ritam: češće, kraće, ciljane revizije umjesto rijetkog velikog prepisivanja.

Ductura već ima verzije i replay, nema povratnu informaciju vezanu uz reviziju ni usporedbu nacrt final po kriteriju.

Pravila:
1. Povratna informacija uvijek kaže na što se odnosi: predani tekst, međuverzija, komentar, proces. Bez miješanja.
2. Sustav opisuje reviziju, ne tumači namjeru studenta kao činjenicu.
3. Komentar se veže uz reviziju koja ga rješava: komentar, revizija, zatvaranje, trag vidljiv oboma.
4. Usporedba nacrt final po rubrici, ne samo broj riječi: argument, struktura, dokaz, citat, jezik.
5. Kratka ciljana revizija potiče se zadatkom sesije, ne rangiranjem studenata.
6. Korisnost povratne informacije mjeri se u pilotu pitanjem studentu, ne pretpostavkom.

### Krug 9, vršnjačko recenziranje, slijepo ocjenjivanje i moderacija

Tržište: Moodle Workshop kalibracija prije agregacije ocjene, Canvas anonimna rubrika, Blackboard anonimna dodjela, moderacija i skrivanje štetne recenzije, LearnHouse vježba na uzorku, samoprocjena, plan revizije, ocjena korisnosti recenzije, nastavnik zadržava konačnu ocjenu. Slijepo ocjenjivanje s auditiranim otkrivanjem imena.

Ductura nema vršnjačko recenziranje ni slijepo ocjenjivanje, to je faza 6, ali model podataka mora to dopustiti od početka: autor, recenzent, anonimnost, moderacija.

Pravila:
1. Vršnjačka recenzija tek nakon pilot jezgre, nastavnik zadržava konačnu ocjenu uvijek.
2. Vježba na oglednom radu prije recenziranja kolege, kalibracija rubrike.
3. Anonimnost dvostruka prema postavci kolegija, nastavnik vidi veze, otkrivanje auditirano.
4. Plan revizije nakon recenzije, pa revizija, pa usporedba verzija.
5. Moderacija: nastavnik skriva štetnu recenziju, trag ostaje, student može prijaviti.
6. Slijepo ocjenjivanje: ime skriveno do objave ocjene, otkrivanje zapisano, žalba u sučelju.

### Krug 10, jezik, hrvatski i regija

Tržište: Microsoft Editor za hrvatski ima pravopis, gramatika i dorada stila nisu dostupne u tablici jezika. Clarity gramatika i citati engleski. Lekta je zato razlika: hrvatski pravopis lokalno, profili fakulteta, dijakritike u stranim imenima uz padež. Regija nakon pilota: bosanski, srpski, crnogorski, slovenski, makedonski, svaki jezik i profili fakulteta poseban posao, ne samo prijevod sučelja.

Pravila:
1. Jezik rada i jezik sučelja odvojeni, student piše hrvatski ili engleski na hrvatskom fakultetu.
2. Sažetak na dva jezika iz profila fakulteta, ključne riječi po jeziku.
3. Terminološka dosljednost: pojmovi, kratice, nazivi ustanova, varijable, popis kratica sam.
4. Dijakritike, padeži stranih imena, velika slova, navodnici i crtice po hrvatskom pravopisu, bez dugih crtica u Ductura tekstovima.
5. Provjera jezika ne piše sadržaj za studenta na razinama 0 do 2.
6. Svaki novi jezik: rječnik, pravila, profili, test na pravim radovima, tek onda tvrdnja da radi.

### Krug 11, ispitni i nadzirani način pisanja

Tržište: MATCHA zaključani način za ispite uživo i naknadne kvizove, blokira lijepljenje i automatizaciju, bilježi čitanje, bilješke i uređivanje, bez kamere i mikrofona. Draft Mode sigurno pisanje u učionici s razinama samostalno, vođeno, zajedno s AI, pa obrana pitanjima o radu. Proctoring s kamerom suprotnost: težak, samo za zatvorene ispite visokog uloga.

Ductura: Nastava uživo je rad u aplikaciji, ne cijeli ekran. Ispitni način nije pilot jezgra, ali pravila moraju biti jasna prije prodaje.

Pravila:
1. Tri načina odvojena: rad kod kuće s procesom, nadzirano pisanje u učionici, zatvoreni ispit. Svaki s pravilima unaprijed.
2. Bez kamere, mikrofona i nadzora cijelog ekrana u Ducturi. Ako fakultet traži proctoring, to je drugi alat i drugi ugovor.
3. Naknadna pitanja o vlastitom radu umjesto detektora: obrana iz procesa.
4. Lijepljenje u nadziranoj sesiji označeno prema pravilu kolegija, ne tiha presuda.
5. Pristupačna tehnologija dopuštena i u ispitu, diktiranje i čitač ekrana nisu znak.
6. Pad mreže u ispitu: lokalno spremanje, nastavak bez gubitka, trag prekida vidljiv.

### Krug 12, predložak fakulteta, dugi rad i performanse

Tržište: predlošci završnih radova nose naslovnicu, sažetak, ključne riječi, sadržaj, popise tablica i slika, stilove naslova, margine, numeraciju, bibliografiju. Student ručno kopira u predložak i gubi format. Dugi rad: virtualizacija nije prvi popravak, prvo mjerenje, dekoracije samo na promijenjenom odlomku, stabilne visine blokova, pretraživanje modela dokumenta ne DOM-a, tipka unutar jednog okvira.

Ductura ima Lekta profile i naslovnice u kodu, ogledni rad mora biti identičan svugdje, performanse dugog rada nemjerene.

Pravila:
1. Predložak fakulteta kao podatak: naslovnica, sažetak, ključne riječi, sadržaj, popisi, margine, numeracija, stil citata. Student piše sadržaj, forma se izvodi.
2. Sadržaj i popisi tablica slika sami iz naslova i natpisa, ažurni pri izvozu.
3. Numeracija stranica po profilu, naslovnica bez broja, rimski brojevi gdje profil traži.
4. Dugi rad test: diplomski i doktorski opseg, tisuće događaja, tipkanje bez kašnjenja na slabom mobitelu, mjereno ne obećano.
5. Dekoracije pravopisa, komentara i pretraživanja samo na promijenjenom odlomku.
6. Izvoz provjeren usporedbom s predloškom fakulteta, razlike popisane studentu prije predaje.

### Krug 13, integracije, podaci i povjerenje

Tržište: LTI 1.3 i LTI Advantage, Deep Linking za postavljanje zadatka u kolegij, Assignment and Grade Services za povrat ocjene, Names and Role Provisioning za popis studenata. Merlin je Moodle okruženje u Hrvatskoj, integracija se ne tvrdi dok nije odobrena i testirana, isto kao AAI i ISVU.

Pravila:
1. LTI 1.3 kao put u Merlin i druge LMS sustave, ocjena natrag tek uz odobrenje ustanove i test.
2. Popis studenata i uloge iz LMS-a ili AAI računa, bez ručnog upisivanja imena.
3. Podaci u EU, izvoz rada, verzija i loga u otvorenom obliku, proba izvoza prije ugovora.
4. Brisanje i zadržavanje po ugovoru ustanove, pravna zadrška i zapis uskraćivanja.
5. Sigurnost: dvofaktorska provjera administratora, dodatna potvrda izvoza evidencije i promjene ocjene, log pristupa studentu.
6. Fokus način pisanja: bez obavijesti, cilj sesije, pomodoro po izboru studenta, bez gamifikacije ranga i bez znaka iz ritma.

### Jedinstvene funkcije editora, 61 do 120

61. Povratna informacija označena odnosi li se na tekst, verziju, komentar ili proces.
62. Opis revizije bez tumačenja namjere kao činjenice.
63. Komentar vezan uz reviziju koja ga rješava.
64. Usporedba nacrt final po rubrici.
65. Mjerenje korisnosti povratne informacije u pilotu.
66. Vršnjačka recenzija s vježbom na oglednom radu.
67. Kalibracija rubrike prije recenziranja kolege.
68. Dvostruka anonimnost s auditiranim otkrivanjem.
69. Plan revizije nakon vršnjačke recenzije.
70. Moderacija štetne recenzije s tragom.
71. Slijepo ocjenjivanje do objave ocjene.
72. Žalba u sučelju s evidencijom procesa.
73. Jezik rada i jezik sučelja odvojeni.
74. Sažetak i ključne riječi na dva jezika iz profila.
75. Popis kratica sam iz teksta, dosljednost pojmova.
76. Hrvatski navodnici, crtice i padeži stranih imena u Lekti.
77. Novi jezik tek nakon testa na pravim radovima.
78. Tri načina pisanja odvojena pravilima unaprijed.
79. Bez kamere i mikrofona zapisano u proizvodu.
80. Naknadna obrana pitanjima umjesto detektora.
81. Pad mreže u nadziranoj sesiji bez gubitka rada.
82. Predložak fakulteta kao podatak, forma se izvodi.
83. Sadržaj i popisi tablica slika sami.
84. Numeracija stranica po profilu fakulteta.
85. Dugi rad mjeren na slabom mobitelu.
86. Dekoracije samo na promijenjenom odlomku.
87. Razlike izvoza prema predlošku popisane prije predaje.
88. LTI 1.3 Deep Linking zadatka u kolegij.
89. Povrat ocjene u LMS tek uz odobrenje i test.
90. Popis studenata iz LMS-a ili AAI računa.
91. Proba izvoza prije ugovora s ustanovom.
92. Dvofaktorska provjera i dodatna potvrda izvoza.
93. Fokus način bez obavijesti i bez ranga.
94. Cilj sesije po izboru studenta, pauza nije znak.
95. Bilješke odvojene od predanog teksta, dijeljenje po izboru.
96. Izvor čitan u aplikaciji s bilješkom i citatom iz istog mjesta.
97. Argument karta rada: tvrdnja, dokaz, protuprimjer, zaključak.
98. Provjera tvrdnje uz izvor prije predaje.
99. Tablica dokaza po poglavlju, što poglavlje dokazuje.
100. Pitanje poglavlja vidljivo dok se piše.
101. Mentor checkpoint kalendar: plan, nacrt, final, obrana.
102. Rokovi po fazama rada, podsjetnik bez kazne u evidenciji.
103. Grupna sesija s ulogama pisac, recenzent, citiranje, bez ranga.
104. Spajanje grana grupnog rada s autorom svake izmjene.
105. Komentar na formulu, crtež i tablicu kao na tekst.
106. Tehnički replay po pokretanju i testu koda.
107. Podaci grafa verzionirani uz graf.
108. Alt tekst i opis slike provjereni prije predaje.
109. Čitanje rada čitačem zaslona kao provjera pristupačnosti.
110. Ispis i PDF s istim sadržajem kao ekran, bez skrivenih znakova.
111. Potpisana potvrda predaje koju student čuva.
112. Studentov portfelj procesa kroz kolegije, samo uz njegov pristanak.
113. Anonimni agregat revizije za fakultet bez označavanja studenta.
114. Kartica pravila kolegija verzija uz svaku predaju.
115. Promjena pravila kao pravilnik, bez retroaktivnog znaka.
116. Obuka nastavnika s ubačenom pogreškom znaka.
117. Zlatni radovi za regresiju editora i znaka.
118. Test reprodukcije: isti tok, isti log, isti prikaz.
119. Izlaz iz ugovora s izvozom svih radova i logova.
120. Samohodna prezentacija editora student i nastavnik u 3 minute, ogledni podaci označeni.

### Izvori krugova 8 do 13

- Process-aware povratna informacija: https://arxiv.org/html/2611.00009v1
- Revizija i peer feedback: https://www.mdpi.com/2078-2489/17/8/744
- Vršnjačko recenziranje LearnHouse: https://github.com/learnhouse/learnhouse/blob/dev/docs/content/platform/assignments/peer-review.mdx
- Blackboard peer review: https://www.niu.edu/blackboard/assess/peer-review.shtml
- Microsoft Editor jezici, hrvatski pravopis bez gramatike: https://support.microsoft.com/en-gb/word/editor-s-spelling-grammar-and-refinement-availability-by-language
- MATCHA nadzirano pisanje: https://hn.jakechampion.name/reader/https://matchawriter.com/
- LTI 1.3 Advantage: https://www.annoto.net/blog-posts/lti-advantage-deep-linking-grade-passback
- Dugi dokument performanse: https://richtexteditor.com/articles/virtualising-long-documents-in-an-editor
- Fokus pisanje: https://krymp.io/en/focus

Poštena granica krugova 8 do 13: javni izvori i postojeći Ductura dokumenti, nije svježa provjera koda ni staginga. Jedinstveno znači kombinacija nije nađena u pregledanim izvorima, nije pravni dokaz novosti. Sljedeći korak ostaje faza 0, pa pilot mjerenje, ne krug 14 bez nove teme.

---

## Krugovi 14 do 19, nastavak detaljnog istraživanja

### Krug 14, argument, dokaz i istraživačka cjelovitost

Tržište: novi akademski editori spajaju pisanje s knjižnicom izvora, provjerom tvrdnje uz izvor, stranicom izvora i oznakom povučenog rada. Razlika postojanja izvora, točnosti metapodataka, potpore tvrdnji i primjenjivosti na opseg rada mora biti vidljiva. Valjan DOI sam ne dokazuje brojku u rečenici.

Pravila:
1. Svaka ključna tvrdnja može imati vezu tvrdnja, izvor, stranica, vrsta potpore, opseg.
2. Provjera prije predaje razlikuje izvor ne postoji, metapodatak kriv, izvor ne podupire tvrdnju, tvrdnja preširoka.
3. Protudokaz i ograničenje uz tvrdnju, ne samo potpora.
4. Podaci, kod i graf povezani: izvor podataka, verzija analize, rezultat, rečenica u radu.
5. Hipoteza, metoda, rezultat i zaključak ne smiju se tiho mijenjati nakon rezultata bez tragova verzije.
6. Student objašnjava zašto izvor vrijedi, sustav ne daje ocjenu istinitosti kao presudu.

### Krug 15, revizija kao učenje, ne prihvaćanje prijedloga

Istraživanje: AI povratna informacija može poboljšati reviziju, osobito kad nastavnik ili asistent pregleda, uredi i odobri prijedlog. Ali alat koji odmah pronađe problem i ponudi gotovu alternativu oduzima studentu gradnju vlastitog modela dobrog teksta. Revizija ima četiri koraka: volja, prepoznavanje problema, odluka, provedba.

Pravila:
1. Prvo studentova dijagnoza odlomka, pa prijedlog sustava, po razini AI.
2. Prijedlog kao razlika koju student prihvaća, mijenja ili odbija s razlogom.
3. Odgođena povratna informacija po izboru: odmah, nakon sesije, nakon nacrta.
4. Najviše nekoliko važnih problema odjednom, redom argument, struktura, dokaz, jezik.
5. Nakon revizije sustav pokazuje je li problem riješen, ne samo da je tekst promijenjen.
6. Nastavnik vidi prijedlog, odluku studenta i rezultat, ne samo final.

### Krug 16, suradnja, uloge i autorstvo

Tržište: živo pisanje, komentator i pregledavatelj uloge, prijedlozi s autorom, imenovane verzije. Za Ducturu autorstvo je evidencija, ne natjecanje.

Pravila:
1. Uloge: autor, koautor, mentor, recenzent, pregledavatelj, administrator, svaka s pravima zapisanim.
2. Prijedlog uvijek ima autora, čovjeka ili deklarirani AI, i odluku o prihvaćanju.
3. Imenovane verzije: plan, nacrt, nakon komentara, final, predaja.
4. Grupni rad: doprinos po vrsti posla, pisanje, revizija, citiranje, podaci, crtež, bez postotka i ranga.
5. Sukob istodobnog uređivanja prikazan ljudski, obje verzije sačuvane.
6. Mentor ne mijenja studentov tekst tiho, samo komentar ili prijedlog.

### Krug 17, multimodalno i tehničko pisanje

Pravila:
1. Slika, tablica, graf, formula, crtež, kod i zvuk intervjua kao elementi s identitetom, naslovom, izvorom i verzijom.
2. Komentar na element kao na odlomak, replay promjene elementa.
3. Graf iz tablice, tablica iz podataka, broj u tekstu vezan uz ćeliju ili rezultat.
4. Formula vizualno, LaTeX iza, jedinice i provjera dimenzije kasnije.
5. Crtež povlačenjem, slojevi, mjere, izvoz SVG PDF, svaka promjena verzionirana.
6. Pristupačnost elementa: alt tekst, opis trenda grafa, tablica kao tekst, formula čitana čitačem.

### Krug 18, privatnost, sigurnost i izvoz

Pravila:
1. Najmanje podataka: proces pisanja da, kamera, mikrofon, cijeli ekran i druge kartice ne.
2. Obrada u EU, jasna oznaka što ide na poslužitelj i kada, Lekta analiza lokalno.
3. Šifriranje u prijenosu i mirovanju, dvofaktorska provjera administratora, dodatna potvrda izvoza i promjene ocjene.
4. Log pristupa studentu, svaki izvoz evidencije zapisan.
5. Izvoz DOCX PDF LaTeX i otvoreni log, proba izvoza prije ugovora, izlaz bez zaključavanja.
6. Brisanje, zadržavanje i pravna zadrška po ugovoru ustanove, zapis uskraćivanja.

### Krug 19, mjerenje kvalitete editora i pilot

Pravila:
1. Mjeriti tok, ne dojam: prijava, pisanje, citat, komentar, predaja, ocjena, odjava, na mobitelu i računalu.
2. Zlatni radovi: pošten, grupni, tehnički, diktiran, uvezen, s velikim blokom i objašnjenjem.
3. Bez lažnih pozitivnih na poštenim radovima u testu, prag znaka mjeren u pilotu.
4. Vrijeme nastavnika po radu prije i poslije, korisnost povratne informacije studentu.
5. Pristupačnost s pravim korisnicima pomoćne tehnologije.
6. Svaka tvrdnja prodaje vezana uz izmjereni rezultat, mock i plan nisu dokaz.

### Jedinstvene funkcije editora, 121 do 180

121. Veza tvrdnja izvor stranica vrsta potpore.
122. Razlika izvor postoji i izvor podupire tvrdnju.
123. Protudokaz uz ključnu tvrdnju.
124. Podatak kod graf rečenica jedna veza.
125. Promjena hipoteze nakon rezultata vidljiva u verziji.
126. Studentova dijagnoza prije AI prijedloga.
127. Prijedlog s odlukom i razlogom odbijanja.
128. Odgođena povratna informacija po izboru.
129. Najviše nekoliko problema odjednom po važnosti.
130. Provjera je li revizija riješila problem.
131. Nastavnik vidi prijedlog odluku i rezultat.
132. Uloge autor mentor recenzent pregledavatelj s pravima.
133. Prijedlog autora čovjeka ili deklariranog AI.
134. Imenovane verzije plan nacrt final predaja.
135. Doprinos po vrsti posla bez postotka.
136. Sukob uređivanja s obje verzije.
137. Mentor ne mijenja tekst tiho.
138. Element slike tablice grafa formule s identitetom.
139. Komentar i replay na elementu.
140. Broj u tekstu vezan uz podatak.
141. Formula s jedinicom i čitanjem čitačem.
142. Crtež slojevi mjere verzionirano.
143. Opis trenda grafa za pristupačnost.
144. Najmanje podataka zapisano u proizvodu.
145. Oznaka što ide na poslužitelj i kada.
146. Log pristupa i izvoza studentu.
147. Proba izvoza prije ugovora.
148. Brisanje i zadržavanje po ugovoru.
149. Mjerenje cijelog toka na mobitelu i računalu.
150. Zlatni radovi za svaku vrstu procesa.
151. Vrijeme nastavnika po radu mjereno.
152. Korisnost povratne informacije mjerena studentu.
153. Tvrdnja prodaje vezana uz mjerenje.
154. Izvor čitan uz rad, bilješka na stranici izvora.
155. Matrica literature: pitanje, metoda, nalaz, ograničenje.
156. Praznina u literaturi označena kao studentov zaključak, ne činjenica sustava.
157. Provjera brojke u tekstu prema tablici i izvoru.
158. Popis tvrdnji bez izvora prije predaje.
159. Citiranje neizravnog izvora po profilu fakulteta.
160. Samocitiranje označeno i objašnjeno.
161. Pisanje sažetka iz poglavlja, provjera da sažetak ne tvrdi više od rada.
162. Naslov rada provjeren prema sadržaju, bez automatskog prepisivanja.
163. Ključne riječi iz pojmova rada, student bira.
164. Uvod i zaključak usporedba: pitanje, odgovor, ograničenje.
165. Prijelazi među poglavljima provjereni kao popis.
166. Definicija pojma prvi put, dosljednost poslije.
167. Kratica objašnjena prvi put, popis kratica sam.
168. Bilješka mentora pretvorena u zadatak sesije.
169. Rok faze rada s podsjetnikom i bez kazne u logu.
170. Studentov dnevnik odluka: zašto je promijenio strukturu ili metodu.
171. Obrana iz dnevnika odluka i verzija.
172. Pitanje nastavnika vezano uz točan trenutak replaya.
173. Odgovor studenta vezan uz isti trenutak.
174. Zatvaranje pitanja s obrazloženjem, trag ostaje.
175. Arhiva predaje s radom, logom, rubrikom i potvrdom.
176. Ponovna uporaba vlastitog rada uz deklaraciju i vezu na raniji rad.
177. Provjera preklapanja s vlastitim ranijim radom bez presude.
178. Prijevod sažetka uz oznaku tko je preveo i AI razinu.
179. Jezična revizija odvojena od sadržajne, autor svake.
180. Konačna provjera: rad, proces, deklaracija, citati, pristupačnost, izvoz.

### Izvori krugova 14 do 19

- AI povratna informacija i revizija: https://arxiv.org/html/2602.16820v2
- Revizija s AI, model četiri koraka: https://edtechdev.github.io/aied/articles/helm-revising-aligning-feedback-technologies-learners-2026/
- Akademski editor s izvorima i provjerom tvrdnje: https://www.papernex.com/ai-writing-assistant
- Suradnja, prijedlozi i EU obrada: https://ambitext.eu/
- Istraživački tijek i cjelovitost citata: https://github.com/nqmn/research-copilot

Poštena granica krugova 14 do 19: javni izvori i postojeći Ductura dokumenti, nije svježa provjera koda ni staginga. Jedinstveno znači kombinacija nije nađena u pregledanim izvorima, nije pravni dokaz novosti. Sljedeći korak ostaje faza 0 i pilot mjerenje.

---

## Krugovi 20 do 25, nastavak detaljnog istraživanja

### Krug 20, dizajn zadatka otporan na AI, nastavnik prije editora

Tržište i istraživanje: AI otporna procjena ne znači AI proof. Četiri stupa: dokumentacija procesa, usmena obrana, autentičan zadatak, transparentna pravila AI vezana uz ishode učenja. Audit ranjivosti zadatka: može li generički AI riješiti zadatak bez lokalnih podataka, odluke i obrane. Ocjenjuje se zaključivanje i odluke, ne količina dokumentacije.

Ductura već ima proces, deklaraciju i obranu u planu. Nema audit zadatka u editoru nastavnika.

Pravila:
1. Nastavnik pri stvaranju zadatka prolazi audit: ishod, dokaz, AI razina, lokalni podaci, odluka studenta, obrana.
2. Zadatak koji AI rješava generički označava se za redizajn, ne student za sumnju.
3. Dokazi procesa ograničeni i svrhoviti: prijedlog, izvor, nacrt, odgovor na povratnu informaciju, objašnjenje odluke.
4. Rubrika težinu daje zaključivanju i obrani, manje samom poliranom proizvodu.
5. Alternativna obrana pisana ili video uz iste kriterije za pristupačnost.

### Krug 21, analitika pisanja bez nadzora

Tržište: Writing Analytics Toolkit, analitika opisna ne evaluacijska, nastavnik bira što student vidi i kako se povratna informacija uokviruje. Smartleby revision analytics, dubina i opseg revizije bez jedne ocjene. RealText replay i analitika, ali tvrdnje o dokazu autorstva jače od onoga što log dokazuje, Ductura tu granicu drži pošteno.

Pravila:
1. Analitika opisuje reviziju, ne rangira studente i ne daje ocjenu kvalitete.
2. Nastavnik bira analitiku po ishodu kolegija, student vidi istu definiciju pokazatelja.
3. Pokazatelj uvijek s objašnjenjem što ne mjeri.
4. Agregat kolegija za poboljšanje nastave, bez prediktivnog označavanja.
5. Etika analitike: najmanje podataka, svrha zapisana, pristranost provjerena po jeziku i pomoćnoj tehnologiji.

### Krug 22, uvođenje, pomoć i podrška u proizvodu

Tržište: onboarding checklist po ishodu, kontekstualna pomoć uz radnju, prazna stanja koja uče, kratke ture 3 do 5 koraka, preskočivo i nastavljivo, pomoć po ulozi student nastavnik administrator.

Ductura nema dokazano uvođenje, javne stranice 404 bile su problem.

Pravila:
1. Prvi rad vođen checklistom: zadatak, kostur, citat, komentar, provjera, predaja, na oglednom radu.
2. Pomoć uz mjesto radnje, ne duga tura pri prvoj prijavi.
3. Prazno stanje kolegija, zadatka i komentara uči sljedeći korak.
4. Nastavnik checklist: zadatak, rubrika, AI razina, checkpoint, red pregleda.
5. Pomoć na hrvatskom, kratko, s linkom na trenutak u oglednom radu, bez slanja rada podršci bez pristanka.

### Krug 23, žanrovi po struci

Tržište: akademsko pisanje nije jedno. Esej, laboratorijski izvještaj, projektni izvještaj, pravni case note i savjet klijentu, medicinski prikaz slučaja, refleksivni dnevnik, poslovna studija slučaja, IMRaD. Svaki žanr ima strukturu, dokaz i citiranje.

Ductura ima profile fakulteta i ogledni rad, nema žanrove po struci dokazano.

Pravila:
1. Predložak žanra po fakultetu i vrsti rada: seminarski, završni, diplomski, laboratorijski, pravni, klinički, tehnički.
2. Kostur, rubrika i primjer po žanru, ne generički esej za sve.
3. Anonimizacija kliničkog i pravnog slučaja prije pisanja, provjera osobnih podataka.
4. Podaci, metoda i rezultat odvojeni u IMRaD, rasprava ne uvodi nove rezultate bez oznake.
5. Žanr se dodaje tek s profilom fakulteta i testom na pravom radu.

### Krug 24, učenje integriteta unutar editora

Tržište: citiranje, parafraziranje i sažimanje uče se primjerom, patchwriting je zamjena riječi uz tuđu strukturu, sva tri oblika traže citat. Politike integriteta traže poučavanje prije kažnjavanja i vježbu provjere nacrta.

Pravila:
1. Kratka vježba citat parafraza sažetak na oglednom odlomku prije prvog rada.
2. Upozorenje na patchwriting kao učenje, ne presuda: struktura izvora ostala, prepiši iz razumijevanja i citiraj.
3. Provjera nacrta prije predaje s objašnjenjem nalaza, student ispravlja.
4. Deklaracija AI uči se primjerom po razini kolegija.
5. Pitanje mentoru kad nisi siguran, bez kazne za pitanje.

### Krug 25, kognitivna pristupačnost i jasan jezik

Tržište: jasan jezik smanjuje opterećenje, kratke rečenice, aktiv, jedna ideja po odlomku, naslovi i popisi, sažetak jednostavnijim jezikom, audio verzija. Upute zadatka često su teže od samog pisanja.

Pravila:
1. Upute, pravila AI i znak napisani jasnim hrvatskim, provjereni čitanjem naglas.
2. Jedna radnja po koraku u provjeri prije predaje i predaji.
3. Sažetak pravila kolegija jednostavno, puni pravilnik linkan.
4. Način čitanja uputa: veća slova, razmak, isticanje rečenice, audio.
5. Kognitivna pristupačnost testirana s neurodivergentnim studentima, ne samo kontrast.

### Jedinstvene funkcije editora, 181 do 240

181. Audit ranjivosti zadatka prije objave studentima.
182. Zadatak koji AI rješava generički vraća se nastavniku na redizajn.
183. Dokazi procesa ograničeni na svrhu zadatka.
184. Rubrika težine zaključivanje i obrana iznad poliranog proizvoda.
185. Alternativna obrana istim kriterijima.
186. Analitika revizije opisna, bez ocjene kvalitete.
187. Definicija pokazatelja vidljiva studentu.
188. Što pokazatelj ne mjeri zapisano uz pokazatelj.
189. Agregat kolegija za nastavu bez označavanja studenta.
190. Provjera pristranosti analitike po jeziku i tehnologiji.
191. Checklist prvog rada na oglednom radu.
192. Kontekstualna pomoć uz radnju.
193. Prazno stanje uči sljedeći korak.
194. Checklist nastavnika zadatak rubrika razina checkpoint.
195. Pomoć bez slanja rada podršci bez pristanka.
196. Žanr po struci s kosturom i rubrikom.
197. Anonimizacija kliničkog i pravnog slučaja.
198. IMRaD odvajanje metode rezultata rasprave.
199. Pravni case note i savjet kao žanr.
200. Laboratorijski izvještaj s podacima i nesigurnošću.
201. Vježba citat parafraza sažetak prije prvog rada.
202. Patchwriting upozorenje kao učenje.
203. Provjera nacrta s objašnjenjem i ispravkom.
204. Deklaracija AI primjerom po razini.
205. Pitanje mentoru bez kazne.
206. Upute jasnim hrvatskim jezikom.
207. Jedna radnja po koraku predaje.
208. Sažetak pravila jednostavno, pravilnik linkan.
209. Način čitanja uputa s audiom.
210. Kognitivna pristupačnost testirana s korisnicima.
211. Ishod učenja vezan uz svaki dokaz procesa.
212. Lokalne podatke zadatka student prikuplja i objašnjava.
213. Odluka studenta u zadatku vidljiva u rubrici.
214. Usmena obrana tri faze zagrijavanje proces novi slučaj.
215. Analitika po ishodu kolegija, ne po navici alata.
216. Revizija dubina opseg smjer bez jednog indeksa presude.
217. Nastavnik bira analitiku, student vidi izbor.
218. Podrška s kontekstom ekrana bez sadržaja rada.
219. Uvođenje preskočivo i nastavljivo po ulozi.
220. Ogledni rad kao pomoć, ne samo demo.
221. Refleksivni dnevnik žanr s privatnim i dijeljenim dijelom.
222. Poslovna studija slučaja s odlukom i rizikom.
223. Tehnički izvještaj problem dizajn provjera ograničenje.
224. Prikaz slučaja s anonimizacijom i pristankom.
225. Integritet vježba na vlastitom nacrtu prije predaje.
226. Sažimanje izvora vježba s provjerom značenja.
227. Citat kad je točna formulacija važna, parafraza inače.
228. Jasan jezik znaka i zatvaranja znaka.
229. Upute čitane čitačem zaslona bez gubitka značenja.
230. Vrijeme čitanja uputa i zadatka procijenjeno studentu.
231. Audit zadatka po kolegiju prije semestra.
232. Analitika revizije kroz kolegije samo uz pristanak studenta.
233. Pomoć nastavniku za rubriku iz ishoda.
234. Žanr predložak verzioniran po fakultetu.
235. Integritet modul završen prije prve predaje, bez ocjene.
236. Kognitivno opterećenje uputa mjereno u pilotu.
237. Student bira razinu pomoći uvođenja.
238. Nastavnik vidi gdje studenti zapinju u zadatku agregatno.
239. Zadatak redizajniran iz agregata, ne student kažnjen.
240. Konačna provjera editora: zadatak, pisanje, proces, obrana, pristupačnost, pomoć.

### Izvori krugova 20 do 25

- AI otporna procjena četiri stupa: https://pmc.ncbi.nlm.nih.gov/articles/PMC13422401/?utm_source=chatgpt.com
- Dizajn zadatka proces: https://macmyths.com/how-to-create-ai-assignments-that-reward-process-not-just-final-answers/
- Writing Analytics Toolkit: https://edtecharchives.org/conference_proceeding/2551/25363
- Revision analytics: https://www.smartleby.com/
- RealText proces: https://realtext.eu/en
- Uvođenje u proizvodu: https://saasdash.ai/blog/in-product-education-layer-patterns
- Žanrovi po struci: https://www.awelu.lu.se/genres/the-nature-of-academic-writing/the-heterogeneity-of-academic-writing/
- Integritet citiranje parafraza: https://www.aldenhouse.org/app/english/grade-11/research-source-based-writing/citation-and-academic-integrity/
- Jasan jezik pristupačnost: https://hc.edu/accessibility/basics/plain-language-scannability/

## Zašto stajem ovdje

Stajem nakon kruga 25, ukupno 240 funkcija. Sljedeće teme, analitika, pomoć, žanrovi, integritet i pristupačnost, počinju se ponavljati kao varijante istih ekrana: zadatak, pisanje, komentar, znak, obrana, izvoz. Novi krug dao bi novi naziv za uvjet koji već ima mjesto u fazama. Vrijednost je sada u fazi 0, pravom toku bez greške, i pilot mjerenju s profesorima i studentima, ne u krugu 26.

Faze ostaju: faza 0 tok, faza 1 student, faza 2 nastavnik, faza 3 pisanje i žanrovi, faza 4 znak i AI razine, faza 5 pilot jezgra s auditom zadatka i analitikom, faza 6 suradnja, vršnjačko, slijepo i moderacija.

Poštena granica: javni izvori i postojeći Ductura dokumenti, nije svježa provjera koda ni staginga. Jedinstveno znači kombinacija nije nađena u pregledanim izvorima, nije pravni dokaz novosti. Bez postotka AI i bez presude.

---

## Krugovi 26 do 33, nastavak bez ponavljanja

Prethodni zaključak o stajanju nakon kruga 25 zamijenjen je ovim krugovima jer su nađena područja koja nisu varijante prijašnjih ekrana: način unosa, semantičko izdavanje, razina studijskog programa, prijevodna memorija, tipografija, upravljanje podacima, upravljanje AI ocjenjivanjem i dugoročno čuvanje.

### Krug 26, govor, olovka i način unosa kao pisanje

Tržište i istraživanje: govorno pisanje nije samo diktiranje naredbi. Istraživanje Rambler pokazuje da autori govorom šire kostur, slažu labave misli i pišu u pokretu, a LLM čišćenje govora mijenja tekst i zato mora biti vidljivo kao prijedlog. Olovka za anotaciju nastavnika može biti ulaz, ne samo trag: AnnotateGPT klasificira svrhu ručne bilješke i širi povratnu informaciju, uz potvrdu nastavnika.

Ductura ima diktiranje spomenuto kao pomoćnu tehnologiju, nema govorni nacrt, olovku ni trag načina unosa.

Pravila:
1. Način unosa je evidencija procesa, ne znak: tipkovnica, govor, olovka, uvoz, pomoćna tehnologija.
2. Govorni nacrt čuva izvorni transkript odvojeno od očišćenog teksta, svako čišćenje je prijedlog s razlikom.
3. Govor u hrvatskom testira se na stručnim pojmovima, imenima i citatima, pogreška prepoznavanja nije pogreška studenta.
4. Olovka nastavnika: potez, prepoznata svrha, potvrda nastavnika, pa tek onda komentar studentu.
5. Skica, formula i dijagram olovkom ostaju izvorni sloj uz prepoznati element, prepoznavanje se može ispraviti.
6. Biometrija rukopisa i glasa ne koristi se za dokaz autorstva, to je nadzor, ne evidencija pisanja.

### Krug 27, semantičko izdavanje, JATS, TEI i jedan izvor

Tržište: JATS Editor i OJS tijekovi rade WYSIWYM, što vidiš je što misliš: naslov ostaje naslov, citat citat, afilijacija afilijacija. Jedan strukturirani izvor daje PDF, HTML, DOCX i XML za PMC i indekse. TEI služi humanistici i kritičkim izdanjima, GROBID pretvara PDF u TEI.

Ductura ima DOCX PDF LaTeX izvoz u kodu, nema semantički XML izvoz ni provjeru strukture kao podatka.

Pravila:
1. Dokument je strukturirani podatak, izgled se izvodi, ne obrnuto.
2. Izvoz JATS za članak i TEI za humanistički rad tek nakon pilot jezgre, validacija sheme prije izvoza.
3. Metapodaci rada: autor, afilijacija, sažetak, ključne riječi, financiranje, zahvala, izjava o AI i podacima, kao polja ne slobodan tekst.
4. Svaki izvoz nosi verziju izvora i otisak, razlika izvoza prema izvoru popisana.
5. Uvoz PDF-a starog rada označen kao rekonstrukcija, struktura se provjerava, ne tvrdi se izvorni proces.

### Krug 28, razina studijskog programa i akreditacija

Tržište: program-level assessment mapira ishode programa kroz kolegije, uvedeno, razvijeno, demonstrirano, izravna mjera je pravi studentski rad, neizravna anketa. Akreditacija traži zatvaranje petlje: rezultat, tumačenje, promjena, ponovno mjerenje.

Ductura gleda kolegij i rad, nema razinu programa.

Pravila:
1. Ishod programa veže se uz zadatak i rubriku, student vidi vezu, ocjena kolegija ostaje odvojena od mjere programa.
2. Mapa kurikula: gdje se ishod uvodi, vježba s povratnom informacijom i demonstrira.
3. Uzorak radova za program bira se pravilom, anonimizira, nastavnik kolegija ne gubi kontrolu ocjene.
4. Zatvaranje petlje zapisano: što je izmjereno, što se mijenja u nastavi, kada se ponovno mjeri.
5. Akreditacijski izvoz bez osobnih podataka i bez rangiranja studenata, samo agregat i ogledni anonimizirani rad uz pristanak.

### Krug 29, prijevod, terminologija i višejezični rad

Tržište: prijevodna memorija sprema segmente i prijevode, terminološka baza odobrene pojmove, stilski vodič pravila. Pogađanje memorije nije automatski točno, kontekst odlučuje.

Ductura ima sažetak na dva jezika u planu, nema prijevodni tijek.

Pravila:
1. Prijevod sažetka i rada segment po segment, izvor i prijevod usporedno, promjena izvora označava zastarjeli prijevod.
2. Terminološka baza kolegija i fakulteta: pojam, odobreni prijevod, zabranjena varijanta, primjer.
3. Prijevodna memorija samo vlastitog rada i odobrenih fraza fakulteta, ne tuđih radova.
4. Tko je preveo, čovjek ili deklarirani AI, i AI razina, zapisano uz segment.
5. Brojke, imena, citati i formule ne prevode se automatski, provjera razlike brojeva prije predaje.

### Krug 30, tipografija i prijelom završnog rada

Tržište: mikro-tipografija rješava udovice i siročad, rijeke razmaka, složene crtice, kratku zadnju liniju, plutajuće tablice i slike daleko od teksta. To pripada stranici, ne rukopisu, i mijenja se kad se tekst prije promijeni.

Ductura ima predložak fakulteta u planu, nema provjeru prijeloma.

Pravila:
1. Provjera prijeloma prije predaje: naslov sam na dnu, jedna linija na vrhu, tablica daleko od poziva, slika bez natpisa.
2. Hrvatsko dijeljenje riječi po pravopisu, bez dijeljenja imena, kratica i brojeva s jedinicom.
3. Neodvojivi razmak uz broj i jedinicu, citat i stranicu, inicijal i prezime.
4. Font ugrađen u PDF, znakovi č ć ž š đ i matematički znakovi provjereni u izvozu.
5. Tipografska provjera je savjet forme, ne ocjena sadržaja i ne znak procesa.

### Krug 31, upravljanje istraživačkim podacima i FAIR

Tržište: plan upravljanja podacima živ je dokument: što se prikuplja, gdje se čuva, etika i pristanak, kako se dijeli, repozitorij i trajni identifikator. FAIR ne znači sve javno, znači pronađivo i pristup uređen.

Ductura ima podatke i kod uz rad u planu, nema plan upravljanja podacima.

Pravila:
1. Kratki plan podataka uz završni i doktorski rad: vrsta, format, osjetljivost, pohrana, dijeljenje, rok čuvanja.
2. Pristanak ispitanika i anonimizacija provjereni prije analize, ne prije predaje.
3. Skup podataka s metapodacima, licencom i trajnim identifikatorom kad fakultet to traži.
4. Izjava o dostupnosti podataka u radu izvedena iz plana, ne slobodno izmišljena rečenica.
5. Osjetljivi podaci ne idu u AI razinu 3 ni u vanjski alat bez ugovora ustanove.

### Krug 32, AI pomoć nastavniku pri ocjenjivanju, upravljanje

Tržište: LSE i slične politike 2025.: transparentnost studentu, čovjek primarno čita i odlučuje, AI ne određuje ocjenu, ne zamjenjuje drugog ocjenjivača ni moderatora, ne detektira AI, rad se ne učitava u neodobren alat bez pristanka. Kalibracija na već ocijenjenom uzorku prije uporabe.

Ductura nema AI ocjenjivanje i ne treba ga u pilotu. Ako ikad dođe, pravila su ova.

Pravila:
1. AI prijedlog komentara samo, ocjenu uvijek upisuje nastavnik nakon vlastitog čitanja.
2. Student zna unaprijed koristi li nastavnik AI pomoć i za što, pristanak i odobreni alat ustanove.
3. Kalibracija na anonimiziranom uzorku kolegija, razlika prema ljudskoj ocjeni mjerena po kriteriju.
4. Skrivena uputa u studentskom tekstu tretira se kao podatak, ne naredba sustavu, nalaz se bilježi bez presude.
5. Revizija: prijedlog AI, odluka nastavnika i konačna ocjena odvojeno zapisani, žalba ide čovjeku.

### Krug 33, dugoročno čuvanje predanog rada

Tržište: OAIS paketi SIP AIP DIP, PDF/A za čuvanje, PREMIS metapodaci događaja i prava, otisak i periodična provjera cjelovitosti, trajni identifikator i stranica koja ostaje i kad se rad povuče.

Ductura ima potvrdu predaje s otiskom u planu, nema arhivski paket.

Pravila:
1. Arhivski paket predaje: rad PDF/A, izvorni strukturirani dokument, log, rubrika, deklaracija, potvrda, metapodaci.
2. Otisak svakog dijela i periodična provjera, oštećena kopija obnavlja se iz druge.
3. Prava pristupa i rok čuvanja u paketu, brisanje po ugovoru s zapisom.
4. Trajni identifikator predaje koji student može navesti, bez javnog otvaranja rada.
5. Izlaz iz ugovora: fakultet dobiva arhivske pakete u otvorenom obliku, proba obnove prije potpisa.

### Jedinstvene funkcije editora, 241 do 300

241. Način unosa kao evidencija, ne znak.
242. Govorni transkript odvojen od očišćenog teksta.
243. Čišćenje govora kao prijedlog s razlikom.
244. Hrvatski govor testiran na stručnim pojmovima.
245. Olovka nastavnika svrha potvrđena prije komentara.
246. Skica olovkom izvorni sloj uz prepoznati element.
247. Bez biometrije glasa i rukopisa za autorstvo.
248. WYSIWYM strukturirani dokument kao izvor.
249. JATS izvoz članka validiran shemom.
250. TEI izvoz humanističkog rada.
251. Metapodaci rada kao polja, financiranje i izjave.
252. Izvoz s verzijom izvora i otiskom.
253. Uvoz PDF-a označen kao rekonstrukcija.
254. Ishod programa vezan uz zadatak i rubriku.
255. Mapa kurikula uvedeno razvijeno demonstrirano.
256. Uzorak programa anonimiziran pravilom.
257. Zatvaranje petlje promjena nastave zapisano.
258. Akreditacijski izvoz bez osobnih podataka.
259. Prijevod segment po segment uz izvor.
260. Zastarjeli prijevod nakon promjene izvora označen.
261. Terminološka baza kolegija s primjerom.
262. Prijevodna memorija samo vlastitog rada.
263. Prevoditelj i AI razina po segmentu.
264. Provjera brojeva u prijevodu prije predaje.
265. Provjera prijeloma naslova i plutajućih elemenata.
266. Hrvatsko dijeljenje riječi bez imena i kratica.
267. Neodvojivi razmak broj jedinica citat stranica.
268. Font i hrvatski znakovi provjereni u PDF-u.
269. Tipografija savjet forme, ne znak.
270. Plan upravljanja podacima uz rad.
271. Pristanak i anonimizacija prije analize.
272. Skup podataka metapodaci licenca identifikator.
273. Izjava o dostupnosti podataka iz plana.
274. Osjetljivi podaci bez vanjskog AI alata.
275. AI komentar prijedlog, ocjena nastavnika.
276. Transparentnost AI ocjenjivanja studentu unaprijed.
277. Kalibracija AI prijedloga na uzorku kolegija.
278. Skrivena uputa u radu kao podatak, ne naredba.
279. Prijedlog odluka ocjena odvojeno zapisani.
280. Arhivski paket predaje OAIS oblik.
281. PDF/A rad uz strukturirani izvor i log.
282. Periodična provjera otiska arhive.
283. Prava i rok čuvanja u arhivskom paketu.
284. Trajni identifikator predaje bez javnog rada.
285. Proba obnove arhive prije ugovora.
286. Govorna sesija s kosturom, govor širi plan.
287. Olovka studenta za marginu, bilješka uz odlomak.
288. Semantička provjera strukture prije izvoza.
289. Ishod programa mjeren izravno iz rada, ne ankete.
290. Prijevod sažetka terminologijom fakulteta.
291. Prijelom provjeren na mobitelu i papiru odvojeno.
292. Podaci rada povezani s planom upravljanja.
293. Drugi ocjenjivač čovjek, AI ga ne zamjenjuje.
294. Arhiva predaje obnovljiva bez Ducture.
295. Način unosa u deklaraciji procesa.
296. Struktura rada strojno čitljiva za repozitorij.
297. Program vidi prazninu kurikula, ne krivi studenta.
298. Terminologija dosljedna kroz poglavlja i prijevod.
299. Tipografska greška ne mijenja ocjenu sadržaja.
300. Konačna provjera: unos, struktura, program, prijevod, prijelom, podaci, ocjenjivanje, arhiva.

### Izvori krugova 26 do 33

- Govorno pisanje Rambler: https://arxiv.org/pdf/2502.05612
- Olovka anotacija AnnotateGPT: https://vialab.github.io/AnnotateGPT/
- JATS jedan izvor: https://jatseditor.com/jatseditor-com-is-now-a-single-source-scholarly-publishing-platform-one-document-every-format/
- XML izdavanje OJS: https://www.ed.ac.uk/files/atoms/files/xml_publishing_in_ojs_-_project_summary_user_guide_0.pdf
- Program-level assessment: https://ericae.net/program-level-assessment-in-higher-education/
- Prijevodna memorija i terminologija: https://mozilla-l10n.github.io/localizer-documentation/misc/l10n_resources.html
- Tipografija prijeloma: https://torcul.com/guides/widows-and-orphans/
- Plan upravljanja podacima: https://www.radboudumc.nl/en/research/technology-centers/data-stewardship/faq/data-management-plan
- AI ocjenjivanje LSE: https://info.lse.ac.uk/staff/divisions/Eden-Centre/Assets-EC/Documents/AI-assisted-marking-Nov-2025/AI-assisted-marking-and-feedback-revised-post-EC-Nov-2025-Exec-Summary.pdf
- OAIS i PDF/A čuvanje: https://spatialturn.github.io/DataCuration/preservation.html

### Faze nakon krugova 26 do 33

Faza 0 i dalje prva. Faza 1 student: način unosa i tipografska provjera osnovna. Faza 2 nastavnik: olovka komentar. Faza 3 pisanje: prijevod sažetka, plan podataka. Faza 5 pilot: ishod programa i arhivski paket osnovni. Faza 6 i nakon plaćenog pilota: JATS TEI, program akreditacija, AI prijedlog komentara uz politiku ustanove, OAIS arhiva potpuna.

## Zašto stajem ovdje, krug 33

Stajem nakon kruga 33, ukupno 300 funkcija. Krugovi 26 do 33 dali su nova područja, ali sljedeće teme, način unosa, struktura, program, prijevod, prijelom, podaci, ocjenjivanje i arhiva, sada se granaju u varijante istih ekrana i ugovora. Novi krug dao bi novi naziv za uvjet koji već ima mjesto u fazama. Vrijednost je u fazi 0, pravom toku bez greške, i pilot mjerenju s profesorima i studentima.

Poštena granica: javni izvori i postojeći Ductura dokumenti, nije svježa provjera koda ni staginga. Jedinstveno znači kombinacija nije nađena u pregledanim izvorima, nije pravni dokaz novosti. Bez postotka AI i bez presude, AAI@EduHr nije odobren ni gotov.
