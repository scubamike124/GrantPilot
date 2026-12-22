const RANK = { posted: 3, forecasted: 2, closed: 1, archived: 0 };

function key(r) {
  // Same funder opportunity number = same opportunity across forecast/posted versions.
  return r.source_native_id ? `${r.source_connector_id}|num|${r.source_native_id.toLowerCase()}` : r.opportunity_id;
}

/**
 * Collapse records that describe the same opportunity (same provider + canonical
 * number) into one, preferring posted over forecasted over closed, then the
 * record with detail, then the later posted date. Merges provenance so every
 * contributing source id/link is kept. Input order of first appearance is kept.
 */
export function dedupe(records) {
  const groups = new Map();
  for (const r of records) {
    if (!r) continue;
    const k = key(r);
    const g = groups.get(k);
    if (!g) groups.set(k, [r]);
    else g.push(r);
  }
  const out = [];
  for (const group of groups.values()) {
    const best = [...group].sort(
      (a, b) =>
        (RANK[b.source_status] ?? -1) - (RANK[a.source_status] ?? -1) ||
        Number(b.detail_fetched) - Number(a.detail_fetched) ||
        String(b.posted_date ?? "").localeCompare(String(a.posted_date ?? "")),
    )[0];
    const seen = new Set();
    const provenance = [];
    const links = [];
    for (const r of group) {
      for (const p of r.provenance) {
        const pk = `${p.source}:${p.external_id}`;
        if (!seen.has(pk)) { seen.add(pk); provenance.push(p); }
      }
      for (const l of r.source_links) if (!links.some((x) => x.url === l.url)) links.push(l);
    }
    out.push({ ...best, provenance, source_links: links });
  }
  return out;
}
