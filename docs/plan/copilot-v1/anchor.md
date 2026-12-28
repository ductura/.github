# Sidro anchor

Uskladeno sa sentence-roles-v1 u Institution_server/docs/contracts/:
sentences su { block, start, end, role }, block je redni broj tekstnog
bloka od 0, start i end broje kodne tocke bloka, end nije ukljucen i
veci je od start. Copilot TextAnchor ima isti oblik { block, start, end }
bez role. Razlika je samo role, koji Copilot nema.

Primjeri:
- Odlomak: { "block": 12, "start": 0, "end": 148 }
- Poglavlje: sidro prvog bloka poglavlja, na primjer { "block": 8, "start": 0, "end": 24 }
- Cijeli rad: polje anchor izostaje, pravilo je razine work.

Sidro vrijedi za verziju dokumenta na kojoj je smjernica izracunata.
Faza 4 ga ne prikazuje kao tocno mjesto u novijoj verziji bez ponovnog izracuna.
