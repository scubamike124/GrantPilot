# Grants.gov connector: handoff

Status 2026-12-22. Branch `claude/grants-gov-connector`. Read-only. Draft PR only.

## What this is
A zero-dependency, offline-tested module that searches the official, key-free Grants.gov
API (`POST https://api.grants.gov/v1/api/search2`, `POST .../fetchOpportunity`) and returns
records in the Master Blueprint 7.2.1 `GrantOpportunity` shape. It is a drop-in library, not a
website. It can only call those two paths (`ALLOWED_PATHS`), sends no credentials, and has no
code path that applies, submits or transmits user information.

## Where the running website's source is (NOT FOUND; release blocker)
The `scubamike124/GrantPilot` repo holds planning docs only (README + `docs/`, branches: `master` only,
no PRs). The v1.1 blueprint (2026-12-17) already says the working site at grantaipilot.com is a
separate, unrecovered source tree. amberai `src/lib/execution/deploy-targets.ts` records that the
Cloudflare Pages project `grantpilot-bil` deploys `scubamike124/GrantPilot` branch `main`; that
repo has no `main` branch and no app source, so the mapping is stale or wrong. No other repo
attached to this session contains GrantPilot app code. Nothing here replaces or overwrites the
working site. To integrate, someone with Cloudflare Pages access must identify the actual source
(Pages project -> Settings -> Build & deployments -> source repo / direct-upload artifact).

## Wiring it into the existing app (once source is located)
Replace the existing Grants.gov adapter's search call with `discover()`:
```js
import { createClient, discover } from "./connectors/grants-gov/src/index.mjs";
const out = await discover({
  client: createClient(),
  query: { keyword, statuses: ["posted"], eligibilities: ["12"], rows: 25 },
  filters: { closesWithinDays: 30, applicantType: "12" },
  enrichDetails: true, detailLimit: 10,
});
// out.outcome: ok | no_matches | upstream_unavailable | partial | error
```
Behaviours the existing site's v1.1 audit flagged, handled here: unknown amount is `null` not `0`
(site showed `$0`); expired items are `CLOSED` and `days_remaining` is `null`, never negative
(site showed negative days and "ready" on expired awards); unknown eligibility stays `unknown`;
upstream failure (`upstream_unavailable`) is distinct from `no_matches`.

## Verified (I ran it) vs unverified
Verified: `npm test` in this directory: 31 tests, 31 pass, 0 fail, offline (stubbed fetch,
synthetic fixtures). Covers dates/DST, amounts, HTML sanitising, normalisation, deadline and
status logic, dedupe, eligibility, pagination, bounded retries (max 3 attempts), 429/Retry-After,
timeout, error mapping, read-only path allow-list, filters, partial results. `bin/live-smoke.mjs`
was run and correctly reported `upstream_unavailable` because the sandbox proxy refuses
api.grants.gov (HTTP 403 `no rule or network setting allows this host`).

NOT verified: anything against the live Grants.gov API or grantaipilot.com. Fixtures are
synthetic and the request/response field names (`oppHits`, `closeDate` MM/DD/YYYY,
`oppStatuses` pipe-joined, `eligibilities`, `startRecordNum`, `data.synopsis.awardCeiling`,
`applicantTypes[{id}]`, applicant-type labels) were written from memory of the public API guide
(https://www.grants.gov/api/api-guide). The applicant-type label table and the 100-row cap are
assumptions. Closing time is assumed 23:59:59 America/New_York and flagged
`deadline_time_verified:false`; the real hour is in each NOFO.
First action when network is allowed: `node bin/live-smoke.mjs education 12` and compare.

## Simpler.Grants.gov
Not implemented. `https://api.simpler.grants.gov` needs an API key sent in a header (free
developer sign-up per its docs, unverified here), which means a new account and a credential.
Not authorised in this lane, so it is a recorded blocker, not code. The connector's
`dedupe()` already keys on provider + opportunity number so a second provider can be added.
`https://simpler.grants.gov/opportunity/{uuid}` links appear in the blueprint evidence only.

## Out of scope / never done
No applications submitted, no user data sent, no Grants.gov Workspace/S2S use (needs organisation
registration and certificate), no deployment, no credentials read.
