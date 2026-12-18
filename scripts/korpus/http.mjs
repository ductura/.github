// One polite GET for the corpus scripts: on HTTP 429 or 503 it waits as long
// as Retry-After says (or a minute more each time) and tries again.
export async function get(url) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, { headers: { "user-agent": "ductura-korpus/1 (RAZ-1)" } });
    if (res.ok) return res.text();
    if ((res.status !== 429 && res.status !== 503) || attempt === 8) throw new Error(`HTTP ${res.status} for ${url}`);
    const wait = Math.min(600, Number(res.headers.get("retry-after")) || 60 * attempt);
    process.stderr.write(`HTTP ${res.status}, waiting ${wait} s\n`);
    await new Promise((r) => setTimeout(r, wait * 1000));
  }
}
