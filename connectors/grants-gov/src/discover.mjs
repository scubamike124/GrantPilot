import { normalizeHit, statusAt, daysRemaining, isOpen } from "./normalize.mjs";
import { dedupe } from "./dedupe.mjs";
import { eligibilityFor } from "./eligibility.mjs";
import { GrantsGovError } from "./client.mjs";

/**
 * Search + normalize + filter. Returns an explicit outcome so the UI can tell
 * "upstream unavailable" from "no matches":
 *   outcome: 'ok' | 'no_matches' | 'upstream_unavailable' | 'partial'
 *
 * query:   { keyword, eligibilities[], agencies[], fundingCategories[], statuses[], rows }
 * filters: { includeClosed=false, closesWithinDays, closesAfter(ISO date), includeUnknownDeadline=true,
 *            applicantType (e.g. '12'), eligibleOnly=false }
 * Read-only. Nothing here submits an application or sends user data anywhere.
 */
export async function discover({ client, query = {}, filters = {}, now = new Date(), enrichDetails = false, detailLimit = 10, maxPages = 4, maxRecords = 200 }) {
  const result = { outcome: "ok", results: [], total_hits: 0, truncated: false, filtered_out: { closed: 0, ineligible: 0, outside_window: 0, unknown_deadline: 0 }, errors: [], retrieved_at: now.toISOString() };

  let page;
  try {
    page = await client.searchAll(query, { maxPages, maxRecords });
  } catch (e) {
    const err = e instanceof GrantsGovError ? e : new GrantsGovError("upstream_unavailable", String(e?.message ?? e));
    result.outcome = err.kind === "upstream_unavailable" || err.kind === "rate_limited" ? "upstream_unavailable" : "error";
    result.errors.push({ stage: "search", kind: err.kind, message: err.message });
    return result;
  }
  result.total_hits = page.hitCount;
  result.truncated = page.truncated;

  let records = dedupe(page.hits.map((h) => normalizeHit(h, null, now)).filter(Boolean));

  if (enrichDetails) {
    const targets = records.filter((r) => isOpen(r, now) || r.source_status === "forecasted").slice(0, detailLimit);
    for (const r of targets) {
      try {
        const detail = await client.fetchDetail(r.external_id);
        const idx = records.findIndex((x) => x.opportunity_id === r.opportunity_id);
        const prov = records[idx].provenance;
        const merged = normalizeHit({ id: r.external_id, number: r.source_native_id, title: r.title, agency: r.funder_name, agencyCode: r.funder_code, openDate: r.posted_date, closeDate: r.deadline_date, oppStatus: r.source_status, docType: r.document_type, cfdaList: r.aln_list }, detail, now);
        records[idx] = { ...merged, provenance: prov };
      } catch (e) {
        result.errors.push({ stage: "detail", external_id: r.external_id, kind: e?.kind ?? "upstream_unavailable", message: String(e?.message ?? e) });
        result.outcome = "partial";
      }
    }
  }

  const out = [];
  const lower = filters.closesAfter ? Date.parse(`${filters.closesAfter}T00:00:00Z`) : null;
  for (const r of records) {
    const status = statusAt(r, now);
    if (!filters.includeClosed && (status === "CLOSED" || status === "ARCHIVED")) { result.filtered_out.closed++; continue; }
    const left = daysRemaining(r, now);
    if (!r.application_deadline) {
      if (filters.includeUnknownDeadline === false) { result.filtered_out.unknown_deadline++; continue; }
    } else {
      if (filters.closesWithinDays != null && (left === null || left > filters.closesWithinDays)) { result.filtered_out.outside_window++; continue; }
      if (lower !== null && Date.parse(r.application_deadline) < lower) { result.filtered_out.outside_window++; continue; }
    }
    const eligibility = filters.applicantType ? eligibilityFor(r.applicant_types, filters.applicantType) : "unknown";
    if (eligibility === "ineligible" || (filters.eligibleOnly && eligibility !== "eligible")) { result.filtered_out.ineligible++; continue; }
    out.push({ ...r, status, days_remaining: left, open_for_applications: status === "ACTIVE" || status === "CLOSING_SOON", eligibility_match: eligibility });
  }

  // Soonest deadline first; unknown deadlines last; stable by title.
  out.sort((a, b) => {
    const da = a.application_deadline ? Date.parse(a.application_deadline) : Infinity;
    const db = b.application_deadline ? Date.parse(b.application_deadline) : Infinity;
    return da === db ? String(a.title).localeCompare(String(b.title)) : da < db ? -1 : 1;
  });
  result.results = out;
  if (out.length === 0 && result.outcome === "ok") result.outcome = "no_matches";
  return result;
}
