# Grants.gov connector

Read-only search of official Grants.gov opportunities with deadline, status, eligibility,
dedupe and source-link handling. Zero dependencies (Node >= 20). See `CLAUDE_HANDOFF.md`.

    cd connectors/grants-gov && npm test            # offline, synthetic fixtures
    node bin/live-smoke.mjs education 12             # live check; needs network access to api.grants.gov

Public API: `createClient`, `discover`, `normalizeHit`, `statusAt`, `daysRemaining`, `isOpen`,
`dedupe`, `eligibilityFor` (see `src/index.mjs`).
