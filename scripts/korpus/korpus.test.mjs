// Tests of the corpus tools (RAZ-1-KORPUS). Invented text only; the one
// OAI record below is invented, not a real Hrčak record.
import { test } from "node:test";
import assert from "node:assert/strict";
import { foldHr, splitSentences, wordsOf } from "./split.mjs";
import { acceptedLicence, decodeXml, isStudentJournal, looksCroatian, parseRecords, resumptionToken } from "./oai.mjs";
import { LABELS, weakLabel } from "./rules.mjs";
import { reconcile } from "./uskladi.mjs";
import { cohenKappa, drawSample, f1For, releaseCheck, sentencesOfInvented, sentencesOfWork, trainingSentences } from "./corpus.mjs";

const texts = (block) => splitSentences(block).map((s) => s.text);

// The cases of server/text-analysis/split.test.ts in Institution_server: the
// corpus and the model must split alike.
test("splits like the server: terminals, abbreviations, initials, dates", () => {
  assert.deepEqual(texts("Cilj rada je opisati metodu. Koristi se anketa! Je li uzorak dovoljan? Rezultati slijede."), [
    "Cilj rada je opisati metodu.",
    "Koristi se anketa!",
    "Je li uzorak dovoljan?",
    "Rezultati slijede.",
  ]);
  assert.deepEqual(texts("Ispitani su npr. studenti i sl. skupine. Autor I. Probni navodi to. Tvrtka d.o.o. Nova posluje."), [
    "Ispitani su npr. studenti i sl. skupine.",
    "Autor I. Probni navodi to.",
    "Tvrtka d.o.o. Nova posluje.",
  ]);
  assert.deepEqual(texts("Anketa je provedena 1. svibnja 2026. godine. Sudjelovalo je 40 osoba."), [
    "Anketa je provedena 1. svibnja 2026. godine.",
    "Sudjelovalo je 40 osoba.",
  ]);
});

test("splits like the server: quotes, ellipsis, digits, decimals, empty blocks", () => {
  assert.deepEqual(texts("Autor kaže: „Metoda je nova.” Drugi se ne slažu (vidi niže.) Treći šute."), [
    "Autor kaže: „Metoda je nova.”",
    "Drugi se ne slažu (vidi niže.)",
    "Treći šute.",
  ]);
  assert.deepEqual(texts("Pitanje ostaje otvoreno… Zašto?! Odgovor slijedi."), ["Pitanje ostaje otvoreno…", "Zašto?!", "Odgovor slijedi."]);
  assert.deepEqual(texts("Ispitano je deset osoba. 40 % njih odgovorilo je. „Dobro” je najčešći odgovor."), [
    "Ispitano je deset osoba.",
    "40 % njih odgovorilo je.",
    "„Dobro” je najčešći odgovor.",
  ]);
  assert.deepEqual(texts("Prosjek je 3.5 boda, a v2.0 je nova inačica."), ["Prosjek je 3.5 boda, a v2.0 je nova inačica."]);
  assert.deepEqual(texts("Uvod"), ["Uvod"]);
  assert.deepEqual(texts("   "), []);
});

test("counts ranges in code points, as the server does", () => {
  const [first, second] = splitSentences("Emoji 😀 stoji. Đak čita.");
  assert.deepEqual(first, { start: 0, end: 14, text: "Emoji 😀 stoji." });
  assert.deepEqual(second, { start: 15, end: 24, text: "Đak čita." });
});

test("folds Croatian letters to lower-case ASCII", () => {
  assert.equal(foldHr("Čađa Šuma Žica Ćup Đak"), "cadja suma zica cup djak");
  assert.deepEqual(wordsOf("Đak, 2. razred!"), ["djak", "2", "razred"]);
});

test("accepts only CC BY and CC0, and a URI wins over the text", () => {
  assert.deepEqual(acceptedLicence("Attribution 4.0 International (CC BY 4.0)", "http://creativecommons.org/licenses/by/4.0/"), {
    id: "CC-BY-4.0",
    uri: "https://creativecommons.org/licenses/by/4.0/",
  });
  assert.deepEqual(acceptedLicence("CC BY (attribution)", null), { id: "CC-BY", uri: null });
  assert.equal(acceptedLicence("CC0", null).id, "CC0-1.0");
  assert.equal(acceptedLicence("CC BY-NC-SA (Attribution, Non Commercial, Share Alike)", null), null);
  assert.equal(acceptedLicence("CC BY-SA (Attribution, Share Alike)", null), null);
  assert.equal(acceptedLicence("CC BY-NC-ND (Attribution, Non Commercial, No Derivs)", null), null);
  assert.equal(acceptedLicence("InCopyright", "http://rightsstatements.org/vocab/InC/1.0/"), null);
  assert.equal(acceptedLicence("CC BY (attribution)", "http://creativecommons.org/licenses/by-nc/4.0/"), null);
  assert.equal(acceptedLicence(null, null), null);
});

const record = ({ id = "900001", licence = "<oaire:licenseCondition>CC BY (attribution)</oaire:licenseCondition>", type = "research article", journal = "Izmišljeni časopis za probu", hr = true } = {}) => `<record>
  <header><identifier>oai:hrcak.srce.hr:${id}</identifier></header>
  <metadata><oaire:resource>
  <datacite:titles><datacite:title xml:lang="eng">Invented</datacite:title><datacite:title xml:lang="hrv" titleType="TranslatedTitle">Izmišljeni naslov</datacite:title></datacite:titles>
  <oaire:resourceType resourceTypeGeneral="literature" uri="x">${type}</oaire:resourceType>
  <dc:description xml:lang="eng">Invented abstract.</dc:description>
  ${hr ? '<dc:description xml:lang="hrv">Cilj je rada &#8222;proba&#8221;.   Rezultati &amp; zaključci slijede.</dc:description>' : ""}
  <oaire:citationTitle>${journal}</oaire:citationTitle>
  <datacite:alternateIdentifier alternateIdentifierType="DOI">https://doi.org/10.0000/izmisljeno</datacite:alternateIdentifier>
  ${licence}
  </oaire:resource></metadata></record>`;

test("takes a Croatian abstract under an accepted licence, with its attribution fields", () => {
  const page = `<ListRecords>${record()}<resumptionToken completeListSize="2">abc_1</resumptionToken></ListRecords>`;
  assert.deepEqual(parseRecords(page), [
    {
      id: "hrcak-900001",
      url: "https://hrcak.srce.hr/900001",
      doi: "https://doi.org/10.0000/izmisljeno",
      journal: "Izmišljeni časopis za probu",
      title: "Izmišljeni naslov",
      licence: "CC-BY",
      licence_uri: null,
      abstract: "Cilj je rada „proba”. Rezultati & zaključci slijede.",
    },
  ]);
  assert.equal(resumptionToken(page), "abc_1");
  assert.equal(resumptionToken("<ListRecords><resumptionToken/></ListRecords>"), null);
});

test("leaves out other licences, other types, student journals and records without a Croatian abstract", () => {
  const nc = record({ licence: "<oaire:licenseCondition>CC BY-NC (Attribution, Non Commercial)</oaire:licenseCondition>" });
  const none = record({ licence: "" });
  const caseReport = record({ type: "case report" });
  const student = record({ journal: "Izmišljeni studentski list" });
  const english = record({ hr: false });
  assert.deepEqual(parseRecords(`${nc}${none}${caseReport}${student}${english}`), []);
});

test("a journal named for student or pupil work is a student journal", () => {
  assert.equal(isStudentJournal("Izmišljeni studentski list"), true);
  assert.equal(isStudentJournal("Izmišljeni: časopis učeničkih istraživanja"), true);
  assert.equal(isStudentJournal("Izmišljeni časopis za probu"), false);
});

test("tells a Croatian abstract from an English one marked as Croatian", () => {
  assert.equal(looksCroatian("Cilj je rada opisati navike čitanja koje su se u gradu promijenile."), true);
  assert.equal(looksCroatian("The aim of this paper is to describe the reading habits of the city."), false);
  assert.deepEqual(parseRecords(record().replace("Cilj je rada &#8222;proba&#8221;.   Rezultati &amp; zaključci slijede.", "The aim of the paper is a test of the parser.")), []);
});

test("decodes XML entities", () => {
  assert.equal(decodeXml("a &amp; b &lt;c&gt; &#382; &#x17E; &bogus;"), "a & b <c> ž ž &bogus;");
});

test("weak labels name each role from its signal phrase", () => {
  const cases = [
    ["Cilj je ovog rada opisati navike čitanja odraslih.", "teza"],
    ["Rad se bavi odnosom škole i obitelji u malom mjestu.", "teza"],
    ["Pametno brojilo definira se kao uređaj koji bilježi potrošnju.", "definicija"],
    ["Podaci su prikupljeni anketom među korisnicima knjižnice.", "metoda"],
    ["U radu je provedena anketa među nastavnicima.", "metoda"],
    ["Rezultati ankete pokazuju da većina čita jednom tjedno.", "rezultat"],
    ["Razlika između skupina iznosi 12 % u korist mlađih.", "rezultat"],
    ["Zaključuje se da knjižnice trebaju više programa.", "zakljucak"],
    ["Glavno ograničenje je mali broj sudionika.", "ogranicenje"],
    ["Takav pristup podupiru i ranija istraživanja (Vrančak, 2017).", "tvrdnja_s_izvorom"],
    ["Voda je resurs čija se vrijednost podcjenjuje.", "tvrdnja_bez_izvora"],
    ["Ključne riječi: voda.", "ostalo"],
    ["U radu se razmatraju posljedice suše za male poljoprivrednike.", "teza"],
    ["Daje se pregled hrvatskih prijevoda jednog izmišljenog pjesnika.", "teza"],
    ["Istraživanje je pokazalo da se razlike smanjuju s dobi.", "rezultat"],
    ["Potrebno je provesti daljnje detaljnije istraživanje o tim čimbenicima.", "ogranicenje"],
    ["Prvi dio rada odnosi se na povijest pojma.", "ostalo"],
  ];
  for (const [text, label] of cases) assert.equal(weakLabel(text).label, label, text);
  for (const [, label] of cases) assert.ok(LABELS.includes(label));
});

test("a sentence of a harvested work carries its range, position and rule", () => {
  const [a, b] = sentencesOfWork({ id: "hrcak-1", abstract: "Cilj je rada opisati probu. Rezultati pokazuju rast od 5 %." });
  assert.deepEqual(a, {
    id: "hrcak-1#1",
    rad: "hrcak-1",
    redni: 1,
    od: 2,
    start: 0,
    end: 27,
    tekst: "Cilj je rada opisati probu.",
    oznaka: "teza",
    izvor_oznake: "pravilo:teza-cilj",
  });
  assert.equal(b.oznaka, "rezultat");
  assert.throws(() => sentencesOfInvented({ id: "x", recenice: [["Neka rečenica ovdje stoji.", "nepoznato"]] }));
});

const pool = Array.from({ length: 40 }, (_, k) => ({
  id: `hrcak-${Math.floor(k / 4)}#${(k % 4) + 1}`,
  rad: `hrcak-${Math.floor(k / 4)}`,
  redni: (k % 4) + 1,
  tekst: `Rečenica ${k}.`,
  oznaka: "ostalo",
}));

test("the sample is fixed by the seed, independent of input order, without repeats, with context", () => {
  const a = drawSample(pool, 10, 7);
  const b = drawSample([...pool].reverse(), 10, 7);
  assert.deepEqual(a, b);
  assert.equal(new Set(a.map((s) => s.id)).size, 10);
  assert.notDeepEqual(drawSample(pool, 10, 8), a);
  const mid = drawSample(pool, 40, 1).find((s) => s.id === "hrcak-3#2");
  assert.equal(mid.prije, "Rečenica 12.");
  assert.equal(mid.poslije, "Rečenica 14.");
  assert.equal(drawSample(pool, 40, 1).find((s) => s.id === "hrcak-3#1").prije, null);
  assert.equal(drawSample(pool, 500, 1).length, 40);
});

test("kappa is 1 on full agreement, 0 at chance and negative below it", () => {
  assert.equal(cohenKappa(["a", "b", "a"], ["a", "b", "a"]), 1);
  // Observed 0.5, expected 0.5: no agreement beyond chance.
  assert.equal(cohenKappa(["a", "a", "b", "b"], ["a", "b", "a", "b"]), 0);
  assert.ok(cohenKappa(["a", "b"], ["b", "a"]) < 0);
  assert.throws(() => cohenKappa([], []));
});

test("F1 per label counts hits, false alarms and misses", () => {
  const r = f1For("x", ["x", "x", "y", "y"], ["x", "y", "x", "y"]);
  assert.deepEqual([r.precision, r.recall, r.f1, r.support], [0.5, 0.5, 0.5, 2]);
  assert.equal(f1For("z", ["y"], ["y"]).f1, 0);
});

test("the release check needs the whole sample checked, kappa 0.7 and F1 0.75 on the main labels", () => {
  const labels = ["teza", "metoda", "rezultat", "zakljucak", "ostalo"];
  const sample = Array.from({ length: 50 }, (_, k) => ({ id: `s${k}`, prijedlog: labels[k % 5] }));
  const agree = sample.map((s) => ({ id: s.id, oznaka: s.prijedlog }));
  assert.equal(releaseCheck(sample, agree).passes, true);
  assert.equal(releaseCheck(sample, agree.slice(0, 49)).passes, false);
  const wrongMethod = agree.map((c, k) => (k % 5 === 1 ? { ...c, oznaka: "ostalo" } : c));
  const r = releaseCheck(sample, wrongMethod);
  assert.equal(r.passes, false);
  assert.equal(r.perLabel.find((p) => p.label === "metoda").f1, 0);
  assert.equal(releaseCheck(sample, []).passes, false);
  const unlabelled = sample.map((s, k) => (k === 3 ? { ...s, prijedlog: null } : s));
  assert.equal(releaseCheck(unlabelled, agree).passes, false);
});

test("a model learns from every sentence but those of the sample", () => {
  const sample = drawSample(pool, 10, 7);
  const train = trainingSentences(pool, sample);
  assert.equal(train.length, 30);
  const held = new Set(sample.map((s) => s.id));
  assert.ok(train.every((s) => !held.has(s.id)));
});

test("the reconciled test set keeps agreed labels and takes the third agent's verdict only where the two differ", () => {
  const sample = [{ id: "a" }, { id: "b" }, { id: "c" }];
  const first = [
    { id: "a", oznaka: "teza" },
    { id: "b", oznaka: "metoda" },
    { id: "c", oznaka: "ostalo" },
  ];
  const second = [
    { id: "c", oznaka: "zakljucak" },
    { id: "a", oznaka: "teza" },
    { id: "b", oznaka: "rezultat" },
  ];
  const verdicts = [
    { id: "b", oznaka: "rezultat" },
    { id: "c", oznaka: "ostalo" },
  ];
  assert.deepEqual(reconcile(sample, first, second, verdicts), [
    { id: "a", oznaka: "teza", izvor: "slozni", slijepo: true },
    { id: "b", oznaka: "rezultat", izvor: "presuda", slijepo: true },
    { id: "c", oznaka: "ostalo", izvor: "presuda", slijepo: true },
  ]);
  // Never partly guessed: a missing verdict, a verdict for an agreed sentence,
  // a sentence labelled once or a verdict given twice all throw.
  assert.throws(() => reconcile(sample, first, second, verdicts.slice(1)), /no verdict/);
  assert.throws(() => reconcile(sample, first, second, [...verdicts, { id: "a", oznaka: "teza" }]), /agreed sentence/);
  assert.throws(() => reconcile(sample, first.slice(1), second, verdicts), /not labelled twice/);
  assert.throws(() => reconcile(sample, first, second, [...verdicts, verdicts[0]]), /twice/);
});
