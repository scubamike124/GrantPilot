// Read-only client for the public Grants.gov API (no API key, no credentials).
//   POST /v1/api/search2           -> search
//   POST /v1/api/fetchOpportunity  -> detail
// These are the only two paths this client can call (see ALLOWED_PATHS); nothing
// here can create, update or submit anything.

export const DEFAULT_BASE_URL = "https://api.grants.gov/v1/api";
export const ALLOWED_PATHS = Object.freeze(["/search2", "/fetchOpportunity"]);
export const MAX_ROWS = 100;

export class GrantsGovError extends Error {
  /** kind: 'upstream_unavailable' | 'rate_limited' | 'bad_response' | 'invalid_request' | 'not_found' */
  constructor(kind, message, extra = {}) {
    super(message);
    this.name = "GrantsGovError";
    this.kind = kind;
    Object.assign(this, extra);
  }
}

const pipe = (v) => (Array.isArray(v) ? v.filter(Boolean).join("|") : v || undefined);

export function buildSearchBody(q = {}) {
  const rows = Math.min(Math.max(Math.trunc(Number(q.rows) || 25), 1), MAX_ROWS);
  const body = {
    rows,
    keyword: q.keyword || undefined,
    oppNum: q.oppNum || undefined,
    aln: q.aln || undefined,
    oppStatuses: pipe(q.statuses ?? ["forecasted", "posted"]),
    eligibilities: pipe(q.eligibilities),
    agencies: pipe(q.agencies),
    fundingCategories: pipe(q.fundingCategories),
    fundingInstruments: pipe(q.fundingInstruments),
    sortBy: q.sortBy || undefined,
    startRecordNum: Math.max(Math.trunc(Number(q.startRecord) || 0), 0),
  };
  return Object.fromEntries(Object.entries(body).filter(([, v]) => v !== undefined));
}

export function createClient({
  fetchImpl = globalThis.fetch,
  baseUrl = DEFAULT_BASE_URL,
  timeoutMs = 12_000,
  maxRetries = 2, // bounded: at most 3 attempts per request
  backoffMs = 500,
  maxRetryAfterMs = 10_000,
  minIntervalMs = 250,
  sleep = (ms) => new Promise((r) => setTimeout(r, ms)),
} = {}) {
  if (typeof fetchImpl !== "function") throw new GrantsGovError("invalid_request", "No fetch implementation available");
  let lastCall = 0;

  async function post(path, body) {
    if (!ALLOWED_PATHS.includes(path)) throw new GrantsGovError("invalid_request", `Path not allowed: ${path}`);
    let lastErr;
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      const wait = Math.max(0, lastCall + minIntervalMs - Date.now());
      if (wait) await sleep(wait);
      lastCall = Date.now();
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), timeoutMs);
      let retryAfter = 0;
      try {
        const res = await fetchImpl(baseUrl + path, {
          method: "POST",
          headers: { "content-type": "application/json", accept: "application/json" },
          body: JSON.stringify(body),
          signal: ctl.signal,
        });
        if (res.status === 429 || res.status >= 500) {
          const ra = Number(res.headers?.get?.("retry-after"));
          retryAfter = Number.isFinite(ra) ? Math.min(ra * 1000, maxRetryAfterMs) : 0;
          lastErr = new GrantsGovError(res.status === 429 ? "rate_limited" : "upstream_unavailable", `Grants.gov HTTP ${res.status}`, { status: res.status });
        } else if (!res.ok) {
          throw new GrantsGovError("invalid_request", `Grants.gov HTTP ${res.status}`, { status: res.status });
        } else {
          let json;
          try { json = await res.json(); } catch { throw new GrantsGovError("bad_response", "Grants.gov returned non-JSON"); }
          if (json === null || typeof json !== "object") throw new GrantsGovError("bad_response", "Grants.gov returned an unexpected payload");
          if (json.errorcode !== undefined && Number(json.errorcode) !== 0) {
            throw new GrantsGovError("invalid_request", `Grants.gov errorcode ${json.errorcode}: ${String(json.msg ?? "").slice(0, 200)}`);
          }
          return json;
        }
      } catch (e) {
        if (e instanceof GrantsGovError && e.kind !== "upstream_unavailable") throw e;
        lastErr = e instanceof GrantsGovError ? e : new GrantsGovError("upstream_unavailable", e?.name === "AbortError" ? "Grants.gov request timed out" : `Grants.gov unreachable: ${e?.message ?? e}`);
      } finally {
        clearTimeout(timer);
      }
      if (attempt < maxRetries) await sleep(retryAfter || backoffMs * 2 ** attempt);
    }
    throw lastErr;
  }

  return {
    /** One page. Returns { hits, hitCount, startRecord }. */
    async search(q = {}) {
      const body = buildSearchBody(q);
      const json = await post("/search2", body);
      const data = json.data ?? json;
      if (!Array.isArray(data.oppHits)) throw new GrantsGovError("bad_response", "search2 response has no oppHits array");
      return { hits: data.oppHits, hitCount: Number(data.hitCount ?? data.oppHits.length), startRecord: body.startRecordNum };
    },

    /** Pages until maxRecords/maxPages or exhausted. Reports truncation instead of hiding it. */
    async searchAll(q = {}, { maxPages = 4, maxRecords = 200 } = {}) {
      const rows = Math.min(Math.max(Math.trunc(Number(q.rows) || 25), 1), MAX_ROWS);
      const hits = [];
      let hitCount = 0;
      let pages = 0;
      let start = Math.max(Math.trunc(Number(q.startRecord) || 0), 0);
      while (pages < maxPages && hits.length < maxRecords) {
        const page = await this.search({ ...q, rows, startRecord: start });
        pages++;
        hitCount = page.hitCount;
        hits.push(...page.hits);
        start += page.hits.length;
        if (page.hits.length === 0 || start >= hitCount) break;
      }
      const kept = hits.slice(0, maxRecords);
      return { hits: kept, hitCount, pages, truncated: (Number(q.startRecord) || 0) + kept.length < hitCount };
    },

    /** Detail for one opportunity id. Returns the `data` object. */
    async fetchDetail(opportunityId) {
      const id = Number(opportunityId);
      if (!Number.isInteger(id) || id <= 0) throw new GrantsGovError("invalid_request", "opportunityId must be a positive integer");
      const json = await post("/fetchOpportunity", { opportunityId: id });
      const data = json.data ?? json;
      // For an id that does not exist the live API answers 200 / errorcode 0 with an empty
      // skeleton (no `id`) and an errorMessages entry. That is "gone", not "a detail".
      if (data === null || typeof data !== "object" || data.id === undefined || data.id === null) {
        const why = Array.isArray(data?.errorMessages) && data.errorMessages.length ? String(data.errorMessages[0]).slice(0, 200) : "no record returned";
        throw new GrantsGovError("not_found", `Grants.gov has no opportunity ${id}: ${why}`);
      }
      return data;
    },
  };
}
