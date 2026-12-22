// Grants.gov applicant-type codes (search2 `eligibilities` filter and the
// `applicantTypes` array of fetchOpportunity). Labels are for display only and
// were written from the public API guide from memory: UNVERIFIED against the live
// API in this build (network to api.grants.gov was blocked). Matching is done on
// the code, and the label from the live detail payload wins when present.

export const APPLICANT_TYPE_LABELS = Object.freeze({
  "00": "State governments",
  "01": "County governments",
  "02": "City or township governments",
  "04": "Special district governments",
  "05": "Independent school districts",
  "06": "Public and State controlled institutions of higher education",
  "07": "Native American tribal governments (Federally recognized)",
  "08": "Public housing authorities/Indian housing authorities",
  "11": "Native American tribal organizations (other than Federally recognized tribal governments)",
  "12": "Nonprofits having a 501(c)(3) status with the IRS, other than institutions of higher education",
  "13": "Nonprofits that do not have a 501(c)(3) status with the IRS, other than institutions of higher education",
  "20": "Private institutions of higher education",
  "21": "Individuals",
  "22": "For-profit organizations other than small businesses",
  "23": "Small businesses",
  "25": "Others (see text field entitled \"Additional Information on Eligibility\" for clarification)",
  "99": "Unrestricted (i.e., open to any type of entity above), subject to any clarification in text field entitled \"Additional Information on Eligibility\"",
});

/** Codes that never settle eligibility on their own: the free-text still has to be read. */
const NEEDS_TEXT = new Set(["25", "99"]);

export function normalizeApplicantTypes(raw) {
  if (!Array.isArray(raw)) return null;
  const out = [];
  for (const item of raw) {
    const code = String(item?.id ?? item?.code ?? "").padStart(2, "0");
    if (!/^\d{2}$/.test(code)) continue;
    out.push({ code, label: String(item?.description ?? item?.label ?? APPLICANT_TYPE_LABELS[code] ?? code) });
  }
  return out.length ? out : null;
}

/**
 * Is an applicant of `applicantType` eligible?  Returns 'eligible' | 'ineligible' | 'unknown'.
 * Unknown is never promoted to eligible: missing detail, "Others" (25) and the
 * unrestricted-with-caveats code (99) all return 'unknown' unless the exact code is listed.
 */
export function eligibilityFor(applicantTypes, applicantType) {
  if (!applicantType) return "unknown";
  if (!Array.isArray(applicantTypes) || applicantTypes.length === 0) return "unknown";
  const codes = applicantTypes.map((t) => t.code);
  if (codes.includes(applicantType)) return NEEDS_TEXT.has(applicantType) ? "unknown" : "eligible";
  if (codes.some((c) => NEEDS_TEXT.has(c))) return "unknown";
  return "ineligible";
}
