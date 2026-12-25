# Fixtures

SYNTHETIC. These payloads were written by hand to follow the documented shape of
the public Grants.gov `search2` and `fetchOpportunity` responses. They were NOT
captured from the live API (api.grants.gov was unreachable from the build
sandbox), so passing tests prove the connector's logic, not that the live
payload matches. Run `node bin/live-smoke.mjs` from an allowed network to check
the live shape. Opportunity numbers/ids are fake ("SYN-..."); titles are invented.

The `live-shape/` folder holds trimmed copies of real API responses (no contact details); see its
README. `test/live-shape.test.mjs` runs against those.
