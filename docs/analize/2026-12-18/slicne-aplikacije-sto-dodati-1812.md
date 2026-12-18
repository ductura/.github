# Slične aplikacije u svijetu: što Ductura još treba (18. 12.)

Izvori:
- Danielov dokument „Slične aplikacije u svijetu” (1385 redaka, pročitan cijeli);
- usporedba s `red.json` (2506 zadataka; `scratchpad/dok-funkcije-vs-red.md`);
- neovisno web istraživanje propuštenog (`scratchpad/istrazivanje-promaklo.md`).

## Stanje

Dokument predlaže 97 funkcija:
- 45 je već u redu;
- 27 djelomično;
- 25 ih nema, od čega je 17 svjesno izvan smjera (AI postotak, detektori, kamera, vlastiti lockdown, student plaća) ili poslovno.

Jezgra je pokrivena: reprodukcija, sažetak procesa, zastavice, usmeni razgovor, plan dorade, vršnjačka recenzija, provjera postojanja izvora, AI razine po zadatku i fakultetu, oznaka „dorađeno”, Dabar otisci, izvoz, uvoz iz Zotera i pitanja za obranu (SRV-PREDANO-2).

## Prijedlog: novi zadaci (A = prije pilota, B = nakon pilota)

| # | Zadatak | Uzor | Zašto | Faza |
|---|---|---|---|---|
| 1 | LTI 1.3 alat za Merlin/Moodle: prijava, zadatak, povrat ocjene | Thesisfic, FeedbackFruits, Clarity | Fakulteti kupuju kroz LMS. Danas imamo samo Merlin ZIP. | A |
| 2 | Izjava o AI-ju obvezna i kad AI nije korišten, s kratkom refleksijom | AIAS/La Trobe, Greenwich, Utrecht | Izjava „nisam koristio” je dokaz. Danas se izjava traži samo uz korištenje. | A |
| 3 | Kategorije podudaranja u izvještaju sličnosti: citirano ispravno, citirano bez navodnika, necitirano, vlastiti raniji rad | Citewall, Turnitin | Umjesto jednog postotka nastavnik vidi što je stvarno problem. Prirodno za „bez postotaka”. | A |
| 4 | Student prije roka vidi vlastiti izvještaj sličnosti i ispravi nacrt (ograničen broj provjera) | UNISA, Process Feedback, Turnitin Draft Coach | Odgoj umjesto kazne, manje žalbi. | A |
| 5 | Izvor zalijepljenog teksta: Word, web, drugi dokument u Ducturi, vlastiti nacrt | Cadmus | Danas znamo da je zalijepljeno, ne i odakle. Izvor uklanja većinu lažnih znakova. | A |
| 6 | Dopuštena AI razina vidljiva u zadatku prije pisanja i u editoru | Writable, Sydney two-lane | Student zna pravilo prije prvog slova. | A (provjera; možda je već u IDE-*) |
| 7 | Provjera popisa literature: postoji li izvor (CrossRef/OpenAlex, uz Hrčak), je li povučen (Retraction Watch) | CheckIfExist, Zotero | Izmišljene reference su glavni trag AI-ja 2025.–2026. Hrvatski izvori su slijepa točka svih stranih alata. | A (proširenje postojeće provjere) |
| 8 | Anonimno ocjenjivanje (ime skriveno dok se ne objave ocjene) | Canvas, Gradescope, WISEflow | Standard u EU ocjenjivanju, traže ga pravilnici. | A |
| 9 | Statistika po kriteriju rubrike i izmjena kriterija nakon ocjenjivanja s automatskim preračunom | Gradescope, SpeedGrader | Nastavnik vidi gdje cijela grupa griješi. Ispravak bez ponovnog ocjenjivanja. | B |
| 10 | Kalibracija vršnjačke recenzije i ocjena kvalitete recenzije | Peerceptiv, Kritik, Eli Review | Bez kalibracije vršnjačke ocjene nisu pouzdane. Dopuna V19-RECENZIJA. | B |
| 11 | Kohortna trijaža: grupiranje radova po razini traga (mirno, za pogledati), bez crvenih zastavica | Cadmus | Nastavnik sa 100 radova zna gdje početi. | B (nakon praga znaka, LAB t. 7) |
| 12 | Glasovni komentar uz odlomak, s transkriptom i EU pohranom | SpeedGrader, Panopto | Studenti najbolje primaju glasovnu i video povratnu informaciju. | B |
| 13 | Hrvatski korpus: Hrčak i privatna arhiva radova fakulteta, a dugoročno međufakultetski indeks otisaka bez dijeljenja teksta | JSA (PL), Theses.cz, İntihal, EagleScan | Lokalni korpus pobjeđuje globalni, a studenti kopiraju domaće radove. | B (dopuna IDE-F4-SRV-DABAR-OTISCI) |
| 14 | Pseudonimizacija teksta prije slanja AI modelu (imena, JMBAG) | Thesisfic | GDPR i DPIA. Manji rizik za fakultet. | A (kritično) |
| 15 | Učitavanje Office provenance oznake (C2PA) pri uvozu .docx, samo kao pomoćni podatak | Microsoft MC1575972 (stud.–pros. 2026) | Word od sada sam označava AI sadržaj, pa nastavnik to može vidjeti. Bez zaključaka. | B (prvo izmjeriti pouzdanost) |

## Ne preporučujem (potvrđuje postojeće odluke)

- AI postotak i detektori;
- usporedba stila s ranijim radovima (to je detektor pod drugim imenom);
- AI ocjenjivanje (visok rizik po AI Actu);
- glasovni AI ispitivač (Viva NYU, alpha);
- kamera i vlastiti lockdown, gdje je SEB dovoljan (napomena: LAB-ISPIT-PLAN planira vlastiti ispitni način, to treba uskladiti);
- student plaća;
- ovisnost o tuđem SDK-u.

## Poslovno, nije zadatak za pisce (Daniel)

- javna cijena po studentu ili fakultetu;
- besplatan ulaz za nastavnika;
- pilot jednog semestra s mjerilom uspjeha;
- DPIA paket;
- ugovorno jamstvo da se radovi ne koriste za treniranje (dio je već u DOK-PILOT-UGOVOR-TOCKE).

## Za provjeru prije prodajne upotrebe

Sve cijene i broj klijenata iz dokumenta su tvrdnje dobavljača. Isto vrijedi za ove tvrdnje:
- zatvaranja PlagScana, Ouriginala i Unichecka;
- „Compilatio podržava hrvatski”;
- „NTU gasi detektore”;
- kupnja GPTZero-a;
- vlasništvo Editore.

Rok za obrazovanje po EU AI Actu (Annex III) navodno je odgođen na 2. 12. 2027. Treba provjeriti u Službenom listu.
