# Odluke i zadaci 18. 12. 2026.

Sažetak Danielovih odluka iz razgovora s orkestratorom. Zadaci su u red.json (ID-evi navedeni).

## postoci-podrijetla-ostaju

Daniel 18. 12. 2026. („Ostavimo”): udjeli podrijetla u postocima (WEB teacher/provenance/origin.ts `OriginShare.percent`, pragovi hard/soft po fakultetu) ostaju.

**Razlog:** računaju se iz zabilježenih događaja, ne kao vjerojatnost autorstva; ne blokiraju, ne sankcioniraju, student vidi isto.
**Primjena:** ne otvaraj zadatak za uklanjanje; načelo „bez postotaka” odnosi se na AI detektore i vjerojatnost autorstva.

## ai-razine-po-fakultetu

Daniel 18. 12.: „treba imati i posebne razine, ovisno o tome kako ih fakultet želi”. Fakultet definira vlastiti skup AI razina; svaka se mapira na postojeću serversku provedbu (prohibited/partially_allowed/encouraged). Zadatak AI-RAZINE-FAKULTET-SRV (Poslužitelj, kritično), zatim -LOGIKA i -IZGLED.

**Razlog:** fakulteti imaju različita pravila o AI-ju; fiksne tri razine nisu dovoljne.
**Primjena:** nove značajke vezane uz AI pravila (npr. LAB-ZNAK-LIJEPLJENJE) pišu se nad konfigurabilnim razinama, ne nad fiksnim 0–3 ili tri pravila.

## undertext-dorada

Daniel je 18. 12. 2026. rekao „Da” na obje stvari iz analize Undertexta (`_raspored/analize/undertext-analiza-1812.md`):
- Odbijeni AI razgovori (pročitano, nije preneseno) se NE bilježe u evidenciju; bilježi se samo ono što je ušlo u tekst.
- Upisano u red.json: EVID-DORADA-SRV, EVID-DORADA-WEB, DOK-MODEL-POVJERENJA, PREDAJA-OZNAKA-LOGIKA, LAB-PROVJERA-JAVNE-POTVRDE; LAB-EDITORA-PROTO dobio točku 6 (prag dorade). NALOG c.7826664340.

**Razlog:** privatnost (nadzor razmišljanja, ne rada); dorađeno po rasponu znakova, ne po rečenici.
**Primjena:** EVID-IZVOZ-ZALBA i EVID-AI-POZIV-POTPIS NISU odobreni (nisu bili u pitanju) — ne upisuj bez novog „da”. Capture (TLSNotary) tek nakon pilota.

## znak-safeassign-ugovor

Daniel 18. 12. 2026. odobrio plan iz #2074 c.7826641994 („Može da, sve napravi”).

Upisano u red.json: DOK-PILOT-UGOVOR-TOCKE (orkestrator, GH docs), IZVJ-UKLONI-IZVOR-SRV → IZVJ-UKLONI-IZVOR-LOGIKA, PIL-UVODJENJE-PO-KOLEGIJIMA; LAB-EDITORA-PROTO točka 7; pravila znaka u EVID-DORADA-WEB.

**Razlog:** znak zalijepljenog dijela je razlog za razgovor, ne presuda (bez postotka, ne blokira predaju, ne mijenja ocjenu).
**Primjena:** sam znak se ne gradi dok Daniel ne odluči o opsegu i pragu nakon Lab mjerenja (točka 7). Ugovorni prilog se nikome ne šalje; ne tvrditi da imamo bazu sličnosti, AAI ili ISVU.

## slicne-aplikacije
Daniel je 18. 12. 2026. odobrio prijedlog iz `_raspored/analize/slicne-aplikacije-sto-dodati-1812.md`. Upisana su 23 zadatka u red.json, faza A (prije pilota): LTI13-*, AI-IZJAVA-UVIJEK-*, SLICNOST-KATEGORIJE-*, SLICNOST-STUDENT-NACRT-*, PASTE-IZVOR-*, AI-RAZINA-U-ZADATKU-PROVJERA, LIT-PROVJERA-POSTOJANJA-*, ANON-OCJENJIVANJE-*, AI-PSEUDONIMIZACIJA-SRV; faza B (nakon pilota): RUBRIKA-STATISTIKA-*, V19-KALIBRACIJA-SRV, KOHORTA-TRIJAZA-SRV, GLASOVNI-KOMENTAR-SRV, KORPUS-HRCAK-ARHIVA-SRV, DOCX-C2PA-SRV.
**Razlog:** popuniti ono što drugi alati dobro rade, bez AI postotaka i detektora.
**Primjena:** faza A puštaj pisce prvo; KOHORTA čeka prag znaka (znak-safeassign-ugovor-1812); LAB-ISPIT-PLAN uskladiti sa SEB preporukom.

## neon-baza

Daniel 18. 12. 2026: „Mi sad trebamo koristiti Neon”, zatim „napravi sve što misliš da je najbolje … da sve funkcionira kako Bog zapovijeda”.
Odluka orkestratora (delegirano): Neon Launch, eu-central-1, odvojeni projekti prod/staging, autosuspend isključen na prod; API i worker ostaju Render Frankfurt; Cloudflare proxy (Full strict, WAF, rate-limit na auth) ispred API-ja i produkcijskog sučelja; Vercel staging ostaje DNS-only; R2 za offsite (već odlučeno); vanjski nadzor dostupnosti + Sentry EU kao opcija.
Zadaci: POGON-NEON-PRIPREMA-SRV, POGON-NEON-PROBA-PRIJENOSA (drzi), POGON-CLOUDFLARE-PROXY-SRV, POGON-CLOUDFLARE-WEB, OPS-VANJSKI-NADZOR (drzi).
SRV koristi set_config(..., true) / SET LOCAL → spojiv s Neon poolerom; client-ip.ts ima TRUSTED_PROXIES (treba Cloudflare raspone).

**Razlog:** Danielova odluka o pružatelju baze; ostalo delegirano.
**Primjena:** računi, tajne, Cloudflare klikovi, prijenos i deploy su Danielovi (§6). Zamjenjuje bazni dio odluka-hosting-2611; vidi pogon-kljuc-offsite-1012, email-dns-gotovo.

**Ovlast 18. 12. (Daniel):** „ako ti ne smiješ, slobodno ti napravi sve … neon račun otvoren … možeš sve ostalo isto raditi slobodno.” Orkestrator smije: Neon projekt, Cloudflare postavke (DNS/proxy/SSL/WAF), račune za nadzor, prijenos na stagingu, deploy. I dalje samo Daniel: upis lozinki, ključeva i URL-ova baze s lozinkom u bilo koje polje (Render env), 2FA/prijava; prijelaz produkcije najavim prije.
