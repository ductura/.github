// Runs the corpus tests (scripts/korpus, RAZ-1-KORPUS) in the pin-check job,
// which runs `node --test scripts/*.test.mjs`; this way no workflow changes.
import "./korpus/korpus.test.mjs";
import "./korpus/data.test.mjs";
