import test from "node:test";
import assert from "node:assert/strict";
import { createClient, discover } from "../src/index.mjs";
import { fx, NOW, stubFetch, jsonRes, happyApi, noSleep } from "./helpers.mjs";

const mk = (f) => createClient({ fetchImpl: f, sleep: noSleep, minIntervalMs: 0, maxRetries: 0 });
const run = (f, o = {}) => discover({ client: mk(f), now: NOW, query: { keyword: "x", rows: 3 }, ...o });

test("search: dedupes, drops expired, sorts by soonest deadline, unknown deadline last", async () => {
  const r = await run(happyApi());
  assert.equal(r.outcome, "ok");
  assert.equal(r.total_hits, 5);
  assert.deepEqual(r.results.map((x) => x.external_id), ["900005", "900001", "900003"]);
  assert.deepEqual(r.results.map((x) => x.status), ["CLOSING_SOON", "ACTIVE", "ACTIVE"]);
  assert.deepEqual(r.filtered_out, { closed: 1, ineligible: 0, outside_window: 0, unknown_deadline: 0 });
  assert.ok(r.results.every((x) => x.days_remaining === null || x.days_remaining >= 0));
  assert.ok(r.results.every((x) => x.source_url.startsWith("https://www.grants.gov/search-results-detail/")));
});

test("includeClosed shows the expired one but flags it not open", async () => {
  const r = await run(happyApi(), { filters: { includeClosed: true } });
  const closed = r.results.find((x) => x.external_id === "900002");
  assert.equal(closed.status, "CLOSED");
  assert.equal(closed.open_for_applications, false);
  assert.equal(closed.days_remaining, null);
});

test("deadline filters: closesWithinDays, closesAfter, drop unknown deadlines", async () => {
  const soon = await run(happyApi(), { filters: { closesWithinDays: 10 } });
  assert.deepEqual(soon.results.map((x) => x.external_id), ["900005", "900003"]); // unknown deadline is kept unless excluded
  assert.equal(soon.filtered_out.outside_window, 1); // 900001 closes in 25 days

  const after = await run(happyApi(), { filters: { closesAfter: "2027-01-01" } });
  assert.deepEqual(after.results.map((x) => x.external_id), ["900001", "900003"]);

  const known = await run(happyApi(), { filters: { includeUnknownDeadline: false } });
  assert.deepEqual(known.results.map((x) => x.external_id), ["900005", "900001"]);
  assert.equal(known.filtered_out.unknown_deadline, 1);
});

test("eligibility filter uses detail: eligible kept, ineligible dropped, unknown kept unless eligibleOnly", async () => {
  const kept = await run(happyApi(), { enrichDetails: true, filters: { applicantType: "12" } });
  const by = Object.fromEntries(kept.results.map((x) => [x.external_id, x.eligibility_match]));
  assert.deepEqual(by, { 900005: "unknown", 900001: "eligible" });
  assert.equal(kept.filtered_out.ineligible, 1); // 900003 is individuals-only

  const strict = await run(happyApi(), { enrichDetails: true, filters: { applicantType: "12", eligibleOnly: true } });
  assert.deepEqual(strict.results.map((x) => x.external_id), ["900001"]);

  const indiv = await run(happyApi(), { enrichDetails: true, filters: { applicantType: "21", eligibleOnly: true } });
  assert.deepEqual(indiv.results.map((x) => x.external_id), ["900003"]);
});

test("without detail, eligibility is unknown (never assumed eligible)", async () => {
  const r = await run(happyApi(), { filters: { applicantType: "12", eligibleOnly: true } });
  assert.equal(r.results.length, 0);
  const lax = await run(happyApi(), { filters: { applicantType: "12" } });
  assert.ok(lax.results.every((x) => x.eligibility_match === "unknown"));
});

test("enrichment: amounts parsed, unknown amounts stay null, description sanitised", async () => {
  const r = await run(happyApi(), { enrichDetails: true });
  const a = r.results.find((x) => x.external_id === "900001");
  assert.equal(a.award_ceiling, 650000);
  assert.ok(!/<script/i.test(a.description));
  const e = r.results.find((x) => x.external_id === "900005");
  assert.equal(e.award_ceiling, null);
  assert.equal(e.award_floor, null);
  assert.equal(a.provenance.length, 2); // merged forecast+posted survives enrichment
});

test("no matches is distinct from upstream unavailable", async () => {
  const empty = await run(stubFetch(() => jsonRes(fx("search-empty"))));
  assert.equal(empty.outcome, "no_matches");
  assert.deepEqual(empty.errors, []);

  const down = await run(stubFetch(() => jsonRes({}, 503)));
  assert.equal(down.outcome, "upstream_unavailable");
  assert.equal(down.results.length, 0);
  assert.equal(down.errors[0].kind, "upstream_unavailable");

  const limited = await run(stubFetch(() => jsonRes({}, 429)));
  assert.equal(limited.outcome, "upstream_unavailable");
  assert.equal(limited.errors[0].kind, "rate_limited");

  const bad = await run(stubFetch(() => jsonRes(fx("error-badrequest"))));
  assert.equal(bad.outcome, "error");
});

test("partial: a failing detail call keeps results and reports the error", async () => {
  const f = stubFetch((path, body) => {
    if (path === "/search2") return jsonRes(body.startRecordNum >= 3 ? fx("search-page2") : fx("search-page1"));
    return jsonRes({}, 503);
  });
  const r = await run(f, { enrichDetails: true });
  assert.equal(r.outcome, "partial");
  assert.ok(r.results.length >= 3);
  assert.ok(r.errors.every((e) => e.stage === "detail"));
});

test("truncation is reported when maxPages stops early", async () => {
  const r = await run(happyApi(), { maxPages: 1 });
  assert.equal(r.truncated, true);
  assert.equal(r.total_hits, 5);
});

test("read-only end to end: discovery never calls anything but search2/fetchOpportunity", async () => {
  const f = happyApi();
  await run(f, { enrichDetails: true });
  assert.ok(f.calls.length > 0);
  assert.ok(f.calls.every((c) => c.method === "POST" && ["/search2", "/fetchOpportunity"].includes(c.path)));
  assert.ok(f.calls.filter((c) => c.path === "/fetchOpportunity").every((c) => Object.keys(c.body).join() === "opportunityId"));
});
