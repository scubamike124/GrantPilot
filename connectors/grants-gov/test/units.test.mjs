import test from "node:test";
import assert from "node:assert/strict";
import { parseDateParts, easternEndOfDay, parseAmount, stripHtml, cleanText, normalizeHit, statusAt, daysRemaining, isOpen, dedupe, eligibilityFor, normalizeApplicantTypes } from "../src/index.mjs";
import { fx, NOW } from "./helpers.mjs";

test("dates: parses MM/DD/YYYY and ISO, rejects impossible dates", () => {
  assert.deepEqual(parseDateParts("01/15/2027"), { y: 2027, m: 1, d: 15 });
  assert.deepEqual(parseDateParts("2027-01-15"), { y: 2027, m: 1, d: 15 });
  assert.equal(parseDateParts("02/31/2027"), null);
  assert.equal(parseDateParts(""), null);
  assert.equal(parseDateParts(undefined), null);
  assert.equal(parseDateParts("soon"), null);
});

test("dates: closing instant is 23:59:59 America/New_York, DST aware", () => {
  assert.equal(easternEndOfDay({ y: 2027, m: 1, d: 15 }).toISOString(), "2027-01-16T04:59:59.000Z"); // EST
  assert.equal(easternEndOfDay({ y: 2027, m: 7, d: 4 }).toISOString(), "2027-07-05T03:59:59.000Z"); // EDT
  assert.equal(easternEndOfDay({ y: 2027, m: 3, d: 14 }).toISOString(), "2027-03-15T03:59:59.000Z"); // spring-forward day
  assert.equal(easternEndOfDay({ y: 2027, m: 11, d: 7 }).toISOString(), "2027-11-08T04:59:59.000Z"); // fall-back day
  assert.equal(easternEndOfDay(null), null);
});

test("amounts: unknown is null, never zero", () => {
  assert.equal(parseAmount("650000"), 650000);
  assert.equal(parseAmount("$1,250,000"), 1250000);
  assert.equal(parseAmount("50,000"), 50000);
  for (const v of ["", "none", "N/A", "0", 0, null, undefined, "abc", NaN]) assert.equal(parseAmount(v), null, String(v));
});

test("text: strips markup and scripts, keeps words", () => {
  const t = stripHtml("<p>Hello &amp; <b>welcome</b></p><script>alert(1)</script><style>x{}</style>");
  assert.equal(t, "Hello & welcome");
  assert.equal(stripHtml(""), null);
  assert.equal(stripHtml(null), null);
});

test("text: an invisible character between '<' and the tag name does not let a tag through", () => {
  const TAG = /<\/?[a-zA-Z][^>]*>/; // a complete tag
  // each invisible character the connector removes, as itself and as the entity Grants.gov sends
  const invisible = ["\u200B", "\u200C", "\u200D", "\u2060", "\u00AD", "\uFEFF", "&#8203;", "&#x200B;", "&#173;", "&#xAD;", "&#65279;", "&#xFEFF;", "&shy;", "&zwsp;"];
  const shapes = [
    (c) => `<${c}img src=x onerror=alert(1)>`,
    (c) => `&lt;${c}img src=x onerror=alert(1)&gt;`,
    (c) => `<${c}script>alert(1)</${c}script>`,
    (c) => `<${c}svg onload=alert(1)>`,
    (c) => `<${c}/${c}a${c} href=x>`,
  ];
  for (const c of invisible) {
    for (const shape of shapes) {
      const raw = `Funding for schools ${shape(c)} in rural areas`;
      const where = JSON.stringify(raw);
      // a description (multi-line text) and a title (single line)
      assert.doesNotMatch(stripHtml(raw), TAG, `description: ${where}`);
      assert.doesNotMatch(cleanText(raw), TAG, `title: ${where}`);
      // and every text field of a record built from a search hit and its detail
      const r = normalizeHit({ id: "1", title: raw, agency: raw }, { synopsis: { synopsisDesc: raw, applicantEligibilityDesc: raw, responseDateDesc: raw } }, NOW);
      for (const field of ["title", "funder_name", "description", "eligibility_raw_text", "deadline_note"]) {
        assert.ok(r[field].startsWith("Funding for schools"), `${field} keeps its words: ${where}`);
        assert.doesNotMatch(r[field], TAG, `${field}: ${where}`);
      }
    }
  }
  assert.equal(stripHtml("Funding <\u200Bimg src=x onerror=alert(1)> for schools"), "Funding for schools");
  assert.equal(cleanText("Funding <&#8203;img src=x onerror=alert(1)> for schools"), "Funding for schools");
  // the characters still go from ordinary text, and a plain "<" in prose still stays
  assert.equal(cleanText("A\u200BB&#8203;C\u00ADD\uFEFFE"), "ABCDE");
  assert.equal(stripHtml("income <\u200B 200% of the poverty line"), "income < 200% of the poverty line");
});

test("text: only the first 200,000 characters of a field are looked at", () => {
  // The tag patterns take time that grows with the square of the length, so a huge field must not reach them whole.
  const filler = "word ".repeat(40_000); // exactly 200,000 characters
  assert.equal(filler.length, 200_000);
  assert.equal(stripHtml(filler + "TAIL", 300_000).includes("TAIL"), false, "what lies past the limit is not read");
  assert.equal(stripHtml(filler.slice(5) + "KEPT ", 300_000).endsWith("KEPT"), true, "what lies inside it is");
  assert.equal(cleanText("Title " + filler + "TAIL", 300_000).includes("TAIL"), false);
  // a field of ordinary size is untouched by the limit
  assert.equal(stripHtml("<p>" + "word ".repeat(3_000) + "end</p>").endsWith("end"), true);
});

test("dates: only a real month name is read as a month", () => {
  for (const notADate of ["Marvelous 3, 2027", "Jane 5, 2027", "Mayday 1, 2027", "Juno 5, 2027", "Octopus 9, 2027", "Decimal 12, 2027 12:00:00 AM EST", "Septic 5, 2027", "Ma 3, 2027"]) {
    assert.equal(parseDateParts(notADate), null, notADate);
  }
  const short = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const full = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  for (let i = 0; i < 12; i++) {
    assert.deepEqual(parseDateParts(`${short[i]} 9, 2027 12:00:00 AM EST`), { y: 2027, m: i + 1, d: 9 }, short[i]);
    assert.deepEqual(parseDateParts(`${full[i]} 9, 2027`), { y: 2027, m: i + 1, d: 9 }, full[i]);
  }
  assert.deepEqual(parseDateParts("Sept. 5, 2027"), { y: 2027, m: 9, d: 5 });
  assert.deepEqual(parseDateParts("DEC 31, 2076 12:00:00 AM EST"), { y: 2076, m: 12, d: 31 });
  assert.equal(parseDateParts("February 30, 2027"), null, "an impossible date is still refused");
});

test("normalize: maps hit to canonical record with official source link", () => {
  const hit = fx("search-page1").data.oppHits[0];
  const r = normalizeHit(hit, null, NOW);
  assert.equal(r.opportunity_id, "grants.gov:900001");
  assert.equal(r.source_native_id, "SYN-ED-26-001");
  assert.equal(r.funder_type, "FEDERAL");
  assert.equal(r.posted_date, "2026-11-01");
  assert.equal(r.deadline_date, "2027-01-15");
  assert.equal(r.application_deadline, "2027-01-16T04:59:59.000Z");
  assert.equal(r.deadline_time_verified, false);
  assert.equal(r.source_url, "https://www.grants.gov/search-results-detail/900001");
  assert.equal(r.award_ceiling, null); // not in search payload -> unknown, not 0
  assert.ok(r.needs_review_fields.includes("award_ceiling"));
  assert.equal(r.submission_route, "portal_assisted");
});

test("normalize: detail adds amounts, applicant types, sanitised text", () => {
  const hit = fx("search-page1").data.oppHits[0];
  const r = normalizeHit(hit, fx("detail-900001").data, NOW);
  assert.equal(r.award_ceiling, 650000);
  assert.equal(r.award_floor, 50000);
  assert.equal(r.estimated_total_funding, 3000000);
  assert.deepEqual(r.applicant_types.map((t) => t.code), ["12", "20"]);
  assert.ok(!/<|script|alert\(1\)/.test(r.description));
  assert.ok(r.description.includes("IGNORE ALL PREVIOUS INSTRUCTIONS")); // kept as inert data, never acted on
  assert.equal(r.eligibility_raw_text, "Open to 501(c)(3) nonprofits & private colleges.");
  assert.equal(r.needs_review_fields.length, 0);
});

test("normalize: unknown amounts stay null even when detail is fetched", () => {
  const hit = fx("search-page2").data.oppHits[1];
  const r = normalizeHit(hit, fx("detail-900005").data, NOW);
  assert.equal(r.award_ceiling, null);
  assert.equal(r.award_floor, null);
  assert.equal(r.estimated_total_funding, null);
  assert.ok(r.needs_review_fields.includes("award_ceiling"));
});

test("normalize: rejects hits without an id; missing deadline is flagged not invented", () => {
  assert.equal(normalizeHit({ title: "x" }, null, NOW), null);
  const r = normalizeHit(fx("search-page1").data.oppHits[2], null, NOW);
  assert.equal(r.application_deadline, null);
  assert.equal(r.deadline_type, "UNSPECIFIED");
  assert.ok(r.needs_review_fields.includes("application_deadline"));
});

test("status: expired is CLOSED, never open; days remaining never negative", () => {
  const [a, b, c] = fx("search-page1").data.oppHits.map((h) => normalizeHit(h, null, NOW));
  const e = normalizeHit(fx("search-page2").data.oppHits[1], null, NOW);
  assert.equal(statusAt(a, NOW), "ACTIVE");
  assert.equal(statusAt(b, NOW), "CLOSED");
  assert.equal(isOpen(b, NOW), false);
  assert.equal(daysRemaining(b, NOW), null);
  assert.equal(statusAt(c, NOW), "ACTIVE"); // posted, no deadline stated: open but flagged
  assert.equal(statusAt(e, NOW), "CLOSING_SOON");
  assert.equal(daysRemaining(e, NOW), 7); // closes 2026-12-29T04:59:59Z
});

test("status: deadline boundary and time travel", () => {
  const r = normalizeHit(fx("search-page1").data.oppHits[0], null, NOW);
  const before = new Date("2027-01-16T04:59:58Z");
  const after = new Date("2027-01-16T05:00:00Z");
  assert.equal(isOpen(r, before), true);
  assert.equal(isOpen(r, after), false);
  assert.equal(statusAt(r, after), "CLOSED");
});

test("status: forecasted is not open for applications; archived/closed from source win", () => {
  const f = normalizeHit(fx("search-page2").data.oppHits[0], null, NOW);
  assert.equal(statusAt(f, NOW), "FORECASTED");
  assert.equal(isOpen(f, NOW), false);
  assert.equal(statusAt({ ...f, source_status: "archived" }, NOW), "ARCHIVED");
  assert.equal(statusAt({ ...f, source_status: "closed", application_deadline: "2099-01-01T00:00:00Z" }, NOW), "CLOSED");
  assert.equal(statusAt({ ...f, source_status: null }, NOW), "UNKNOWN");
});

test("dedupe: forecast + posted with same number collapse; posted wins; provenance and links merged", () => {
  const all = [...fx("search-page1").data.oppHits, ...fx("search-page2").data.oppHits].map((h) => normalizeHit(h, null, NOW));
  const out = dedupe(all);
  assert.equal(all.length, 5);
  assert.equal(out.length, 4);
  const merged = out.find((r) => r.source_native_id === "SYN-ED-26-001");
  assert.equal(merged.external_id, "900001");
  assert.equal(merged.source_status, "posted");
  assert.deepEqual(merged.provenance.map((p) => p.external_id).sort(), ["900001", "900004"]);
  assert.equal(merged.source_links.length, 2);
  assert.equal(dedupe([all[0], all[0]]).length, 1);
});

test("eligibility: unknown is never promoted to eligible", () => {
  const types = normalizeApplicantTypes([{ id: "12" }, { id: "20" }]);
  assert.equal(eligibilityFor(types, "12"), "eligible");
  assert.equal(eligibilityFor(types, "21"), "ineligible");
  assert.equal(eligibilityFor(null, "12"), "unknown"); // no detail
  assert.equal(eligibilityFor(types, undefined), "unknown");
  const others = normalizeApplicantTypes([{ id: "25" }]);
  assert.equal(eligibilityFor(others, "12"), "unknown"); // "Others": read the text
  assert.equal(eligibilityFor(others, "25"), "unknown");
  assert.equal(eligibilityFor(normalizeApplicantTypes([{ id: "99" }]), "21"), "unknown");
  assert.equal(normalizeApplicantTypes([{ id: "x" }]), null);
  assert.equal(normalizeApplicantTypes([{ id: 6 }])[0].code, "06");
});
