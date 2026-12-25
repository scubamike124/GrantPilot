import { parseDateParts, toIsoDate, easternEndOfDay } from "./dates.mjs";
import { stripHtml, cleanText, parseAmount } from "./text.mjs";
import { normalizeApplicantTypes } from "./eligibility.mjs";

export const PROVIDER = "grants.gov";
const DAY_MS = 86_400_000;

/** Official, human-facing links for an opportunity. Built from the id only; never guessed from text. */
export function sourceLinks(externalId) {
  const id = encodeURIComponent(String(externalId));
  return [{ label: "Grants.gov listing", url: `https://www.grants.gov/search-results-detail/${id}` }];
}

/**
 * Map one search2 `oppHits[]` item (optionally merged with a fetchOpportunity
 * `data` object) onto the canonical GrantOpportunity subset from Master
 * Blueprint 7.2.1. Anything not present stays null and is listed in
 * `needs_review_fields`; nothing is invented.
 */
export function normalizeHit(hit, detail = null, retrievedAt = new Date()) {
  const externalId = String(hit?.id ?? "").trim();
  if (!externalId) return null;

  // A posted opportunity has `synopsis`; a forecasted one has `forecast` with its own field names.
  const synopsis = detail?.synopsis ?? null;
  const forecast = synopsis ? null : (detail?.forecast ?? null);
  const syn = synopsis ?? forecast;
  const firstDate = (...values) => values.map(parseDateParts).find(Boolean) ?? null;
  // A forecast only has ESTIMATED dates. They are reported as estimates and never become a deadline.
  const closeParts = firstDate(hit.closeDate, synopsis?.responseDate, synopsis?.responseDateStr);
  const openParts = firstDate(hit.openDate, syn?.postingDate, syn?.postingDateStr);
  const deadline = easternEndOfDay(closeParts);
  const applicantTypes = normalizeApplicantTypes(syn?.applicantTypes);

  const record = {
    opportunity_id: `${PROVIDER}:${externalId}`,
    source_connector_id: PROVIDER,
    source_native_id: hit.number ? String(hit.number) : null,
    external_id: externalId,
    title: cleanText(hit.title == null ? null : String(hit.title)),
    funder_name: cleanText(hit.agency ?? hit.agencyName ?? null),
    funder_code: hit.agencyCode ?? null,
    funder_type: "FEDERAL",
    description: syn ? stripHtml(syn.synopsisDesc ?? syn.forecastDesc) : null,
    eligibility_raw_text: syn ? stripHtml(syn.applicantEligibilityDesc) : null,
    applicant_types: applicantTypes,
    award_floor: syn ? parseAmount(syn.awardFloor) : null,
    award_ceiling: syn ? parseAmount(syn.awardCeiling) : null,
    estimated_total_funding: syn ? parseAmount(syn.estimatedFunding) : null,
    posted_date: toIsoDate(openParts),
    deadline_date: toIsoDate(closeParts),
    // 23:59:59 ET on the closing date. The real closing hour is in the NOFO.
    application_deadline: deadline ? deadline.toISOString() : null,
    deadline_time_verified: false,
    deadline_type: closeParts ? "FIXED" : "UNSPECIFIED",
    // The funder's own words about the deadline, e.g. "Proposals accepted anytime" on the
    // far-future (2076) close dates, or the closing hour. Plain text; null when not given.
    deadline_note: cleanText(synopsis?.responseDateDesc ?? forecast?.estApplicationResponseDateDesc ?? null),
    estimated_deadline_date: forecast ? toIsoDate(firstDate(forecast.estApplicationResponseDate, forecast.estApplicationResponseDateStr)) : null,
    estimated_post_date: forecast ? toIsoDate(firstDate(forecast.estSynopsisPostingDate, forecast.estSynopsisPostingDateStr)) : null,
    source_status: String(hit.oppStatus ?? "").toLowerCase() || null,
    document_type: hit.docType ?? null,
    aln_list: Array.isArray(hit.cfdaList) ? hit.cfdaList.map(String) : [],
    submission_route: "portal_assisted", // Grants.gov applications go through Grants.gov Workspace
    source_url: sourceLinks(externalId)[0].url,
    source_links: sourceLinks(externalId),
    application_url: sourceLinks(externalId)[0].url,
    detail_fetched: Boolean(syn),
    retrieved_at: retrievedAt.toISOString(),
    provenance: [{ source: PROVIDER, external_id: externalId, source_status: hit.oppStatus ?? null }],
  };

  const review = [];
  if (!record.title) review.push("title");
  if (!record.application_deadline) review.push("application_deadline");
  if (!record.detail_fetched) review.push("award_ceiling", "award_floor", "applicant_types");
  else {
    if (record.award_ceiling === null) review.push("award_ceiling");
    if (record.award_floor === null) review.push("award_floor");
    if (!record.applicant_types) review.push("applicant_types");
  }
  record.needs_review_fields = review;
  return record;
}

/**
 * Status at a point in time. Computed on read, never stored, so a cached record
 * can never keep showing an expired award as open.
 *   FORECASTED | ACTIVE | CLOSING_SOON | CLOSED | ARCHIVED | UNKNOWN
 */
export function statusAt(record, now = new Date(), closingSoonDays = 7) {
  const src = record.source_status;
  if (src === "archived") return "ARCHIVED";
  if (src === "closed") return "CLOSED";
  if (record.application_deadline && now.getTime() > Date.parse(record.application_deadline)) return "CLOSED";
  if (src === "forecasted") return "FORECASTED";
  if (src !== "posted") return "UNKNOWN";
  const left = daysRemaining(record, now);
  return left !== null && left <= closingSoonDays ? "CLOSING_SOON" : "ACTIVE";
}

/** Whole days until the deadline (rounded up); null when there is no deadline or it has passed. Never negative. */
export function daysRemaining(record, now = new Date()) {
  if (!record.application_deadline) return null;
  const ms = Date.parse(record.application_deadline) - now.getTime();
  return ms < 0 ? null : Math.ceil(ms / DAY_MS);
}

/** An opportunity may be shown as open for applying only when the source says posted AND the deadline has not passed. */
export function isOpen(record, now = new Date()) {
  const s = statusAt(record, now);
  return s === "ACTIVE" || s === "CLOSING_SOON";
}
