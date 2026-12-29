# Paket economics, Ekonomija, v1.0.0

Pravila: 20 (important 0, recommended 0, hint 20). Extends: drustvene. NN oznaka: 5.01. SHA-256: 268695995ebdd2670f7fa320bf4ba2aa08b28e34da3a9ac270026dd58ea199e2.

## Pokriva

- Pokazatelj ima razdoblje (eco.indicator_has_period)
- Iznos ima valutu (eco.amount_has_currency)
- Tablica ima izvor podataka (eco.financial_table_source)
- Trend je uspoređen (eco.trend_compared)
- Postotak ima osnovicu (eco.percent_has_base)
- Prognoza ima pretpostavke (eco.forecast_assumptions)
- Ograničenja podataka (eco.data_limitations)
- Nominalno i realno (eco.nominal_vs_real)
- Uzorak poduzeća je opisan (eco.company_sample_described)
- Zaključak vezan uz pokazatelje (eco.conclusion_linked_indicators)
- Indeks cijena ima bazu (eco.inflation_index_base)
- Stopa rasta ima učestalost (eco.growth_rate_frequency)
- Graf ima jedinice na osima (eco.chart_axis_unit)
- Datum preuzimanja podataka (eco.data_vintage)
- Korelacija nije uzročnost (eco.correlation_not_causation)
- Tržišni udio ima tržište (eco.market_share_defined)
- Dobit je definirana (eco.profit_defined)
- Tečaj ima izvor i datum (eco.exchange_rate_source)
- Anketa ima odaziv (eco.survey_response_rate)
- Preporuka ima trošak (eco.recommendation_costs)

## Namjerno ne pokriva

Ne pokriva sadržaj drugih područja ni točnost izračuna, koda ili tumačenja.

## Poznata ograničenja

- 9 od 20 pravila ima oznaku za provjeru i severity hint; popis s vlasnikom i sljedećim korakom u IZVORI.md.
- Predicate je contains_any_stem nad korijenima riječi; ne razumije značenje, pa lažni alarmi ovise o mjerenju na testnom skupu Faze 2 (MJERENJE-v1.md).
- Primjeri su izmišljeni i kratki; negativan primjer nije dokaz na stvarnim radovima.
