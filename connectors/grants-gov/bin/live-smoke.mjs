#!/usr/bin/env node
// Live smoke check against the public Grants.gov API (no key). Read-only.
// Usage: node bin/live-smoke.mjs "education" [applicantType]
// Run once from a network that can reach api.grants.gov to verify the response
// shape assumptions recorded in CLAUDE_HANDOFF.md. Prints counts only, not full records.
import { createClient, discover } from "../src/index.mjs";

const [keyword = "education", applicantType] = process.argv.slice(2);
const out = await discover({ client: createClient(), query: { keyword, statuses: ["posted"], rows: 25 }, filters: { applicantType }, enrichDetails: true, detailLimit: 3, maxPages: 1 });
console.log(JSON.stringify({ outcome: out.outcome, total_hits: out.total_hits, returned: out.results.length, filtered_out: out.filtered_out, errors: out.errors, sample: out.results.slice(0, 3).map((r) => ({ id: r.opportunity_id, title: r.title, deadline: r.deadline_date, status: r.status, award_ceiling: r.award_ceiling, applicant_types: r.applicant_types?.map((t) => t.code), url: r.source_url })) }, null, 2));
process.exitCode = out.outcome === "ok" || out.outcome === "no_matches" ? 0 : 2;
