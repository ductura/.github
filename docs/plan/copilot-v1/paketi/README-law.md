# Paket law, Pravo, v1.0.0

Pravila: 22 (important 0, recommended 0, hint 22). Extends: drustvene. NN oznaka: 5.02. SHA-256: 6d37a07c1635a05b53cb3988e4a9396a0a14400e6e76ed9602d6aedbe4ee1f09.

## Pokriva

- Pravno pitanje je navedeno (law.legal_question_stated)
- Norma je citirana s člankom (law.norm_article_cited)
- Izvor objave propisa (law.publication_source)
- Verzija i izmjena propisa (law.amendment_version)
- Norma i sudska praksa (law.norm_vs_case_law)
- Odluka ima oznaku predmeta (law.court_decision_case_number)
- Odluka ima datum (law.court_decision_date)
- Tumačenje je obrazloženo (law.interpretation_reasoned)
- Suprotno stajalište (law.opposing_view)
- Zaključak odgovara na pitanje (law.conclusion_answers_question)
- Pravni pojam je definiran (law.legal_term_defined)
- Hijerarhija propisa (law.hierarchy_of_norms)
- Podnesak navodi stranke (law.submission_parties)
- Zahtjev u podnesku je jasan (law.submission_request_clear)
- Činjenice su kronološke (law.submission_facts_chronology)
- Dokazi su popisani (law.submission_evidence_listed)
- Podnesak ima datum i potpis (law.submission_date_signature)
- Rok ima izvor (law.deadline_source_cited)
- Citat i parafraza (law.quote_vs_paraphrase)
- Pravo Unije i nacionalno pravo (law.eu_vs_national_law)
- Doktrina ima autora (law.doctrine_author_cited)
- Stupanje na snagu (law.entry_into_force)

## Namjerno ne pokriva

Ne daje pravni savjet i ne tvrdi kako sud mora odlučiti; samo formalni elementi.

## Poznata ograničenja

- 17 od 22 pravila ima oznaku za provjeru i severity hint; popis s vlasnikom i sljedećim korakom u IZVORI.md.
- Predicate je contains_any_stem nad korijenima riječi; ne razumije značenje, pa lažni alarmi ovise o mjerenju na testnom skupu Faze 2 (MJERENJE-v1.md).
- Primjeri su izmišljeni i kratki; negativan primjer nije dokaz na stvarnim radovima.
