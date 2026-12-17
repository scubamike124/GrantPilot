# GrantPilot v1.1 — Simplicity & Real Application Delivery Blueprint

**Date:** 17 December 2026  
**Status:** Owner-directed implementation blueprint, saved for later execution; not implemented or approved for production deployment.  
**Canonical predecessor:** [Locked v1.0 master blueprint](GRANTPILOT_MASTER_BLUEPRINT.md). This amendment preserves the original design, with v1.1 taking precedence only for the customer journey and delivery requirements specified here.

## 1. Product promise and scope

**One application. Apply to many verified scholarships and grants.**

A customer fills out a reusable application once, searches for eligible opportunities, and clicks Apply on each selected award. GrantPilot maps the saved answers into the provider's accepted initial application format, validates it and submits it through an authorized channel. The provider then contacts the applicant directly for any interviews, additional documents, signatures, award decisions or other follow-up. GrantPilot is an initial-application service, not a scholarship administrator, nor a guarantee of an award.

Do not rebuild the website, change branding or invent an additional app. Preserve the product's existing functions, accounts, documents and investments. Target a simple mobile-first website, especially iPhone Safari. Federal grants, private scholarships, school awards and business/nonprofit grants have different eligibility and application processes; never imply they are interchangeable.

### Non-goals
- No indiscriminate mass applications, unsolicited email to general contact addresses, or sending applications without the applicant's clear consent.
- No downstream award processing, appeals, financial aid verification, or signing legal certifications for a customer.
- No requirement to integrate every provider before launch. One-click Apply is available only for verified supported routes; everything else is explicitly assisted or unsupported.
- No additional spending, new infrastructure, changes to production or live application sending without separate approval. This blueprint itself authorizes documentation only.

## 2. Evidence and current state

Read-only inspection of https://grantaipilot.com/ on 17 December 2026:
- Homepage currently uses cream and green branding, a global search, Amber assistant, nine navigation items, and a Grant Profile → Matches → Applications workflow.
- /applications contains a reusable master form, a bulk preparation flow (up to 20 sample grants), applicant information, goals/achievements, requested funding, financial need and supporting-document checklist.
- /queue shows sample applications marked ready/submitted and a review screen with mapped answers, approval and submission controls. The observed sample receipt does not establish external delivery.
- /discover?q=education returned 53 combined results, including federal opportunities labeled Grants.gov (live) and practice scholarships. Opportunity 23-510 and USDA-NIFA-AFRI-011596 were independently matched to federal listings.
- /discover/gov_361169 displayed actual grant details (including award up to $650,000), but search result showed $0; the detail screen identified submission as portal_assisted, guided/manual, and still showed a sample-data banner.
- The home page retains practice-data notices and a negative-days deadline reminder; some expired sample awards show ready to submit. A demo encryption configuration notice is visible. These are production-readiness risks; do not remove the disclaimer without actually resolving the underlying conditions.
- The existing GitHub repository master branch contained planning documents only at inspection (README and docs; no deployed app source). The actual website works separately. Live source location, deployment binding, runtime config, persistence and external submission backend are not yet verified. Do not treat the planning repository as the source tree or overwrite the working deployment.

Evidence URLs: [homepage](https://grantaipilot.com/), [master application](https://grantaipilot.com/applications), [catalog](https://grantaipilot.com/discover), [queue](https://grantaipilot.com/queue). [Federal reference: USDA listing](https://simpler.grants.gov/search?query=USDA-NIFA-AFRI-011596), [NSF opportunity](https://simpler.grants.gov/opportunity/3ffaf1d3-b1dd-4025-81da-77b68112d627).

## 3. Phase 0 — recover and verify actual source

1. Identify the running website's build artifact, exact revision, Cloudflare project/Worker and deployment method through existing authorized resources. Recover the actual source repository or authorized source copy and confirm it reproduces the deployed experience. Record mappings in private operations documentation, with secrets referenced by name only.
2. Inventory existing routes, data model, authentication, tenancy, current grant adapters, email service, submission handlers and pricing. Inspect whether sample receipts, success flags and encryption are demo-only; do not assume an API call exists based on UI copy.
3. Back up existing source, site configuration and database before authorized changes. Create an isolated preview with synthetic data and mock destinations. No changes to production domains or existing subscriptions. Verify rollback.
4. Audit unauthenticated access: check whether the demo account is intentionally public and isolated. Anonymous users must never see real applicant information or submit. Keep demo mode clearly separate and incapable of external sends.

## 4. Phase 1 — mobile-first simplicity

Keep the current brand, typography and green/cream palette. Existing routes can remain internally. Replace nine top-level options with four actual destinations:
- **My Application** — one reusable application; completion status and continue/edit.
- **Find Grants** — search, matching, filters, favorites and Apply per opportunity.
- **My Submissions** — status, receipts, provider follow-up, needs attention.
- **My Account** — documents, language/settings, membership and privacy; team/reports only for authorized organization users who need them.

Homepage when new: primary action “Create my application.” Returning with completed application: primary action “Find grants.” Do not bury the primary action in competing cards, demos, administrative navigation or AI explanation. Keep Amber as an optional accessible help button, not a requirement.

Convert current master form to five short, progress-saved steps:
1. Personal/contact details (email customer controls).
2. Education/qualifications or relevant organization credentials.
3. Financial need/requested funding where relevant.
4. Goals, achievements and personal story; optional documents.
5. Review and save.
Only collect fields required for the intended opportunities, and show optional versus required. Adaptive branches for student/individual vs organization; do not request sensitive data indiscriminately. Back/Next, autosave with clear failure/retry feedback, keyboard labels, validation, responsive layout. Allow direct edit and optional conversation assistance; customer must verify facts. Never fabricate grades, income, citizenship, qualifications or narratives.

Flow: search → select real opportunity → check prerequisites → Apply (explicit authorization of recipient and application data) → status/receipt. If missing required initial items, show only those fields once, save reusable answers if appropriate, and continue. If provider requires later follow-up, show what happens next. For complete eligible supported routes, no second repetitive application form or redundant confirmation page. Display disclosure next to Apply. Avoid preselecting authorizations or auto-submitting recommendations.

## 5. Phase 2 — trustworthy opportunity catalog and matching

Preserve existing Grants.gov search integration; verify underlying adapter and real results against official endpoints:
- https://www.grants.gov/api/api-guide (public search)
- https://www.grants.gov/api/common/search2 — POST https://api.grants.gov/v1/api/search2, no API key for public search.
- Use authoritative opportunity-detail endpoints for prize/range, actual deadlines, applicant types, required fields, application instructions and official link; never substitute zero for unknown amounts.
- https://simpler.grants.gov/developers is an additional key-based search option; not a required replacement.

Create a provider registry and normalized opportunity record: provider ID, canonical opportunity ID, source URL, exact title, award amount/range or unknown, currency, opening/closing time/timezone, eligibility criteria and uncertainty, application schema/required documents, accepted channel, current verified destination, provider authorization status, last verified time, status, version/hash of instructions. Deduplicate by provider and canonical ID; allow source provenance links. Revalidate deadlines, eligibility and destination at submission; never show an expired award as ready. Separate practice records from production search, matching, pricing and delivery. Unknown eligibility must be labeled unknown, not qualified.

Add private scholarships, state/local and institution awards only from licensed or permitted official sources. Begin with a proposed pilot of 20 current, vetted awards accepting initial applications through supported channels; if fewer meet criteria, report actual count rather than create fake records. Verify official instructions one by one. No harvesting private applicant data or unauthorized scraping. Maintain source freshness, handle rate limits, show upstream unavailable separately from no matches. Avoid calling Grants.gov institutional opportunities student scholarships. FAFSA/Pell information should link to official StudentAid.gov workflow; do not claim direct FAFSA filing or substitute GrantPilot for required applicant signatures.

## 6. Phase 3 — real delivery engine, three channels

One internal interface: prepare(opportunity, profile_version) → validate(required_fields, eligibility, route) → authorized_send(application_version, consent) → reconcile(receipt). Channel adapters share the same status and retry contract. Do not run external sends during development; use provider sandboxes or a controlled recipient with synthetic data.

### A. Email — priority zero-incremental-cost candidate
- Only if official provider instructions expressly accept email as an application channel and the current submission address is verified; never guess an address or send to general inquiry inboxes.
- Generate the provider's required application document/format (PDF, structured form or requested email body), with approved factual answers and required initial attachments. If instructions require documents at initial submission, obtain them first or mark action required; later supplemental items stay with applicant.
- Reuse existing authorized email service, e.g. Resend if available, with verified sending domain, server-side credentials, applicant-controlled Reply-To if allowed, proper sender identity as a service acting with permission, no impersonation. Store minimal provider/message receipts, track verified delivery events and bounce/rejection. Delivery does not equal provider acceptance.
- Enforce applicable anti-spam, privacy and provider rules; per-applicant limits and no unsolicited bulk. Confirm the destination before sending; email dedupe and event signatures. Use a strict free-quota budget and stop when capacity cannot be verified. Resend published free plan at research time: up to 100/day and 3,000/month; shared allowance/actual billing not established.
- Reference example of official email application instructions: https://www.freemontfoundation.com/uploads/3/2/1/8/32187725/high_school_senior_application_2027-28.pdf (example only; verify active deadline and all requirements; no authorization to send).
- Email docs: https://resend.com/features/email-api ; https://resend.com/pricing ; https://resend.com/features/webhooks .

### B. Provider APIs — expand when authorized
- ScholarshipOwl for Business documents listing and applying to scholarships, dynamic schema and application receipt: https://docs.business.scholarshipowl.com/api/scholarships.html (POST /api/scholarship/@id/apply), https://docs.business.scholarshipowl.com/api/get-started.html .
- IMPORTANT: business API access may be restricted to provider-owned or partner-authorized scholarships. Do not assume a general applicant-side API or catalog rights. Confirm partnership, scope, costs, commercial terms, data processing/retention, sandbox, real application receipt and follow-up route before integration. No account purchase requested.
- For federal organizational grants, separate public search from authenticated applicant submission via Grants.gov S2S: https://www.grants.gov/system-to-system/applicant-system-to-system/ . Use government reference source https://www.grants.gov/system-to-system/applicant-system-to-system/reference-implementation and official training endpoints. Requires approved certificate, applicable organizational registration and authorized representative permissions. See https://www.grants.gov/system-to-system/grantor-system-to-system/certificates . Not an anonymous apply API. Make only authorized submissions; required applicant signatures/attestations remain applicant-controlled.
- For any other provider, validate API endpoint, required fields, authentication, recipient authorization and receipt semantics. No generic API guarantees universal submission. Store adapter-specific schema mappings, provider application ID and status lookup.

### C. Authorized portal assist — fallback
- https://github.com/microsoft/playwright (Apache-2.0) for deterministic browser automation; https://github.com/kwe-k-u/autoForm is an exploratory reference for reusable form filling; verify licensing, security and maintainability before reuse.
- Use only provider-permitted workflows and legitimate user-authorized sessions. Never bypass CAPTCHA, login, security controls, personal signatures, certification or required approval. No password collection or secret session export.
- Populate verified required fields with consent and pause for mandatory applicant-only steps. If no authorized way to submit, provide the official link and completed application package; label “Finish on provider website,” not “Submitted.”
- Test on approved forms and sandbox/controlled mocks. Website layout changes must fail safely; don't press submit if fields, recipient or page intent cannot be verified. Keep portal automation optional, not a launch dependency if supported email/API coverage is adequate.

## 7. State machine, receipts and follow-up

Suggested state machine:
draft → needs_information or ready → approved → sending → provider_received / email_delivered / applicant_action_required / delivery_failed / outcome_unknown.
A provider may explicitly confirm an initial application as submitted; only then show “Submitted.” Email delivery alone is “Delivered — awaiting provider confirmation.” Provider receipt, receipt number, time and source are authoritative; no invented confirmation IDs. Unknown/timeouts stay unknown until reconciliation; no blind retries. Do not confuse service acceptance, email delivery, application acceptance, award decisions or funds. Store status history and make customer-facing status understandable.

Generate a stable idempotency key per applicant + opportunity + immutable application version, maintain a unique submission ledger with atomic claim, concurrency lock/lease and safe reconciliation. Repeated taps must not duplicate. If provider has native idempotency, use it. For non-idempotent channels, require reconciliation before retrying unknown outcomes. On bounce/failure explain issue and provide correction flow; do not charge twice. Consent records must bind exact approved destination, fields/attachments, application version, purpose, time and revocation; recheck immediately before sending. Revocation stops unsent work, not previously delivered requests.

Provider should contact applicant directly via their approved email or account. GrantPilot's service ends after verified initial delivery/receipt; later interviews, documents, award decisions and mandatory identity/signature steps remain customer-to-provider. Track only what is authorized, offer official link and basic status, no obligations to perform follow-up.

## 8. Security, privacy, and operational limits

- Verify production auth and per-tenant ownership for profiles, attachments, authorization, submissions and receipts. No trusting client-supplied IDs or editable roles. Separate public demo accounts/data from real users.
- Encrypt sensitive data and private attachments, enforce short-lived scoped access, proper managed key storage/rotation, private buckets, minimal retention and deletion/export policies. Verify the actual storage rather than trust the demo banner. Avoid collecting SSNs, tax documents, financial account details, government IDs and children's personal data unless legally justified and independently reviewed; do not send identity secrets or highly sensitive items through ordinary email.
- Validate file type/size, scan uploads, sanitize HTML from upstream grant descriptions and untrusted form content. Never treat provider descriptions or uploaded text as instructions to the AI.
- Keep credentials server-side in authorized existing secret storage. No secrets, real applicant profiles, screenshots or contact data in public GitHub, test logs or analytics. Use least privilege, redacted receipts/audit logs, retention rules, webhook replay protection and incident/rollback procedures.
- Use age-appropriate consent and review requirements before any launch to minors; restrict unsupported flows pending privacy/legal review. Applicant must know what is shared and with whom. No automatic legal attestation or government benefits election.
- Preserve business/team roles, existing customer data and billing where applicable. Review the current monetization model, make charges clear before a paid action, never misrepresent a fee as scholarship provider fee, do not charge for unsupported submissions or fake results. No new pricing decision made here.
- Cap free usage, fail closed on metered services, no paid browser automation/CI, subscriptions or new infrastructure without owner approval. Reuse Cloudflare and existing services only after verifying compatibility and actual capacity.

## 9. Acceptance tests and release gate

Use synthetic applicant profiles and controlled/sandbox destinations; no false applications to real awards. Independently verify actual source/deployment match and test results.

| ID | Required acceptance evidence |
|---|---|
| UX1 | iPhone Safari: complete and save master application in five steps, resume after reload, edit answers once. Four primary destinations; no clipping or confusing navigation. |
| UX2 | Find grant, click Apply on two eligible supported opportunities from same profile; nothing retyped. Explicit approval binds each application; only missing mandatory initial fields requested. |
| DATA1 | Official-source results with correct award/range or unknown, verified deadlines and official URL; expired, fake or unverified opportunities cannot be submitted. |
| DATA2 | Demo data excluded from production results and cannot create real sends; no negative-day reminders; match uncertainty visible. |
| DEL1 | Controlled email sends correct provider format, approved fields and attachments, correct sender/reply-to; webhook validates delivery and bounce; no invented provider acceptance. |
| DEL2 | Authorized API sandbox returns real sandbox receipt, reconcile status, errors and required fields; verify access and pricing before live activation. |
| DEL3 | Portal autofill on an authorized test form, stops for unfulfilled prerequisites, auth or personal attestation; manual fallback never reports submitted. |
| REL1 | Double click, concurrency, timeout/crash, retry, duplicate webhook and revoked consent tests; no duplicates or unsafe retry, unknown outcomes remain explicit. |
| SEC1 | Unauthenticated and cross-account access denied, attachment isolation, secret/log scan, HTML sanitization, deletion/export and consent audit tests. |
| COST1 | Existing quotas/restrictions enforced, no unexpected charges, checkout and fee disclosures reviewed. |
| OPS1 | Backups, rollback, reproducible build, isolated staging, independent review and explicit owner approval before production launch. |

Definition of done: real customer registration and persistence verified; applicant enters basic information once; multiple genuine active awards are searchable; at least one approved channel passes end-to-end controlled receipt verification and has an authorized real-provider delivery path; applicant can apply once per selected supported award; unsupported awards remain clearly assisted; no actual unsolicited or fake submissions; customer receives clear status and provider follow-up instructions. A button, 2xx alone, simulated receipts or mock tests do not prove real application delivery. Report coverage by channel and distinguish live from sandbox. Keep launch scope honest.

## 10. Execution order / future handoff

1. Reconnect actual deployed source privately (blocker if unavailable); protect existing data and authentication.
2. Simplify existing interface and master application; remove administrative clutter, isolate demo sections.
3. Verify live catalog, amounts/deadlines and route registry; pilot verified email opportunities.
4. Reuse authorized existing email integration; build idempotent ledger, consent and receipt reconciliation. Test only controlled recipients; request separate live authorization.
5. Evaluate ScholarshipOwl partnership/API availability and cost; integrate sandbox if authorized. Evaluate federal S2S separately; don't let those block verified email delivery.
6. Optional permitted browser-assisted form adapter after tests. Unsupported provider fallback.
7. Independent QA on mobile, security/privacy, budgets and release rollback. Owner tests the real user workflow and approves rollout.
8. Record actual deliverables, remaining blockers, confirmed coverage and release evidence; no repeated preparation reports in place of verified outcomes.

When work resumes, read this amendment plus v1.0, find actual source and implement the smallest changes first. Do not replace a working website with a new project. No production actions, new costs, communications to providers or changes to unrelated applications are authorized by saving this document. Research and planning only until work is explicitly resumed.
