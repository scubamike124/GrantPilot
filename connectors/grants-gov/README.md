# Grants.gov connector

Read-only search of official Grants.gov opportunities with deadline, status, eligibility,
dedupe and source-link handling. Zero dependencies (Node >= 20). See `CLAUDE_HANDOFF.md`.

    cd connectors/grants-gov && npm test            # offline, synthetic fixtures
    node bin/live-smoke.mjs education 12             # live check; needs network access to api.grants.gov

Public API: `createClient`, `discover`, `normalizeHit`, `statusAt`, `daysRemaining`, `isOpen`,
`dedupe`, `eligibilityFor` (see `src/index.mjs`).

## Response shapes

The shapes this connector relies on are checked against trimmed copies of real `search2` and
`fetchOpportunity` responses in `fixtures/live-shape/` (see `test/live-shape.test.mjs`).

- Titles, agency names and descriptions are returned as plain text: HTML entities are decoded and
  markup is removed. Render them as text, never as HTML.
- An award amount that is not published is `null`, never `0`.
- Posted opportunities carry `deadline_date` and `application_deadline`; `deadline_note` holds the
  funder's own wording about the deadline (for example "Proposals accepted anytime").
- Forecasts have no deadline. `estimated_deadline_date` and `estimated_post_date` are estimates
  and are never treated as a deadline.
- `fetchDetail` throws `GrantsGovError` with kind `not_found` for an id that does not exist.
