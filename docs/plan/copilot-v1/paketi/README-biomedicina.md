# Paket biomedicina, Biomedicina i zdravstvo, v1.0.0

Pravila: 14 (important 13, recommended 0, hint 1). Extends: general. NN oznaka: 3. SHA-256: 84de16a5ef7a4e58e7e45f8dd77314c39c3e28bf9c361e0e64ba5ad250207adc.

## Pokriva

- Vrsta studije je navedena (bio.study_design_named)
- Mjesto i razdoblje studije (bio.setting_and_dates)
- Kriteriji uključenja i isključenja (bio.eligibility_criteria)
- Broj sudionika u svakoj fazi (bio.participant_flow_numbers)
- Varijable i ishod su definirani (bio.variables_and_outcome_defined)
- Izvori podataka i mjerenje (bio.data_sources_measurement)
- Napori oko pristranosti (bio.bias_efforts)
- Razlog veličine uzorka (bio.study_size_reason)
- Statističke metode su imenovane (bio.statistical_methods_named)
- Veličina učinka i preciznost (bio.effect_size_precision)
- Etičko odobrenje ili privola (bio.ethics_and_consent)
- Izvori pretraživanja u pregledu (bio.review_search_sources)
- Kriteriji odabira radova u pregledu (bio.review_selection_criteria)
- Ograničenja i oprezan zaključak (bio.limitations_and_cautious_conclusion)

## Namjerno ne pokriva

Ne daje medicinski savjet i ne tumači nalaz; samo struktura studije.

## Poznata ograničenja

- 1 od 14 pravila ima oznaku za provjeru i severity hint; popis s vlasnikom i sljedećim korakom u IZVORI.md.
- Predicate je contains_any_stem nad korijenima riječi; ne razumije značenje, pa lažni alarmi ovise o mjerenju na testnom skupu Faze 2 (MJERENJE-v1.md).
- Primjeri su izmišljeni i kratki; negativan primjer nije dokaz na stvarnim radovima.
