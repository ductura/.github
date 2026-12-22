# Prototipovi Ducture

## Editor: paketi koji vrijede (vlasnik, 13. 12. 2026.)

Ova tri paketa su izvor izgleda i funkcija za editor, uz prednost oglednog rada. Od 20. 12. 2026. (vlasnik) izgled, raspored, razmaci i kompaktnost svakog prozora i ploče editora preuzimaju se iz oglednog rada (`packages/app/public/ogledni-rad` u repou institucijskog weba). Kad se ogledni rad i paket razlikuju, vrijedi ogledni rad. „Isto kao paket” ispod vrijedi samo uz tu prednost. Paketi su uvijek dostupni za pogled:

- `editor-student/`: studentski editor („Ductura_Student”). Otvara se kroz `editor-student/dist/index.html`.
  - Studentski editor mora izgledati i raditi isto kao ovaj paket: okvir, paneli i svaka kartica, ploča, skočni prozor i dijalog koji se otvori.
  - Isto vrijedi za mentorski prikaz u istom paketu, koji je pogled nastavnika dok student piše.
- `editor-nastavnik-v21/`: nastavnički editor („Ductura_Editor_V2_1”), za pregled rada nakon predaje. Otvara se kroz `editor-nastavnik-v21/dist/index.html`.
- `editor-nastavnik-predano/`: nastavnički pregled predanog rada („Ductura_Predani_rad”, 13. 12. 2026.). Otvara se kroz `editor-nastavnik-predano/dist/predaja/index.html`.
  - Nastavnik čita predani rad: sadržaj, oznake pročitanog, pitanja za obranu, privatne bilješke, završni osvrt, usporedba, „O predaji” i ulaz u reprodukciju.
  - Mora izgledati i raditi isto kao paket, sa svakom opcijom i prozorom koji se otvori. Ono što paket naziva „prototip” u aplikaciji radi stvarno, preko poslužitelja.

Iznimke od „isto kao paket”:
- Na papiru nema ukrasa iz paketa (valovi i ptice).
- Papir ostaje naš: list kao u Wordu, u fontu i formatu fakulteta.
- Ikone i logo „D” ostaju naši.
- Motor teksta, spremanje i izvoz u Word ostaju naši. Ono što paket radi u pregledniku (localStorage) kod nas radi poslužitelj.
- Pravila o sučelju (bez obojene lijeve trake, bez „·”) i dalje vrijede.

Iz paketa su izostavljeni `jszip.js` (dvojna licenca s GPL dijelom; zato u studentskom paketu u ovom primjerku ne rade uvoz iz Worda, izvoz u Word ni `checks.cjs`, iako ih njegov README opisuje), `test.log` i izvorni PDF nastavničkog paketa. Fontovi su pod OFL licencom (`dist/fonts/OFL-*.txt`), ikone pod ISC licencom (`dist/vendor/lucide-LICENSE.txt`, `dist/studio/lucide-LICENSE.txt`), a PDF čitač u paketu predanog rada pod Apache-2.0 (`dist/studio/source-assets/PDFJS-LICENSE.txt`). Podaci u paketima su izmišljeni.

## Stari prototipovi (arhiva)

Prototipove ispod vlasnik je odobrio 19. 11. 2026. Od 13. 12. 2026. ostaju samo radi evidencije ekrana i funkcija. Pravilo da sučelje mora biti isto kao oni više ne vrijedi. Za editor vrijede paketi iznad. Nisu proizvodni kod.

## Sadržaj

- `nastavnik/`: prototip nastavničkog sučelja (`Ductura_nastavnik.html`) i kartice ekrana s odlukama (`Ductura_nastavnik_kartice.html`).
- `student/`: prototip studentskog sučelja (`Ductura_student.html`) i kartice ekrana (`Ductura_student_kartice.html`).
- `editor/`: prototip editora. Otvara se kroz `editor/index.html` s lokalnog poslužitelja (npr. `npx serve editor`), jer učitava datoteke preko `fetch`. Pravila oblikovanja su u `editor/rules/`, primjer rada u `editor/samples/`, a tuđe biblioteke u `editor/vendor/`.
- `inventar/`: popisi svega što prototipovi sadrže, po ekranima i funkcijama (editor, student, nastavnik).
- `plan/`: plan valova izgradnje (`PLAN-VALOVA.md`), zadaci za prve valove (`ZADACI-VAL-1-2-4.md`) i vlasnikovi odgovori na otvorena pitanja (`ODGOVORI-DANIEL-2026-11-19.md`).

## Tekst studentske obavijesti

Obavijest u [studentskom prototipu](student/Ductura_student.html) i njezin opis u [inventaru](inventar/INVENTAR-student.md) usklađeni su 14. 12. 2026. s funkcijama rubrika i objave radnih ocjena u aplikaciji. Razlikuju privatne radne zapise od objavljenih razina rubrike, obrazloženja i radne ocjene. Nacrt izvješća ostaje označen kao nedostupan. Postojeća pravila potvrđivanja obavijesti ostaju jednaka.

Povijesna preslika u [`docs/ductus/`](../docs/ductus/README.md) ostaje neizmijenjena. Njezini opisi tadašnje dostupnosti nisu aktualni tekst studentske obavijesti; za njega vrijede gornje poveznice.

## Podaci

Svi podaci u prototipovima su izmišljeni: studenti, nastavnici, kolegiji, radovi, izvori i datumi. Primjer rada u editoru je `editor/samples/primjer-izmisljeni.json`, izmišljeni rad o izmišljenom gradu. Testovi, fixturei i drugi repoi koriste samo taj primjer.

## Tuđe biblioteke

Mapa `editor/vendor/` sadrži gotove pakete tuđih biblioteka (Tiptap, KaTeX, PDF.js, Hunspell) i hrvatski rječnik za provjeru pravopisa. Popis i stanje licenci su u `editor/vendor/LICENCE-TRECIH-STRANA.md`. Za te datoteke vrijede njihove licence, ne licenca ovog repoa.
