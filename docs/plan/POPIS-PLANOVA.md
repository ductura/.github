# Popis planova, zadataka i uputa

Stvara ga `scripts/plan-popis.mjs`; ne uređuje se rukom. Ovim se popisom ništa ne briše.
Sudbina je prijedlog: brisanje dolazi tek uz 100 % pokrivenosti i zaseban PR po području.
Privatni repozitoriji prikazani su samo zbrojem.

Ukupno: 522 datoteka, 25847 KB.

## Zbroj po repozitoriju

| Repozitorij | Revizija | Datoteka | KB | ostaje | spojiti | izbrisati | prijedlog |
|---|---|---|---|---|---|---|---|
| ductura/.github | 04cb70e3ba | 347 | 21268 | 23 | 305 | 4 | 15 |
| ductura/Institution_front_web_chrome | 9d2a0e1ac2 | 66 | 2613 | 49 | 17 | 0 | 0 |
| ductura/Institution_server | f759080bb5 | 45 | 664 | 25 | 20 | 0 | 0 |
| ductura/studio | 3d7e7e5e00 | 5 | 88 | 2 | 3 | 0 | 0 |
| danielrisavi77-create/Ductus | d719325ffe | 25 | 729 | 12 | 12 | 0 | 1 |
| ductura/Lab (privatan) |  | 16 | 213 | 8 | 8 | 0 | 0 |
| ductura/artefakti (privatan) |  | 14 | 268 | 2 | 12 | 0 | 0 |
| ductura/Ductura-plagijat (privatan) |  | 4 | 4.8 | 2 | 2 | 0 | 0 |

## Zbroj po cilju

| Cilj | Datoteka | KB |
|---|---|---|
| PLAN.md | 16 | 478 |
| ODLUKE.md | 13 | 774 |
| UPUTE-SESIJAMA.md | 52 | 617 |
| 1 · editor | 49 | 1143 |
| 2 · reprodukcija i evidencija | 27 | 2669 |
| 3 · izvori, citiranje i Lekta | 5 | 65 |
| 4 · predaja, mentorstvo i ocjenjivanje | 24 | 895 |
| 5 · izgled, mobitel i pristupačnost | 111 | 12614 |
| 6 · prijava, uloge, ustanove i ISVU | 15 | 399 |
| 7 · sigurnost, privatnost i pravo | 9 | 247 |
| 8 · poslužitelj, infrastruktura i CI | 46 | 1817 |
| 9 · pilot, prodaja i tvrtka | 5 | 163 |
| 10 · poslije pilota | 142 | 3585 |
| više područja | 8 | 382 |

## ductura/.github

| Putanja | KB | Promjena | Područje | Sudbina | Koriste |
|---|---|---|---|---|---|
| AGENTS.md | 1.2 | 2026-12-30 | U | ostaje: adapter koji alat sam čita | testovi: canonical-plan.test.mjs, new-repo.test.mjs; kod: generate.mjs, risk-paths.json; iz: Institution_server; dok.: 22 |
| CLAUDE.md | 2.3 | 2026-12-30 | U | ostaje: adapter koji alat sam čita | testovi: canonical-plan.test.mjs, new-repo.test.mjs; kod: labels.mjs, graditelj.py, generate.mjs +1; iz: Institution_front_web_chrome, Institution_server; dok.: 55 |
| ISSUE_TEMPLATE/zadatak.md | 0.6 | 2026-11-14 | U | ostaje: alat ga čita s te putanje |  |
| docs/analize/2026-12-18/odluke-1812.md | 4.7 | 2026-12-18 | O | spojiti: ODLUKE.md | dok.: 1 |
| docs/analize/2026-12-21/povijesne-odluke-studeni.md | 25 | 2026-12-21 | O | spojiti: ODLUKE.md |  |
| docs/ductus/DECISIONS.md | 357 | 2026-12-24 | O | prijedlog: izbrisati: doslovna kopija dokumenata iz Ductusa na starom commitu | kod: generate.mjs; dok.: 48 |
| docs/ductus/ORKESTRATOR-SAZETAK.md | 4.0 | 2026-11-22 | U | prijedlog: izbrisati: doslovna kopija dokumenata iz Ductusa na starom commitu | dok.: 2 |
| docs/ductus/ORKESTRATOR.md | 53 | 2026-11-22 | U | prijedlog: izbrisati: doslovna kopija dokumenata iz Ductusa na starom commitu |  |
| docs/ductus/SESSIONS.md | 60 | 2026-11-22 | U | prijedlog: izbrisati: doslovna kopija dokumenata iz Ductusa na starom commitu | kod: labels.yml, labels.mjs, generate.mjs; dok.: 33 |
| docs/ductus/backend/poslovi-i-predaja.md | 4.5 | 2026-11-22 | 4 | prijedlog: izbrisati: doslovna kopija dokumenata iz Ductusa na starom commitu | dok.: 5 |
| docs/ductus/design/ductura/desni-panel-v016/PREDAJA-DESNI-PANEL.md | 13 | 2026-11-22 | 5 | prijedlog: izbrisati: doslovna kopija dokumenata iz Ductusa na starom commitu | kod: SHA256SUMS; dok.: 1 |
| docs/ductus/design/ductura/desni-panel-v016/PREDAJA-LIJEVI-PANEL.md | 12 | 2026-11-22 | 5 | prijedlog: izbrisati: doslovna kopija dokumenata iz Ductusa na starom commitu | kod: SHA256SUMS; dok.: 1 |
| docs/ductus/design/ductura/m2-nastavnik-reference/n02-n03-kolegij-i-zadatak.html | 9.9 | 2026-11-22 | 5 | prijedlog: izbrisati: doslovna kopija dokumenata iz Ductusa na starom commitu | dok.: 1 |
| docs/ductus/design/ductura/m4-reference/s11-panel-upute-i-provjera-oblika.html | 6.9 | 2026-11-22 | 5 | prijedlog: izbrisati: doslovna kopija dokumenata iz Ductusa na starom commitu | dok.: 1 |
| docs/ductus/design/ductura/m5-reference-c/s06-planer.html | 8.1 | 2026-11-22 | 5 | prijedlog: izbrisati: doslovna kopija dokumenata iz Ductusa na starom commitu | kod: SHA256SUMS; dok.: 1 |
| docs/ductus/design/ductura/m7-reference/s30-pregled-prije-predaje.html | 9.8 | 2026-11-22 | 5 | prijedlog: izbrisati: doslovna kopija dokumenata iz Ductusa na starom commitu | kod: SHA256SUMS; dok.: 1 |
| docs/ductus/design/ductura/m7-reference/s32-potvrda-predaje.html | 6.5 | 2026-11-22 | 5 | prijedlog: izbrisati: doslovna kopija dokumenata iz Ductusa na starom commitu | kod: SHA256SUMS; dok.: 1 |
| docs/ductus/odluke/README.md | 0.5 | 2026-11-22 | O | prijedlog: izbrisati: doslovna kopija dokumenata iz Ductusa na starom commitu |  |
| docs/plan/A2-CLAUDE_ONLY.md | 4.5 | 2026-12-30 | U | spojiti: UPUTE-SESIJAMA.md | dok.: 2 |
| docs/plan/A2-CODEX_ONLY.md | 4.5 | 2026-12-30 | U | spojiti: UPUTE-SESIJAMA.md | dok.: 2 |
| docs/plan/A2-DUAL.md | 4.8 | 2026-12-30 | U | spojiti: UPUTE-SESIJAMA.md | dok.: 2 |
| docs/plan/istrazivanja/AAI-ISVU-ISTRAZIVANJE-2026-12-24.md | 81 | 2026-12-24 | 6 | spojiti: podrucja/ (6 · prijava, uloge, ustanove i ISVU) | dok.: 4 |
| docs/plan/AGENT-MCP.md | 9.5 | 2026-12-16 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 3 |
| docs/plan/ANALITIKA-USTANOVA-ISTR.md | 17 | 2026-12-11 | 6 | spojiti: podrucja/ (6 · prijava, uloge, ustanove i ISVU) | dok.: 2 |
| docs/plan/ARHITEKTURA-ULOGA.md | 24 | 2026-12-24 | 6 | spojiti: podrucja/ (6 · prijava, uloge, ustanove i ISVU); u istom PR-u popraviti skripte i testove | kod: stavke.jsonl; dok.: 5 |
| docs/plan/AUTONOMIJA.md | 5.8 | 2026-12-30 | U | spojiti: UPUTE-SESIJAMA.md | dok.: 9 |
| docs/plan/DIZAJN-PRAVILA.md | 28 | 2026-12-31 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 17 |
| docs/plan/DPIA-OBRADE.md | 9.9 | 2026-12-26 | 7 | ostaje: pravni ili privatnosni dokument | dok.: 10 |
| docs/plan/DUCTURA-COPILOT.md | 22 | 2026-12-30 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 7 |
| docs/plan/DUCTURA-MASTER-PLAN-5.0.md | 0.3 | 2026-12-30 | P | izbrisati: samo povijesna poveznica; u istom PR-u popraviti skripte i testove | testovi: canonical-plan.test.mjs; dok.: 2 |
| docs/plan/EDITOR-IDEJE.md | 18 | 2026-12-03 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 3 |
| docs/plan/EDITOR-ISTRAZIVANJE-2026-12-24.md | 71 | 2026-12-24 | 1 | spojiti: podrucja/ (1 · editor) | dok.: 3 |
| docs/plan/EDITOR-STUDENT-PLAN.md | 9.3 | 2026-12-19 | 1 | spojiti: podrucja/ (1 · editor) | dok.: 5 |
| docs/plan/EKRANI-ZADACI.md | 13 | 2026-12-26 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 7 |
| docs/plan/FAKULTET-AUTOMATSKI.md | 22 | 2026-12-24 | 6 | spojiti: podrucja/ (6 · prijava, uloge, ustanove i ISVU) | iz: Institution_server; dok.: 6 |
| docs/plan/FAZA3-A01-A10.md | 13 | 2026-11-24 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI) | dok.: 3 |
| docs/plan/FAZE-0.1-0.6-CLAUDE_ONLY.md | 13 | 2026-12-30 | U | spojiti: UPUTE-SESIJAMA.md | dok.: 4 |
| docs/plan/FAZE-0.1-0.6-CODEX_ONLY.md | 13 | 2026-12-30 | U | spojiti: UPUTE-SESIJAMA.md | dok.: 4 |
| docs/plan/FAZE-0.1-0.6-DUAL.md | 13 | 2026-12-30 | U | spojiti: UPUTE-SESIJAMA.md | dok.: 4 |
| docs/plan/GRUPNI-RAD-ISTRAZIVANJE-2026-12-24.md | 69 | 2026-12-24 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 3 |
| docs/plan/HRCAK-PRETRAGA.md | 4.2 | 2026-12-24 | 3 | spojiti: podrucja/ (3 · izvori, citiranje i Lekta) | iz: Institution_server; dok.: 3 |
| docs/plan/IDEJE-NITKO-NEMA-2026-12-29.md | 0.6 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 2 |
| docs/plan/IKONE.md | 2.9 | 2026-12-06 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 3 |
| docs/plan/ISTR-2-TSA.md | 9.1 | 2026-11-27 | 2 | spojiti: podrucja/ (2 · reprodukcija i evidencija) | dok.: 3 |
| docs/plan/ISTRAZIVANJE-2511.md | 11 | 2026-11-26 | V | spojiti: po zadacima u više područja | dok.: 2 |
| docs/plan/IZGLED-FIGMA-INVENTAR.md | 8.8 | 2026-11-28 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 3 |
| docs/plan/IZGLED-FIGMA-STRANICE.md | 3.2 | 2026-11-28 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 1 |
| docs/plan/IZGLED-FIGMA-ULJEPSAVANJE.md | 26 | 2026-11-28 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 1 |
| docs/plan/IZGLED-FIGMA.md | 27 | 2026-12-30 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 2 |
| docs/plan/LEKTA-MOTOR.md | 21 | 2026-12-22 | 3 | spojiti: podrucja/ (3 · izvori, citiranje i Lekta) | iz: Institution_server; dok.: 10 |
| docs/plan/LEKTA-PORUKA-FAKULTETIMA.md | 3.8 | 2026-12-19 | 3 | spojiti: podrucja/ (3 · izvori, citiranje i Lekta) | dok.: 1 |
| docs/plan/LOGOVI-PROCES-RADA.md | 23 | 2026-12-24 | 2 | spojiti: podrucja/ (2 · reprodukcija i evidencija) | iz privatnih: 1; dok.: 2 |
| docs/plan/istrazivanja/LOGOVI-REPLAY-ISTRAZIVANJE.md | 214 | 2026-12-24 | 2 | spojiti: podrucja/ (2 · reprodukcija i evidencija) | iz privatnih: 1; dok.: 2 |
| docs/plan/LOGOVI-REPLAY-PLAN-IMPLEMENTACIJE.md | 29 | 2026-12-24 | 2 | spojiti: podrucja/ (2 · reprodukcija i evidencija) | iz privatnih: 2; dok.: 2 |
| docs/plan/MASTER-5-DIO-1-40-STAVKI.md | 12 | 2026-12-30 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI) | dok.: 8 |
| docs/plan/MASTER-5-DIO-10-SIGURNOST-POUZDANOST.md | 34 | 2026-12-30 | 7 | spojiti: podrucja/ (7 · sigurnost, privatnost i pravo); u istom PR-u popraviti skripte i testove | kod: .gitleaksignore; dok.: 5 |
| docs/plan/MASTER-5-DIO-2-EDITOR.md | 11 | 2026-12-30 | 1 | spojiti: podrucja/ (1 · editor) | dok.: 9 |
| docs/plan/MASTER-5-DIO-3-REPLAY-EVIDENCIJA.md | 24 | 2026-12-30 | 2 | spojiti: podrucja/ (2 · reprodukcija i evidencija) | dok.: 3 |
| docs/plan/MASTER-5-DIO-4-CITIRANJE-LEKTA.md | 20 | 2026-12-30 | 3 | spojiti: podrucja/ (3 · izvori, citiranje i Lekta) | dok.: 3 |
| docs/plan/MASTER-5-DIO-5-MENTORSTVO-OCJENJIVANJE.md | 28 | 2026-12-30 | 4 | spojiti: podrucja/ (4 · predaja, mentorstvo i ocjenjivanje) | dok.: 3 |
| docs/plan/MASTER-5-DIO-6-MOBILNO-PRISTUPACNOST.md | 34 | 2026-12-30 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 3 |
| docs/plan/MASTER-5-DIO-7-PRAVNO-GDPR-AAI-ISVU.md | 24 | 2026-12-30 | 6 | spojiti: podrucja/ (6 · prijava, uloge, ustanove i ISVU) | dok.: 3 |
| docs/plan/MASTER-5-DIO-8-PILOT-PRODAJA.md | 38 | 2026-12-30 | 9 | spojiti: podrucja/ (9 · pilot, prodaja i tvrtka) | dok.: 3 |
| docs/plan/MASTER-5-DIO-9-TVRTKA-HZZ-NOVAC.md | 29 | 2026-12-30 | 9 | spojiti: podrucja/ (9 · pilot, prodaja i tvrtka) | dok.: 3 |
| docs/plan/MASTER-5-DOPUNE.md | 11 | 2026-12-30 | V | spojiti: po zadacima u više područja | dok.: 9 |
| docs/plan/MASTER-5-IZVEDBA.md | 16 | 2026-12-30 | U | spojiti: UPUTE-SESIJAMA.md | dok.: 12 |
| docs/plan/MASTER-5-IZVORI.md | 16 | 2026-12-30 | 3 | spojiti: podrucja/ (3 · izvori, citiranje i Lekta) | dok.: 6 |
| docs/plan/MASTER-5-MATRICA.md | 112 | 2026-12-30 | P | spojiti: PLAN.md; u istom PR-u popraviti skripte i testove | testovi: canonical-plan.test.mjs; kod: context_card.py, test_context_card.py; dok.: 11 |
| docs/plan/MASTER-5-OPERATIVNI-RED-ZADATAKA.md | 167 | 2026-12-30 | P | spojiti: PLAN.md; u istom PR-u popraviti skripte i testove | testovi: canonical-plan.test.mjs; kod: context_card.py, queue_plan.py, test_context_card.py; dok.: 13 |
| docs/plan/MASTER-5-ORKESTRATOR.md | 16 | 2026-12-31 | U | spojiti: UPUTE-SESIJAMA.md | dok.: 6 |
| docs/plan/MASTER-PLAN-2.0.md | 0.2 | 2026-12-30 | P | izbrisati: samo povijesna poveznica; u istom PR-u popraviti skripte i testove | testovi: canonical-plan.test.mjs; dok.: 3 |
| docs/plan/NASTAVAK-CLAUDE_ONLY.md | 8.4 | 2026-12-30 | U | spojiti: UPUTE-SESIJAMA.md | dok.: 3 |
| docs/plan/NASTAVAK-CODEX_ONLY.md | 8.5 | 2026-12-30 | U | spojiti: UPUTE-SESIJAMA.md | dok.: 3 |
| docs/plan/NASTAVAK-DUAL.md | 9.0 | 2026-12-30 | U | spojiti: UPUTE-SESIJAMA.md | dok.: 3 |
| docs/plan/NOVE-FUNKCIJE-2.md | 19 | 2026-12-24 | V | spojiti: po zadacima u više područja | dok.: 5 |
| docs/plan/NOVE-FUNKCIJE.md | 21 | 2026-12-24 | V | spojiti: po zadacima u više područja | iz: Institution_server; dok.: 5 |
| docs/plan/OBLAK-NALOG.md | 5.2 | 2026-12-31 | U | spojiti: UPUTE-SESIJAMA.md | dok.: 3 |
| docs/plan/OCJENJIVANJE-RUBRIKA-ISTRAZIVANJE-2026-12-24.md | 107 | 2026-12-24 | 4 | spojiti: podrucja/ (4 · predaja, mentorstvo i ocjenjivanje) | dok.: 2 |
| docs/plan/ODGOVORI-DANIEL-2026-11-19.md | 2.3 | 2026-12-22 | O | spojiti: ODLUKE.md | dok.: 4 |
| docs/plan/OPERATER-EKRANI.md | 14 | 2026-12-11 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 4 |
| docs/plan/OSNOVICA-FAZE-1.md | 6.9 | 2026-11-22 | 1 | spojiti: podrucja/ (1 · editor) | iz: Institution_server; dok.: 2 |
| docs/plan/P-1.md | 17 | 2026-12-24 | O | spojiti: ODLUKE.md | dok.: 8 |
| docs/plan/PISANJE-PROGRAMOM.md | 17 | 2026-11-29 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI) | dok.: 2 |
| docs/plan/PLAN-ARHIVA.md | 0.2 | 2026-12-30 | P | izbrisati: samo povijesna poveznica | dok.: 3 |
| docs/plan/PLAN-MIGRACIJE.md | 420 | 2026-12-30 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI); u istom PR-u popraviti skripte i testove | testovi: ci-nestabilni.test.mjs, plan-domain.test.mjs, plan-merg*.test.mjs; kod: ci-nestabilni.mjs; iz: Institution_front_web_chrome, Institution_server; dok.: 15 |
| docs/plan/PLAN-PODUDARNOST.md | 18 | 2026-12-30 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 1 |
| docs/plan/PLAN-PRIJAVA-ISVU.md | 51 | 2026-12-26 | 6 | spojiti: podrucja/ (6 · prijava, uloge, ustanove i ISVU) | dok.: 3 |
| docs/plan/PLAN-REPRODUKCIJA-I-EDITOR.md | 21 | 2026-12-27 | 2 | spojiti: podrucja/ (2 · reprodukcija i evidencija) | iz privatnih: 1; dok.: 10 |
| docs/plan/PLAN-SIGURNOST.md | 14 | 2026-12-24 | 7 | spojiti: podrucja/ (7 · sigurnost, privatnost i pravo) | dok.: 2 |
| docs/plan/PLAN-SKRIPTE-AUTOMATIZACIJA-TOKENI-2026-12-29.md | 6.5 | 2026-12-30 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI) | dok.: 9 |
| docs/plan/PLAN.md | 123 | 2026-12-31 | P | ostaje: jedini plan; skraćuje se, razrada ide u područja | testovi: canonical-plan.test.mjs, codeowners.test.mjs, plan-domain.test.mjs +1; kod: generate.mjs, stanje-plana.mjs; iz: Institution_front_web_chrome, Institution_server, studio; iz privatnih: 4; dok.: 21 |
| docs/plan/POGON-PROBA-POVRATA.md | 7.1 | 2026-12-26 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI); u istom PR-u popraviti skripte i testove | kod: stavke.jsonl; dok.: 2 |
| docs/plan/PRAZNINE-2511.md | 12 | 2026-11-25 | V | spojiti: po zadacima u više područja | dok.: 1 |
| docs/plan/PREZENTACIJA-PRODAJA-ISTRAZIVANJE-2026-12-24.md | 75 | 2026-12-24 | 9 | spojiti: podrucja/ (9 · pilot, prodaja i tvrtka) | dok.: 2 |
| docs/plan/PRIJEDLOZI-2411.md | 6.2 | 2026-11-26 | V | spojiti: po zadacima u više područja | dok.: 3 |
| docs/plan/PRIJEDLOZI-2611.md | 2.5 | 2026-11-26 | V | spojiti: po zadacima u više područja | dok.: 3 |
| docs/plan/PRODUKCIJA-INFRA.md | 23 | 2026-12-26 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI); u istom PR-u popraviti skripte i testove | kod: stavke.jsonl; dok.: 2 |
| docs/plan/istrazivanja/PROGRAMSKI-JEZICI-DUCTURA-2026-12-29.md | 19 | 2026-12-30 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI) | dok.: 3 |
| docs/plan/istrazivanja/PROVJERA-PODUDARNOSTI-ISTR.md | 28 | 2026-12-12 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 5 |
| docs/plan/RADNI-PROSTOR.md | 14 | 2026-12-19 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 3 |
| docs/plan/RAZUMIJEVANJE-RADA-ML.md | 15 | 2026-12-26 | 10 | spojiti: podrucja/ (10 · poslije pilota) | iz: Institution_server; dok.: 7 |
| docs/plan/README.md | 0.9 | 2026-12-30 | P | spojiti: PLAN.md | dok.: 1 |
| docs/plan/REVIZIJA-EDITORI-WORD-LIBREOFFICE-LATEX-2026-12-29.md | 20 | 2026-12-29 | 1 | spojiti: podrucja/ (1 · editor) | dok.: 2 |
| docs/plan/SIGURNOST-GDPR-ISTRAZIVANJE-2026-12-24.md | 113 | 2026-12-24 | 7 | spojiti: podrucja/ (7 · sigurnost, privatnost i pravo) | dok.: 3 |
| docs/plan/STAGING-KONFIG.md | 7.5 | 2026-12-26 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI); u istom PR-u popraviti skripte i testove | kod: stavke.jsonl; dok.: 4 |
| docs/plan/STANJE.md | 1.2 | 2026-12-26 | P | spojiti: PLAN.md; u istom PR-u popraviti skripte i testove | testovi: drift.test.mjs; kod: stanje.yml, stavke.jsonl, stanje-plana.mjs; dok.: 8 |
| docs/plan/STUDIO-AI-CRTEZI.md | 3.4 | 2026-12-22 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 3 |
| docs/plan/STUDIO-FAKULTETI-OSTALI.md | 27 | 2026-12-21 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 3 |
| docs/plan/STUDIO-FAKULTETI-TEHNIKA.md | 28 | 2026-12-21 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 2 |
| docs/plan/STUDIO-PLAN.md | 11 | 2026-12-22 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 5 |
| docs/plan/STUDIO-UGRADNJA.md | 8.3 | 2026-12-22 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 3 |
| docs/plan/STUDIO-V12-CONNECT.md | 25 | 2026-12-24 | 10 | spojiti: podrucja/ (10 · poslije pilota) | iz: studio; dok.: 4 |
| docs/plan/TEHNICKO-PISANJE-ISTRAZIVANJE-2026-12-24.md | 113 | 2026-12-24 | 1 | spojiti: podrucja/ (1 · editor) | dok.: 2 |
| docs/plan/istrazivanja/TEST-BLOOD-RATTLE-2026-12-29.md | 7.2 | 2026-12-30 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI) | dok.: 2 |
| docs/plan/ULOGE-ZADACI.md | 13 | 2026-12-22 | 6 | spojiti: podrucja/ (6 · prijava, uloge, ustanove i ISVU) | dok.: 4 |
| docs/plan/V3-VIZ.md | 7.0 | 2026-12-30 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 3 |
| docs/plan/VELIKE-IDEJE.md | 11 | 2026-12-19 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 4 |
| docs/plan/WORKFLOW-SKRIPTE-MODELI-2026-12-29.md | 17 | 2026-12-30 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI) | dok.: 12 |
| docs/plan/arhiva/README.md | 1.2 | 2026-12-30 | P | spojiti: PLAN.md |  |
| docs/plan/copilot-faze/ARHITEKTURA-SVIJET.md | 3.0 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 1 |
| docs/plan/copilot-faze/FAZA-1-PLAN.md | 48 | 2026-12-30 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 2 |
| docs/plan/copilot-faze/FAZA-2-PLAN.md | 33 | 2026-12-30 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 2 |
| docs/plan/copilot-faze/FAZA-3-PLAN.md | 44 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 1 |
| docs/plan/copilot-faze/FAZA-4-PLAN.md | 31 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 1 |
| docs/plan/copilot-faze/FAZA-5-PLAN.md | 37 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 1 |
| docs/plan/copilot-faze/NOVE-IDEJE.md | 12 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 1 |
| docs/plan/copilot-faze/RUPE-AUDIT.md | 9.8 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 1 |
| docs/plan/copilot-faze/USPOREDBA-INTERNET.md | 24 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 1 |
| docs/plan/copilot-faze/VRSTE-RADOVA-HR.md | 16 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 1 |
| docs/plan/copilot-v1/ODLUKE.md | 1.1 | 2026-12-29 | O | spojiti: ODLUKE.md | dok.: 3 |
| docs/plan/copilot-v1/PROVJERA-FAZE-1.md | 1.2 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 2 |
| docs/plan/copilot-v1/README.md | 4.7 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/ZATVARANJE-A.md | 5.7 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/anchor.md | 0.7 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 2 |
| docs/plan/copilot-v1/discipline-pack.schema.json | 15 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: validate.py; dok.: 6 |
| docs/plan/copilot-v1/examples/computing.sample.json | 4.3 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 1 |
| docs/plan/copilot-v1/examples/economics.sample.json | 4.9 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 5 |
| docs/plan/copilot-v1/examples/general.sample.json | 2.3 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 1 |
| docs/plan/copilot-v1/examples/history.sample.json | 4.2 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 1 |
| docs/plan/copilot-v1/examples/law.sample.json | 4.8 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 1 |
| docs/plan/copilot-v1/examples/mechanical.sample.json | 4.2 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 1 |
| docs/plan/copilot-v1/examples/podrucja/biomedicina.sample.json | 1.1 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/examples/podrucja/biotehnicke.sample.json | 1.1 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/examples/podrucja/drustvene.sample.json | 1.1 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/examples/podrucja/humanisticke.sample.json | 1.1 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/examples/podrucja/interdisciplinarno.sample.json | 1.2 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/examples/podrucja/prirodne.sample.json | 1.1 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/examples/podrucja/tehnicke.sample.json | 1.1 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/examples/podrucja/umjetnicko.sample.json | 1.1 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/examples/psychology.sample.json | 4.6 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 1 |
| docs/plan/copilot-v1/paketi/BILJESKE-IZDANJA-v1.md | 1.8 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 2 |
| docs/plan/copilot-v1/paketi/IZVORI.md | 21 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 27 |
| docs/plan/copilot-v1/paketi/MJERENJE-v1.md | 6.3 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 22 |
| docs/plan/copilot-v1/paketi/README-biomedicina.md | 1.5 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/paketi/README-biotehnicke.md | 1.3 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/paketi/README-computing.md | 1.7 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/paketi/README-drustvene.md | 1.5 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/paketi/README-economics.md | 1.7 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/paketi/README-engineering_design.md | 1.6 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/paketi/README-general.md | 2.0 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/paketi/README-history.md | 1.6 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/paketi/README-humanisticke.md | 1.4 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/paketi/README-interdisciplinarno.md | 1.3 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/paketi/README-law.md | 1.8 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/paketi/README-literature_review.md | 1.7 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/paketi/README-mechanical.md | 1.6 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/paketi/README-prirodne.md | 1.4 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/paketi/README-psychology.md | 1.7 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/paketi/README-qualitative_interview.md | 1.5 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/paketi/README-survey_quantitative.md | 1.6 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/paketi/README-tehnicke.md | 1.4 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/paketi/README-umjetnicko.md | 1.3 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/paketi/README.md | 1.5 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/paketi/biomedicina.json | 26 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: manifest.json; dok.: 1 |
| docs/plan/copilot-v1/paketi/biotehnicke.json | 21 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: manifest.json; dok.: 1 |
| docs/plan/copilot-v1/paketi/computing.json | 32 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: manifest.json; dok.: 1 |
| docs/plan/copilot-v1/paketi/drustvene.json | 25 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: manifest.json; dok.: 1 |
| docs/plan/copilot-v1/paketi/economics.json | 31 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: manifest.json; dok.: 1 |
| docs/plan/copilot-v1/paketi/engineering_design.json | 26 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: manifest.json; dok.: 1 |
| docs/plan/copilot-v1/paketi/general.json | 44 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | testovi: run-tests.py; kod: manifest.json; dok.: 1 |
| docs/plan/copilot-v1/paketi/history.json | 28 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: manifest.json; dok.: 7 |
| docs/plan/copilot-v1/paketi/humanisticke.json | 22 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: manifest.json; dok.: 1 |
| docs/plan/copilot-v1/paketi/interdisciplinarno.json | 19 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: manifest.json; dok.: 1 |
| docs/plan/copilot-v1/paketi/law.json | 35 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: manifest.json; dok.: 1 |
| docs/plan/copilot-v1/paketi/literature_review.json | 28 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: manifest.json; dok.: 1 |
| docs/plan/copilot-v1/paketi/manifest.json | 7.3 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 4 |
| docs/plan/copilot-v1/paketi/mechanical.json | 31 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: manifest.json; dok.: 1 |
| docs/plan/copilot-v1/paketi/prirodne.json | 22 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: manifest.json; dok.: 1 |
| docs/plan/copilot-v1/paketi/psychology.json | 32 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: manifest.json; dok.: 1 |
| docs/plan/copilot-v1/paketi/qualitative_interview.json | 22 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: manifest.json; dok.: 1 |
| docs/plan/copilot-v1/paketi/survey_quantitative.json | 26 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: manifest.json; dok.: 1 |
| docs/plan/copilot-v1/paketi/tehnicke.json | 22 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: manifest.json; dok.: 1 |
| docs/plan/copilot-v1/paketi/umjetnicko.json | 19 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: manifest.json; dok.: 1 |
| docs/plan/copilot-v1/taxonomy/isced-f.json | 4.4 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: drustvene.json, manifest.json, svijet.ts; dok.: 1 |
| docs/plan/copilot-v1/taxonomy/lekta-prefiksi-mapa.json | 34 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: validate.py; dok.: 4 |
| docs/plan/copilot-v1/taxonomy/lekta-prefiksi-mapa.md | 17 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) | dok.: 1 |
| docs/plan/copilot-v1/taxonomy/nn-3-2024.json | 10.0 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: discipline-pack.schema.json, validate.py; dok.: 2 |
| docs/plan/copilot-v1/taxonomy/vrste-radova.json | 2.7 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: discipline-pack.schema.json, svijet.ts, validate.py; dok.: 3 |
| docs/plan/copilot-v1/tests/README.md | 0.4 | 2026-12-28 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/tests/pad/area-pravila-ne-odgovara.json | 2.3 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/tests/pad/bez-whyhr.json | 2.2 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | testovi: README.md |
| docs/plan/copilot-v1/tests/pad/duplikat-pravila.json | 3.9 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/tests/pad/duplikat-worktype.json | 2.2 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/tests/pad/extends-nepostojeci.json | 2.3 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/tests/pad/extends-sam-na-sebe.json | 2.3 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/tests/pad/keyword-tezina-izvan-raspona.json | 2.3 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/tests/pad/kriva-vrsta-rada.json | 2.1 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/tests/pad/kriva-zemlja.json | 2.3 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/tests/pad/krivi-isced.json | 2.3 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/tests/pad/krivi-jezik.json | 2.3 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/tests/pad/krivi-nn-kod.json | 2.3 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/tests/pad/nedostaje-obvezno-polje.json | 0.7 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/tests/pad/nepoznato-polje.json | 2.3 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/tests/pad/nn-podrucje-ne-odgovara.json | 2.3 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/tests/pad/prazan-titlehr.json | 2.3 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/tests/pad/predicate-code.json | 2.0 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/tests/pad/predicate-nepoznat-op.json | 2.0 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/tests/pad/schema-version-kriva.json | 2.3 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/tests/pad/severity-izvan-enuma.json | 2.3 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/tests/pad/whyhr-kopija.json | 2.3 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/tests/pad/zabranjen-pojam.json | 2.3 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/copilot-v1/tests/prolaz-general.json | 2.3 | 2026-12-29 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | testovi: run-tests.py |
| docs/plan/editor-dorada.md | 7.0 | 2026-12-16 | 1 | spojiti: podrucja/ (1 · editor) | dok.: 2 |
| docs/plan/editor-funkcije-istrazivanje.md | 17 | 2026-12-22 | 1 | spojiti: podrucja/ (1 · editor) | dok.: 7 |
| docs/plan/editor-istrazivanje/00-pregled.md | 3.7 | 2026-12-22 | 1 | spojiti: podrucja/ (1 · editor) | dok.: 2 |
| docs/plan/editor-istrazivanje/A-interakcija.md | 13 | 2026-12-22 | 1 | spojiti: podrucja/ (1 · editor) | dok.: 1 |
| docs/plan/editor-istrazivanje/B-postojece-funkcije.md | 36 | 2026-12-22 | 1 | spojiti: podrucja/ (1 · editor) | dok.: 3 |
| docs/plan/editor-istrazivanje/C-nove-funkcije.md | 13 | 2026-12-22 | 1 | spojiti: podrucja/ (1 · editor) | dok.: 1 |
| docs/plan/editor-istrazivanje/D-tijek-pristupacnost.md | 12 | 2026-12-22 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 1 |
| docs/plan/editor-istrazivanje/E-kruzni-izbornik.md | 4.1 | 2026-12-22 | 1 | spojiti: podrucja/ (1 · editor) | dok.: 2 |
| docs/plan/editor-istrazivanje/F-plan-zadataka.md | 70 | 2026-12-22 | 1 | spojiti: podrucja/ (1 · editor) | dok.: 9 |
| docs/plan/editor-istrazivanje/F-red.json | 133 | 2026-12-22 | 1 | spojiti: podrucja/ (1 · editor) | dok.: 2 |
| docs/plan/editor-istrazivanje/G-pracene-izmjene.md | 5.7 | 2026-12-22 | 1 | spojiti: podrucja/ (1 · editor); u istom PR-u popraviti skripte i testove | kod: F-red.json, registar.jsonl; dok.: 2 |
| docs/plan/editor-istrazivanje/H-izravno-uredivanje.md | 5.8 | 2026-12-22 | 1 | spojiti: podrucja/ (1 · editor) | dok.: 4 |
| docs/plan/editor-istrazivanje/I-word-libreoffice-struke.md | 7.8 | 2026-12-22 | 1 | spojiti: podrucja/ (1 · editor) | dok.: 2 |
| docs/plan/editor-istrazivanje/J-lekta-u-editoru.md | 4.9 | 2026-12-22 | 1 | spojiti: podrucja/ (1 · editor) | dok.: 3 |
| docs/plan/ekrani/README.md | 11 | 2026-12-31 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) |  |
| docs/plan/ekrani/REGISTAR.md | 20 | 2026-12-31 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost); u istom PR-u popraviti skripte i testove | kod: ductura-verify.mjs; dok.: 2 |
| docs/plan/ekrani/catalog.json | 43 | 2026-12-31 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost); u istom PR-u popraviti skripte i testove | kod: ductura-verify.mjs; dok.: 1 |
| docs/plan/ekrani/evidence.json | 25 | 2026-12-31 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost); u istom PR-u popraviti skripte i testove | kod: external-repositories-20261006.json, ductura-verify.mjs; dok.: 8 |
| docs/plan/ekrani/impact.json | 0.6 | 2026-12-31 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost); u istom PR-u popraviti skripte i testove | testovi: ductura-pilot.test.mjs; dok.: 1 |
| docs/plan/ekrani/pilot-1.22.json | 9.7 | 2026-12-31 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost); u istom PR-u popraviti skripte i testove | testovi: ductura-verify.test.mjs |
| docs/plan/globalne-animacije/00_NALOG_ORKESTRATORU.md | 8.1 | 2026-12-16 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 1 |
| docs/plan/globalne-animacije/01_POKRET_I_INTERAKCIJE.md | 11 | 2026-12-16 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 2 |
| docs/plan/globalne-animacije/02_KARTA_RUTA.csv | 39 | 2026-12-16 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 2 |
| docs/plan/globalne-animacije/03_POKRET.json | 8.8 | 2026-12-16 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 3 |
| docs/plan/globalne-animacije/04_PROVJERE.md | 15 | 2026-12-30 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 6 |
| docs/plan/globalne-animacije/05_IZVORI_I_KOD.md | 20 | 2026-12-16 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 2 |
| docs/plan/globalne-animacije/README.md | 1.6 | 2026-12-16 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) |  |
| docs/plan/globalne-animacije/referenca/Ductura_Moji_zadaci_Animacije.html | 915 | 2026-12-16 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 2 |
| docs/plan/ideje/README.md | 0.8 | 2026-12-30 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/ikone/Ductura-ikone-A-Z.pdf | 3821 | 2026-12-06 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 1 |
| docs/plan/interaktivni-ekrani/README.md | 4.1 | 2026-12-26 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) |  |
| docs/plan/interaktivni-ekrani/uzorak-1.html | 30 | 2026-12-26 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 1 |
| docs/plan/interaktivni-ekrani/uzorak-2.html | 31 | 2026-12-26 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 1 |
| docs/plan/istrazivanja/ANALITIKA-NASTAVNIK-RED-PROVJERA.md | 8.9 | 2026-12-30 | 4 | spojiti: podrucja/ (4 · predaja, mentorstvo i ocjenjivanje) | dok.: 1 |
| docs/plan/istrazivanja/ANALITIKA-ZBIRNO-PROVJERA.md | 5.2 | 2026-12-30 | 6 | spojiti: podrucja/ (6 · prijava, uloge, ustanove i ISVU) | dok.: 1 |
| docs/plan/istrazivanja/README.md | 2.1 | 2026-12-30 | P | spojiti: PLAN.md |  |
| docs/plan/izgled-a/README.md | 3.8 | 2026-12-30 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) |  |
| docs/plan/izgled-a/izvoz-nenavedeni-izvori/README.md | 1.0 | 2026-12-27 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) |  |
| docs/plan/izgled-a/izvoz-nenavedeni-izvori/izvoz.html | 181 | 2026-12-27 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost); u istom PR-u popraviti skripte i testove | kod: SHA256SUMS; dok.: 2 |
| docs/plan/izgled-a/kako-je-rad-nastao/README.md | 1.2 | 2026-12-27 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) |  |
| docs/plan/izgled-a/kako-je-rad-nastao/kako-je-rad-nastao.html | 196 | 2026-12-27 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 1 |
| docs/plan/izvedba/README.md | 1.1 | 2026-12-30 | P | izbrisati: samo povijesna poveznica |  |
| docs/plan/odluke/README.md | 0.5 | 2026-12-30 | O | spojiti: ODLUKE.md |  |
| docs/plan/orkestrator/README.md | 1.1 | 2026-12-30 | U | spojiti: UPUTE-SESIJAMA.md |  |
| docs/plan/podaci-i-izracuni/README.md | 6.7 | 2026-12-26 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/podaci-i-izracuni/uzorak.html | 50 | 2026-12-26 | 10 | ostaje: odobreni prototip | dok.: 1 |
| docs/plan/prijava-isvu/stavke.jsonl | 98 | 2026-12-24 | 6 | ostaje: popis zadataka područja prijave i ISVU-a | dok.: 1 |
| docs/plan/reprodukcija-i-editor/EDITOR.md | 119 | 2026-12-27 | 2 | ostaje: kartice su u tijeku; poslije postaju popis zadataka područja 1 i 2 | dok.: 16 |
| docs/plan/reprodukcija-i-editor/GRUPA-I-OCJENJIVANJE.md | 68 | 2026-12-26 | 2 | ostaje: kartice su u tijeku; poslije postaju popis zadataka područja 1 i 2 | dok.: 1 |
| docs/plan/reprodukcija-i-editor/ISTODOBNO-PISANJE.md | 23 | 2026-12-25 | 10 | ostaje: kartice su u tijeku; poslije postaju popis zadataka područja 1 i 2 | iz: Institution_server; dok.: 6 |
| docs/plan/reprodukcija-i-editor/IZOSTAVLJENO-I-SPOJENO.md | 80 | 2026-12-24 | 2 | ostaje: kartice su u tijeku; poslije postaju popis zadataka područja 1 i 2 | dok.: 1 |
| docs/plan/reprodukcija-i-editor/REPRODUKCIJA.md | 32 | 2026-12-27 | 2 | ostaje: kartice su u tijeku; poslije postaju popis zadataka područja 1 i 2 | iz privatnih: 1; dok.: 2 |
| docs/plan/reprodukcija-i-editor/TEHNICKI-RADOVI.md | 18 | 2026-12-24 | 2 | ostaje: kartice su u tijeku; poslije postaju popis zadataka područja 1 i 2 | dok.: 2 |
| docs/plan/reprodukcija-i-editor/registar.jsonl | 908 | 2026-12-27 | 2 | ostaje: registar koji čitaju skripte | testovi: plan-zadaci.test.mjs; kod: plan-zadaci.mjs; iz privatnih: 2; dok.: 7 |
| docs/plan/specifikacije/README.md | 4.1 | 2026-12-30 | P | spojiti: PLAN.md |  |
| docs/plan/valovi-f4-srv.md | 19 | 2026-12-16 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI) | dok.: 1 |
| docs/plan/valovi-f4-web.md | 26 | 2026-11-27 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI) | dok.: 1 |
| docs/plan/verita-numeris-replikata/PLAN-V2.md | 74 | 2026-12-12 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 1 |
| docs/plan/verita-numeris-replikata/README.md | 20 | 2026-12-12 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) |  |
| docs/plan/verita-numeris-replikata/Razrada_zadataka_v2.xlsx | 48 | 2026-12-12 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost) | dok.: 1 |
| docs/plan/verita-numeris-replikata/provjera/1-struktura-plana.md | 38 | 2026-12-12 | 5 | ostaje: dokaz izvršene probe ili prihvata | dok.: 1 |
| docs/plan/verita-numeris-replikata/provjera/2-tablica-zadataka.md | 30 | 2026-12-12 | 5 | ostaje: dokaz izvršene probe ili prihvata | dok.: 1 |
| docs/plan/verita-numeris-replikata/provjera/3-tvrdnje-o-kodu.md | 14 | 2026-12-12 | 5 | ostaje: dokaz izvršene probe ili prihvata | dok.: 1 |
| docs/plan/verita-numeris-replikata/provjera/4-vanjske-cinjenice.md | 32 | 2026-12-12 | 5 | ostaje: dokaz izvršene probe ili prihvata | dok.: 1 |
| docs/pravila/CLAUDE.md | 8.2 | 2026-12-24 | U | ostaje: adapter koji alat sam čita | iz: Institution_front_web_chrome, Institution_server; dok.: 2 |
| docs/pravila/odluke.md | 4.3 | 2026-12-22 | O | prijedlog: zadržati: pravila i dizajn rada | dok.: 2 |
| docs/pravila/uloge/orkestrator.md | 1.8 | 2026-12-22 | U | prijedlog: zadržati: pravila i dizajn rada |  |
| prototipovi/editor-nastavnik-predano/ORKESTRATOR.md | 6.1 | 2026-12-22 | U | spojiti: UPUTE-SESIJAMA.md |  |
| prototipovi/editor-student-predano/predaja/student.html | 1.6 | 2026-12-22 | 1 | ostaje: odobreni prototip ili referenca izgleda | kod: napravi.cjs, snimi.cjs, prototip.mjs; dok.: 4 |

## ductura/Institution_front_web_chrome

| Putanja | KB | Promjena | Područje | Sudbina | Koriste |
|---|---|---|---|---|---|
| AGENTS.md | 1.0 | 2026-12-30 | U | ostaje: adapter koji alat sam čita | kod: CODEOWNERS, repair-outcome.ts; iz: .github; dok.: 1 |
| CLAUDE.md | 5.7 | 2026-12-30 | U | ostaje: adapter koji alat sam čita | testovi: link-doi-fixer.test.ts, citation-tools-golden.test.ts, fixer-reachability.test.ts +5; kod: settings.json, CODEOWNERS, verified-profiles-heavy.json +15; iz: .github; dok.: 4 |
| docs/design/reference/m2-nastavnik-reference/n02-n03-kolegij-i-zadatak.html | 9.9 | 2026-11-26 | 5 | ostaje: odobreni prototip ili referenca izgleda | dok.: 1 |
| docs/nalazi/M5.13.md | 0.5 | 2026-11-29 | 2 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 1 |
| docs/nalazi/VIZ-WCAG.md | 14 | 2026-11-29 | 5 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 3 |
| docs/nalazi/arh-g5-naslijede.md | 28 | 2026-12-24 | 8 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | testovi: nastavnik-val5.spec.js |
| docs/nalazi/arh-g6-mrtvi-moduli.md | 5.0 | 2026-12-22 | 8 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje |  |
| docs/nalazi/cd-staging-auto.md | 0.4 | 2026-12-11 | 8 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje |  |
| docs/nalazi/lektura-nalazi.md | 89 | 2026-11-29 | 5 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 1 |
| docs/nalazi/licence.md | 40 | 2026-12-24 | 7 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje |  |
| docs/nalazi/nacionalni-opseg/model-klijenta.md | 9.8 | 2026-11-29 | 8 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 1 |
| docs/nalazi/nacionalni-opseg/specifikacija-uzivo.md | 8.2 | 2026-11-29 | 8 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje |  |
| docs/nalazi/nove-funkcije-1-student-zadaci.md | 35 | 2026-11-29 | 4 | spojiti: podrucja/ (4 · predaja, mentorstvo i ocjenjivanje) | dok.: 8 |
| docs/nalazi/nove-funkcije-2-radni-prostor-editor.md | 59 | 2026-11-29 | 1 | spojiti: podrucja/ (1 · editor); u istom PR-u popraviti skripte i testove | kod: nf2.js; dok.: 7 |
| docs/nalazi/nove-funkcije-3-predaja.md | 63 | 2026-11-29 | 4 | spojiti: podrucja/ (4 · predaja, mentorstvo i ocjenjivanje) | dok.: 4 |
| docs/nalazi/nove-funkcije-4-nastavnik-kolegiji-zadaci.md | 56 | 2026-11-29 | 4 | spojiti: podrucja/ (4 · predaja, mentorstvo i ocjenjivanje); u istom PR-u popraviti skripte i testove | testovi: teacher-kolegij-nf4.spec.ts; dok.: 4 |
| docs/nalazi/nove-funkcije-5-nastavnik-pregled-rada.md | 47 | 2026-11-29 | 4 | spojiti: podrucja/ (4 · predaja, mentorstvo i ocjenjivanje) | dok.: 5 |
| docs/nalazi/nove-funkcije-6-mentorstvo-konzultacije.md | 51 | 2026-11-29 | 4 | spojiti: podrucja/ (4 · predaja, mentorstvo i ocjenjivanje); u istom PR-u popraviti skripte i testove | kod: mentor4.js; dok.: 5 |
| docs/nalazi/nove-funkcije-7-operater-administracija.md | 34 | 2026-11-29 | 6 | spojiti: podrucja/ (6 · prijava, uloge, ustanove i ISVU) | dok.: 3 |
| docs/nalazi/paritet-editor-2.md | 159 | 2026-12-24 | 1 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 9 |
| docs/nalazi/paritet-editor-3.md | 90 | 2026-12-04 | 1 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 1 |
| docs/nalazi/paritet-editor.md | 145 | 2026-11-29 | 1 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | kod: messages.hr.ts; dok.: 2 |
| docs/nalazi/paritet-nastavnik-2.md | 109 | 2026-12-24 | 4 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 7 |
| docs/nalazi/paritet-nastavnik.md | 114 | 2026-11-29 | 4 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 3 |
| docs/nalazi/paritet-student-2.md | 107 | 2026-11-29 | 4 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 6 |
| docs/nalazi/paritet-student.md | 88 | 2026-11-29 | 4 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 3 |
| docs/nalazi/pil-a11y-rucno-1812.md | 8.9 | 2026-12-18 | 5 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje |  |
| docs/nalazi/pojmovnik.md | 20 | 2026-12-24 | 5 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 1 |
| docs/nalazi/pregled-funkcija-f4.md | 300 | 2026-12-24 | V | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 1 |
| docs/nalazi/prototip-razlike.md | 7.7 | 2026-11-30 | 5 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje |  |
| docs/nalazi/provjera-uloge.md | 4.4 | 2026-12-10 | 6 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje |  |
| docs/nalazi/siroce-web-presude.md | 53 | 2026-11-29 | 8 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje |  |
| docs/nalazi/studentska-obavijest-radne-ocjene.md | 9.5 | 2026-12-19 | 4 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 1 |
| docs/nalazi/val13-razlika.md | 23 | 2026-11-29 | 5 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | testovi: val13-razlika.spec.js; dok.: 2 |
| docs/nalazi/val14-razlika.md | 26 | 2026-11-29 | 5 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | kod: model.ts; dok.: 1 |
| docs/nalazi/val15-razlika.md | 30 | 2026-11-29 | 5 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 1 |
| docs/nalazi/val16-razlika.md | 29 | 2026-11-29 | 5 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 1 |
| docs/nalazi/val17-razlika.md | 18 | 2026-11-29 | 5 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 1 |
| docs/nalazi/val18-razlika.md | 24 | 2026-12-24 | 5 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 2 |
| docs/nalazi/val19-razlika.md | 46 | 2026-12-24 | 5 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 4 |
| docs/nalazi/val20-razlika.md | 24 | 2026-11-29 | 5 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | testovi: val20-razlika.spec.js; dok.: 2 |
| docs/nalazi/val21-razlika.md | 37 | 2026-11-29 | 5 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | testovi: val21-razlika.spec.js; dok.: 1 |
| docs/nalazi/val22-razlika.md | 35 | 2026-11-29 | 5 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | testovi: val22-razlika.spec.js; dok.: 1 |
| docs/nalazi/wcag-rucno-2611.md | 12 | 2026-11-29 | 5 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 2 |
| docs/plan/ED-YJS-PLAN.md | 9.5 | 2026-12-12 | 10 | spojiti: podrucja/ (10 · poslije pilota) |  |
| docs/plan/PLAN-MIGRACIJE.md | 407 | 2026-11-29 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI); u istom PR-u popraviti skripte i testove | kod: playwright.config.js; dok.: 17 |
| docs/plan/VS-1.md | 7.2 | 2026-11-29 | 1 | spojiti: podrucja/ (1 · editor); u istom PR-u popraviti skripte i testove | kod: vs1-prijava-spremi-osvjezi.sistem.ts, vs-run-model.mjs; dok.: 1 |
| docs/plan/editor-cijeli.md | 7.3 | 2026-12-04 | 1 | spojiti: podrucja/ (1 · editor) |  |
| docs/plan/editor-lab.md | 11 | 2026-11-29 | 1 | spojiti: podrucja/ (1 · editor) |  |
| docs/plan/editor-zajednicko.md | 6.7 | 2026-12-21 | 1 | spojiti: podrucja/ (1 · editor) |  |
| docs/plan/osnovica-b/OSN-B7.md | 1.4 | 2026-11-29 | 1 | spojiti: podrucja/ (1 · editor) |  |
| docs/plan/osnovica-b/OSN-W4.md | 2.9 | 2026-11-29 | 1 | spojiti: podrucja/ (1 · editor) |  |
| docs/plan/pilot-provjera.md | 2.6 | 2026-12-14 | 9 | ostaje: dokaz izvršene probe ili prihvata |  |
| docs/plan/provjera/ed-ogl-11.md | 12 | 2026-12-19 | 1 | ostaje: dokaz izvršene probe ili prihvata |  |
| docs/plan/provjera/ed-ogl-12.md | 4.3 | 2026-12-19 | 1 | ostaje: dokaz izvršene probe ili prihvata |  |
| docs/plan/provjera/ed-ogl-13.md | 4.6 | 2026-12-19 | 1 | ostaje: dokaz izvršene probe ili prihvata |  |
| docs/plan/provjera/ed-ogl-14.md | 5.2 | 2026-12-19 | 1 | ostaje: dokaz izvršene probe ili prihvata |  |
| docs/plan/provjera/ed-ogl-15.md | 8.7 | 2026-12-19 | 1 | ostaje: dokaz izvršene probe ili prihvata |  |
| docs/plan/provjera/ed-ogl-16.md | 4.4 | 2026-12-19 | 1 | ostaje: dokaz izvršene probe ili prihvata |  |
| docs/plan/provjera/ed-ogl-17.md | 7.2 | 2026-12-19 | 1 | ostaje: dokaz izvršene probe ili prihvata | dok.: 1 |
| docs/plan/provjera/ed-ogl-17b-plan.md | 5.6 | 2026-12-19 | 1 | ostaje: dokaz izvršene probe ili prihvata | dok.: 1 |
| docs/plan/provjera/ed-ogl-18.md | 7.2 | 2026-12-19 | 1 | ostaje: dokaz izvršene probe ili prihvata |  |
| docs/plan/studentski-editor.md | 6.7 | 2026-12-15 | 1 | spojiti: podrucja/ (1 · editor) |  |
| docs/plan/studentski-paket-funkcije.md | 4.1 | 2026-12-22 | 4 | spojiti: podrucja/ (4 · predaja, mentorstvo i ocjenjivanje) |  |
| docs/snimke/OS-3-predaja-provjera/README.md | 7.0 | 2026-12-28 | 4 | ostaje: dokaz izvršene probe ili prihvata |  |
| docs/snimke/OS-3-predaja/README.md | 4.0 | 2026-12-28 | 4 | ostaje: dokaz izvršene probe ili prihvata |  |

## ductura/Institution_server

| Putanja | KB | Promjena | Područje | Sudbina | Koriste |
|---|---|---|---|---|---|
| AGENTS.md | 1.2 | 2026-12-30 | U | ostaje: adapter koji alat sam čita | testovi: scope.test.ts, agent-rules.test.ts, risk-floor.test.ts; kod: CODEOWNERS, risk-floor.ts, agent-rules.ts; dok.: 5 |
| CLAUDE.md | 11 | 2026-12-30 | U | ostaje: adapter koji alat sam čita | testovi: 010-roles-and-privileges.sql, scope.test.ts, agent-rules.test.ts +2; kod: settings.json, CODEOWNERS, 20261021120000_audit_access_log.sql +8; dok.: 8 |
| docs/contracts/student-task-plan-v1.md | 4.6 | 2026-12-27 | 4 | ostaje: ugovor na koji se kod oslanja | kod: student-task-plan.ts |
| docs/contracts/work-plan-v1.md | 8.0 | 2026-12-12 | 8 | ostaje: ugovor na koji se kod oslanja | dok.: 1 |
| docs/nalazi/LTI13-SRV.md | 0.7 | 2026-12-20 | 6 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje |  |
| docs/nalazi/M1.7.md | 3.3 | 2026-11-29 | 6 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | testovi: scope.test.ts; kod: docs-allowlist.ts |
| docs/nalazi/M3.1.md | 7.1 | 2026-11-29 | 2 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 1 |
| docs/nalazi/M3.6.md | 2.2 | 2026-11-29 | 2 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 1 |
| docs/nalazi/M3.7.md | 5.2 | 2026-11-29 | 2 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | testovi: findings-m37.test.ts |
| docs/nalazi/M3.9-P05.md | 1.2 | 2026-11-30 | 2 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje |  |
| docs/nalazi/NAS-KOLEGIJ-SRV.md | 0.9 | 2026-12-01 | 4 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje |  |
| docs/nalazi/NF-S-TIM-DOK-SRV-2.md | 1.4 | 2026-12-13 | 8 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje |  |
| docs/nalazi/SLIKA-SVG-SRV.md | 3.3 | 2026-12-19 | 1 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje |  |
| docs/nalazi/ip-1-istodobno-pisanje.md | 13 | 2026-12-24 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | testovi: team-writing-race.pg.integration.test.ts; dok.: 1 |
| docs/nalazi/ip-6-dohvat-promjena.md | 7.0 | 2026-12-25 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | kod: team-changes-gate.ts; dok.: 1 |
| docs/nalazi/nacionalni-opseg/nac-f2-opt-izbor.md | 3.9 | 2026-11-29 | 8 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | kod: docs-allowlist.ts; dok.: 1 |
| docs/nalazi/nacionalni-opseg/nac-f3-1000.md | 7.6 | 2026-11-29 | 8 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | kod: 20261221130000_course_member_teacher_idx.sql |
| docs/nalazi/nacionalni-opseg/nac-spec-delta.md | 13 | 2026-11-29 | 8 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | kod: docs-allowlist.ts; dok.: 1 |
| docs/nalazi/nacionalni-opseg/nac-spec-potpis.md | 18 | 2026-11-29 | 8 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | kod: docs-allowlist.ts |
| docs/nalazi/nacionalni-opseg/sat-pisanja.md | 4.4 | 2026-11-29 | 8 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | kod: sat-pisanja-proba.ts; dok.: 3 |
| docs/nalazi/nf-ankete-plan.md | 19 | 2026-12-12 | 4 | spojiti: podrucja/ (4 · predaja, mentorstvo i ocjenjivanje) |  |
| docs/nalazi/ogranicenje-ip.md | 19 | 2026-11-30 | 7 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | kod: docs-allowlist.ts; dok.: 2 |
| docs/nalazi/ops-opterecenje.md | 6.3 | 2026-11-29 | 8 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | kod: k6.ts; dok.: 1 |
| docs/nalazi/opterecenje-2611.md | 4.9 | 2026-11-29 | 8 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 3 |
| docs/nalazi/proc-razgovor-c36.md | 3.7 | 2026-12-09 | 7 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | dok.: 1 |
| docs/nalazi/srv-dnevnik-worker-prava.md | 1.4 | 2026-12-13 | 8 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje |  |
| docs/nalazi/srv-nat-proba.md | 3.5 | 2026-11-30 | 8 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | testovi: nat.test.ts |
| docs/nalazi/srv-opt-1000.md | 9.9 | 2026-12-22 | 8 | ostaje: nalaz provjere (dokaz); otvorene stavke ulaze u područje | kod: opt-1000.ts; dok.: 1 |
| docs/plan/PLAN-MIGRACIJE.md | 416 | 2026-11-29 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI); u istom PR-u popraviti skripte i testove | testovi: scope.test.ts; kod: .prettierignore; dok.: 21 |
| docs/plan/isvu/ISVU-KOLEGIJI-ISTR.md | 7.3 | 2026-12-03 | 6 | spojiti: podrucja/ (6 · prijava, uloge, ustanove i ISVU) | dok.: 1 |
| docs/plan/isvu/KOL-ISVU-JAVNO.md | 12 | 2026-12-06 | 6 | spojiti: podrucja/ (6 · prijava, uloge, ustanove i ISVU) |  |
| docs/plan/kartice/SRV-8D.md | 2.3 | 2026-11-29 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI); u istom PR-u popraviti skripte i testove | testovi: scope.test.ts; kod: docs-allowlist.ts; dok.: 1 |
| docs/plan/kartice/SRV-9E.md | 2.7 | 2026-11-29 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI); u istom PR-u popraviti skripte i testove | kod: docs-allowlist.ts; dok.: 1 |
| docs/plan/kartice/WEB-10C.md | 2.3 | 2026-11-29 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI); u istom PR-u popraviti skripte i testove | kod: docs-allowlist.ts |
| docs/plan/kartice/WEB-8C.md | 2.4 | 2026-11-29 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI); u istom PR-u popraviti skripte i testove | kod: docs-allowlist.ts |
| docs/plan/kartice/WEB-9B.md | 2.3 | 2026-11-29 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI); u istom PR-u popraviti skripte i testove | kod: docs-allowlist.ts |
| docs/plan/kartice/WEB-9E.md | 2.5 | 2026-11-29 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI); u istom PR-u popraviti skripte i testove | kod: docs-allowlist.ts |
| docs/plan/osnovica-b/OSN-B1.md | 2.2 | 2026-11-29 | 1 | spojiti: podrucja/ (1 · editor); u istom PR-u popraviti skripte i testove | kod: docs-allowlist.ts |
| docs/plan/osnovica-b/OSN-B2.md | 3.9 | 2026-11-29 | 1 | spojiti: podrucja/ (1 · editor); u istom PR-u popraviti skripte i testove | kod: docs-allowlist.ts |
| docs/plan/osnovica-b/OSN-B3.md | 2.5 | 2026-11-29 | 1 | spojiti: podrucja/ (1 · editor); u istom PR-u popraviti skripte i testove | kod: docs-allowlist.ts |
| docs/plan/osnovica-b/OSN-B4.md | 7.3 | 2026-11-29 | 1 | spojiti: podrucja/ (1 · editor); u istom PR-u popraviti skripte i testove | testovi: headers.test.ts |
| docs/plan/osnovica-b/OSN-B5.md | 3.9 | 2026-11-29 | 1 | spojiti: podrucja/ (1 · editor); u istom PR-u popraviti skripte i testove | kod: docs-allowlist.ts |
| docs/plan/osnovica-b/OSN-B6.md | 1.1 | 2026-11-29 | 1 | spojiti: podrucja/ (1 · editor); u istom PR-u popraviti skripte i testove | kod: docs-allowlist.ts |
| docs/plan/osnovica-b/OSN-T1.md | 1.8 | 2026-11-29 | 1 | spojiti: podrucja/ (1 · editor); u istom PR-u popraviti skripte i testove | kod: docs-allowlist.ts |
| docs/plan/osnovica-b/OSN-T2.md | 6.8 | 2026-11-29 | 1 | spojiti: podrucja/ (1 · editor); u istom PR-u popraviti skripte i testove | kod: docs-allowlist.ts |

## ductura/studio

| Putanja | KB | Promjena | Područje | Sudbina | Koriste |
|---|---|---|---|---|---|
| AGENTS.md | 1.7 | 2026-12-30 | U | ostaje: adapter koji alat sam čita | kod: risk-paths.json; dok.: 1 |
| CLAUDE.md | 1.7 | 2026-12-30 | U | ostaje: adapter koji alat sam čita | kod: risk-paths.json; dok.: 1 |
| docs/HANDOFF.md | 15 | 2026-12-23 | U | spojiti: UPUTE-SESIJAMA.md; u istom PR-u popraviti skripte i testove | kod: main.mjs; dok.: 3 |
| docs/NASTAVAK.md | 12 | 2026-12-23 | U | spojiti: UPUTE-SESIJAMA.md | dok.: 1 |
| docs/PLAN-PLATNO.md | 58 | 2026-12-20 | 10 | spojiti: podrucja/ (10 · poslije pilota); u istom PR-u popraviti skripte i testove | testovi: globalna-imena.json, globalna-imena.test.mjs, inventar.mjs; kod: biljeznica.mjs, most.js, stanje.js +6; dok.: 4 |

## danielrisavi77-create/Ductus

| Putanja | KB | Promjena | Područje | Sudbina | Koriste |
|---|---|---|---|---|---|
| .agents/skills/ductus-attack-plan/SKILL.md | 1.3 | 2026-10-10 | U | ostaje: alat ga čita s te putanje |  |
| .agents/skills/ductus-handoff/SKILL.md | 2.3 | 2026-10-18 | U | ostaje: alat ga čita s te putanje | testovi: agent-hooks.test.mjs |
| .claude/skills/ductus-attack-plan/SKILL.md | 1.3 | 2026-10-10 | U | ostaje: alat ga čita s te putanje |  |
| .claude/skills/ductus-handoff/SKILL.md | 2.3 | 2026-10-18 | U | ostaje: alat ga čita s te putanje | testovi: agent-hooks.test.mjs |
| .github/ISSUE_TEMPLATE/agent-task.md | 1.0 | 2026-11-09 | U | ostaje: alat ga čita s te putanje | testovi: pre-push-tooling.test.mjs, readable-templates.test.mjs |
| AGENTS.md | 6.6 | 2026-11-09 | U | ostaje: adapter koji alat sam čita | testovi: ci-docs-scope.test.mjs, doc-summaries.test.mjs, pr-metadata.test.mjs +4; kod: CODEOWNERS, codex-review.ps1, free-ai-pr-review.mjs +3; iz: .github, Institution_server, studio; dok.: 32 |
| CLAUDE.md | 6.9 | 2026-11-01 | U | ostaje: adapter koji alat sam čita | testovi: 010-roles-and-privileges.sql, doc-summaries.test.mjs, merge-authorization.test.mjs +8; kod: rulebook.json, CODEOWNERS, 20261021120000_audit_access_log.sql +8; iz: .github, Institution_front_web_chrome, Institution_server, studio; dok.: 71 |
| docs/DECISIONS.md | 333 | 2026-12-19 | O | prijedlog: zadržati: dokument proizvoda | testovi: 010-roles-and-privileges.sql, ci-docs-scope-allowlist.test.mjs, ci-docs-scope.test.mjs +10; kod: 20261027200000_fast_path_works.sql, schema.sql, decision-get.mjs +5; iz: .github, Institution_front_web_chrome, Institution_server, studio; iz privatnih: 1; dok.: 52 |
| docs/ORKESTRATOR-SAZETAK.md | 4.0 | 2026-11-11 | U | spojiti: UPUTE-SESIJAMA.md; u istom PR-u popraviti skripte i testove | testovi: doc-summaries.test.mjs, pre-push-tooling.test.mjs; kod: CODEOWNERS, pre-push-tests.mjs, protected-paths.mjs; dok.: 6 |
| docs/ORKESTRATOR.md | 53 | 2026-11-11 | U | spojiti: UPUTE-SESIJAMA.md; u istom PR-u popraviti skripte i testove | testovi: agent-hooks.test.mjs, doc-summaries.test.mjs, merge-authorization.test.mjs +7; kod: CODEOWNERS, merg*.yml, agent-hooks.mjs +8; dok.: 36 |
| docs/PLAN-DEMO.md | 19 | 2026-11-06 | 9 | spojiti: podrucja/ (9 · pilot, prodaja i tvrtka); u istom PR-u popraviti skripte i testove | testovi: demo-flow.spec.ts, decisions-index.test.mjs, doc-summaries.test.mjs +4; kod: demo-k3.sql, pre-push-tests.mjs, metrics-core.mjs +2; iz: .github, Institution_front_web_chrome, Institution_server; dok.: 22 |
| docs/PROGRAM-RAZRADA.md | 60 | 2026-11-11 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI); u istom PR-u popraviti skripte i testove | testovi: rpc-http-inventory.test.ts; dok.: 29 |
| docs/PROGRAM.md | 33 | 2026-11-10 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI); u istom PR-u popraviti skripte i testove | testovi: pre-push-tooling.test.mjs; kod: pre-push-tests.mjs; iz: .github, Institution_front_web_chrome, Institution_server; dok.: 18 |
| docs/SESSIONS.md | 60 | 2026-11-12 | U | spojiti: UPUTE-SESIJAMA.md; u istom PR-u popraviti skripte i testove | testovi: assignment-document.spec.ts, evidence.spec.ts, submission-device-hold.spec.ts +11; kod: rulebook.json, CODEOWNERS, playwright.config.ts +6; iz: .github, studio; dok.: 76 |
| docs/backend/poslovi-i-predaja.md | 4.5 | 2026-11-01 | 4 | spojiti: podrucja/ (4 · predaja, mentorstvo i ocjenjivanje); u istom PR-u popraviti skripte i testove | kod: job-body.ts, job-queue.ts; dok.: 8 |
| docs/backend/program.md | 14 | 2026-11-02 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI) | dok.: 1 |
| docs/design/ductura/desni-panel-v016/PREDAJA-DESNI-PANEL.md | 13 | 2026-11-18 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost); u istom PR-u popraviti skripte i testove | kod: SHA256SUMS; dok.: 1 |
| docs/design/ductura/desni-panel-v016/PREDAJA-LIJEVI-PANEL.md | 12 | 2026-11-18 | 5 | spojiti: podrucja/ (5 · izgled, mobitel i pristupačnost); u istom PR-u popraviti skripte i testove | kod: SHA256SUMS; dok.: 1 |
| docs/design/ductura/m2-nastavnik-reference/n02-n03-kolegij-i-zadatak.html | 9.9 | 2026-11-07 | 5 | ostaje: odobreni prototip ili referenca izgleda | dok.: 1 |
| docs/design/ductura/m4-reference/s11-panel-upute-i-provjera-oblika.html | 6.9 | 2026-11-02 | 5 | ostaje: odobreni prototip ili referenca izgleda | dok.: 1 |
| docs/design/ductura/m5-reference-c/s06-planer.html | 8.1 | 2026-11-05 | 5 | ostaje: odobreni prototip ili referenca izgleda | kod: SHA256SUMS; dok.: 1 |
| docs/design/ductura/m7-reference/s30-pregled-prije-predaje.html | 9.8 | 2026-11-09 | 5 | ostaje: odobreni prototip ili referenca izgleda | kod: SHA256SUMS; dok.: 1 |
| docs/design/ductura/m7-reference/s32-potvrda-predaje.html | 6.5 | 2026-11-09 | 5 | ostaje: odobreni prototip ili referenca izgleda | kod: SHA256SUMS; dok.: 1 |
| docs/engineering/PLAN-TOKOVI-2026-10-25.md | 62 | 2026-10-25 | 8 | spojiti: podrucja/ (8 · poslužitelj, infrastruktura i CI); u istom PR-u popraviti skripte i testove | testovi: pre-push-tooling.test.mjs; dok.: 5 |
| docs/odluke/README.md | 0.5 | 2026-11-02 | O | spojiti: ODLUKE.md; u istom PR-u popraviti skripte i testove | testovi: decisions-parity.test.mjs |

## Prilozi u docs/plan (slike i pomoćne datoteke)

| Mapa | Datoteka | KB | Zadnja promjena |
|---|---|---|---|
| ductura/.github: docs/plan/copilot-v1 | 3 | 29 | 2026-12-29 |
| ductura/.github: docs/plan/copilot-v1/taxonomy | 1 | 0.5 | 2026-12-28 |
| ductura/.github: docs/plan/copilot-v1/tests | 1 | 1.5 | 2026-12-29 |
| ductura/.github: docs/plan/interaktivni-ekrani | 14 | 446 | 2026-12-26 |
| ductura/.github: docs/plan/izgled-a | 10 | 1433 | 2026-12-26 |
| ductura/.github: docs/plan/izgled-a/izvoz-nenavedeni-izvori | 2 | 271 | 2026-12-27 |
| ductura/.github: docs/plan/izgled-a/kako-je-rad-nastao | 2 | 1082 | 2026-12-27 |
| ductura/.github: docs/plan/podaci-i-izracuni | 10 | 2067 | 2026-12-26 |
| ductura/.github: docs/plan/reprodukcija-i-editor/uzorci | 3 | 957 | 2026-12-27 |
| ductura/.github: docs/plan/usporedba-kartice | 10 | 2956 | 2026-12-22 |
