// Pure steps of the corpus (RAZ-1-KORPUS): sentences with weak labels, a
// fixed random sample for the human check, and the agreement measures of
// plan §6.5. The CLI scripts next to this file only read and write files.
import { splitSentences } from "./split.mjs";
import { LABELS, MAIN_LABELS, weakLabel } from "./rules.mjs";

/** Sentences of one harvested abstract, each with its weak label. */
export function sentencesOfWork(work) {
  const parts = splitSentences(work.abstract);
  return parts.map((s, n) => {
    const { label, rule } = weakLabel(s.text);
    return {
      id: `${work.id}#${n + 1}`,
      rad: work.id,
      redni: n + 1,
      od: parts.length,
      start: s.start,
      end: s.end,
      tekst: s.text,
      oznaka: label,
      izvor_oznake: `pravilo:${rule}`,
    };
  });
}

/** Sentences of one invented work; the label is the one written with it. */
export function sentencesOfInvented(work) {
  return work.recenice.map(([text, label], n) => {
    if (!LABELS.includes(label)) throw new Error(`${work.id}: unknown label ${label}`);
    return {
      id: `${work.id}#${n + 1}`,
      rad: work.id,
      redni: n + 1,
      od: work.recenice.length,
      tekst: text,
      oznaka: label,
      izvor_oznake: "izmisljeno",
    };
  });
}

// mulberry32: a small seeded generator, so the sample is the same on every run.
function generator(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * `size` sentences drawn without repetition by a seeded shuffle, each with
 * the sentences before and after it in the same work as context. The order
 * of the input does not matter: it is sorted by id first.
 */
export function drawSample(sentences, size, seed) {
  const sorted = [...sentences].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const random = generator(seed);
  const pool = sorted.map((_, i) => i);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const byId = new Map(sorted.map((s) => [s.id, s]));
  return pool
    .slice(0, Math.min(size, pool.length))
    .map((i) => sorted[i])
    .sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
    .map((s) => ({
      id: s.id,
      tekst: s.tekst,
      prije: byId.get(`${s.rad}#${s.redni - 1}`)?.tekst ?? null,
      poslije: byId.get(`${s.rad}#${s.redni + 1}`)?.tekst ?? null,
      prijedlog: s.oznaka,
    }));
}

/**
 * The sentences a model may learn from: all but those of the sample, whose
 * human labels are the test set (plan §6.5, decision of 18. 12. 2026.).
 */
export function trainingSentences(sentences, sample) {
  const held = new Set(sample.map((s) => s.id));
  return sentences.filter((s) => !held.has(s.id));
}

/** Cohen's kappa of two label lists of the same length. */
export function cohenKappa(a, b) {
  if (a.length !== b.length || a.length === 0) throw new Error("kappa needs two lists of the same, non-zero length");
  const n = a.length;
  let same = 0;
  const countA = new Map();
  const countB = new Map();
  for (let i = 0; i < n; i++) {
    if (a[i] === b[i]) same += 1;
    countA.set(a[i], (countA.get(a[i]) ?? 0) + 1);
    countB.set(b[i], (countB.get(b[i]) ?? 0) + 1);
  }
  const observed = same / n;
  let expected = 0;
  for (const [label, ca] of countA) expected += (ca / n) * ((countB.get(label) ?? 0) / n);
  if (expected === 1) return 1;
  return (observed - expected) / (1 - expected);
}

/** Precision, recall and F1 of `predicted` against `gold`, for one label. */
export function f1For(label, gold, predicted) {
  let tp = 0;
  let fp = 0;
  let fn = 0;
  for (let i = 0; i < gold.length; i++) {
    if (predicted[i] === label && gold[i] === label) tp += 1;
    else if (predicted[i] === label) fp += 1;
    else if (gold[i] === label) fn += 1;
  }
  const precision = tp + fp === 0 ? 0 : tp / (tp + fp);
  const recall = tp + fn === 0 ? 0 : tp / (tp + fn);
  const f1 = precision + recall === 0 ? 0 : (2 * precision * recall) / (precision + recall);
  return { label, support: tp + fn, precision, recall, f1 };
}

/**
 * The release check of plan §6.5 over the human-labelled sample: kappa
 * between `prijedlog` (the model's label, or the rules' as a baseline) and
 * the person's label at least 0.7, and F1 at least 0.75 on each main label.
 * Every sample sentence needs both a person's label and a `prijedlog`.
 */
export function releaseCheck(sample, checked) {
  const human = new Map(checked.map((c) => [c.id, c.oznaka]));
  const pairs = sample.filter((s) => human.has(s.id));
  const complete = pairs.length === sample.length && sample.every((s) => s.prijedlog);
  const gold = pairs.map((s) => human.get(s.id));
  const proposed = pairs.map((s) => s.prijedlog);
  const kappa = pairs.length ? cohenKappa(gold, proposed) : 0;
  const perLabel = MAIN_LABELS.map((l) => f1For(l, gold, proposed));
  return {
    checked: pairs.length,
    of: sample.length,
    kappa,
    perLabel,
    passes: complete && kappa >= 0.7 && perLabel.every((r) => r.f1 >= 0.75),
  };
}
