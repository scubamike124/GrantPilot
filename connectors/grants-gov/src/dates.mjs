// Date helpers. Grants.gov search hits carry dates as MM/DD/YYYY with no time zone;
// detail payloads use "Mon DD, YYYY 12:00:00 AM EST" (see parseDateParts).
// Federal closing times are Eastern; we treat a bare date as end of that day
// in America/New_York and flag the time as unverified (the exact hour lives in
// the opportunity package / NOFO, not in the search payload).

const ET = "America/New_York";
const etParts = new Intl.DateTimeFormat("en-US", {
  timeZone: ET,
  hourCycle: "h23",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

function validYmd(y, m, d) {
  if (!(y >= 1990 && y <= 2100 && m >= 1 && m <= 12 && d >= 1 && d <= 31)) return false;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };

/**
 * Parse the calendar date out of the formats Grants.gov really sends. Returns {y,m,d} or null. Never guesses.
 *   search2 hits:            "01/11/2027"
 *   fetchOpportunity:        "Jan 11, 2027 12:00:00 AM EST"  and  "2027-01-11-00-00-00" (the *Str twins)
 *   package dates / our own: "2027-01-11"
 * Only the date is taken: upstream sends midnight with an Eastern zone label, i.e. a date, not a closing time.
 */
export function parseDateParts(value) {
  if (typeof value !== "string") return null;
  const s = value.trim();
  let m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\D.*)?$/.exec(s);
  if (m) {
    const [mo, d, y] = [Number(m[1]), Number(m[2]), Number(m[3])];
    return validYmd(y, mo, d) ? { y, m: mo, d } : null;
  }
  m = /^(\d{4})-(\d{2})-(\d{2})(?:[T \-].*)?$/.exec(s);
  if (m) {
    const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
    return validYmd(y, mo, d) ? { y, m: mo, d } : null;
  }
  // Real month names only, short or in full ("Sept." included): "Marvelous 3, 2027" is not a date in March.
  m = /^(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\.? (\d{1,2}), (\d{4})(?:\D.*)?$/i.exec(s);
  if (m) {
    const [mo, d, y] = [MONTHS[m[1].slice(0, 3).toLowerCase()], Number(m[2]), Number(m[3])];
    return mo && validYmd(y, mo, d) ? { y, m: mo, d } : null;
  }
  return null;
}

export function toIsoDate(parts) {
  if (!parts) return null;
  const p = (n, w = 2) => String(n).padStart(w, "0");
  return `${p(parts.y, 4)}-${p(parts.m)}-${p(parts.d)}`;
}

/** The UTC instant of 23:59:59 America/New_York on the given calendar date (DST-aware). */
export function easternEndOfDay(parts) {
  if (!parts) return null;
  for (const offsetHours of [4, 5]) {
    // EDT = UTC-4, EST = UTC-5
    const t = Date.UTC(parts.y, parts.m - 1, parts.d, 23, 59, 59) + offsetHours * 3_600_000;
    const got = Object.fromEntries(etParts.formatToParts(new Date(t)).map((p) => [p.type, p.value]));
    if (
      Number(got.year) === parts.y &&
      Number(got.month) === parts.m &&
      Number(got.day) === parts.d &&
      got.hour === "23" &&
      got.minute === "59" &&
      got.second === "59"
    ) {
      return new Date(t);
    }
  }
  return null;
}
