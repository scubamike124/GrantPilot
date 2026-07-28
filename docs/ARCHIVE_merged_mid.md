# Part 7 — Grant Discovery Engine

# 7.0 Purpose & Design Philosophy

The Discovery Engine is GrantPilot's inbound intelligence layer — it continuously finds, ingests, normalizes, and monitors funding opportunities from dozens of heterogeneous sources so that an organization never has to manually check a funder's website again. Discovery is the first of the five AI Orchestration Service agents (Part 14: Discovery Agent, Requirements Agent, Drafting Agent, Compliance Agent, Renewal Intelligence Agent) and the one every downstream pillar depends on: nothing can be scored (Part 8), tracked (Part 19), drafted (Part 12), or budgeted (Part 13) until it exists as a normalized `GrantOpportunity` record.

Design invariants:

- **Coverage over cleverness.** The engine's first job is completeness — missing a real opportunity is a worse failure mode than surfacing a mediocre one. Filtering and ranking (Part 8) are separate, later stages.
- **Normalize once, use everywhere.** Every source, regardless of format (structured API, scraped HTML, PDF NOFO, human-entered tip), converges on one canonical schema.
- **Never fabricate a source.** If a field cannot be extracted with confidence, it is left `null` with a `needs_review` flag — never guessed or inferred silently.
- **Org isolation is absolute.** Public opportunity data is shared infrastructure (the same "DOE STEM Access Initiative" NOFO exists for every org), but an org's saved searches, alerts, disqualification history, and fit scoring against that opportunity are strictly partitioned by `organization_id`.
- **Continuous, not batch-and-forget.** Opportunities mutate — deadlines extend, award ceilings change, NOFOs get amended. The engine tracks an opportunity's entire lifecycle, not just its initial discovery.

---

# 7.1 Source Catalog & Ingestion Architecture

## 7.1.1 Source Types

| Source Type | Examples | Ingestion Method | Refresh Cadence |
|---|---|---|---|
| Federal government portals | Grants.gov, SAM.gov Assistance Listings (CFDA), agency-specific portals (NIH, DOE, HRSA, NEA) | Structured API / bulk XML feed | Every 4 hours |
| State & local portals | State grants portals, county RFP boards, municipal procurement sites | API where available; scraper connector otherwise | Every 12 hours |
| Foundation directories | Candid/Foundation Directory Online, Instrumentl-style aggregators (via licensed data partnership) | Licensed data feed | Daily |
| Foundation & corporate CSR sites | Individual funder websites without public APIs (majority of private foundations) | Managed scraper connector with per-site templates | Daily to weekly, per-source volatility rating |
| Association & sector newsletters | National associations, sector-specific funding digests | Email parsing connector (forwarded/ingested inbox) | Real-time on receipt |
| Custom RSS / API feeds | Org-specific funder watch lists, regional funder collaboratives | RSS/API polling | Configurable, 1–24 hours |
| Manual entry | Staff-discovered opportunities (funder relationship, conference tip, referral) | In-app "Add Opportunity" form | Immediate |
| Document upload | A NOFO/RFP PDF a staff member downloads directly | Document Intelligence pipeline (Part 14) extracts and creates the record | Immediate |

## 7.1.2 Ingestion Pipeline

```
┌─────────────────────────────────────────────────────────────────────┐
│                         SOURCE CONNECTORS                            │
│  Grants.gov API │ SAM.gov API │ State Portals │ Foundation Feeds     │
│  Scraper Fleet  │ Email Parser │ RSS Polling  │ Manual/Upload Entry  │
└──────────────────────────────┬────────────────────────────────────-─┘
                                ▼
                  ┌─────────────────────────┐
                  │   Raw Ingestion Queue    │  (per-source, rate-limited)
                  └────────────┬─────────────┘
                                ▼
                  ┌─────────────────────────┐
                  │  Format Parser Layer     │  XML / JSON / HTML DOM /
                  │                          │  PDF text extraction (OCR
                  │                          │  fallback, Part 14)
                  └────────────┬─────────────┘
                                ▼
                  ┌─────────────────────────┐
                  │  Normalization Engine    │  → canonical GrantOpportunity
                  │  (7.2)                   │     schema
                  └────────────┬─────────────┘
                                ▼
                  ┌─────────────────────────┐
                  │  Entity Resolution &     │  Dedup against existing
                  │  Deduplication (7.2.3)   │  opportunities + funder registry
                  └────────────┬─────────────┘
                                ▼
                  ┌─────────────────────────┐
                  │  Change Detection (7.4)  │  New vs. Updated vs. Unchanged
                  └────────────┬─────────────┘
                                ▼
              ┌─────────────────┴──────────────────┐
              ▼                                     ▼
   ┌─────────────────────┐              ┌─────────────────────────┐
   │ Global Opportunity   │              │ Per-Org Fit Scoring      │
   │ Store (shared,       │──────────────▶ (Part 8) against every   │
   │ read-only public     │  fan-out     │ org whose saved-search   │
   │ data)                │              │ profile matches          │
   └─────────────────────┘              └────────────┬─────────────┘
                                                       ▼
                                          ┌─────────────────────────┐
                                          │ Smart Alerts (7.5)       │
                                          └─────────────────────────┘
```

## 7.1.3 Connector Health & Reliability

Each connector carries an operational reliability profile so failures are visible rather than silently starving the pipeline:

```
SourceConnector
 ├── connector_id
 ├── source_name              "Grants.gov Search API"
 ├── source_type               API | SCRAPER | FEED | EMAIL | MANUAL
 ├── refresh_cadence_minutes
 ├── last_successful_run_at
 ├── last_failure_reason        nullable
 ├── consecutive_failures
 ├── reliability_score          0-100, rolling 30-day success rate
 ├── avg_new_opportunities_per_run
 └── status                     HEALTHY | DEGRADED | DOWN
```

A connector marked `DOWN` for more than 2 consecutive scheduled runs raises an internal `CRITICAL` operations alert (Part 25) and — if the source is central (e.g., Grants.gov) — a platform-wide banner: *"Grants.gov sync delayed since 6:00 AM ET. Retrying every 15 minutes. No opportunities are lost, only delayed."* This mirrors the transparency pattern used for the Automation Engine (Part 16 of this restoration set / Night One Part 16).

---

# 7.2 Normalization Engine

## 7.2.1 Canonical Schema

Every source, regardless of native format, is mapped into one canonical record:

```
GrantOpportunity
 ├── opportunity_id
 ├── source_connector_id
 ├── source_native_id            (funder's own ID, e.g. Grants.gov "PA-2026-01923")
 ├── title
 ├── funder_id                    → FunderProfile (resolved, see 7.2.3)
 ├── funder_type                  FEDERAL | STATE | LOCAL | FOUNDATION | CORPORATE
 ├── description                  (raw + AI-generated plain-language summary)
 ├── program_areas: [tag]         mapped to org's Information Architecture taxonomy
 ├── eligibility_raw_text
 ├── eligibility_structured        [{ criterion, type: ORG_TYPE|GEOGRAPHY|BUDGET_SIZE|
 │                                     PRIOR_AWARD|POPULATION_SERVED, value }]
 ├── award_floor, award_ceiling
 ├── estimated_total_funding
 ├── expected_number_of_awards
 ├── match_requirement_pct         nullable
 ├── application_deadline          (single or rolling)
 ├── deadline_type                 FIXED | ROLLING | LOI_THEN_FULL
 ├── letter_of_intent_deadline     nullable
 ├── posted_date
 ├── last_amended_date
 ├── application_url
 ├── contact_info
 ├── attachments_raw: [url]        (original NOFO/RFP PDFs, preserved verbatim)
 ├── extraction_confidence         0-100 (how much of the record was extracted
 │                                  vs. flagged for human review)
 ├── needs_review_fields: [field]
 ├── status                        ACTIVE | CLOSED | AMENDED | WITHDRAWN_BY_FUNDER
 └── first_ingested_at, updated_at
```

## 7.2.2 Field Extraction Confidence

Structured sources (Grants.gov API) populate nearly every field at high confidence. Unstructured sources (a scraped foundation webpage, a scanned PDF NOFO) rely on the same document-understanding pipeline as Part 14 to extract fields, and every extracted field carries a confidence score:

```
Extraction — "Kellogg Foundation: Community Literacy Fund" (scraped PDF NOFO)
──────────────────────────────────────────────────────────────────────
title                    "Community Literacy Fund 2026"        conf: 99%
award_ceiling            $75,000                                conf: 97%
application_deadline     Sept 15, 2026                          conf: 95%
match_requirement_pct    null                                   conf: n/a — not stated
eligibility_structured   "501(c)(3), operating budget < $5M"    conf: 88%
program_areas            ["Youth Literacy", "Early Childhood"]  conf: 74% ⚠ review
──────────────────────────────────────────────────────────────────────
Overall extraction confidence: 91% — record published, program_areas flagged
for a one-click human confirmation (does not block publication).
```

Fields below an 80% confidence threshold are published with a `needs_review` badge visible in the UI rather than being hidden — half of a normalized record beats none of one, provided the uncertainty is honestly surfaced.

## 7.2.3 Entity Resolution & Deduplication

Funders and opportunities are resolved against a persistent, cross-org **Funder Registry** so "U.S. Department of Education" ingested from three different sources (Grants.gov, a state pass-through portal, and a manually-added tip) collapses into one `FunderProfile`, not three.

```
FunderProfile
 ├── funder_id
 ├── canonical_name              "U.S. Department of Education"
 ├── aliases: [string]           ["Dept. of Ed", "ED", "USDOE"]
 ├── funder_type
 ├── ein                          nullable (for foundations/corporates)
 ├── website
 ├── historical_avg_award_size
 ├── historical_win_rate_platform_wide   (anonymized, cross-org aggregate only —
 │                                         see Part 22 anonymization boundary)
 └── verified                     bool (manually confirmed vs. auto-resolved)
```

Deduplication logic for opportunities:

```
def resolve_or_create(raw_record):
    candidates = fuzzy_match(
        title=raw_record.title,
        funder=raw_record.funder_id,
        deadline_window=raw_record.application_deadline,
        threshold=0.87  # cosine similarity on title+description embedding
    )
    if candidates:
        existing = candidates[0]
        if existing.content_hash != hash(raw_record):
            return mark_as_amendment(existing, raw_record)   # → 7.4
        return no_op(existing)
    return create_new_opportunity(raw_record)
```

A false-merge (two genuinely different opportunities collapsed into one) is treated as a data-quality incident: any org can flag "these are different opportunities," which splits the record and retrains the matcher's threshold for that source.

---

# 7.3 Continuous Monitoring

## 7.3.1 What Gets Monitored

Discovery does not stop at first ingestion. Every `ACTIVE` opportunity is re-checked on its source's refresh cadence for:

| Change Type | Example | System Response |
|---|---|---|
| Deadline extension | Funder pushes deadline from Aug 1 → Aug 15 | Opportunity updated in place; all orgs tracking it in `PURSUING` get a `MEDIUM` notification: "Good news — deadline extended 14 days." |
| Award ceiling change | NOFO amended, ceiling raised from $250K → $400K | Fit score recalculated (Part 8); orgs previously scored `AVOID` (too small an ask for their capacity) may re-enter `PREPARE` |
| Eligibility amendment | Funder narrows eligible geography | Eligibility screen (Part 8.2) re-run; orgs no longer eligible get an immediate `HIGH` alert if they are in `DRAFTING` |
| Funding pulled / withdrawn | Funder cancels the NOFO | Status → `WITHDRAWN_BY_FUNDER`; any org in active pursuit gets a `CRITICAL` alert with a same-day summary of comparable alternative opportunities |
| New funding cycle posted | Annual re-post of a recurring grant | Creates a new `GrantOpportunity` linked via `recurs_from_opportunity_id` to the prior cycle, carrying forward the org's historical notes and fit trend |

## 7.3.2 Amendment Tracking

```
OpportunityAmendment
 ├── amendment_id
 ├── opportunity_id
 ├── detected_at
 ├── changed_fields: [{ field, old_value, new_value }]
 ├── source_diff_url             (link to the amended NOFO, if available)
 ├── severity                     COSMETIC | MATERIAL | CRITICAL
 └── orgs_notified: [organization_id]
```

Severity classification drives notification urgency: a typo fix in the program officer's phone number is `COSMETIC` (silent, logged only); a deadline or eligibility change is `MATERIAL` or `CRITICAL` depending on whether any org has an in-flight application against it.

## 7.3.3 Rolling & Recurring Deadlines

Rolling-deadline opportunities (accepted year-round, reviewed quarterly) and recurring annual programs are modeled explicitly rather than forced into a single-deadline shape:

```
DeadlineModel — "Gates Foundation Early Literacy Innovation" (rolling, quarterly review)
─────────────────────────────────────────────────────────────────────
type: ROLLING_WITH_REVIEW_CYCLES
review_cycles: [
  { cycle: "Q1 2026", submit_by: "2026-03-01", decision_by: "2026-04-15" },
  { cycle: "Q2 2026", submit_by: "2026-06-01", decision_by: "2026-07-15" }
]
recommended_submit_cycle: "Q2 2026"   (based on org's current draft readiness)
```

---

# 7.4 Smart Alerts

## 7.4.1 Saved Search Profiles

Alerts are driven by org-defined (and AI-suggested) saved search profiles rather than a firehose of every new opportunity:

```
SavedSearchProfile
 ├── profile_id
 ├── organization_id
 ├── name                    "Youth Literacy — Federal & Foundation"
 ├── program_area_tags: [tag]
 ├── funder_types: [FEDERAL, FOUNDATION]
 ├── award_range: { min, max }
 ├── geography_filter
 ├── min_fit_score_to_alert   65   (suppresses low-relevance noise)
 ├── owner_user_id
 └── digest_frequency         REALTIME | DAILY_DIGEST | WEEKLY_DIGEST
```

The AI Discovery Agent also proposes new saved-search profiles based on the org's actual pursuit and award history ("You've won 3 of 4 applications tagged 'STEM Access' from federal funders — want a dedicated saved search for this?"), always as a one-click suggestion, never auto-created.

## 7.4.2 Alert Types & Notification Levels

Reusing the platform-wide notification severity model (Part 10):

| Level | Trigger | Example |
|---|---|---|
| `LOW` | New opportunity matches a saved search, fit score 60–74 | "3 new opportunities matched 'Youth Literacy — Federal & Foundation' (avg fit 68)." |
| `MEDIUM` | New opportunity matches with fit score 75–89, or a tracked opportunity's deadline moves | "New match: NEA Arts Access Grant, fit score 82 — Prepare recommended." |
| `HIGH` | Fit score ≥ 90, or an eligibility/deadline change affects an opportunity currently in `DRAFTING`/`PURSUING` | "High-fit opportunity found: Kellogg Community Literacy Fund, fit 91 — deadline in 34 days." |
| `CRITICAL` | An opportunity the org is actively drafting against is withdrawn or has a material eligibility change that disqualifies the org | "Action required: HRSA Rural Health NOFO you are drafting against was amended — your org's service area is no longer eligible." |

## 7.4.3 Digest Example

```
WEEKLY DISCOVERY DIGEST — Riverside Youth Development · Week of Jul 20
────────────────────────────────────────────────────────────────────
New Opportunities Matched: 12   (7 foundation, 3 federal, 2 state)

TOP MATCHES
1. Kellogg Foundation — Community Literacy Fund       Fit: 91  Apply Now
2. NEA — Arts Access Grant                             Fit: 82  Prepare
3. DOE — STEM Access Continuation (recurring cycle)    Fit: 88  Apply Now

AMENDMENTS ON TRACKED OPPORTUNITIES
• Gates Early Literacy: Q2 review cycle deadline unchanged
• HRSA Rural Health: eligibility clarified, no impact to your org

DISCOVERY AGENT NOTES
Based on 2 recent disqualifications ("too small — declined applications
under $15K"), the agent has raised the minimum award floor filter for
your default saved search from $5,000 to $15,000.
```

## 7.4.4 Alert Fatigue Controls

- Per-user quiet hours and digest bundling (org-configurable default: real-time only for `HIGH`/`CRITICAL`, everything else bundled).
- Automatic filter tightening suggestions when a user dismisses >70% of `LOW` alerts from a given saved search over a rolling 30-day window.
- A single "Discovery Feed" view always shows the full unfiltered stream for power users who want to browse rather than rely solely on alerts.

---

# 7.5 Data Quality & Trust

- **Source reliability scoring** (7.1.3) is surfaced next to every opportunity's provenance: "Sourced from Grants.gov (official, high confidence)" vs. "Sourced from funder website scrape (verify deadline directly before relying on it)."
- **Conflicting data resolution**: if two sources disagree (e.g., a state pass-through portal lists a different deadline than the funder's own site), both values are retained with source attribution and the higher-authority source (federal API > state portal > scrape > email digest) is used as the default displayed value, with a "view conflicting data" expandable.
- **Stale data handling**: any `ACTIVE` opportunity whose source hasn't refreshed successfully in 3x its normal cadence is flagged `STALE — verify before relying on this listing` rather than silently continuing to appear current.

---

# 7.6 Edge Cases & Failure Modes

| Scenario | System Behavior |
|---|---|
| Same opportunity discovered via two sources with materially different terms | Both retained as source records; canonical record shows highest-authority source's terms with a data-conflict indicator |
| Scraper connector breaks due to funder website redesign | Connector marked `DEGRADED`, ops alert raised, opportunity records frozen at last-known-good state with a "last verified" timestamp rather than silently going stale |
| Org manually adds an opportunity that duplicates an already-ingested one | Fuzzy match warns at entry time: "This looks similar to an existing opportunity — link instead?" |
| A funder retracts and reissues a NOFO with the same title but materially different terms | Treated as a new `GrantOpportunity` linked via `recurs_from_opportunity_id`, not an amendment, since eligibility/terms are materially different, not just updated |
| High-fit opportunity discovered with only 48 hours to deadline | Still surfaced (coverage-over-cleverness principle), but flagged `LOW FEASIBILITY — insufficient prep time` in the recommendation layer (Part 8) rather than suppressed |

# End of Part 7

---

# Part 8 — Opportunity Intelligence & Scoring

# 8.0 Purpose

Discovery (Part 7) answers "what exists?" Scoring answers "what matters, and why?" This part defines the Fit Score formula, the deliberate separation between binary eligibility and graded competitiveness, the four-category recommendation system, and the explainability requirements that make every score defensible to a skeptical Executive Director rather than a mysterious number.

Core principle: **a score without a reason is not intelligence, it's noise.** Every number produced by this engine ships with a citation back to the evidence that produced it.

---

# 8.1 Two-Stage Scoring Architecture

Scoring is deliberately split into two independent stages that are never blended into a single hidden number:

```
                    ┌───────────────────────────┐
                    │  STAGE 1: ELIGIBILITY      │
                    │  Binary gate. PASS / FAIL  │
                    │  (8.2)                     │
                    └─────────────┬─────────────-┘
                                   │ PASS only
                                   ▼
                    ┌───────────────────────────┐
                    │  STAGE 2: FIT SCORE        │
                    │  0-100, weighted, graded   │
                    │  (8.3)                     │
                    └─────────────┬─────────────-┘
                                   │
                    ┌─────────────┴─────────────-┐
                    ▼                             ▼
        ┌───────────────────────┐   ┌───────────────────────┐
        │ COMPETITIVENESS        │   │ CAPACITY & FEASIBILITY │
        │ (8.4) — separate axis  │   │ (folded into Fit Score │
        │ from fit               │   │ as a weighted factor)  │
        └───────────┬───────────-┘   └───────────┬───────────-┘
                    └──────────────┬──────────────┘
                                    ▼
                    ┌───────────────────────────┐
                    │  RECOMMENDATION ENGINE     │
                    │  Apply Now / Prepare /     │
                    │  Monitor / Avoid  (8.5)    │
                    └───────────────────────────┘
```

Eligibility is never averaged into the Fit Score. An opportunity the org is not legally eligible for cannot be rescued by a great mission-alignment score — it fails and stops there. This mirrors the same "hard gate vs. graded judgment" pattern used for Submission Authorization (Part 9.3) elsewhere in this blueprint: structural gates are binary; everything past the gate is a matter of graded human-assisted judgment.

---

# 8.2 Eligibility Screening Engine

## 8.2.1 Why Eligibility Is Binary, Not Scored

Eligibility criteria (organization type, geography, budget size ceilings, prior-award restrictions, population served) are factual, verifiable conditions defined by the funder — not matters of degree. A 501(c)(3)-only grant either accepts a fiscally-sponsored applicant or it doesn't. Treating this as a "70% eligible" score would launder a hard disqualifier into something that looks pursuable.

## 8.2.2 Eligibility Criteria Evaluation

```
EligibilityCheck
 ├── check_id
 ├── opportunity_id
 ├── organization_id
 ├── criteria_evaluated: [
 │     { criterion: "Organization type: 501(c)(3)",
 │       org_value: "501(c)(3), verified via Document Intelligence (Part 14)",
 │       result: PASS },
 │     { criterion: "Geography: must serve California counties",
 │       org_value: "Service area: Riverside & San Bernardino counties, CA",
 │       result: PASS },
 │     { criterion: "Prior federal award: cannot have active award from same program",
 │       org_value: "No active award under CFDA 84.215 found in org's Award history",
 │       result: PASS },
 │     { criterion: "Annual operating budget must not exceed $10,000,000",
 │       org_value: "$3,200,000 (org profile, last verified 2026-06-01)",
 │       result: PASS }
 │   ]
 ├── overall_result           PASS | FAIL | NEEDS_VERIFICATION
 ├── unverifiable_criteria: [criterion]   (org profile lacks the data to check)
 └── evaluated_at
```

## 8.2.3 Example: Failing Eligibility

```
ELIGIBILITY SCREEN — HRSA Rural Health Workforce Grant
────────────────────────────────────────────────────────────
✔ Organization type: nonprofit or public entity           PASS
✔ Prior award conflict check                                PASS
✘ Geographic eligibility: must be a HRSA-designated
  Rural Health Professional Shortage Area (HPSA)             FAIL
    Org's service area (Riverside County urban core) is not
    designated HPSA per HRSA data pull dated 2026-07-01.

RESULT: NOT ELIGIBLE — Fit Score not computed.
Recommendation category: AVOID (eligibility failure)
```

`NEEDS_VERIFICATION` results (e.g., an org hasn't uploaded documentation to confirm a criterion) route to a lightweight in-app task rather than silently blocking or silently passing: *"Confirm your org's fiscal sponsor status to complete eligibility screening for 2 pending opportunities."*

---

# 8.3 Fit Score Formula

## 8.3.1 Weighted Components (Total = 100%)

The Fit Score is computed only for opportunities that pass eligibility. It answers: *of the opportunities we qualify for, how well does this one actually fit us?*

| Component | Weight | What It Measures |
|---|---|---|
| Mission & Program Alignment | 25% | Semantic overlap between the opportunity's stated priorities and the org's mission, program taxonomy, and past-funded program descriptions (embedding similarity + keyword/taxonomy match) |
| Capacity & Feasibility Fit | 20% | Can the org realistically execute and deliver on this award given current staff bandwidth (Part 19 capacity utilization), timeline to deadline, and required match funds on hand |
| Funder Relationship History | 15% | Existing relationship strength: prior awards from this funder, current program officer contact, board/staff connections logged in CRM-style funder notes |
| Geographic & Population Match | 15% | Service area overlap and target population match against funder's stated priority geography/demographics |
| Award Size Appropriateness | 10% | How well the award floor/ceiling matches the org's typical grant size band and this program's budget scale (a $500K ask for a program with a $200K total budget scores low here even if otherwise aligned) |
| Track Record Fit | 10% | Similarity to opportunity types the org has previously won, weighted by the Organizational Memory / Knowledge Engine's (Part 22) win-pattern analysis |
| Timeline Feasibility | 5% | Days remaining until deadline vs. the org's historical average time-to-complete for comparable applications |

```
FitScore = 0.25·MissionAlignment + 0.20·CapacityFit + 0.15·FunderHistory
         + 0.15·GeoPopulationMatch + 0.10·AwardSizeFit + 0.10·TrackRecordFit
         + 0.05·TimelineFeasibility
```

Each sub-component is independently computed on a 0–100 scale before weighting, so the breakdown is always auditable component-by-component, never just a single opaque blended output.

## 8.3.2 Worked Example

```
FIT SCORE BREAKDOWN — "Kellogg Foundation: Community Literacy Fund"
Organization: Riverside Youth Development
════════════════════════════════════════════════════════════════
Mission & Program Alignment      92/100  × 25%  =  23.0
  "Strong overlap: funder priority 'early literacy in under-
   resourced communities' matches 3 of your active programs."

Capacity & Feasibility Fit        78/100  × 20%  =  15.6
  "Feasible, but Grant Writer capacity is at 84% utilization
   this quarter (Part 19) — moderate timeline pressure."

Funder Relationship History       55/100  × 15%  =   8.3
  "No prior award from this funder. Neutral-low: new
   relationship, no negative history either."

Geographic & Population Match     95/100  × 15%  =  14.3
  "Funder's priority region (Southern California, Title I
   school districts) matches your service area exactly."

Award Size Appropriateness        88/100  × 10%  =   8.8
  "$75,000 ceiling aligns with your typical $50K-$100K
   foundation grant band."

Track Record Fit                  81/100  × 10%  =   8.1
  "Similar to 'NEA Arts Access' (won, 2025) and 'Reading
   Partners Grant' (won, 2024) in structure and scope."

Timeline Feasibility               90/100  ×  5%  =   4.5
  "58 days to deadline vs. your 34-day historical average
   for foundation applications of this size — comfortable."
════════════════════════════════════════════════════════════════
FIT SCORE: 82.6 → 83                    Recommendation: APPLY NOW
```

## 8.3.3 Data Model

```
FitScoreResult
 ├── result_id
 ├── opportunity_id
 ├── organization_id
 ├── eligibility_check_id          (must be PASS to exist)
 ├── components: [{ name, raw_score, weight, weighted_score, rationale }]
 ├── total_fit_score                0-100
 ├── competitiveness_score_id       → 8.4
 ├── recommendation_category        → 8.5
 ├── model_version                  (scoring model is versioned like Approval
 │                                    Chains, Part 9.1.2 — historical scores
 │                                    are never silently recalculated in place)
 ├── computed_at
 └── superseded_by_result_id        nullable (recalculation, 8.6)
```

---

# 8.4 Competitiveness Scoring

## 8.4.1 Why Competitiveness Is Separate From Fit

An opportunity can be a perfect mission fit and still be a poor use of staff time if 400 organizations are competing for 8 awards. Fit measures "should we want this," competitiveness measures "how likely are we to get it if we try" — conflating them would hide genuinely-aligned-but-long-shot opportunities behind a misleadingly low single score, when the right answer might be "apply now, low odds, but strategically worth it" rather than "avoid."

## 8.4.2 Competitiveness Factors

| Factor | Signal Source |
|---|---|
| Applicant pool size estimate | Funder's historical award data (# applications received vs. # funded, where published) or category-level benchmarks by funder type/program size |
| Award-to-applicant ratio | `expected_number_of_awards / estimated_applicant_pool` |
| Org's relative competitive position | Comparison of org's fit score components (esp. Track Record Fit, Funder Relationship) against the profile of typically-funded applicants for this program, where inferable |
| Funder's stated priorities specificity | Highly specific NOFOs (narrow eligible population, unusual required methodology) tend to have smaller, more self-selected applicant pools than broad general-operating grants |

## 8.4.3 Example

```
COMPETITIVENESS ANALYSIS — Kellogg Foundation: Community Literacy Fund
─────────────────────────────────────────────────────────────────────
Historical applicant volume (this program, prior 3 cycles): ~140/cycle
Awards made per cycle: 12
Award-to-applicant ratio: 8.6%                    Tier: HIGH COMPETITION

Your relative position: ABOVE AVERAGE
  • Track record fit (81/100) exceeds this program's typical funded
    applicant profile on program similarity
  • No prior relationship is a mild headwind vs. ~35% of past winners
    who had prior contact with this funder

COMPETITIVENESS SCORE: 42/100 (lower = more competitive field)
Interpretation: Long odds in absolute terms, but your relative
positioning is above the average applicant — worth pursuing given
high Fit Score, not a reason alone to deprioritize.
```

The competitiveness score deliberately never overrides the recommendation category on its own (8.5) — it is a contextual input, always shown alongside Fit, never used to silently suppress a high-fit opportunity from the pipeline.

---

# 8.5 Recommendation Engine

## 8.5.1 Category Definitions

| Category | Definition | Typical Trigger |
|---|---|---|
| **Apply Now** | High fit, feasible timeline, adequate capacity — ready to move into active pursuit today | Fit ≥ 75 AND Timeline Feasibility ≥ 60 AND Capacity Fit ≥ 60 |
| **Prepare** | Strong fit but not yet actionable — insufficient runway, a missing prerequisite (e.g., needed document, unmet match funds), or upcoming capacity opening | Fit ≥ 65 AND (Timeline Feasibility < 60 OR Capacity Fit < 60 OR a hard blocker like "missing audited financials" exists) |
| **Monitor** | Moderate fit or early-stage opportunity (rolling deadline far out, upcoming funding cycle not yet posted) worth tracking without active investment | Fit 45–64, or Fit ≥ 65 with deadline > 120 days out and no immediate action needed |
| **Avoid** | Fails eligibility, or fit/capacity combination indicates poor use of staff time | Eligibility = FAIL, or Fit < 45, or Capacity Fit critically low with no near-term capacity relief forecasted |

## 8.5.2 Decision Matrix (Combining All Inputs)

```
                     High Competitiveness      Low Competitiveness
                     (easy field)              (hard field)
Fit ≥ 75         ┌───────────────────────┬───────────────────────┐
                 │   APPLY NOW            │   APPLY NOW            │
                 │   (strong, low-risk)   │   (strong, worth the   │
                 │                        │    long odds)          │
                 ├───────────────────────┼───────────────────────┤
Fit 65-74        │   APPLY NOW /          │   PREPARE              │
                 │   PREPARE (capacity-   │   (build differentiat- │
                 │   dependent)           │    ing evidence first) │
                 ├───────────────────────┼───────────────────────┤
Fit 45-64        │   MONITOR              │   MONITOR              │
                 │                        │   (deprioritize effort)│
                 ├───────────────────────┼───────────────────────┤
Fit < 45         │   AVOID                │   AVOID                │
                 │   (unless strategic    │                        │
                 │    override, 8.5.4)    │                        │
                 └───────────────────────┴───────────────────────┘
```

## 8.5.3 Explainable Recommendation Card

Every recommendation ships as a card, never a bare label:

```
┌──────────────────────────────────────────────────────────────────┐
│  Kellogg Foundation: Community Literacy Fund                      │
│  Fit Score: 83   Competitiveness: 42 (high competition)           │
│                                                                    │
│  RECOMMENDATION: APPLY NOW                                        │
│                                                                    │
│  Why:                                                              │
│  • Strong mission and geographic alignment (top 2 factors)        │
│  • Capacity is tight (84% utilized) but timeline (58 days) is     │
│    comfortable relative to your historical pace                   │
│  • Competition is high, but your relative positioning is above    │
│    average — worth the effort given the strategic fit             │
│                                                                    │
│  What would change this:                                          │
│  • If deadline were < 21 days: would drop to PREPARE               │
│  • If capacity utilization crossed 95%: would drop to MONITOR      │
│                                                                    │
│  [ Move to Pursuing ]   [ Snooze / Monitor Only ]   [ Disqualify ] │
└──────────────────────────────────────────────────────────────────┘
```

The "what would change this" block is a deliberate transparency feature — it shows the sensitivity of the recommendation to its inputs, so a Program Director isn't just told an answer but understands its stability.

## 8.5.4 Strategic Override

A human may always override a recommendation (e.g., pursue a `Monitor`-tier opportunity for board-relationship reasons unrelated to the scoring model). Overrides are logged, not blocked:

```
RecommendationOverride
 ├── override_id
 ├── fit_score_result_id
 ├── original_category, overridden_category
 ├── overridden_by_user_id
 ├── reason                 free text, required
 └── overridden_at
```

Aggregated overrides feed the Knowledge Engine (Part 22) — a pattern of overriding `Avoid → Apply Now` for a specific funder type informs future model calibration for that org, exactly like the disqualification-reason feedback loop described in Part 7 (7.5) and Part 19 (12.3.2 in the existing Night One numbering).

---

# 8.6 Score Recalculation & Drift

Fit Scores are not computed once and frozen. Recalculation triggers:

| Trigger | Recalculation Scope |
|---|---|
| Org profile updated (new program added, budget size changed, service area expanded) | All `ACTIVE` opportunities' Mission Alignment, Geo/Population Match, Award Size Fit |
| Opportunity amended (Part 7.4) | Affected opportunity only, all components |
| New award/decline outcome recorded | Track Record Fit across all `ACTIVE` opportunities from that funder or program type |
| Staff capacity changes materially (new hire, staff departure) | Capacity & Feasibility Fit across the active pipeline |
| Scheduled nightly refresh | Timeline Feasibility for all `ACTIVE` opportunities (deadlines are always getting closer) |

Recalculated scores never silently overwrite history — the prior `FitScoreResult` is retained and linked via `superseded_by_result_id` (8.3.3), and if a recalculation would change the recommendation category on an opportunity currently in `PURSUING` or `DRAFTING`, the assigned user receives a `MEDIUM` notification explaining what changed and why, mirroring the decision-evidence-snapshot pattern used for Approval Decisions (Part 9.2.4).

---

# 8.7 Edge Cases & Failure Modes

| Scenario | System Behavior |
|---|---|
| Funder publishes no historical applicant data | Competitiveness Score computed from category-level benchmarks (funder type + award size band) with a `LOW CONFIDENCE` flag rather than a fabricated precise ratio |
| Org has zero application history (new org, no Track Record data) | Track Record Fit component defaults to a neutral 50/100 and is re-weighted proportionally across remaining components rather than penalizing new orgs |
| Two opportunities from the same funder score identically due to near-duplicate NOFOs | Both scored independently; UI surfaces a "similar opportunity" cross-link so staff don't accidentally double-pursue |
| Org disagrees with a Fit Score component | "Flag this score" opens a structured feedback form routed to the Knowledge Engine (Part 22) — does not let a user silently edit the score itself, preserving auditability |
| Capacity Fit swings sharply mid-cycle (a Grant Writer goes on leave) | Recalculation triggers immediately (not just nightly) for all opportunities in `PREPARE`/`APPLY NOW` for that org, since this is a time-sensitive feasibility change |

# End of Part 8

---

# Part 12 — AI Proposal Generation Engine

# 12.0 Purpose & Guardrails

The Proposal Generation Engine is where GrantPilot's AI does its most visible, highest-stakes work: turning organizational evidence, funder requirements, and an org's authentic voice into submission-ready narrative — under a strict human-approval gate that treats every AI output as a draft input, never a final artifact.

Non-negotiable guardrails inherited from the platform-wide principles:

- **Evidence-based only.** Every factual claim (a statistic, an outcome, a partnership) the AI writes must trace to an Evidence Library citation (Part 14) or the org's verified profile data. If no evidence exists, the AI writes a placeholder flag, never an invented number.
- **Human approval gate.** No AI-generated content reaches `SUBMITTED` status without passing through the Human Review Workflow (12.8) and, for chain-gated applications, the Approval Chain (Part 9).
- **Voice, not ventriloquism.** The AI writes *in the organization's voice*, learned from its own approved history — it does not impose a generic "AI voice" on every org's proposals.
- **Full audit trail.** Every generation, suggestion, acceptance, edit, and rejection is logged (12.9) so an org can always answer "what did the AI actually write vs. what did a human write or change."

---

# 12.1 The Proposal Workspace

## 12.1.1 Layout

```
┌────────────────────────────────────────────────────────────────────────┐
│  DOE STEM Access Initiative — Continuation Application                  │
│  Status: DRAFTING   Narrative Score: 78   Submission Readiness: 61%     │
├───────────────────┬──────────────────────────────────┬─────────────────┤
│  SECTION OUTLINE   │        EDITOR (active section)     │  AI ASSISTANT   │
│  ✔ Cover Letter    │  ## Statement of Need               │  Mode: Draft    │
│  ✔ Need Statement  │                                     │  ┌────────────┐│
│  ◐ Goals/Objectives│  Riverside Youth Development serves │  │ Suggest    ││
│  ○ Methodology      │  1,240 K-8 students across 4 Title  │  │ next para  ││
│  ○ Evaluation Plan  │  I schools in Riverside County...   │  └────────────┘│
│  ○ Org Capacity     │                                     │  Evidence used:│
│  ○ Sustainability   │  [cursor]                           │  • Enrollment  │
│  ○ Budget Narrative │                                     │    report 2026 │
│  ○ Attachments      │                                     │  • Prior DOE   │
│                     │                                     │    outcomes    │
│  Word count: 412/800│                                     │    data        │
└───────────────────┴──────────────────────────────────────┴─────────────────┘
```

## 12.1.2 Section-Level State

Every proposal section is a first-class object, not just a text blob, so it can independently carry status, assignment, comments (Part 16), and AI generation history:

```
ProposalSection
 ├── section_id
 ├── application_id
 ├── section_type          NEED_STATEMENT | GOALS_OBJECTIVES | METHODOLOGY |
 │                          EVALUATION_PLAN | ORG_CAPACITY | SUSTAINABILITY |
 │                          BUDGET_NARRATIVE | CUSTOM
 ├── required               bool (from Requirements Engine, Part 11)
 ├── word_or_page_limit
 ├── current_content        (versioned, see 12.10)
 ├── status                 NOT_STARTED | AI_DRAFTED | IN_PROGRESS |
 │                          NEEDS_REVIEW | APPROVED
 ├── assigned_user_id        → Part 16 assignments
 ├── narrative_score_id      → 12.6
 └── generation_history: [GenerationEvent]   → 12.9
```

---

# 12.2 Writing Modes

The AI Assistant operates in five explicit, user-selected modes — never a single undifferentiated "write for me" button — because drafting, improving, and compliance-checking are different cognitive tasks with different guardrails.

## 12.2.1 Draft Mode

Generates original section content from evidence, org profile, and funder requirements. Always produces a **first draft that a human must complete**, not a finished submission.

```
Input:  Section = Need Statement, Opportunity = DOE STEM Access,
        Evidence = [Enrollment report 2026, District partnership MOU,
                     Prior program outcomes 2024-25]
Output:
"Riverside Youth Development serves 1,240 K-8 students across four
Title I elementary schools in Riverside County, where only 34% of
third-graders met state STEM proficiency benchmarks in the 2025-26
school year [Enrollment Report 2026, p.3]. Through our partnership
with Riverside Unified School District [District MOU, 2024], our
STEM Access program has already demonstrated a 22-point proficiency
gain among 180 participating students [Outcomes Report 2024-25]..."

⚠ Placeholder: [FUNDING GAP STATISTIC NEEDED] — no evidence found for
  county-wide STEM funding gap; do not submit until sourced or removed.
```

## 12.2.2 Improve Mode

Takes existing human- or AI-written content and strengthens clarity, structure, and persuasiveness without introducing new factual claims. Improve Mode is diff-based — it never silently replaces text.

```
BEFORE: "Our program has helped a lot of students improve their
grades and we think it's really made a difference in the community."

AFTER (suggested): "Our program has served 180 students with a
documented 22-point proficiency gain [Outcomes Report 2024-25],
directly advancing the district's STEM equity goals."

Rationale: Replaced vague claims ("a lot of students," "really made
a difference") with the specific, evidence-backed figure already
approved elsewhere in your Evidence Library.
```

## 12.2.3 Compliance Mode

Cross-checks a section against the funder's extracted requirements (Part 11 Requirements Engine) and flags gaps — it edits nothing on its own, only annotates.

```
COMPLIANCE CHECK — Methodology Section
────────────────────────────────────────────────────
✔ Addresses required element: "evidence-based curriculum" 
✔ Addresses required element: "logic model or theory of change"
✘ Missing required element: "description of fidelity monitoring
  plan" (NOFO §IV.2.c) — not found in current draft
⚠ Word count: 612 / 750 limit — within range but 82% utilized
```

## 12.2.4 Executive Mode

Generates a condensed, board/leadership-facing summary of the full application — for internal approval packets (Part 9.2.3 Decision Packets), not for funder submission.

```
EXECUTIVE SUMMARY (auto-generated for Approval Chain Step 3)
──────────────────────────────────────────────────────────
Ask: $310,000 over 12 months, DOE STEM Access continuation
Key claims: 1,240 students served, 22-point proficiency gain in
prior cycle, partnership with Riverside USD
Narrative Score: 78/100 (Strong — see full breakdown)
Open risks: 1 placeholder (funding-gap statistic), match
requirement 10% not yet fully allocated in budget (Part 13)
```

## 12.2.5 Reviewer Mode

Generates structured, section-by-section reviewer feedback as if the funder's own reviewer were scoring the application against a typical federal-style rubric — used internally to pressure-test before submission, ties directly into the Human Review Workflow (12.8).

```
REVIEWER MODE — Simulated External Review
──────────────────────────────────────────────────────
Need Statement:       9/10  "Well-evidenced, specific to service area."
Goals & Objectives:    7/10  "Objectives are SMART but timeline for
                              Objective 2 seems aggressive given
                              stated staffing."
Methodology:           6/10  "Strong curriculum description; fidelity
                              monitoring plan absent (see Compliance
                              Mode flag)."
Evaluation Plan:       8/10  "Clear metrics, consider adding a
                              comparison/control framing."
──────────────────────────────────────────────────────
Simulated overall: 30/40 (75th percentile vs. typical funded
applications in the Knowledge Engine's federal STEM corpus)
```

---

# 12.3 Voice Engine

## 12.3.1 How Voice Is Learned

The Voice Engine builds a per-organization writing profile from the org's own approved, submitted history — never from a generic template — so AI output reads like the org actually writes, not like every other nonprofit's AI-generated grant.

```
OrgVoiceProfile
 ├── organization_id
 ├── trained_on_document_ids: [document_id]   (only APPROVED, SUBMITTED
 │                                              content — never drafts or
 │                                              rejected content)
 ├── tone_parameters: { formality: 0-100, sentence_length_avg,
 │                       first_person_plural_usage_rate,
 │                       data_density_per_paragraph }
 ├── recurring_phrases: [string]        org's authentic language
 │                                       ("we believe every child deserves")
 ├── banned_phrases: [string]           → 12.4
 ├── preferred_terminology: [{ generic: "clients", org_term: "families" }]
 └── last_retrained_at
```

## 12.3.2 Retraining Cadence

The Voice Engine retrains after every newly `SUBMITTED` application (adding fresh approved content) and can be manually retrained by a Grant Director after major organizational voice/branding changes (e.g., a rebrand, a new Executive Director with a different communication style).

---

# 12.4 Voice Protection Rules

Voice Protection is the guardrail layer that prevents the AI from drifting the org's authentic voice toward generic "AI-sounding" text, and from ever overriding organizational facts with plausible-sounding fabrications.

## 12.4.1 Protection Rules

| Rule | Enforcement |
|---|---|
| No fabricated statistics | Any numeric claim must resolve to an Evidence Library citation; unresolvable numbers become explicit placeholders (12.2.1), never invented |
| No fabricated partnerships or programs | Named entities (partner orgs, program names) are validated against the org's verified profile and Evidence Library; unknown entities are flagged, not written |
| No overwritten organizational terminology | `preferred_terminology` substitutions are enforced post-generation (e.g., always "families," never "clients," if the org has configured that preference) |
| Banned phrase list | Org-configurable list of phrases the org has explicitly rejected in the past (via Improve Mode rejections, 12.8.2) are permanently blocked from future generation for that org |
| Tone consistency check | Generated content's tone parameters (12.3.1) are compared against the org's profile; a >2 standard deviation drift (e.g., suddenly very formal for an org with a warm, informal voice) triggers a self-flag before the content is even shown to the user |
| No cross-org bleed | An org's Voice Profile, Evidence Library, and banned phrases are never used to generate content for a different `organization_id` — enforced at the data-access layer, not just application logic |

## 12.4.2 Example: Voice Protection in Action

```
AI Draft Mode generates:
"Our organization leverages synergistic partnerships to maximize
programmatic impact across the community landscape."

Voice Protection self-flag:
⚠ Tone drift detected — generated text scores "high corporate
  jargon density" (0.81) vs. org's historical average (0.12).
  Regenerating with tone constraint applied...

Regenerated:
"We work closely with Riverside Unified School District and three
after-school partners to make sure every STEM Access student gets
support that actually reaches them, in and out of the classroom."
```

---

# 12.5 Section Generators

Each proposal section type has a dedicated generation strategy tuned to what funders actually expect and what evidence is relevant:

| Section | Primary Evidence Sources | Generation Approach |
|---|---|---|
| Need Statement | Demographic/needs data, prior outcomes, community assessments | Problem → data → org's unique positioning to address it |
| Goals & Objectives | Org's logic models, prior grant objectives (Knowledge Engine) | SMART-objective structuring, aligned to funder's stated outcome priorities |
| Methodology | Program curricula/models, staffing plans, evidence-based practice citations | Sequenced narrative: what happens, who does it, why this approach works (cites external evidence-based practice research where the org has it on file) |
| Evaluation Plan | Prior evaluation reports, data collection instruments on file | Metrics, data collection cadence, and (if available) comparison framing |
| Organizational Capacity | Staff bios, org chart, past award history, audited financials | Credibility narrative: track record, staffing adequacy, fiscal health |
| Sustainability | Funding diversification data (Part 19 Portfolio), strategic plan | Post-grant continuation plan grounded in the org's actual funding mix, not generic promises |
| Budget Narrative | Approved Budget Builder line items (Part 13) | Line-item justification narrative, generated directly from budget data — see 13.6 |

---

# 12.6 Narrative Score

## 12.6.1 Formula

```
NarrativeScore = 0.30·EvidenceDensity + 0.25·ClarityReadability
               + 0.20·RequirementAlignment + 0.15·VoiceConsistency
               + 0.10·PersuasivenessSignal
```

| Component | What It Measures |
|---|---|
| Evidence Density (30%) | Ratio of factual/data-backed claims to total claims made; penalizes vague, unsupported assertions |
| Clarity & Readability (25%) | Sentence complexity, jargon density, structural flow — tuned to funder-reviewer readability norms, not general web content standards |
| Requirement Alignment (20%) | Coverage of funder's extracted required elements (ties directly to Compliance Mode, 12.2.3) |
| Voice Consistency (15%) | Deviation from `OrgVoiceProfile` tone parameters (12.3.1) |
| Persuasiveness Signal (10%) | Pattern-matched against the Knowledge Engine's corpus of the org's own previously-*funded* (not just submitted) narrative structures |

## 12.6.2 Example

```
NARRATIVE SCORE — Methodology Section, DOE STEM Access
────────────────────────────────────────────────────
Evidence Density          85/100  × 30%  =  25.5
Clarity & Readability      74/100  × 25%  =  18.5
Requirement Alignment      67/100  × 20%  =  13.4   ⚠ fidelity plan missing
Voice Consistency          91/100  × 15%  =  13.7
Persuasiveness Signal      80/100  × 10%  =   8.0
────────────────────────────────────────────────────
SECTION SCORE: 79/100
Top improvement lever: Add fidelity monitoring plan
(+9 pts estimated if resolved)
```

Section scores roll up into an application-level Narrative Score shown in the workspace header (12.1.1), always paired with the single highest-leverage next action, never just a bare aggregate number.

---

# 12.7 Submission Readiness

Submission Readiness aggregates every quality and compliance signal across the whole application into one operational checklist — distinct from, and a prerequisite input to, the Submission Authorization Gate (Part 9.3), which is the hard governance boundary.

```
SUBMISSION READINESS — DOE STEM Access Initiative           61%
──────────────────────────────────────────────────────────────
✔ All required sections have content                (8/8)
◐ Narrative Score above org threshold (75)            6/8 sections
✘ Compliance Mode: 0 unresolved required-element gaps  1 open
✔ Budget Readiness Score ≥ 90 (Part 13.8)             94%
✘ All attachments uploaded and validated (Part 14.9)   4/6
✔ No unresolved placeholders                          0 open
◐ Human Review completed on all sections              5/8 reviewed
✘ Approval Chain not yet initiated                     (Part 9)
──────────────────────────────────────────────────────────────
Blocking items before chain can be initiated: 2 attachments,
1 compliance gap
```

Submission Readiness is a live, recalculating score — every edit, comment resolution, or upload immediately updates it, and it is the primary metric surfaced on the Portfolio pipeline view for anything in `DRAFTING`.

---

# 12.8 Human Review Workflow

## 12.8.1 Review Assignment

Every AI-touched section requires at minimum one human review action before it can move to `APPROVED` at the section level — a structural rule enforced independently of the application-level Approval Chain, providing defense-in-depth against AI content reaching submission unreviewed.

```
Section status flow:
NOT_STARTED → AI_DRAFTED → IN_PROGRESS (human editing)
    → NEEDS_REVIEW → APPROVED
                 │
                 └─(reviewer requests changes)─▶ IN_PROGRESS
```

## 12.8.2 Inline Diff Review

Reviewers see AI suggestions as accept/reject diffs, never as silent auto-applied edits:

```
┌────────────────────────────────────────────────────────────────┐
│  AI Suggestion (Improve Mode) — Paragraph 2                      │
│  ─ "helped a lot of students improve their grades"                │
│  + "served 180 students with a documented 22-point proficiency   │
│     gain"                                                          │
│                                                                    │
│  Evidence: Outcomes Report 2024-25                                 │
│                                                                    │
│  [ Accept ]   [ Reject ]   [ Edit Suggestion ]                    │
└────────────────────────────────────────────────────────────────┘
```

Rejecting a suggestion prompts an optional one-line reason ("too formal," "inaccurate," "prefer our original phrasing") — rejection reasons feed both the Voice Protection banned-phrase candidates (12.4.1) and the Knowledge Engine's model calibration (Part 22).

## 12.8.3 Reviewer Roles

Consistent with platform RBAC (Part 3): a **Grant Writer** can accept/reject AI suggestions on sections they're assigned; a **Grant Director** or **Program Manager** can perform section-level `APPROVED` sign-off; final application-level authorization still flows through the Approval Chain (Part 9) regardless of section-level approvals — section review is a quality gate, not a substitute for governance.

---

# 12.9 AI Audit Trail

Every generation event is logged immutably, matching the audit rigor established for Governance (Part 9.5):

```
GenerationEvent
 ├── event_id
 ├── section_id
 ├── mode                   DRAFT | IMPROVE | COMPLIANCE | EXECUTIVE | REVIEWER
 ├── model_version           (e.g., "grantpilot-draft-v4.2")
 ├── prompt_context_hash     (evidence IDs + org profile version used as input)
 ├── generated_content_snapshot
 ├── evidence_citations: [document_id]
 ├── requested_by_user_id
 ├── human_action            ACCEPTED | REJECTED | EDITED | IGNORED
 ├── human_edit_diff          nullable (if EDITED, the delta from AI output)
 └── generated_at
```

This enables an org to answer, for any submitted application, precisely: what percentage of final content originated from AI generation vs. human authorship, what evidence was cited, and every place a human changed the AI's output — a report increasingly requested by boards and, in some federal contexts, by funders themselves regarding AI-assisted grant writing disclosure.

---

# 12.10 Edge Cases & Failure Modes

| Scenario | System Behavior |
|---|---|
| No evidence exists for a claim the funder's NOFO effectively requires | AI writes an explicit placeholder + flags it in Submission Readiness; never fabricates to fill the gap |
| Org's Voice Profile is thin (new org, < 3 submitted applications) | Falls back to a neutral, plain, evidence-forward default voice with a banner: "Voice learning improves after your first few submissions" |
| Two reviewers give conflicting Accept/Reject on the same suggestion (sequential review) | Last decision wins but both are retained in `GenerationEvent` history with reviewer identity — no silent overwrite |
| AI Draft Mode is asked to write a section with zero relevant Evidence Library content at all | Generates a structural skeleton (headers, guiding questions) rather than prose, explicitly labeled "Outline only — no evidence available to draft narrative" |
| A funder-required element doesn't map to any of the seven standard section generators | `CUSTOM` section type supports free-form Draft Mode with the same evidence-citation and Voice Protection rules applied |

# End of Part 12

---

# Part 13 — Budget Builder & Financial Intelligence

# 13.0 Purpose

The Budget Builder turns line-item financial planning into a governed, evidence-linked, funder-compliant artifact — treated with the same rigor as the narrative (Part 12), because a rejected or clawed-back budget is as damaging as a rejected proposal. Every number in a submitted budget must be traceable, every match commitment verifiable, and every submission gated by a Finance-specific approval step distinct from programmatic sign-off.

---

# 13.1 Budget Categories

## 13.1.1 Standard Category Taxonomy

GrantPilot models budgets using the standard federal cost-category taxonomy (compatible with SF-424A/OMB Uniform Guidance structure) so budgets translate cleanly regardless of funder format:

| Category | Includes | Common Rules Modeled |
|---|---|---|
| Personnel | Salaries for staff time charged to the award | % FTE allocation, must tie to time-and-effort certification (Part 20 post-award) |
| Fringe Benefits | Payroll taxes, health insurance, retirement match | Applied as org's negotiated or de minimis fringe rate against Personnel |
| Travel | Staff travel, mileage, conference attendance tied to program delivery | Per-diem/mileage rate validation against org policy or federal GSA rates |
| Equipment | Single-item purchases above the org's/funder's capitalization threshold (commonly $5,000) | Threshold-aware: below threshold auto-routes to Supplies instead |
| Supplies | Consumables, program materials | — |
< Contractual | Subcontracts, consultants, subrecipients | Triggers Subrecipient Monitoring requirements (Part 20) above a dollar threshold |
| Construction | Renovation/construction costs (rare, program-dependent) | Often explicitly disallowed by funder — flagged if used against a NOFO that prohibits it |
| Other Direct Costs | Costs not fitting above categories (participant incentives, printing) | — |
| Indirect Costs | Overhead allocation | Computed via 13.4, capped by funder policy or NICRA |

## 13.1.2 Budget Line Item Object

```
BudgetLineItem
 ├── line_item_id
 ├── budget_id
 ├── category                (13.1.1 taxonomy)
 ├── description              "Program Coordinator, 0.5 FTE"
 ├── unit_cost, quantity, total_cost
 ├── funding_source           GRANT | MATCH_CASH | MATCH_IN_KIND
 ├── year                      (for multi-year budgets, 13.5)
 ├── justification_text        → narrative generator, 13.6
 ├── evidence_citation_ids: [document_id]   (e.g., salary schedule, quote)
 └── flagged_issues: [string]  (e.g., "exceeds funder's per-category cap")
```

---

# 13.2 Match Calculator

## 13.2.1 Match Requirement Modeling

Match requirements are pulled directly from the normalized `GrantOpportunity.match_requirement_pct` (Part 7.2.1) and modeled as a live-tracked obligation, not a one-time calculation:

```
MatchRequirement
 ├── application_id
 ├── required_match_pct        e.g., 10% (of total project cost, or of grant
 │                              amount — funder-specific basis, both supported)
 ├── match_basis                TOTAL_PROJECT_COST | GRANT_AMOUNT
 ├── required_match_amount      auto-computed
 ├── committed_cash_match
 ├── committed_in_kind_match
 └── shortfall                  auto-computed, live
```

## 13.2.2 Live Match Calculator Example

```
MATCH CALCULATOR — DOE STEM Access Initiative
─────────────────────────────────────────────────────
Requested grant amount:              $310,000
Match basis: 10% of TOTAL PROJECT COST
Total project cost:                  $344,444  (grant + match)
Required match:                      $34,444

Committed so far:
  Cash match (district contribution)    $18,000
  In-kind (volunteer tutoring hours)    $9,200
  ─────────────────────────────────────────────
  Total committed:                      $27,200

SHORTFALL: $7,244                       ⚠ Budget not submission-ready

Suggested actions:
  • Log 2 more district staff in-kind time entries (est. $4,100
    based on standard rate)
  • Or reduce total project scope to lower the match basis
```

The calculator recomputes on every change to committed match, and a non-zero shortfall is a hard blocking item in Submission Readiness (13.8) and Package Validation (Part 14.9), not just a warning.

---

# 13.3 In-Kind Contributions

## 13.3.1 Valuation Methods

| In-Kind Type | Valuation Method | Documentation Required |
|---|---|---|
| Volunteer time | Independent Sector's published value-of-volunteer-time rate (or org-specific documented rate), by skill level where applicable | Signed timesheet or sign-in log |
| Donated goods | Fair market value, documented by donor | Donor letter with itemized value, dated |
| Donated space/facilities | Comparable market rental rate for equivalent space | Appraisal or comparable lease documentation |
| Third-party professional services | Standard billing rate for the service donated (e.g., pro bono legal, accounting) | Donor letter on letterhead, stating service and value |

## 13.3.2 In-Kind Contribution Object

```
InKindContribution
 ├── contribution_id
 ├── application_id
 ├── type                   VOLUNTEER_TIME | DONATED_GOODS | DONATED_SPACE |
 │                          PROFESSIONAL_SERVICES
 ├── description
 ├── donor_name
 ├── valuation_method
 ├── valuation_amount
 ├── documentation: [document_id]      → Evidence Library, Part 14
 ├── verification_status     PENDING | DOCUMENTED | VERIFIED
 └── date_range
```

Every in-kind line requires `VERIFIED` documentation status before it counts toward the Match Calculator's committed total — an undocumented pledge is tracked (visible as `PENDING`) but does not close the match shortfall, preventing budgets from looking artificially complete.

---

# 13.4 Indirect Costs

## 13.4.1 Rate Determination

```
IndirectCostConfig
 ├── organization_id
 ├── rate_type              NEGOTIATED_NICRA | DE_MINIMIS_10PCT | FUNDER_CAPPED |
 │                          NONE_CLAIMED
 ├── negotiated_rate_pct     nullable (from org's federally negotiated NICRA)
 ├── nicra_expiration_date   nullable
 ├── base_type               MTDC | TOTAL_DIRECT_COSTS | SALARIES_WAGES
 └── funder_cap_pct          nullable (if the specific NOFO caps indirect
                              below the org's negotiated rate)
```

MTDC (Modified Total Direct Costs) base is computed automatically by excluding the standard exclusions (equipment, capital expenditures, the portion of subcontracts above $25,000, participant support costs) per Uniform Guidance §200.1, so the org never has to manually recompute the base by hand.

## 13.4.2 Example

```
INDIRECT COST CALCULATION — DOE STEM Access Initiative
──────────────────────────────────────────────────────
Org's negotiated rate (NICRA, expires 2027-06-30):     15% de minimis alt.
Rate type applied:                                       DE_MINIMIS_10PCT
  (Funder's NOFO caps indirect at 10% — lower of org rate
   and funder cap always applies; flagged for awareness)

MTDC base:
  Personnel                $145,000
  Fringe                    $38,700
  Supplies                  $12,000
  Contractual (< $25K excl. threshold, fully included)  $8,000
  ─────────────────────────────────────────────────────
  MTDC Base:                $203,700

Indirect Costs (10% × MTDC):                             $20,370
```

A funder cap below the org's negotiated NICRA rate is always surfaced explicitly (as above) — this is a common, easy-to-miss source of under-recovered overhead, and GrantPilot treats making it visible as a core value proposition rather than silently applying the lower number without comment.

---

# 13.5 Multi-Year Budgeting

## 13.5.1 Multi-Year Budget Object

```
Budget
 ├── budget_id
 ├── application_id
 ├── total_years             1-5
 ├── year_budgets: [YearBudget]
 └── cumulative_totals_by_category

YearBudget
 ├── year_number              1, 2, 3...
 ├── period_start, period_end
 ├── line_items: [BudgetLineItem]
 ├── escalation_applied_pct   (e.g., 3% annual salary escalation from Year 1)
 └── year_total
```

## 13.5.2 Multi-Year View Example

```
MULTI-YEAR BUDGET — Gates Early Literacy (3-Year Proposal)
─────────────────────────────────────────────────────────────────
                    Year 1       Year 2       Year 3       Total
Personnel          $180,000    $185,400     $190,962    $556,362
  (3% annual escalation applied Year 2+)
Fringe              $48,600     $50,058      $51,560    $150,218
Supplies            $15,000     $12,000      $10,000     $37,000
Contractual         $25,000     $25,000      $25,000     $75,000
Indirect (10%)      $26,860     $27,246      $27,752     $81,858
─────────────────────────────────────────────────────────────────
TOTAL               $295,460    $299,704     $305,274    $900,438
```

Multi-year budgets carry forward evidence citations and justification narratives year-over-year, with only the deltas (escalation, planned scope changes) requiring new narrative — the AI narrative generator (13.6) explicitly writes "Year 2 and 3 reflect a standard 3% cost-of-living escalation; no change in scope" rather than regenerating boilerplate from scratch each year.

---

# 13.6 Budget Narrative Generator

## 13.6.1 Generation Approach

The Budget Narrative Generator produces line-item justification text directly from `BudgetLineItem` data — it is the one section generator (12.5) with the tightest evidence coupling, since every sentence maps to a specific number already entered in the Budget Builder, eliminating the common failure mode of a budget narrative that doesn't match the budget spreadsheet.

## 13.6.2 Example

```
BUDGET NARRATIVE — Personnel (auto-generated from line items)
──────────────────────────────────────────────────────────────
"Personnel costs total $180,000 in Year 1, consisting of a 0.5 FTE
Program Coordinator ($38,000, salary schedule on file) and a 1.0 FTE
Lead Instructor ($52,000), both dedicated to direct program delivery,
plus 0.2 FTE of Finance Director time ($15,000) allocated to grant
compliance and reporting. Fringe benefits are calculated at the
org's standard rate of 27% ($48,600), consistent with the org-wide
fringe policy on file."

Evidence used: Salary Schedule FY26, Fringe Benefit Policy v3
Flags: None — all figures reconcile with Budget Builder line items
```

If a narrative claim would ever diverge from the underlying budget number (e.g., a human manually edits the narrative text after a line item changes), a reconciliation check flags the mismatch before submission: *"Narrative states $180,000 but current Personnel total is $184,000 — regenerate or update?"*

---

# 13.7 Finance Approval Workflow

## 13.7.1 Finance-Specific Gate

Budgets flow through the same Approval Chain machinery as applications (Part 9) but with a dedicated Finance step that cannot be skipped or satisfied by a non-Finance role, enforcing segregation of duties per the Governance Rules Engine (Part 9.4.3):

```
Budget submitted for internal review
        │
        ▼
Finance Manager review (role:finance_manager, required — cannot be
the same individual who authored the budget's line items, per
Segregation of Duties rule, Part 9.4.3)
        │
        ├── Validates match calculation (13.2)
        ├── Validates indirect cost rate application (13.4)
        ├── Confirms in-kind documentation status (13.3)
        └── Checks against org's Chart of Accounts mapping (Part 20
             integrations, for post-award actuals tracking)
        │
        ▼
Finance sign-off → Budget status: FINANCE_APPROVED
        │
        ▼
Joins the application's full Approval Chain (Part 9) as a required
artifact for Program Director / Executive Director / Board steps
```

## 13.7.2 Finance Review Panel Example

```
FINANCE REVIEW — DOE STEM Access Initiative Budget
─────────────────────────────────────────────────────
✔ Match requirement satisfied (10% required, 10.2% committed)
✔ Indirect cost rate correctly applies lower of NICRA/funder cap
⚠ 2 in-kind contributions still PENDING documentation ($4,100)
✔ No line item exceeds funder's per-category caps
✔ Author ≠ Finance approver (segregation of duties satisfied)

Decision: [ Approve ]  [ Request Changes ]  [ Reject ]
```

---

# 13.8 Budget Readiness Score

```
BudgetReadinessScore = 0.30·MatchFullyCommitted + 0.25·NoCapViolations
                      + 0.20·DocumentationComplete + 0.15·NarrativeReconciled
                      + 0.10·FinanceApprovalObtained
```

```
BUDGET READINESS — DOE STEM Access Initiative              94%
──────────────────────────────────────────────────────────────
✔ Match fully committed                                30/30
✔ No category cap violations                            25/25
◐ Documentation complete (in-kind pending, 13.3)         16/20
✔ Narrative reconciled with line items                   15/15
✔ Finance approval obtained                               10/10 (pending
    only the in-kind docs above)
```

Budget Readiness feeds directly into the application-level Submission Readiness score (12.7) as one weighted input, keeping financial and narrative quality visible as distinct but integrated signals.

---

# 13.9 Financial Audit Trail

Consistent with the platform's append-only audit principle (Part 9.5): every `BudgetLineItem` change, match commitment, indirect rate application, and Finance decision is logged with actor, timestamp, before/after values, and — for submitted budgets — a hash-verified snapshot at the moment of `AUTHORIZED_FOR_SUBMISSION`, so a subsequent audit (internal, board, or funder Single Audit per Part 20) can reconstruct exactly what was represented and by whom, at any point in the budget's history.

---

# 13.10 Data Model Summary

```
Budget 1───* YearBudget 1───* BudgetLineItem
Budget 1───1 MatchRequirement
Budget 1───* InKindContribution
Budget 1───1 IndirectCostConfig (resolved from Organization + Opportunity)
Budget 1───1 BudgetReadinessScore
Budget 1───* FinanceApprovalDecision
```

---

# 13.11 Edge Cases & Failure Modes

| Scenario | System Behavior |
|---|---|
| Funder caps indirect below org's negotiated NICRA | Lower cap applied automatically, explicit variance note surfaced (13.4.2) rather than silently absorbed |
| In-kind pledge documentation never arrives before deadline | Match Calculator shows a persistent shortfall; Submission Readiness blocks; org must either secure alternate match or reduce project scope — no override that hides the shortfall |
| Multi-year budget's Year 2 requires a scope change mid-award | Creates a `BudgetAmendment` object routed through the same Finance + Approval Chain gate as the original (Part 9.4.3 Dual Control on Amendments) |
| Org has no negotiated NICRA and doesn't elect de minimis | `rate_type = NONE_CLAIMED`; indirect line is $0, flagged as a deliberate org choice (common for very small orgs where the 10% de minimis paperwork isn't yet worth it) rather than an error |
| Personnel line item's FTE % change conflicts with time-and-effort data post-award | Surfaced in Post-Award Compliance Monitoring (Part 20.4), not silently reconciled |

# End of Part 13

---

# Part 14 — Document Intelligence & OCR

# 14.0 Purpose

Document Intelligence is the trust layer beneath every evidence-based claim in GrantPilot: it ingests raw files (PDFs, scans, photos, Word docs), extracts and classifies their content, makes them searchable and citable, and governs their entire lifecycle from upload through expiration — so that "evidence-based AI" (Part 12) has something real to point to.

---

# 14.1 Document Lifecycle

```
UPLOAD ──▶ VIRUS/MALWARE SCAN ──▶ CLASSIFICATION (14.3) ──▶ OCR PIPELINE (14.4)
                                                                    │
                                                                    ▼
                                                          FIELD EXTRACTION
                                                                    │
                                                                    ▼
                                                          INDEXING (search +
                                                          Evidence Library, 14.5)
                                                                    │
                              ┌─────────────────────────────────────┤
                              ▼                                     ▼
                    VERSION CONTROL (14.6)              EXPIRATION TRACKING (14.7)
                              │                                     │
                              └──────────────────┬──────────────────┘
                                                  ▼
                                        ACTIVE (usable as evidence)
                                                  │
                              ┌───────────────────┼───────────────────┐
                              ▼                   ▼                   ▼
                        SUPERSEDED         EXPIRED (needs         ARCHIVED
                        (new version       renewal)               (retained for
                        uploaded)                                 audit, read-only)
```

## 14.1.1 Document Object

```
Document
 ├── document_id
 ├── organization_id
 ├── filename, mime_type, file_size, storage_uri  (14.2)
 ├── classification: { type, confidence }           (14.3)
 ├── ocr_status                PENDING | PROCESSING | COMPLETE | FAILED
 ├── extracted_text
 ├── extracted_fields: [{ field, value, confidence }]
 ├── version_number, prior_version_id               (14.6)
 ├── expiration_date            nullable             (14.7)
 ├── status                     ACTIVE | SUPERSEDED | EXPIRED | ARCHIVED
 ├── uploaded_by_user_id
 ├── evidence_tags: [tag]                            (14.5)
 └── linked_claims: [{ application_id, section_id }]  (where this doc is cited)
```

---

# 14.2 Secure Storage Architecture

- **Encryption at rest**: AES-256, per-org envelope encryption keys, so a storage-layer breach cannot be decrypted without the org-specific key material (rotated per Part 21 security architecture).
- **Encryption in transit**: TLS 1.3 for all upload/download paths, including OCR pipeline internal transfers.
- **Org-isolated storage partitions**: every document lives under a storage path scoped by `organization_id`, with access-control validated at both the storage-bucket policy layer and the application layer — a defense-in-depth mirror of the org-isolation principle applied throughout the platform (Part 9.0, Part 7.0).
- **Signed, time-limited URLs**: documents are never served via permanent public links; every access generates a short-lived signed URL scoped to the requesting user's session and permissions.
- **Retention & deletion**: documents follow the org's configured retention policy (default: retain for 7 years post-award-closeout for federal awards, per Uniform Guidance record retention requirements); deletion requests are soft-deleted with a recovery window before permanent purge, and permanent purges are logged in the audit trail.

---

# 14.3 Classification Engine

## 14.3.1 Document Type Taxonomy

| Category | Examples |
|---|---|
| Legal/Governance | IRS 501(c)(3) determination letter, bylaws, Articles of Incorporation, board roster |
| Financial | Audited financial statements, Form 990, current-year operating budget, NICRA |
| Compliance/Certifications | Insurance certificates, licenses, accreditations, non-discrimination policy |
| Program Evidence | Outcomes reports, evaluation studies, demographic/needs data |
| Partnership Evidence | MOUs, letters of support, subrecipient agreements |
| Personnel | Staff resumes/bios, job descriptions, salary schedules |
| Funder Correspondence | NOFOs/RFPs (ingested via Part 7), award letters, amendment notices |
| Submission Artifacts | Generated proposal drafts, submission confirmations |

## 14.3.2 Classification Pipeline

```
def classify(document):
    text = extracted_text_or_ocr(document)
    embedding = embed(text[:2000])  # header/first-page signal is highest value
    candidate = nearest_neighbor_classifier(embedding, taxonomy_centroids)
    keyword_boost = keyword_match(text, TYPE_KEYWORD_MAP[candidate.type])
    confidence = blend(candidate.similarity, keyword_boost)
    if confidence < 0.75:
        return Classification(type=candidate.type, confidence=confidence,
                               status="NEEDS_REVIEW")
    return Classification(type=candidate.type, confidence=confidence,
                           status="CONFIRMED")
```

Low-confidence classifications are never silently filed — they land in a lightweight triage queue ("3 documents need a type confirmed") rather than being miscategorized invisibly, which would otherwise poison downstream evidence citation and expiration tracking.

---

# 14.4 OCR Pipeline

## 14.4.1 Pipeline Stages

```
Raw file (PDF/image/scan)
        │
        ▼
Format detection (native-text PDF vs. scanned image vs. photo)
        │
   ┌────┴─────┐
   ▼           ▼
Native text    OCR engine (layout-aware: tables, forms, multi-column)
extraction          │
   │                ▼
   │          Per-word/per-field confidence scoring
   │                │
   └────────┬───────┘
            ▼
   Structured field extraction (document-type-specific templates,
   e.g., 990 form fields, audited financials line items, NICRA
   rate + effective dates)
            │
            ▼
   Human-in-the-loop correction queue (fields below 85% confidence)
            │
            ▼
   Final extracted_text + extracted_fields committed to Document
```

## 14.4.2 Human-in-the-Loop Correction Example

```
OCR REVIEW — Negotiated Indirect Cost Rate Agreement (NICRA)
─────────────────────────────────────────────────────────────
Field: negotiated_rate_pct        Extracted: "1S%"    Confidence: 41% ⚠
  [ Correct: 15% ]  [ Correct: 18% ]  [ Enter manually: ____ ]

Field: effective_date              Extracted: "07/01/2026"  Confidence: 96% ✔
Field: expiration_date             Extracted: "06/30/2027"  Confidence: 96% ✔
```

Corrections made by a human are fed back as fine-tuning signal for that document-type template's extraction model on an org-and-platform level (aggregated, anonymized per Part 22 boundaries), improving future OCR accuracy for the same funder/agency form formats over time.

---

# 14.5 Evidence Library

## 14.5.1 Purpose

The Evidence Library is the curated, tagged, reusable layer on top of raw Documents — it's what Draft Mode (Part 12.2.1) actually queries when writing narrative, so a claim always resolves to a specific, citable fact rather than an entire uploaded PDF.

```
EvidenceItem
 ├── evidence_id
 ├── organization_id
 ├── source_document_id
 ├── claim_type              STATISTIC | OUTCOME | PARTNERSHIP | CERTIFICATION |
 │                           TESTIMONIAL | CAPACITY_FACT
 ├── claim_text               "180 students demonstrated a 22-point
 │                              proficiency gain in the 2024-25 program year"
 ├── source_citation           "Outcomes Report 2024-25, p.4"
 ├── program_area_tags: [tag]
 ├── reusability_scope         ANY_APPLICATION | FUNDER_SPECIFIC | EXPIRED
 ├── last_used_in: [application_id]
 └── verified_by_user_id       (human who confirmed this is accurate and
                                 current before it entered the library)
```

## 14.5.2 Evidence Reuse Example

```
EVIDENCE LIBRARY SEARCH — "STEM proficiency gain"
──────────────────────────────────────────────────────
1. "180 students demonstrated a 22-point proficiency gain..."
   Source: Outcomes Report 2024-25 · Used in 3 prior applications
   Last used: NEA Arts Access Grant (2025, AWARDED)

2. "34% of third-graders met state STEM benchmarks countywide..."
   Source: District Needs Assessment 2026 · Used in 1 prior application

[ Insert into current section ]   [ View full source document ]
```

Every reuse links back to `last_used_in`, giving staff (and the AI) visibility into which evidence has a track record in *funded* applications specifically — feeding the Narrative Score's Persuasiveness Signal (Part 12.6.1).

---

# 14.6 Version Control

## 14.6.1 Versioning Model

Every document revision creates a new immutable version rather than overwriting content, mirroring the platform-wide "corrections are new events" audit principle:

```
DocumentVersion
 ├── version_id
 ├── document_id
 ├── version_number
 ├── uploaded_by_user_id
 ├── change_summary            (required for manual re-uploads: "Updated
 │                               with FY26 audited figures")
 ├── diff_from_prior            (text diff for OCR'd content, where applicable)
 └── created_at
```

## 14.6.2 Rollback & Diff View

```
AUDITED FINANCIALS — Version History
──────────────────────────────────────────────────────
v3 (current)   Uploaded 2026-07-01   "FY25 audit, final"
v2             Uploaded 2026-03-15   "FY25 audit, draft — auditor
                                       adjustments pending"
v1             Uploaded 2025-01-10   "FY24 audit, final"

[ View Diff v2 → v3 ]   [ Restore v2 as current ]  (creates v4, does
                                                      not delete v3)
```

Restoring a prior version never deletes history — it creates a new version that happens to match the restored content, preserving a complete, tamper-evident chain.

---

# 14.7 Expiration & Renewal Tracking

## 14.7.1 Expiration Rules by Document Type

| Document Type | Typical Expiration | Renewal Signal |
|---|---|---|
| Insurance certificates | Policy period end date (extracted field) | 60/30/7-day advance alerts |
| Audited financial statements | 18 months after fiscal year end (funder-relevance window, configurable) | Alert when a new fiscal year audit becomes due |
| NICRA | Negotiated expiration date (extracted field) | 90-day advance alert (renegotiation takes time) |
| Board roster | 12 months since last confirmed current (no hard expiration, staleness-based) | Annual confirmation nudge |
| Licenses/accreditations | Certificate expiration date | 60/30-day advance alerts |
| 501(c)(3) determination letter | Does not expire | No expiration tracking; flagged only if IRS status ever changes (rare, monitored via EIN lookup) |

## 14.7.2 Expiration Dashboard

```
DOCUMENT EXPIRATION STATUS — Riverside Youth Development
──────────────────────────────────────────────────────────
🔴 General Liability Insurance          Expired 4 days ago
🟡 NICRA                                 Expires in 62 days
🟡 D&O Insurance                         Expires in 28 days
🟢 Audited Financials (FY25)             Current through Dec 2026
🟢 501(c)(3) Determination                No expiration
──────────────────────────────────────────────────────────
⚠ 1 expired document is cited as evidence in 2 active applications
  (NEA Arts Access, DOE STEM Continuation) — renewal recommended
  before submission.
```

An expired document does not retroactively invalidate a already-`SUBMITTED` application, but it **does** block new citations of that document in Draft Mode (Part 12.2.1) and appears as a blocking item in Package Validation (14.9) for any application still in `DRAFTING`.

---

# 14.8 Attachment Manager

## 14.8.1 Per-Application Attachment Checklist

Attachment requirements are derived from the Requirements Engine (Part 11) and rendered as a concrete, trackable checklist rather than a paragraph buried in a NOFO:

```
AttachmentRequirement
 ├── requirement_id
 ├── application_id
 ├── document_type_required     (14.3.1 taxonomy)
 ├── format_constraints          { max_pages, max_file_size_mb,
 │                                 allowed_mime_types, naming_convention }
 ├── satisfied_by_document_id    nullable
 └── status                      MISSING | ATTACHED | FORMAT_INVALID | EXPIRED
```

## 14.8.2 Example

```
ATTACHMENT MANAGER — DOE STEM Access Initiative
──────────────────────────────────────────────────────
✔ 501(c)(3) Determination Letter        Attached (PDF, 1 page)
✔ Board Roster                          Attached (PDF, 2 pages)
✔ Audited Financials (most recent)      Attached (PDF, 34 pages)
✘ Letters of Support (2 required)        1 of 2 attached
✘ Indirect Cost Rate Agreement           FORMAT_INVALID
    Uploaded as .docx — funder requires .pdf per NOFO §VI.3
🔴 Insurance Certificate                 EXPIRED (see 14.7.2)
──────────────────────────────────────────────────────
3 blocking issues before this application can pass Package
Validation (14.9).
```

---

# 14.9 Package Validation

## 14.9.1 Pre-Submission Validation

Package Validation is the final document-layer check run immediately before an application enters the Approval Chain (Part 9) and again immediately before submission (Part 9.3), catching mechanical failures that have nothing to do with narrative or budget quality but sink applications just as reliably:

```
PACKAGE VALIDATION — DOE STEM Access Initiative
──────────────────────────────────────────────────────
✔ All required attachments present and format-valid
✔ No expired documents cited in final package
✔ Page limits respected on all narrative sections
✔ File naming convention matches funder spec
    (e.g., "OrgName_SectionName_2026.pdf")
✔ Total package size under funder's upload limit (25MB)
✔ No orphaned evidence citations (every cited claim resolves to
  an attached or referenced document)
──────────────────────────────────────────────────────
PACKAGE VALIDATION: PASSED — ready for Approval Chain
```

## 14.9.2 Validation Failure Example

```
PACKAGE VALIDATION — NEA Arts Access Grant                 FAILED
──────────────────────────────────────────────────────────────
✘ Methodology section: 6 pages (limit: 5)
✘ Budget Narrative cites "Salary Schedule FY26" but that document
  is not included in the attachment package — Grants.gov portals
  do not accept Evidence Library links, only actual file uploads
✔ All other checks passed
──────────────────────────────────────────────────────────────
2 blocking issues. Cannot proceed to Approval Chain until resolved.
```

The second failure type — evidence cited internally but never actually packaged for the funder — is a common real-world failure mode this validation is specifically designed to catch, since GrantPilot's internal Evidence Library links are invisible to a funder reading a submitted PDF packet.

---

# 14.10 Data Model Summary

```
Document 1───* DocumentVersion
Document 1───* EvidenceItem
Document *───* Application (via AttachmentRequirement / linked_claims)
Document 1───1 ExpirationRule (derived from classification type)
Application 1───* AttachmentRequirement
Application 1───1 PackageValidationResult
```

---

# 14.11 Edge Cases & Failure Modes

| Scenario | System Behavior |
|---|---|
| OCR confidence is uniformly low across an entire document (poor scan quality) | Document flagged `NEEDS_RESCAN`, human prompted to re-upload a clearer copy rather than proceeding on unreliable extracted text |
| A document is cited as evidence, then later superseded by a new version with materially different figures | All `linked_claims` referencing the old version are flagged for review in every application currently in `DRAFTING`/`PURSUING` — silent divergence between evidence and narrative is treated as a compliance risk |
| Funder requires a document format GrantPilot cannot natively export (e.g., a specific fillable government PDF form) | Attachment Manager supports "external form" mode: the requirement is tracked and validated for presence/format, but the form itself is completed outside GrantPilot and uploaded as the final artifact |
| Two documents classified identically are both marked as the "current" 501(c)(3) letter | Classification Engine enforces a single-current-per-type default per org for a defined set of types (legal/governance), prompting explicit resolution rather than allowing ambiguous duplicates |
| An Evidence Item's source document expires mid-application-drafting | Evidence Item is not deleted, but flagged `EXPIRED` and excluded from new Draft Mode suggestions until the source is renewed or the item is manually re-verified |

# End of Part 14

---

# Part 16 — Collaboration Platform

# 16.0 Purpose

Grant-seeking is never a solo activity — Grant Writers, Program Managers, Finance, Compliance, Executives, and often external partners (fiscal sponsors, subrecipients, consultants) all touch the same application at different times. The Collaboration Platform makes that coordination visible and safe: comments and mentions keep conversation attached to the exact content it's about, assignments create accountability, reviews structure quality gates, and external collaborator access extends the workspace without breaking org isolation.

---

# 16.1 Comments

## 16.1.1 Comment Object

Comments attach to any addressable object in the platform — a proposal section, a specific paragraph range, a budget line item, a document, or an entire application — rather than living in a disconnected general chat.

```
Comment
 ├── comment_id
 ├── organization_id
 ├── target_type          SECTION | TEXT_RANGE | BUDGET_LINE_ITEM |
 │                        DOCUMENT | APPLICATION | OPPORTUNITY
 ├── target_id
 ├── text_range_anchor      nullable { start_offset, end_offset, quoted_text }
 ├── author_user_id
 ├── body                   (supports @mentions, 16.2)
 ├── thread_id              (root comment or reply)
 ├── status                 OPEN | RESOLVED
 ├── resolved_by_user_id     nullable
 └── created_at, edited_at
```

## 16.1.2 Inline Comment Example

```
┌────────────────────────────────────────────────────────────────┐
│  "...our STEM Access program has already demonstrated a 22-      │
│   point proficiency gain among 180 participating students..."    │
│                                                          [3 💬]    │
├────────────────────────────────────────────────────────────────┤
│  💬 Sarah Chen (Finance Manager)                                  │
│     "Can we cite the specific report here? Compliance flagged    │
│      unsourced stats in the last submission."                    │
│                                                                    │
│  ↳ Marcus Webb (Grant Writer)                                     │
│     "Good catch — added citation to Outcomes Report 2024-25."     │
│                                                                    │
│  [ Resolve Thread ]                                                │
└────────────────────────────────────────────────────────────────┘
```

Resolving a thread does not delete it — resolved threads remain visible (collapsed) in the section's history, consistent with the platform's append-only audit posture, and a `RESOLVED` thread attached to a `TEXT_RANGE` that later changes is automatically re-flagged if the underlying text is edited again after resolution.

---

# 16.2 Mentions

## 16.2.1 Mention Resolution & Routing

```
@mention parsing:
  "@Sarah" → resolves to org members named Sarah (disambiguation
             prompt if multiple matches)
  "@finance-team" → resolves to a role-based group mention (all
             users with role:finance_manager in this org)
  "@external:jane@fiscalsponsor.org" → resolves to an External
             Collaborator (16.5), only if they already have scoped
             access to this specific object
```

A mention immediately generates a targeted notification (Part 10) at `MEDIUM` priority by default, escalated to `HIGH` if the mention occurs inside a comment marked "urgent" or attached to an item with an approaching SLA (Part 9.1).

## 16.2.2 Mention Feed

Every user has a personal "Mentions & Assignments" feed distinct from the general activity feed (16.7) — a filtered view guaranteeing nothing directed at them personally gets lost in organization-wide noise.

---

# 16.3 Assignments

## 16.3.1 Assignment Object

Assignments create ownership and accountability at the section, task, and document level — every unit of work in an active application has exactly one accountable owner at any given time, even if multiple people contribute.

```
Assignment
 ├── assignment_id
 ├── target_type            SECTION | ATTACHMENT_REQUIREMENT | BUDGET_LINE_ITEM |
 │                          REVIEW_TASK | DELIVERABLE (Part 20)
 ├── target_id
 ├── assigned_to_user_id
 ├── assigned_by_user_id
 ├── due_date                nullable
 ├── status                  ASSIGNED | IN_PROGRESS | COMPLETE | OVERDUE
 └── priority                LOW | MEDIUM | HIGH
```

## 16.3.2 Assignment Board Example

```
MY ASSIGNMENTS — Marcus Webb, Grant Writer
──────────────────────────────────────────────────────
🔴 Methodology section, DOE STEM                Due tomorrow
🟡 Resolve 2 comment threads, NEA Arts Access    Due in 3 days
🟢 Draft Sustainability section, Gates Literacy  Due in 9 days
✔ Attach Letters of Support, DOE STEM            Completed Jul 24
```

Reassignment preserves history (`prior_assignee_id` retained), and bulk reassignment is supported for the common real-world case of a Grant Writer going on leave mid-cycle — a Grant Director can reassign their entire open assignment queue in one action, each individual reassignment still logged separately.

---

# 16.4 Reviews

## 16.4.1 Review Request Object

Reviews are structured, closable review *rounds* distinct from ad hoc comments — they map directly onto the Human Review Workflow (Part 12.8) and Reviewer Mode (Part 12.2.5), giving quality gates a defined start and end rather than an open-ended comment thread.

```
ReviewRequest
 ├── review_id
 ├── application_id
 ├── scope                  FULL_APPLICATION | SPECIFIC_SECTIONS
 ├── section_ids: [section_id]   (if scoped)
 ├── requested_by_user_id
 ├── reviewer_user_ids: [user_id]
 ├── review_type             CONTENT | COMPLIANCE | EXECUTIVE | EXTERNAL_PEER
 ├── due_date
 ├── status                  REQUESTED | IN_PROGRESS | COMPLETE
 └── review_outcomes: [{ reviewer_id, verdict: APPROVE|CHANGES_REQUESTED,
                          comments: [comment_id] }]
```

## 16.4.2 Review Round Example

```
REVIEW REQUEST — DOE STEM Access Initiative (Full Application)
──────────────────────────────────────────────────────────────
Requested by: Marcus Webb (Grant Writer)     Due: Jul 24
Reviewers: Priya Nair (Program Manager), Sarah Chen (Finance Manager)

Priya Nair       ✔ APPROVE           "Strong narrative, ready."
Sarah Chen       ◐ CHANGES REQUESTED  "Budget narrative needs the
                                       in-kind documentation note
                                       (see comment thread)."
──────────────────────────────────────────────────────────────
Status: IN_PROGRESS — 1 of 2 reviewers complete
```

A `ReviewRequest` reaching full `COMPLETE` with all `APPROVE` verdicts is a prerequisite input to Submission Readiness (Part 12.7) — it is a quality signal, not itself the governance gate (which remains the Approval Chain, Part 9), keeping the same clean separation between operational quality workflows and structural governance used throughout the platform.

---

# 16.5 External Collaborators

## 16.5.1 Scoped Access Model

External Collaborators (fiscal sponsors, subrecipients, pro bono consultants, partner-org staff contributing a letter of support or joint section) get the most restrictive access tier in the platform's RBAC model (Part 3), scoped to specific objects rather than the org's workspace generally.

```
ExternalCollaboratorGrant
 ├── grant_id
 ├── organization_id           (the inviting org)
 ├── external_user_email
 ├── scoped_objects: [{ type: SECTION|DOCUMENT|APPLICATION, id }]
 ├── permissions               VIEW | COMMENT | EDIT   (per scoped object)
 ├── expires_at                 (time-boxed by default, e.g., 30 days)
 ├── invited_by_user_id
 └── status                    INVITED | ACTIVE | EXPIRED | REVOKED
```

## 16.5.2 Invitation & Guardrails

```
Grant Director invites external partner
        │
        ▼
System generates scoped invitation: "Jane Ortiz (Fiscal Sponsor)
can VIEW + COMMENT on 'Organizational Capacity' section of DOE
STEM Access Initiative only, expiring in 30 days"
        │
        ▼
Jane receives email invite → lightweight external account (no
full org membership, cannot see org's other applications, budgets,
Evidence Library, or Discovery feed)
        │
        ▼
Access auto-expires at expires_at; Grant Director can extend or
revoke early at any time; all actions logged with
"acted_as: EXTERNAL_COLLABORATOR" tag in the audit trail
```

External Collaborators can never be granted access to Budget line items, the Evidence Library, or any other application in the org by default — each grant is single-object-scoped and requires an explicit new grant to extend, preventing the common real-world failure of an external partner's access silently expanding over time.

---

# 16.6 Presence

## 16.6.1 Real-Time Presence Model

```
PresenceState (ephemeral, in-memory, not persisted to audit log)
 ├── user_id
 ├── organization_id
 ├── viewing_object: { type, id }
 ├── editing_range            nullable (live cursor position, for
 │                             concurrent section editing)
 ├── last_heartbeat_at
 └── status                    VIEWING | EDITING | IDLE
```

## 16.6.2 UI Example

```
┌────────────────────────────────────────────────────────────────┐
│  Methodology Section                    👥 Priya (viewing)       │
│                                          ✏️  Marcus (editing)     │
│                                                                    │
│  "Our evidence-based curriculum draws on..."                      │
│                                          ▏← Marcus's live cursor   │
└────────────────────────────────────────────────────────────────┘
```

## 16.6.3 Conflict Avoidance

Rather than silent last-write-wins overwrites, concurrent editing on the same paragraph range triggers a soft-lock warning: *"Marcus is currently editing this paragraph — your changes will be merged when they finish, or you can request they pause."* True simultaneous multi-cursor editing (Google-Docs-style operational transform) is supported at the paragraph level; section-level structural changes (reordering, deleting) require an exclusive lock to avoid destructive merge conflicts.

---

# 16.7 Activity Feed

## 16.7.1 Feed Scope Levels

| Scope | Shows |
|---|---|
| Application-level | Every comment, assignment, review, edit, and status change on one application |
| Organization-level | Cross-application activity: new opportunities discovered, applications entering/leaving stages, awards recorded |
| Personal | The user's own mentions, assignments, and watched-item activity (16.2.2) |

## 16.7.2 Example — Application Activity Feed

```
ACTIVITY — DOE STEM Access Initiative
──────────────────────────────────────────────────────────────
Jul 25, 2:14 PM   Marcus Webb resolved a comment thread on
                   Methodology section
Jul 25, 1:50 PM   Sarah Chen requested changes on Budget Narrative
                   (Finance Review, Part 13.7)
Jul 25, 11:02 AM  AI Drafting Agent generated Evaluation Plan
                   section (Draft Mode) — pending review
Jul 24, 4:30 PM   Priya Nair approved Full Application Review
                   (Part 16.4)
Jul 24, 9:15 AM   Jane Ortiz (External Collaborator) commented on
                   Organizational Capacity section
Jul 23, 3:40 PM   Application moved DRAFTING → status unchanged,
                   Narrative Score updated 71 → 78
```

Activity entries generated by AI actions (12.9 GenerationEvent) are visually distinguished from human actions in the feed, preserving the platform-wide principle that AI contribution is always transparent and never presented as indistinguishable from human work.

---

# 16.8 Data Model Summary

```
Organization 1───* Comment
Comment 1───* Comment (threaded replies)
Organization 1───* Assignment
Application 1───* ReviewRequest 1───* ReviewOutcome
Organization 1───* ExternalCollaboratorGrant
Application 1───* ActivityEvent
PresenceState (ephemeral, Redis-backed, not part of durable schema)
```

---

# 16.9 Edge Cases & Failure Modes

| Scenario | System Behavior |
|---|---|
| External Collaborator's access expires mid-edit | In-progress unsaved edits are preserved locally and surfaced to the inviting Grant Director as "Jane's access expired with unsaved comment text — extend access to let her finish?" rather than silently discarding contributed content |
| A user is @mentioned but has no permission to view the target object | Mention notification is suppressed and the mentioning user is warned inline: "Sarah doesn't have access to this budget — mention not delivered" rather than silently failing |
| Two reviewers submit conflicting verdicts (one Approve, one Changes Requested) on the same ReviewRequest | Both outcomes retained; ReviewRequest status remains `IN_PROGRESS` until every reviewer completes or the requester manually closes it with the conflict noted |
| A comment thread's anchored text is deleted entirely | Comment is preserved but re-anchors to the nearest surviving paragraph boundary with a "quoted text no longer present" indicator, never silently orphaned or deleted |
| An org tries to grant an External Collaborator access to the Evidence Library or another application | Blocked at the permission layer with an explicit error — External Collaborator scope is a hard ceiling, not a default that happens to be narrow |

# End of Part 16

---

# End of Mid-Section Restorations
