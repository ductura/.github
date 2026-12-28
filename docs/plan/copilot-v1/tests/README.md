# Testovi validatora Faze 1

Pokretanje iz mape copilot-v1:

    python3 validate.py
    python3 validate.py tests/pad/bez-whyhr.json

Prva naredba mora proci na svih 15 oglednih paketa. Svaki primjer u pad/
mora pasti: bez-whyhr (nedostaje whyHr), zabranjen-pojam (zabranjen pojam
u messageHr, smije stajati samo kao testni primjer), predicate-code
(predicate s poljem code), nepoznato-polje, krivi-nn-kod, kriva-vrsta-rada.
