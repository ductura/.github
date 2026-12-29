# Mjerenje Faze 3, 2026-12-29

Mjereno na paketi iz PR ductura/.github#333, grana feat/copilot-faza-3,
commit 49c19bac05b80fb3e41c05153f3303976cbcc4ac, i testnom skupu od 30
izmišljenih radova iz PR Institution_front_web_chrome#3689, grana
feat/copilot-faza-2, commit 5718d76415f15b36a6b7596b5d66ceb8f916a06a.
Radovi su kosturi: naslov s ključnim pojmovima, uvod, metoda i zaključak
bez pravog sadržaja, 3 interdisciplinarna i 3 bez stručnih pojmova.
Nisu stvarni studentski radovi.

## Validator

Validator Faze 1 (validate.py, shema discipline-pack.schema.json s main
grane) prolazi na svih 19 paketa, izlaz 0:

    PROLAZ: 19 paketa, sve provjere prolaze.

Ukupno 302 pravila, broj po paketu odgovara manifestu. SHA-256 u
manifestu je hash kanonskog JSON-a paketa, ne bajtova datoteke:
provjereno 19 od 19, rulesetHash
d4cb2cb44c97c9f568a8199f9dcf78802cc1c83e1ee8b780b0ec0d2feb550d8a odgovara.

Napomena: validate.py nije u popisu datoteka PR #331 ni PR #333, pa je
korištena lokalna kopija; njezina shema je bajt po bajt jednaka shemi s
main grane, a paketi su jednaki lokalnom izlazu generatora.

## Propust u spajanju Faze 2 i Faze 3

Paketi Faze 3 nemaju polja koja jezgra Faze 2 traži: paket ima `id`, a
jezgra čita `packId`; paket nema `discipline` ni `methodologyKeywords`,
a klasifikacija filtrira pakete po `discipline` i metodologija se traži
po `methodologyKeywords`. Shema Faze 1 ta polja na razini paketa ni ne
dopušta. Treba adapter u učitavanju (packId = id, discipline = id za 6
pilot-polja, methodologyKeywords iz metodoloških paketa) ili izmjena
sheme i paketa. Bez toga klasifikacija ne radi, vidi dolje.

Format predikata također nije potvrđen: paketi koriste
`{op: all, rules: [contains_any_stem, not]}`, testni paketi Faze 2
koriste `{missingSection}`, `{signal}`, `{term}`, `{all: [...]}`, a
predicate.ts nije provjeren u ovom mjerenju. Mjerenje pravila dolje
koristi značenje iz generatora: okidač postoji u tekstu, a traženi
pojam ne postoji, na razini cijelog dokumenta, ne poglavlja.

## Klasifikacija, 30 radova

Kakvo jest, bez adaptera: točnost 3 od 30, 10,0 posto. Sigurni 0 od 24,
interdisciplinarni 0 od 3, nesigurni 3 od 3. Svi radovi izlaze kao
uncertain jer nijedan paket nema `discipline`.

S minimalnim adapterom (discipline = id za economics, law, psychology,
mechanical, history, computing), istim bodovanjem i pragovima kao
classify.ts (prag 6, omjer 0,75): točnost 21 od 30, 70,0 posto.
Sigurni 15 od 24, interdisciplinarni 3 od 3, nesigurni 3 od 3.

Po disciplini: economics 1 od 4, law 1 od 4, psychology 3 od 4,
mechanical 4 od 4, history 2 od 4, computing 4 od 4, svaki
interdisciplinarni par 1 od 1, nesigurni 3 od 3.

Po vrsti rada: seminarski 7 od 9, završni 4 od 6, diplomski 4 od 6,
doktorski 3 od 6, esej 1 od 1, bez vrste 2 od 2.

Uzrok promašaja su ključne riječi paketa: to je prvih 12 abecedno
poredanih okidača pravila, težina 3 za sve. Nedostaju jezgreni pojmovi
(bilanc, prihod, zakon, ustav, uzorak, ispitanik, stoljeć, kralj), a
unutra su opći pojmovi koji boduju svaki rad (istrazivanj u psychology,
podac u economics, grad u history iz riječi gradiva). Sam opći pojam
istrazivanj daje psychology 7,5 bodova na svakom kosturu, iznad praga 6,
pa se economics, law i history radovi bez jačeg vlastitog pojma
klasificiraju kao psychology.

Metodologija: unknown na 30 od 30, jer paketi nemaju
methodologyKeywords. Posljedica u evaluate.ts: kad je metodologija
unknown, metodološka pravila se ne filtriraju, pa literature_review i
survey_quantitative paketi (area general) ulaze u svaki rad.

## Lažni alarmi

Na označenim primjerima pravila, 302 pozitivna i 302 negativna:
lažni alarmi 0 od 302 negativna, 0,00 na 100. Propušteni 5 od 302
pozitivna, 1,66 na 100, svi zbog slova đ: okidači uredaj i dogadaj ne
nalaze se u tekstu uređaj i događaj ako normalizacija ne mapira đ u d.
Ako normalize.ts to radi, propuštenih je 0; to nije provjereno.
Primjeri su građeni iz istih okidača i traženih pojmova kao pravila, pa
0 lažnih alarma ovdje nije dokaz za stvarne radove.

Na 30 kostura, s adapterom, prije ograničenja na najviše 3 prijedloga:
324 prijedloga, 10,8 po radu, 1080 na 100 radova. Kosturi nemaju
sadržaj, pa većina prijedloga pogađa stvarno prazna mjesta i ne može se
zvati lažnim alarmom. Mjerljiv dio je prijedlog iz paketa izvan
očekivanog (general, očekivano područje i očekivana disciplina):
87 od 324, 26,9 posto prijedloga, 290 na 100 radova. Od toga
metodološki paketi bez detektirane metodologije 55 (survey_quantitative
25, literature_review 24, engineering_design 6), kriva disciplina ili
područje 32.

Prijedlozi po paketu, ukupno i od toga izvan očekivanog paketa:
general 129 (0), drustvene 60 (8), survey_quantitative 25 (25),
literature_review 24 (24), psychology 18 (7), law 16 (7), economics 15
(10), tehnicke 9 (0), mechanical 7 (0), computing 7 (0),
engineering_design 6 (6), history 5 (0), humanisticke 3 (0). Ostali
paketi 0. Bez adaptera ukupno 317 prijedloga.

Po vrsti rada, prijedlozi ukupno i izvan očekivanog paketa:
seminarski 112 od 9 radova (35), završni 75 od 6 (21), diplomski 75 od
6 (16), doktorski 62 od 6 (15), esej 0 od 1 (0), bez vrste 0 od 2 (0).
Na 100 radova: seminarski 1244, završni 1250, diplomski 1250,
doktorski 1033, esej 0. Esej i radovi bez vrste daju 0 jer kosturi bez
stručnih pojmova nemaju okidače, a pravila s workTypes ne prolaze bez
vrste rada.

## Što nije mjereno

- Stvarni studentski radovi, pravi lažni alarmi i propušteni prijedlozi
  na njima. Testni skup su izmišljeni kosturi s ključnim pojmovima.
- Stvarni izlaz jezgre Faze 2: predicate.ts, normalize.ts, rank.ts,
  phase.ts i types.ts nisu provjereni, pa format predikata, mapiranje đ,
  rangiranje i faza pisanja nisu potvrđeni. Bodovanje klasifikacije i
  filtriranje po vrsti rada preslikani su iz classify.ts, features.ts,
  evaluate.ts, methodology.ts i engine.ts.
- Prikaz najviše 3 prijedloga po radu i skriveni ostatak, jer rank.ts
  nije provjeren. Brojke prijedloga su prije tog ograničenja.
- Paketi bez pilot-discipline u klasifikaciji: prirodne, biomedicina,
  biotehnicke, umjetnicko i interdisciplinarno nemaju radove u skupu,
  pa za njih nema točnosti ni lažnih alarma na radovima.
- Vrste rada esej, podnesak i specijalistički na pravim primjerima:
  skup ima 1 esej bez pojmova, nijedan podnesak ni specijalistički rad.
