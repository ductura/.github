# Paket survey_quantitative, Anketno i kvantitativno istraživanje, v1.0.0

Pravila: 16 (important 7, recommended 6, hint 3). Extends: nema. NN oznaka: nema. SHA-256: fe750ff183007a6faf646ea07565713b39fa4f8378623ddd4e927305e0995c3e.

## Pokriva

- Populacija istraživanja (sur.population_defined)
- Način odabira uzorka (sur.sampling_method)
- Veličina uzorka u anketi (sur.sample_size_reported)
- Kriteriji uključivanja ispitanika (sur.eligibility_criteria_survey)
- Prikupljanje podataka i razdoblje (sur.recruitment_setting_period)
- Instrument istraživanja (sur.instrument_named)
- Pitanja upitnika u prilogu (sur.questions_in_appendix)
- Pouzdanost i valjanost skale (sur.reliability_validity)
- Definicija varijabli (sur.variables_defined)
- Stopa odaziva (sur.response_rate)
- Nedostajući podaci (sur.missing_data_handling)
- Imenovani statistički test (sur.statistical_test_named)
- Veličina učinka uz značajnost (sur.effect_size_reported)
- Interval pouzdanosti procjene (sur.precision_interval)
- Privola ispitanika (sur.participant_consent_survey)
- Ograničenja ankete (sur.survey_limitations)

## Namjerno ne pokriva

Ne pokriva sadržaj drugih područja ni točnost izračuna, koda ili tumačenja.

## Poznata ograničenja

- 3 od 16 pravila ima oznaku za provjeru i severity hint; popis s vlasnikom i sljedećim korakom u IZVORI.md.
- Predicate je contains_any_stem nad korijenima riječi; ne razumije značenje, pa lažni alarmi ovise o mjerenju na testnom skupu Faze 2 (MJERENJE-v1.md).
- Primjeri su izmišljeni i kratki; negativan primjer nije dokaz na stvarnim radovima.
