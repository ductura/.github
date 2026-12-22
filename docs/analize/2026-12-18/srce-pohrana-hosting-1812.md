# Srce, pohrana u Hrvatskoj i hosting (18. 12. 2026.)

## Zaključak
- Nijedan propis koji smo našli ne traži da podaci Ducture budu fizički u Hrvatskoj. GDPR dopušta EU; Neon eu-central-1, Render Frankfurt i R2 EU su u EU.
- Tri stvari treba riješiti prije pilota:
  1. Neon, Render i Cloudflare su američke tvrtke. Trebaju DPA s ugovornim klauzulama (SCC) ili oslonac na EU-US DPF i javni popis podobrađivača. Fakultet je voditelj obrade, Ductura izvršitelj (čl. 28 GDPR).
  2. Zakon o državnoj informacijskoj infrastrukturi (NN 72/2025), čl. 7(1): „javne ustanove čiji je jedini osnivač Republika Hrvatska” obvezne su koristiti državnu infrastrukturu (CDU, čl. 17). Zakon ne imenuje visoka učilišta i nema izričite iznimke. Otvoreno pravno pitanje je veže li to fakultet i za vanjsku SaaS uslugu.
     - Čl. 27(1) traži pohranu u Hrvatskoj samo za **registre** s osobnim podacima. Ductura nije registar, ali uvoz iz ISVU-a (val 22) treba ponovno provjeriti.
  3. Zakon o kibernetičkoj sigurnosti (NN 14/2024, NIS2): ako je fakultet kategoriziran subjekt, od nas kao dobavljača tražit će mjere sigurnosti lanca opskrbe i prijavu incidenata. To pokrivaju OPS-VANJSKI-NADZOR i postupak incidenta.
- AAI@EduHr: usluga se registrira preko matične ustanove (FPZG). Pravila certificiranja (2024.) traže obavijest korisniku o svrsi obrade i točne podatke o administratoru usluge. Puni tekst nije dohvaćen jer je poslužitelj vratio HTTP 403, pa ga treba pročitati ručno.
- Srce nudi HR-ZOO **VDC** (virtualni podatkovni centri) u Zagrebu, Osijeku, Rijeci i Splitu, samo za sustav znanosti i visokog obrazovanja. To je opcija za ustanovu koja traži podatke u Hrvatskoj: smještaj preko fakulteta, uz dogovor sa Srcem. Nije za pilot.

## Usklađenje zadataka
- POGON-NEON-*, POGON-CLOUDFLARE-*, OPS-VANJSKI-NADZOR: ostaju, sve u EU (Sentry samo EU regija).
- Novi zadatak DOK-PODOBRADITELJI-DPA: popis podobrađivača (Neon, Render, Cloudflare, R2, nadzor, OpenAI), regija, DPA/SCC i dopuna `privacy/08-inventar-tokova-podataka.md` stupcem lokacije.
- Novi zadatak POGON-SRCE-VDC-OPCIJA (drži): stog mora moći raditi i na HR-ZOO VDC-u (Docker, Postgres bez posebnosti Neona). Pitanje Srcu i FPZG-u postavlja samo Daniel.
- Owner queue (pravnik): veže li čl. 7 Zakona o DII fakultet za SaaS; status fakulteta po Zakonu o kibernetičkoj sigurnosti.

## Izvori
- https://narodne-novine.nn.hr/clanci/sluzbeni/full/2025_04_72_934.html (čl. 7, 17, 27, 28–31)
- https://narodne-novine.nn.hr/clanci/sluzbeni/2024_02_14_254.html
- https://srce.unizg.hr/sites/default/files/srce/o-srcu/Izvjestaji_o_radu/srce_izvjestaj2024.pdf
- https://srce.unizg.hr/sites/default/files/srce/pzz/Brosura_DC_web.pdf
- https://arhiva.aaiedu.hr/sites/default/files/content_files/docs/pravila_za_certificiranje_usluga_za_2024_aaieduhr.pdf (403, nije pročitano)
