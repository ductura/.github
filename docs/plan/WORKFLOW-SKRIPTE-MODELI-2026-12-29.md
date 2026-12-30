# Ductura workflow, skripte, modeli i efforti

> Pravilo: zadaci nemaju datumske rokove. Radi se po redoslijedu, prioritetu, ovisnostima i valovima. Vanjski rokovi natječaja, konferencija, HZZ-a i dogovorenih kontakata ostaju vanjski rokovi i ne ulaze u ovaj red kao obećanje završetka.

Izvori: Master plan 5.0, operativni red od 467 zadataka, plan skripti od 27 skripti i analiza workflowa. Operativni red ima 126 zadataka u valu 1, 217 u valu 2 i 124 u valu 3. Ovaj dokument ne mijenja opseg proizvoda. On određuje kako se svaki zadatak priprema, gradi, provjerava i zatvara uz što manje tokena i bez gubitka kvalitete.

## 1. Glavno pravilo

1. Skripta prvo. Sve što se može brojati, uspoređivati, raščlanjivati, dohvaćati po pravilu ili provjeravati testom radi skripta, ne model.
2. Jeftin model drugo. Haiku low čisti, razvrstava i sažima izlaz skripte kad oblik nije potpuno deterministički.
3. Graditelj treće. Sonnet ili Sol gradi jedan jasno omeđen zadatak, jedan PR.
4. Jak model zadnje. Opus ili Astra planira nejasno, pregledava kritične promjene i rješava zaglavljeno. Fable samo kad Opus zapne na dugom teškom zadatku.
5. Daniel odlučuje o slanju, trošenju, potpisivanju, produkciji, tajnama, cijenama i pravnim obvezama. Skripta i model to ne rade sami.

Cilj mjerenja: model vidi najviše 10 posto stavki koje skripta obradi. Ostalo prolazi deterministički ili pada s jasnim razlogom i dokazom.

## 2. Modeli i efforti

| Uloga | Model | Effort | Kad |
|---|---|---|---|
| Orkestrator | Opus 5.6 ili Astra 6.3 | medium | Red, valovi, ovisnosti, dodjela, zapisi odluka |
| Planiranje nejasnog zadatka | Opus 5.6 ili Astra 6.3 | high | Nema plana, više repozitorija, ugovor, sigurnost, evidencija |
| Recenzija kritičnog PR-a | Astra 6.3 ili Opus 5.6, drugi od graditelja | high ili xhigh | Auth, sesije, ovlasti, migracije, evidencija, predaja, CI |
| Graditelj sučelja i editora | Sonnet 5.6 | medium, high za složen tok | Editor, mentor, mobilno, pristupačnost |
| Graditelj servera, testova i CI-ja | Sol 6.2 | medium, high za ugovor i trajnost | Server, sinkronizacija, predaja, izolacija, testovi |
| Skupljanje i mehaničke provjere | Haiku 5.5 | low | Popisi, razvrstavanje, sažeci izlaza skripti, podagenti |
| Zaglavljen dug zadatak | Fable 5.2 | high | Tek nakon zapisanog neuspjeha Opusa s punim kontekstom |

Pravilo promjene:

- Effort se diže kad model preskoči datoteke, testove, ovisnosti ili rubne slučajeve.
- Model se mijenja kad s punim kontekstom i dovoljnim effortom i dalje daje pogrešan zaključak.
- Effort se spušta ili model pojeftinjuje kad je zadatak jasan, malen i provjerljiv testom.
- Max effort nije zadani način rada. Koristi se rijetko, uz zapis zašto xhigh nije dovoljan.
- Isti model ne recenzira vlastiti kritični PR. Graditelj Sonnet ili Sol, recenzent Opus ili Astra. Graditelj Opus, recenzent Astra, i obrnuto.

## 3. Životni ciklus zadatka

Svaki zadatak iz operativnog reda prolazi istih osam koraka. Korak se ne preskače zato što je PR zelen.

### Korak 1, izbor iz reda

Skripte `red-parse.py` i `red-status.py` daju orkestratoru kratak popis spremnih zadataka. Spremno znači ovisnosti zatvorene dokazom, vlasnik slobodan, nema sukoba datoteka s aktivnim zadatkom i Danielova odluka postoji ako zadatak o njoj ovisi.

Izlaz za model je najviše: ID, naziv, val, vlasnik, model, effort, ovisnosti, dokaz prihvata i blokada. Model ne čita cijeli operativni red.

### Korak 2, kartica konteksta

Skripta `kontekst-sazetak.py` slaže karticu zadatka iz izvora. Kartica sadrži cilj, izvan opsega, relevantne datoteke, ugovor, testove, rizike i poveznice na izvor. Izvor ostaje mjerodavan. Ako kartica i izvor nisu suglasni, vrijedi izvor i kartica se popravlja skriptom ili zapisom.

### Korak 3, plan ako ga nema

Ako zadatak nema jasan plan, graditelj ne počinje. Opus ili Astra high piše plan od jednog PR opsega: promjene, datoteke, testovi, dokaz, rizik i što se izričito ne radi. Velik zadatak dijeli se na više zadataka u redu prije gradnje, ne usred PR-a.

### Korak 4, gradnja

Jedan zadatak, jedna sesija vlasnik, jedan PR. Graditelj radi na najnovijem mainu. Stari PR prilagođava se najnovijem kodu ili se preskače, nikad ne prepisuje noviji rad. Zabranjeno je slabljenje testova, preskakanje hookova, force push i široko dodavanje datoteka bez pregleda.

### Korak 5, mehanička provjera

Prije recenzije skripte daju: CI stanje, uzrok pada, diff sažetak, pogođene testove, SHA kombinaciju i popis datoteka izvan opsega. Model recenzent čita sažetak i cijeli diff samo za kritične dijelove.

### Korak 6, recenzija

Recenzent provjerava točnost, ovlasti, privatnost, evidenciju, ugovor servera i klijenta, testove i dokaz. Nalaz mora imati datoteku, redak ili test i razlog. Općenito mišljenje bez dokaza ne blokira i ne odobrava.

### Korak 7, staging dokaz

Spojeno nije prihvaćeno. `staging-sha.mjs` zapisuje točan SHA weba i servera. `dokaz-paket.py` slaže isti oblik dokaza za svaki zadatak: zadatak, PR, SHA par, testovi, E2E, mobilne snimke gdje treba, poznata ograničenja i Danielova provjera na mobitelu gdje je navedena.

### Korak 8, zatvaranje

Zadatak se zatvara tek kad dokaz prihvata iz operativnog reda postoji. `red-status.py` ažurira stanje iz dokaza, ne iz tvrdnje sesije. Preklapanja C16, C23, DPIA, pen test, zamjenik i backup zatvaraju se jednim poslom i istim dokazom za povezane ID-ove.

## 4. Valovi bez datuma

| Val | Sadržaj | Izlaz iz vala |
|---|---|---|
| 1, tehnička spremnost | A01 do A10, 40 stavki, editor jezgra, sigurnost, pravne narudžbe | Deset od deset na sintetičkoj ustanovi, ci-ok zelen, SHA par zapisan, nula otvorenih P0 blokada, Danielova provjera na mobitelu |
| 2, fakultetska proba | Replay, citiranje i Lekta, mentorstvo, mobilno, pilot priprema | Cijeli student i mentor tok na stagingu, evidencija ista oboma, pristupačnost bez kritičnih nalaza, pilot uvjeti zapisani |
| 3, poslije probe | Tvrtka, prodaja, širenje i odgođene teme | Svaki zadatak ulazi tek uz Danielovu odluku i dokaz iz probe |

Val nije rok. Sljedeći val ne počinje zato što je prošlo vrijeme, nego kad izlazni dokaz prethodnog vala postoji. Unutar vala redoslijed određuju ovisnosti i sukobi datoteka.

## 5. Skripte

Svaka skripta ima ulaz, izlaz JSON ili Markdown, test oblika, verziju, vrijeme i izvor podataka. Izlaz za model je kratak. Dugi log ostaje u datoteci i model ga otvara samo za sporan slučaj. Skripta nikad sama ne spaja PR, ne šalje mail, ne briše, ne mijenja produkciju i ne iznosi tajne vrijednosti.

### 5.1 Red i napredak

| Skripta | Radi | Izlaz modelu |
|---|---|---|
| `red-parse.py` | Raščlanjuje operativni red u zadatke | JSON zadataka, broj po valu |
| `red-status.py` | Spaja zadatke s PR stanjem i dokazima | Spremno, blokirano, zatvoreno, razlog blokade |
| `red-duplikati.py` | Nalazi preklapanja i dvostruki rad | Parovi za ljudsku potvrdu |
| `red-dnevni.py` | Popis po sesiji i modelu | Kratak popis po vlasniku |

### 5.2 GitHub, PR i CI

| Skripta | Radi | Izlaz modelu |
|---|---|---|
| `pr-stanje.mjs` | Otvoreni PR, CI, sukobi, recenzije | Samo crveni, blokirani i spremni za recenziju |
| `pr-diff-sazetak.mjs` | Datoteke, redci, područja, izvan opsega | Kratak sažetak, kritične datoteke označene |
| `pr-ovisnosti.py` | Server prije klijenta, ugovor, sukobi datoteka | Graf i predloženi val spajanja |
| `ci-uzrok.mjs` | Iz loga izvlači test, assertion i prvi uzrok | Jedan uzrok po padu, poveznica na log |

### 5.3 Staging i dokaz

| Skripta | Radi | Izlaz modelu |
|---|---|---|
| `staging-sha.mjs` | SHA weba i servera na stagingu | SHA par, vrijeme, suglasnost ugovora |
| `dokaz-paket.py` | Slaže dokaz zadatka istim oblikom | Markdown dokaz s nedostacima |
| `e2e-izbor.mjs` | Bira E2E testove po promijenjenim datotekama | Popis testova, puni prolaz kao zasebna provjera |
| `mobilno-snimke.mjs` | Snimke na 390, 768 i 1440 | Slike, preljev, mrtve veze, sintetički podaci |

### 5.4 Editor, Replay i evidencija

| Skripta | Radi | Izlaz modelu |
|---|---|---|
| `replay-vjernost.py` | Rekonstrukcija jednaka snimci | Prolaz ili prva razlika |
| `log-rupe.py` | Rupe, duplikati i redoslijed događaja | Popis rupa bez zaključka o krivnji |
| `performanse.mjs` | Otvaranje i unos na velikom radu | Medijan, P95, uređaj i verzija |
| `pristupacnost.mjs` | axe provjera ruta | Samo kritični nalazi, napomena da automatika nije cijela pristupačnost |

### 5.5 Citiranje, Lekta i činjenice uživo

Provjera radi dok student piše, ne samo prije predaje. Deterministički dio javlja odmah uz odlomak. Dohvat izvora radi u pozadini s predmemorijom. Jak model gleda samo spornu tvrdnju i to samo unutar AI razine kolegija.

| Skripta | Radi | Izlaz modelu ili studentu |
|---|---|---|
| `citatnice.py` | Citati prema literaturi i pravilima fakulteta | Nedostaje, necitirano, kriv oblik, stranica |
| `referenca-dohvat.py` | Crossref, OpenAlex, Hrčak, povlačenje | Postoji, detalji, povučeno, neprovjerljivo |
| `tablice-provjera.py` | Zbrojevi, postoci, indeksi, p vrijednosti | Kriva brojka i točan izračun |
| `tvrdnje-izvlacenje.py` | Rečenice s brojkama, citatom i zaključkom | Popis spornih tvrdnji za jak model |

Pravila fakulteta primjenjuju se automatski, bez predloška koji student bira, i mogu se dodatno modificirati. Nalaz je tihi prijedlog ispravka, ne presuda, ne AI postotak i ne ocjena.

### 5.6 Dokumenti, mapa, registar i mail

| Skripta | Radi | Izlaz modelu |
|---|---|---|
| `dokumenti-indeks.py` | Indeks Ductura dokumenata | README i podaci za mapu, duplikati |
| `poveznice-provjera.py` | Mrtve poveznice u dokumentima | Popis mrtvih s izvorom |
| `registar-usporedba.py` | Registar prema lokalnom popisu | Samo razlike, osobni podaci lokalno |
| `mail-sažetak.py` | Novi odgovori po pošiljatelju | Popis novih, ništa se ne šalje |

### 5.7 Tokeni, kontekst i predmemorija

| Skripta | Radi | Izlaz modelu |
|---|---|---|
| `tokeni-izvjestaj.py` | Tokeni po sesiji, modelu i zadatku | Gdje curi, nepotpuni zapisi označeni |
| `kontekst-sazetak.py` | Kartice konteksta iz dugih dokumenata | Kartica s poveznicom na izvor |
| `predmemorija-dohvata.py` | Keš GitHub, Crossref i web dohvata | Odgovor, vrijeme i rok keša |

## 6. Redoslijed gradnje skripti

Prije gradnje provjeriti postojeće alate i snimiti početnu potrošnju na istom sintetičkom uzorku. Uvesti minimalno mjerenje od prvog koraka. Usporediti isti posao s karticom i bez nje, uključujući potrošnju koordinatora i svih podagenata. Potpuni izvještaj dolazi u drugom koraku. Staging se za razvoj alata zamjenjuje lokalnim primjerom ulaza bez pristupa servisu.

Prije raspodjele provjeriti stvarno delegiranje. Svaki uključeni sustav mora vratiti zaseban ID izvršenja, traženi i potvrđeni model iz metapodataka sustava te rezultat kratkog zadatka s poznatim odgovorom. Izjava modela nije potvrda. Ako nedostaje identitet izvršitelja, označiti NEPOTVRĐENO. Bez tihog prebacivanja na jači model. Ako potrošnja nije dostupna, zapisati NEIZMJERENO.

1. Prvo `red-parse.py`, `red-status.py`, `pr-stanje.mjs`, `ci-uzrok.mjs`, `staging-sha.mjs`, `dokaz-paket.py`. Najveća ušteda je vođenje 467 zadataka, PR valovi i CI logovi.
2. Zatim `tokeni-izvjestaj.py`, da se ušteda mjeri, a ne tvrdi.
3. Zatim `replay-vjernost.py`, `log-rupe.py`, `mobilno-snimke.mjs`, `pristupacnost.mjs`.
4. Zatim `citatnice.py`, `referenca-dohvat.py`, `tablice-provjera.py`, `tvrdnje-izvlacenje.py` za provjeru uživo.
5. Ostale skripte ulaze kad njihov ručni posao postane vidljiv u izvještaju tokena.

Svaka nova skripta mora imati test, primjer ulaza, primjer kratkog izlaza i zapis koliko je stavki obradila i koliko je poslala modelu. Skripta bez mjerenja ne dokazuje uštedu.

## 7. Sesije i paralelnost

- Orkestrator drži red, valove i odluke. Ne gradi istodobno kritični kod koji sam odobrava.
- Graditelji rade paralelno samo na zadacima bez zajedničkih datoteka i bez ovisnosti. Sukob datoteka rješava `pr-ovisnosti.py` prije dodjele.
- Haiku podagenti skupljaju činjenice i vraćaju dokaz, ne mišljenje. Svaki podagent dobiva pitanje, izvor i oblik odgovora.
- Recenzent ulazi nakon mehaničke provjere, ne prije. Crven CI s poznatim uzrokom vraća se graditelju bez trošenja jakog modela.
- Sesija koja zapne zapisuje što je probala, dokaz neuspjeha i točno pitanje. Tek tada ulazi jači model ili Fable.

## 8. Kvaliteta i sigurnost

- Kritično uvijek čita cijeli diff: auth, sesije, ovlasti, migracije, evidencija, predaja, CI i tajne.
- Sažetak skripte nikad nije dokaz sam. Dokaz je test, staging ponašanje, SHA par i zapis.
- Sintetički podaci u testovima i snimkama. Pravi studentski podaci, OIB, lozinke, mailovi za prijavu i ključevi ne ulaze u repo, log ni komentar.
- AAI@EduHr i ISVU ne prikazuju se kao odobreni ili gotovi dok to nije dokazano. OIB se ne traži i odbacuje se ako stigne.
- Službena ocjena ostaje u Merlinu. Ductura ne daje AI postotak, presudu o plagijatu ni rangiranje studenata.
- Keš uvijek nosi vrijeme i izvor. Zastario podatak označava se, ne skriva.

## 9. Mjerenje

Svaki val zatvara se izvještajem skripti:

| Mjera | Cilj |
|---|---|
| Stavke koje je model vidio prema svim obrađenim stavkama | Najviše 10 posto |
| Zadaci zatvoreni dokazom prema spojenim PR-ovima | Svaki zatvoren zadatak ima dokaz, spojen PR sam nije zatvaranje |
| CI padovi s jednim utvrđenim uzrokom | Svaki pad ima uzrok ili pošten zapis da log nije dostupan |
| Recenzije kritičnog PR-a drugim modelom | Sve kritične |
| Tokeni po zatvorenom zadatku | Pada kroz valove, bez pada kvalitete dokaza |
| Lažni nalazi skripti | Mjere se, prag se mijenja zapisom, ne tiho |

Ako mjera ne postoji, ušteda se ne tvrdi. Piše se neizmjereno.

## 10. Što se ne automatizira

Cijena, pravo, slanje maila, potpis, produkcija, tajne, ocjena studenta, sumnja prema studentu i konačna odluka o pilotu. Skripta priprema dokaz. Jak model daje recenziju. Daniel, mentor ili ovlaštena osoba odlučuje.

---

# Nalog za Astru 6.3 i Opus 5.6

Ovaj nalog šalje se Astri 6.3 i Opusu 5.6 kad se vrati quota. Svaki radi neovisno, bez uvida u odgovor drugoga, effort high. Zatim orkestrator uspoređuje prijedloge i Daniel odlučuje što ulazi.

## Zadatak

Pročitaj Master plan 5.0, operativni red od 467 zadataka, plan skripti, analizu workflowa i ovaj workflow. Unaprijedi workflow tako da Ductura dođe do fakultetske probe brže, jeftinije i s manje grešaka, bez širenja opsega proizvoda i bez datumskih rokova.

Ne piši novi plan proizvoda. Ne dodaj funkcije. Ne mijenjaj prioritete valova bez dokaza iz koda, PR stanja ili ovisnosti. Svaki prijedlog mora reći što uklanja, što pojeftinjuje ili koji rizik smanjuje.

## Pitanja na koja moraš odgovoriti

1. Koji zadaci iz vala 1 zapravo blokiraju ostale, a koji su u valu 1 bez potrebe?
2. Koje ovisnosti u operativnom redu nedostaju ili su krive, posebno server prije klijenta, ugovor, evidencija i ovlasti?
3. Koje skripte treba graditi prije ostalih i koje od 27 skripti ne vrijede gradnje?
4. Gdje model i dalje čita previše, a skripta ili kartica konteksta može to ukloniti?
5. Koji zadaci su preveliki za jedan PR i kako ih točno suziti?
6. Koji model i effort je pogrešno dodijeljen, preskup ili preslab za rizik zadatka?
7. Gdje recenzija mora biti drugim modelom, a gdje je to trošak bez koristi?
8. Koji dokaz prihvata je slab, neprovjerljiv ili ne dokazuje staging ponašanje?
9. Gdje paralelne sesije mogu sudariti datoteke, ugovor ili evidenciju?
10. Koji su najveći rizici lažnog zatvaranja zadatka, lažnog nalaza skripte i zastarjelog keša?
11. Što treba ukloniti iz workflowa jer košta tokene, a ne donosi dokaz?
12. Koji je najmanji skup promjena koji daje najveću uštedu tokena bez pada kvalitete?

## Kriteriji prijedloga

Svaki prijedlog ima ovaj oblik:

| Polje | Sadržaj |
|---|---|
| Prijedlog | Jedna rečenica |
| Dokaz | Datoteka, zadatak, PR ili mjera na kojoj prijedlog stoji |
| Ušteda ili rizik | Tokeni, vrijeme sesije, greške ili rizik koji se smanjuje |
| Cijena | Gradnja, održavanje, novi rizik |
| Odluka | Prihvati, odbij ili probaj na jednom valu |
| Provjera | Kako ćemo znati da je prijedlog bio dobar |

Prijedlog bez dokaza označava se kao mišljenje i ne ulazi u workflow bez probe. Brojka bez izvora piše se kao neizmjereno.

## Izlaz

1. Najviše deset prijedloga, poredanih po koristi.
2. Popis zadataka koje treba suziti, s točnim novim opsegom jednog PR-a.
3. Popis krivih modela i efforta, s zamjenom.
4. Popis skripti za gradnju prvih, s razlogom, i skripti za odbijanje, s razlogom.
5. Popis slabih dokaza prihvata, s jačim dokazom.
6. Jedan odlomak što ne mijenjati, jer već radi ili jer promjena košta više nego što donosi.

Zabrane: bez datumskih rokova, bez novih funkcija proizvoda, bez tvrdnje da je AAI@EduHr ili ISVU gotov, bez AI postotka i presude, bez slabljenja testova, bez spajanja PR-a i bez slanja maila. Ako podatak nedostaje, napiši što nedostaje i kako se dohvaća skriptom.
