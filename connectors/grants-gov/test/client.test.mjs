import test from "node:test";
import assert from "node:assert/strict";
import { createClient, buildSearchBody, GrantsGovError, ALLOWED_PATHS } from "../src/index.mjs";
import { fx, stubFetch, jsonRes, happyApi, noSleep } from "./helpers.mjs";

const mk = (fetchImpl, extra = {}) => createClient({ fetchImpl, sleep: noSleep, minIntervalMs: 0, ...extra });

test("search body: pipe-joins filters, clamps rows, omits empties", () => {
  const b = buildSearchBody({ keyword: "education", statuses: ["posted"], eligibilities: ["12", "20"], agencies: ["SYN-ED"], rows: 5000, startRecord: -4 });
  assert.deepEqual(b, { rows: 100, keyword: "education", oppStatuses: "posted", eligibilities: "12|20", agencies: "SYN-ED", startRecordNum: 0 });
  assert.equal(buildSearchBody({}).oppStatuses, "forecasted|posted");
  assert.equal(buildSearchBody({ rows: 0 }).rows, 25);
  assert.equal("keyword" in buildSearchBody({}), false);
});

test("pagination: walks pages until hitCount, reports truncation honestly", async () => {
  const f = happyApi();
  const c = mk(f);
  const all = await c.searchAll({ keyword: "x", rows: 3 }, { maxPages: 5 });
  assert.equal(all.hits.length, 5);
  assert.equal(all.hitCount, 5);
  assert.equal(all.pages, 2);
  assert.equal(all.truncated, false);
  assert.deepEqual(f.calls.map((x) => x.body.startRecordNum), [0, 3]);

  const f2 = happyApi();
  const cut = await mk(f2).searchAll({ keyword: "x", rows: 3 }, { maxPages: 1 });
  assert.equal(cut.hits.length, 3);
  assert.equal(cut.truncated, true);
});

test("read-only: only search2 and fetchOpportunity are ever called, always POST", async () => {
  const f = happyApi();
  const c = mk(f);
  await c.searchAll({ keyword: "x", rows: 3 });
  await c.fetchDetail(900001);
  assert.ok(f.calls.length >= 3);
  for (const call of f.calls) {
    assert.ok(ALLOWED_PATHS.includes(call.path), call.path);
    assert.equal(call.method, "POST");
    assert.ok(call.url.startsWith("https://api.grants.gov/v1/api/"));
  }
  await assert.rejects(() => c.fetchDetail("../../admin"), (e) => e.kind === "invalid_request");
  await assert.rejects(() => c.fetchDetail(-1), (e) => e.kind === "invalid_request");
  assert.equal(f.calls.length >= 3, true);
});

test("retries 503 then succeeds; bounded at 3 attempts then upstream_unavailable", async () => {
  let n = 0;
  const flaky = stubFetch(() => (++n < 3 ? jsonRes({}, 503) : jsonRes(fx("search-empty"))));
  const r = await mk(flaky).search({ keyword: "x" });
  assert.equal(r.hits.length, 0);
  assert.equal(flaky.calls.length, 3);

  const down = stubFetch(() => jsonRes({}, 503));
  await assert.rejects(() => mk(down).search({ keyword: "x" }), (e) => e instanceof GrantsGovError && e.kind === "upstream_unavailable");
  assert.equal(down.calls.length, 3); // 1 + maxRetries(2): bounded
});

test("429 honours Retry-After (capped) and surfaces rate_limited when exhausted", async () => {
  const waits = [];
  const f = stubFetch(() => jsonRes({}, 429, { "retry-after": "2" }));
  const c = createClient({ fetchImpl: f, sleep: async (ms) => { waits.push(ms); }, minIntervalMs: 0, maxRetryAfterMs: 1500 });
  await assert.rejects(() => c.search({ keyword: "x" }), (e) => e.kind === "rate_limited" && e.status === 429);
  assert.equal(f.calls.length, 3);
  assert.ok(waits.includes(1500)); // 2s requested, capped to 1.5s
});

test("network failure and timeout map to upstream_unavailable", async () => {
  const boom = stubFetch(() => { throw new Error("ECONNRESET"); });
  await assert.rejects(() => mk(boom, { maxRetries: 0 }).search({}), (e) => e.kind === "upstream_unavailable" && /ECONNRESET/.test(e.message));
  const hang = stubFetch((_p, _b, _i, init) => new Promise((_, rej) => init.signal.addEventListener("abort", () => rej(Object.assign(new Error("aborted"), { name: "AbortError" })))));
  await assert.rejects(() => mk(hang, { timeoutMs: 20, maxRetries: 0 }).search({}), (e) => e.kind === "upstream_unavailable" && /timed out/.test(e.message));
});

test("4xx is not retried; API errorcode, non-JSON and malformed payload are distinct errors", async () => {
  const f400 = stubFetch(() => jsonRes({}, 400));
  await assert.rejects(() => mk(f400).search({}), (e) => e.kind === "invalid_request");
  assert.equal(f400.calls.length, 1);

  const fe = stubFetch(() => jsonRes(fx("error-badrequest")));
  await assert.rejects(() => mk(fe).search({}), (e) => e.kind === "invalid_request" && /errorcode 4/.test(e.message));
  assert.equal(fe.calls.length, 1);

  const bad = stubFetch(() => ({ ok: true, status: 200, headers: { get: () => null }, json: async () => { throw new Error("x"); } }));
  await assert.rejects(() => mk(bad).search({}), (e) => e.kind === "bad_response");

  const noHits = stubFetch(() => jsonRes({ errorcode: 0, data: { hitCount: 1 } }));
  await assert.rejects(() => mk(noHits).search({}), (e) => e.kind === "bad_response");
});

test("sends no credentials or cookies", async () => {
  let seen;
  const f = stubFetch((_p, _b, _i, init) => { seen = init; return jsonRes(fx("search-empty")); });
  await mk(f).search({ keyword: "x" });
  const names = Object.keys(seen.headers).map((h) => h.toLowerCase());
  assert.deepEqual(names.sort(), ["accept", "content-type"]);
  assert.equal(seen.credentials, undefined);
});
