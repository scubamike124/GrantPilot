# Live-shape fixtures

Captured from the public, key-free Grants.gov API (`search2`, `fetchOpportunity`) on
2026-12-25, then trimmed to the fields the connector reads. Agency contact names, phone
numbers and e-mail addresses, the response `token`, attachment lists and revision history
were removed; long descriptions are cut short. Nothing here is customer data.

| File | What it shows |
|---|---|
| `search-posted.json` | Real `oppHits` (titles with `&amp;`, `&ndash;`, `&rsquo;`, `&#8203;`; a 2076 "accepted anytime" close date; hits with no close date) and the 17-entry `eligibilities` facet |
| `search-forecast.json` | Forecast hits: `closeDate` is always empty in the search payload |
| `detail-synopsis.json` | Posted detail: dates as `Jan 11, 2027 12:00:00 AM EST` plus `...Str` twins, amounts as strings |
| `detail-anytime.json` | `awardCeiling: "none"`, close date in 2076, `responseDateDesc: "Proposals accepted anytime"` |
| `detail-floor-none.json` | `awardFloor: "none"` beside a real ceiling |
| `detail-forecast.json` | Forecast detail: `forecastDesc`, `estApplicationResponseDate`, `estSynopsisPostingDate` |
| `detail-missing.json` | What the API answers for an id that does not exist: HTTP 200, `errorcode` 0, no `id`, an `errorMessages` entry |
| `search-empty.json` | A search with no hits |

Refresh by repeating the same read-only calls (`bin/live-smoke.mjs` shows how the client is used).
