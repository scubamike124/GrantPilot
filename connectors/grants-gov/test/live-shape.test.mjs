// Tests against payloads captured from the live public Grants.gov API on 2026-12-25
// (trimmed, agency contact details removed). See fixtures/live-shape/README.md.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createClient, discover, normalizeHit, statusAt, isOpen, daysRemaining, parseDateParts, stripHtml, cleanText, GrantsGovError, APPLICANT_TYPE_LABELS } from "../src/index.mjs";
import { jsonRes, stubFetch, noSleep } from "./helpers.mjs";

const live = (name) => JSON.parse(readFileSync(fileURLToPath(new URL(`../fixtures/live-shape/${name}.json`, import.meta.url)), "utf8"));
const NOW = new Date("2026-12-25T12:00:00Z");
const posted = () => live("search-posted").data.oppHits;
const byId = (id) => posted().find((h) => h.id === id);

test("live shape: titles carry HTML entities upstream and are decoded to plain text", () => {
  const raw = posted().map((h) => h.title).join(" ");
  assert.match(raw, /&amp;/); // the live payload really does contain these
  assert.match(raw, /&rsquo;/);
  assert.match(raw, /&ndash;/);
  assert.match(raw, /&#8203;/);
  for (const h of posted()) {
    const r = normalizeHit(h, null, NOW);
    assert.doesNotMatch(r.title, /&[a-zA-Z#0-9]+;/, `entity left in title: ${r.title}`);
    assert.doesNotMatch(r.title, /[\u200B-\u200D\uFEFF]/, "zero-width character left in title");
    assert.equal(r.title, r.title.trim());
  }
  assert.equal(normalizeHit(byId("359703"), null, NOW).title.includes("Curriculum & Methods"), true);
  assert.equal(normalizeHit(byId("325599"), null, NOW).title, "U.S. Embassy Praia Ambassador\u2019s Special Self-Help (SSH) Program");
  assert.equal(normalizeHit(byId("361822"), null, NOW).title, "Home Study and Post-Release Services for Unaccompanied Alien Children");
});

test("text: decodes named and numeric entities, drops zero-width characters, never leaves markup", () => {
  assert.equal(cleanText("Courses, Curriculum &amp; Methods &ndash; Parent&rsquo;s &ldquo;R25&rdquo;"), "Courses, Curriculum & Methods \u2013 Parent\u2019s \u201CR25\u201D");
  assert.equal(cleanText("A&#8203;B&#x200B;C &#169; &#xA9;"), "ABC \u00A9 \u00A9");
  assert.equal(cleanText("  spaced&nbsp;&nbsp;out \n title  "), "spaced out title");
  assert.equal(cleanText("<b>Bold</b> title"), "Bold title");
  assert.equal(cleanText("AT&T and &unknownthing; stay"), "AT&T and &unknownthing; stay"); // unknown names are left alone, not guessed
  assert.equal(cleanText("&#0; &#xD800; &#99999999;"), "&#0; &#xD800; &#99999999;"); // invalid code points are not decoded
  assert.equal(cleanText("bell&#7;char &#x1B;[31m &#150;"), "bell&#7;char &#x1B;[31m &#150;"); // control characters are not produced
  assert.equal(stripHtml("line one\r\n\r\nline&#10;two\rthree"), "line one\nline\ntwo\nthree");
  assert.equal(cleanText(""), null);
  assert.equal(cleanText(null), null);
  assert.equal(stripHtml("<p>It&rsquo;s open &ndash; apply&nbsp;now</p>"), "It\u2019s open \u2013 apply now");
});

test("dates: parses the formats fetchOpportunity really returns", () => {
  assert.deepEqual(parseDateParts("Jan 11, 2027 12:00:00 AM EST"), { y: 2027, m: 1, d: 11 });
  assert.deepEqual(parseDateParts("Jun 24, 2021 12:00:00 AM EDT"), { y: 2021, m: 6, d: 24 });
  assert.deepEqual(parseDateParts("2027-01-11-00-00-00"), { y: 2027, m: 1, d: 11 });
  assert.equal(parseDateParts("Foo 11, 2027 12:00:00 AM EST"), null);
  assert.equal(parseDateParts("Feb 30, 2027 12:00:00 AM EST"), null);
  // the search payload formats keep working
  assert.deepEqual(parseDateParts("01/11/2027"), { y: 2027, m: 1, d: 11 });
  assert.deepEqual(parseDateParts("2027-01-11"), { y: 2027, m: 1, d: 11 });
});

test("live shape: synopsis detail maps amounts, eligibility and clean text", () => {
  const r = normalizeHit(byId("334326"), live("detail-synopsis").data, NOW);
  assert.equal(r.award_ceiling, 3500000);
  assert.equal(r.award_floor, 100000);
  assert.equal(r.estimated_total_funding, 10799836);
  assert.equal(r.deadline_date, "2027-01-11");
  assert.equal(r.posted_date, "2021-06-24");
  assert.deepEqual(r.applicant_types.map((t) => t.code), ["25"]);
  assert.ok(r.description.length > 50);
  assert.doesNotMatch(r.description, /<[a-zA-Z/]|&[a-zA-Z#0-9]+;/);
  assert.doesNotMatch(r.eligibility_raw_text, /<[a-zA-Z/]|&[a-zA-Z#0-9]+;/);
  assert.equal(r.deadline_note, "Small Grants for Research (SGR)");
  assert.equal(statusAt(r, NOW), "ACTIVE");
});

test("live shape: detail dates are used when the search hit has none", () => {
  const hit = { ...byId("334326"), closeDate: "", openDate: "" };
  const r = normalizeHit(hit, live("detail-synopsis").data, NOW);
  assert.equal(r.deadline_date, "2027-01-11");
  assert.equal(r.application_deadline, "2027-01-12T04:59:59.000Z");
  assert.equal(r.posted_date, "2021-06-24");
});

test("live shape: 'none' amounts stay unknown and the upstream deadline note is kept", () => {
  const r = normalizeHit(byId("350230"), live("detail-anytime").data, NOW);
  assert.equal(r.award_ceiling, null);
  assert.equal(r.award_floor, null);
  assert.equal(r.estimated_total_funding, 5600000);
  assert.ok(r.needs_review_fields.includes("award_ceiling"));
  assert.equal(r.deadline_date, "2076-11-10"); // what Grants.gov publishes
  assert.equal(r.deadline_note, "Proposals accepted anytime"); // ...and what it means
  const floorNone = normalizeHit({ id: "364435", title: "x", oppStatus: "posted" }, live("detail-floor-none").data, NOW);
  assert.equal(floorNone.award_ceiling, 7500000);
  assert.equal(floorNone.award_floor, null);
  assert.equal(floorNone.deadline_note, null); // empty upstream note -> null, not ""
});

test("live shape: forecast detail is mapped, and its dates are estimates, never deadlines", () => {
  const hit = live("search-forecast").data.oppHits.find((h) => h.id === "355824");
  assert.equal(hit.closeDate, ""); // the live search payload never carries a forecast close date
  const r = normalizeHit(hit, live("detail-forecast").data, NOW);
  assert.equal(r.detail_fetched, true);
  assert.ok(r.description && r.description.length > 50, "forecast description comes from forecastDesc");
  assert.doesNotMatch(r.description, /<[a-zA-Z/]/);
  assert.equal(r.award_ceiling, 600000);
  assert.equal(r.award_floor, 450000);
  assert.equal(r.estimated_total_funding, 5000000);
  assert.ok(r.applicant_types.length >= 5);
  assert.equal(r.estimated_deadline_date, "2025-06-23");
  assert.equal(r.estimated_post_date, "2025-04-14");
  assert.match(r.deadline_note, /6:00 pm Eastern/);
  // An estimate is not a deadline: nothing is invented, and a stale estimate does not close the forecast.
  assert.equal(r.application_deadline, null);
  assert.equal(r.deadline_date, null);
  assert.equal(r.deadline_type, "UNSPECIFIED");
  assert.equal(statusAt(r, NOW), "FORECASTED");
  assert.equal(isOpen(r, NOW), false);
  assert.equal(daysRemaining(r, NOW), null);
  // posted records carry no estimate fields' values
  const p = normalizeHit(byId("334326"), live("detail-synopsis").data, NOW);
  assert.equal(p.estimated_deadline_date, null);
  assert.equal(p.estimated_post_date, null);
});

test("live shape: an opportunity id that does not exist is reported, not treated as a detail", async () => {
  const fetchImpl = stubFetch(() => jsonRes(live("detail-missing")));
  const client = createClient({ fetchImpl, sleep: noSleep, minIntervalMs: 0 });
  await assert.rejects(client.fetchDetail(999999999), (e) => e instanceof GrantsGovError && e.kind === "not_found");
  assert.equal(fetchImpl.calls.length, 1, "a missing record is not retried");
});

test("live shape: discover over real-shaped pages keeps explicit outcomes", async () => {
  const fetchImpl = stubFetch((path, body) => {
    if (path === "/search2") return jsonRes(live("search-posted"));
    if (path === "/fetchOpportunity") {
      const f = { 334326: "detail-synopsis", 350230: "detail-anytime" }[body.opportunityId];
      return jsonRes(live(f ?? "detail-missing"));
    }
    return jsonRes({}, 404);
  });
  const client = createClient({ fetchImpl, sleep: noSleep, minIntervalMs: 0 });
  // Details are requested for the first two open records: 334326 (exists) and 300997 (the stub has no record for it).
  const out = await discover({ client, query: { keyword: "education", statuses: ["posted"] }, now: NOW, enrichDetails: true, detailLimit: 2 });
  assert.deepEqual(fetchImpl.calls.filter((c) => c.path === "/fetchOpportunity").map((c) => c.body.opportunityId), [334326, 300997]);
  assert.equal(out.outcome, "partial"); // one of the two details does not exist
  assert.equal(out.errors.length, 1);
  assert.equal(out.errors[0].kind, "not_found");
  assert.equal(out.errors[0].external_id, "300997");
  assert.equal(out.results.length, posted().length);
  const tcup = out.results.find((r) => r.external_id === "334326");
  assert.equal(tcup.award_ceiling, 3500000);
  assert.equal(tcup.open_for_applications, true);
  assert.ok(tcup.days_remaining > 0);
  for (const r of out.results) assert.doesNotMatch(r.title, /&[a-zA-Z#0-9]+;/);
  const empty = await discover({ client: createClient({ fetchImpl: stubFetch(() => jsonRes(live("search-empty"))), sleep: noSleep, minIntervalMs: 0 }), query: { keyword: "zz" }, now: NOW });
  assert.equal(empty.outcome, "no_matches");
});

test("live shape: applicant-type labels match the live eligibility facet", () => {
  const facet = live("search-posted").data.eligibilities;
  assert.equal(facet.length, 17);
  for (const { value, label } of facet) assert.equal(APPLICANT_TYPE_LABELS[value], label, `code ${value}`);
  assert.equal(Object.keys(APPLICANT_TYPE_LABELS).length, facet.length);
});

test("text: entity-encoded markup does not come back as a tag after decoding", () => {
  const t = stripHtml("Apply &lt;script&gt;alert(1)&lt;/script&gt; today &lt;img src=x onerror=alert(2)&gt; please");
  assert.doesNotMatch(t, /<\s*\/?\s*[a-zA-Z]/);
  assert.doesNotMatch(t, /alert\(1\)/);
  assert.match(t, /^Apply\s+today\s+please$/);
  assert.equal(stripHtml("5 &lt; 6 and 7 &gt; 3"), "5 < 6 and 7 > 3"); // comparison signs in prose survive
  assert.equal(stripHtml("budget < $5M and score > 80"), "budget < $5M and score > 80");
});

test("discover: enriching with detail keeps the links and provenance merged by de-duplication", async () => {
  // The same funder opportunity number listed twice (forecast version + posted version).
  const hits = [
    { id: "700001", number: "SYN-DUP-1", title: "Dup &amp; Co", agency: "Synthetic Agency", agencyCode: "SYN", openDate: "11/01/2026", closeDate: "", oppStatus: "forecasted", docType: "forecast", cfdaList: [] },
    { id: "700002", number: "SYN-DUP-1", title: "Dup &amp; Co", agency: "Synthetic Agency", agencyCode: "SYN", openDate: "12/01/2026", closeDate: "02/01/2027", oppStatus: "posted", docType: "synopsis", cfdaList: [] },
  ];
  const fetchImpl = stubFetch((path, body) => {
    if (path === "/search2") return jsonRes({ errorcode: 0, data: { hitCount: 2, oppHits: hits } });
    return jsonRes({ errorcode: 0, data: { id: body.opportunityId, synopsis: { awardCeiling: "1000", synopsisDesc: "x", applicantTypes: [{ id: "21", description: "Individuals" }] } } });
  });
  const client = createClient({ fetchImpl, sleep: noSleep, minIntervalMs: 0 });
  const out = await discover({ client, query: {}, now: NOW, enrichDetails: true });
  assert.equal(out.outcome, "ok");
  assert.equal(out.results.length, 1);
  const r = out.results[0];
  assert.equal(r.external_id, "700002"); // posted wins over forecast
  assert.equal(r.title, "Dup & Co");
  assert.equal(r.award_ceiling, 1000);
  assert.equal(r.detail_fetched, true);
  assert.deepEqual(r.provenance.map((p) => p.external_id).sort(), ["700001", "700002"]);
  assert.deepEqual(r.source_links.map((l) => l.url).sort(), ["https://www.grants.gov/search-results-detail/700001", "https://www.grants.gov/search-results-detail/700002"]);
});
