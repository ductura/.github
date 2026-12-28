# Ductura Copilot, nove ideje 2026-12-28

Rangirano po vrijednosti za studenta i fakultet. Sve deterministički, bez AI-ja, samo student, hrvatski fakulteti i vrste radova od eseja do doktorskog i podnesaka. Ideje nisu ponavljanje zadataka iz planova faza 1 do 5.

## 1. Upute kolegija kao paket pravila

- Što: Student učita ili fakultet objavi upute zadatka, Copilot ih pretvara u provjerljivu listu: opseg, poglavlja, citiranje, rok, prilozi.
- Zašto student i fakultet: Student ne promaši formalni zahtjev, fakultet dobije manje vraćenih radova zbog forme.
- Kako deterministički: Deterministički predložak polja i regex ekstrakcija brojeva i datuma iz uputa, student potvrđuje svako polje prije aktivacije, bez slobodnog tumačenja.
- Faza: 1 i 5
- Trud: M
- Rizik: Loše pročitane upute, zato potvrda studenta i prikaz izvornog retka uz svako pravilo.

## 2. Mod kratkih radova: esej, osvrt, podnesak, seminar

- Što: Zasebni profili za esej, kritički osvrt, stručni podnesak, izvještaj s prakse i kratki seminar, s vlastitom strukturom i opsegom.
- Zašto student i fakultet: Većina studentskih radova nije završni rad, fakultet pokriva svakodnevnu nastavu, ne samo diplomiranje.
- Kako deterministički: Vrsta rada bira paket očekivanih dijelova, pragova riječi i pravila, klasifikacija teme radi isto.
- Faza: 1 i 3
- Trud: M
- Rizik: Previše profila odjednom, krenuti s esejem i seminarom.

## 3. Specijalistički i stručni rad kao vrsta

- Što: Profil za specijalistički završni, stručni i projektni rad na veleučilištima, s naglaskom na primjenu, praksu i poslovni slučaj.
- Zašto student i fakultet: Veleučilišta i stručni studiji nisu kopija sveučilišnog diplomskog, prodaja izvan sveučilišta.
- Kako deterministički: Vrsta rada plus krovno područje, pravila o opisu organizacije, primjeni i mjerljivom rezultatu.
- Faza: 1 i 3
- Trud: S
- Rizik: Razlike među veleučilištima, pravila držati općima dok nema paketa ustanove.

## 4. Priprema obrane iz vlastitog rada

- Što: Deterministička pitanja za obranu složena iz naslova poglavlja, hipoteza, metode, tablica i zaključka, s vezom na mjesto u radu.
- Zašto student i fakultet: Student vježba obranu na svom tekstu, fakultet dobije bolje pripremljene obrane bez dodatnog mentorskog posla.
- Kako deterministički: Predlošci pitanja po vrsti poglavlja i metodologiji, popunjeni naslovima i pojmovima iz rada, bez generiranja odgovora.
- Faza: 4
- Trud: M
- Rizik: Pitanja mogu zvučati općenito, svako mora nositi sidro na konkretno poglavlje.

## 5. Kontrola citata i literature u oba smjera

- Što: Svaki citat u tekstu ima unos u literaturi i svaki unos je citiran, godina i autor se podudaraju, DOI i URL imaju ispravan oblik.
- Zašto student i fakultet: Najčešća formalna pogreška nestaje prije predaje, mentor ne troši vrijeme na popis literature.
- Kako deterministički: Regex i normalizacija prezimena i godina, usporedba skupova, provjera oblika DOI bez mrežnog poziva.
- Faza: 2 i 3
- Trud: M
- Rizik: Različiti stilovi citiranja, pravilo mora znati stil iz paketa fakulteta.

## 6. Starost i vrsta izvora

- Što: Upozorenje kad je literatura stara za temu koja traži svježe podatke ili kad prevladavaju mrežne stranice bez autora.
- Zašto student i fakultet: Student uči birati izvore, fakultet vidi kvalitetu literature prije ocjene.
- Kako deterministički: Godine iz popisa literature, prag po području, brojanje vrsta izvora po oznakama u unosu.
- Faza: 3
- Trud: S
- Rizik: Povijest i pravo smiju imati stare izvore, prag po području i vrsti rada.

## 7. Brojevi u tekstu protiv tablica

- Što: Isti broj u tekstu, tablici i sažetku mora biti jednak, postoci se zbrajaju, uzorak u metodi jednak uzorku u rezultatima.
- Zašto student i fakultet: Hvata pogreške koje mentor primijeti tek na obrani.
- Kako deterministički: Ekstrakcija brojeva s kontekstom i jedinicama, usporedba po oznakama, tolerancija zaokruživanja.
- Faza: 2 i 3
- Trud: L
- Rizik: Lažni alarmi na sličnim brojevima, prikazati oba mjesta i pustiti studenta da potvrdi.

## 8. Etika istraživanja i privola

- Što: Provjera ima li rad s ljudima privolu, anonimizaciju, odobrenje etičkog povjerenstva i opis pohrane podataka.
- Zašto student i fakultet: Fakultet smanjuje etičke propuste, student ne otkrije na kraju da mu fali odobrenje.
- Kako deterministički: Signali metodologije s ljudima aktiviraju listu, traže se ključne fraze u metodi i prilozima.
- Faza: 3
- Trud: S
- Rizik: Pravilo je podsjetnik, ne pravna ocjena, tako ga i napisati.

## 9. Plan pisanja unatrag od roka

- Što: Od roka predaje Copilot slaže datume za okvir, metodu, rezultate, doradu i provjeru, po vrsti rada i opsegu.
- Zašto student i fakultet: Student kreće na vrijeme, fakultet dobije manje kašnjenja i molbi za produljenje.
- Kako deterministički: Fiksni udjeli vremena po fazi i vrsti rada, kalendarski izračun, bez praćenja brzine tipkanja.
- Faza: 4
- Trud: S
- Rizik: Plan ne smije postati nadzor, samo studentov podsjetnik koji može mijenjati.

## 10. Glosar i dosljednost pojmova

- Što: Student definira ključne pojmove, Copilot javlja kad se isti pojam piše drugim nazivom ili kratica nije objašnjena.
- Zašto student i fakultet: Rad zvuči stručno i dosljedno, posebno u pravu, medicini i tehnici.
- Kako deterministički: Popis pojmova i kratica iz rada, traženje varijanti po korijenu riječi, prvo pojavljivanje kratice.
- Faza: 2 i 3
- Trud: M
- Rizik: Sinonimi su nekad namjerni, prigušivanje pravila po pojmu.

## 11. Engleski sažetak i ključne riječi

- Što: Provjera ima li sažetak na engleskom iste dijelove kao hrvatski, broj ključnih riječi i prijevod ključnih pojmova iz glosara.
- Zašto student i fakultet: Fakulteti traže engleski sažetak, student ga često napiše zadnji i loše.
- Kako deterministički: Usporedba duljine, broja rečenica i prisutnosti brojeva i pojmova, bez prevođenja umjesto studenta.
- Faza: 3
- Trud: S
- Rizik: Ne ocjenjivati kvalitetu prijevoda, samo potpunost.

## 12. Pristupačnost dokumenta

- Što: Naslovi u pravom redoslijedu, slike imaju opis, tablice imaju zaglavlje, boja nije jedini nositelj značenja.
- Zašto student i fakultet: Fakultet ispunjava pristupačnost, student s čitačem zaslona može čitati tuđe i svoje radove.
- Kako deterministički: Provjera strukture dokumenta i atributa slika i tablica, pravila bez sadržaja teksta.
- Faza: 2 i 4
- Trud: M
- Rizik: Ovisi o modelu dokumenta editora, za provjeru što editor sprema.

## 13. Slike, tablice i autorska prava

- Što: Svaka slika i tablica ima broj, naslov i izvor, tuđa slika ima naveden izvor i dopuštenje ili licencu.
- Zašto student i fakultet: Manje problema s preuzetim slikama, mentor vidi podrijetlo materijala.
- Kako deterministički: Brojanje objekata, traženje naslova i izvora uz objekt, lista za potvrdu podrijetla.
- Faza: 2 i 3
- Trud: M
- Rizik: Vlastite slike ne trebaju izvor, student označava podrijetlo.

## 14. Odgovor na mentorske komentare

- Što: Kad mentor ostavi komentare, Copilot slaže listu dorada po poglavljima i provjerava je li svaki komentar dobio izmjenu ili odgovor.
- Zašto student i fakultet: Dorada postaje vidljiva i potpuna, mentor ne ponavlja iste primjedbe.
- Kako deterministički: Komentari se vežu na sidra, status se mijenja kad se tekst na sidru promijeni ili student napiše odgovor.
- Faza: 4 i 5
- Trud: L
- Rizik: Diranje u mentorski tok traži odluku Daniela i provjeru pravila proizvoda.

## 15. Izjava o korištenju AI-ja po pravilima kolegija

- Što: Copilot pomaže studentu ispuniti deklaraciju prema razini AI-ja dopuštenoj na kolegiju, bez procjene je li AI korišten.
- Zašto student i fakultet: Fakultet dobije uredne deklaracije, student zna što smije prijaviti i kako.
- Kako deterministički: Predložak deklaracije po razini 0 do 3, student sam bira i upisuje, Copilot provjerava potpunost polja.
- Faza: 4 i 5
- Trud: S
- Rizik: Ne smije zvučati kao provjera istinitosti deklaracije.

## 16. Usporedba s oglednim radom fakulteta

- Što: Studentov rad uspoređuje se s oglednim radom ustanove po strukturi, opsegu poglavlja i obveznim dijelovima.
- Zašto student i fakultet: Student vidi kako izgleda dobar rad na svom fakultetu, fakultet standardizira očekivanja.
- Kako deterministički: Usporedba naslova, redoslijeda i udjela riječi po poglavlju, bez kopiranja sadržaja oglednog rada.
- Faza: 3 i 5
- Trud: M
- Rizik: Ogledni rad mora dati fakultet, bez njega funkcija miruje.

## 17. Statističko izvještavanje po području

- Što: Provjera ima li rezultat test, vrijednost, stupnjeve slobode, p vrijednost i veličinu učinka, po obliku područja.
- Zašto student i fakultet: Psihologija, medicina i ekonomija dobivaju uredne rezultate, manje vraćanja na doradu.
- Kako deterministički: Regex obrasci statističkih zapisa po paketu područja, lista nedostajućih dijelova.
- Faza: 3
- Trud: M
- Rizik: Obrasci se razlikuju po časopisu i fakultetu, paket mora nositi stil.

## 18. Jedinice, norme i oznake u tehnici

- Što: SI jedinice, razmak između broja i jedinice, norme navedene s oznakom i godinom, simboli definirani u popisu oznaka.
- Zašto student i fakultet: Tehnički fakulteti dobivaju uredne proračune, student izbjegava sitne bodovne gubitke.
- Kako deterministički: Popis jedinica i normi po području, provjera oblika i prvog definiranja simbola.
- Faza: 3
- Trud: M
- Rizik: Popis simbola editor mora znati prepoznati, inače samo podsjetnik.

## 19. Pravni podnesak i poslovni dokument

- Što: Profili za pravni podnesak, poslovni plan, projektni prijedlog i izvještaj, s obveznim dijelovima i formalnim elementima.
- Zašto student i fakultet: Ductura izlazi iz seminarskog rada u stručnu praksu, novi kupci izvan fakulteta.
- Kako deterministički: Vrsta dokumenta bira strukturu i formalna pravila, sadržaj ostaje studentov.
- Faza: 3
- Trud: M
- Rizik: Pravni sadržaj ne smije se ocjenjivati, samo forma i potpunost.

## 20. Grupni rad bez ocjenjivanja doprinosa

- Što: Lista dijelova grupnog rada, tko je preuzeo koji dio i je li svaki dio spojen u cjelinu, bez postotka doprinosa.
- Zašto student i fakultet: Grupe završavaju cjelovit rad, nastavnik vidi strukturu, ne rangira studente.
- Kako deterministički: Popis dijelova i statusa koji grupa sama vodi, provjera spojeva i ujednačenog citiranja.
- Faza: 4
- Trud: M
- Rizik: Ne smije postati nadzor pojedinca, status vodi grupa.

## 21. Provjera prije predaje u jednom prolazu

- Što: Završna lista prije predaje: forma, literatura, prilozi, izjave, naziv datoteke, opseg, sažetak, ključne riječi.
- Zašto student i fakultet: Student predaje mirno, referada vraća manje radova.
- Kako deterministički: Sva aktivna pravila faze pred_predaju u jednoj listi s vezama na mjesta u radu.
- Faza: 4
- Trud: S
- Rizik: Lista ne smije blokirati predaju bez odluke fakulteta.

## 22. Paket fakulteta koji radi offline

- Što: Student jednom preuzme paket svog fakulteta i kolegija, Copilot radi bez mreže s istom verzijom do kraja semestra.
- Zašto student i fakultet: Radi u domu, vlaku i na terenu, fakultet zna koju verziju pravila student ima.
- Kako deterministički: Potpisani paket s rokom, lokalna pohrana, prikaz verzije uz svaku karticu.
- Faza: 5
- Trud: M
- Rizik: Zastarjela pravila, rok valjanosti i jasna oznaka verzije.

## 23. Pravilo s citatom izvora

- Što: Svako pravilo fakulteta nosi citat iz pravilnika ili uputa i poveznicu na izvor, student vidi odakle pravilo dolazi.
- Zašto student i fakultet: Povjerenje u smjernice, fakultet brani pravila jer su njegova.
- Kako deterministički: Polja izvora u paketu, validator traži izvor za pravila ustanove.
- Faza: 1 i 5
- Trud: S
- Rizik: Izvori se mijenjaju, provjera poveznica u održavanju paketa.

## 24. Napredak kroz verzije bez nadzora

- Što: Student vidi vlastiti napredak po poglavljima kroz verzije, što je dovršeno i što je ostalo, bez usporedbe s drugima.
- Zašto student i fakultet: Motivacija i planiranje, fakultet ne dobiva podatke o studentu.
- Kako deterministički: Usporedba strukture i opsega poglavlja među verzijama koje student već ima u Ducturi.
- Faza: 4
- Trud: M
- Rizik: Ne prikazivati brzinu ni vrijeme pisanja, samo dovršenost dijelova.
