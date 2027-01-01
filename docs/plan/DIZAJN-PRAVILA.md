# Pravila dizajna Ducture

Primijeni [G86](RAZRADA-5.0.md#g86-jedna-sesija-objavljuje-provjerene-izmjene) i [G87–G106](ekrani/README.md). Prije rada provjeri nositelja grane i registar, a prije predaje pokreni `npm run ductura:verify -- <ID>` te zabilježi provjere koje nedostaju. Obuhvati i tablet od 820 px uz 390 i 1440 px, obje teme i relevantne prijelome. Privatne snimke zadrži u zaštićenom prostoru.

Vrijede za sve sesije koje rade na sučelju: radni stol komponente (HTML), Figmu i VIZ PR-ove u packages/ui. Odobrio vlasnik 30. 11. 2026. Uređuje Design Studio kroz PR u ovom repozitoriju; lokalni priručnik Design Studija samo je kopija.

Za popise, tražilice, izbornike, dijaloge i povratak vrijedi §7. Za ostalo vrijede §6 i §5 prije starijih primjera. U ostalim sukobima, prednost ima mirnoća svakodnevnog sučelja (§2/10). Što Figma ne može prikazati (pokret, tablične znamenke, prijelazi), određuje radni stol i opis komponente; u Figmi stoji bilješka.

## 0. Tokeni i osnova

| Token | Vrijednost |
|---|---|
| tekst | #faf9f5 |
| tekst-2 | #dedbd3 |
| tekst-3 | #a9a59c |
| Sky Blue, tamna tema | #55ACFF |
| Sky Blue, svijetla tema | #0066AD |
| plava | #8fb0e0 |
| tekst na glavnoj radnji (tamna / svijetla tema) | #101923 / #FFFFFF |
| staklo | rgba(36,36,34,.6), zamućenje 18 px |

- Slova: Instrument Sans (sučelje), Newsreader (naslovi).
- Ikone: Phosphor Light (MIT), ispuna, viewBox 256, boja `currentColor` (Daniel 30. 11.). Izvor: `@phosphor-icons/core` 2.1.1, mapa `assets/light`. Ikone glavnog dijela aplikacije biraju se iz kataloga [IKONE.md](IKONE.md) (Daniel 6. 12.); ikone trake ostaju.
- Radijusi (Daniel 30. 11.): lijeva staklena traka ima ravan desni rub, radijus 0 svugdje gdje je traka (ne 0 20 20 0). Lebdeće ploče ostaju zaobljene: obavijesti 20 px, izlet i izbornik avatara 16 px.
- Krivulje: ulaz `cubic-bezier(.2,.8,.2,1)`, izlaz `cubic-bezier(.4,0,1,1)`, pomak `cubic-bezier(.65,0,.35,1)`.
- Tokeni boja prelaze u OKLCH (§3/8); heks vrijednosti gore su polazne.
- Tema: zasad je odobrena samo tamna tema, i tokeni gore su tamni. Svijetli tokeni (podloga #faf9f5) dodaju se ovdje kad se odobri svijetla tema; do tada se dio §3/8 o svijetloj temi odnosi samo na nju.

### Boje stanja (operaterske ploče)

Četiri boje govore u kojem je stanju izmjerena vrijednost (DIZ-INFRA, OP-PLOCICE-STANJA; plan `OPERATER-EKRANI.md` §2). Žive u `packages/ui` `charts` (`--tone-*`) i ne koriste se ni za što drugo.

| Stanje | Riječ | Tamna tema | Kontrast prema ploči #2e2e2b | Svijetla tema | Kontrast prema ploči #faf9f6 |
|---|---|---|---|---|---|
| ok | U redu | #4fae7b | 4,98 | #2e7d55 | 4,77 |
| medium | Srednje | #5a94dc | 4,35 | #3a6fb8 | 4,81 |
| high | Visoko | #e08a3c | 5,10 | #b35f14 | 4,37 |
| critical | Kritično | #e8604f | 4,03 | #c23a2b | 5,07 |

- Boja stanja boji samo oznaku, stupac, luk ili liniju (najmanje 3 : 1). Tekst ostaje u boji teksta.
- Boja nikad ne stoji sama: uz nju je uvijek riječ stanja ili ikona.
- Zajednički prag za udjele: ispod 60 % u redu, ispod 80 % srednje, ispod 92 % visoko, inače kritično (`levelOfShare`). Mjera s vlastitim pragom navodi ga u planu svog ekrana.
- Stanje veze ili sastavnice nije izmjerena vrijednost i ne koristi ove četiri boje. Ima vlastitu oznaku (`StatusMark`) uz riječ: „Radi” je kvačica u boji `--synced`, „Nedostupno” križić u boji `--error`, a „Nije postavljeno” i „Nije provjereno” crtica u prigušenoj boji teksta.
- Boje serija na grafu nisu boje stanja i ne smiju im nalikovati.
- Svijetle vrijednosti su izmjerene unaprijed; vrijede kad se odobri svijetla tema.

### Pristupačnost (uvijek)

- Kontrast po WCAG 2.2 AA: tekst najmanje 4,5 : 1, veliki tekst, ikone i rubovi kontrola najmanje 3 : 1. CI provjerava axeom; pravilo se ne slabi.
- Izmjereno na staklu preko tamne podloge (#242422, s mišem #2e2e2b): tekst 14,8 i 12,9; tekst-2 11,2 i 9,8; plava 7,0 i 6,1. Nova boja ili prozirnost ulazi tek kad prođe isti izračun. Kontrast za tekst-3 na staklu tek treba izmjeriti kao za ostale; brojke još nema.
- Fokus je uvijek vidljiv (`:focus-visible`): prsten 2 px bojom teksta uz razmak od 2 px bojom podloge, oko cijelog elementa i ploče koju otvara. Fokus se nikad ne skriva bez zamjene.

### Izbor prikaza (kapsula)

Izvorni uzorak od 30. studenoga vrijedi samo gdje ga §6 i §7 nisu zamijenili. Izbor prikaza (filtar od 2 do 5 mogućnosti, npr. Sve, Ovaj tjedan, Predano) je kapsula s kliznom podlogom (Daniel 30. 11., stol `stol-izbor.html`, varijanta 1). Kartice s podcrtom, čipovi i padajući izbor se za to ne koriste.

- Kapsula: unutarnji razmak 4 px, radijus 14 px, podloga rgba(20,20,19,.35), rub inset 1 px rgba(250,249,245,.08).
- Gumb: visina 36 px, razmak 0 16 px, radijus 10 px, Instrument Sans 500 14 px; broj 12,5 px, tablične znamenke, boja tekst-3.
- Tekst: neodabrano tekst-3 (#a9a59c), mišem tekst-2, odabrano tekst.
- Klizna podloga: rgba(250,249,245,.1), sjaj inset 0 1px rgba(255,255,255,.08), sjena 0 4px 14px -6px rgba(0,0,0,.5). Pomak 300 ms krivuljom pomaka; uz smanjeno kretanje bez animacije.
- Tipkovnica: strelice mijenjaju izbor, fokus prema §0 Pristupačnost. Na mobitelu se kapsula pomiče vodoravno unutar sebe, stranica ne.
## 1. Deset pravila sučelja

Izvor: video „10 Design tips for better UI/UX” (theecommguy, Instagram). U videu je devet savjeta. Deseti autor šalje samo u poruci, pa je deseto pravilo naše. Pravila vrijede za svaku komponentu na radnom stolu komponenti, za Figmu i za VIZ PR. Svaki stol pokazuje gdje se pravilo primjenjuje, ili navodi zašto se ne primjenjuje.

1. **Puls kao potvrda.** Nakon uspjele radnje (spremi, predaj, kopiraj) element na kojem je radnja jednom kratko pulsira, oko 300 ms, i prikaže se tekst stanja („Spremljeno”). Nema zasebne skočne poruke za ono što se vidi na mjestu.
2. **Širi se isti element.** Kad nešto otvara više sadržaja, širi se element koji je korisnik dirnuo: gumb postaje ploča, a redak postaje detalj. Novi prozor se ne pojavljuje negdje drugdje. Primjeri su izlet i izbornik avatara, koji izlaze iz ruba trake.
3. **Zamjena ikona uz pretapanje i zamućenje.** Kad se ikona mijenja (kopiraj → kvačica, zvono → zvono s točkom), stara nestaje, a nova se pojavljuje istodobno. Obje kratko prolaze kroz zamućenje (oko 4 px) i skaliranje (0,8 → 1), ukupno oko 200 ms. Nikad tvrda zamjena. Skaliranje od 0,8 vrijedi samo za zamjenu ikona; ploče i izbornici kreću od 0,95 (§2/4).
4. **Gumeni otpor na rubu.** Povlačenje preko granice ide sa sve većim otporom, pa se element vrati na granicu. Vrijedi za rub trake (64–300 px), klizače i povlačive ploče. Popisi se ne zaustavljaju naglo.
5. **Otkrivanje maskom.** Novi sadržaj se otkriva maskom (`clip-path`) iz smjera iz kojeg dolazi: izlet s lijeva, padajući izbornik odozgo. Ne pojavljuje se cijeli odjednom kroz prozirnost.
6. **Usmjeri pažnju.** Kad je jedna stvar važna (dijalog, predaja, prvi korak), pozadina modalne potvrde se blago zatamni bez zamućenja, a nemodalni izbornici zadrže vidljiv sadržaj (§7), a ta stvar ostaje oštra. Istodobno je naglašena samo jedna stvar.
7. **Fittsov zakon.** Česte radnje su velike i blizu mjesta gdje je pažnja. Mete su najmanje 44 × 44 px. Glavna radnja je uz sadržaj na koji se odnosi, a ne u dalekom kutu. Opasne radnje (Odjava, Obriši) su odvojene od čestih.
8. **Hickov zakon.** Što manje izbora odjednom. Najviše 4–5 glavnih stavki, rijetko u skupinu koja se otvara, a jedna glavna radnja po ekranu. Ostalo se otkriva tek kad zatreba.
9. **Dohertyjev prag.** Odgovor na svaku radnju dolazi unutar 400 ms. Ako podaci kasne, odmah se pokaže stanje (kostur, pritisnut gumb, optimistična promjena), a pravi sadržaj stiže poslije. Korisnik nikad ne gleda nepromijenjen ekran.
10. **Pokret nije jedini nositelj značenja (naše).** Svaki pokret iz pravila 1–6 ima inačicu bez pokreta za `prefers-reduced-motion`. Potvrda, otvaranje i fokus moraju se razumjeti i bez animacije: kroz tekst, boju, obrub i `aria-live`. Animacija traje najviše 300 ms i ne blokira sljedeći klik.

## 2. Deset pravila pokreta

Izvor: drugi video istog autora, „10 design tips for better UI/UX (in under 50 seconds)”. Dopunjuje §1 i vrijedi na isti način (radni stol, Figma, VIZ PR). Kad se dva pravila sukobe, prednost ima pravilo 10 ispod: mirnoća svakodnevnog sučelja.

1. **Redci popisa ulaze stupnjevano.** Svaki redak kasni 30–40 ms za prethodnim, a ukupno se stupnjuje najviše prvih 8 redaka. Ostali ulaze zajedno s osmim. Ne vrijedi za ponovno učitavanje istog popisa.
2. **Padajući izbornici i izleti u 250 ms.** Otvaranje traje 150–250 ms, nikad dulje. Vrijedi za izbornik avatara, izlet, padajuće popise i skočne ploče.
3. **Izlaz je kraći od ulaza.** Zatvaranje traje otprilike dvije trećine ulaza (npr. 250 ms ulaz, 150 ms izlaz). Odgoda prije zatvaranja (npr. 200 ms kod izleta) nije trajanje animacije i ostaje.
4. **Skočna ploča kreće od 0,95, ne od 0.** Ulazi sa skaliranja 0,95 → 1 i prozirnosti, iz točke iz koje izlazi (`transform-origin` prema gumbu ili rubu trake). Uz masku iz §1/5 skaliranje ostaje 0,98–1.
5. **Gnječenje i rastezanje, jedva vidljivo.** Pritisak smije skupiti element na 0,97 i otpustiti ga natrag, a povlačenje ga smije malo izdužiti. Nikad vidljivo gumeno izobličenje teksta.
6. **Najava.** Samo kod velikih pomaka (traka se širi, ploča izlazi preko ekrana): kratko, oko 60 ms, malo kretanje u suprotnom smjeru ili zatezanje prije glavnog pokreta. Kod gumba i redaka nema najave.
7. **Dovršetak pokreta.** Dijelovi se ne zaustavljaju istodobno. Sadržaj ploče stiže 40–60 ms nakon same ploče, a sjena i sjaj se smire zadnji.
8. **Pokret po luku.** Samo kad element putuje preko ekrana (npr. kartica koja odlazi u traku ili u Spremljeno). Ide po blagom luku, ne ravnom crtom. Svakodnevna otvaranja na mjestu ostaju ravna.
9. **Ease-in-out za pomake, ease-out za ulaze.** Element koji se pomiče s mjesta na mjesto (svjetlost aktivne stavke, klizač teme) koristi `cubic-bezier(.65,0,.35,1)`. Ulazi koriste `cubic-bezier(.2,.8,.2,1)`, izlazi `cubic-bezier(.4,0,1,1)`. Linearno samo za vrtnju učitavanja.
10. **Bez odskakanja u svakodnevnom sučelju.** Dijalozi, izbornici, izleti, gumbi i popisi ne odskakuju i nemaju opruge s prebačajem. Iznimka je jedan kratki puls potvrde (§1/1) i uskakanje nove značke, jednom.

Sve vrijedi uz `prefers-reduced-motion`: tada ostaju samo prozirnost i boja, a trajanje je najviše 100 ms (§1/10).


## 3. Pravila oblika, teksta i boje

Izvor: dva videa istog autora, „20 Design Terms You Should Know” i „20 Practical Design Tips” (charles.unemployed, Instagram). Izabrano je ono što pristaje Ducturi. Vrijedi kao §1 i §2 (radni stol, Figma, VIZ PR). Izostavljeno je s razlogom: „tekst puni pola gumba” i „razmak = visina malog teksta” su previše kruti, veliki CTA vrijedi samo za javnu naslovnicu, a combobox je obrazac komponente i radi se kad dođe na red.

1. **Pokret kreće iz okidača.** Izbornik, izlet i skočna ploča rastu iz elementa koji ih je otvorio (`transform-origin` prema okidaču) i vraćaju se u njega. Nikad iz sredine ekrana.
2. **Pokret se smije prekinuti.** Otvaranje, zatvaranje i miš rade prijelazima (`transition`), ne jednokratnim `@keyframes`, pa se pokret usred puta okrene bez skoka. Keyframes samo za puls potvrde, vrtnju učitavanja i pojavu ikone u glavnom dijelu ([IKONE.md](IKONE.md), Daniel 6. 12.).
3. **Raspored ne skače.** Kostur je iste veličine kao sadržaj koji dolazi. Gumb ne mijenja širinu kad se vrti ili kad promijeni tekst. Slike i grafikoni imaju unaprijed zadan omjer. Značka i broj ne pomiču susjede.
4. **Optimistično samo ono što se lako vrati.** Odmah se prikazuje promjena za male povratne radnje (označi pročitano, spremi u Spremljeno, preimenuj). Ocjena, predaja, evidencija, prava i brisanje uvijek čekaju potvrdu poslužitelja i do tada pokazuju stanje učitavanja. Kad optimistična promjena padne, vraća se uz poruku na istom mjestu.
5. **Element raste u sljedeći prikaz.** Kad kartica vodi na stranicu (kolegij, zadatak), ista kartica se proširi u zaglavlje te stranice (`view-transition-name`). Bez toga, i uz `prefers-reduced-motion`, samo pretapanje.
6. **Tipografija.**
   - Naslovi s proredom 1,1–1,2, tekst 1,5.
   - Iznad naslova je više prostora nego ispod: naslov pripada onome ispod sebe.
   - U naslovima i kratkim odlomcima nema jedne riječi u zadnjem retku (`text-wrap: balance` za naslove, `pretty` za tekst).
   - Dugi tekst je poravnat lijevo i ima 60–75 znakova u retku. Centriraju se samo kratki naslovi i prazna stanja.
   - Elementi u istom retku poravnati su po osnovnoj crti teksta, ne po sredini kutije.
   - Veliki naslovi u Newsreaderu imaju blago stisnut razmak slova (oko −0,01 em). Sitna velika slova i oznake imaju blago razmaknut.
   - Ikona u krugu ili gumbu centrira se optički, ne matematički.
7. **Tekst.**
   - Sve je malim početnim slovima, osim prvog slova i imena (sentence case).
   - Tekst u tijelu je normalne debljine (400). Naglasak je 500, a 600 samo za brojke i oznake.
   - Gumb kaže što radi: „Spremi ocjenu”, „Predaj esej”, a ne „U redu” ili „Potvrdi”.
   - Natpis polja uvijek stoji iznad polja. Placeholder je samo primjer i nikad jedini natpis.
8. **Boje.**
   - Tokeni se definiraju u OKLCH-u, da svjetlije i tamnije inačice imaju istu jačinu.
   - Izvedene boje za fokus i prelazak mišem slijede Sky Blue iz §7.
   - U tamnoj temi boje su prigušenije i manje zasićene nego u svijetloj.
   - Sive su toplo tonirane prema podlozi (#faf9f5, #232322), nikad čisto sive i nikad plavkaste.
   - Tekst glavne radnje mora imati kontrast barem 4,5 prema 1.
9. **Brojke.** Tablične znamenke (`tabular-nums`) svugdje gdje se brojke mijenjaju ili su u stupcu. U tablicama su brojke poravnate desno, a tekst lijevo.
10. **Odvojenost, prazna stanja i rubovi.**
    - Opasne radnje (Obriši, Odjava, Povuci predaju) su prostorno odvojene od Spremi i nikad nisu glavni gumb.
    - Prazno stanje kaže zašto je prazno i nudi idući korak ako postoji („Nema otvorenih rokova.” nema gumb jer nema što napraviti).
    - Na mobitelu traka, dno i plutajući dijelovi poštuju sigurno područje (`env(safe-area-inset-*)`).

## 4. Odluke prije redizajna (Daniel 30. 11.)

Izvor: Figma „Ductura · pregled stanja”, stranica Odluke („Deset pitanja prije redizajna”). Ovdje su odluke 1, 3, 4 i 7–10. Pitanja 2, 5 i 6 nisu dio ovog popisa.

1. **Sadržaj je staklo (1A).** Kartice i ploče sa sadržajem su staklene, kao i ljuska. To mijenja dio D-188 prema kojem je sadržaj na papiru. Orkestrator to upisuje kao novu odluku u DECISIONS.md. Za glavnu radnju i odabir primijeni §7.
2. **Gustoća po ulozi (3C).**
   - Student ima prozračan prikaz: razmak 24 px, tekst 16 px, redak 56 px.
   - Nastavnik, mentor, administrator i operater imaju zbijen prikaz: razmak 12 px, tekst 14 px, redak 40 px.
   - Uloga se čita iz `data-role` na stranici. Tokeni su `--dens-gap`, `--dens-text` i `--dens-row`.
   - Mete ostaju najmanje 44 px i u zbijenom prikazu (§1/7).
3. **Tablica postaje kartice (4A).** Na uskom ekranu, do 640 px, svaki redak tablice postaje jedna staklena kartica (provjereno na 390 px). Naslov kartice je imenska ćelija. Ostale vrijednosti stoje ispod imena svojeg stupca.
4. **Redak popisa (7A).** Redak ima ime, a ispod njega redak s pojedinostima. Desno su oznaka stanja i radnja. Između redaka je crta od 1 px, a nakon zadnjeg retka nema crte. Na mobitelu radnja prelazi ispod teksta i zauzima punu širinu.
5. **Sekcija je staklena ploča (8A).** Svaka sekcija stranice je staklena ploča. Naslov sekcije je u Newsreaderu, a između blokova je razmak od 24 px.
6. **Jedna glavna radnja i „Više” (9A).** Kartica ima jednu glavnu radnju. Ostale radnje su u izborniku „Više”. Opasne radnje dolaze zadnje i odvojene su crtom (§3/10).
7. **Polja (10A).** Polje je visoko 44 px i zauzima punu širinu stupca. Natpis stoji iznad polja (§3/7).

Odluke 1, 3 i 6 mijenja §5/3 (Daniel 17. 12.): sadržaj više nije u karticama. Odluku 5 mijenja §5/3 (Daniel 18. 12.): sekcija nema okvir.

## 5. Odluke 17. 12. (Daniel)

1. **Svaki gumb se lagano miče.** Vrijedi za sve gumbe u aplikaciji, osim u editoru.
   - Na prijelaz mišem gumb se podigne za 1 px (samo na uređajima s mišem).
   - Na pritisak se skupi na 0,97 i vrati se (§2/5).
   - Uz `prefers-reduced-motion` nema pomaka, ostaje samo promjena boje.
   - Onemogućen gumb se ne miče.
2. **Izbornik u stranici gura sadržaj prema dolje.** Izbornik ili ploča koju otvara gumb u stranici (prijedlozi pretraživanja, kalendar u polju datuma, obavijesti) otvara se u toku stranice, ispod svojeg gumba, i pomiče ono što slijedi. Nikad ne prekriva tekst.
   - Otvaranje 210 ms, zatvaranje 140 ms (§2/2, §2/3), rastom visine i prozirnošću; zatvoren izbornik je `inert`.
   - Preko sadržaja ostaju samo izbornici alatne trake opisani u §7 te sljedeće površine — izbornik desnog klika, traka alata nad odabranim objektom, dijalozi, ladice, vodič, izbornici u uskim zaglavljima i bočnim trakama (traka, avatar, povećalo pretraživanja u zaglavlju) te skočne ploče editora.
3. **Bez kartica.** Sadržaj se više ne slaže u kartice. Mijenja §4/1, §4/3 i §4/6.
   - Popis je niz redaka prema §4/4: ime, ispod pojedinosti, desno stanje i radnja, između redaka crta od 1 px.
   - Sekcija nema okvir (Daniel 18. 12., mijenja §4/5): to je naslov i redci ispod njega, a sekciju od sljedeće dijeli crta od 1 px. Nema stakla, ruba, zaobljenja ni sjene. Staklenu ploču zadržava samo izgled „Staklo” iz postavki prikaza. Unutar sekcije nema kartica jedna do druge ni kartice u kartici.
   - Iznimke koje zadržavaju svoju površinu: dijalozi, ladice, skočne ploče, editor i brojke na operaterskim pločama (mjerni podaci, ne sadržaj).
   - Tablica na uskom ekranu (do 640 px) postaje niz redaka iste građe, ne kartice.
   - Redak ima jednu glavnu radnju; ostale su u izborniku „Više” (opasne zadnje, odvojene crtom).
4. **Otvoren redak ne posivi (Daniel 18. 12.).** Siva podloga na prijelaz mišem označava samo zatvoren redak. Kad se redak otvori u detalj, detalj stoji u istom retku bez sive podloge i bez okvira; od susjeda ga dijeli samo crta od 1 px.

## 6. Izgled A: grafit (Daniel 26. 12.)

Studentski i nastavnički ekrani slijede [izgled-a/README.md](izgled-a/README.md) i slike u toj mapi. Mijenja staklo iz §4/1, kapsulu iz §0 (Izbor prikaza) i radnju ispod teksta na mobitelu iz §4/4: podloga je jednobojna, filtar izvan obrazaca iz §7 ostaje redak riječi s plavom crtom, a radnja stoji desno u istom retku. Bočna traka i zaglavlje na mobitelu ostaju kakvi jesu.

## 7. Popisi, izbornici i dijalozi u aplikaciji

### Globalni standard v153 · G81–G83

Odluka vlasnika od 30. prosinca 2026. obuhvaća sve postojeće i buduće ekrane svih uloga, uključujući studenta, nastavnika i administratora. **Moji zadaci** su uzor za gustoću prikaza, poravnanja, hijerarhiju, tražilicu, alatnu traku, dijaloge, fokus i povratak. Ekran zadržava vlastite podatke, ovlasti i radnje. Za boju i ove obrasce §7 ima prednost pred starijim snimkama, D-188 i prilozima.

- **G81 · Sky Blue.** Zadani naglasak je #55ACFF na tamnoj podlozi uz tekst #101923. Na svijetloj podlozi koristi #0066AD uz bijeli tekst. Za prelazak mišem koristi #83C3FF odnosno #004E90. Koristi zajedničke tokene za glavnu radnju, odabir, ikone radnji i fokus. Sačuvaj osobni izbor teme, značenje upozorenja, grešaka i razlikovanje kolegija. Promjena boje ne mijenja geometriju.
- **G82 · Napredak.** Za poznat omjer dovršeno / ukupno ograniči postotak na 0–100 i kontinuirano interpoliraj u sRGB između točaka 0, 25, 50, 75 i 100 %. Tamna tema redom koristi #98A1AF, #94BCE9, #55ACFF, #31CECB i #57D997. Svijetla koristi #626F80, #416DA4, #0066AD, #007675 i #087344. Odmah uskladi popis, detalje, korake i trake u oba smjera. Sačuvaj broj, tekst ili pristupačnu oznaku. Nepoznat cilj ostaje neodređen. Pravilo ne obuhvaća statističke grafikone, obične brojke ili klizače.
- **G83 · Prvi ulazak.** Student otvara Moje zadatke u prikazu Popis na svim širinama. Na širokom ekranu zadrži detalje desno. Sačuvaj korisnikov spremljeni odabir i početne stranice drugih uloga.

Kod svake izmjene postojećeg ekrana provjeri i ukloni odstupanja. Za svaki novi ekran provjeri pravila prije prihvaćanja. U evidenciju upiši ulogu, ekran, širinu, rezultat, odstupanje i poveznicu na dokaz. Referentne širine su 390, 820 i 1440 px, uz provjeru prijeloma i tipkovnice. Provjeri kontrast, odabir, prazno stanje, pogrešku, dijalog i povratak. Provjeri 0, 1, 25, 50, 75, 99 i 100 % te povratak s dovršenog koraka. Usklađenost cijelog inventara zahtijeva zasebne dokaze po ekranu.

Dopuna od 30. prosinca 2026. Vrijedi za studenta, nastavnika i administratora u prototipu i u WEB-u. Zajedničke komponente u `packages/ui` nose pravila prikaza. Ekran određuje podatke, dostupne radnje, ovlasti i zadane vrijednosti. Prije izrade provjeri postojeću komponentu i proširi je samo kad je potrebno. Zadrži uređivač, navigaciju i posebne ovlasti pojedine uloge.

### Raspored

- Uzor za tražilicu i alatnu traku su **Moji zadaci**. Povećalo, neutralan tekst i tanka donja crta čine jedno polje bez plave ispune. Fokus mora ostati vidljiv. Na mobitelu povećalo otvara unos pune širine. Dok se mijenja kategorija, tražilica ostaje na mjestu.
- Kategorije sadržaja s brojevima i naredbe **Filtri, Poredaj, Prikaz** imaju različite uloge. Kad su tri kategorije iznad triju naredbi, poravnaj središta stupaca. Aktivnu kategoriju označi jednom pomičnom podlogom. Izostavi dodatnu crtu ispod ikone. Brojeve grupa poravnaj u zajedničkom stupcu i pri sažimanju.
- Popis je zadan. Ponudi kompaktno, mrežu, tablicu ili kalendar samo ako odgovaraju podacima i imaju provedene radnje. U mreži kartica predstavlja jedan zapis. U ostalim prikazima odvoji cjeline tankom crtom. Bez dodatnih okvira unutar kartice. Centriraj kratke izbore i brojke, a naslove i odlomke poravnaj za čitanje.
- Kad ima mjesta, detalj je desno iza tanke crte. Kad sadržaj više ne stane, otvori detalj u jednom stupcu s jasnim povratkom. Provjeri stvarnu širinu prostora uz bočnu traku, obje orijentacije tableta i otvorenu tipkovnicu.

### Izbornici s neposrednim pregledom

- Izbornik alatne trake otvara se uz svoj gumb s malim pokazivačem. Zadrži popis vidljiv bez zamućenja i bez pomicanja pri prelasku preko opcija. Ako nema prostora, koristi ploču s dostupnim naslovom, zatvaranjem i radnjama. Pomiče se samo sadržaj koji ne stane. Za obične sekcije koje se šire i dalje vrijedi §5/2.
- Na mišu privremeno prikaži učinak izbora. Odlazak bez odabira vraća prethodno stanje. Klik, dodir ili tipkovnica odmah primjenjuju izbor. Spremanje zadanog prikaza zasebna je radnja. Pregled nikada ne zapisuje postavke niti šalje podatke. Kratka tekstna radnja ističe se bojom teksta i ikone, cijela kartica samo kad je cijela aktivna.
- Filtre organiziraj po stvarnim svojstvima podataka. Pokaži aktivne skupine, broj rezultata i čišćenje filtara. Kod recenzija to su kolegij, status i rok ili datum. Poredak ima razumljiv naziv i oznaku odabira. Prikaz nudi skicu rasporeda i tekst, zatim grupiranje i dostupne bočne detalje. Vraćanje zadane vrijednosti mijenja samo otvorenu skupinu.
- Koristi [zajedničke ikone](IKONE.md) i [postojeće animacije](globalne-animacije/README.md). Primijeni smanjeno kretanje. Interakcija ne čeka animaciju.

### Dijalozi i sigurnost unosa

- Izbornik ima imenovan okidač i stanje otvorenosti. Escape zatvara samo najviši otvoreni sloj. Kod modalne potvrde naslov opisuje posljedicu, fokus počinje na sigurnoj radnji i ostaje unutar dijaloga. Po zatvaranju vrati fokus na okidač ili smisleno zamjensko mjesto ako ga više nema. Opasna radnja je posljednja i jasno imenovana. Klik izvan ili Escape nikada ne potvrđuju gubitak rada.
- Boja teksta i podloge dolaze iz istog para u temi. Papir rada ne određuje pozadinu dijaloga. Stil glavne radnje ovisi o njezinoj ulozi u sučelju, ne o HTML tipu gumba. Provjeri svaki korak zasebno prema §0, uključujući gumb koji otvara potvrdu i gumb unutar potvrde. Dodirna meta ostaje najmanje 44 × 44 CSS px.
- Kod nespremljenog unosa zaštiti izlazak i povratak nakon pogreške. Skicu veži uz račun, ulogu, zapis i reviziju prema postojećim pravilima pohrane. Promjena širine ili povratak iz proširenog rada zadržavaju odabir, položaj i sadržaj. Kad zapis napusti popis nakon uspješne radnje, vrati se na popis s istim upitom i poretkom. Ne otvaraj drugi zapis bez odabira.

### Prihvat

U opisu promjene poveži [provjere za otvorena stanja](globalne-animacije/04_PROVJERE.md#otvorena-stanja) s postojećim testovima. Novi ekran navodi samo posebnosti i opravdana odstupanja. Snimka prototipa nije dokaz da WEB ima istu funkciju. Ova pravila ne mijenjaju tok predaje, API ni red provedbe.

### Trajna evidencija promjena

Ovaj odjeljak vrijedi za postojeće i buduće ekrane. Pri svakoj doradi ili pregledu sučelja izvršitelj sam provjerava može li se nalaz ponoviti na još jednom ekranu ili u drugoj ulozi. Ne čeka poseban podsjetnik vlasnika.

1. Pronađi postojeće pravilo i test. Ako je ponašanje već opisano, dopuni njegov test ili dokaz. Ako nedostaje, dopuni odgovarajući odjeljak ovog dokumenta i poveži provjeru iz skupine G03, G06 ili M07. Posebnost samo jednog ekrana ostaje u planu tog ekrana.
2. U istom radnom zadatku uz promjenu WEB-a pripremi povezani PR u `ductura/.github` za novu zajedničku odluku. U opisu oba PR-a navedi poveznice, obuhvat, uloge i scenarij provjere. Ako zapis nije moguć, u predaji označi otvorenu stavku i razlog. Ne stvaraj duplikat ako je isti zadatak već otvoren.
3. Provjeri postojeće ekrane koji koriste istu komponentu. Evidentiraj gdje je provedeno i gdje tek treba primijeniti. Nove ekrane provjeri prije prihvata. Starije proturječno pravilo izričito ograniči ili označi zamijenjenim. Promjenu odobrenog smjera prvo označi kao prijedlog.
4. Uz rezultat provjere zabilježi datum, odluku, područje primjene, zamijenjeno pravilo ako postoji, test i stanje provedbe. Razlikuj plan, prototip i provjerenu aplikaciju. Usklađenje dokumentacije samo po sebi ne zatvara zadatak u WEB-u.

| Datum | Odluka | Obuhvat | Provjera | Stanje |
|---|---|---|---|---|
| 30. 12. 2026. | Aktivna glavna radnja ostaje čitljiva nakon promjene tipa gumba. | Svi višekoračni obrasci u obje teme | G06a | Uočeno na studentskim recenzijama v150. Potvrditi po komponenti u WEB-u. |
| 30. 12. 2026. | Potvrda gubitka skice zadržava fokus i vraća ga na okidač. | Svi obrasci sa skicom | G06b | Uočeno na studentskim recenzijama v150. Potvrditi u WEB-u. |
| 30. 12. 2026. | Očuvaj sadržaj i identitet zapisa pri povratku. | Čitanje rada i popisi kojima se mijenja sastav | M07a, M07b | Provjeriti primjenjive rute WEB-a. |

### G84 · Provjera od prototipa do stvarnog rada

Za sve uloge vrijede [četiri faze iz kanonskog plana](RAZRADA-5.0.md#g84-četiri-faze-provjere-ekrana). U kartici ekrana poveži svaku relevantnu radnju s dokazom. Zapiši odvojeno što je viđeno u prototipu, što na WEB-u i što je potvrdio stvarni server s bazom.

1. Usporedi prototip i isporučeni WEB na istim širinama i stanjima. Provjeri podatke, raspored i dostupnost radnji.
2. Popiši gumbe i prečace. Za svaki provjeri stvarnu radnju, lokalni učinak ili poziv i odgovor API-ja. Provjeri i izostanak nedopuštenih operacija.
3. Provjeri stvarno spremanje, ponovno učitavanje, točnost podataka i zaštitu od dvostrukog slanja.
4. Odvoji dvije sesije i provjeri drugi uređaj, zastarjelu izmjenu i podatke koji trebaju ostati lokalni. Navedi je li potrebno osvježavanje.
5. Provjeri razmjenu između uloga u oba smjera, primjerice zahtjev, povlačenje, odluku nastavnika i novi rok vidljiv studentu.
6. Provjeri pogreške, gubitak veze, prikaz nespremljenog stanja i oporavak bez gubitka ili dupliciranja podataka.
7. Ponovi tok na stvarnom serveru i PostgreSQL-u s migracijama u izoliranom okruženju. Navedi simulirane vanjske usluge i stvarno ispitane uređaje. U dokaz ne uključuj tajne ni osobne podatke.

### G85 · Usporedba prije spajanja

Uz [G85](RAZRADA-5.0.md#g85-jedna-integracija-do-podudarnosti) vodi po jedan redak za svaku kombinaciju uloge, stanja i širine.

| Uzor i snimka | WEB SHA i snimka | Radnja i učinak | Razlika i rješenje | Ponovni test | main SHA i dokaz |
|---|---|---|---|---|---|
| Verzija, uloga, podaci, širina | Isti prikaz i veličina | UI, API ili uređaj | Otvoreno, riješeno ili odobrena iznimka | Poveznica na rezultat | Potvrda nakon spajanja |

Obuhvati početno, prazno, otvoreno i učitano stanje, pogrešku, dugi sadržaj i povratak. Provjeri dodir, tipkovnicu, pomicanje i dostupnost glavne radnje. Izdvoji promjenjive datume i podatke u usporedbi bez skrivanja pogrešaka rasporeda. Sačuvaj pokrivenost testova i ograničenja opsega.
