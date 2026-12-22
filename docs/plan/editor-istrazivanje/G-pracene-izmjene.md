# Praćene izmjene: odobren nacrt (ED-POB-73, 22. 12. 2026.)

Status: **ODLUČENO** (Daniel, 22. 12. 2026.: „Da, prihvaćam sve tri”). Vrijede sve tri preporuke iz odjeljka 6. Izrada ide redom kroz `red.json`. Stanje u odjeljcima 1 i 2 pročitano je iz koda na `main` (WEB i SRV, 22. 12.); aplikacija za ovaj nacrt nije pokretana.

## 1. Što već radi

Osnova postoji. Tvrdnja u `B-postojece-funkcije.md` da je prijedlog samo slobodan tekst nije točna i ovdje je ispravljena.

- Nastavnik označi dio teksta i predloži zamjenu, samostalno ili uz komentar.
- Student vidi stari i novi tekst na ploči komentara i prihvaća ili odbija svaki prijedlog posebno. Odlučuje samo vlasnik rada.
- Prihvaćanje stvarno mijenja tekst u radu. Odbijanje ne mijenja ništa.
- Prihvaćen prijedlog u evidenciji i reprodukciji već stoji kao „prihvaćen prijedlog mentora”.
- Student može nastavniku dopustiti izravno uređivanje i to dopuštenje odmah povući. Zadano su prijedlozi.

## 2. Što nedostaje prema Wordu

| Word | Naš editor danas |
|---|---|
| Mentor piše izravno u tekst, a svaka promjena postaje prijedlog | Mora označiti tekst i ispuniti polje |
| Izmjene se vide u samom tekstu | Vide se samo na ploči sa strane |
| Umetanje bez brisanja | Nije moguće, prijedlog traži označeni tekst |
| Izmjena preko više odlomaka | Samo unutar jednog odlomka, do 500 znakova označenog teksta |
| Sljedeća i prethodna izmjena, prihvati sve, odbij sve | Nema |
| Autor povlači ili mijenja svoj prijedlog | Nema |
| Vidi se tko je autor | Vidi se samo uloga „nastavnik” i je li prijedlog vlastiti |
| Datoteka s izmjenama | Izvoz u Word nema izmjena |

## 3. Kako bi radilo

**Mentor.** Uključi „Predlažem” i piše u tekst kao i inače. Obrisano ostaje precrtano, dodano je podcrtano. Uzastopno tipkanje na istom mjestu je jedan prijedlog, ne prijedlog po slovu. Dok student ne odluči, mentor svoj prijedlog može promijeniti ili povući.

**Student.** Izmjene vidi u tekstu i na ploči. Klik na izmjenu otvara mali prozor s radnjama „Prihvati” i „Odbij”. Može ići na sljedeću i prethodnu, prihvatiti sve ili odbiti sve (uz potvrdu s brojem izmjena) i isključiti prikaz da čita čist tekst. Dodano i obrisano razlikuju se i bez boje.

**Zajedničko pravilo.** Dok izmjena nije prihvaćena, nije dio rada: ne ulazi u broj riječi, provjeru, spremljenu verziju ni predaju. Prije predaje student vidi koliko je izmjena ostalo bez odluke, ali ga to ne sprječava da preda. Nakon predaje nema novih prijedloga na tu verziju, kao i sada.

Izgled slijedi ogledni rad. Snimke idu Danielu prije spajanja.

## 4. Kako se sprema

- Prijedlozi ostaju zapisi **pokraj** dokumenta, a u tekstu se samo prikazuju. To je već donesena odluka (D-133, D-266) i ovaj je nacrt ne mijenja. Zato ED-POB-73 ne mijenja shemu dokumenta u `EC/document/document/`.
- „Prihvati sve” prihvaća jednu po jednu izmjenu. Svaka ostaje zaseban unos u evidenciji. Ako jedna više ne odgovara tekstu, preskače se i student vidi koja je.
- Student je i dalje jedini koji mijenja rad kad prihvaća prijedlog.

## 5. Word s izmjenama

- Zasebna mogućnost pri izvozu, isključena po zadanom, isto kao komentari u ED-POB-58.
- Neodlučene izmjene u Wordu postaju prave praćene izmjene koje se ondje mogu prihvatiti ili odbiti.
- Obični izvoz ostaje potpuno isti, s istim kontrolnim zbrojem. Datoteka za predaju nikad ne sadrži izmjene.
- Povratak Word datoteke s izmjenama u aplikaciju nije dio ovog zadatka.

## 6. Tri odluke (prihvaćene 22. 12.)

1. **Tko smije predlagati?** Odluka: mentor i nastavnici koji već imaju pristup radu. Odlučuje samo student. Kolege studenti ne predlažu zamjene.
2. **Kako se vidi autor?** Odluka: uloga („Mentor” ili „Nastavnik”), a autoru „Vaš prijedlog”. Ime se ne prikazuje. Razlika između mentora i nastavnika traži promjenu na poslužitelju, jer je danas nema.
3. **Smije li Word s izmjenama izaći iz aplikacije?** Odluka: da, studentu i nastavniku tog rada, uz izričit odabir pri izvozu. Kao autor u Wordu piše uloga, ne ime.

## 7. Podjela posla nakon odluke

Svaki redak je zaseban PR. Oznake a do g su radne; u `red.json` ih upisuje orkestrator.

| Dio | Repo | Što | Kritično | Čeka |
|---|---|---|---|---|
| a | WEB | Postojeći prijedlozi vidljivi u tekstu, sljedeća i prethodna, prihvati i odbij na mjestu | da | POB-57 |
| b | WEB | Prihvati sve i odbij sve | da | a |
| c | SRV | Umetanje bez označenog teksta, povlačenje i promjena vlastitog prijedloga, uloga autora | da | - |
| d | WEB | Način „Predlažem” za mentora | da | a, c |
| e | SRV | Izmjena preko više odlomaka | da | c |
| f | SRV | Word s izmjenama kao zasebna inačica izvoza | da | POB-58-SRV |
| g | WEB | Odabir pri izvozu | da | f |

Dijelovi a i b rade s današnjim poslužiteljem, pa mogu prvi. Bez dijela e način „Predlažem” kod izmjene preko više odlomaka javlja da to još nije moguće.

Opseg ED-POB-73-SRV time je manji: unos „iz prijedloga mentora” već postoji.

## 8. Što nije u prvoj verziji

- Prijedlog promjene oblikovanja, slike, tablice, formule, citata ili bilješke.
- Istodobno pisanje više osoba (tek nakon pilota).
- Praćenje studentovih vlastitih izmjena; to pokriva ED-POB-72 „Moje izmjene”.

## 9. Kad je gotovo

- Umetanje, brisanje i zamjena prolaze cijeli put: mentor predloži, student vidi u tekstu, prihvati ili odbije.
- Svaka prihvaćena izmjena, i kod „Prihvati sve”, ima svoj unos u evidenciji i vidi se u reprodukciji.
- Neodlučena izmjena ne pojavljuje se u broju riječi, spremljenoj verziji ni datoteci za predaju.
- Word otvara izvezenu datoteku bez popravljanja i prikazuje iste izmjene.
- Obični izvoz iste verzije ima isti kontrolni zbroj prije i poslije ovog posla.
- Sve radi i samo tipkovnicom, a čitač zaslona najavljuje dodano i obrisano.
