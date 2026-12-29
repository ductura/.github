# Paketi pravila Faze 3, v1.0.0

19 paketa, 302 pravila: general 24, 8 krovnih područja 96, 6 pilot-polja 120, 4 metodologije 62. Svako pravilo ima whyHr, pozitivan i negativan primjer i workTypes gdje se očekivanja razlikuju, uključujući esej, podnesak i specijalistički rad u oba oblika. Izvor ili oznaka za provjeru u IZVORI.md, s vlasnikom i sljedećim korakom; pravilo za provjeru je samo hint. Semver 1.0.0, SHA-256 po paketu i rulesetHash u manifest.json, redoslijed učitavanja u polju redoslijedUcitavanja. Svako polje u manifestu nosi nacionalnu NN oznaku i ISCED-F oznaku; ISCED-F je provjeren 2026-12-29 (drustvene i interdisciplinarno nemaju jednu oznaku, oznaka ide na paket polja, umjetnicko je 021). Paketi nose countryId HR i languageId hr.

README po paketu: README-<paket>.md. Bilješke izdanja: BILJESKE-IZDANJA-v1.md. Mjerenje: MJERENJE-v1.md.

Provjera: python3 validate_packs.py, pokvaren paket: python3 validate_packs.py --selftest. Validator Faze 1 (shema) prolazi na svih 19 paketa, provjereno 2026-12-29.

Mjerenje klasifikacije i lažnih alarma na testnom skupu Faze 2 napravljeno je 2026-12-29, vidi MJERENJE-v1.md: s adapterom točnost 21 od 30, bez adaptera 3 od 30 jer paketi nemaju discipline i methodologyKeywords; dok se to ne zatvori i pragovi ne prođu, v1 nije izdan za studente.

Odluka Daniela 2026-12-29: 227 od 302 pravila s oznakom za provjeru ostaje hint u v1. Ne dižu se na recommended ni important dok se ne upiše točan izvor s dokumentom i stavkom.
