// Date helpers. Grants.gov returns dates as MM/DD/YYYY with no time zone.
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

/** Parse MM/DD/YYYY (primary) or YYYY-MM-DD. Returns {y,m,d} or null. Never guesses. */
export function parseDateParts(value) {
  if (typeof value !== "string") return null;
  const s = value.trim();
  let m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\D.*)?$/.exec(s);
  if (m) {
    const [mo, d, y] = [Number(m[1]), Number(m[2]), Number(m[3])];
    return validYmd(y, mo, d) ? { y, m: mo, d } : null;
  }
  m = /^(\d{4})-(\d{2})-(\d{2})(?:[T ].*)?$/.exec(s);
  if (m) {
    const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
    return validYmd(y, mo, d) ? { y, m: mo, d } : null;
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
