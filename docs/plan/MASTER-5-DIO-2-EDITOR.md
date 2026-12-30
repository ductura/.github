# Master 5, dio 2: editor

Prilog uz [PLAN.md](PLAN.md), razrada Mastera 5.0. Ne širi opseg i nije zaseban plan. Temelj: plan editora i reprodukcije od 29.12.2026., ovdje samo editor dio, poslovi 23 do 56 tog plana. Reprodukcija je dio 3.

Danielova odluka: prvo sučelje, editor vrhunski sa svim opcijama, reprodukcija vrhunska, sve ostalo dodaci. Gotovo tek kad radi na stagingu i Daniel vidi na mobitelu. Jedan zadatak, jedan PR, zelen CI, neovisan pregled za prijavu, ovlasti, evidenciju, predaju i CI. Bez AI postotka, bez presude, student vidi isto što i nastavnik. Spojeno nije prihvaćeno.

Preduvjet je dio 1: 40 stavki i A01 do A10 do 15.1.2027., posebno pouzdano spremanje, citiranje koje ostaje, kartica Smjernice za temu, komentari, blokada predaje, deklaracija, rubrika, dnevnik pristupa, kontrast, mobilno 390 i ogledni rad identičan na svim širinama. Editor se ne proglašava gotovim na nestabilnom toku.

Sesije: S01 orkestracija, S02 vizualni editor i mobilno, S03 jezgra editora, S04 server i identiteti, S05 podaci i oporavak, S06 UX, S07 tokovi, izvori i mentorstvo, S08 arhitektura i neovisni pregled, S09 privatnost i sigurnost, S10 sistemski testovi, S11 vizualni QA i pristupačnost, S12 Replay i vjerodostojnost.

Kontrolne točke: 15.1.2027. tehnička spremnost, 22.2.2027. proba na fakultetu, ljetni semestar 2027. prvi formalni pilot. Rokovi u tablici završavaju dokazom na stagingu, ne spajanjem PR-a.

## Kalendar

- Do 15.1. jezgra koja ne gubi rad: zadatak uz rad, struktura, outline, offline oporavak, povratak verzije, mobilni editor.
- 16.1. do 31.1. pisanje: kostur, bilješke, plan sesije, pomoć po AI razini, argument i izvor, provjera citata, Lekta u editoru.
- 1.2. do 15.2. revizija, prečaci, performanse, uvoz i izvoz, oznake izvora, tehničko pisanje.
- 16.2. do 22.2. komentari i nastavnik do kraja, generalna proba na mobitelu i računalu, zamrzavanje za probu na fakultetu.
- Nakon 22.2. samo popravci i mjerena poboljšanja iz probe, nove opcije tek uz Danielovu odluku.

## Poslovi

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| E01 | Zadatak uz rad: upute, rubrika, rok, minimum i AI razina vidljivi bez izlaska iz editora | S07, S06 | 10.1. | Student na stagingu, mobilno i računalo, vidi svih pet podataka uz rad; test toka prolazi | Podaci zastarjeli ili različiti od zadatka nastavnika |
| E02 | Struktura i naslovnica po fakultetu; veza računa prema fakultetu zapisana, AAI@EduHr se ne obećava kao gotov | S02, S04 | 12.1. | Dva sintetička profila fakulteta daju točnu strukturu i naslovnicu; tekst ne tvrdi odobren AAI | Pogrešan fakultet, pravna i prodajna neistina |
| E03 | Outline, skok na poglavlje, broj riječi ukupno i po poglavlju | S03, S02 | 12.1. | Rad s više poglavlja, skok točan, zbroj po poglavljima jednak ukupnom broju, mobilno radi | Brojanje riječi različito od blokade predaje |
| E04 | Offline oporavak bez gubitka i bez duplikata | S03, S05 | 13.1. | Prekid veze usred pisanja, povratak veze, tekst cijeli, nema duplih odlomaka, stanje spremanja istinito | Gubitak ili udvostručenje rada, P0 |
| E05 | Povratak na stariju verziju kao nova verzija, PR #3828 | S03, S12 | 13.1. | Stara verzija vraćena kao nova, povijest nepromijenjena, predana verzija netaknuta | Prepisivanje povijesti ruši evidenciju |
| E06 | Mobilni editor i pristupačnost tipkovnicom i čitačem, PR #3687 dovršiti | S02, S11 | 14.1. | Cijeli tok na 390 bez vodoravnog pomicanja, velike mete, natrag na vrh, automatska provjera bez kritičnih nalaza, Daniel provjerio na telefonu | Student bježi u Docs jer je mobilno neupotrebljivo |
| E07 | Kostur iz zadatka i rubrike, bez gotovog teksta | S07, S06 | 20.1. | Kostur prati zadatak i kriterije, ne sadrži gotove rečenice, student ga može mijenjati | Kostur postane gotov rad ili kriva struktura |
| E08 | Bilješke i izvori uz odlomak, samo studentu | S03, S09 | 20.1. | Bilješka uz odlomak vidljiva samo studentu, mentor i drugi student je ne vide, test ovlasti prolazi | Curenje privatnih bilješki |
| E09 | Plan sesije i nastavak gdje je student stao | S06, S03 | 22.1. | Ponovno otvaranje vraća na mjesto i plan sesije, bez gubitka stanja | Krivo mjesto nastavka zbunjuje studenta |
| E10 | Pomoć kad student zapne, po AI razini, bez gotovih rečenica na razinama 0 do 2 | S07, S08 | 24.1. | Svaka razina testirana, razina 0 bez pomoći, 1 Lekta, 2 prijedlozi bez pisanja teksta, 3 samo uz deklaraciju | Pomoć prekrši pravilo kolegija |
| E11 | Argument, dokaz i stranica izvora, PR #3845 popraviti | S07, S04 | 24.1. | Tvrdnja povezana s dokazom i stranicom, contract-drift uzrok utvrđen, ugovor mijenjan samo uz dokaz | Mijenjanje API ugovora bez dokaza |
| E12 | Provjera izmišljenog citata prije predaje | S07, S10 | 27.1. | Izmišljen citat označen prije predaje, pravi citat prolazi, poruka je savjet ili blokada prema pravilu kolegija | Lažna uzbuna na pravom citatu |
| E13 | Lekta u editoru: pravopis, dijakritike u stranim imenima uz čuvanje velikih slova, popravak označen prije slanja; Lekta #696 i #695, #704 provjeriti opseg | S03, S07 | 29.1. | Popravak vidljiv prije slanja na poslužitelj, strana imena točna, student prihvaća ili odbija svaki popravak | Tekst poslan bez studentova znanja |
| E14 | Revizija nakon komentara, prije i poslije, PR #3848 spojiti i #3838 popraviti | S03, S07 | 31.1. | Komentar, izmjena i usporedba prije i poslije vidljivi oboma, sistemski test zelen | Usporedba pokazuje krivi odlomak |
| E15 | Prečaci kao Docs i Word, lijepljenje bez tuđeg formatiranja, evidencija zalijepljenog bloka, PR #3843 popraviti | S03, S12 | 3.2. | Prečaci rade, zalijepljen tekst čist, blok zapisan u evidenciji jednako za studenta i nastavnika | Lijepljenje ruši format ili evidenciju |
| E16 | Performanse na radu od 100 stranica, izmjereno | S03, S10 | 5.2. | Mjerenje otvaranja i unosa na velikom radu zapisano s uređajem i verzijom, bez zastoja pri tipkanju | Spor editor na pravim završnim radovima |
| E17 | Uvoz DOCX s evidencijom uvoza vidljivom nastavniku, PR #3849 spojiti | S03, S12 | 7.2. | Uvezen rad čitljiv, uvoz zapisan i vidljiv nastavniku i studentu, izvorni tekst nepromijenjen | Uvoz prikrije podrijetlo teksta |
| E18 | Izvoz DOCX, PDF i LaTeX vjeran oglednom radu, provjeren na pravim radovima, PR #3841 spojiti | S02, S11 | 9.2. | Sva tri izvoza uspoređena s oglednim radom na pravim primjerima, razlike zapisane | Izvoz koji fakultet ne prihvaća |
| E19 | Šest oznaka izvora na zapisu, web #3846 i server #2188 spojiti | S04, S12 | 9.2. | Server prije klijenta, svih šest oznaka točno zapisano i prikazano, ugovor provjeren | Oznaka laže o podrijetlu teksta |
| E20 | Tablice i graf iz tablice provjereni, natpis i izvor | S02, S03 | 11.2. | Tablica i graf točni, natpis i izvor uz svaki, izvoz ih čuva | Graf različit od podataka u tablici |
| E21 | Slike s natpisom i izvorom, slika bez izvora označena | S02, S07 | 11.2. | Slika bez izvora označena prije predaje, s izvorom prolazi | Slika bez izvora prođe neopaženo |
| E22 | Vizualna formula s LaTeX-om iza nje, PR #3840 | S03, S02 | 13.2. | Formula se uređuje vizualno, LaTeX ostaje iza nje, izvoz točan, mobilno upotrebljivo | Formula se raspadne u izvozu |
| E23 | Crtež povlačenjem, svaka promjena verzionirana | S03, S12 | 15.2. | Crtež se mijenja povlačenjem, svaka promjena u povijesti kao i tekst | Tehnički dio bez evidencije nastanka |
| E24 | Tehničke promjene u povijesti rada | S12, S03 | 15.2. | Promjena tablice, slike, formule i crteža vidljiva u povijesti istim pravilima kao tekst | Povijest pokazuje samo tekst |
| E25 | Poravnanje i uvlake, PR #3842 | S02 | 15.2. | Poravnanje i uvlake po oglednom radu na 390, 768 i 1440, izvoz vjeran | Različit izgled po širini |
| E26 | Komentari otvoren, riješen, zatvoren, povijest ostaje | S07 | 17.2. | Cijeli životni ciklus komentara testiran, zatvoren komentar i dalje čitljiv u povijesti | Zatvaranje briše trag razgovora |
| E27 | Prijedlog izmjene, student prihvaća ili odbija s razlogom | S07, S03 | 17.2. | Prijedlog, prihvaćanje i odbijanje s razlogom vidljivi oboma, tekst se mijenja samo prihvaćanjem | Mentor tiho mijenja studentov tekst |
| E28 | Draft checkpoint vidljiv oboma | S07, S05 | 18.2. | Checkpoint spremljen, student i mentor vide istu verziju i vrijeme | Mentor vidi drugu verziju od studenta |
| E29 | Red pregleda bez rangiranja studenata | S07, S06 | 18.2. | Red pregleda po roku i statusu, bez poretka po sumnji ili ocjeni | Rangiranje postane presuda |
| E30 | Rubrika do kraja, promjena ocjene uz dodatnu potvrdu i trag | S07, S09 | 19.2. | Kriteriji studentu prije predaje, ocjena po kriteriju studentu, promjena traži dodatnu potvrdu i ostavlja trag; službena ocjena ostaje u Merlinu | Promjena ocjene bez traga |
| E31 | AI razine 0 do 3 u sučelju; pružatelja i trošak razine 3 odlučuje Daniel prije gradnje | S07, Daniel | 19.2. | Razina kolegija vidljiva i provedena u editoru; razina 3 ne radi bez Danielove odluke o pružatelju i trošku, uvijek s deklaracijom i ograničenjem | Neograničen AI ili trošak bez odluke |
| E32 | Tihi znak za velik zalijepljeni blok bez revizije, student vidi isti zapis i objašnjava, bez lažnih znakova na poštenim radovima | S12, S07 | 20.2. | Pošteni testni radovi bez znaka, velik blok označen tiho, isti zapis oboma, razlog za razgovor, ne presuda, bez AI postotka | Lažan znak uništi povjerenje |
| E33 | Izvoz evidencije uz dodatnu potvrdu, trag u dnevniku | S09, S07 | 20.2. | Izvoz traži dodatnu potvrdu, svaki izvoz u dnevniku pristupa koji student vidi | Evidencija izađe bez traga |
| E34 | Brisanje računa i zadržavanje predaje, PR #3775 prije pravih podataka | S09, S04 | 20.2. | Pravila zapisana i provedena, predaja zadržana prema pravilu, brisani račun ne otvara rad | Pravi podaci prije pravila brisanja |

## Prihvat editora

Editor je prihvaćen kad student na mobitelu i računalu, bez izlaska u drugi alat, otvori zadatak, piše, citira, koristi Lektu uz oznaku prije slanja, odgovara na komentar, vidi rubriku i AI razinu, predaje točnu verziju i vidi potvrdu, a nastavnik vidi isti rad, komentare, rubriku i evidenciju. Test cijelog toka u CI, pad blokira spajanje. Danielova provjera na telefonu prije 22.2.

## Najveći rizici

1. Gubitak rada pri prekidu veze ili odbijenom slanju, E04.
2. Mobilni editor koji tjera studenta u Docs, E06.
3. Pomoć koja prekrši AI razinu kolegija, E10 i E31.
4. Lekta šalje tekst bez studentova znanja, E13.
5. Uvoz i lijepljenje prikriju podrijetlo teksta, E15, E17, E19.
6. Lažan tihi znak na poštenom radu, E32.
7. Izvoz nevjeran oglednom radu, E18 i E25.
8. Tehnički elementi bez evidencije, E20 do E24.

## Danielove odluke

Pružatelj i trošak AI razine 3 prije gradnje E31. Prag tihog znaka i proračun lažnih znakova prije pilota, E32. Oblik izvoza evidencije, E33. Zadržavanje loga i predaje, E34.

## Izlaz 22.2.2027.

Jedan zapis: verzije, test cijelog toka, Danielova provjera na telefonu, E01 do E34 rezultat po poslu, P0 popis, blokade s vlasnikom i rokom, odluka o probi na fakultetu. Bez jednog ukupnog postotka dovršenosti.
