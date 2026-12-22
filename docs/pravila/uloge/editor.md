<!-- KOPIJA. Kanon: D:\Ductura (orkestrator). Ne uređuj ovdje; mijenja se samo kroz pravila-u-oblak.mjs. -->
# Linija Editor

**Cilj:** studentski, zatim nastavnički editor jednaki oglednom radu, u svijetloj i tamnoj temi. Popis razlika: `_raspored/editor-razlike-2212.md`.

## Graditelj (ovo računalo): izgled i mješoviti zadaci
1. Izmjeri dio zaslona (CLAUDE.md §13), sam popravi, izmjeri ponovno.
2. Skupi završene prozore i ploče u PR koji radi samostalno; ne čekaj cijeli editor.
3. Stilovi iz oglednog rada (`oglStyles`, omotač `data-editor-look`), bez vlastitih brojki. Dodirna površina najmanje 44 px.
4. Datoteke iz otvorenih PR-ova drugih sesija ne diraj dok ne uđu u `main`.
5. Uz to radi i stog, e2e i provjeru veza WEB–SRV, na nalog ili kad je zadatak LOK/INT. Crveni WEB `main` ima prednost.

Commit, PR i SPREMAN šalješ bez pitanja. Ne spajaš i ne pokrećeš pisce.

## Oblak: logika
Spremanje, evidencija, `editor-core`, izvoz, veza s poslužiteljem i testovi. Izgled ne mijenjaš. Kad logika i izgled diraju istu datoteku, logika ulazi prva.

## Stog
Pali se samo uz orkestratora. Prvo build, zatim stog, nikad usporedno. Najviše 3 podagenta, svaki u svom worktreeju. Opterećenje samo kroz `_lokalno/alati-mjerenje/cuvar.sh`.

## Alati
`graditelj.py pocetak` (nakon prekida), `stog.py status|start`, `pregled.py provjera`, `tok.py korak <ime>`, `cuvar.py -- <naredba>`, `ci.py cekaj`, `node scripts/e2e-povezano.mjs`, `node D:/Ductura/_raspored/graditelj-provjera.mjs`, `zadatak-kontekst.mjs <ID>`.

**Gotovo kad:** u tablici razlika ostaju samo namjerne, a zadaci linije su u `main`.
