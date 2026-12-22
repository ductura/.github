# BRZ-MJERENJE: gdje odlaze vrijeme i tokeni (19. 12. 2026.)

Zadatak BRZ-MJERENJE-1912 (Daniel 19. 12. „Može sve”). Graditelj je izmjerio CI, sesije u oblaku i lokalne worktreeove. Ovaj dokument je samo mjerenje i prijedlozi. CI, `ci-ok` i postavke okruženja nisu mijenjani.

## Sažetak

1. **CI-jem upravlja jedan posao: `sistem` e2e.** WEB PR koji ga pokreće traje 13,5 do 16 minuta, a bez njega 7,5 do 9 minuta. Ostalih 28 poslova završi za 5 do 6,5 minuta.
2. **Red za runner je obično ispod 1 minute.** Kad se preklope tri do četiri pokreta, red naraste na 5 do 17 minuta (WEB #2442: 17:21, SRV #1798: 9:06). WEB pokret ima 27 do 29 poslova, a ne 17 do 20 kako piše u starom zapisu, pa organizacija (Team, oko 60 poslova) puni dva pokreta.
3. **Oblak se ne gubi na kloniranju ni na instalaciji.** Priprema sesije traje 23 s (repozitoriji se samo osvježe, setup skripta je u cacheu, „warm spare”), a `node_modules` je već tu. Vrijeme odlazi na `tsc` koji pada bez memorije, na lokalni e2e i na čekanje CI-ja.
4. **Lokalna instalacija je jeftina** (10 s iz zajedničkog spremišta). Skupi su 50 worktreeova s vlastitim `node_modules` i typecheck bez inkrementalnog cachea.

## Uzorak i metoda

- **CI:** `ci.py mjeri` nad 10 WEB i 10 SRV zelenih PR-ova i vlakova od 19. 12. (WEB #2459, #2456, #2450, #2432, #2427, #2458, #2449, #2429, #2452, #2442; SRV #1801, #1799, #1794, #1793, #1790, #1798, #1797, #1792, #1791, #1800). WEB #2432 je izbačen iz prosjeka jer je ponovno pokretan (negativan red u ispisu).
- **Oblak:** `RemoteTrigger get_run_log` nad tri sesije: pisac KOD-JEZICI-WEB (Opus, WEB #2457), pisac NF-A-MENTOR-PRIJENOS-WEB (Sonnet, WEB #2451) i recenzent web#2457 (Opus). Uzorak je namjerno malen radi štednje tokena. Obrasci su se ponavljali, pa veći uzorak ne bi promijenio zaključke.
- **Lokalno:** popis `node_modules/.modules.yaml` u `D:\Ductura\_lokalno` i `_wt-*`, te mjerenje svježeg worktreea WEB-a na `origin/main` (450b60f).

## (a) CI

### WEB

| PR | Vrsta | Ukupno | Poslova | Najdulji red | Najdulji posao |
|---|---|---|---|---|---|
| #2459 | vlak | 13:46 | 29 | 0:48 | sistem 11:18 |
| #2456 | vlak | 14:47 | 28 | 1:57 | sistem 12:35 |
| #2450 | vlak | 15:42 | 28 | 0:21 | sistem 13:45 |
| #2427 | vlak | 16:18 | 28 | 5:33 | sistem 13:59 |
| #2458 | PR (.github, kritično) | 13:37 | 29 | 1:34 | sistem 11:44 |
| #2449 | PR (evidencija, kritično) | 14:19 | 29 | 0:31 | sistem 11:54 |
| #2442 | PR | 29:10 | 28 | 17:21 | sistem 14:43 |
| #2429 | PR | 9:06 | 27 | 1:43 | ui behaviour 5:52 |
| #2452 | PR | 7:42 | 27 | 0:08 | app 4/16 6:15 |

- **Kritični put je `sistem`** (11 do 14 min) kad god se pokreće: na vlakovima i na PR-ovima koji diraju kritične putanje. Bez njega PR završi za 7,5 do 9 min.
- **Shardovi `app` (16) i `ui behaviour` (3)** traju 4,5 do 6,5 min i ujednačeni su. Daljnje dijeljenje ne bi skratilo pokret dok postoji `sistem`, a povećalo bi red.
- **Red:** medijan oko 0:30, ali u vršnim trenucima 5 do 17 min. To je izravna posljedica 28 poslova po pokretu.

### SRV

| | Ukupno CI | Najdulji posao | Red |
|---|---|---|---|
| Uobičajeno (8 od 10) | 6:28 do 8:26 | pgTAP shardovi 4:35 do 7:06 | ispod 0:25 (jednom 1:25) |
| Vršno (#1799, #1798) | 12:45 i 15:57 | isto | 3:42 i 9:06 |

- 11 poslova; kritični put su shardovi pgTAP-a. Zaseban pokret „PDF/A-2u i jednakost izvoza” (1:37 do 3:30) ide usporedno i ne smeta.
- Kad je SRV spor, uvijek je kriv red, ne posao. Red stvaraju WEB pokreti koji se istodobno vrte u istoj organizaciji.

## (b) Oblak

| Faza | KOD-JEZICI (pisac, Opus) | NF-A-MENTOR (pisac, Sonnet) | Recenzent web#2457 |
|---|---|---|---|
| Priprema (sandbox, repozitoriji, setup) | 23 s (12 repozitorija, 18 s) | buđenja 2 do 5 s („Using existing repository clones”) | 12 s (3 repozitorija, 7 s) |
| `pnpm install` | nije potreban (gotov u okruženju) | nije potreban | nije potreban |
| Prvi rad | 754 s, 75 koraka | 685 s, 43 koraka | 139 s, 16 koraka |
| Typecheck | 3 pokušaja: 2 pada bez memorije, oko 3,5 min izgubljeno; uspjeh tek s `--max-old-space-size=8192` | prošao (manji opseg) | ne radi |
| Testovi (vitest povezano) | oko 2 min | 13 do 255 testova, do oko 20 s | ne radi |
| Lokalni e2e | preskočen (procjena alata 14 min) | `next build` + test oko 25 s po pokretu; prvi pokušaj pao jer Playwright nije našao preglednik (oko 2,5 min) | ne radi |
| Lint | ESLint pada: u korijenu nema `eslint.config.*` | isto | ne radi |
| Čekanje CI-ja | oko 16 min, uz ručne `sleep 60` i `sleep 90` | buđenja na obavijest, 8 do 14 s svako | ne čeka |
| Dodatni krug CI-ja | ne | da: skener zabranjenih izraza nije pokrenut lokalno, pao je u CI-ju | ne |

Zaključci za oblak:
- **Kloniranje i instalacija su već riješeni** pripremljenim okruženjem. Tu nema dobitka.
- **Najveći gubitak po piscu je `tsc` bez memorije** (oko 3,5 min i 3 dodatna koraka, uz tokene za čitanje ispisa pada).
- **Drugi gubitak je CI koji se mogao uhvatiti lokalno** (skener zabranjenih izraza): jedan dodatni pokret od 28 poslova i oko 15 min čekanja do SPREMAN.
- **Ručno čekanje sa `sleep`** troši korake. Pisac koji čeka obavijest PR-a troši 8 do 14 s po buđenju.

## (c) Lokalno

- **50 worktreeova ima vlastiti `node_modules`**; 5 ih je instalirano danas (g-d0, g-dopune, g-izv2449, g-prije, g-savjeti), ostali su od 19. 11. do 13. 12.
- **Svježa instalacija WEB-a** (`pnpm install --frozen-lockfile --offline`, spremište `D:\.pnpm-store`): **10 s**. pnpm koristi tvrde veze, pa je i zauzeće diska malo. Instalacija nije usko grlo.
- **Typecheck `packages/app`** (`tsc --noEmit`, Windows, 16 GB): prvi pokret 78 s, drugi pokret 15 s (topli diskovni cache, uz `--max-old-space-size=8192`). Lokalno nije pao bez memorije; u oblaku s manje memorije pada (vidi (b)).
- **Inkrementalni cache**: samo 8 `*.tsbuildinfo` u svim worktreeovima, pa svaki typecheck kreće od nule. Isto vrijedi za `.next` (8 mapa), pa svaki lokalni e2e radi puni `next build`.

## Prijedlozi po isplativosti

| # | Prijedlog | Tko | Očekivani dobitak | Rizik |
|---|---|---|---|---|
| 1 | `NODE_OPTIONS=--max-old-space-size=8192` za `tsc` u nalogu pisca (`mk-pisac.mjs`) ili u postavkama okruženja oblaka | orkestrator (nalog) ili Daniel (okruženje) | oko 3,5 min i 3 do 5 koraka po WEB piscu koji radi typecheck; manje tokena za čitanje padova | nikakav; samo više memorije za `tsc` |
| 2 | U nalog pisca dodati lokalni skener zabranjenih izraza i točnu putanju Playwright preglednika (`/opt/pw-browsers/chromium`) | orkestrator (`mk-pisac.mjs`) | jedan izbjegnut krug CI-ja (28 poslova, oko 15 min do SPREMAN) kad god bi skener pao; oko 2,5 min po piscu koji vrti e2e | nikakav |
| 3 | Pisci čekaju CI preko obavijesti PR-a, ne `sleep` | orkestrator (nalog) | 5 do 10 koraka po piscu | nikakav |
| 4 | CI samo za dirano na PR-u, puni skup na vlaku: `sistem` na PR-u samo kad dira njegove putanje (danas već tako za nekritične, vidi #2429 i #2452), a na vlaku uvijek | Graditelj, zaseban zadatak; mijenja CI, pa traži odluku i kritični pregled | kritični PR 13,5 do 14,5 min → 8 do 9 min; manje poslova u redu | srednji: e2e grešku uhvati tek vlak. Vlak ionako vrti puni skup, pa se ništa ne slabi |
| 5 | Manje poslova po WEB pokretu (npr. `app` 16 → 12 shardova, uz jednak ukupni rad) | Graditelj, zaseban zadatak (CI) | kritični put isti (`sistem`), red u vršnim trenucima kraći, procjena 30 do 40 % manje čekanja kad se preklope 3 pokreta | nizak; treba mjerenje prije i poslije |
| 6 | Dodati `eslint.config.*` u WEB korijen ili iz naloga maknuti lokalni ESLint | vlasnik WEB-a / orkestrator | 1 do 2 koraka po piscu (pad ESLint-a pa objašnjenje) | nizak |
| 7 | Okruženje oblaka za WEB pisca klonira samo potrebne repozitorije (danas 12) | Daniel (postavke okruženja) | oko 15 s po sesiji; malo | nikakav |
| 8 | Lokalno: počistiti stare worktreeove (prije 13. 12.) i uključiti `incremental` za `tsc` lokalno | Graditelj (čišćenje), zaseban zadatak za `incremental` | disk i preglednost; s `incremental` drugi typecheck preskače nepromijenjeno (danas hladni pokret 78 s) | nizak |

Build cache za `next build` u CI-ju i gotova slika spremnika nisu na vrhu popisa. Kritični put je `sistem` e2e, a ne build. Sistemski paketi Playwrighta već su u cacheu (oko 18 s, zapis u skillu CI brzine).

## Što nije mjereno

- Tokeni po sesiji u oblaku: `get_run_log` ne daje broj tokena. Koraci (turns) su posredna mjera.
- Pokreti stariji od 19. 12. i vlakovi dizajna i editora (#2448, #2433, #2431).
