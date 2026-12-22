// Reads one OAI-PMH page of Hrčak in the oai_openaire format (RAZ-1-KORPUS).
// The format is fixed and machine-written, so a few exact patterns are enough;
// a record whose fields do not match is left out, never guessed.

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };

/** Decodes the five XML entities and numeric character references. */
export function decodeXml(text) {
  return text.replace(/&(#x[0-9a-fA-F]+|#[0-9]+|[a-z]+);/g, (whole, name) => {
    if (name.startsWith("#x")) return String.fromCodePoint(parseInt(name.slice(2), 16));
    if (name.startsWith("#")) return String.fromCodePoint(parseInt(name.slice(1), 10));
    return ENTITIES[name] ?? whole;
  });
}

function first(record, pattern) {
  const match = record.match(pattern);
  return match ? decodeXml(match[1]).trim() : null;
}

/**
 * The licence of a record, if it is one the corpus may take: CC BY (any
 * version) or CC0. Everything else (NC, ND, SA, "in copyright", none) is null.
 * Text and URI must not disagree: a URI to another licence wins over the text.
 */
export function acceptedLicence(text, uri) {
  if (uri) {
    const by = uri.match(/^https?:\/\/creativecommons\.org\/licenses\/by\/([0-9.]+)\/?$/);
    if (by) return { id: `CC-BY-${by[1]}`, uri: `https://creativecommons.org/licenses/by/${by[1]}/` };
    if (/^https?:\/\/creativecommons\.org\/publicdomain\/zero\/1\.0\/?$/.test(uri)) {
      return { id: "CC0-1.0", uri: "https://creativecommons.org/publicdomain/zero/1.0/" };
    }
    return null;
  }
  if (!text) return null;
  const t = text.trim();
  // Hrčak names the licence without a version here; the URI stays unknown
  // rather than guessed, and the source page is the attribution link.
  if (/^CC BY \(attribution\)$/i.test(t)) return { id: "CC-BY", uri: null };
  if (/^CC0\b/i.test(t)) return { id: "CC0-1.0", uri: "https://creativecommons.org/publicdomain/zero/1.0/" };
  return null;
}

// Types that are research texts with an abstract of the usual shape. Case
// reports are left out: they describe a person.
const TYPES = new Set(["research article", "review article", "review", "journal article", "conference paper"]);

/**
 * Journals whose name says they publish student or pupil work are never taken
 * (RAZ-1: no student text). Journals that say so only in their description
 * are listed by hand in casopisi.json under "iskljuceni".
 */
export function isStudentJournal(journal) {
  return /student|studenat|ucenick|učeničk/i.test(journal ?? "");
}

/**
 * The records of one page that the corpus may take: a Croatian abstract (in
 * Croatian, not only marked so), an
 * accepted licence, a research type and a journal that is not a student one.
 */
export function parseRecords(xml) {
  const out = [];
  for (const chunk of xml.split("<record>").slice(1)) {
    const id = first(chunk, /<identifier>oai:hrcak\.srce\.hr:([0-9]+)<\/identifier>/);
    const abstract = first(chunk, /<dc:description xml:lang="hrv">([\s\S]*?)<\/dc:description>/);
    const licenceText = first(chunk, /<oaire:licenseCondition(?: [^>]*)?>([^<]*)<\/oaire:licenseCondition>/);
    const licenceUri = first(chunk, /<oaire:licenseCondition uri="([^"]*)"/);
    const type = first(chunk, /<oaire:resourceType [^>]*>([^<]*)<\/oaire:resourceType>/);
    const journal = first(chunk, /<oaire:citationTitle>([^<]*)<\/oaire:citationTitle>/);
    const titleHr = first(chunk, /<datacite:title xml:lang="hrv"[^>]*>([^<]*)<\/datacite:title>/);
    const title = titleHr ?? first(chunk, /<datacite:title[^>]*>([^<]*)<\/datacite:title>/);
    const doi = first(chunk, /<datacite:alternateIdentifier alternateIdentifierType="DOI">([^<]*)</);
    const licence = acceptedLicence(licenceText, licenceUri);
    if (!id || !abstract || !looksCroatian(abstract) || !licence || !TYPES.has(type ?? "") || !journal || isStudentJournal(journal)) continue;
    out.push({
      id: `hrcak-${id}`,
      url: `https://hrcak.srce.hr/${id}`,
      doi,
      journal,
      title,
      licence: licence.id,
      licence_uri: licence.uri,
      abstract: abstract.replace(/\s+/g, " "),
    });
  }
  return out;
}

const HR_WORDS = new Set("je i u se na da su za od s koji koja koje kao te ili iz po ne o što sto biti bio bila ovog ovom rada radu".split(" "));
const EN_WORDS = new Set("the of and is in to a for with on are was were by this that from as be".split(" "));

/**
 * Whether an abstract that Hrčak marks as Croatian is Croatian: more common
 * Croatian words than common English ones. Some records carry the English
 * abstract under xml:lang="hrv".
 */
export function looksCroatian(text) {
  let hr = 0;
  let en = 0;
  for (const word of text.toLowerCase().match(/[\p{L}]+/gu) ?? []) {
    if (HR_WORDS.has(word)) hr += 1;
    if (EN_WORDS.has(word)) en += 1;
  }
  return hr > en;
}

/** The resumption token of a page, or null on the last page. */
export function resumptionToken(xml) {
  return first(xml, /<resumptionToken[^>]*>([^<]+)<\/resumptionToken>/);
}
