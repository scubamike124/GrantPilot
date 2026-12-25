// Upstream text is untrusted data. Strip markup; never interpret it as instructions.
// Everything returned from here is PLAIN TEXT: render it as text, never as HTML.

// Named entities seen in live Grants.gov titles and descriptions, plus the common
// Latin-1/punctuation set. Unknown names are left exactly as they came (never guessed).
const NAMED = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  ndash: "\u2013", mdash: "\u2014", lsquo: "\u2018", rsquo: "\u2019", sbquo: "\u201A",
  ldquo: "\u201C", rdquo: "\u201D", bdquo: "\u201E", hellip: "\u2026", bull: "\u2022",
  middot: "\u00B7", copy: "\u00A9", reg: "\u00AE", trade: "\u2122", deg: "\u00B0",
  sect: "\u00A7", para: "\u00B6", laquo: "\u00AB", raquo: "\u00BB", times: "\u00D7",
  divide: "\u00F7", plusmn: "\u00B1", frac12: "\u00BD", frac14: "\u00BC", frac34: "\u00BE",
  cent: "\u00A2", pound: "\u00A3", euro: "\u20AC", yen: "\u00A5", micro: "\u00B5",
  le: "\u2264", ge: "\u2265", ne: "\u2260", prime: "\u2032", Prime: "\u2033",
  eacute: "\u00E9", Eacute: "\u00C9", egrave: "\u00E8", aacute: "\u00E1", iacute: "\u00ED",
  oacute: "\u00F3", uacute: "\u00FA", ntilde: "\u00F1", Ntilde: "\u00D1", uuml: "\u00FC",
  ouml: "\u00F6", auml: "\u00E4", ccedil: "\u00E7", zwsp: "", zwnj: "", zwj: "", shy: "",
};

// Zero-width and soft-hyphen characters: invisible, but they break search and de-duplication.
const INVISIBLE = /[\u200B-\u200D\u2060\uFEFF\u00AD]/g;

// The most of one field that is looked at. The tag patterns rescan to the end of the text for every
// unclosed "<script", "<!--" or "<a", so their time grows with the square of the length.
const MAX_INPUT_LENGTH = 200_000;

function codePoint(n) {
  // Reject NUL, control characters (tab/newline/CR excepted), surrogates, non-characters and
  // out-of-range values instead of emitting junk.
  if (!Number.isInteger(n) || n <= 0 || n > 0x10ffff || (n >= 0xd800 && n <= 0xdfff) || (n & 0xfffe) === 0xfffe) return null;
  if ((n < 0x20 && n !== 0x09 && n !== 0x0a && n !== 0x0d) || (n >= 0x7f && n <= 0x9f)) return null;
  return String.fromCodePoint(n);
}

/** Decode HTML character references once. Unknown or invalid references are left untouched. */
export function decodeEntities(input) {
  if (typeof input !== "string") return input;
  return input.replace(/&(#[xX][0-9a-fA-F]{1,6}|#[0-9]{1,7}|[a-zA-Z][a-zA-Z0-9]{1,15});/g, (m, body) => {
    if (body[0] === "#") {
      const hex = body[1] === "x" || body[1] === "X";
      return codePoint(hex ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10)) ?? m;
    }
    return Object.hasOwn(NAMED, body) ? NAMED[body] : m;
  });
}

function stripTags(input) {
  return input
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li|h[1-6])>/gi, "\n")
    .replace(/<\/?[a-zA-Z][^>]*>/g, " ")
    .replace(/<!--[\s\S]*?-->/g, " ");
}

/** Multi-line plain text from an HTML fragment (descriptions, eligibility notes). */
export function stripHtml(input, maxLen = 20_000) {
  if (typeof input !== "string") return null;
  // Strip, decode once, strip again: markup that arrives entity-encoded
  // ("&lt;script&gt;") must not come back as a tag after decoding. Invisible characters go
  // before the second strip: "<" + zero-width space + "img ...>" is a tag once the space is gone.
  const text = stripTags(decodeEntities(stripTags(input.slice(0, MAX_INPUT_LENGTH))).replace(INVISIBLE, ""))
    .replace(/\r\n?/g, "\n")
    .replace(/\u00A0/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/ ?\n ?/g, "\n")
    .replace(/\n{2,}/g, "\n")
    .trim();
  return text ? text.slice(0, maxLen) : null;
}

/** Single-line plain text (titles, agency names, short notes). */
export function cleanText(input, maxLen = 1_000) {
  const text = stripHtml(input, maxLen * 4);
  if (text === null) return null;
  const line = text.replace(/\s+/g, " ").trim();
  return line ? line.slice(0, maxLen) : null;
}

/**
 * Award amounts. Unknown stays null; it is NEVER coerced to 0.
 * Grants.gov uses "", "none", "N/A" and sometimes "0" when no figure is published.
 */
export function parseAmount(value) {
  if (value === null || value === undefined) return null;
  if (typeof value === "number") return Number.isFinite(value) && value > 0 ? value : null;
  if (typeof value !== "string") return null;
  const cleaned = value.replace(/[$,\s]/g, "");
  if (!/^\d+(\.\d+)?$/.test(cleaned)) return null;
  const n = Number(cleaned);
  return n > 0 ? n : null;
}
