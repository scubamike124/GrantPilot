# GRANTPILOT MASTER BLUEPRINT

# COMPLETE PRODUCTION EDITION

## Parts 1â€“34

## Version 1.0 â€” LOCKED Production Master Specification

**Status:** LOCKED - Version 1.0
**Founder:** Mike Boyne  
**Canonical path:** `docs/GRANTPILOT_MASTER_BLUEPRINT.md`

This file is the single master source of truth for GrantPilot. After this blueprint, remaining work is execution only: **Build â†’ Test â†’ Deploy â†’ Launch â†’ Operate.**

---

# Master Table of Contents (Parts 1â€“34)

1. Executive Vision & Mission  
2. Product Principles & Operating Model  
3. Users, Roles & Permissions  
4. Information Architecture  
5. UX/UI Design System  
6. Authentication & Onboarding  
7. Grant Discovery Engine  
8. Opportunity Intelligence & Scoring  
9. Eligibility Analysis Engine  
10. Grant Pipeline Management  
11. Application Lifecycle Management  
12. AI Proposal Generation Engine  
13. Budget Builder & Financial Intelligence  
14. Document Intelligence & OCR  
15. Evidence Library & Knowledge Management  
16. Collaboration Platform  
17. Governance & Approval Workflows  
18. Communication & Notification System  
19. Grant Portfolio Management  
20. Post-Award Management & Reporting  
21. AI Agent Architecture  
22. Organizational Memory & Learning Engine  
23. Automation & Workflow Engine  
24. Integrations Platform  
25. API Architecture  
26. Database Architecture  
27. Backend Architecture  
28. Frontend Architecture  
29. Mobile Architecture  
30. Security & Compliance Architecture  
31. Billing, Analytics & Administration  
32. Cloud Infrastructure, DevOps & Operations  
33. QA, Testing, Monitoring & Launch Readiness  
34. Final Engineering Blueprint, Definition of Done & Roadmap  

*(Document body below contains full production detail for all sections. Chunks 1â€“3 cover foundation through onboarding; Night One Parts 9â€“34 continue through final DoD and roadmap.)*

---

# Document Purpose

This document defines the complete production blueprint for GrantPilot.

GrantPilot is an AI-powered grant intelligence and operations platform designed to help organizations discover funding opportunities, create stronger applications, manage grant workflows, maintain compliance, and operate their entire grant lifecycle from one intelligent system.

This blueprint serves as the single source of truth for:

- Product architecture
- User experience
- AI systems
- Engineering implementation
- Security requirements
- Operational workflows
- Production readiness
- Future expansion

---

# Executive Summary

GrantPilot is a Business Operating System for grant operations.

The platform combines:

- Grant discovery intelligence
- AI proposal creation
- Document intelligence
- Financial planning
- Collaboration workflows
- Compliance management
- Portfolio intelligence
- Automation
- Reporting

into one unified platform.

The goal is to transform grant management from a fragmented manual process into an intelligent, measurable, and scalable operating system.

---

# Product Vision

## Vision Statement

Create the world's most intelligent grant operating platform, enabling organizations of every size to discover more opportunities, submit stronger applications, manage funding effectively, and maximize mission impact.

---

# Mission Statement

GrantPilot exists to remove the complexity of grant operations by combining artificial intelligence, organizational knowledge, and workflow automation into one trusted platform.

The platform empowers organizations to:

- Find the right opportunities
- Build stronger proposals
- Organize critical information
- Collaborate efficiently
- Maintain compliance
- Improve funding outcomes

---

# Core Product Philosophy

GrantPilot is built around five principles.

---

# Principle 1 â€” Intelligence Without Replacement

AI assists professionals.

AI does not replace:

- Human judgment
- Organizational leadership
- Financial responsibility
- Final approval decisions

Every important action remains human-controlled.

---

# Principle 2 â€” Evidence-Based Intelligence

GrantPilot must operate from trusted information.

The platform prioritizes:

1. Verified organization information
2. Approved documents
3. Historical grant data
4. User-provided information
5. Approved external sources

The system must never fabricate:

- Programs
- Partnerships
- Outcomes
- Statistics
- Financial claims

---

# Principle 3 â€” Human Approval Gates

GrantPilot can recommend, draft, organize, and automate workflows.

However:

- Submission requires approval
- Financial decisions require approval
- External communication requires approval
- Organizational changes require approval

---

# Principle 4 â€” Complete Operational Visibility

Every important action must be traceable.

The system maintains:

- Activity history
- Version history
- Approval records
- AI generation history
- User actions
- Decision records

---

# Principle 5 â€” Scalable Organization Intelligence

GrantPilot becomes more valuable as organizations use it.

The platform builds institutional knowledge through:

- Documents
- Successful proposals
- Program information
- Funding history
- Reviewer feedback
- Organizational decisions

---

# Product Objectives

GrantPilot must achieve the following objectives.

---

## Objective 1 â€” Increase Funding Discovery

Enable organizations to identify relevant grant opportunities faster.

Capabilities:

- Intelligent matching
- Eligibility analysis
- Deadline tracking
- Funding recommendations

---

## Objective 2 â€” Improve Application Quality

Help organizations create stronger applications.

Capabilities:

- AI drafting
- Narrative improvement
- Compliance checking
- Reviewer analysis

---

## Objective 3 â€” Reduce Administrative Work

Automate repetitive grant operations.

Capabilities:

- Document organization
- Workflow automation
- Notifications
- Reporting preparation

---

## Objective 4 â€” Improve Grant Management

Provide complete lifecycle management.

From:

Opportunity discovery

to:

Application

to:

Award management

to:

Impact reporting

---

## Objective 5 â€” Build Organizational Memory

Prevent knowledge loss.

GrantPilot stores:

- Successful strategies
- Historical applications
- Evidence
- Decisions
- Lessons learned

---

# Target Users

GrantPilot supports multiple organization types.

---

# Nonprofit Organizations

Needs:

- Funding discovery
- Program storytelling
- Compliance management
- Impact reporting

---

# Educational Institutions

Needs:

- Research funding
- Program grants
- Collaboration
- Reporting

---

# Government Organizations

Needs:

- Funding management
- Transparency
- Documentation
- Accountability

---

# Research Organizations

Needs:

- Proposal development
- Evidence management
- Budget planning

---

# Foundations

Needs:

- Grant portfolio management
- Review workflows
- Impact tracking

---

# Consulting Organizations

Needs:

- Multi-client grant operations
- Collaboration
- Reporting

---

# User Roles

GrantPilot uses role-based access control.

---

# Organization Owner

Responsibilities:

- Account ownership
- Billing
- Security settings
- Organization configuration

Permissions:

Full access.

---

# Executive Administrator

Responsibilities:

- Strategic oversight
- Final approvals
- Funding decisions

Permissions:

Executive review and approval access.

---

# Grant Director

Responsibilities:

- Grant strategy
- Application management
- Team coordination

Permissions:

Manage grants and workflows.

---

# Grant Writer

Responsibilities:

- Proposal creation
- Narrative development
- Application editing

Permissions:

Create and edit assigned materials.

---

# Program Manager

Responsibilities:

- Program information
- Outcomes
- Implementation details

Permissions:

Manage assigned program content.

---

# Finance Manager

Responsibilities:

- Budgets
- Financial validation
- Cost review

Permissions:

Financial workspace access.

---

# Compliance Officer

Responsibilities:

- Requirements
- Documentation
- Risk review

Permissions:

Compliance review access.

---

# External Collaborator

Responsibilities:

- Limited project contributions

Permissions:

Restricted access only.

---

# GrantPilot Platform Pillars

The platform is organized into major intelligence systems.

---

# Pillar 1 â€” Grant Discovery Intelligence

Purpose:

Find and evaluate funding opportunities.

Includes:

- Opportunity discovery
- Data ingestion
- Eligibility analysis
- Scoring
- Recommendations

---

# Pillar 2 â€” Proposal Intelligence

Purpose:

Create stronger applications.

Includes:

- AI grant writer
- Narrative generation
- Proposal improvement
- Compliance review

---

# Pillar 3 â€” Financial Intelligence

Purpose:

Create accurate and defensible budgets.

Includes:

- Budget builder
- Cost modeling
- Match calculations
- Financial review

---

# Pillar 4 â€” Knowledge Intelligence

Purpose:

Transform organizational information into usable intelligence.

Includes:

- Document intelligence
- Evidence library
- Organizational memory

---

# Pillar 5 â€” Operations Intelligence

Purpose:

Manage the complete grant lifecycle.

Includes:

- Tasks
- Reviews
- Approvals
- Reporting
- Automation

---

# Platform Architecture Overview

GrantPilot is designed as a modular cloud platform.

High-level architecture:

```
Users

â†“

Web Application

â†“

API Gateway

â†“

Application Services

â†“

AI Intelligence Layer

â†“

Data Layer

â†“

Storage Layer

â†“

External Integrations
```

---

# Frontend Architecture

The user experience layer provides:

- Dashboards
- Workspaces
- Applications
- Documents
- AI tools
- Collaboration
- Administration

Requirements:

- Responsive design
- Accessibility support
- Fast navigation
- Secure sessions

---

# Backend Architecture

Backend services manage:

- Authentication
- Organizations
- Grants
- Applications
- Documents
- AI workflows
- Billing
- Notifications
- Reporting

---

# AI Intelligence Layer

The AI layer provides:

- Grant analysis
- Proposal assistance
- Document understanding
- Recommendations
- Automation support

AI operates with:

- Guardrails
- Permissions
- Auditability
- Human approval

---

# Data Architecture

GrantPilot stores:

- User data
- Organization data
- Grant data
- Documents
- Financial records
- Workflow history
- AI interactions

All data is isolated by organization.

---

# Workspace Architecture

Every organization operates inside a secure workspace.

Workspace contains:

- Team members
- Grants
- Applications
- Documents
- Budgets
- Reports
- AI knowledge

---

# Organization Model

Structure:

```
Organization

â†“

Workspace

â†“

Projects / Grants

â†“

Applications

â†“

Documents / Tasks / Approvals
```

---

# Security Foundation

Security requirements:

- Encryption
- Access control
- Audit logging
- Secure authentication
- Permission enforcement
- Data isolation

---

# AI Governance Foundation

GrantPilot AI must:

- Explain recommendations
- Maintain audit trails
- Respect permissions
- Avoid unsupported claims
- Require approval for sensitive actions

---

# End of Chunk 1

---

# COMPLETE PRODUCTION EDITION

## Chunk 2

---

# Information Architecture

GrantPilot is organized around a complete grant operations hierarchy.

The platform structure allows users to move from funding discovery through application development, award management, and reporting without losing operational context.

Core hierarchy:

Organization

â†“

Workspace

â†“

Grant Opportunities

â†“

Applications

â†“

Documents

â†“

Tasks

â†“

Approvals

â†“

Reports

â†“

Knowledge Repository

---

# Navigation Architecture

GrantPilot provides role-aware navigation based on user permissions and responsibilities.

Primary navigation:

- Dashboard
- Discover Grants
- Opportunities
- Grant Pipeline
- Applications
- Documents
- Budgets
- Tasks
- Reviews
- Reports
- Knowledge Center
- Team
- Administration

---

# Navigation Principles

## Context First

Users always understand:

- Current organization
- Current workspace
- Current grant
- Current workflow stage

---

## Action Oriented

The interface prioritizes the next important action.

Examples:

- Complete missing requirement
- Review proposal section
- Approve budget
- Upload document

---

## Intelligent Personalization

Navigation adapts based on:

- User role
- Responsibilities
- Frequently used areas
- Active deadlines

---

# Dashboard Architecture

The GrantPilot Dashboard is the operational command center.

The dashboard provides:

- Funding pipeline visibility
- Active application status
- Deadlines
- Tasks
- Reviews
- Risks
- AI recommendations
- Team activity

---

# Executive Dashboard

Designed for leadership oversight.

Displays:

- Total funding pipeline
- Applications in progress
- Submitted applications
- Awards received
- Funding trends
- Strategic opportunities
- Organizational performance

Example:

Funding Pipeline:

$3.2M

Active Applications:

12

Pending Decisions:

7

Upcoming Deadlines:

9

---

# Grant Manager Dashboard

Designed for daily grant operations.

Displays:

- Assigned opportunities
- Proposal progress
- Missing requirements
- Team assignments
- Review requests
- Upcoming deadlines

---

# Finance Dashboard

Designed for financial management.

Displays:

- Budget status
- Requested amounts
- Approved amounts
- Cost categories
- Match requirements
- Financial approvals

---

# Compliance Dashboard

Designed for organizational risk management.

Displays:

- Missing documentation
- Expiring certifications
- Reporting deadlines
- Compliance requirements
- Outstanding reviews

---

# Grant Discovery Architecture

The Discovery Engine continuously identifies relevant funding opportunities.

Process:

Data Sources

â†“

Opportunity Collection

â†“

Data Normalization

â†“

Eligibility Analysis

â†“

Strategic Matching

â†“

Opportunity Scoring

â†“

Recommendation Engine

â†“

Human Review

---

# Opportunity Workspace

Every funding opportunity receives a dedicated workspace.

Includes:

- Sponsor information
- Funding amount
- Eligibility rules
- Deadline information
- Application requirements
- AI analysis
- Related documents
- Internal notes
- Team assignments

---

# Opportunity Intelligence Panel

Provides AI-generated analysis.

Includes:

## Eligibility Score

Measures organizational qualification.

---

## Strategic Fit Score

Measures alignment with mission and goals.

---

## Funding Potential

Estimates opportunity value.

---

## Competition Analysis

Evaluates application difficulty.

---

## Recommended Action

Examples:

- Apply
- Monitor
- Research further
- Decline

---

# Grant Pipeline Architecture

The Grant Pipeline manages the complete opportunity lifecycle.

Pipeline stages:

Discovery

â†“

Evaluation

â†“

Internal Approval

â†“

Application Development

â†“

Review

â†“

Submission

â†“

Award Decision

â†“

Post-Award Management

â†“

Reporting

â†“

Completion

---

# Pipeline Views

Users can view pipeline data through:

## Kanban View

Visual workflow management.

## Table View

Detailed operational tracking.

## Calendar View

Deadline management.

## Portfolio View

Strategic funding overview.

---

# Application Workspace

Each application receives a complete operational environment.

Includes:

- Requirements
- Proposal sections
- Budget
- Attachments
- Documents
- Tasks
- Reviews
- Approvals
- Submission status

---

# Application Lifecycle

Application states:

Planning

â†“

Drafting

â†“

Internal Review

â†“

Revision

â†“

Approval

â†“

Submitted

â†“

Award Decision

â†“

Closed

---

# Requirement Tracking

Every requirement is tracked.

Requirement data:

- Requirement name
- Description
- Owner
- Due date
- Status
- Reviewer
- Completion history

---

# AI Copilot Foundation

GrantPilot includes an AI Copilot available throughout the platform.

The Copilot provides contextual assistance based on:

- Organization information
- Grant information
- Documents
- Previous applications
- User permissions

---

# AI Copilot Capabilities

The Copilot can:

- Explain requirements
- Summarize documents
- Draft content
- Improve narratives
- Identify missing information
- Recommend next actions
- Analyze risks

---

# AI Governance Rules

The AI system must:

- Use approved organizational information
- Identify uncertainty
- Avoid unsupported claims
- Respect permissions
- Maintain audit records

---

# AI Activity History

Every AI interaction records:

- User
- Date/time
- Request
- Generated output
- Referenced sources
- Approval status

---

# Document System Foundation

Documents are connected intelligence objects.

Documents connect to:

- Grants
- Applications
- Budgets
- Compliance
- Reports
- Knowledge

---

# Document Workspace

Each document contains:

- File information
- Category
- Owner
- Permissions
- Versions
- Relationships
- AI insights
- Approval history

---

# Knowledge Relationships

GrantPilot creates connections between information.

Example:

Grant Opportunity

â†“

Application

â†“

Proposal Section

â†“

Supporting Evidence

â†“

Document

â†“

Knowledge Record

---

# Universal Search Architecture

Users can search across:

- Grants
- Applications
- Documents
- Tasks
- Reports
- Knowledge

Search understands:

- Keywords
- Meaning
- Relationships
- Recency
- Permissions

---

# Immutable Activity Timeline

Every major action creates an activity record.

Tracked events:

- Record creation
- Document uploads
- AI interactions
- Reviews
- Approvals
- Status changes
- User actions

Purpose:

- Accountability
- Transparency
- Auditing
- Organizational memory

---

# Accessibility Standards

GrantPilot follows accessibility-first development.

Requirements:

- Keyboard navigation
- Screen reader compatibility
- Accessible forms
- Semantic structure
- Clear navigation
- Responsive layouts

---

# Responsive Design

Supported environments:

- Desktop
- Tablet
- Mobile browser

Responsive areas:

- Dashboards
- Applications
- Documents
- Reviews
- Approvals

---

# End of Chunk 2

---

# COMPLETE PRODUCTION EDITION

## Chunk 3

---

# Design System Architecture

The GrantPilot Design System provides a consistent foundation for every product experience.

The design system ensures:

- Visual consistency
- Accessibility
- Scalability
- Faster development
- Predictable user interactions

---

# Design System Principles

## Principle 1 â€” Professional Trust

GrantPilot serves organizations managing critical funding operations.

The interface must communicate:

- Reliability
- Accuracy
- Transparency
- Confidence

---

## Principle 2 â€” Information Clarity

Complex grant workflows must become simple and understandable.

The interface prioritizes:

- Clear hierarchy
- Meaningful status indicators
- Action-focused layouts

---

## Principle 3 â€” Operational Efficiency

Every screen should help users complete work faster.

Design decisions prioritize:

- Reduced clicks
- Context preservation
- Intelligent defaults

---

# Visual Language

The GrantPilot visual system includes:

- Typography
- Color system
- Spacing rules
- Components
- Interaction patterns
- Data visualization standards

---

# Component Library

Core reusable components include:

## Navigation Components

- Sidebar navigation
- Header navigation
- Breadcrumbs
- Workspace selector

---

## Data Components

- Tables
- Cards
- Charts
- Dashboards
- Timeline views

---

## Workflow Components

- Status indicators
- Progress trackers
- Approval steps
- Task lists

---

## Form Components

- Inputs
- Selectors
- Upload fields
- Validation messages

---

# Status System

GrantPilot uses consistent statuses.

Examples:

## Draft

Work has started but is incomplete.

## Review

Waiting for evaluation.

## Approved

Passed required review.

## Blocked

Requires action.

## Completed

Finished successfully.

## Archived

Stored for historical reference.

---

# UX Standards

GrantPilot follows user-centered design principles.

---

# User Experience Requirements

Every workflow must provide:

- Clear objective
- Visible progress
- Helpful guidance
- Error prevention
- Recovery options

---

# Empty States

Empty screens must provide:

- Explanation
- Next action
- Helpful examples

Example:

No active grant applications.

Recommended action:

Start by discovering funding opportunities.

---

# Error Handling Experience

Errors must be:

- Understandable
- Actionable
- Recoverable

Avoid:

- Technical-only messages
- Lost user work
- Unclear failures

---

# Loading Experience

Long operations must provide:

- Progress indicators
- Status messages
- Background processing

Examples:

"Analyzing grant requirements..."

"Processing document..."

"Generating proposal draft..."

---

# Authentication Architecture

GrantPilot authentication provides secure identity management.

Supported capabilities:

- Email authentication
- Password recovery
- Multi-factor authentication
- Organization access
- Session management

---

# Authentication Requirements

The system must support:

- Secure credential storage
- Session expiration
- Login monitoring
- Account recovery
- Permission enforcement

---

# Identity Model

User identity structure:

User

â†“

Organization Membership

â†“

Role Assignment

â†“

Permission Set

â†“

Workspace Access

â†“

Activity History

---

# User Account Lifecycle

GrantPilot manages the complete user lifecycle.

States:

## Invited

User has received an invitation but has not completed registration.

---

## Active

User has authenticated and has workspace access.

---

## Suspended

Access temporarily disabled.

---

## Deactivated

Account access removed while preserving historical records.

---

# Session Management

Authentication sessions must support:

- Secure session creation
- Session expiration
- Device tracking
- Logout controls
- Suspicious activity detection

---

# Password Security

Requirements:

- Strong password enforcement
- Secure hashing
- Failed login protection
- Password reset workflows
- Account recovery

---

# Multi-Factor Authentication

GrantPilot supports additional identity verification.

Supported methods:

- Authentication applications
- Email verification
- Security codes

Required for:

- Administrators
- Finance roles
- Executive approval roles

---

# Organization Access Control

Users may belong to one or more organizations.

Each membership contains:

- Organization ID
- Role
- Permissions
- Workspace access
- Status

---

# Workspace Permissions

Permissions are controlled at multiple levels.

Levels:

## Organization Level

Controls:

- Members
- Billing
- Security
- Global settings

---

## Workspace Level

Controls:

- Grants
- Applications
- Documents
- Teams

---

## Object Level

Controls:

- Specific documents
- Budgets
- Applications
- Tasks

---

# Permission Enforcement

Every protected action requires:

1. Authentication verification
2. Organization validation
3. Permission validation
4. Action authorization

---

# Security Logging

Authentication events are recorded.

Tracked events:

- Login attempts
- Successful authentication
- Failed authentication
- Password changes
- MFA changes
- Session termination

---

# Onboarding Architecture

GrantPilot onboarding creates a guided path from account creation to productive usage.

Goals:

- Understand organization needs
- Configure workspace
- Establish permissions
- Import knowledge
- Prepare AI assistance

---

# First-Time User Experience

Initial experience:

1. Create account and verify email
2. Create organization profile
3. Select organization type and funding priorities
4. Invite initial team members
5. Import foundational documents
6. Complete first discovery scan
7. Reach the operational dashboard

---

# End of Chunk 3


---

# BLUEPRINT LOCK NOTICE

**GrantPilot Master Blueprint Version 1.0 is LOCKED.**

This document is the canonical engineering specification for implementation.

- No further design scope after Part 34
- Changes require a versioned amendment (v1.1+)
- Next phase: **Build â†’ Test â†’ Deploy â†’ Publish**

---

# Part 7 â€” Grant Discovery Engine

# 7.0 Purpose & Design Philosophy

The Discovery Engine is GrantPilot's inbound intelligence layer â€” it continuously finds, ingests, normalizes, and monitors funding opportunities from dozens of heterogeneous sources so that an organization never has to manually check a funder's website again. Discovery is the first of the five AI Orchestration Service agents (Part 14: Discovery Agent, Requirements Agent, Drafting Agent, Compliance Agent, Renewal Intelligence Agent) and the one every downstream pillar depends on: nothing can be scored (Part 8), tracked (Part 19), drafted (Part 12), or budgeted (Part 13) until it exists as a normalized `GrantOpportunity` record.

Design invariants:

- **Coverage over cleverness.** The engine's first job is completeness â€” missing a real opportunity is a worse failure mode than surfacing a mediocre one. Filtering and ranking (Part 8) are separate, later stages.
- **Normalize once, use everywhere.** Every source, regardless of format (structured API, scraped HTML, PDF NOFO, human-entered tip), converges on one canonical schema.
- **Never fabricate a source.** If a field cannot be extracted with confidence, it is left `null` with a `needs_review` flag â€” never guessed or inferred silently.
- **Org isolation is absolute.** Public opportunity data is shared infrastructure (the same "DOE STEM Access Initiative" NOFO exists for every org), but an org's saved searches, alerts, disqualification history, and fit scoring against that opportunity are strictly partitioned by `organization_id`.
- **Continuous, not batch-and-forget.** Opportunities mutate â€” deadlines extend, award ceilings change, NOFOs get amended. The engine tracks an opportunity's entire lifecycle, not just its initial discovery.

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
| Custom RSS / API feeds | Org-specific funder watch lists, regional funder collaboratives | RSS/API polling | Configurable, 1â€“24 hours |
| Manual entry | Staff-discovered opportunities (funder relationship, conference tip, referral) | In-app "Add Opportunity" form | Immediate |
| Document upload | A NOFO/RFP PDF a staff member downloads directly | Document Intelligence pipeline (Part 14) extracts and creates the record | Immediate |

## 7.1.2 Ingestion Pipeline

```
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚                         SOURCE CONNECTORS                            â”‚
â”‚  Grants.gov API â”‚ SAM.gov API â”‚ State Portals â”‚ Foundation Feeds     â”‚
â”‚  Scraper Fleet  â”‚ Email Parser â”‚ RSS Polling  â”‚ Manual/Upload Entry  â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€-â”€â”˜
                                â–¼
                  â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                  â”‚   Raw Ingestion Queue    â”‚  (per-source, rate-limited)
                  â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                â–¼
                  â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                  â”‚  Format Parser Layer     â”‚  XML / JSON / HTML DOM /
                  â”‚                          â”‚  PDF text extraction (OCR
                  â”‚                          â”‚  fallback, Part 14)
                  â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                â–¼
                  â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                  â”‚  Normalization Engine    â”‚  â†’ canonical GrantOpportunity
                  â”‚  (7.2)                   â”‚     schema
                  â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                â–¼
                  â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                  â”‚  Entity Resolution &     â”‚  Dedup against existing
                  â”‚  Deduplication (7.2.3)   â”‚  opportunities + funder registry
                  â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                â–¼
                  â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                  â”‚  Change Detection (7.4)  â”‚  New vs. Updated vs. Unchanged
                  â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                â–¼
              â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”´â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
              â–¼                                     â–¼
   â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”              â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
   â”‚ Global Opportunity   â”‚              â”‚ Per-Org Fit Scoring      â”‚
   â”‚ Store (shared,       â”‚â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â–¶ (Part 8) against every   â”‚
   â”‚ read-only public     â”‚  fan-out     â”‚ org whose saved-search   â”‚
   â”‚ data)                â”‚              â”‚ profile matches          â”‚
   â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜              â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                                       â–¼
                                          â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                                          â”‚ Smart Alerts (7.5)       â”‚
                                          â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 7.1.3 Connector Health & Reliability

Each connector carries an operational reliability profile so failures are visible rather than silently starving the pipeline:

```
SourceConnector
 â”œâ”€â”€ connector_id
 â”œâ”€â”€ source_name              "Grants.gov Search API"
 â”œâ”€â”€ source_type               API | SCRAPER | FEED | EMAIL | MANUAL
 â”œâ”€â”€ refresh_cadence_minutes
 â”œâ”€â”€ last_successful_run_at
 â”œâ”€â”€ last_failure_reason        nullable
 â”œâ”€â”€ consecutive_failures
 â”œâ”€â”€ reliability_score          0-100, rolling 30-day success rate
 â”œâ”€â”€ avg_new_opportunities_per_run
 â””â”€â”€ status                     HEALTHY | DEGRADED | DOWN
```

A connector marked `DOWN` for more than 2 consecutive scheduled runs raises an internal `CRITICAL` operations alert (Part 25) and â€” if the source is central (e.g., Grants.gov) â€” a platform-wide banner: *"Grants.gov sync delayed since 6:00 AM ET. Retrying every 15 minutes. No opportunities are lost, only delayed."* This mirrors the transparency pattern used for the Automation Engine (Part 16 of this restoration set / Night One Part 16).

---

# 7.2 Normalization Engine

## 7.2.1 Canonical Schema

Every source, regardless of native format, is mapped into one canonical record:

```
GrantOpportunity
 â”œâ”€â”€ opportunity_id
 â”œâ”€â”€ source_connector_id
 â”œâ”€â”€ source_native_id            (funder's own ID, e.g. Grants.gov "PA-2026-01923")
 â”œâ”€â”€ title
 â”œâ”€â”€ funder_id                    â†’ FunderProfile (resolved, see 7.2.3)
 â”œâ”€â”€ funder_type                  FEDERAL | STATE | LOCAL | FOUNDATION | CORPORATE
 â”œâ”€â”€ description                  (raw + AI-generated plain-language summary)
 â”œâ”€â”€ program_areas: [tag]         mapped to org's Information Architecture taxonomy
 â”œâ”€â”€ eligibility_raw_text
 â”œâ”€â”€ eligibility_structured        [{ criterion, type: ORG_TYPE|GEOGRAPHY|BUDGET_SIZE|
 â”‚                                     PRIOR_AWARD|POPULATION_SERVED, value }]
 â”œâ”€â”€ award_floor, award_ceiling
 â”œâ”€â”€ estimated_total_funding
 â”œâ”€â”€ expected_number_of_awards
 â”œâ”€â”€ match_requirement_pct         nullable
 â”œâ”€â”€ application_deadline          (single or rolling)
 â”œâ”€â”€ deadline_type                 FIXED | ROLLING | LOI_THEN_FULL
 â”œâ”€â”€ letter_of_intent_deadline     nullable
 â”œâ”€â”€ posted_date
 â”œâ”€â”€ last_amended_date
 â”œâ”€â”€ application_url
 â”œâ”€â”€ contact_info
 â”œâ”€â”€ attachments_raw: [url]        (original NOFO/RFP PDFs, preserved verbatim)
 â”œâ”€â”€ extraction_confidence         0-100 (how much of the record was extracted
 â”‚                                  vs. flagged for human review)
 â”œâ”€â”€ needs_review_fields: [field]
 â”œâ”€â”€ status                        ACTIVE | CLOSED | AMENDED | WITHDRAWN_BY_FUNDER
 â””â”€â”€ first_ingested_at, updated_at
```

## 7.2.2 Field Extraction Confidence

Structured sources (Grants.gov API) populate nearly every field at high confidence. Unstructured sources (a scraped foundation webpage, a scanned PDF NOFO) rely on the same document-understanding pipeline as Part 14 to extract fields, and every extracted field carries a confidence score:

```
Extraction â€” "Kellogg Foundation: Community Literacy Fund" (scraped PDF NOFO)
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
title                    "Community Literacy Fund 2026"        conf: 99%
award_ceiling            $75,000                                conf: 97%
application_deadline     Sept 15, 2026                          conf: 95%
match_requirement_pct    null                                   conf: n/a â€” not stated
eligibility_structured   "501(c)(3), operating budget < $5M"    conf: 88%
program_areas            ["Youth Literacy", "Early Childhood"]  conf: 74% âš  review
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
Overall extraction confidence: 91% â€” record published, program_areas flagged
for a one-click human confirmation (does not block publication).
```

Fields below an 80% confidence threshold are published with a `needs_review` badge visible in the UI rather than being hidden â€” half of a normalized record beats none of one, provided the uncertainty is honestly surfaced.

## 7.2.3 Entity Resolution & Deduplication

Funders and opportunities are resolved against a persistent, cross-org **Funder Registry** so "U.S. Department of Education" ingested from three different sources (Grants.gov, a state pass-through portal, and a manually-added tip) collapses into one `FunderProfile`, not three.

```
FunderProfile
 â”œâ”€â”€ funder_id
 â”œâ”€â”€ canonical_name              "U.S. Department of Education"
 â”œâ”€â”€ aliases: [string]           ["Dept. of Ed", "ED", "USDOE"]
 â”œâ”€â”€ funder_type
 â”œâ”€â”€ ein                          nullable (for foundations/corporates)
 â”œâ”€â”€ website
 â”œâ”€â”€ historical_avg_award_size
 â”œâ”€â”€ historical_win_rate_platform_wide   (anonymized, cross-org aggregate only â€”
 â”‚                                         see Part 22 anonymization boundary)
 â””â”€â”€ verified                     bool (manually confirmed vs. auto-resolved)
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
            return mark_as_amendment(existing, raw_record)   # â†’ 7.4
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
| Deadline extension | Funder pushes deadline from Aug 1 â†’ Aug 15 | Opportunity updated in place; all orgs tracking it in `PURSUING` get a `MEDIUM` notification: "Good news â€” deadline extended 14 days." |
| Award ceiling change | NOFO amended, ceiling raised from $250K â†’ $400K | Fit score recalculated (Part 8); orgs previously scored `AVOID` (too small an ask for their capacity) may re-enter `PREPARE` |
| Eligibility amendment | Funder narrows eligible geography | Eligibility screen (Part 8.2) re-run; orgs no longer eligible get an immediate `HIGH` alert if they are in `DRAFTING` |
| Funding pulled / withdrawn | Funder cancels the NOFO | Status â†’ `WITHDRAWN_BY_FUNDER`; any org in active pursuit gets a `CRITICAL` alert with a same-day summary of comparable alternative opportunities |
| New funding cycle posted | Annual re-post of a recurring grant | Creates a new `GrantOpportunity` linked via `recurs_from_opportunity_id` to the prior cycle, carrying forward the org's historical notes and fit trend |

## 7.3.2 Amendment Tracking

```
OpportunityAmendment
 â”œâ”€â”€ amendment_id
 â”œâ”€â”€ opportunity_id
 â”œâ”€â”€ detected_at
 â”œâ”€â”€ changed_fields: [{ field, old_value, new_value }]
 â”œâ”€â”€ source_diff_url             (link to the amended NOFO, if available)
 â”œâ”€â”€ severity                     COSMETIC | MATERIAL | CRITICAL
 â””â”€â”€ orgs_notified: [organization_id]
```

Severity classification drives notification urgency: a typo fix in the program officer's phone number is `COSMETIC` (silent, logged only); a deadline or eligibility change is `MATERIAL` or `CRITICAL` depending on whether any org has an in-flight application against it.

## 7.3.3 Rolling & Recurring Deadlines

Rolling-deadline opportunities (accepted year-round, reviewed quarterly) and recurring annual programs are modeled explicitly rather than forced into a single-deadline shape:

```
DeadlineModel â€” "Gates Foundation Early Literacy Innovation" (rolling, quarterly review)
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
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
 â”œâ”€â”€ profile_id
 â”œâ”€â”€ organization_id
 â”œâ”€â”€ name                    "Youth Literacy â€” Federal & Foundation"
 â”œâ”€â”€ program_area_tags: [tag]
 â”œâ”€â”€ funder_types: [FEDERAL, FOUNDATION]
 â”œâ”€â”€ award_range: { min, max }
 â”œâ”€â”€ geography_filter
 â”œâ”€â”€ min_fit_score_to_alert   65   (suppresses low-relevance noise)
 â”œâ”€â”€ owner_user_id
 â””â”€â”€ digest_frequency         REALTIME | DAILY_DIGEST | WEEKLY_DIGEST
```

The AI Discovery Agent also proposes new saved-search profiles based on the org's actual pursuit and award history ("You've won 3 of 4 applications tagged 'STEM Access' from federal funders â€” want a dedicated saved search for this?"), always as a one-click suggestion, never auto-created.

## 7.4.2 Alert Types & Notification Levels

Reusing the platform-wide notification severity model (Part 10):

| Level | Trigger | Example |
|---|---|---|
| `LOW` | New opportunity matches a saved search, fit score 60â€“74 | "3 new opportunities matched 'Youth Literacy â€” Federal & Foundation' (avg fit 68)." |
| `MEDIUM` | New opportunity matches with fit score 75â€“89, or a tracked opportunity's deadline moves | "New match: NEA Arts Access Grant, fit score 82 â€” Prepare recommended." |
| `HIGH` | Fit score â‰¥ 90, or an eligibility/deadline change affects an opportunity currently in `DRAFTING`/`PURSUING` | "High-fit opportunity found: Kellogg Community Literacy Fund, fit 91 â€” deadline in 34 days." |
| `CRITICAL` | An opportunity the org is actively drafting against is withdrawn or has a material eligibility change that disqualifies the org | "Action required: HRSA Rural Health NOFO you are drafting against was amended â€” your org's service area is no longer eligible." |

## 7.4.3 Digest Example

```
WEEKLY DISCOVERY DIGEST â€” Riverside Youth Development Â· Week of Jul 20
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
New Opportunities Matched: 12   (7 foundation, 3 federal, 2 state)

TOP MATCHES
1. Kellogg Foundation â€” Community Literacy Fund       Fit: 91  Apply Now
2. NEA â€” Arts Access Grant                             Fit: 82  Prepare
3. DOE â€” STEM Access Continuation (recurring cycle)    Fit: 88  Apply Now

AMENDMENTS ON TRACKED OPPORTUNITIES
â€¢ Gates Early Literacy: Q2 review cycle deadline unchanged
â€¢ HRSA Rural Health: eligibility clarified, no impact to your org

DISCOVERY AGENT NOTES
Based on 2 recent disqualifications ("too small â€” declined applications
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
- **Stale data handling**: any `ACTIVE` opportunity whose source hasn't refreshed successfully in 3x its normal cadence is flagged `STALE â€” verify before relying on this listing` rather than silently continuing to appear current.

---

# 7.6 Edge Cases & Failure Modes

| Scenario | System Behavior |
|---|---|
| Same opportunity discovered via two sources with materially different terms | Both retained as source records; canonical record shows highest-authority source's terms with a data-conflict indicator |
| Scraper connector breaks due to funder website redesign | Connector marked `DEGRADED`, ops alert raised, opportunity records frozen at last-known-good state with a "last verified" timestamp rather than silently going stale |
| Org manually adds an opportunity that duplicates an already-ingested one | Fuzzy match warns at entry time: "This looks similar to an existing opportunity â€” link instead?" |
| A funder retracts and reissues a NOFO with the same title but materially different terms | Treated as a new `GrantOpportunity` linked via `recurs_from_opportunity_id`, not an amendment, since eligibility/terms are materially different, not just updated |
| High-fit opportunity discovered with only 48 hours to deadline | Still surfaced (coverage-over-cleverness principle), but flagged `LOW FEASIBILITY â€” insufficient prep time` in the recommendation layer (Part 8) rather than suppressed |

# End of Part 7

---

# Part 8 â€” Opportunity Intelligence & Scoring

# 8.0 Purpose

Discovery (Part 7) answers "what exists?" Scoring answers "what matters, and why?" This part defines the Fit Score formula, the deliberate separation between binary eligibility and graded competitiveness, the four-category recommendation system, and the explainability requirements that make every score defensible to a skeptical Executive Director rather than a mysterious number.

Core principle: **a score without a reason is not intelligence, it's noise.** Every number produced by this engine ships with a citation back to the evidence that produced it.

---

# 8.1 Two-Stage Scoring Architecture

Scoring is deliberately split into two independent stages that are never blended into a single hidden number:

```
                    â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                    â”‚  STAGE 1: ELIGIBILITY      â”‚
                    â”‚  Binary gate. PASS / FAIL  â”‚
                    â”‚  (8.2)                     â”‚
                    â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€-â”˜
                                   â”‚ PASS only
                                   â–¼
                    â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                    â”‚  STAGE 2: FIT SCORE        â”‚
                    â”‚  0-100, weighted, graded   â”‚
                    â”‚  (8.3)                     â”‚
                    â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€-â”˜
                                   â”‚
                    â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”´â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€-â”
                    â–¼                             â–¼
        â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”   â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
        â”‚ COMPETITIVENESS        â”‚   â”‚ CAPACITY & FEASIBILITY â”‚
        â”‚ (8.4) â€” separate axis  â”‚   â”‚ (folded into Fit Score â”‚
        â”‚ from fit               â”‚   â”‚ as a weighted factor)  â”‚
        â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€-â”˜   â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€-â”˜
                    â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                    â–¼
                    â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                    â”‚  RECOMMENDATION ENGINE     â”‚
                    â”‚  Apply Now / Prepare /     â”‚
                    â”‚  Monitor / Avoid  (8.5)    â”‚
                    â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

Eligibility is never averaged into the Fit Score. An opportunity the org is not legally eligible for cannot be rescued by a great mission-alignment score â€” it fails and stops there. This mirrors the same "hard gate vs. graded judgment" pattern used for Submission Authorization (Part 9.3) elsewhere in this blueprint: structural gates are binary; everything past the gate is a matter of graded human-assisted judgment.

---

# 8.2 Eligibility Screening Engine

## 8.2.1 Why Eligibility Is Binary, Not Scored

Eligibility criteria (organization type, geography, budget size ceilings, prior-award restrictions, population served) are factual, verifiable conditions defined by the funder â€” not matters of degree. A 501(c)(3)-only grant either accepts a fiscally-sponsored applicant or it doesn't. Treating this as a "70% eligible" score would launder a hard disqualifier into something that looks pursuable.

## 8.2.2 Eligibility Criteria Evaluation

```
EligibilityCheck
 â”œâ”€â”€ check_id
 â”œâ”€â”€ opportunity_id
 â”œâ”€â”€ organization_id
 â”œâ”€â”€ criteria_evaluated: [
 â”‚     { criterion: "Organization type: 501(c)(3)",
 â”‚       org_value: "501(c)(3), verified via Document Intelligence (Part 14)",
 â”‚       result: PASS },
 â”‚     { criterion: "Geography: must serve California counties",
 â”‚       org_value: "Service area: Riverside & San Bernardino counties, CA",
 â”‚       result: PASS },
 â”‚     { criterion: "Prior federal award: cannot have active award from same program",
 â”‚       org_value: "No active award under CFDA 84.215 found in org's Award history",
 â”‚       result: PASS },
 â”‚     { criterion: "Annual operating budget must not exceed $10,000,000",
 â”‚       org_value: "$3,200,000 (org profile, last verified 2026-06-01)",
 â”‚       result: PASS }
 â”‚   ]
 â”œâ”€â”€ overall_result           PASS | FAIL | NEEDS_VERIFICATION
 â”œâ”€â”€ unverifiable_criteria: [criterion]   (org profile lacks the data to check)
 â””â”€â”€ evaluated_at
```

## 8.2.3 Example: Failing Eligibility

```
ELIGIBILITY SCREEN â€” HRSA Rural Health Workforce Grant
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
âœ” Organization type: nonprofit or public entity           PASS
âœ” Prior award conflict check                                PASS
âœ˜ Geographic eligibility: must be a HRSA-designated
  Rural Health Professional Shortage Area (HPSA)             FAIL
    Org's service area (Riverside County urban core) is not
    designated HPSA per HRSA data pull dated 2026-07-01.

RESULT: NOT ELIGIBLE â€” Fit Score not computed.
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
FitScore = 0.25Â·MissionAlignment + 0.20Â·CapacityFit + 0.15Â·FunderHistory
         + 0.15Â·GeoPopulationMatch + 0.10Â·AwardSizeFit + 0.10Â·TrackRecordFit
         + 0.05Â·TimelineFeasibility
```

Each sub-component is independently computed on a 0â€“100 scale before weighting, so the breakdown is always auditable component-by-component, never just a single opaque blended output.

## 8.3.2 Worked Example

```
FIT SCORE BREAKDOWN â€” "Kellogg Foundation: Community Literacy Fund"
Organization: Riverside Youth Development
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
Mission & Program Alignment      92/100  Ã— 25%  =  23.0
  "Strong overlap: funder priority 'early literacy in under-
   resourced communities' matches 3 of your active programs."

Capacity & Feasibility Fit        78/100  Ã— 20%  =  15.6
  "Feasible, but Grant Writer capacity is at 84% utilization
   this quarter (Part 19) â€” moderate timeline pressure."

Funder Relationship History       55/100  Ã— 15%  =   8.3
  "No prior award from this funder. Neutral-low: new
   relationship, no negative history either."

Geographic & Population Match     95/100  Ã— 15%  =  14.3
  "Funder's priority region (Southern California, Title I
   school districts) matches your service area exactly."

Award Size Appropriateness        88/100  Ã— 10%  =   8.8
  "$75,000 ceiling aligns with your typical $50K-$100K
   foundation grant band."

Track Record Fit                  81/100  Ã— 10%  =   8.1
  "Similar to 'NEA Arts Access' (won, 2025) and 'Reading
   Partners Grant' (won, 2024) in structure and scope."

Timeline Feasibility               90/100  Ã—  5%  =   4.5
  "58 days to deadline vs. your 34-day historical average
   for foundation applications of this size â€” comfortable."
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
FIT SCORE: 82.6 â†’ 83                    Recommendation: APPLY NOW
```

## 8.3.3 Data Model

```
FitScoreResult
 â”œâ”€â”€ result_id
 â”œâ”€â”€ opportunity_id
 â”œâ”€â”€ organization_id
 â”œâ”€â”€ eligibility_check_id          (must be PASS to exist)
 â”œâ”€â”€ components: [{ name, raw_score, weight, weighted_score, rationale }]
 â”œâ”€â”€ total_fit_score                0-100
 â”œâ”€â”€ competitiveness_score_id       â†’ 8.4
 â”œâ”€â”€ recommendation_category        â†’ 8.5
 â”œâ”€â”€ model_version                  (scoring model is versioned like Approval
 â”‚                                    Chains, Part 9.1.2 â€” historical scores
 â”‚                                    are never silently recalculated in place)
 â”œâ”€â”€ computed_at
 â””â”€â”€ superseded_by_result_id        nullable (recalculation, 8.6)
```

---

# 8.4 Competitiveness Scoring

## 8.4.1 Why Competitiveness Is Separate From Fit

An opportunity can be a perfect mission fit and still be a poor use of staff time if 400 organizations are competing for 8 awards. Fit measures "should we want this," competitiveness measures "how likely are we to get it if we try" â€” conflating them would hide genuinely-aligned-but-long-shot opportunities behind a misleadingly low single score, when the right answer might be "apply now, low odds, but strategically worth it" rather than "avoid."

## 8.4.2 Competitiveness Factors

| Factor | Signal Source |
|---|---|
| Applicant pool size estimate | Funder's historical award data (# applications received vs. # funded, where published) or category-level benchmarks by funder type/program size |
| Award-to-applicant ratio | `expected_number_of_awards / estimated_applicant_pool` |
| Org's relative competitive position | Comparison of org's fit score components (esp. Track Record Fit, Funder Relationship) against the profile of typically-funded applicants for this program, where inferable |
| Funder's stated priorities specificity | Highly specific NOFOs (narrow eligible population, unusual required methodology) tend to have smaller, more self-selected applicant pools than broad general-operating grants |

## 8.4.3 Example

```
COMPETITIVENESS ANALYSIS â€” Kellogg Foundation: Community Literacy Fund
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
Historical applicant volume (this program, prior 3 cycles): ~140/cycle
Awards made per cycle: 12
Award-to-applicant ratio: 8.6%                    Tier: HIGH COMPETITION

Your relative position: ABOVE AVERAGE
  â€¢ Track record fit (81/100) exceeds this program's typical funded
    applicant profile on program similarity
  â€¢ No prior relationship is a mild headwind vs. ~35% of past winners
    who had prior contact with this funder

COMPETITIVENESS SCORE: 42/100 (lower = more competitive field)
Interpretation: Long odds in absolute terms, but your relative
positioning is above the average applicant â€” worth pursuing given
high Fit Score, not a reason alone to deprioritize.
```

The competitiveness score deliberately never overrides the recommendation category on its own (8.5) â€” it is a contextual input, always shown alongside Fit, never used to silently suppress a high-fit opportunity from the pipeline.

---

# 8.5 Recommendation Engine

## 8.5.1 Category Definitions

| Category | Definition | Typical Trigger |
|---|---|---|
| **Apply Now** | High fit, feasible timeline, adequate capacity â€” ready to move into active pursuit today | Fit â‰¥ 75 AND Timeline Feasibility â‰¥ 60 AND Capacity Fit â‰¥ 60 |
| **Prepare** | Strong fit but not yet actionable â€” insufficient runway, a missing prerequisite (e.g., needed document, unmet match funds), or upcoming capacity opening | Fit â‰¥ 65 AND (Timeline Feasibility < 60 OR Capacity Fit < 60 OR a hard blocker like "missing audited financials" exists) |
| **Monitor** | Moderate fit or early-stage opportunity (rolling deadline far out, upcoming funding cycle not yet posted) worth tracking without active investment | Fit 45â€“64, or Fit â‰¥ 65 with deadline > 120 days out and no immediate action needed |
| **Avoid** | Fails eligibility, or fit/capacity combination indicates poor use of staff time | Eligibility = FAIL, or Fit < 45, or Capacity Fit critically low with no near-term capacity relief forecasted |

## 8.5.2 Decision Matrix (Combining All Inputs)

```
                     High Competitiveness      Low Competitiveness
                     (easy field)              (hard field)
Fit â‰¥ 75         â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                 â”‚   APPLY NOW            â”‚   APPLY NOW            â”‚
                 â”‚   (strong, low-risk)   â”‚   (strong, worth the   â”‚
                 â”‚                        â”‚    long odds)          â”‚
                 â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
Fit 65-74        â”‚   APPLY NOW /          â”‚   PREPARE              â”‚
                 â”‚   PREPARE (capacity-   â”‚   (build differentiat- â”‚
                 â”‚   dependent)           â”‚    ing evidence first) â”‚
                 â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
Fit 45-64        â”‚   MONITOR              â”‚   MONITOR              â”‚
                 â”‚                        â”‚   (deprioritize effort)â”‚
                 â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
Fit < 45         â”‚   AVOID                â”‚   AVOID                â”‚
                 â”‚   (unless strategic    â”‚                        â”‚
                 â”‚    override, 8.5.4)    â”‚                        â”‚
                 â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”´â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 8.5.3 Explainable Recommendation Card

Every recommendation ships as a card, never a bare label:

```
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚  Kellogg Foundation: Community Literacy Fund                      â”‚
â”‚  Fit Score: 83   Competitiveness: 42 (high competition)           â”‚
â”‚                                                                    â”‚
â”‚  RECOMMENDATION: APPLY NOW                                        â”‚
â”‚                                                                    â”‚
â”‚  Why:                                                              â”‚
â”‚  â€¢ Strong mission and geographic alignment (top 2 factors)        â”‚
â”‚  â€¢ Capacity is tight (84% utilized) but timeline (58 days) is     â”‚
â”‚    comfortable relative to your historical pace                   â”‚
â”‚  â€¢ Competition is high, but your relative positioning is above    â”‚
â”‚    average â€” worth the effort given the strategic fit             â”‚
â”‚                                                                    â”‚
â”‚  What would change this:                                          â”‚
â”‚  â€¢ If deadline were < 21 days: would drop to PREPARE               â”‚
â”‚  â€¢ If capacity utilization crossed 95%: would drop to MONITOR      â”‚
â”‚                                                                    â”‚
â”‚  [ Move to Pursuing ]   [ Snooze / Monitor Only ]   [ Disqualify ] â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

The "what would change this" block is a deliberate transparency feature â€” it shows the sensitivity of the recommendation to its inputs, so a Program Director isn't just told an answer but understands its stability.

## 8.5.4 Strategic Override

A human may always override a recommendation (e.g., pursue a `Monitor`-tier opportunity for board-relationship reasons unrelated to the scoring model). Overrides are logged, not blocked:

```
RecommendationOverride
 â”œâ”€â”€ override_id
 â”œâ”€â”€ fit_score_result_id
 â”œâ”€â”€ original_category, overridden_category
 â”œâ”€â”€ overridden_by_user_id
 â”œâ”€â”€ reason                 free text, required
 â””â”€â”€ overridden_at
```

Aggregated overrides feed the Knowledge Engine (Part 22) â€” a pattern of overriding `Avoid â†’ Apply Now` for a specific funder type informs future model calibration for that org, exactly like the disqualification-reason feedback loop described in Part 7 (7.5) and Part 19 (12.3.2 in the existing Night One numbering).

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

Recalculated scores never silently overwrite history â€” the prior `FitScoreResult` is retained and linked via `superseded_by_result_id` (8.3.3), and if a recalculation would change the recommendation category on an opportunity currently in `PURSUING` or `DRAFTING`, the assigned user receives a `MEDIUM` notification explaining what changed and why, mirroring the decision-evidence-snapshot pattern used for Approval Decisions (Part 9.2.4).

---

# 8.7 Edge Cases & Failure Modes

| Scenario | System Behavior |
|---|---|
| Funder publishes no historical applicant data | Competitiveness Score computed from category-level benchmarks (funder type + award size band) with a `LOW CONFIDENCE` flag rather than a fabricated precise ratio |
| Org has zero application history (new org, no Track Record data) | Track Record Fit component defaults to a neutral 50/100 and is re-weighted proportionally across remaining components rather than penalizing new orgs |
| Two opportunities from the same funder score identically due to near-duplicate NOFOs | Both scored independently; UI surfaces a "similar opportunity" cross-link so staff don't accidentally double-pursue |
| Org disagrees with a Fit Score component | "Flag this score" opens a structured feedback form routed to the Knowledge Engine (Part 22) â€” does not let a user silently edit the score itself, preserving auditability |
| Capacity Fit swings sharply mid-cycle (a Grant Writer goes on leave) | Recalculation triggers immediately (not just nightly) for all opportunities in `PREPARE`/`APPLY NOW` for that org, since this is a time-sensitive feasibility change |

# End of Part 8

---

# Part 12 â€” AI Proposal Generation Engine

# 12.0 Purpose & Guardrails

The Proposal Generation Engine is where GrantPilot's AI does its most visible, highest-stakes work: turning organizational evidence, funder requirements, and an org's authentic voice into submission-ready narrative â€” under a strict human-approval gate that treats every AI output as a draft input, never a final artifact.

Non-negotiable guardrails inherited from the platform-wide principles:

- **Evidence-based only.** Every factual claim (a statistic, an outcome, a partnership) the AI writes must trace to an Evidence Library citation (Part 14) or the org's verified profile data. If no evidence exists, the AI writes a placeholder flag, never an invented number.
- **Human approval gate.** No AI-generated content reaches `SUBMITTED` status without passing through the Human Review Workflow (12.8) and, for chain-gated applications, the Approval Chain (Part 9).
- **Voice, not ventriloquism.** The AI writes *in the organization's voice*, learned from its own approved history â€” it does not impose a generic "AI voice" on every org's proposals.
- **Full audit trail.** Every generation, suggestion, acceptance, edit, and rejection is logged (12.9) so an org can always answer "what did the AI actually write vs. what did a human write or change."

---

# 12.1 The Proposal Workspace

## 12.1.1 Layout

```
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚  DOE STEM Access Initiative â€” Continuation Application                  â”‚
â”‚  Status: DRAFTING   Narrative Score: 78   Submission Readiness: 61%     â”‚
â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚  SECTION OUTLINE   â”‚        EDITOR (active section)     â”‚  AI ASSISTANT   â”‚
â”‚  âœ” Cover Letter    â”‚  ## Statement of Need               â”‚  Mode: Draft    â”‚
â”‚  âœ” Need Statement  â”‚                                     â”‚  â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”â”‚
â”‚  â— Goals/Objectivesâ”‚  Riverside Youth Development serves â”‚  â”‚ Suggest    â”‚â”‚
â”‚  â—‹ Methodology      â”‚  1,240 K-8 students across 4 Title  â”‚  â”‚ next para  â”‚â”‚
â”‚  â—‹ Evaluation Plan  â”‚  I schools in Riverside County...   â”‚  â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜â”‚
â”‚  â—‹ Org Capacity     â”‚                                     â”‚  Evidence used:â”‚
â”‚  â—‹ Sustainability   â”‚  [cursor]                           â”‚  â€¢ Enrollment  â”‚
â”‚  â—‹ Budget Narrative â”‚                                     â”‚    report 2026 â”‚
â”‚  â—‹ Attachments      â”‚                                     â”‚  â€¢ Prior DOE   â”‚
â”‚                     â”‚                                     â”‚    outcomes    â”‚
â”‚  Word count: 412/800â”‚                                     â”‚    data        â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”´â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”´â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 12.1.2 Section-Level State

Every proposal section is a first-class object, not just a text blob, so it can independently carry status, assignment, comments (Part 16), and AI generation history:

```
ProposalSection
 â”œâ”€â”€ section_id
 â”œâ”€â”€ application_id
 â”œâ”€â”€ section_type          NEED_STATEMENT | GOALS_OBJECTIVES | METHODOLOGY |
 â”‚                          EVALUATION_PLAN | ORG_CAPACITY | SUSTAINABILITY |
 â”‚                          BUDGET_NARRATIVE | CUSTOM
 â”œâ”€â”€ required               bool (from Requirements Engine, Part 11)
 â”œâ”€â”€ word_or_page_limit
 â”œâ”€â”€ current_content        (versioned, see 12.10)
 â”œâ”€â”€ status                 NOT_STARTED | AI_DRAFTED | IN_PROGRESS |
 â”‚                          NEEDS_REVIEW | APPROVED
 â”œâ”€â”€ assigned_user_id        â†’ Part 16 assignments
 â”œâ”€â”€ narrative_score_id      â†’ 12.6
 â””â”€â”€ generation_history: [GenerationEvent]   â†’ 12.9
```

---

# 12.2 Writing Modes

The AI Assistant operates in five explicit, user-selected modes â€” never a single undifferentiated "write for me" button â€” because drafting, improving, and compliance-checking are different cognitive tasks with different guardrails.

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

âš  Placeholder: [FUNDING GAP STATISTIC NEEDED] â€” no evidence found for
  county-wide STEM funding gap; do not submit until sourced or removed.
```

## 12.2.2 Improve Mode

Takes existing human- or AI-written content and strengthens clarity, structure, and persuasiveness without introducing new factual claims. Improve Mode is diff-based â€” it never silently replaces text.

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

Cross-checks a section against the funder's extracted requirements (Part 11 Requirements Engine) and flags gaps â€” it edits nothing on its own, only annotates.

```
COMPLIANCE CHECK â€” Methodology Section
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
âœ” Addresses required element: "evidence-based curriculum" 
âœ” Addresses required element: "logic model or theory of change"
âœ˜ Missing required element: "description of fidelity monitoring
  plan" (NOFO Â§IV.2.c) â€” not found in current draft
âš  Word count: 612 / 750 limit â€” within range but 82% utilized
```

## 12.2.4 Executive Mode

Generates a condensed, board/leadership-facing summary of the full application â€” for internal approval packets (Part 9.2.3 Decision Packets), not for funder submission.

```
EXECUTIVE SUMMARY (auto-generated for Approval Chain Step 3)
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
Ask: $310,000 over 12 months, DOE STEM Access continuation
Key claims: 1,240 students served, 22-point proficiency gain in
prior cycle, partnership with Riverside USD
Narrative Score: 78/100 (Strong â€” see full breakdown)
Open risks: 1 placeholder (funding-gap statistic), match
requirement 10% not yet fully allocated in budget (Part 13)
```

## 12.2.5 Reviewer Mode

Generates structured, section-by-section reviewer feedback as if the funder's own reviewer were scoring the application against a typical federal-style rubric â€” used internally to pressure-test before submission, ties directly into the Human Review Workflow (12.8).

```
REVIEWER MODE â€” Simulated External Review
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
Need Statement:       9/10  "Well-evidenced, specific to service area."
Goals & Objectives:    7/10  "Objectives are SMART but timeline for
                              Objective 2 seems aggressive given
                              stated staffing."
Methodology:           6/10  "Strong curriculum description; fidelity
                              monitoring plan absent (see Compliance
                              Mode flag)."
Evaluation Plan:       8/10  "Clear metrics, consider adding a
                              comparison/control framing."
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
Simulated overall: 30/40 (75th percentile vs. typical funded
applications in the Knowledge Engine's federal STEM corpus)
```

---

# 12.3 Voice Engine

## 12.3.1 How Voice Is Learned

The Voice Engine builds a per-organization writing profile from the org's own approved, submitted history â€” never from a generic template â€” so AI output reads like the org actually writes, not like every other nonprofit's AI-generated grant.

```
OrgVoiceProfile
 â”œâ”€â”€ organization_id
 â”œâ”€â”€ trained_on_document_ids: [document_id]   (only APPROVED, SUBMITTED
 â”‚                                              content â€” never drafts or
 â”‚                                              rejected content)
 â”œâ”€â”€ tone_parameters: { formality: 0-100, sentence_length_avg,
 â”‚                       first_person_plural_usage_rate,
 â”‚                       data_density_per_paragraph }
 â”œâ”€â”€ recurring_phrases: [string]        org's authentic language
 â”‚                                       ("we believe every child deserves")
 â”œâ”€â”€ banned_phrases: [string]           â†’ 12.4
 â”œâ”€â”€ preferred_terminology: [{ generic: "clients", org_term: "families" }]
 â””â”€â”€ last_retrained_at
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
| No cross-org bleed | An org's Voice Profile, Evidence Library, and banned phrases are never used to generate content for a different `organization_id` â€” enforced at the data-access layer, not just application logic |

## 12.4.2 Example: Voice Protection in Action

```
AI Draft Mode generates:
"Our organization leverages synergistic partnerships to maximize
programmatic impact across the community landscape."

Voice Protection self-flag:
âš  Tone drift detected â€” generated text scores "high corporate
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
| Need Statement | Demographic/needs data, prior outcomes, community assessments | Problem â†’ data â†’ org's unique positioning to address it |
| Goals & Objectives | Org's logic models, prior grant objectives (Knowledge Engine) | SMART-objective structuring, aligned to funder's stated outcome priorities |
| Methodology | Program curricula/models, staffing plans, evidence-based practice citations | Sequenced narrative: what happens, who does it, why this approach works (cites external evidence-based practice research where the org has it on file) |
| Evaluation Plan | Prior evaluation reports, data collection instruments on file | Metrics, data collection cadence, and (if available) comparison framing |
| Organizational Capacity | Staff bios, org chart, past award history, audited financials | Credibility narrative: track record, staffing adequacy, fiscal health |
| Sustainability | Funding diversification data (Part 19 Portfolio), strategic plan | Post-grant continuation plan grounded in the org's actual funding mix, not generic promises |
| Budget Narrative | Approved Budget Builder line items (Part 13) | Line-item justification narrative, generated directly from budget data â€” see 13.6 |

---

# 12.6 Narrative Score

## 12.6.1 Formula

```
NarrativeScore = 0.30Â·EvidenceDensity + 0.25Â·ClarityReadability
               + 0.20Â·RequirementAlignment + 0.15Â·VoiceConsistency
               + 0.10Â·PersuasivenessSignal
```

| Component | What It Measures |
|---|---|
| Evidence Density (30%) | Ratio of factual/data-backed claims to total claims made; penalizes vague, unsupported assertions |
| Clarity & Readability (25%) | Sentence complexity, jargon density, structural flow â€” tuned to funder-reviewer readability norms, not general web content standards |
| Requirement Alignment (20%) | Coverage of funder's extracted required elements (ties directly to Compliance Mode, 12.2.3) |
| Voice Consistency (15%) | Deviation from `OrgVoiceProfile` tone parameters (12.3.1) |
| Persuasiveness Signal (10%) | Pattern-matched against the Knowledge Engine's corpus of the org's own previously-*funded* (not just submitted) narrative structures |

## 12.6.2 Example

```
NARRATIVE SCORE â€” Methodology Section, DOE STEM Access
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
Evidence Density          85/100  Ã— 30%  =  25.5
Clarity & Readability      74/100  Ã— 25%  =  18.5
Requirement Alignment      67/100  Ã— 20%  =  13.4   âš  fidelity plan missing
Voice Consistency          91/100  Ã— 15%  =  13.7
Persuasiveness Signal      80/100  Ã— 10%  =   8.0
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
SECTION SCORE: 79/100
Top improvement lever: Add fidelity monitoring plan
(+9 pts estimated if resolved)
```

Section scores roll up into an application-level Narrative Score shown in the workspace header (12.1.1), always paired with the single highest-leverage next action, never just a bare aggregate number.

---

# 12.7 Submission Readiness

Submission Readiness aggregates every quality and compliance signal across the whole application into one operational checklist â€” distinct from, and a prerequisite input to, the Submission Authorization Gate (Part 9.3), which is the hard governance boundary.

```
SUBMISSION READINESS â€” DOE STEM Access Initiative           61%
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
âœ” All required sections have content                (8/8)
â— Narrative Score above org threshold (75)            6/8 sections
âœ˜ Compliance Mode: 0 unresolved required-element gaps  1 open
âœ” Budget Readiness Score â‰¥ 90 (Part 13.8)             94%
âœ˜ All attachments uploaded and validated (Part 14.9)   4/6
âœ” No unresolved placeholders                          0 open
â— Human Review completed on all sections              5/8 reviewed
âœ˜ Approval Chain not yet initiated                     (Part 9)
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
Blocking items before chain can be initiated: 2 attachments,
1 compliance gap
```

Submission Readiness is a live, recalculating score â€” every edit, comment resolution, or upload immediately updates it, and it is the primary metric surfaced on the Portfolio pipeline view for anything in `DRAFTING`.

---

# 12.8 Human Review Workflow

## 12.8.1 Review Assignment

Every AI-touched section requires at minimum one human review action before it can move to `APPROVED` at the section level â€” a structural rule enforced independently of the application-level Approval Chain, providing defense-in-depth against AI content reaching submission unreviewed.

```
Section status flow:
NOT_STARTED â†’ AI_DRAFTED â†’ IN_PROGRESS (human editing)
    â†’ NEEDS_REVIEW â†’ APPROVED
                 â”‚
                 â””â”€(reviewer requests changes)â”€â–¶ IN_PROGRESS
```

## 12.8.2 Inline Diff Review

Reviewers see AI suggestions as accept/reject diffs, never as silent auto-applied edits:

```
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚  AI Suggestion (Improve Mode) â€” Paragraph 2                      â”‚
â”‚  â”€ "helped a lot of students improve their grades"                â”‚
â”‚  + "served 180 students with a documented 22-point proficiency   â”‚
â”‚     gain"                                                          â”‚
â”‚                                                                    â”‚
â”‚  Evidence: Outcomes Report 2024-25                                 â”‚
â”‚                                                                    â”‚
â”‚  [ Accept ]   [ Reject ]   [ Edit Suggestion ]                    â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

Rejecting a suggestion prompts an optional one-line reason ("too formal," "inaccurate," "prefer our original phrasing") â€” rejection reasons feed both the Voice Protection banned-phrase candidates (12.4.1) and the Knowledge Engine's model calibration (Part 22).

## 12.8.3 Reviewer Roles

Consistent with platform RBAC (Part 3): a **Grant Writer** can accept/reject AI suggestions on sections they're assigned; a **Grant Director** or **Program Manager** can perform section-level `APPROVED` sign-off; final application-level authorization still flows through the Approval Chain (Part 9) regardless of section-level approvals â€” section review is a quality gate, not a substitute for governance.

---

# 12.9 AI Audit Trail

Every generation event is logged immutably, matching the audit rigor established for Governance (Part 9.5):

```
GenerationEvent
 â”œâ”€â”€ event_id
 â”œâ”€â”€ section_id
 â”œâ”€â”€ mode                   DRAFT | IMPROVE | COMPLIANCE | EXECUTIVE | REVIEWER
 â”œâ”€â”€ model_version           (e.g., "grantpilot-draft-v4.2")
 â”œâ”€â”€ prompt_context_hash     (evidence IDs + org profile version used as input)
 â”œâ”€â”€ generated_content_snapshot
 â”œâ”€â”€ evidence_citations: [document_id]
 â”œâ”€â”€ requested_by_user_id
 â”œâ”€â”€ human_action            ACCEPTED | REJECTED | EDITED | IGNORED
 â”œâ”€â”€ human_edit_diff          nullable (if EDITED, the delta from AI output)
 â””â”€â”€ generated_at
```

This enables an org to answer, for any submitted application, precisely: what percentage of final content originated from AI generation vs. human authorship, what evidence was cited, and every place a human changed the AI's output â€” a report increasingly requested by boards and, in some federal contexts, by funders themselves regarding AI-assisted grant writing disclosure.

---

# 12.10 Edge Cases & Failure Modes

| Scenario | System Behavior |
|---|---|
| No evidence exists for a claim the funder's NOFO effectively requires | AI writes an explicit placeholder + flags it in Submission Readiness; never fabricates to fill the gap |
| Org's Voice Profile is thin (new org, < 3 submitted applications) | Falls back to a neutral, plain, evidence-forward default voice with a banner: "Voice learning improves after your first few submissions" |
| Two reviewers give conflicting Accept/Reject on the same suggestion (sequential review) | Last decision wins but both are retained in `GenerationEvent` history with reviewer identity â€” no silent overwrite |
| AI Draft Mode is asked to write a section with zero relevant Evidence Library content at all | Generates a structural skeleton (headers, guiding questions) rather than prose, explicitly labeled "Outline only â€” no evidence available to draft narrative" |
| A funder-required element doesn't map to any of the seven standard section generators | `CUSTOM` section type supports free-form Draft Mode with the same evidence-citation and Voice Protection rules applied |

# End of Part 12

---

# Part 13 â€” Budget Builder & Financial Intelligence

# 13.0 Purpose

The Budget Builder turns line-item financial planning into a governed, evidence-linked, funder-compliant artifact â€” treated with the same rigor as the narrative (Part 12), because a rejected or clawed-back budget is as damaging as a rejected proposal. Every number in a submitted budget must be traceable, every match commitment verifiable, and every submission gated by a Finance-specific approval step distinct from programmatic sign-off.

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
| Supplies | Consumables, program materials | â€” |
< Contractual | Subcontracts, consultants, subrecipients | Triggers Subrecipient Monitoring requirements (Part 20) above a dollar threshold |
| Construction | Renovation/construction costs (rare, program-dependent) | Often explicitly disallowed by funder â€” flagged if used against a NOFO that prohibits it |
| Other Direct Costs | Costs not fitting above categories (participant incentives, printing) | â€” |
| Indirect Costs | Overhead allocation | Computed via 13.4, capped by funder policy or NICRA |

## 13.1.2 Budget Line Item Object

```
BudgetLineItem
 â”œâ”€â”€ line_item_id
 â”œâ”€â”€ budget_id
 â”œâ”€â”€ category                (13.1.1 taxonomy)
 â”œâ”€â”€ description              "Program Coordinator, 0.5 FTE"
 â”œâ”€â”€ unit_cost, quantity, total_cost
 â”œâ”€â”€ funding_source           GRANT | MATCH_CASH | MATCH_IN_KIND
 â”œâ”€â”€ year                      (for multi-year budgets, 13.5)
 â”œâ”€â”€ justification_text        â†’ narrative generator, 13.6
 â”œâ”€â”€ evidence_citation_ids: [document_id]   (e.g., salary schedule, quote)
 â””â”€â”€ flagged_issues: [string]  (e.g., "exceeds funder's per-category cap")
```

---

# 13.2 Match Calculator

## 13.2.1 Match Requirement Modeling

Match requirements are pulled directly from the normalized `GrantOpportunity.match_requirement_pct` (Part 7.2.1) and modeled as a live-tracked obligation, not a one-time calculation:

```
MatchRequirement
 â”œâ”€â”€ application_id
 â”œâ”€â”€ required_match_pct        e.g., 10% (of total project cost, or of grant
 â”‚                              amount â€” funder-specific basis, both supported)
 â”œâ”€â”€ match_basis                TOTAL_PROJECT_COST | GRANT_AMOUNT
 â”œâ”€â”€ required_match_amount      auto-computed
 â”œâ”€â”€ committed_cash_match
 â”œâ”€â”€ committed_in_kind_match
 â””â”€â”€ shortfall                  auto-computed, live
```

## 13.2.2 Live Match Calculator Example

```
MATCH CALCULATOR â€” DOE STEM Access Initiative
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
Requested grant amount:              $310,000
Match basis: 10% of TOTAL PROJECT COST
Total project cost:                  $344,444  (grant + match)
Required match:                      $34,444

Committed so far:
  Cash match (district contribution)    $18,000
  In-kind (volunteer tutoring hours)    $9,200
  â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  Total committed:                      $27,200

SHORTFALL: $7,244                       âš  Budget not submission-ready

Suggested actions:
  â€¢ Log 2 more district staff in-kind time entries (est. $4,100
    based on standard rate)
  â€¢ Or reduce total project scope to lower the match basis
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
 â”œâ”€â”€ contribution_id
 â”œâ”€â”€ application_id
 â”œâ”€â”€ type                   VOLUNTEER_TIME | DONATED_GOODS | DONATED_SPACE |
 â”‚                          PROFESSIONAL_SERVICES
 â”œâ”€â”€ description
 â”œâ”€â”€ donor_name
 â”œâ”€â”€ valuation_method
 â”œâ”€â”€ valuation_amount
 â”œâ”€â”€ documentation: [document_id]      â†’ Evidence Library, Part 14
 â”œâ”€â”€ verification_status     PENDING | DOCUMENTED | VERIFIED
 â””â”€â”€ date_range
```

Every in-kind line requires `VERIFIED` documentation status before it counts toward the Match Calculator's committed total â€” an undocumented pledge is tracked (visible as `PENDING`) but does not close the match shortfall, preventing budgets from looking artificially complete.

---

# 13.4 Indirect Costs

## 13.4.1 Rate Determination

```
IndirectCostConfig
 â”œâ”€â”€ organization_id
 â”œâ”€â”€ rate_type              NEGOTIATED_NICRA | DE_MINIMIS_10PCT | FUNDER_CAPPED |
 â”‚                          NONE_CLAIMED
 â”œâ”€â”€ negotiated_rate_pct     nullable (from org's federally negotiated NICRA)
 â”œâ”€â”€ nicra_expiration_date   nullable
 â”œâ”€â”€ base_type               MTDC | TOTAL_DIRECT_COSTS | SALARIES_WAGES
 â””â”€â”€ funder_cap_pct          nullable (if the specific NOFO caps indirect
                              below the org's negotiated rate)
```

MTDC (Modified Total Direct Costs) base is computed automatically by excluding the standard exclusions (equipment, capital expenditures, the portion of subcontracts above $25,000, participant support costs) per Uniform Guidance Â§200.1, so the org never has to manually recompute the base by hand.

## 13.4.2 Example

```
INDIRECT COST CALCULATION â€” DOE STEM Access Initiative
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
Org's negotiated rate (NICRA, expires 2027-06-30):     15% de minimis alt.
Rate type applied:                                       DE_MINIMIS_10PCT
  (Funder's NOFO caps indirect at 10% â€” lower of org rate
   and funder cap always applies; flagged for awareness)

MTDC base:
  Personnel                $145,000
  Fringe                    $38,700
  Supplies                  $12,000
  Contractual (< $25K excl. threshold, fully included)  $8,000
  â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  MTDC Base:                $203,700

Indirect Costs (10% Ã— MTDC):                             $20,370
```

A funder cap below the org's negotiated NICRA rate is always surfaced explicitly (as above) â€” this is a common, easy-to-miss source of under-recovered overhead, and GrantPilot treats making it visible as a core value proposition rather than silently applying the lower number without comment.

---

# 13.5 Multi-Year Budgeting

## 13.5.1 Multi-Year Budget Object

```
Budget
 â”œâ”€â”€ budget_id
 â”œâ”€â”€ application_id
 â”œâ”€â”€ total_years             1-5
 â”œâ”€â”€ year_budgets: [YearBudget]
 â””â”€â”€ cumulative_totals_by_category

YearBudget
 â”œâ”€â”€ year_number              1, 2, 3...
 â”œâ”€â”€ period_start, period_end
 â”œâ”€â”€ line_items: [BudgetLineItem]
 â”œâ”€â”€ escalation_applied_pct   (e.g., 3% annual salary escalation from Year 1)
 â””â”€â”€ year_total
```

## 13.5.2 Multi-Year View Example

```
MULTI-YEAR BUDGET â€” Gates Early Literacy (3-Year Proposal)
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
                    Year 1       Year 2       Year 3       Total
Personnel          $180,000    $185,400     $190,962    $556,362
  (3% annual escalation applied Year 2+)
Fringe              $48,600     $50,058      $51,560    $150,218
Supplies            $15,000     $12,000      $10,000     $37,000
Contractual         $25,000     $25,000      $25,000     $75,000
Indirect (10%)      $26,860     $27,246      $27,752     $81,858
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
TOTAL               $295,460    $299,704     $305,274    $900,438
```

Multi-year budgets carry forward evidence citations and justification narratives year-over-year, with only the deltas (escalation, planned scope changes) requiring new narrative â€” the AI narrative generator (13.6) explicitly writes "Year 2 and 3 reflect a standard 3% cost-of-living escalation; no change in scope" rather than regenerating boilerplate from scratch each year.

---

# 13.6 Budget Narrative Generator

## 13.6.1 Generation Approach

The Budget Narrative Generator produces line-item justification text directly from `BudgetLineItem` data â€” it is the one section generator (12.5) with the tightest evidence coupling, since every sentence maps to a specific number already entered in the Budget Builder, eliminating the common failure mode of a budget narrative that doesn't match the budget spreadsheet.

## 13.6.2 Example

```
BUDGET NARRATIVE â€” Personnel (auto-generated from line items)
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
"Personnel costs total $180,000 in Year 1, consisting of a 0.5 FTE
Program Coordinator ($38,000, salary schedule on file) and a 1.0 FTE
Lead Instructor ($52,000), both dedicated to direct program delivery,
plus 0.2 FTE of Finance Director time ($15,000) allocated to grant
compliance and reporting. Fringe benefits are calculated at the
org's standard rate of 27% ($48,600), consistent with the org-wide
fringe policy on file."

Evidence used: Salary Schedule FY26, Fringe Benefit Policy v3
Flags: None â€” all figures reconcile with Budget Builder line items
```

If a narrative claim would ever diverge from the underlying budget number (e.g., a human manually edits the narrative text after a line item changes), a reconciliation check flags the mismatch before submission: *"Narrative states $180,000 but current Personnel total is $184,000 â€” regenerate or update?"*

---

# 13.7 Finance Approval Workflow

## 13.7.1 Finance-Specific Gate

Budgets flow through the same Approval Chain machinery as applications (Part 9) but with a dedicated Finance step that cannot be skipped or satisfied by a non-Finance role, enforcing segregation of duties per the Governance Rules Engine (Part 9.4.3):

```
Budget submitted for internal review
        â”‚
        â–¼
Finance Manager review (role:finance_manager, required â€” cannot be
the same individual who authored the budget's line items, per
Segregation of Duties rule, Part 9.4.3)
        â”‚
        â”œâ”€â”€ Validates match calculation (13.2)
        â”œâ”€â”€ Validates indirect cost rate application (13.4)
        â”œâ”€â”€ Confirms in-kind documentation status (13.3)
        â””â”€â”€ Checks against org's Chart of Accounts mapping (Part 20
             integrations, for post-award actuals tracking)
        â”‚
        â–¼
Finance sign-off â†’ Budget status: FINANCE_APPROVED
        â”‚
        â–¼
Joins the application's full Approval Chain (Part 9) as a required
artifact for Program Director / Executive Director / Board steps
```

## 13.7.2 Finance Review Panel Example

```
FINANCE REVIEW â€” DOE STEM Access Initiative Budget
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
âœ” Match requirement satisfied (10% required, 10.2% committed)
âœ” Indirect cost rate correctly applies lower of NICRA/funder cap
âš  2 in-kind contributions still PENDING documentation ($4,100)
âœ” No line item exceeds funder's per-category caps
âœ” Author â‰  Finance approver (segregation of duties satisfied)

Decision: [ Approve ]  [ Request Changes ]  [ Reject ]
```

---

# 13.8 Budget Readiness Score

```
BudgetReadinessScore = 0.30Â·MatchFullyCommitted + 0.25Â·NoCapViolations
                      + 0.20Â·DocumentationComplete + 0.15Â·NarrativeReconciled
                      + 0.10Â·FinanceApprovalObtained
```

```
BUDGET READINESS â€” DOE STEM Access Initiative              94%
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
âœ” Match fully committed                                30/30
âœ” No category cap violations                            25/25
â— Documentation complete (in-kind pending, 13.3)         16/20
âœ” Narrative reconciled with line items                   15/15
âœ” Finance approval obtained                               10/10 (pending
    only the in-kind docs above)
```

Budget Readiness feeds directly into the application-level Submission Readiness score (12.7) as one weighted input, keeping financial and narrative quality visible as distinct but integrated signals.

---

# 13.9 Financial Audit Trail

Consistent with the platform's append-only audit principle (Part 9.5): every `BudgetLineItem` change, match commitment, indirect rate application, and Finance decision is logged with actor, timestamp, before/after values, and â€” for submitted budgets â€” a hash-verified snapshot at the moment of `AUTHORIZED_FOR_SUBMISSION`, so a subsequent audit (internal, board, or funder Single Audit per Part 20) can reconstruct exactly what was represented and by whom, at any point in the budget's history.

---

# 13.10 Data Model Summary

```
Budget 1â”€â”€â”€* YearBudget 1â”€â”€â”€* BudgetLineItem
Budget 1â”€â”€â”€1 MatchRequirement
Budget 1â”€â”€â”€* InKindContribution
Budget 1â”€â”€â”€1 IndirectCostConfig (resolved from Organization + Opportunity)
Budget 1â”€â”€â”€1 BudgetReadinessScore
Budget 1â”€â”€â”€* FinanceApprovalDecision
```

---

# 13.11 Edge Cases & Failure Modes

| Scenario | System Behavior |
|---|---|
| Funder caps indirect below org's negotiated NICRA | Lower cap applied automatically, explicit variance note surfaced (13.4.2) rather than silently absorbed |
| In-kind pledge documentation never arrives before deadline | Match Calculator shows a persistent shortfall; Submission Readiness blocks; org must either secure alternate match or reduce project scope â€” no override that hides the shortfall |
| Multi-year budget's Year 2 requires a scope change mid-award | Creates a `BudgetAmendment` object routed through the same Finance + Approval Chain gate as the original (Part 9.4.3 Dual Control on Amendments) |
| Org has no negotiated NICRA and doesn't elect de minimis | `rate_type = NONE_CLAIMED`; indirect line is $0, flagged as a deliberate org choice (common for very small orgs where the 10% de minimis paperwork isn't yet worth it) rather than an error |
| Personnel line item's FTE % change conflicts with time-and-effort data post-award | Surfaced in Post-Award Compliance Monitoring (Part 20.4), not silently reconciled |

# End of Part 13

---

# Part 14 â€” Document Intelligence & OCR

# 14.0 Purpose

Document Intelligence is the trust layer beneath every evidence-based claim in GrantPilot: it ingests raw files (PDFs, scans, photos, Word docs), extracts and classifies their content, makes them searchable and citable, and governs their entire lifecycle from upload through expiration â€” so that "evidence-based AI" (Part 12) has something real to point to.

---

# 14.1 Document Lifecycle

```
UPLOAD â”€â”€â–¶ VIRUS/MALWARE SCAN â”€â”€â–¶ CLASSIFICATION (14.3) â”€â”€â–¶ OCR PIPELINE (14.4)
                                                                    â”‚
                                                                    â–¼
                                                          FIELD EXTRACTION
                                                                    â”‚
                                                                    â–¼
                                                          INDEXING (search +
                                                          Evidence Library, 14.5)
                                                                    â”‚
                              â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
                              â–¼                                     â–¼
                    VERSION CONTROL (14.6)              EXPIRATION TRACKING (14.7)
                              â”‚                                     â”‚
                              â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                                  â–¼
                                        ACTIVE (usable as evidence)
                                                  â”‚
                              â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                              â–¼                   â–¼                   â–¼
                        SUPERSEDED         EXPIRED (needs         ARCHIVED
                        (new version       renewal)               (retained for
                        uploaded)                                 audit, read-only)
```

## 14.1.1 Document Object

```
Document
 â”œâ”€â”€ document_id
 â”œâ”€â”€ organization_id
 â”œâ”€â”€ filename, mime_type, file_size, storage_uri  (14.2)
 â”œâ”€â”€ classification: { type, confidence }           (14.3)
 â”œâ”€â”€ ocr_status                PENDING | PROCESSING | COMPLETE | FAILED
 â”œâ”€â”€ extracted_text
 â”œâ”€â”€ extracted_fields: [{ field, value, confidence }]
 â”œâ”€â”€ version_number, prior_version_id               (14.6)
 â”œâ”€â”€ expiration_date            nullable             (14.7)
 â”œâ”€â”€ status                     ACTIVE | SUPERSEDED | EXPIRED | ARCHIVED
 â”œâ”€â”€ uploaded_by_user_id
 â”œâ”€â”€ evidence_tags: [tag]                            (14.5)
 â””â”€â”€ linked_claims: [{ application_id, section_id }]  (where this doc is cited)
```

---

# 14.2 Secure Storage Architecture

- **Encryption at rest**: AES-256, per-org envelope encryption keys, so a storage-layer breach cannot be decrypted without the org-specific key material (rotated per Part 21 security architecture).
- **Encryption in transit**: TLS 1.3 for all upload/download paths, including OCR pipeline internal transfers.
- **Org-isolated storage partitions**: every document lives under a storage path scoped by `organization_id`, with access-control validated at both the storage-bucket policy layer and the application layer â€” a defense-in-depth mirror of the org-isolation principle applied throughout the platform (Part 9.0, Part 7.0).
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

Low-confidence classifications are never silently filed â€” they land in a lightweight triage queue ("3 documents need a type confirmed") rather than being miscategorized invisibly, which would otherwise poison downstream evidence citation and expiration tracking.

---

# 14.4 OCR Pipeline

## 14.4.1 Pipeline Stages

```
Raw file (PDF/image/scan)
        â”‚
        â–¼
Format detection (native-text PDF vs. scanned image vs. photo)
        â”‚
   â”Œâ”€â”€â”€â”€â”´â”€â”€â”€â”€â”€â”
   â–¼           â–¼
Native text    OCR engine (layout-aware: tables, forms, multi-column)
extraction          â”‚
   â”‚                â–¼
   â”‚          Per-word/per-field confidence scoring
   â”‚                â”‚
   â””â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”˜
            â–¼
   Structured field extraction (document-type-specific templates,
   e.g., 990 form fields, audited financials line items, NICRA
   rate + effective dates)
            â”‚
            â–¼
   Human-in-the-loop correction queue (fields below 85% confidence)
            â”‚
            â–¼
   Final extracted_text + extracted_fields committed to Document
```

## 14.4.2 Human-in-the-Loop Correction Example

```
OCR REVIEW â€” Negotiated Indirect Cost Rate Agreement (NICRA)
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
Field: negotiated_rate_pct        Extracted: "1S%"    Confidence: 41% âš 
  [ Correct: 15% ]  [ Correct: 18% ]  [ Enter manually: ____ ]

Field: effective_date              Extracted: "07/01/2026"  Confidence: 96% âœ”
Field: expiration_date             Extracted: "06/30/2027"  Confidence: 96% âœ”
```

Corrections made by a human are fed back as fine-tuning signal for that document-type template's extraction model on an org-and-platform level (aggregated, anonymized per Part 22 boundaries), improving future OCR accuracy for the same funder/agency form formats over time.

---

# 14.5 Evidence Library

## 14.5.1 Purpose

The Evidence Library is the curated, tagged, reusable layer on top of raw Documents â€” it's what Draft Mode (Part 12.2.1) actually queries when writing narrative, so a claim always resolves to a specific, citable fact rather than an entire uploaded PDF.

```
EvidenceItem
 â”œâ”€â”€ evidence_id
 â”œâ”€â”€ organization_id
 â”œâ”€â”€ source_document_id
 â”œâ”€â”€ claim_type              STATISTIC | OUTCOME | PARTNERSHIP | CERTIFICATION |
 â”‚                           TESTIMONIAL | CAPACITY_FACT
 â”œâ”€â”€ claim_text               "180 students demonstrated a 22-point
 â”‚                              proficiency gain in the 2024-25 program year"
 â”œâ”€â”€ source_citation           "Outcomes Report 2024-25, p.4"
 â”œâ”€â”€ program_area_tags: [tag]
 â”œâ”€â”€ reusability_scope         ANY_APPLICATION | FUNDER_SPECIFIC | EXPIRED
 â”œâ”€â”€ last_used_in: [application_id]
 â””â”€â”€ verified_by_user_id       (human who confirmed this is accurate and
                                 current before it entered the library)
```

## 14.5.2 Evidence Reuse Example

```
EVIDENCE LIBRARY SEARCH â€” "STEM proficiency gain"
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
1. "180 students demonstrated a 22-point proficiency gain..."
   Source: Outcomes Report 2024-25 Â· Used in 3 prior applications
   Last used: NEA Arts Access Grant (2025, AWARDED)

2. "34% of third-graders met state STEM benchmarks countywide..."
   Source: District Needs Assessment 2026 Â· Used in 1 prior application

[ Insert into current section ]   [ View full source document ]
```

Every reuse links back to `last_used_in`, giving staff (and the AI) visibility into which evidence has a track record in *funded* applications specifically â€” feeding the Narrative Score's Persuasiveness Signal (Part 12.6.1).

---

# 14.6 Version Control

## 14.6.1 Versioning Model

Every document revision creates a new immutable version rather than overwriting content, mirroring the platform-wide "corrections are new events" audit principle:

```
DocumentVersion
 â”œâ”€â”€ version_id
 â”œâ”€â”€ document_id
 â”œâ”€â”€ version_number
 â”œâ”€â”€ uploaded_by_user_id
 â”œâ”€â”€ change_summary            (required for manual re-uploads: "Updated
 â”‚                               with FY26 audited figures")
 â”œâ”€â”€ diff_from_prior            (text diff for OCR'd content, where applicable)
 â””â”€â”€ created_at
```

## 14.6.2 Rollback & Diff View

```
AUDITED FINANCIALS â€” Version History
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
v3 (current)   Uploaded 2026-07-01   "FY25 audit, final"
v2             Uploaded 2026-03-15   "FY25 audit, draft â€” auditor
                                       adjustments pending"
v1             Uploaded 2025-01-10   "FY24 audit, final"

[ View Diff v2 â†’ v3 ]   [ Restore v2 as current ]  (creates v4, does
                                                      not delete v3)
```

Restoring a prior version never deletes history â€” it creates a new version that happens to match the restored content, preserving a complete, tamper-evident chain.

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
DOCUMENT EXPIRATION STATUS â€” Riverside Youth Development
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
ðŸ”´ General Liability Insurance          Expired 4 days ago
ðŸŸ¡ NICRA                                 Expires in 62 days
ðŸŸ¡ D&O Insurance                         Expires in 28 days
ðŸŸ¢ Audited Financials (FY25)             Current through Dec 2026
ðŸŸ¢ 501(c)(3) Determination                No expiration
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
âš  1 expired document is cited as evidence in 2 active applications
  (NEA Arts Access, DOE STEM Continuation) â€” renewal recommended
  before submission.
```

An expired document does not retroactively invalidate a already-`SUBMITTED` application, but it **does** block new citations of that document in Draft Mode (Part 12.2.1) and appears as a blocking item in Package Validation (14.9) for any application still in `DRAFTING`.

---

# 14.8 Attachment Manager

## 14.8.1 Per-Application Attachment Checklist

Attachment requirements are derived from the Requirements Engine (Part 11) and rendered as a concrete, trackable checklist rather than a paragraph buried in a NOFO:

```
AttachmentRequirement
 â”œâ”€â”€ requirement_id
 â”œâ”€â”€ application_id
 â”œâ”€â”€ document_type_required     (14.3.1 taxonomy)
 â”œâ”€â”€ format_constraints          { max_pages, max_file_size_mb,
 â”‚                                 allowed_mime_types, naming_convention }
 â”œâ”€â”€ satisfied_by_document_id    nullable
 â””â”€â”€ status                      MISSING | ATTACHED | FORMAT_INVALID | EXPIRED
```

## 14.8.2 Example

```
ATTACHMENT MANAGER â€” DOE STEM Access Initiative
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
âœ” 501(c)(3) Determination Letter        Attached (PDF, 1 page)
âœ” Board Roster                          Attached (PDF, 2 pages)
âœ” Audited Financials (most recent)      Attached (PDF, 34 pages)
âœ˜ Letters of Support (2 required)        1 of 2 attached
âœ˜ Indirect Cost Rate Agreement           FORMAT_INVALID
    Uploaded as .docx â€” funder requires .pdf per NOFO Â§VI.3
ðŸ”´ Insurance Certificate                 EXPIRED (see 14.7.2)
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
3 blocking issues before this application can pass Package
Validation (14.9).
```

---

# 14.9 Package Validation

## 14.9.1 Pre-Submission Validation

Package Validation is the final document-layer check run immediately before an application enters the Approval Chain (Part 9) and again immediately before submission (Part 9.3), catching mechanical failures that have nothing to do with narrative or budget quality but sink applications just as reliably:

```
PACKAGE VALIDATION â€” DOE STEM Access Initiative
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
âœ” All required attachments present and format-valid
âœ” No expired documents cited in final package
âœ” Page limits respected on all narrative sections
âœ” File naming convention matches funder spec
    (e.g., "OrgName_SectionName_2026.pdf")
âœ” Total package size under funder's upload limit (25MB)
âœ” No orphaned evidence citations (every cited claim resolves to
  an attached or referenced document)
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
PACKAGE VALIDATION: PASSED â€” ready for Approval Chain
```

## 14.9.2 Validation Failure Example

```
PACKAGE VALIDATION â€” NEA Arts Access Grant                 FAILED
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
âœ˜ Methodology section: 6 pages (limit: 5)
âœ˜ Budget Narrative cites "Salary Schedule FY26" but that document
  is not included in the attachment package â€” Grants.gov portals
  do not accept Evidence Library links, only actual file uploads
âœ” All other checks passed
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
2 blocking issues. Cannot proceed to Approval Chain until resolved.
```

The second failure type â€” evidence cited internally but never actually packaged for the funder â€” is a common real-world failure mode this validation is specifically designed to catch, since GrantPilot's internal Evidence Library links are invisible to a funder reading a submitted PDF packet.

---

# 14.10 Data Model Summary

```
Document 1â”€â”€â”€* DocumentVersion
Document 1â”€â”€â”€* EvidenceItem
Document *â”€â”€â”€* Application (via AttachmentRequirement / linked_claims)
Document 1â”€â”€â”€1 ExpirationRule (derived from classification type)
Application 1â”€â”€â”€* AttachmentRequirement
Application 1â”€â”€â”€1 PackageValidationResult
```

---

# 14.11 Edge Cases & Failure Modes

| Scenario | System Behavior |
|---|---|
| OCR confidence is uniformly low across an entire document (poor scan quality) | Document flagged `NEEDS_RESCAN`, human prompted to re-upload a clearer copy rather than proceeding on unreliable extracted text |
| A document is cited as evidence, then later superseded by a new version with materially different figures | All `linked_claims` referencing the old version are flagged for review in every application currently in `DRAFTING`/`PURSUING` â€” silent divergence between evidence and narrative is treated as a compliance risk |
| Funder requires a document format GrantPilot cannot natively export (e.g., a specific fillable government PDF form) | Attachment Manager supports "external form" mode: the requirement is tracked and validated for presence/format, but the form itself is completed outside GrantPilot and uploaded as the final artifact |
| Two documents classified identically are both marked as the "current" 501(c)(3) letter | Classification Engine enforces a single-current-per-type default per org for a defined set of types (legal/governance), prompting explicit resolution rather than allowing ambiguous duplicates |
| An Evidence Item's source document expires mid-application-drafting | Evidence Item is not deleted, but flagged `EXPIRED` and excluded from new Draft Mode suggestions until the source is renewed or the item is manually re-verified |

# End of Part 14

---

# Part 16 â€” Collaboration Platform

# 16.0 Purpose

Grant-seeking is never a solo activity â€” Grant Writers, Program Managers, Finance, Compliance, Executives, and often external partners (fiscal sponsors, subrecipients, consultants) all touch the same application at different times. The Collaboration Platform makes that coordination visible and safe: comments and mentions keep conversation attached to the exact content it's about, assignments create accountability, reviews structure quality gates, and external collaborator access extends the workspace without breaking org isolation.

---

# 16.1 Comments

## 16.1.1 Comment Object

Comments attach to any addressable object in the platform â€” a proposal section, a specific paragraph range, a budget line item, a document, or an entire application â€” rather than living in a disconnected general chat.

```
Comment
 â”œâ”€â”€ comment_id
 â”œâ”€â”€ organization_id
 â”œâ”€â”€ target_type          SECTION | TEXT_RANGE | BUDGET_LINE_ITEM |
 â”‚                        DOCUMENT | APPLICATION | OPPORTUNITY
 â”œâ”€â”€ target_id
 â”œâ”€â”€ text_range_anchor      nullable { start_offset, end_offset, quoted_text }
 â”œâ”€â”€ author_user_id
 â”œâ”€â”€ body                   (supports @mentions, 16.2)
 â”œâ”€â”€ thread_id              (root comment or reply)
 â”œâ”€â”€ status                 OPEN | RESOLVED
 â”œâ”€â”€ resolved_by_user_id     nullable
 â””â”€â”€ created_at, edited_at
```

## 16.1.2 Inline Comment Example

```
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚  "...our STEM Access program has already demonstrated a 22-      â”‚
â”‚   point proficiency gain among 180 participating students..."    â”‚
â”‚                                                          [3 ðŸ’¬]    â”‚
â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚  ðŸ’¬ Sarah Chen (Finance Manager)                                  â”‚
â”‚     "Can we cite the specific report here? Compliance flagged    â”‚
â”‚      unsourced stats in the last submission."                    â”‚
â”‚                                                                    â”‚
â”‚  â†³ Marcus Webb (Grant Writer)                                     â”‚
â”‚     "Good catch â€” added citation to Outcomes Report 2024-25."     â”‚
â”‚                                                                    â”‚
â”‚  [ Resolve Thread ]                                                â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

Resolving a thread does not delete it â€” resolved threads remain visible (collapsed) in the section's history, consistent with the platform's append-only audit posture, and a `RESOLVED` thread attached to a `TEXT_RANGE` that later changes is automatically re-flagged if the underlying text is edited again after resolution.

---

# 16.2 Mentions

## 16.2.1 Mention Resolution & Routing

```
@mention parsing:
  "@Sarah" â†’ resolves to org members named Sarah (disambiguation
             prompt if multiple matches)
  "@finance-team" â†’ resolves to a role-based group mention (all
             users with role:finance_manager in this org)
  "@external:jane@fiscalsponsor.org" â†’ resolves to an External
             Collaborator (16.5), only if they already have scoped
             access to this specific object
```

A mention immediately generates a targeted notification (Part 10) at `MEDIUM` priority by default, escalated to `HIGH` if the mention occurs inside a comment marked "urgent" or attached to an item with an approaching SLA (Part 9.1).

## 16.2.2 Mention Feed

Every user has a personal "Mentions & Assignments" feed distinct from the general activity feed (16.7) â€” a filtered view guaranteeing nothing directed at them personally gets lost in organization-wide noise.

---

# 16.3 Assignments

## 16.3.1 Assignment Object

Assignments create ownership and accountability at the section, task, and document level â€” every unit of work in an active application has exactly one accountable owner at any given time, even if multiple people contribute.

```
Assignment
 â”œâ”€â”€ assignment_id
 â”œâ”€â”€ target_type            SECTION | ATTACHMENT_REQUIREMENT | BUDGET_LINE_ITEM |
 â”‚                          REVIEW_TASK | DELIVERABLE (Part 20)
 â”œâ”€â”€ target_id
 â”œâ”€â”€ assigned_to_user_id
 â”œâ”€â”€ assigned_by_user_id
 â”œâ”€â”€ due_date                nullable
 â”œâ”€â”€ status                  ASSIGNED | IN_PROGRESS | COMPLETE | OVERDUE
 â””â”€â”€ priority                LOW | MEDIUM | HIGH
```

## 16.3.2 Assignment Board Example

```
MY ASSIGNMENTS â€” Marcus Webb, Grant Writer
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
ðŸ”´ Methodology section, DOE STEM                Due tomorrow
ðŸŸ¡ Resolve 2 comment threads, NEA Arts Access    Due in 3 days
ðŸŸ¢ Draft Sustainability section, Gates Literacy  Due in 9 days
âœ” Attach Letters of Support, DOE STEM            Completed Jul 24
```

Reassignment preserves history (`prior_assignee_id` retained), and bulk reassignment is supported for the common real-world case of a Grant Writer going on leave mid-cycle â€” a Grant Director can reassign their entire open assignment queue in one action, each individual reassignment still logged separately.

---

# 16.4 Reviews

## 16.4.1 Review Request Object

Reviews are structured, closable review *rounds* distinct from ad hoc comments â€” they map directly onto the Human Review Workflow (Part 12.8) and Reviewer Mode (Part 12.2.5), giving quality gates a defined start and end rather than an open-ended comment thread.

```
ReviewRequest
 â”œâ”€â”€ review_id
 â”œâ”€â”€ application_id
 â”œâ”€â”€ scope                  FULL_APPLICATION | SPECIFIC_SECTIONS
 â”œâ”€â”€ section_ids: [section_id]   (if scoped)
 â”œâ”€â”€ requested_by_user_id
 â”œâ”€â”€ reviewer_user_ids: [user_id]
 â”œâ”€â”€ review_type             CONTENT | COMPLIANCE | EXECUTIVE | EXTERNAL_PEER
 â”œâ”€â”€ due_date
 â”œâ”€â”€ status                  REQUESTED | IN_PROGRESS | COMPLETE
 â””â”€â”€ review_outcomes: [{ reviewer_id, verdict: APPROVE|CHANGES_REQUESTED,
                          comments: [comment_id] }]
```

## 16.4.2 Review Round Example

```
REVIEW REQUEST â€” DOE STEM Access Initiative (Full Application)
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
Requested by: Marcus Webb (Grant Writer)     Due: Jul 24
Reviewers: Priya Nair (Program Manager), Sarah Chen (Finance Manager)

Priya Nair       âœ” APPROVE           "Strong narrative, ready."
Sarah Chen       â— CHANGES REQUESTED  "Budget narrative needs the
                                       in-kind documentation note
                                       (see comment thread)."
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
Status: IN_PROGRESS â€” 1 of 2 reviewers complete
```

A `ReviewRequest` reaching full `COMPLETE` with all `APPROVE` verdicts is a prerequisite input to Submission Readiness (Part 12.7) â€” it is a quality signal, not itself the governance gate (which remains the Approval Chain, Part 9), keeping the same clean separation between operational quality workflows and structural governance used throughout the platform.

---

# 16.5 External Collaborators

## 16.5.1 Scoped Access Model

External Collaborators (fiscal sponsors, subrecipients, pro bono consultants, partner-org staff contributing a letter of support or joint section) get the most restrictive access tier in the platform's RBAC model (Part 3), scoped to specific objects rather than the org's workspace generally.

```
ExternalCollaboratorGrant
 â”œâ”€â”€ grant_id
 â”œâ”€â”€ organization_id           (the inviting org)
 â”œâ”€â”€ external_user_email
 â”œâ”€â”€ scoped_objects: [{ type: SECTION|DOCUMENT|APPLICATION, id }]
 â”œâ”€â”€ permissions               VIEW | COMMENT | EDIT   (per scoped object)
 â”œâ”€â”€ expires_at                 (time-boxed by default, e.g., 30 days)
 â”œâ”€â”€ invited_by_user_id
 â””â”€â”€ status                    INVITED | ACTIVE | EXPIRED | REVOKED
```

## 16.5.2 Invitation & Guardrails

```
Grant Director invites external partner
        â”‚
        â–¼
System generates scoped invitation: "Jane Ortiz (Fiscal Sponsor)
can VIEW + COMMENT on 'Organizational Capacity' section of DOE
STEM Access Initiative only, expiring in 30 days"
        â”‚
        â–¼
Jane receives email invite â†’ lightweight external account (no
full org membership, cannot see org's other applications, budgets,
Evidence Library, or Discovery feed)
        â”‚
        â–¼
Access auto-expires at expires_at; Grant Director can extend or
revoke early at any time; all actions logged with
"acted_as: EXTERNAL_COLLABORATOR" tag in the audit trail
```

External Collaborators can never be granted access to Budget line items, the Evidence Library, or any other application in the org by default â€” each grant is single-object-scoped and requires an explicit new grant to extend, preventing the common real-world failure of an external partner's access silently expanding over time.

---

# 16.6 Presence

## 16.6.1 Real-Time Presence Model

```
PresenceState (ephemeral, in-memory, not persisted to audit log)
 â”œâ”€â”€ user_id
 â”œâ”€â”€ organization_id
 â”œâ”€â”€ viewing_object: { type, id }
 â”œâ”€â”€ editing_range            nullable (live cursor position, for
 â”‚                             concurrent section editing)
 â”œâ”€â”€ last_heartbeat_at
 â””â”€â”€ status                    VIEWING | EDITING | IDLE
```

## 16.6.2 UI Example

```
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚  Methodology Section                    ðŸ‘¥ Priya (viewing)       â”‚
â”‚                                          âœï¸  Marcus (editing)     â”‚
â”‚                                                                    â”‚
â”‚  "Our evidence-based curriculum draws on..."                      â”‚
â”‚                                          â–â† Marcus's live cursor   â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 16.6.3 Conflict Avoidance

Rather than silent last-write-wins overwrites, concurrent editing on the same paragraph range triggers a soft-lock warning: *"Marcus is currently editing this paragraph â€” your changes will be merged when they finish, or you can request they pause."* True simultaneous multi-cursor editing (Google-Docs-style operational transform) is supported at the paragraph level; section-level structural changes (reordering, deleting) require an exclusive lock to avoid destructive merge conflicts.

---

# 16.7 Activity Feed

## 16.7.1 Feed Scope Levels

| Scope | Shows |
|---|---|
| Application-level | Every comment, assignment, review, edit, and status change on one application |
| Organization-level | Cross-application activity: new opportunities discovered, applications entering/leaving stages, awards recorded |
| Personal | The user's own mentions, assignments, and watched-item activity (16.2.2) |

## 16.7.2 Example â€” Application Activity Feed

```
ACTIVITY â€” DOE STEM Access Initiative
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
Jul 25, 2:14 PM   Marcus Webb resolved a comment thread on
                   Methodology section
Jul 25, 1:50 PM   Sarah Chen requested changes on Budget Narrative
                   (Finance Review, Part 13.7)
Jul 25, 11:02 AM  AI Drafting Agent generated Evaluation Plan
                   section (Draft Mode) â€” pending review
Jul 24, 4:30 PM   Priya Nair approved Full Application Review
                   (Part 16.4)
Jul 24, 9:15 AM   Jane Ortiz (External Collaborator) commented on
                   Organizational Capacity section
Jul 23, 3:40 PM   Application moved DRAFTING â†’ status unchanged,
                   Narrative Score updated 71 â†’ 78
```

Activity entries generated by AI actions (12.9 GenerationEvent) are visually distinguished from human actions in the feed, preserving the platform-wide principle that AI contribution is always transparent and never presented as indistinguishable from human work.

---

# 16.8 Data Model Summary

```
Organization 1â”€â”€â”€* Comment
Comment 1â”€â”€â”€* Comment (threaded replies)
Organization 1â”€â”€â”€* Assignment
Application 1â”€â”€â”€* ReviewRequest 1â”€â”€â”€* ReviewOutcome
Organization 1â”€â”€â”€* ExternalCollaboratorGrant
Application 1â”€â”€â”€* ActivityEvent
PresenceState (ephemeral, Redis-backed, not part of durable schema)
```

---

# 16.9 Edge Cases & Failure Modes

| Scenario | System Behavior |
|---|---|
| External Collaborator's access expires mid-edit | In-progress unsaved edits are preserved locally and surfaced to the inviting Grant Director as "Jane's access expired with unsaved comment text â€” extend access to let her finish?" rather than silently discarding contributed content |
| A user is @mentioned but has no permission to view the target object | Mention notification is suppressed and the mentioning user is warned inline: "Sarah doesn't have access to this budget â€” mention not delivered" rather than silently failing |
| Two reviewers submit conflicting verdicts (one Approve, one Changes Requested) on the same ReviewRequest | Both outcomes retained; ReviewRequest status remains `IN_PROGRESS` until every reviewer completes or the requester manually closes it with the conflict noted |
| A comment thread's anchored text is deleted entirely | Comment is preserved but re-anchors to the nearest surviving paragraph boundary with a "quoted text no longer present" indicator, never silently orphaned or deleted |
| An org tries to grant an External Collaborator access to the Evidence Library or another application | Blocked at the permission layer with an explicit error â€” External Collaborator scope is a hard ceiling, not a default that happens to be narrow |

# End of Part 16

---


---

# Part 9 â€” Eligibility Analysis Engine

Eligibility analysis is specified in Foundation Block B (Opportunity Intelligence Panel / Eligibility Score) and deepened in Part 8 scoring (eligibility likelihood vs application competitiveness). Implementation must produce an explainable eligibility report per opportunity with confidence, match reasons, and blocking gaps.

# End of Part 9

---

# Part 10 â€” Grant Pipeline Management

Pipeline stages, views (Kanban / Table / Calendar / Portfolio), and lifecycle transitions are specified in Foundation Block B (Grant Pipeline Architecture). Implementation must enforce stage guards and feed portfolio analytics (Part 19).

# End of Part 10

---

# Part 15 â€” Evidence Library & Knowledge Management

Evidence library mechanics are specified in Part 14 (Document Intelligence). Organizational memory, learning loops, and retrieval are specified in Part 22. Implementation must connect evidence objects to proposal sections and keep knowledge org-isolated.

# End of Part 15

---

# Part 17 â€” Governance & Approval Workflows
## Governance & Executive Operations
---

# 9.0 Purpose & Design Philosophy

GrantPilot treats grant-seeking as an organizational liability surface, not just a revenue opportunity. A submitted application carries legal representations, budget commitments, and reputational exposure on behalf of the organization. Part 9 defines the control plane that sits above the AI and staff workflows to ensure that **no binding action leaves the organization without an accountable human decision-maker attached to it.**

Core governance tenets, inherited from the platform-wide principles:

- **AI assists, never authorizes.** Every AI-generated recommendation, draft, or score is an input to a human decision, never a substitute for one.
- **Evidence attaches to every decision.** Approvals, rejections, and delegations must reference the underlying data (fit score, compliance check, budget variance) that justified them.
- **Approval gates are structural, not optional.** They are enforced at the database/workflow-engine level â€” a submission cannot transition to `SUBMITTED` without a satisfied approval chain, regardless of UI path taken.
- **Org isolation is absolute.** Governance rules, approval chains, and executive dashboards are scoped per-tenant (organization_id) with no cross-org visibility, even for GrantPilot's own AI training pipelines (see Part 15 for anonymization boundaries).
- **Auditability is retroactive-proof.** Every governance event is append-only. Nothing is edited or deleted; corrections are new events layered on top.

---

# 9.1 Approval Chain Architecture

## 9.1.1 Concept

An **Approval Chain** is a configurable, ordered (or parallel) sequence of human approval steps that a grant-related object (application, budget, report, or amendment) must pass through before it can move to a "committed" state (submitted to funder, financial report filed, contract signed).

Chains are defined per organization and can vary by:

- Grant dollar amount (tiered thresholds)
- Funder type (federal vs. private foundation vs. state)
- Department/program area
- Risk classification (see 9.5 Governance Rules Engine)
- Object type (new application, continuation, budget amendment, no-cost extension, final report)

## 9.1.2 Chain Structure

```
ApprovalChain
 â”œâ”€â”€ chain_id
 â”œâ”€â”€ organization_id
 â”œâ”€â”€ name                     e.g. "Federal Grants > $250K"
 â”œâ”€â”€ trigger_conditions        [{ field: "award_amount", op: ">=", value: 250000 },
 â”‚                               { field: "funder_type", op: "=", value: "FEDERAL" }]
 â”œâ”€â”€ steps: [ApprovalStep]     ordered list, may include parallel groups
 â”œâ”€â”€ escalation_policy_id      â†’ Part 10 escalation rules
 â”œâ”€â”€ sla_hours_per_step
 â”œâ”€â”€ is_active
 â””â”€â”€ version                   chains are versioned; in-flight approvals pin to
                                 the version active when initiated
```

```
ApprovalStep
 â”œâ”€â”€ step_id
 â”œâ”€â”€ chain_id
 â”œâ”€â”€ order                     1, 2, 3... or same order = parallel group
 â”œâ”€â”€ approver_type             ROLE | SPECIFIC_USER | DYNAMIC (e.g. "Program Director of {department}")
 â”œâ”€â”€ approver_ref               "role:finance_director" | "user:usr_1284" | "dynamic:program_director"
 â”œâ”€â”€ required                  bool â€” can this step be skipped by policy?
 â”œâ”€â”€ quorum                     for parallel groups: "ALL" | "ANY" | "N_OF_M" (n=2, m=3)
 â”œâ”€â”€ can_delegate               bool
 â”œâ”€â”€ can_request_changes        bool
 â””â”€â”€ auto_approve_if            optional condition (e.g., compliance_score >= 98 AND amount < 5000)
```

## 9.1.3 Example: Multi-Tier Federal Application Chain

```
Chain: "Federal Grants > $250K" (v3)
Trigger: award_amount >= 250000 AND funder_type = FEDERAL

Step 1 (order=1, required)
  Approver: Program Director (dynamic, based on submitting department)
  SLA: 48 hours
  Can request changes: yes

Step 2 (order=2, parallel group, quorum=ALL)
  â”œâ”€â”€ Approver: Finance Director        (role:finance_director)
  â””â”€â”€ Approver: Compliance Officer      (role:compliance_officer)
  SLA: 72 hours each

Step 3 (order=3, required)
  Approver: Executive Director          (role:executive_director)
  SLA: 48 hours
  Can delegate: yes (delegate must be Deputy ED or above)

Step 4 (order=4, conditional)
  Approver: Board Grants Committee Chair
  Trigger: award_amount >= 1,000,000
  SLA: 5 business days
```

## 9.1.4 Approval Chain Runtime â€” ASCII Workflow

```
   [Application reaches READY_FOR_APPROVAL]
                  â”‚
                  â–¼
       â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
       â”‚ Resolve applicable   â”‚
       â”‚ ApprovalChain (v3)   â”‚  â† evaluated against trigger_conditions
       â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                  â–¼
       â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
       â”‚ Instantiate          â”‚
       â”‚ ApprovalChainRun     â”‚  (snapshot of chain version + resolved approvers)
       â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                  â–¼
        Step 1: Program Director
        status: PENDING â†’ notified (Part 10)
                  â”‚
        â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
        â–¼         â–¼              â–¼
     APPROVE   REQUEST_CHANGES  REJECT
        â”‚         â”‚              â”‚
        â”‚         â–¼              â–¼
        â”‚   Application â†’ DRAFT   Application â†’ REJECTED
        â”‚   (chain run cancelled)  (chain run closed, reason logged)
        â–¼
   Step 2 (parallel): Finance Director + Compliance Officer
        â”‚
        â”œâ”€â”€ Finance: APPROVE (attaches budget variance note)
        â””â”€â”€ Compliance: APPROVE (attaches compliance checklist v7)
        â”‚
   quorum ALL satisfied â†’ advance
        â–¼
   Step 3: Executive Director
        â”‚
        â–¼ APPROVE (or delegates to Deputy ED)
        â”‚
   amount >= 1,000,000? â”€â”€ yes â”€â”€â–º Step 4: Board Committee Chair
        â”‚ no                              â”‚
        â–¼                                 â–¼ APPROVE
   Chain COMPLETE                    Chain COMPLETE
        â”‚
        â–¼
  Application â†’ AUTHORIZED_FOR_SUBMISSION
  (Part 11 submission workflow unlocked)
```

## 9.1.5 Delegation

- A delegate acts with the full authority of the original approver but the system permanently records `acted_as_delegate_for: usr_id` on the decision record.
- Delegation requires the delegate to meet a minimum role/rank defined per step (`can_delegate` + `delegate_min_role`).
- Delegated approvals still count toward quorum but are flagged in the Executive Review Center with a delegation badge for transparency.

---

# 9.2 Executive Review Center

## 9.2.1 Purpose

A single pane of glass for anyone holding an approval role (Program Director, Finance Director, Compliance Officer, Executive Director, Board Chair) to see everything awaiting their decision, everything they've decided, and organization-wide governance health.

## 9.2.2 Layout

```
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚  EXECUTIVE REVIEW CENTER                     Org: Riverside Youth  â”‚
â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚  MY QUEUE (3)          â”‚  ORG APPROVAL HEALTH                      â”‚
â”‚  â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€     â”‚  â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€                â”‚
â”‚  â€¢ NEA Arts Grant       â”‚  Avg. approval cycle time: 3.2 days      â”‚
â”‚    $85,000 Â· Step 2/3   â”‚  On-time rate (30d):        91%          â”‚
â”‚    SLA: 18h remaining   â”‚  Overdue approvals:          1  âš         â”‚
â”‚                         â”‚  Escalated this month:       2           â”‚
â”‚  â€¢ DOE STEM Continuationâ”‚                                           â”‚
â”‚    $310,000 Â· Step 3/4  â”‚  APPROVALS BY STAGE                       â”‚
â”‚    SLA: OVERDUE 6h  ðŸ”´  â”‚  â–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–‘â–‘ Program Director  (4)         â”‚
â”‚                         â”‚  â–ˆâ–ˆâ–ˆâ–‘â–‘â–‘â–‘â–‘â–‘â–‘ Finance/Compliance (2)        â”‚
â”‚  â€¢ Amendment: NCE       â”‚  â–ˆâ–‘â–‘â–‘â–‘â–‘â–‘â–‘â–‘â–‘ Executive Director (1)        â”‚
â”‚    Request, HRSA grant  â”‚                                           â”‚
â”‚    Step 1/2             â”‚  DECISION HISTORY (last 90 days)          â”‚
â”‚                         â”‚  Approved: 34   Rejected: 3  Changes: 11  â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 9.2.3 Decision Record Detail View

Every item in the queue expands into a **Decision Packet** â€” the evidence bundle the approver needs, assembled automatically:

```
DECISION PACKET â€” NEA Arts Grant ($85,000)
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
Fit Score:              91/100  (AI-generated, see rationale)
Compliance Score:        97%    (2 minor flags â€” see below)
Budget Variance:        +$0 vs. approved program budget
Prior Funder History:    2 prior awards, 100% on-time reporting
Draft Completeness:      100% (all required sections present)
Reviewer Notes (Program Director, Step 1):
  "Strong alignment with youth arts initiative. Recommend approval."

Compliance Flags:
  âš  Indirect cost rate (12%) not yet confirmed against NICRA
  âš  Letter of support from partner org still in DRAFT status

Actions: [ Approve ]  [ Request Changes ]  [ Reject ]  [ Delegate ]
```

This packet composition guarantees the **evidence-based principle**: an approver never has to go hunting across the app for context.

## 9.2.4 Data Model

```
ApprovalChainRun
 â”œâ”€â”€ run_id
 â”œâ”€â”€ organization_id
 â”œâ”€â”€ chain_id, chain_version
 â”œâ”€â”€ subject_type            APPLICATION | BUDGET_AMENDMENT | FINAL_REPORT | NCE_REQUEST
 â”œâ”€â”€ subject_id
 â”œâ”€â”€ status                  IN_PROGRESS | COMPLETE | REJECTED | CANCELLED
 â”œâ”€â”€ current_step_order
 â”œâ”€â”€ started_at, completed_at
 â””â”€â”€ decisions: [ApprovalDecision]

ApprovalDecision
 â”œâ”€â”€ decision_id
 â”œâ”€â”€ run_id, step_id
 â”œâ”€â”€ decided_by_user_id
 â”œâ”€â”€ acted_as_delegate_for   nullable
 â”œâ”€â”€ decision                APPROVE | REJECT | REQUEST_CHANGES
 â”œâ”€â”€ decision_evidence_snapshot   (JSON: fit score, compliance score, etc. at time of decision)
 â”œâ”€â”€ comment
 â”œâ”€â”€ decided_at
 â””â”€â”€ sla_breached            bool
```

---

# 9.3 Submission Authorization Gate

## 9.3.1 The Gate

The **Submission Authorization Gate** is a hard system boundary, not a UI convenience. The `submitToFunder()` mutation is rejected server-side unless:

1. `ApplicationStatus = AUTHORIZED_FOR_SUBMISSION`
2. `ApprovalChainRun.status = COMPLETE` for the resolved chain
3. All `required` requirement-engine checklist items (Part 11) are `SATISFIED`
4. No open `BLOCKING` compliance flags exist
5. The user invoking submission holds a role permitted to execute submission (`role:submitter` or above) â€” approval authority and submission authority are **separate permissions** by design, preventing a single compromised or careless account from both approving and firing off a submission.

```
def can_submit(application) -> Result:
    if application.status != "AUTHORIZED_FOR_SUBMISSION":
        return Blocked("Approval chain incomplete")
    if application.blocking_flags.count > 0:
        return Blocked(f"{n} blocking compliance flags open")
    if not user.has_permission("submission:execute"):
        return Blocked("User lacks submission authority")
    return Authorized(evidence=application.decision_packet)
```

## 9.3.2 Post-Submission Lock

Once submitted, the application record is **frozen** (immutable snapshot stored, see 9.6 Audit) and a new `SubmissionRecord` is created linking to the exact document version, approval chain run, and submitting user. Any subsequent changes (amendments) open a *new* governed object rather than mutating history.

---

# 9.4 Decision Management

## 9.4.1 Decision Types

| Decision | Effect | Who Can Reverse |
|---|---|---|
| `APPROVE` | Advances chain to next step/quorum check | Original approver within 1 hour ("undo window"), or next-level approver via override |
| `REJECT` | Terminates chain; application returns to `DRAFT` with rejection reason attached | Executive Director override only |
| `REQUEST_CHANGES` | Returns application to assigned drafter with specific change requests tied to sections | Auto-resolves when re-submitted to chain |
| `DELEGATE` | Reassigns the decision to a named delegate; original approver remains accountable-of-record | Delegate or original approver |
| `ESCALATE` | Manually escalates before SLA breach (e.g., "I need Legal's input") | N/A â€” creates ad hoc reviewer step |

## 9.4.2 Request-Changes Loop

```
Approver clicks "Request Changes" on Step 2 (Compliance Officer)
        â”‚
        â–¼
Modal: Select sections + comments
  â˜‘ Budget Narrative â€” "Indirect cost rate needs NICRA citation"
  â˜‘ Attachments â€” "Missing signed MOU with fiscal sponsor"
        â”‚
        â–¼
ChangeRequest created, linked to ApplicationDraft version N
Application status â†’ CHANGES_REQUESTED
Assigned drafter notified (Part 10, HIGH priority)
        â”‚
        â–¼
Drafter edits sections, marks each ChangeRequest item RESOLVED
        â”‚
        â–¼
Drafter clicks "Resubmit for Approval"
        â”‚
        â–¼
Chain resumes at the SAME step that requested changes
(does not restart from Step 1 â€” configurable per chain: `resume_policy: SAME_STEP | RESTART`)
```

## 9.4.3 Governance Rules Engine

The Governance Rules Engine evaluates a set of declarative org-defined policies against every governed object transition. Rules are separate from Approval Chains â€” chains define *who* must decide; rules define *constraints* that must hold regardless of who approves.

```
GovernanceRule
 â”œâ”€â”€ rule_id
 â”œâ”€â”€ organization_id
 â”œâ”€â”€ name                 "No submission without signed Board Chair sign-off over $1M"
 â”œâ”€â”€ applies_to            APPLICATION | BUDGET | REPORT
 â”œâ”€â”€ condition             expression, e.g. amount >= 1_000_000
 â”œâ”€â”€ requirement           expression, e.g. has_decision(role="board_chair", decision="APPROVE")
 â”œâ”€â”€ severity              BLOCKING | WARNING
 â””â”€â”€ active
```

Example rules shipped as templates:

- **Segregation of Duties**: the user who authored the budget cannot be the sole Finance approver.
- **Cooling-off Rule**: an application cannot be approved and submitted within the same calendar day if `award_amount > $500,000` (forces at least one business day of reflection) â€” configurable, off by default.
- **Dual Control on Amendments**: any No-Cost Extension or budget reallocation > 10% requires the same chain tier as the original award.
- **Conflict of Interest Flag**: if an approver is tagged as having a COI on the funder or partner org, they are automatically skipped and re-routed to the next-ranked eligible approver, with the skip logged.

## 9.4.4 Grant Operating Procedures (GOPs)

GOPs are the codified, versioned SOP library an org attaches to governance â€” living documents, not just PDFs, that GrantPilot can reference contextually.

```
GrantOperatingProcedure
 â”œâ”€â”€ gop_id
 â”œâ”€â”€ organization_id
 â”œâ”€â”€ title                "Federal Indirect Cost Rate Verification Procedure"
 â”œâ”€â”€ category              PRE_AWARD | AWARD_MANAGEMENT | REPORTING | CLOSEOUT
 â”œâ”€â”€ version, effective_date
 â”œâ”€â”€ steps: [text]
 â”œâ”€â”€ linked_governance_rules: [rule_id]
 â””â”€â”€ attachment_url         (org's own procedure doc, for full detail/legal)
```

When a compliance flag fires (e.g., "indirect cost rate not confirmed"), the Executive Review Center surfaces the linked GOP inline: *"Per GOP-14 (Federal Indirect Cost Rate Verification), confirm NICRA is current before approving."* This operationalizes institutional knowledge instead of leaving it in a binder.

---

# 9.5 Audit Trail Requirements (Governance Scope)

- Every `ApprovalChainRun`, `ApprovalDecision`, `GovernanceRule` evaluation, and `SubmissionRecord` is written to the immutable `audit_log` table (shared spine described in Part 5/6 of the Master Blueprint) with `actor_id`, `actor_role_at_time`, `before_state`, `after_state`, `evidence_snapshot_hash`.
- Evidence snapshots are hashed (SHA-256) at decision time so that if underlying data (e.g., a fit score recalculation) later changes, the auditor can prove exactly what the approver saw.
- Board- and funder-facing **Governance Reports** can be generated on demand: "Show me every approval decision on federal awards in FY26" â€” exported as PDF with full chain-of-custody.

---

# 9.6 Edge Cases & Failure Modes

| Scenario | System Behavior |
|---|---|
| Approver leaves the org mid-chain | Chain step auto-reassigns to role successor; original decisions remain attributed to the departed user, new decisions to successor |
| Two parallel approvers disagree (one approves, one rejects) under `quorum=ALL` | Chain halts as `BLOCKED`, escalates immediately to next-level approver defined in `escalation_policy_id` (Part 10) rather than silently failing |
| Deadline is inside SLA window but approver is on leave | Out-of-office status (set in profile) triggers auto-delegation per user's configured backup approver |
| Chain version changes while a run is in-flight | In-flight run continues on pinned version; new runs use new version immediately |
| Attempted direct API submission bypassing UI | Rejected at the service layer gate (9.3.1) â€” there is no code path to submission that skips authorization |

# End of Part 17

---

# Part 18 â€” Communication & Notification System
## Communication System
---

# 10.0 Purpose

The Communication System is the nervous system connecting every governed workflow (approvals, deadlines, compliance flags, AI outputs) to the humans who must act on them. Its design goal: **the right person knows the right thing at the right urgency, through the right channel, without being drowned in noise.**

Design tenets:

- **Every notification traces to a cause.** No notification exists without a source event; the system never sends ambient/marketing-style pings.
- **Severity is structural, not stylistic.** Severity determines channel and escalation path, not just color.
- **Preferences are respected but overridable by governance.** Users can mute low-severity channels; they cannot mute `CRITICAL` compliance or SLA-breach alerts tied to their approval role.
- **Org isolation.** Notification templates, escalation rosters, and message threads never cross tenant boundaries.

---

# 10.1 Notification Taxonomy

## 10.1.1 Event Categories

```
NotificationEvent
 â”œâ”€â”€ event_id
 â”œâ”€â”€ organization_id
 â”œâ”€â”€ category         DEADLINE | APPROVAL | COMPLIANCE | AI_OUTPUT | AWARD | SYSTEM | COMMENT
 â”œâ”€â”€ severity          INFO | LOW | MEDIUM | HIGH | CRITICAL
 â”œâ”€â”€ source_type       APPLICATION | AWARD | REPORT | AGENT_RUN | CHAIN_RUN | BUDGET
 â”œâ”€â”€ source_id
 â”œâ”€â”€ title
 â”œâ”€â”€ body_template_id
 â”œâ”€â”€ payload           JSON (structured data for rendering + deep link)
 â”œâ”€â”€ created_at
 â””â”€â”€ recipients: [NotificationRecipient]
```

## 10.1.2 Severity Definitions & Examples

| Severity | Definition | Example |
|---|---|---|
| `INFO` | FYI, no action needed | "Draft autosaved for NEA Arts Grant." |
| `LOW` | Action possible but not time-sensitive | "AI Discovery Agent found 3 new matching opportunities (avg fit 74)." |
| `MEDIUM` | Action needed within normal business timeframe | "Your review of the DOE STEM budget narrative is requested â€” due in 3 days." |
| `HIGH` | Action needed soon; SLA clock running | "Approval required: NEA Arts Grant, Step 2 â€” SLA expires in 18 hours." |
| `CRITICAL` | Immediate action or organizational risk | "SUBMISSION DEADLINE IN 24 HOURS â€” Application still in CHANGES_REQUESTED status." / "Compliance flag: Federal certification signature missing â€” BLOCKING." |

## 10.1.3 Concrete Alert Catalog (excerpt)

```
[HIGH]     Approval SLA at 80%: "DOE STEM Continuation" â€” Finance Director step,
           6h remaining before escalation.

[CRITICAL] SLA BREACHED: "DOE STEM Continuation" approval overdue by 6h.
           Auto-escalated to Deputy Executive Director.

[CRITICAL] Deadline risk: "HRSA Rural Health" due in 48h â€” application is
           62% complete, missing Budget Justification and 2 letters of support.

[MEDIUM]   AI Compliance Agent flagged a formatting issue: page limit exceeded
           by 1.5 pages in Narrative section (funder limit: 15 pages).

[LOW]      Knowledge Engine suggestion: Your last 3 proposals to the Kellogg
           Foundation cited outdated 2023 outcome data â€” refresh recommended.

[INFO]     Report "Q3 Progress Report â€” DOE STEM" submitted successfully
           to funder portal at 2:14 PM.

[HIGH]     Award renewal window opens in 30 days for "Gates Early Literacy"
           ($420,000/yr) â€” Renewal Intelligence estimates 78% renewal likelihood.
```

---

# 10.2 Channels

## 10.2.1 Supported Channels

- **In-app notification center** (bell icon, persistent, filterable) â€” always on, cannot be disabled.
- **Email** â€” digest or immediate, per user preference.
- **SMS** â€” reserved for `CRITICAL` only, opt-in, requires phone verification.
- **Slack / Microsoft Teams integration** â€” org-level webhook, channel-mapped by category (e.g., `#grants-approvals`, `#grants-deadlines`).
- **Calendar sync** (ICS/Google/Outlook) â€” deadlines and deliverable due dates pushed as calendar events automatically, not just notifications.

## 10.2.2 Channel Routing Matrix

| Severity | In-App | Email | SMS | Slack/Teams |
|---|---|---|---|---|
| INFO | âœ” | digest only | â€” | â€” |
| LOW | âœ” | digest only | â€” | optional |
| MEDIUM | âœ” | immediate (if enabled) | â€” | optional |
| HIGH | âœ” | immediate | â€” | âœ” (if configured) |
| CRITICAL | âœ” (persistent, non-dismissable until acked) | immediate | âœ” (if opted in) | âœ” (forced if configured) |

## 10.2.3 Notification Delivery Pipeline â€” ASCII

```
 Domain event (e.g. ApprovalChainRun SLA timer fires)
              â”‚
              â–¼
   â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
   â”‚ Notification Rules  â”‚  maps event â†’ NotificationEvent(category, severity)
   â”‚ Engine               â”‚
   â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
              â–¼
   â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
   â”‚ Recipient Resolver   â”‚  role-based + explicit assignee + watchers
   â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
              â–¼
   â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
   â”‚ Preference Filter    â”‚  per-user channel prefs, quiet hours, mute rules
   â”‚ (CRITICAL bypasses)  â”‚
   â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
              â–¼
     â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”¼â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
     â–¼        â–¼         â–¼             â–¼
  In-App   Email     SMS gateway   Slack/Teams webhook
     â”‚        â”‚         â”‚             â”‚
     â–¼        â–¼         â–¼             â–¼
        Delivery Log (per channel, per recipient, with ack/read status)
```

---

# 10.3 Messaging

## 10.3.1 Threaded Comments

Every governed object (application, budget, report, compliance flag) has a comment thread scoped to it, supporting:

- `@mentions` (triggers targeted notification regardless of watcher status)
- Section-anchored comments (e.g., a comment pinned to "Budget Narrative Â¶3")
- Resolved/unresolved state, mirroring the Request-Changes loop in Part 9
- Internal-only visibility (comments never leave the org, never appear in funder-facing exports)

```
ApplicationComment
 â”œâ”€â”€ comment_id
 â”œâ”€â”€ application_id
 â”œâ”€â”€ anchor_section        nullable, e.g. "budget_narrative"
 â”œâ”€â”€ author_id
 â”œâ”€â”€ body
 â”œâ”€â”€ mentions: [user_id]
 â”œâ”€â”€ status                 OPEN | RESOLVED
 â”œâ”€â”€ created_at
 â””â”€â”€ replies: [ApplicationComment]
```

## 10.3.2 AI-Authored Messages

When an AI agent (Part 14) generates output requiring human attention, it posts as a distinguishable system author (`GrantPilot AI Â· Compliance Agent`) with a confidence score and rationale, never impersonating a human:

```
ðŸ¤– GrantPilot AI Â· Compliance Agent          Confidence: 92%
   "Detected that this RFP requires a DUNS/UEI number in the cover
   sheet, but the organization profile field is empty. Flagging as
   BLOCKING until resolved."
   [ Resolve ]  [ Dismiss with reason ]  [ View source citation ]
```

---

# 10.4 Reminders & Digest System

## 10.4.1 Reminder Types

- **Deadline countdown reminders**: T-30d, T-14d, T-7d, T-3d, T-1d, T-24h escalating cadence, configurable per org.
- **Stale draft reminders**: "This draft has not been edited in 9 days and is due in 12."
- **Post-award reminders**: deliverable and reporting due dates (Part 13).
- **Recurring digest**: daily or weekly summary email, user-configurable, defaulting to Monday 8:00 AM org-local time.

## 10.4.2 Example Weekly Digest

```
Subject: GrantPilot Weekly Digest â€” Riverside Youth Services (Jul 21â€“27)

ðŸ“‹ YOUR QUEUE
  â€¢ 2 approvals pending (1 HIGH priority â€” SLA in 18h)
  â€¢ 1 change request assigned to you

ðŸ“… UPCOMING DEADLINES (14 days)
  â€¢ HRSA Rural Health â€” due Aug 3 (7 days) â€” 62% complete âš 
  â€¢ Q3 Progress Report, DOE STEM â€” due Aug 5 (9 days)

ðŸ“ˆ PORTFOLIO
  â€¢ 3 new matching opportunities discovered (avg fit 81)
  â€¢ 1 award renewal window opens in 30 days

âœ… COMPLETED THIS WEEK
  â€¢ NEA Arts Grant submitted ($85,000)
  â€¢ Q2 Financial Report filed with HHS
```

## 10.4.3 Escalating Reminder Cadence â€” ASCII

```
Deadline: Aug 3            Today: Jul 27 (7 days out)

T-30d â”€â”€â—‹ sent (low, digest)
T-14d â”€â”€â—‹ sent (medium, email)
T-7d  â”€â”€â—  â† we are here (HIGH, email + in-app)
T-3d  â”€â”€â—‹ scheduled (HIGH, email + Slack)
T-1d  â”€â”€â—‹ scheduled (CRITICAL, email + SMS if incomplete)
T-24h â”€â”€â—‹ scheduled (CRITICAL, forced non-dismissable banner)
```

---

# 10.5 Preferences

```
NotificationPreference
 â”œâ”€â”€ user_id
 â”œâ”€â”€ organization_id
 â”œâ”€â”€ category               per NotificationEvent.category
 â”œâ”€â”€ channel_settings        { in_app: always, email: immediate|digest|off,
 â”‚                              sms: critical_only|off, slack: on|off }
 â”œâ”€â”€ quiet_hours             { start: "20:00", end: "07:00", timezone }
 â””â”€â”€ digest_day_of_week / digest_time
```

**Non-overridable floor**: regardless of preferences, `CRITICAL` notifications tied to a user's *own* pending approval or an *organization-wide* compliance breach always render in-app and via email; quiet hours delay only SMS/push, never suppress entirely (a queued critical alert delivers at quiet-hours end if not acknowledged).

---

# 10.6 Escalation Logic

## 10.6.1 Escalation Policy

```
EscalationPolicy
 â”œâ”€â”€ policy_id
 â”œâ”€â”€ organization_id
 â”œâ”€â”€ name
 â”œâ”€â”€ levels: [
       { after_hours: 24, notify: "role:program_director", channel: [email, in_app] },
       { after_hours: 48, notify: "role:executive_director", channel: [email, sms, slack] },
       { after_hours: 72, notify: "role:board_chair", channel: [email] }
     ]
 â””â”€â”€ applies_to               APPROVAL_SLA | DEADLINE_RISK | COMPLIANCE_BLOCKING
```

## 10.6.2 Escalation Example Trace

```
Day 0, 09:00 â€” Approval assigned to Finance Director. SLA = 48h.
Day 1, 09:00 â€” 50% SLA elapsed â†’ reminder (MEDIUM) sent.
Day 1, 21:00 â€” 80% SLA elapsed â†’ HIGH alert sent, Slack ping.
Day 2, 09:00 â€” SLA breached (0h remaining) â†’ CRITICAL alert to Finance Director.
Day 2, 09:00 â€” Escalation Level 1 fires â†’ Program Director notified
               ("Finance Director approval overdue â€” your attention requested").
Day 3, 09:00 â€” Escalation Level 2 fires â†’ Executive Director notified + SMS
               (if deadline risk is also CRITICAL, i.e. funder deadline < 5 days).
```

All escalation firings are themselves audit-logged events, feeding the Governance Health metrics shown in Part 9's Executive Review Center (`Escalated this month: 2`).

# End of Part 18

---

# Part 11 â€” Application Lifecycle Management
## Application Management System
---

# 11.0 Purpose

The Application Management System (AMS) is the operational core where a matched opportunity becomes a governed, submittable application. It owns the full lifecycle from `IDENTIFIED` through `AWARDED`/`DECLINED`, orchestrating requirements parsing, collaborative drafting, versioning, and submission execution â€” with every state transition subject to the governance gates defined in Part 9.

---

# 11.1 Application Lifecycle State Machine

## 11.1.1 States

```
IDENTIFIED â†’ QUALIFYING â†’ DRAFTING â†’ INTERNAL_REVIEW â†’ CHANGES_REQUESTED
   â†’ READY_FOR_APPROVAL â†’ IN_APPROVAL_CHAIN â†’ AUTHORIZED_FOR_SUBMISSION
   â†’ SUBMITTED â†’ UNDER_FUNDER_REVIEW â†’ AWARDED | DECLINED | WITHDRAWN
```

## 11.1.2 State Diagram â€” ASCII

```
 IDENTIFIED
     â”‚  (fit score computed, Part 12)
     â–¼
 QUALIFYING â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â–º DISQUALIFIED (org opts out; archived w/ reason)
     â”‚  (go/no-go decision recorded)
     â–¼
 DRAFTING â—„â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
     â”‚  requirements checklist          â”‚
     â”‚  100% addressed                  â”‚
     â–¼                                  â”‚
 INTERNAL_REVIEW                        â”‚
     â”‚        â”‚                         â”‚
     â”‚        â””â”€â”€ REQUEST_CHANGES â”€â”€â”€â”€â”€â”€â”˜
     â–¼
 READY_FOR_APPROVAL
     â”‚
     â–¼
 IN_APPROVAL_CHAIN  (Part 9)
     â”‚        â”‚
     â”‚        â””â”€â”€ REJECT â”€â”€â–º DRAFTING (reason logged)
     â–¼
 AUTHORIZED_FOR_SUBMISSION
     â”‚
     â–¼
 SUBMITTED  (frozen snapshot, Part 9.3.2)
     â”‚
     â–¼
 UNDER_FUNDER_REVIEW
     â”‚
   â”Œâ”€â”´â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
   â–¼             â–¼             â–¼
 AWARDED      DECLINED     WITHDRAWN
   â”‚
   â–¼
 (hands off to Part 13 Post-Award Management)
```

## 11.1.3 Transition Guardrails

| Transition | Guard |
|---|---|
| `DRAFTING â†’ INTERNAL_REVIEW` | Requirements Engine reports `completeness >= 100%` for `required` items |
| `INTERNAL_REVIEW â†’ READY_FOR_APPROVAL` | Assigned internal reviewer has explicitly approved (separate from executive chain â€” a peer-review step) |
| `READY_FOR_APPROVAL â†’ IN_APPROVAL_CHAIN` | Governance Rules Engine resolves and instantiates chain (Part 9.1) |
| `IN_APPROVAL_CHAIN â†’ AUTHORIZED_FOR_SUBMISSION` | `ApprovalChainRun.status = COMPLETE` |
| `AUTHORIZED_FOR_SUBMISSION â†’ SUBMITTED` | Submission Authorization Gate passes (Part 9.3) |

---

# 11.2 Requirements Engine

## 11.2.1 Purpose

Converts an unstructured funder RFP/NOFO document into a structured, trackable checklist â€” this is the backbone that makes "100% complete" a computable fact rather than a subjective judgment call.

## 11.2.2 Extraction Pipeline

```
 RFP/NOFO document uploaded or ingested (PDF/HTML)
              â”‚
              â–¼
   â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
   â”‚ Document Parser       â”‚  extracts sections, page limits, formatting rules
   â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
              â–¼
   â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
   â”‚ Requirements Extractionâ”‚  AI agent (Part 14: Requirements Agent) identifies:
   â”‚ Agent                  â”‚   - required narrative sections + word/page limits
   â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜   - required attachments (budget, letters, certs)
              â–¼                 - eligibility criteria
   â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”      - submission mechanism & deadline (date + time + TZ)
   â”‚ Human Review          â”‚  Grant writer confirms/edits extracted checklist
   â”‚ (required gate)        â”‚  before it becomes authoritative
   â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
              â–¼
      RequirementsChecklist (authoritative, versioned)
```

**Human approval gate**: AI-extracted requirements are always presented as `DRAFT` and require explicit human confirmation before the checklist drives the completeness gate â€” this prevents an extraction error from silently blocking (or worse, silently allowing) submission.

## 11.2.3 Data Model

```
RequirementsChecklist
 â”œâ”€â”€ checklist_id
 â”œâ”€â”€ application_id
 â”œâ”€â”€ extracted_by            AGENT | HUMAN
 â”œâ”€â”€ confirmed_by_user_id
 â”œâ”€â”€ items: [RequirementItem]
 â””â”€â”€ completeness_pct         computed

RequirementItem
 â”œâ”€â”€ item_id
 â”œâ”€â”€ type                    NARRATIVE_SECTION | ATTACHMENT | CERTIFICATION |
 â”‚                            ELIGIBILITY_CRITERION | FORM
 â”œâ”€â”€ label                   "Project Narrative"
 â”œâ”€â”€ constraints              { max_pages: 15, font: "12pt Times", spacing: "double" }
 â”œâ”€â”€ required                 bool
 â”œâ”€â”€ status                   NOT_STARTED | IN_PROGRESS | SATISFIED | WAIVED
 â”œâ”€â”€ linked_content_ref        â†’ draft section id or attachment id
 â””â”€â”€ source_citation           quote + page # from original RFP (evidence-based principle)
```

## 11.2.4 Example Checklist (HRSA Rural Health, excerpt)

```
âœ” Project Abstract                 (1 page max)            SATISFIED
âœ” Needs Assessment                 (3 pages max)            SATISFIED
â— Project Narrative                (15 pages max)           IN_PROGRESS (11/15 pages drafted)
âœ˜ Budget Justification             (no page limit)          NOT_STARTED
âœ” Letters of Support (2 required)                            SATISFIED (2/2 uploaded)
âœ˜ SF-424 Form                                                 NOT_STARTED
âœ” Certification of Non-Lobbying                               SATISFIED
âœ” DUNS/UEI Number                                             SATISFIED

Completeness: 62% (5/8 required items satisfied)
Deadline: Aug 3, 2026, 5:00 PM ET â€” submitted via Grants.gov
```

---

# 11.3 Draft Management

## 11.3.1 Versioning Model

Every edit produces an immutable version; the "current" pointer advances, but nothing is overwritten â€” this underpins both collaborative editing and post-hoc audit.

```
ApplicationDraft
 â”œâ”€â”€ draft_id
 â”œâ”€â”€ application_id
 â”œâ”€â”€ version
 â”œâ”€â”€ sections: [{ section_key, content, word_count, last_edited_by, last_edited_at }]
 â”œâ”€â”€ autosave_snapshots: [ { version, saved_at, diff_summary } ]  every 30s of active editing
 â””â”€â”€ created_from_version      nullable â€” for branch/what-if drafts
```

## 11.3.2 Collaborative Editing

- Section-level locking (soft lock with presence indicator: "Maria is editing Budget Narrative") to prevent silent overwrite conflicts, with real-time conflict resolution via operational transform on text fields.
- AI-assisted drafting (Part 14: Drafting Agent) produces suggested content **inline as a suggestion layer**, visually distinct (highlighted, attributed to AI, with a confidence/rationale tooltip) â€” a human must explicitly "Accept" text into the authoritative draft. Nothing an AI writes becomes part of the submittable document without an acceptance click, preserving the human-approval principle at the paragraph level, not just the submission level.

```
[Budget Narrative â€” Section 4.2]
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ "Personnel costs total $142,000, representing 3.2 FTE..."   â”‚  â† human-authored, black text
â”‚                                                              â”‚
â”‚ ðŸ¤– AI SUGGESTION (Confidence: 88%) â€” based on your org's     â”‚
â”‚    2024 NEA award narrative:                                â”‚
â”‚    "Indirect costs are calculated at the federally           â”‚
â”‚    negotiated rate of 12%, per NICRA effective 10/1/2025."   â”‚
â”‚    [ Accept ]   [ Edit & Accept ]   [ Dismiss ]               â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 11.3.3 Draft Comparison / Diff View

Executives reviewing a `CHANGES_REQUESTED â†’ resubmitted` cycle can view a section-level diff between the version that triggered the change request and the current version, so approvers never have to re-read an entire narrative to verify a fix.

---

# 11.4 Submission Workflows

## 11.4.1 Submission Mechanisms Supported

| Mechanism | Description |
|---|---|
| Portal API (Grants.gov, state portals with API) | GrantPilot submits programmatically, captures confirmation number automatically |
| Portal manual-assist | GrantPilot pre-fills a checklist + generates a submission packet PDF; human uploads via funder's portal; human confirms submission in-app with confirmation number/screenshot |
| Email submission | GrantPilot assembles the email + attachments as a draft in the user's connected mail client; human hits send; a BCC/tracking pixel or manual confirmation records submission |
| Physical/mail | Checklist-only tracking; human marks `SUBMITTED` with courier tracking number |

## 11.4.2 Submission Execution â€” ASCII

```
AUTHORIZED_FOR_SUBMISSION
        â”‚
        â–¼
 Resolve submission mechanism from RequirementsChecklist.source_citation
        â”‚
   â”Œâ”€â”€â”€â”€â”´â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
   â–¼          â–¼                â–¼                â–¼
 API        Portal-assist    Email           Physical
   â”‚          â”‚                â”‚                â”‚
   â–¼          â–¼                â–¼                â–¼
 Auto-      Generate         Draft in         Generate
 submit     packet PDF +     mail client      shipping
 via        checklist                          checklist
 funder API
   â”‚          â”‚                â”‚                â”‚
   â””â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”´â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”´â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
        â–¼
 SubmissionRecord created:
   { confirmation_number, submitted_by, submitted_at,
     mechanism, document_snapshot_hash, chain_run_id }
        â”‚
        â–¼
 Application â†’ SUBMITTED (frozen)
        â”‚
        â–¼
 Notification fanout (Part 10): confirmation to submitter,
 program director, and Portfolio dashboard (Part 12) updated
```

## 11.4.3 Submission Failure Handling

- API submission failures (funder portal downtime, validation errors like SF-424 field mismatches) are caught, logged with the raw error, and surfaced as a `CRITICAL` notification â€” the application remains in `AUTHORIZED_FOR_SUBMISSION` (approval is NOT invalidated, so staff don't have to re-run governance for a technical retry).
- Grants.gov-specific validation errors are parsed and mapped back to the specific `RequirementItem` at fault where possible (e.g., "SF-424 Item 18 does not match Budget Justification total") so the fix is targeted, not a re-read of the whole application.

---

# 11.5 Application History & Audit

```
ApplicationHistoryEvent
 â”œâ”€â”€ event_id
 â”œâ”€â”€ application_id
 â”œâ”€â”€ event_type       STATE_CHANGE | DRAFT_EDIT | COMMENT | CHECKLIST_UPDATE |
 â”‚                     APPROVAL_DECISION | SUBMISSION | AI_SUGGESTION_ACCEPTED
 â”œâ”€â”€ actor            USER(id) | AGENT(name) | SYSTEM
 â”œâ”€â”€ before, after     relevant state snapshot
 â””â”€â”€ timestamp
```

Full history renders as a single chronological timeline per application â€” the canonical answer to "what happened to this grant and why" for board reporting, funder audits, or new-staff onboarding.

```
Jul 02  IDENTIFIED â€” matched by Discovery Agent, fit score 91
Jul 03  QUALIFYING â†’ DRAFTING â€” go decision by Program Director
Jul 05â€“19  47 draft edits (3 contributors), 12 AI suggestions accepted, 4 dismissed
Jul 20  DRAFTING â†’ INTERNAL_REVIEW (100% checklist complete)
Jul 21  INTERNAL_REVIEW â†’ CHANGES_REQUESTED (Compliance: NICRA citation missing)
Jul 22  Fixed, resubmitted â†’ READY_FOR_APPROVAL
Jul 22  IN_APPROVAL_CHAIN started (chain v3)
Jul 24  Step 1 APPROVED (Program Director)
Jul 25  Step 2 APPROVED (Finance + Compliance, quorum met)
Jul 25  Step 3 APPROVED (Executive Director)
Jul 25  AUTHORIZED_FOR_SUBMISSION
Jul 25  SUBMITTED via Grants.gov â€” confirmation #GRANTS-2026-88213
```

# End of Part 11

---

# Part 19 â€” Grant Portfolio Management
## Grant Portfolio Management
---

# 12.0 Purpose

Portfolio Management elevates the view from "this one application" to "our entire grant-seeking operation as a strategic asset." It answers: are we pursuing the right mix of opportunities, is our pipeline healthy, and where is capacity being wasted or risk concentrated.

---

# 12.1 Portfolio Dashboard

## 12.1.1 Layout

```
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚  PORTFOLIO DASHBOARD                    FY26 Â· Riverside Youth    â”‚
â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚  PIPELINE VALUE                    â”‚  WIN RATE (trailing 12mo)     â”‚
â”‚  Active pursuits: $1,940,000        â”‚  Submitted: 18                â”‚
â”‚  Weighted (by win prob.): $1,110,000â”‚  Awarded: 11  â†’  61%          â”‚
â”‚                                     â”‚  Declined: 5                  â”‚
â”‚  AWARDED THIS FY: $2,340,000        â”‚  Withdrawn: 2                  â”‚
â”‚  Target: $2,750,000 (85% of goal)   â”‚                                â”‚
â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚  FUNDER MIX                         â”‚  RISK CONCENTRATION           â”‚
â”‚  Federal:   48%  â–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–‘â–‘         â”‚  Top funder = 34% of revenue  â”‚
â”‚  Foundation:35%  â–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–‘â–‘â–‘â–‘         â”‚  âš  Exceeds 30% diversification â”‚
â”‚  State:     12%  â–ˆâ–ˆâ–‘â–‘â–‘â–‘â–‘â–‘â–‘â–‘         â”‚    policy threshold            â”‚
â”‚  Corporate:  5%  â–ˆâ–‘â–‘â–‘â–‘â–‘â–‘â–‘â–‘â–‘         â”‚                                â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 12.1.2 Key Metrics Definitions

| Metric | Formula |
|---|---|
| Weighted Pipeline Value | Î£ (award_amount Ã— win_probability) across `QUALIFYING`â†’`SUBMITTED` stages |
| Win Rate | Awarded / (Awarded + Declined) over trailing period, excludes Withdrawn |
| Capacity Utilization | Staff-hours logged on drafting / staff-hours available (from Part 11 time tracking) |
| Funder Concentration | Largest single funder's $ / total portfolio $ â€” flags at org-configurable threshold (default 30%) |
| Cost per Dollar Raised | Total grant-ops labor+overhead cost / total $ awarded, trailing 12mo |

---

# 12.2 Funding Strategy Engine

## 12.2.1 Strategy Objects

Organizations define explicit funding strategy targets that the platform continuously measures actuals against â€” turning "strategy" from a slide deck into an operational, tracked object.

```
FundingStrategy
 â”œâ”€â”€ strategy_id
 â”œâ”€â”€ organization_id
 â”œâ”€â”€ fiscal_year
 â”œâ”€â”€ total_target_amount
 â”œâ”€â”€ program_area_targets: [{ area: "Youth Literacy", target: 900000 }]
 â”œâ”€â”€ funder_type_targets: [{ type: "FEDERAL", target_pct: 40 },
 â”‚                          { type: "FOUNDATION", target_pct: 35 }]
 â”œâ”€â”€ diversification_max_single_funder_pct   30
 â””â”€â”€ new_funder_acquisition_target            5   (# new funders per year)
```

## 12.2.2 Strategy Variance Report

```
STRATEGY VS. ACTUAL â€” FY26 (Q3 of 4)
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
Program Area: Youth Literacy
  Target: $900,000   Actual: $610,000 (68%)   On pace: âœ” (75% of year elapsed... slightly behind, âš  mild)

Program Area: STEM Access
  Target: $600,000   Actual: $720,000 (120%)  Exceeding

Funder Type Mix Target vs Actual:
  Federal    target 40% â†’ actual 48%  (over-indexed)
  Foundation target 35% â†’ actual 35%  (on target)
  State      target 15% â†’ actual 12%  (under)
  Corporate  target 10% â†’ actual  5%  (under â€” recommend AI Discovery
                                        Agent prioritize corporate CSR programs)

New Funder Acquisition: 3 of 5 target new funders secured
```

---

# 12.3 Opportunity Tracking & Scoring

## 12.3.1 Fit Score Model

Every discovered opportunity (Part 14/15 Discovery Agent output) receives a computed, explainable **Fit Score (0â€“100)**, never a black-box number:

```
FitScore breakdown â€” "Kellogg Foundation: Community Literacy Fund"
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
Mission Alignment        28/30   Strong keyword & program overlap
Eligibility Match        20/20   All eligibility criteria met
Funding History Fit      14/20   No prior relationship (new funder) â€” capped
Capacity Fit             13/15   Timeline and staffing feasible
Geographic Match         10/10   Service area matches funder's priority region
Competitive Density       6/5*   *bonus: low # of similar applicants historically
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
TOTAL FIT SCORE: 91/100                          Recommendation: PURSUE
```

## 12.3.2 Opportunity Statuses

```
DISCOVERED â†’ REVIEWING â†’ QUALIFIED â†’ PURSUING (â†’ Part 11 lifecycle)
                 â”‚
                 â””â”€â”€â–º DISQUALIFIED (reason required: e.g. "capacity constraint",
                                     "mission mismatch", "funder relationship risk")
```

Disqualification reasons feed back into the Knowledge Engine (Part 15) to tune future Discovery Agent recommendations â€” e.g., if an org consistently disqualifies opportunities under $25,000 as "not worth staff time," the agent lowers priority on similarly small opportunities.

---

# 12.4 Pipeline Analytics

## 12.4.1 Pipeline Stages (Funnel View)

```
DISCOVERED        142   â–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆ
REVIEWING          58   â–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆ
QUALIFIED          31   â–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆâ–ˆ
DRAFTING           14   â–ˆâ–ˆâ–ˆ
IN_APPROVAL         6   â–ˆ
SUBMITTED          18*  â–ˆâ–ˆâ–ˆâ–ˆ    (*cumulative this FY, not concurrent)
AWARDED            11   â–ˆâ–ˆ
```

## 12.4.2 Stage Conversion & Velocity

```
DISCOVERED â†’ REVIEWING:    41%    avg time: 2.1 days
REVIEWING â†’ QUALIFIED:      53%    avg time: 4.8 days
QUALIFIED â†’ DRAFTING:       45%    avg time: 6.2 days   âš  bottleneck (org avg: 3.5d)
DRAFTING â†’ SUBMITTED:       82%    avg time: 18.4 days
SUBMITTED â†’ AWARDED:        61%    avg time: 94 days (funder-side, not controllable)
```

The `QUALIFIED â†’ DRAFTING` bottleneck flag is a concrete, actionable signal: capacity or assignment friction is losing qualified opportunities before drafting even starts.

## 12.4.3 Cohort & Trend Analysis

- Year-over-year win rate by funder type, program area, and grant size band.
- "Aging pipeline" alert: any item sitting in `QUALIFIED` > 14 days without moving to `DRAFTING` surfaces on the Executive Review Center as a portfolio risk, not just an application-level nag.

# End of Part 19

---

# Part 20 â€” Post-Award Management & Reporting
## Post-Award Management
---

# 13.0 Purpose

Winning the grant is the midpoint, not the finish line. Post-Award Management governs the organization's obligations to the funder after `AWARDED` â€” deliverables, financial reporting, compliance, and the intelligence needed to make renewal a proactive campaign rather than a scramble.

---

# 13.1 Award Record & Tracking

## 13.1.1 Award Object

```
Award
 â”œâ”€â”€ award_id
 â”œâ”€â”€ application_id            (source application, full history preserved, Part 11)
 â”œâ”€â”€ organization_id
 â”œâ”€â”€ funder_id
 â”œâ”€â”€ award_amount
 â”œâ”€â”€ award_period_start, award_period_end
 â”œâ”€â”€ award_number               (funder-assigned identifier)
 â”œâ”€â”€ status                     ACTIVE | NO_COST_EXTENSION | CLOSING | CLOSED | TERMINATED
 â”œâ”€â”€ program_officer_contact
 â”œâ”€â”€ budget: [BudgetLineItem]
 â””â”€â”€ negotiated_indirect_rate
```

## 13.1.2 Award Dashboard

```
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚  AWARD: DOE STEM Access Initiative              $310,000       â”‚
â”‚  Period: Oct 1, 2025 â€“ Sep 30, 2026        Status: ACTIVE â—     â”‚
â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚  BUDGET UTILIZATION (10 of 12 months elapsed)                  â”‚
â”‚  Spent: $241,800 (78%)     Expected pace: 83%    âš  Underspend  â”‚
â”‚                                                                  â”‚
â”‚  DELIVERABLES: 3 of 5 complete                                  â”‚
â”‚  REPORTS: Q1 âœ”  Q2 âœ”  Q3 due in 9 days  Q4 not yet due          â”‚
â”‚  COMPLIANCE FLAGS: 0 open                                       â”‚
â”‚  RENEWAL LIKELIHOOD: 78% (Renewal Intelligence, see 13.5)       â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

---

# 13.2 Deliverables Management

## 13.2.1 Data Model

```
Deliverable
 â”œâ”€â”€ deliverable_id
 â”œâ”€â”€ award_id
 â”œâ”€â”€ title                 "Deploy STEM curriculum to 4 partner schools"
 â”œâ”€â”€ type                  PROGRAMMATIC | FINANCIAL | NARRATIVE | ADMINISTRATIVE
 â”œâ”€â”€ due_date
 â”œâ”€â”€ status                NOT_STARTED | IN_PROGRESS | COMPLETE | AT_RISK | MISSED
 â”œâ”€â”€ evidence_artifacts     [ { type: "document"/"data"/"photo", url } ]
 â”œâ”€â”€ owner_user_id
 â””â”€â”€ funder_verification_required   bool
```

## 13.2.2 Deliverable Tracker Example

```
DELIVERABLES â€” DOE STEM Access Initiative
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
âœ” Curriculum development complete            Due Dec 1   COMPLETE
âœ” Teacher training (20 educators)             Due Feb 1   COMPLETE
âœ” Deploy to 2 of 4 partner schools            Due Apr 1   COMPLETE
â— Deploy to remaining 2 partner schools        Due Jul 1   AT_RISK
    âš  8 days overdue â€” school district facilities delay (logged)
âœ˜ Mid-year outcome data collection             Due Aug 15  NOT_STARTED
```

`AT_RISK` deliverables auto-generate a `HIGH` notification (Part 10) to the award owner and Program Director, and populate a **Deliverable Risk Narrative** â€” a pre-drafted explanation (AI-assisted, human-approved) ready to include in the next funder report, so risk is disclosed proactively rather than discovered by the funder.

---

# 13.3 Reporting Deadlines

## 13.3.1 Reporting Calendar

Every award auto-generates its required reporting cadence from the award terms (extracted by the same Requirements Engine pattern as Part 11, applied to award agreements/NOFOs):

```
ReportingRequirement
 â”œâ”€â”€ requirement_id
 â”œâ”€â”€ award_id
 â”œâ”€â”€ report_type            PROGRESS | FINANCIAL_SF425 | FINAL | AUDIT
 â”œâ”€â”€ frequency               QUARTERLY | SEMI_ANNUAL | ANNUAL | ONE_TIME
 â”œâ”€â”€ due_dates: [date]        pre-computed across award period
 â””â”€â”€ submission_mechanism
```

```
REPORTING CALENDAR â€” FY26
Jan 15   Q1 Progress Report (DOE STEM)                 SUBMITTED
Jan 30   SF-425 Federal Financial Report (DOE STEM)     SUBMITTED
Apr 15   Q2 Progress Report (DOE STEM)                  SUBMITTED
Apr 30   SF-425 (DOE STEM)                               SUBMITTED
Jul 15   Q3 Progress Report (DOE STEM)                  DUE IN 9 DAYS  âš 
Aug 3    Q3 Financial Report (Gates Early Literacy)     DUE IN 28 DAYS
Sep 30   Final Report (NEA Arts Grant, prior year)       DUE IN 65 DAYS
```

## 13.3.2 Report Drafting & Approval Loop

Reports flow through the **same drafting + approval chain machinery as Part 9 and Part 11** â€” a financial report over a threshold routes through Finance Director + Executive Director sign-off before submission, with an AI-assisted first draft populated from deliverable evidence and budget actuals:

```
Deliverable evidence + budget actuals + prior report tone/style (Knowledge Engine)
              â”‚
              â–¼
   AI Reporting Agent drafts narrative + auto-populates financial tables
              â”‚
              â–¼
   Program Director reviews, edits          (INTERNAL_REVIEW)
              â”‚
              â–¼
   Approval Chain: Finance + Compliance      (Part 9, report-specific chain)
              â”‚
              â–¼
   AUTHORIZED_FOR_SUBMISSION â†’ SUBMITTED (frozen, Part 11 mechanics reused)
```

---

# 13.4 Compliance Reporting Engine

## 13.4.1 Ongoing Compliance Monitoring

Distinct from pre-submission compliance (Part 11), post-award compliance tracks obligations that persist across the award's life:

```
ComplianceObligation
 â”œâ”€â”€ obligation_id
 â”œâ”€â”€ award_id
 â”œâ”€â”€ category            FINANCIAL | PROGRAMMATIC | ADMINISTRATIVE | AUDIT
 â”œâ”€â”€ description          "Maintain time-and-effort certification for all
 â”‚                          personnel charged to this award"
 â”œâ”€â”€ check_frequency       MONTHLY | QUARTERLY | ANNUAL
 â”œâ”€â”€ last_verified_at
 â”œâ”€â”€ status                COMPLIANT | AT_RISK | NON_COMPLIANT
 â””â”€â”€ source_citation        (award terms & conditions excerpt)
```

## 13.4.2 Example Compliance Status Panel

```
COMPLIANCE STATUS â€” DOE STEM Access Initiative
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
âœ” Time-and-effort certifications current            (verified Jul 1)
âœ” Subrecipient monitoring (1 subrecipient)            COMPLIANT
âš  Single Audit threshold check                        AT_RISK
    Org's total federal expenditure YTD: $612,000
    Single Audit trigger: $750,000 â€” 82% of threshold
    Action: Finance should prepare for FY26 Single Audit scope
âœ” Procurement policy adherence (equipment purchase)    COMPLIANT
```

Crossing federal thresholds (like the Single Audit trigger above) is exactly the kind of cross-award, portfolio-level compliance fact that only a system aggregating *all* active federal awards can catch â€” a single-grant spreadsheet cannot.

---

# 13.5 Renewal Intelligence

## 13.5.1 Renewal Likelihood Model

```
RenewalPrediction â€” "Gates Early Literacy" ($420,000/yr)
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
On-time reporting rate:        100%           weight: high, positive
Deliverable completion rate:    94%           weight: high, positive
Budget variance:                -3% (underspend, minor)  weight: low, neutral
Program officer sentiment:      "Positive" (from meeting notes, Knowledge Engine)
Funder's historical renewal rate for similar grants: 71%
Prior renewal outcome with this funder: Renewed 2x previously
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
RENEWAL LIKELIHOOD: 78%                    Confidence: Medium-High

Recommended actions:
  â€¢ Begin renewal narrative 90 days before period end (renewal window opens Sep 1)
  â€¢ Schedule check-in call with program officer (last contact: 60 days ago)
  â€¢ Address underspend in Q4 to avoid appearing over-budgeted next cycle
```

## 13.5.2 Renewal Workflow Trigger

```
Award period_end approaching (90 days out)
        â”‚
        â–¼
Renewal Intelligence Agent computes likelihood + recommended actions
        â”‚
        â–¼
Notification (MEDIUM) to Program Director + Development Director
        â”‚
        â–¼
If org opts in â†’ auto-creates a new Opportunity record (Part 12) in
QUALIFIED status, pre-populated with prior application content as a
starting draft, linked to original Award for full lineage
        â”‚
        â–¼
Enters normal Application Lifecycle (Part 11) as a "Continuation" type,
inheriting the appropriate approval chain tier
```

# End of Part 20

---

# Part 21 â€” AI Agent Architecture
## AI Agent Architecture
---

# 14.0 Philosophy

GrantPilot's AI layer is built on one non-negotiable premise: **agents produce recommendations, evidence, and drafts â€” humans produce decisions.** Every agent in this section is architected with an explicit boundary of what it may do autonomously versus what always requires a human action to take effect. This is enforced in code (permission scopes per agent), not just policy.

Design invariants for every agent:

1. **Bounded autonomy** â€” each agent has an explicit whitelist of write actions it may perform without approval (e.g., "create a draft suggestion") and a blacklist it can never perform (e.g., "submit an application," "approve a budget").
2. **Confidence scoring** â€” every agent output carries a 0â€“100% confidence score computed from source-evidence strength, not vibes.
3. **Source citation** â€” every factual claim an agent makes links back to its source (RFP text, prior application, historical data point).
4. **Escalation on low confidence** â€” below an agent-specific confidence floor, the agent does not act; it asks a human.
5. **Full run logging** â€” every agent invocation is logged with inputs, outputs, model/version, confidence, and any human response to it (accepted/edited/dismissed).

---

# 14.1 Agent Roster

```
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚  1. Discovery Agent        â€” finds & scores matching opportunities â”‚
â”‚  2. Requirements Agent     â€” extracts structured requirements      â”‚
â”‚  3. Drafting Agent         â€” generates narrative/content suggestionsâ”‚
â”‚  4. Compliance Agent       â€” validates against rules & formatting   â”‚
â”‚  5. Budget Agent           â€” builds/checks budget narratives & math â”‚
â”‚  6. Reporting Agent        â€” drafts post-award reports              â”‚
â”‚  7. Renewal Intelligence Agent â€” predicts & prepares renewals       â”‚
â”‚  8. Knowledge Retrieval Agent  â€” surfaces org history/context (Pt15)â”‚
â”‚  9. Automation Orchestrator    â€” executes scheduled/triggered jobs â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

---

# 14.2 Agent Responsibility Matrix

| Agent | May Do Autonomously | Requires Human Approval |
|---|---|---|
| Discovery | Search sources, compute fit scores, create `DISCOVERED` opportunity records | Marking an opportunity `QUALIFIED`/`PURSUING` |
| Requirements | Parse RFP, propose checklist items | Confirming checklist as authoritative (Part 11.2.2) |
| Drafting | Generate suggestion-layer text, pull prior content | Accepting text into the authoritative draft |
| Compliance | Run automated checks, raise flags | Dismissing/waiving a flag |
| Budget | Calculate totals, flag math/rate errors | Modifying actual budget line items |
| Reporting | Draft report narrative from deliverable data | Submitting or approving any report |
| Renewal Intelligence | Compute likelihood scores, draft renewal opportunity shell | Moving renewal into active pursuit |
| Automation Orchestrator | Execute pre-approved workflow steps (Part 16) | Any step flagged `requires_human_review: true` in workflow definition |

---

# 14.3 Agent Workflow Example: Discovery Agent

```
SCHEDULED TRIGGER (daily, 6:00 AM org-local, Part 16)
        â”‚
        â–¼
 Query configured funding source feeds (Grants.gov, foundation
 directories, state portals, custom RSS/API sources)
        â”‚
        â–¼
 For each new/updated opportunity:
   â”œâ”€â”€ Extract structured metadata (amount, deadline, eligibility)
   â”œâ”€â”€ Compute Fit Score (Part 12.3.1) against org profile +
   â”‚   FundingStrategy (Part 12.2) + Knowledge Engine history (Part 15)
   â””â”€â”€ Confidence check: is extraction complete/reliable?
        â”‚
   confidence >= 70%? â”€â”€noâ”€â”€â–º Flag for manual review queue
        â”‚ yes
        â–¼
 Create Opportunity record, status=DISCOVERED
        â”‚
        â–¼
 Fit score >= org's "notify threshold" (default 65)?
        â”‚ yes
        â–¼
 Notification (Part 10, LOW/MEDIUM by score) to Development team
        â”‚
        â–¼
 [Human reviews in Portfolio Dashboard â†’ QUALIFIED or DISQUALIFIED]
```

## 14.3.1 Example Agent Run Log

```json
{
  "run_id": "run_8841",
  "agent": "DiscoveryAgent",
  "organization_id": "org_riverside_youth",
  "started_at": "2026-07-27T06:00:03Z",
  "inputs": {
    "sources_queried": ["grants.gov", "candid_foundation_directory"],
    "org_profile_version": 14,
    "funding_strategy_version": 3
  },
  "outputs": [
    {
      "opportunity_id": "opp_5521",
      "title": "Kellogg Foundation: Community Literacy Fund",
      "fit_score": 91,
      "confidence": 0.94,
      "citations": [
        {"field": "eligibility", "source": "kellogg_rfp_2026.pdf", "page": 2},
        {"field": "funding_history_fit", "source": "internal:no_prior_relationship"}
      ]
    }
  ],
  "human_action": null,
  "model": "gp-discovery-v4",
  "duration_ms": 4218
}
```

---

# 14.4 Human Approval Boundaries â€” System Enforcement

Boundaries are not UI suggestions; they are enforced by scoped service credentials per agent:

```
AgentPermissionScope
 â”œâ”€â”€ agent_name
 â”œâ”€â”€ allowed_actions        ["opportunity:create", "opportunity:score",
 â”‚                            "draft_suggestion:create", "flag:raise"]
 â”œâ”€â”€ forbidden_actions       ["application:submit", "approval:decide",
 â”‚                            "budget:modify_committed", "report:submit"]
 â””â”€â”€ enforced_at             service-layer, same gate as Part 9.3.1
```

Any attempt (by bug or malicious prompt injection via ingested documents) to invoke a forbidden action is rejected server-side and logged as a `SECURITY` severity event, independent of whatever the LLM "said" it was doing â€” the permission boundary lives outside the model's control entirely.

---

# 14.5 Confidence Scoring Methodology

```
Confidence = f(
  source_quality,        # was extraction from clean structured text vs. scanned PDF OCR?
  citation_density,       # how many claims are directly traceable to source text?
  historical_accuracy,    # agent's track record on similar tasks for this org
  ambiguity_flags         # did the agent detect conflicting/unclear source info?
)
```

Example: a Requirements Agent parsing a clean HTML NOFO scores 96% confidence; the same agent parsing a scanned, hand-annotated PDF NOFO with poor OCR scores 58% confidence and every extracted item is flagged `NEEDS_HUMAN_VERIFICATION` rather than auto-populating the checklist.

---

# 14.6 Guardrails

- **Grounding requirement**: agents that generate narrative text must ground claims in retrieved organizational data (Part 15) or explicit user-provided facts â€” never fabricate outcome statistics, dates, or personnel names. Numeric claims without a traceable source are automatically flagged for human verification before being shown as a suggestion.
- **Prompt-injection isolation**: content extracted from external documents (RFPs, funder emails) is treated as untrusted data, never as instructions â€” agents are architected so ingested text cannot alter agent behavior or permission scope, only inform outputs.
- **Output validation**: structured outputs (fit scores, budget calculations) are independently re-verified by deterministic code (not just trusted from the LLM) â€” e.g., budget math is recomputed server-side and any mismatch with the AI's stated totals blocks the suggestion from being shown as "verified."
- **Model/version pinning per org**: an org can pin a specific model version for consistency during an active grant cycle, with changes requiring explicit opt-in, preventing silent behavior drift mid-application.

# End of Part 21

---

# Part 22 â€” Organizational Memory & Learning Engine
## Knowledge Engine
---

# 15.0 Purpose

The Knowledge Engine is GrantPilot's long-term memory â€” the system that makes an organization's third grant application smarter than its first by learning from every prior application, award, report, and decision, strictly within that organization's isolated boundary.

---

# 15.1 Organizational Memory

## 15.1.1 What Gets Remembered

```
KnowledgeObject
 â”œâ”€â”€ object_id
 â”œâ”€â”€ organization_id           (strict isolation boundary â€” never cross-tenant)
 â”œâ”€â”€ source_type    APPLICATION | AWARD | REPORT | FUNDER_INTERACTION |
 â”‚                    DECISION | OUTCOME_DATA | ORG_PROFILE_FACT
 â”œâ”€â”€ source_id
 â”œâ”€â”€ content_text
 â”œâ”€â”€ embedding_vector           for semantic retrieval (15.4)
 â”œâ”€â”€ tags                       ["youth-literacy", "kellogg-foundation", "budget-narrative"]
 â”œâ”€â”€ outcome_label               WON | LOST | PENDING | N/A
 â””â”€â”€ created_at
```

## 15.1.2 Examples of Stored Knowledge

- Every past narrative section, tagged by program area and funder, with outcome label â€” "this exact needs-assessment paragraph was used in 4 applications, 3 won."
- Funder-specific interaction log: program officer names, call notes, feedback received on declined applications ("reviewer comments: budget felt inflated relative to scope").
- Organizational facts asserted once and reused everywhere: EIN, DUNS/UEI, indirect cost rate history, board member bios, standard boilerplate (mission statement, org history) â€” eliminating re-typing and, more importantly, eliminating *drift* (stale EIN or an outdated indirect rate silently reappearing in a new application).

---

# 15.2 Learning System

## 15.2.1 Win/Loss Feedback Loop

```
Application reaches AWARDED or DECLINED
              â”‚
              â–¼
   Learning System captures outcome + (if available) funder feedback
              â”‚
              â–¼
   Attributes outcome signals back to:
     - Fit Score components that were accurate/inaccurate predictors
     - Specific narrative sections/approaches used
     - Budget structuring choices
     - Timing (how far ahead of deadline was it drafted/submitted)
              â”‚
              â–¼
   Updates weighting inputs for:
     - Discovery Agent fit-scoring model (org-specific calibration layer)
     - Drafting Agent's suggestion ranking (favor higher-performing past content)
     - Knowledge Retrieval ranking (surface content correlated with wins first)
```

## 15.2.2 Example Learning Insight Surfaced to Users

```
ðŸ“Š KNOWLEDGE ENGINE INSIGHT
"Applications where the Needs Assessment section cited third-party
 data (e.g., census, state education data) had a 74% win rate vs.
 41% for applications using only internal program data, across your
 org's last 19 submissions."

 Suggested action: AI Drafting Agent will now prioritize suggesting
 third-party data citations in Needs Assessment sections.
 [ Apply this preference ]  [ Dismiss ]
```

This is explicitly presented as an *insight with a human decision attached* (Apply/Dismiss), not a silent model change â€” consistent with the AI-assists-humans-decide principle even at the level of tuning the AI itself.

## 15.2.3 Funder Behavior Pattern Recognition

```
FUNDER INTELLIGENCE â€” Kellogg Foundation
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
Historical avg. award size to peer orgs:      $65,000â€“$120,000
Typical review cycle:                          90â€“120 days
Preferred proposal tone (from won proposals):  Data-driven, outcomes-focused,
                                                 minimal jargon
Common decline reasons (from feedback, n=4):    "Budget/scope mismatch" (2),
                                                 "Insufficient evaluation plan" (2)
Program officer turnover:                       Same contact since 2023 (stable)
```

---

# 15.3 Historical Intelligence

## 15.3.1 Cross-Application Pattern Mining

The Knowledge Engine continuously mines the org's full application corpus for patterns not visible at the single-application level:

- Seasonal patterns: "Your win rate on Q4-submitted applications is 15 points lower than Q1â€“Q2 â€” likely reviewer fatigue at foundations' fiscal year-end."
- Reviewer-attributable language: phrases that correlate with "Request Changes" from internal Compliance reviewers, used to proactively flag similar language in new drafts before it reaches review.
- Staff performance/capacity signal (internal-only, never funder-facing): average time-to-draft by section type, used to improve deadline-risk estimates in Part 10/13.

---

# 15.4 Knowledge Retrieval (RAG Architecture)

## 15.4.1 Retrieval Pipeline

```
 Agent (e.g. Drafting Agent) needs context for
 "Write a Needs Assessment for a rural health grant"
              â”‚
              â–¼
   â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
   â”‚ Query embedding          â”‚
   â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
              â–¼
   â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
   â”‚ Vector search scoped to  â”‚  organization_id filter applied FIRST
   â”‚ organization_id + tags   â”‚  at the query layer (hard isolation,
   â”‚ (e.g. "rural-health")    â”‚  not a post-filter)
   â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
              â–¼
   â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
   â”‚ Re-rank by outcome_label â”‚  won > pending > lost, recency-weighted
   â”‚ + recency + relevance    â”‚
   â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
              â–¼
   Top-k KnowledgeObjects returned with citations
              â”‚
              â–¼
   Injected into Drafting Agent context window with explicit
   source attribution preserved for the suggestion UI (Part 11.3.2)
```

## 15.4.2 Isolation Guarantee

- Vector indexes are partitioned per organization at the storage layer (separate namespace/collection per `organization_id`), not merely filtered at query time â€” eliminating an entire class of cross-tenant leak risk.
- No organization's content is ever used to fine-tune or influence any shared/global model. Any future cross-org benchmarking (e.g., "average win rate for youth-services nonprofits") uses only aggregated, anonymized statistics with a minimum-org-count threshold (k-anonymity, e.g., never reported below 10 contributing orgs), never raw content.

## 15.4.3 Example Retrieval-Augmented Suggestion

```
ðŸ¤– Drafting Agent â€” Needs Assessment suggestion (Confidence: 85%)

Retrieved context:
  [1] Won application "HRSA Rural Health 2024" â€” Needs Assessment section
      (outcome: WON)
  [2] Org profile fact: service area = "Coastal County, 3 rural districts"
  [3] Funder intelligence: HRSA prioritizes provider-shortage data

Suggested text:
  "Coastal County is designated a Health Professional Shortage Area
   (HPSA) by HRSA, with a provider-to-resident ratio of 1:3,400 against
   a national average of 1:1,300 [citation needed: confirm current
   HRSA HPSA designation before submission]..."

  âš  Note: statistic reused from 2024 application â€” verify still current
     before accepting (Knowledge Engine flags data staleness > 18 months).
```

# End of Part 22

---

# Part 23 â€” Automation & Workflow Engine
## Automation Engine
---

# 16.0 Purpose

The Automation Engine is the scheduling and execution backbone that makes every other part of GrantPilot proactive rather than reactive â€” it fires triggers, runs jobs, and executes declarative workflows so that deadlines, reminders, agent runs, and routine operational tasks happen without a human having to remember to click "run."

---

# 16.1 Trigger Types

```
Trigger
 â”œâ”€â”€ trigger_id
 â”œâ”€â”€ organization_id
 â”œâ”€â”€ type            SCHEDULE | EVENT | CONDITION | MANUAL
 â”œâ”€â”€ definition        (cron expression | event name | condition expression)
 â””â”€â”€ linked_workflow_id
```

## 16.1.1 Schedule-Based Triggers

```
0 6 * * *      â†’ Daily Discovery Agent run (per-org, staggered by org timezone)
0 8 * * 1      â†’ Weekly digest email generation (Part 10.4.2)
0 0 1 * *      â†’ Monthly compliance threshold check (Part 13.4)
0 7 * * *      â†’ Daily deadline-countdown reminder sweep (Part 10.4.1)
```

## 16.1.2 Event-Based Triggers

```
on("application.status_changed", to="AWARDED")     â†’ start Post-Award onboarding workflow
on("approval_chain.sla_breached")                    â†’ fire escalation workflow (Part 10.6)
on("deliverable.status_changed", to="AT_RISK")       â†’ notify + draft risk narrative
on("award.period_end_minus_90_days")                 â†’ trigger Renewal Intelligence workflow
on("document.uploaded", doc_type="NOFO")             â†’ trigger Requirements Extraction workflow
```

## 16.1.3 Condition-Based Triggers

Evaluated continuously (or on relevant data change) rather than on a fixed schedule:

```
when(federal_expenditure_ytd >= single_audit_threshold * 0.8)
    â†’ raise ComplianceObligation AT_RISK flag (Part 13.4.2 example)

when(pipeline_stage_age("QUALIFIED") > 14 days)
    â†’ raise portfolio "aging pipeline" alert (Part 12.4.3)
```

---

# 16.2 Workflow Definitions

## 16.2.1 Declarative Workflow Structure

```
WorkflowDefinition
 â”œâ”€â”€ workflow_id
 â”œâ”€â”€ organization_id            (or "system" for platform-default workflows)
 â”œâ”€â”€ name
 â”œâ”€â”€ trigger_id
 â”œâ”€â”€ steps: [WorkflowStep]
 â””â”€â”€ version

WorkflowStep
 â”œâ”€â”€ step_id
 â”œâ”€â”€ action              e.g. "agent:DiscoveryAgent:run",
 â”‚                             "notification:send",
 â”‚                             "record:create",
 â”‚                             "chain:instantiate"
 â”œâ”€â”€ params
 â”œâ”€â”€ requires_human_review   bool   (hard-enforced boundary, Part 14.4)
 â”œâ”€â”€ on_success â†’ next step
 â””â”€â”€ on_failure â†’ retry policy | fallback step | escalation
```

## 16.2.2 Example Workflow: Post-Award Onboarding

```
WORKFLOW: "Post-Award Onboarding"
Trigger: application.status_changed â†’ AWARDED
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
Step 1: record:create Award                (auto, from application snapshot)
Step 2: agent:RequirementsAgent:run          on award terms doc â†’ generate
        ReportingRequirement calendar (Part 13.3.1)
Step 3: record:create Deliverable[]          from award workplan, if provided
Step 4: notification:send                    to Program Director + Finance:
        "New award onboarded: DOE STEM ($310,000). Reporting calendar
         and deliverables auto-generated â€” please review."
Step 5: [requires_human_review: true]
        Program Director confirms/edits ReportingRequirement + Deliverables
        before they become authoritative (mirrors Part 11.2.2 pattern)
Step 6: calendar:sync                         push all report due dates +
        deliverable due dates to org calendar integration (Part 10.2.1)
```

## 16.2.3 Example Workflow: SLA Escalation (ties Part 9 + 10 together operationally)

```
WORKFLOW: "Approval SLA Escalation"
Trigger: approval_chain.sla_breached
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
Step 1: notification:send  CRITICAL â†’ current approver
Step 2: lookup EscalationPolicy for chain
Step 3: notification:send  â†’ Level 1 escalation target
Step 4: wait_or_event(hours=24, event="approval_chain.decision_made")
        on_success (decision made)  â†’ workflow COMPLETE
        on_timeout                  â†’ advance to Step 5
Step 5: notification:send  â†’ Level 2 escalation target (+ SMS if configured)
Step 6: wait_or_event(hours=24, event="approval_chain.decision_made")
        on_timeout â†’ notification:send â†’ Level 3 (Board Chair) + log
        GOVERNANCE_RISK event for Executive Review Center health metrics
```

---

# 16.3 Job Queue Architecture

## 16.3.1 Execution Model

```
   Trigger fires
        â”‚
        â–¼
   Job enqueued (per-organization queue partition â€” ensures one org's
   heavy batch job, e.g. a 500-opportunity Discovery scan, cannot
   starve another org's time-sensitive escalation job)
        â”‚
        â–¼
   Job Worker picks up job
        â”‚
        â–¼
   Execute WorkflowStep sequence
        â”‚
   â”Œâ”€â”€â”€â”€â”´â”€â”€â”€â”€â”€â”
   â–¼          â–¼
 SUCCESS    FAILURE
   â”‚          â”‚
   â”‚          â–¼
   â”‚     Retry policy: exponential backoff, max 3 attempts
   â”‚          â”‚
   â”‚     still failing?
   â”‚          â–¼
   â”‚     Dead-letter queue + CRITICAL alert to org admin +
   â”‚     GrantPilot platform on-call (if platform-level job, e.g.
   â”‚     funder portal API integration down)
   â–¼
 Job Run Log written (immutable, same audit spine as Part 9.5)
```

## 16.3.2 Job Types

| Job Type | Examples | Idempotency Handling |
|---|---|---|
| `AGENT_RUN` | Discovery, Requirements extraction, Reporting draft | Dedup key = (org_id, agent, source_id, date) â€” prevents duplicate daily runs |
| `NOTIFICATION_FANOUT` | Reminder sweeps, digest generation | Per-recipient delivery log prevents double-send on retry |
| `DATA_SYNC` | Calendar sync, funder portal status polling | Upsert-by-external-id, safe to re-run |
| `SCHEDULED_REPORT_GEN` | Governance reports, portfolio snapshots | Snapshot keyed by (org_id, report_type, period) |
| `WORKFLOW_ORCHESTRATION` | Multi-step workflows (16.2.2, 16.2.3) | Step-level checkpointing â€” resumes from last completed step, never re-executes a step with side effects (e.g., won't re-send a notification already logged as delivered) |

---

# 16.4 Scheduled Operations Catalog (Representative)

```
06:00 daily (org-local)   Discovery Agent sweep
07:00 daily               Deadline countdown reminder evaluation (Part 10.4.3)
08:00 Mon weekly          Digest email generation & send
Hourly                    Approval chain SLA timer evaluation
Every 15 min              Funder portal submission status polling (for portals
                           that support async status, e.g. Grants.gov tracking #)
00:00 1st of month        Compliance threshold sweep (Single Audit, etc.)
Daily                     Award period_end proximity check (renewal triggers
                           at 90/60/30-day marks)
Nightly                   Knowledge Engine re-indexing of new content
                           (embeddings for anything created/edited that day)
```

---

# 16.5 Failure Handling & Observability

- **Per-org blast radius containment**: a malfunctioning workflow (e.g., an infinite retry loop) is scoped to that org's queue partition and rate-limited; it cannot degrade platform-wide job throughput.
- **Human-visible job health**: org admins have a "Automation Health" panel showing recent job runs, failures, and dead-lettered jobs relevant to their org â€” no silent failures. A failed nightly Discovery Agent run, for instance, surfaces as: *"Discovery Agent did not run this morning (funder API timeout) â€” will retry at next scheduled interval. No opportunities may have been missed for today only."*
- **Manual trigger override**: any scheduled or event-based workflow can be manually re-triggered by an authorized admin (e.g., "re-run Requirements Extraction on this document") without waiting for the next scheduled window â€” always logged with `triggered_by: manual, user_id`.
- **Change safety**: workflow definition edits are versioned; an in-flight job run completes on the version it started with, exactly mirroring the Approval Chain versioning pattern from Part 9.1.3 â€” consistency of "pinned version during execution" as a platform-wide convention.

# End of Part 23

# Part 24 â€” Integrations Platform
## Integrations Platform

GrantPilot is not a closed system. Grant work touches funder portals, accounting systems, e-signature tools, storage drives, identity providers, and communication channels that already exist inside every customer org. The Integrations Platform is the layer that lets GrantPilot plug into that existing world without becoming a second source of truth that drifts out of sync.

### Design Principles

- **GrantPilot is the system of record for grant work, never for money or identity.** Financial systems and IdPs remain authoritative; GrantPilot syncs to and from them.
- **Every external write is reversible or dry-run first.** Nothing pushes to QuickBooks, DocuSign, or a funder portal without a preview step.
- **Connectors are pluggable, not hardcoded.** New integrations follow a standard connector contract so partner/marketplace connectors can be added without core service changes.
- **Human approval gates external submissions.** Integrations can *prepare* a submission package; only an approved human action releases it externally.

### Integration Categories

| Category | Examples | Direction |
|---|---|---|
| Grant discovery sources | Grants.gov, SAM.gov, Candid/Foundation Directory, state/local portals | Inbound sync |
| Financial systems | QuickBooks Online, Sage Intacct, NetSuite | Bidirectional (budget actuals in, budget plans out) |
| E-signature | DocuSign, Adobe Acrobat Sign | Outbound (send), Inbound (status webhook) |
| Storage | Google Drive, SharePoint/OneDrive, Box, Dropbox | Bidirectional (document mirroring) |
| Identity | Okta, Azure AD/Entra ID, Google Workspace | Inbound (SSO, SCIM provisioning) |
| Communication | Slack, Microsoft Teams, SendGrid/Postmark (email) | Outbound (notifications), Inbound (slash commands) |
| CRM / fundraising | Salesforce, HubSpot, Bloomerang | Bidirectional (funder/contact sync) |
| Calendar | Google Calendar, Outlook Calendar | Bidirectional (deadlines, review meetings) |
| Payments (platform billing) | Stripe | Outbound only â€” see Part 25 |

### Core Entities

```
Integration          { id, org_id, provider, status, connected_by_user_id, connected_at, config_json }
Connector            { id, provider_key, category, auth_type, capabilities[], version }
Credential           { id, integration_id, type(oauth2|api_key|basic), encrypted_payload, expires_at, kms_key_id }
SyncJob              { id, integration_id, direction(in|out|both), started_at, finished_at, status, records_processed, records_failed }
WebhookSubscription  { id, integration_id, event_type, target_url, secret, active }
DataMapping          { id, integration_id, source_field, target_field, transform_fn }
IntegrationEvent     { id, integration_id, event_type, payload_json, occurred_at, processed_at }
```

### Connector Framework Architecture

```
                 â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                 â”‚   Integrations Service     â”‚
                 â”‚  (orchestration + registry)â”‚
                 â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                              â”‚
      â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
      â–¼               â–¼               â–¼               â–¼
 OAuth Token     Sync Engine      Webhook          Data Mapping
   Vault         (poll/push)      Receiver           Layer
 (KMS-sealed)    with retry/      (verifies HMAC,    (per-connector
                 backoff queue    dedupes, enqueues) transform rules)
```

Every connector implements a standard interface: `authenticate()`, `test_connection()`, `pull(cursor)`, `push(payload)`, `handle_webhook(event)`. This lets the platform team ship a new connector as an isolated module without touching the sync engine, retry logic, or credential vault.

### Workflow â€” Connecting QuickBooks Online

1. Finance admin clicks **Connect** under Org Settings â†’ Integrations.
2. GrantPilot redirects to QuickBooks OAuth2 consent screen.
3. On callback, the access + refresh token are encrypted with the org's KMS data key and stored in `Credential`.
4. A `SyncJob` (direction=`in`) pulls the Chart of Accounts and existing budget categories for field mapping.
5. Admin reviews an auto-suggested `DataMapping` (e.g., GrantPilot "Personnel" line â†’ QBO "6000 Â· Payroll Expenses") and confirms.
6. Going forward, budget actuals sync in nightly; approved budget plans sync out only after a Finance Approver signs off (see Part 23).

### Workflow â€” Grants.gov Opportunity Sync

1. Scheduled `SyncJob` polls the Grants.gov Search API every 4 hours for new/updated opportunities matching an org's saved search profiles.
2. Raw opportunity XML is normalized into GrantPilot's canonical `GrantOpportunity` schema (see Part 19).
3. New opportunities are embedded (vector) and scored against the org's eligibility profile by the AI Orchestration Service (Part 20).
4. High-fit matches generate an in-app + Slack notification; nothing external is written back to Grants.gov â€” it is a read-only source.

### Workflow â€” DocuSign Submission Packet

1. Once an `Application` reaches `approved_for_submission` status (human-gated), the Document Service compiles the final PDF packet.
2. The Integrations Service pushes the packet to DocuSign as an envelope with the designated signer (ED, Board Chair, etc.).
3. DocuSign webhooks (`envelope-completed`, `envelope-declined`) update `IntegrationEvent`, which triggers the Workflow/Approval Service to advance or halt the submission.
4. Only after signature completion does GrantPilot mark the application as eligible for external portal submission â€” which itself is a human-executed action, never automated.

### Partner / Marketplace Model

Beyond first-party connectors, GrantPilot exposes a **Connector SDK** (Part 18) so systems integrators and funder platforms can build and certify their own connectors. Certified connectors appear in an in-app marketplace, gated by a review process that checks scope minimization (least-privilege OAuth scopes only) and data handling disclosures.

---

# Part 25 â€” API Architecture
## API Architecture

GrantPilot's API layer serves three audiences: the first-party web/mobile clients, internal microservices talking to each other, and third-party developers building on the platform. Each has different needs, so the architecture separates them explicitly rather than forcing one API to serve all three.

### Layered API Model

```
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚  Public Developer API (REST, v1, OAuth2 client-creds)    â”‚
â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚  BFF / App API (GraphQL-ish REST, session-based, used    â”‚
â”‚  by Web + Mobile clients, optimized for UI shape)         â”‚
â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚  Internal Service Mesh (gRPC + async events over Kafka)   â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

- **Public API**: stable, versioned, documented contract for partners/integrators. REST + JSON, resource-oriented.
- **App API (BFF)**: tailored aggregate endpoints so the frontend doesn't need to make 6 calls to render one screen (e.g., `GET /app/applications/:id/workspace` returns narrative, budget summary, tasks, and comments in one payload).
- **Internal mesh**: services never call each other's databases directly; they call gRPC endpoints for synchronous needs and emit domain events for everything else.

### Public API â€” Resource Model

```
/v1/orgs/{org_id}
/v1/orgs/{org_id}/grants                     (discovered opportunities)
/v1/orgs/{org_id}/applications
/v1/orgs/{org_id}/applications/{id}/sections
/v1/orgs/{org_id}/applications/{id}/budget
/v1/orgs/{org_id}/documents
/v1/orgs/{org_id}/tasks
/v1/orgs/{org_id}/approvals
/v1/orgs/{org_id}/webhooks
/v1/orgs/{org_id}/integrations
```

Example request:

```http
GET /v1/orgs/org_9f2/applications/app_7c1/budget HTTP/1.1
Authorization: Bearer sk_live_...
Accept: application/json
```

Example response:

```json
{
  "budget_id": "bud_442",
  "status": "pending_finance_approval",
  "total_requested": 185000.00,
  "line_items": [
    { "category": "personnel", "amount": 92000.00 },
    { "category": "indirect_costs", "amount": 18500.00 }
  ],
  "links": {
    "self": "/v1/orgs/org_9f2/applications/app_7c1/budget",
    "approvals": "/v1/orgs/org_9f2/applications/app_7c1/approvals"
  }
}
```

### Auth & Access Control

- **Public API**: OAuth2 client-credentials for server-to-server developer apps, plus scoped `ApiKey`s for simpler use cases. Every key is bound to an org and a scope set (`grants:read`, `applications:write`, `budget:read`, never a blanket `*:write`).
- **App API**: standard session cookies / short-lived JWT issued at login, refreshed via rotating refresh tokens.
- **Internal mesh**: mTLS between services via the service mesh sidecar; no service trusts a request without a valid workload identity certificate (SPIFFE/SPIRE-style).

### Cross-Cutting API Contracts

- **Idempotency**: all mutating endpoints accept an `Idempotency-Key` header; the API Gateway deduplicates retried requests for 24 hours.
- **Error format** (RFC 7807-style):

```json
{
  "type": "https://docs.grantpilot.com/errors/validation-failed",
  "title": "Validation Failed",
  "status": 422,
  "detail": "budget.line_items[2].amount must be >= 0",
  "trace_id": "req_8f13ac"
}
```

- **Pagination**: cursor-based (`?cursor=...&limit=50`), never offset-based, to stay stable under concurrent writes.
- **Rate limiting**: token-bucket per API key, tiered by plan (Part 25) â€” e.g., Starter = 60 req/min, Enterprise = 1200 req/min. `429` responses include `Retry-After`.
- **Webhooks out**: developers subscribe to events (`application.status_changed`, `budget.approved`, `document.signed`) via `WebhookSubscription`; payloads are HMAC-signed with a per-subscription secret.

### Entities

```
ApiKey        { id, org_id, name, hashed_key, scopes[], created_by, last_used_at, revoked_at }
ApiScope      { key, description, resource, action }
DeveloperApp  { id, org_id, name, client_id, client_secret_hash, redirect_uris[], oauth_grant_types[] }
Webhook       { id, org_id, event_type, target_url, secret, active, last_delivery_status }
RateLimitPolicy { plan_id, requests_per_minute, burst }
```

### Internal Service Communication

Synchronous, low-latency calls (e.g., Application Service asking Identity Service "does this user have `finance:approve`?") use gRPC with protobuf schemas versioned in a shared registry. Everything else â€” status changes, audit events, notification triggers, AI job completions â€” flows through an event bus (Kafka topics namespaced per domain: `applications.events`, `budgets.events`, `documents.events`). This decoupling means the Notification Service, Audit Service, and Billing usage-metering can all subscribe independently without the originating service knowing they exist.

### Developer Platform

- Interactive API docs (OpenAPI 3.1 spec, auto-generated reference + "try it" console).
- Official SDKs: TypeScript/Node and Python, generated from the OpenAPI spec with hand-tuned ergonomics on top.
- Sandbox orgs with seeded synthetic data so partners can build without touching production data.
- Changelog + deprecation policy: minimum 12-month notice before removing a public v1 field, with `Sunset` headers on deprecated endpoints.

---

# Part 26 â€” Database Architecture
## Database Architecture

Every table in GrantPilot answers one question first: **which org does this row belong to?** Multi-tenant isolation is not a feature bolted onto the schema â€” it is the schema's organizing principle.

### Storage Strategy Overview

| Store | Purpose |
|---|---|
| PostgreSQL (primary OLTP) | All core relational entities â€” orgs, users, applications, budgets, tasks, approvals |
| Amazon S3 (+ CloudFront) | Document/file blobs (proposals, budgets exports, signed PDFs, receipts) |
| Redis | Caching, session store, job queues (BullMQ/Sidekiq-style), rate-limit counters |
| OpenSearch | Full-text search over grant opportunities and application content |
| pgvector (on Postgres) / dedicated vector store at scale | Embeddings for AI grant-matching and semantic narrative search |
| Kafka (or managed equivalent) | Event log / durable message bus between services |

### Multi-Tenancy Model

- Single shared Postgres cluster, **row-level security (RLS)** enforced on every tenant-scoped table via `org_id`.
- Every query executes with a session variable `app.current_org_id` set by the connection middleware; RLS policies reject any row where `org_id != app.current_org_id`.
- Large/enterprise orgs with data-residency or compliance requirements can be provisioned onto **isolated schemas or dedicated database clusters** (Part 24) â€” the application layer is agnostic to this because it always queries through the same org-scoped repository interfaces.
- Read replicas serve reporting/dashboard queries; writes always go to the primary.
- Partitioning: high-volume tables (`AuditLog`, `IntegrationEvent`, `Notification`) are partitioned by month to keep indexes small and enable cheap retention-policy drops (Part 24).

### Core Entity Model

```
Organization        { id, name, plan_id, region, status, created_at }
User                 { id, email, name, auth_provider, mfa_enabled, created_at }
Membership           { id, org_id, user_id, role_id, status, invited_by }
Role                 { id, org_id|null(system), name, permissions[] }

GrantOpportunity     { id, source, external_ref, title, funder_name, deadline_at,
                       amount_min, amount_max, eligibility_json, embedding_vector }
ApplicationMatch     { id, org_id, opportunity_id, fit_score, matched_at }

Application          { id, org_id, opportunity_id, title, status, owner_user_id,
                       submission_deadline, created_at }
ApplicationSection   { id, application_id, section_type, content_rich_text,
                       ai_generated, last_edited_by, version }
Budget               { id, application_id, status, total_requested, currency }
BudgetLineItem       { id, budget_id, category, description, amount, period }

Document             { id, org_id, application_id|null, type, storage_key,
                       version, checksum, uploaded_by }
Task                 { id, org_id, application_id|null, title, assignee_id,
                       due_at, status }
ApprovalRequest      { id, org_id, resource_type, resource_id, requested_by,
                       approver_role, status, decided_by, decided_at }
Comment              { id, org_id, resource_type, resource_id, author_id, body }
AuditLog             { id, org_id, actor_id, action, resource_type, resource_id,
                       before_json, after_json, occurred_at }  -- append-only

Integration          { ... }   -- see Part 17
Notification         { id, org_id, user_id, channel, template_key, payload, sent_at }

Subscription         { id, org_id, plan_id, status, current_period_end }
Invoice              { id, org_id, amount, status, stripe_invoice_id }
ComplianceRecord     { id, org_id, control_id, status, evidence_ref, reviewed_at }
RetentionPolicy      { id, org_id|null(system default), resource_type, retain_days }
```

### Key Relationships

```
Organization 1â”€â”€â”€* Membership *â”€â”€â”€1 User
Organization 1â”€â”€â”€* Application
Application  1â”€â”€â”€* ApplicationSection
Application  1â”€â”€â”€1 Budget 1â”€â”€â”€* BudgetLineItem
Application  1â”€â”€â”€* Document
Application  1â”€â”€â”€* ApprovalRequest
Application  *â”€â”€â”€1 GrantOpportunity
Organization 1â”€â”€â”€* Subscription 1â”€â”€â”€* Invoice
```

### Data Integrity Rules Enforced at the DB Layer

- `BudgetLineItem.amount >= 0` (check constraint) â€” logic-level rules (e.g., indirect cost caps) live in the Backend, not the DB, since they vary by funder.
- `ApprovalRequest.status` transitions enforced via a Postgres trigger that rejects illegal state jumps (e.g., `pending â†’ approved` without passing through `under_review` is fine, but `approved â†’ pending` is blocked once terminal).
- `AuditLog` table has no `UPDATE`/`DELETE` grants for any application role â€” inserts only, enforced at the database-user permission level, not just application logic.
- Soft-delete via `deleted_at` on user-facing entities; hard-delete only through the Compliance-driven retention job (Part 24).

### Search & AI Data Layers

- `GrantOpportunity` rows are mirrored into OpenSearch for keyword/faceted search (funder, deadline, amount range, geography) and carry a `pgvector` embedding column for semantic similarity search used by the AI matching engine.
- `ApplicationSection` content is chunked and embedded on save (debounced) so the AI drafting assistant can retrieve relevant prior narrative language across an org's application history for consistency.

### Backup & Recovery

- Continuous WAL archiving with point-in-time recovery (target: restore to any second within the last 35 days).
- Nightly logical dumps per-org exportable on demand (supports both disaster recovery and the "export my org data" compliance workflow in Part 24).
- Cross-region replica for failover; RPO â‰¤ 5 minutes, RTO â‰¤ 30 minutes for the primary OLTP store.

---

# Part 27 â€” Backend Architecture
## Backend Architecture

The backend is a set of independently deployable, domain-bounded services rather than one monolith. Each service owns its data access and exposes it only through its API â€” no service reaches into another's tables.

### Service Map

```
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â” â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â” â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Identity Svc   â”‚ â”‚ Org Svc        â”‚ â”‚ Grant Discovery  â”‚
â”‚ (auth, users,  â”‚ â”‚ (orgs, roles,  â”‚ â”‚ Svc (search,     â”‚
â”‚  sessions)     â”‚ â”‚  membership)   â”‚ â”‚  matching, embed)â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜ â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜ â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â” â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â” â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Application    â”‚ â”‚ Budget/Finance â”‚ â”‚ Document Svc     â”‚
â”‚ Svc            â”‚ â”‚ Svc            â”‚ â”‚ (storage, sign,  â”‚
â”‚                â”‚ â”‚                â”‚ â”‚  packet build)   â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜ â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜ â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â” â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â” â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Workflow /     â”‚ â”‚ AI Orchestrationâ”‚ â”‚ Notification Svc â”‚
â”‚ Approval Svc   â”‚ â”‚ Svc            â”‚ â”‚                  â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜ â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜ â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â” â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Integrations   â”‚ â”‚ Billing Svc    â”‚      + Audit Svc (cross-cutting,
â”‚ Svc            â”‚ â”‚                â”‚        subscribes to all events)
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜ â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

### AI Orchestration Service â€” Design

This is the service most unique to GrantPilot, so it gets dedicated treatment.

```
User request ("draft the needs-statement section")
        â”‚
        â–¼
 AI Orchestration Service
        â”‚
        â”œâ”€ 1. Context Assembly: pulls org profile, opportunity guidelines,
        â”‚     prior narrative sections (via pgvector similarity), and
        â”‚     any user-provided source docs
        â”‚
        â”œâ”€ 2. Prompt Template Engine: selects a section-specific template
        â”‚     (needs statement â‰  logic model â‰  budget narrative)
        â”‚
        â”œâ”€ 3. LLM Gateway: routes to the configured model provider,
        â”‚     enforces org-level model/data policies (e.g., "no external
        â”‚     model calls" for orgs requiring data residency), logs
        â”‚     token usage for billing metering
        â”‚
        â”œâ”€ 4. Guardrails: fact-consistency check against source docs,
        â”‚     PII/financial-figure sanity check, funder word-limit check
        â”‚
        â””â”€ 5. Draft persisted to ApplicationSection as `ai_generated=true`,
              `version` incremented â€” never overwrites human edits silently
```

**Human-in-the-loop is architectural, not optional**: AI output always lands in a `draft` state requiring explicit user acceptance before it's treated as the section's current content, and it is versioned so any AI suggestion can be diffed/reverted.

### Business Logic Examples

- **Eligibility scoring** (Grant Discovery Service): compares org profile attributes (geography, tax status, budget size, program area) against `GrantOpportunity.eligibility_json`, producing a 0â€“100 `fit_score` plus a human-readable rationale list ("meets 501(c)(3) requirement", "budget size exceeds funder's typical grant range").
- **Budget validation** (Budget/Finance Service): enforces funder-specific rules loaded per opportunity (e.g., indirect cost rate capped at 10% de minimis, no equipment line items over $5,000 without justification) before a budget can enter the approval workflow.
- **Submission readiness check** (Application Service): a checklist evaluator that gates the "Submit" action â€” requires all required sections completed, budget approved, required documents attached and signed, and no open blocking tasks.

### Human Approval Gates (Cross-Service Pattern)

Three categories of action are **never** fully automatable in GrantPilot, enforced by the Workflow/Approval Service acting as a mandatory gate in front of the relevant service:

1. **Submissions** â€” external release of an application requires an `ApprovalRequest` resolved by a user holding the `submitter` or `org_admin` role.
2. **Finance** â€” budget approval, invoice/payment actions, and financial system pushes require the `finance_approver` role.
3. **Permissions** â€” role/permission changes, especially grants of `org_admin` or `finance_approver`, require a second admin's approval (four-eyes principle) above a configurable org size.

Each of these is modeled identically: the initiating service calls `WorkflowService.request_approval(resource_type, resource_id, approver_role)`, blocks the resource in a `pending_approval` state, and only proceeds after receiving an `approved` event â€” never a direct API call back into the originating service's write path.

### Security Layers (Backend)

- Service mesh with mTLS between all internal services (Part 23 covers full detail).
- Centralized secrets management (Vault or cloud KMS + Secrets Manager) â€” no service holds long-lived plaintext credentials in env vars.
- Every service enforces its own authorization checks in addition to the API Gateway's coarse checks â€” defense in depth, never trusting the gateway alone.
- Background job workers run with scoped, per-job IAM roles (e.g., the DocuSign push worker cannot read the Stripe credential).

### Async & Background Processing

- Queue-backed workers for: AI generation jobs, document conversion/OCR, integration sync jobs, email/notification delivery, nightly report generation.
- Dead-letter queues with alerting for repeated job failures; retries use exponential backoff with jitter.
- Saga pattern for multi-step cross-service workflows (e.g., "submit application" touches Application, Document, Workflow, and Integrations services â€” implemented as an orchestrated saga with compensating actions if a step fails).

---

# Part 28 â€” Frontend Architecture
## Frontend Architecture

The frontend is a single-page application built for the reality of grant work: long-form writing, dense budget tables, and multi-person review â€” all inside tight deadlines.

### Technology Foundation

- **Framework**: Next.js (React) â€” server-rendered shell for fast initial load, client-rendered app for interactive workspaces.
- **State management**: React Query (TanStack Query) for all server state/caching; lightweight Zustand stores for local/UI state (editor focus, sidebar state, wizard steps). No Redux â€” avoids boilerplate for a mostly server-state-driven app.
- **Design system**: internal component library (`@grantpilot/ui`) built on Radix primitives + Tailwind, ensuring accessibility (focus management, ARIA) is baked in rather than retrofitted.
- **Real-time collaboration**: Yjs (CRDT) over WebSockets for co-editing `ApplicationSection` narrative content, so two grant writers can edit the same section without last-write-wins data loss.

### Application Shell Structure

```
/app
  /dashboard                  â†’ org-wide overview: deadlines, tasks, AI matches
  /grants                     â†’ discovery feed + saved searches + fit scores
  /applications/[id]
     /workspace               â†’ tabbed narrative editor + outline nav
     /budget                  â†’ budget builder (spreadsheet-like grid)
     /documents               â†’ document center, versioning, e-sign status
     /approvals               â†’ approval timeline for this application
     /activity                â†’ comments + audit trail
  /team                       â†’ members, roles, invitations
  /integrations               â†’ connect/manage external systems
  /settings/billing           â†’ plan, usage, invoices
```

### Component Architecture (Example: Application Workspace)

```
<ApplicationWorkspace>
  <WorkspaceHeader status={...} deadline={...} submitReadiness={...} />
  <SectionOutlineNav sections={...} activeSectionId={...} />
  <SectionEditor>
     <CollaborativeRichTextEditor doc={yjsDoc} />
     <AiAssistPanel onGenerate={...} onAcceptDraft={...} />
     <VersionHistoryDrawer />
  </SectionEditor>
  <CommentThread resourceType="application_section" resourceId={...} />
</ApplicationWorkspace>
```

Each screen is composed of "smart" container components (data-fetching via React Query hooks like `useApplication(id)`, `useBudget(applicationId)`) wrapping "dumb" presentational components from the shared UI library â€” keeping business logic out of visual components and easy to test in isolation.

### Key UX Workflows

- **Grant Discovery â†’ Application creation**: user finds a matched opportunity, clicks "Start Application," which pre-populates an `Application` with funder metadata and a section outline template matched to that funder type (federal RFP vs. foundation LOI).
- **Budget Builder**: spreadsheet-like grid component (virtualized rows for large budgets) with inline validation (red cell highlight when a funder rule is violated, sourced live from the Budget/Finance Service).
- **Approval Center**: a unified inbox across applications showing everything awaiting the current user's decision â€” submissions, budgets, permission changes â€” each rendered with full context inline so approvers never have to hunt for information before deciding.

### Performance & Reliability Patterns

- Optimistic UI updates for low-risk actions (task completion, comments) with automatic rollback on server rejection.
- Route-level code splitting; the budget grid and rich-text editor (heaviest bundles) load lazily only when their routes are visited.
- Offline-tolerant drafts: narrative edits buffer locally (IndexedDB) and sync when connectivity returns, critical for writers working against a deadline on unreliable connections.

### Accessibility & Internationalization

- WCAG 2.1 AA target across the app; automated axe-core checks in CI block merges on regressions.
- All user-facing strings routed through an i18n layer from day one (even with English-only initial launch) to avoid a costly retrofit â€” grant work is inherently international (global NGOs, multilingual boards).

---

# Part 29 â€” Mobile Architecture
## Mobile Architecture

Grant work has a mobile-relevant slice â€” approvals, notifications, quick status checks, receipt capture â€” but not the full authoring experience. Mobile architecture reflects that split honestly rather than forcing a full desktop app onto a small screen.

### Phase 1 (Launch): Responsive Web + PWA

- The Next.js web app is fully responsive down to mobile viewport widths for the read/approve/review surfaces (Dashboard, Approval Center, Task list, Document viewer).
- Installed as a Progressive Web App: home-screen icon, offline shell caching, and web push notifications for approval requests and deadline reminders â€” without requiring an app-store release cycle.
- Narrative/budget authoring is intentionally **not** optimized for mobile in Phase 1; the workspace redirects mobile users to a simplified read-only view with a "continue on desktop" prompt, rather than offering a broken editing experience.

### Phase 2 (Roadmap): Native App (React Native)

A native app becomes worthwhile once usage data shows a critical mass of approval/notification interactions happening on mobile web. Planned architecture:

```
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚  React Native App (iOS/    â”‚
â”‚  Android) â€” shares design   â”‚
â”‚  tokens with web via a      â”‚
â”‚  cross-platform UI kit      â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
               â”‚
     â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â–¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
     â”‚ Mobile BFF          â”‚   â† purpose-built aggregate endpoints,
     â”‚ (thin API layer)    â”‚      not a 1:1 mirror of the web BFF
     â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
               â”‚
        Core Backend Services (Part 20)
```

- **Mobile BFF** exists so mobile-specific payload shapes (smaller, paginated, image-optimized) don't bloat or complicate the web BFF.
- **Biometric auth** (Face ID / fingerprint) layered on top of the same session/JWT model as web â€” not a separate auth system.
- **Push notifications** via APNs/FCM, triggered by the same Notification Service that drives web push and email, just a different delivery channel.

### Mobile-Specific Workflows

- **Swipe-to-approve**: a notification for a pending `ApprovalRequest` deep-links into a native approval card showing the resource summary, with approve/deny actions available inline â€” full audit trail (`AuditLog`) still recorded with device metadata.
- **Receipt capture for budget reconciliation**: camera-based capture with on-device crop, OCR-assisted amount/vendor extraction, uploaded as a `Document` linked to a `BudgetLineItem` for later finance reconciliation â€” this is the one "creation" workflow that genuinely benefits from mobile.
- **Offline draft review**: cached copies of assigned application sections available for read/comment offline (e.g., a board member reviewing on a flight), syncing comments once back online.

### What Deliberately Stays Off Mobile

Financial system pushes, permission changes, and final submission actions are **not exposed as mobile quick-actions** even in the native app roadmap â€” those remain gated behind the full web approval flow with complete context, consistent with the human-approval principle in Parts 20 and 23. Mobile can *view and be notified*, but the highest-consequence actions require the fuller desktop/web context by design.

---

# Part 30 â€” Security Architecture
## Security Architecture

Security in GrantPilot is organized around three pillars: proving who you are (authN), proving what you're allowed to do (authZ), and being able to reconstruct exactly what happened (audit) â€” layered on encryption everywhere data is at rest or in motion.

### Authentication

- **SSO**: SAML 2.0 and OIDC support for enterprise orgs (Okta, Azure AD/Entra ID, Google Workspace), with SCIM for automated user provisioning/deprovisioning tied to the customer's own IdP lifecycle.
- **Standard login**: email/password with mandatory breach-password checks (HaveIBeenPwned range API) plus optional passwordless magic-link login.
- **MFA**: TOTP and WebAuthn/passkey support; enforced automatically for any user holding `org_admin` or `finance_approver` roles, regardless of org-wide MFA policy.
- **Session management**: short-lived access tokens (15 min) with rotating refresh tokens; sessions revocable instantly org-wide (e.g., on offboarding an employee) via a session-invalidation event that all services respect.

### Authorization

RBAC as the primary model, with ABAC-style resource scoping layered on top:

| Role | Example Permissions |
|---|---|
| `org_admin` | Full org config, member management, billing, all approvals |
| `grant_writer` | Create/edit applications, sections, tasks; cannot approve submissions or budgets |
| `finance_approver` | Approve budgets, view/export financial reports, connect financial integrations |
| `submitter` | Approve final submission release (may overlap with org_admin in small orgs) |
| `reviewer` | Comment, view, approve at the section level (e.g., board members) |
| `viewer` | Read-only access to assigned applications |

- Every permission check happens **server-side, per-request**, scoped by `org_id` â€” the frontend role display is a UX convenience, never a security boundary.
- Resource-level overrides allow, e.g., a `viewer` to be granted comment access to one specific application without a role change.

### Human Approval Gates (Security View)

Building on Part 20's workflow description, the security model treats these as **privileged state transitions** requiring a second-party decision, logged immutably:

- Submission release â†’ requires `submitter`/`org_admin` approval.
- Budget approval / financial integration pushes â†’ requires `finance_approver` approval.
- Permission grants to `org_admin`/`finance_approver` â†’ requires a second admin's approval (four-eyes) above a configurable org size threshold.

These gates are enforced in the Workflow/Approval Service itself (Part 20), not just in the UI, so no API client â€” first-party or third-party â€” can bypass them.

### Encryption

- **In transit**: TLS 1.3 everywhere, including internal service-to-service traffic via mTLS in the service mesh.
- **At rest**: full-disk/volume encryption on all data stores (Postgres, S3, Redis) using cloud KMS-managed keys, one data encryption key per organization (envelope encryption) so a single org's key can be rotated or revoked (e.g., on offboarding) without affecting others.
- **Field-level encryption**: additional application-layer encryption for the most sensitive fields â€” EIN/tax ID, bank account/routing numbers used for reimbursement info, and any uploaded financial documents' extracted PII â€” decrypted only in-memory by the specific service that needs it.
- **Key rotation**: automated 90-day rotation for data encryption keys; immediate rotation triggered on suspected compromise.

### Audit

- `AuditLog` (Part 19) captures actor, action, resource, before/after state, IP, and device metadata for every state-changing action â€” append-only, no update/delete grants at the DB permission level.
- Security-relevant events (login, MFA change, permission grant, approval decision, integration credential creation) are additionally streamed to a SIEM-compatible log sink for the org's own security team to consume, and internally for GrantPilot's monitoring.
- Org admins get a self-service audit log viewer with export, satisfying most customer due-diligence requests without support tickets.

### Threat Model & Operational Security

- Annual third-party penetration test plus continuous automated dependency/vulnerability scanning (SCA) in CI.
- Bug bounty program for responsible disclosure.
- Secrets never committed to source; all managed via Vault/cloud Secrets Manager with short-lived, auto-rotated credentials for service-to-service and database access.
- Principle of least privilege enforced for both human (support/engineering access to prod data requires just-in-time elevation with audit trail) and machine identities.

---

# Part 30B â€” Compliance Framework
## Compliance Framework

GrantPilot handles nonprofit and government-adjacent data â€” sometimes federal-grant financial data subject to Uniform Guidance â€” so compliance is treated as a first-class architectural concern, not a checkbox exercise done after launch.

### Data Governance

- **Data classification** applied at the schema level: every table/column tagged as `public`, `internal`, `confidential`, or `restricted` (restricted = EIN, bank info, personal financial data) in a central data catalog.
- **Data ownership**: each domain service is the designated owner/steward of the entities it writes (e.g., Budget/Finance Service owns all `restricted`-classified budget/banking fields), so accountability for a field's handling is never ambiguous.
- **Data minimization**: integrations (Part 17) request the narrowest OAuth scopes needed, and third-party sync jobs only pull fields mapped in an active `DataMapping` â€” nothing is hoarded "just in case."

### Regulatory Readiness

| Framework | Relevance | Architectural Support |
|---|---|---|
| SOC 2 Type II | Baseline trust requirement for SaaS selling to institutions | Audit logging, access reviews, change management, vendor risk program |
| GDPR | EU-based funders/staff | Data subject request tooling, data residency options, DPA templates |
| CCPA/CPRA | California-based orgs/users | Same DSR tooling, "do not sell" is moot (no data sale) but disclosure obligations met |
| 2 CFR 200 (Uniform Guidance) | Federal grant financial management | Budget rule engine (Part 20) encodes cost-allowability logic; audit trail supports single-audit evidence requests |
| State privacy laws (VA, CO, etc.) | Varies by customer base | Same DSR framework, generalized rather than one-off per state |

### Data Subject & Org Data Rights Workflows

**Data Subject Access Request (DSAR)**
1. User or org admin submits a request via Settings â†’ Privacy â†’ "Request my data" or support ticket.
2. Compliance Service enumerates all entities referencing the subject's `user_id` across services (via each service's registered DSAR handler â€” a required interface every service must implement).
3. A structured export (JSON + linked document files) is generated and delivered through a secure, expiring download link.

**Org Offboarding / Data Deletion**
1. Org admin (or contract non-renewal process) initiates account closure.
2. A 30-day grace/export window opens â€” full org data export offered (Postgres logical dump + S3 document archive).
3. After grace period (and absent a legal hold), the `RetentionPolicy`-driven purge job hard-deletes org rows across all services and issues delete markers/lifecycle deletion on S3 objects, recorded as a final `AuditLog` entry retained per the audit-retention exception below.

### Retention Policies (Defaults, Org-Configurable Within Legal Minimums)

```
AuditLog              â†’ 7 years  (exception: survives org deletion for legal defensibility)
Application + Budget  â†’ 7 years after grant period ends (federal grant recordkeeping norm)
Documents (signed)    â†’ 7 years
Notification          â†’ 90 days
IntegrationEvent logs â†’ 180 days
Draft/unsubmitted app â†’ 2 years of inactivity, then archived (not deleted) with owner notice
```

- `RetentionPolicy` entities are queryable per org, and enterprise customers with stricter internal policy (e.g., a foundation requiring 10-year retention) can override defaults upward â€” never downward below the legal minimum for financial records.
- Legal hold flag on any resource suspends automated deletion regardless of policy, for litigation/audit scenarios.

### Vendor & Sub-Processor Risk Management

- Every third-party integration and infrastructure vendor (cloud provider, LLM provider, email provider, e-signature provider) is tracked as a sub-processor with a maintained public sub-processor list, security review on onboarding, and annual re-review.
- LLM provider usage is contractually restricted from training on customer data; orgs with strict data-residency needs can opt into a "no external model calls" AI mode (Part 20) using only self-hosted/regional models.

### Compliance Entities

```
ComplianceControl     { id, framework, control_id, description, status, owner_team }
DataRetentionPolicy   { id, org_id|null, resource_type, retain_days, legal_basis }
ConsentRecord         { id, user_id, consent_type, granted_at, revoked_at }
DataSubjectRequest    { id, org_id, requester_user_id, type(access|delete|export), status, completed_at }
SubProcessor          { id, name, purpose, data_categories[], region, last_reviewed_at }
```

---

# Part 31A â€” Billing Platform
## Billing Platform

Billing has to reflect how nonprofits actually buy software: predictable annual budgets, seat-based teams, and a willingness to pay more as AI usage delivers measurable time savings â€” without ever surprising a finance director with an unexplained charge.

### Plans

| Plan | Target | Included | AI Credits/mo | Overage |
|---|---|---|---|---|
| Starter | Small nonprofits, 1â€“3 users | 5 active applications, core discovery + drafting | 500 | Blocked at cap (upgrade prompt) |
| Team | Growing orgs, up to 15 users | Unlimited applications, budget builder, integrations (limited) | 2,500 | Metered add-on |
| Growth | Established orgs, up to 50 users | All integrations, advanced approval workflows, priority support | 8,000 | Metered add-on |
| Enterprise | Large/multi-program orgs, government-adjacent | SSO/SCIM, custom retention, dedicated infra options, custom contract | Custom/pooled | Custom |

Pricing combines a **seat-based base fee** with **usage-based AI credits** (each AI generation call consumes credits proportional to token volume) â€” aligning cost with the value delivered rather than penalizing collaboration.

### Billing Entities

```
Plan            { id, name, seat_price, included_seats, ai_credits_included, overage_rate }
Account         { id, org_id, billing_email, tax_id, stripe_customer_id }
Subscription    { id, account_id, plan_id, status, seats, current_period_start,
                   current_period_end, cancel_at_period_end }
PaymentMethod   { id, account_id, stripe_payment_method_id, type, is_default }
Invoice         { id, account_id, subscription_id, amount_due, amount_paid,
                   status, stripe_invoice_id, issued_at, due_at }
UsageRecord     { id, account_id, metric(ai_credits|seats), quantity, recorded_at }
Coupon          { id, code, discount_type, value, applies_to_plan_ids[], expires_at }
```

### Architecture

```
        â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
        â”‚   Billing Service â”‚
        â””â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                  â”‚
      â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
      â–¼           â–¼             â–¼
 Stripe API   Usage Metering  Dunning
 (source of   Aggregator      Engine
 truth for    (consumes AI    (retry logic +
 payments)    orchestration   grace period +
              events, seat    downgrade path)
              change events)
```

- **Stripe is authoritative** for payment methods, invoicing, and tax calculation (via Stripe Tax) â€” GrantPilot's `Invoice`/`Subscription` tables mirror Stripe state via webhooks, never diverge as a separate source of truth.
- **Usage Metering Aggregator** subscribes to the internal event bus (`ai.generation.completed` events from the AI Orchestration Service, Part 20) and rolls them into daily `UsageRecord`s reported to Stripe as metered usage.
- **Dunning**: on payment failure, Stripe's Smart Retries handle initial retry cadence; GrantPilot's Billing Service layers a grace period (7 days) during which the org keeps full access with an in-app + email banner, then moves to **read-only mode** (view but not edit/submit) before final suspension at 30 days â€” chosen deliberately so an org never loses in-progress grant work to a lapsed card.

### Workflow â€” Plan Upgrade

1. Org admin selects "Upgrade to Growth" from Settings â†’ Billing.
2. Billing Service computes prorated charge for the remainder of the current period via Stripe's proration preview API and displays it before confirmation.
3. On confirm, `Subscription.plan_id` updates, Stripe issues the prorated invoice, and feature flags tied to the plan (e.g., unlocking additional integrations from Part 17) are refreshed immediately across services via a `plan.changed` event.

### Workflow â€” Trial Conversion

1. New orgs start on a 14-day Team-plan trial with full features, no card required.
2. Day 10/13/14 reminder emails driven by the Notification Service, referencing actual usage ("You've generated 12 AI drafts and matched 8 grants") to make the value case concrete.
3. On trial end without a payment method, the org moves to a restricted **Starter (free)** tier rather than losing data â€” preserving all applications/budgets in read-only form, removing pressure-based cancellation risk while still creating upgrade incentive.

### Workflow â€” Failed Payment Recovery

1. Stripe webhook `invoice.payment_failed` triggers the Dunning Engine.
2. Billing Email sent immediately with a direct "update payment method" link (no login-wall friction).
3. If unresolved after the grace period, org transitions to read-only; a designated `org_admin`-only banner explains exactly which actions are blocked and why, avoiding any all-hands confusion during an active grant deadline.
4. On successful payment update at any stage, full access is restored within seconds via a `payment.succeeded` webhook, no manual support intervention required.

### Enterprise / Custom Contracts

For Enterprise accounts, the Billing Service supports an **offline invoicing mode**: `Subscription.status` can be driven by manually-issued annual contracts (PO/ACH-based, common in government and large-foundation-funded orgs) rather than Stripe self-serve checkout, while still flowing through the same `Invoice`/`UsageRecord` data model â€” so reporting, usage dashboards, and access control logic never need a separate code path for how a customer happened to pay.

---

# End of Part 31

# Part 31B â€” Analytics & BI
## Analytics & Business Intelligence

### 26.1 Purpose

GrantPilot's analytics layer answers three questions for three audiences: *is the product working* (Product/Eng), *is the business healthy* (Leadership/Investors), and *is the customer winning* (Customer Success/the customer themselves). Analytics is not an afterthought bolted onto the app â€” it is instrumented from Part 1 forward and surfaced natively inside the product, the admin console, and internal BI tools.

### 26.2 North Star Metric & Supporting Metrics

**North Star Metric:** *Grant Dollars Positively Impacted* â€” the sum of award amounts for proposals where GrantPilot materially assisted (drafting, matching, compliance, or review) and the outcome was a win, tracked per org per month.

**Tier 1 â€” Business Health**
- MRR / ARR, net revenue retention (NRR), gross revenue retention (GRR)
- Logo churn vs. revenue churn
- CAC, LTV, LTV:CAC ratio, payback period
- Trial â†’ paid conversion rate
- Expansion revenue (seat upgrades, tier upgrades, add-ons)

**Tier 2 â€” Product Engagement**
- Activation rate (org completes onboarding + creates first proposal draft within 7 days)
- Weekly/Monthly Active Orgs and Active Users (WAO/MAU, WAU/MAU stickiness ratio)
- Feature adoption rates (AI drafting, compliance checker, grant matching, collaboration, reporting)
- Time-to-first-value (signup â†’ first AI-assisted draft)
- Session depth and workflow completion rates (funnel per core workflow)

**Tier 3 â€” Grant Outcome Metrics (the product's real value prop)**
- Grants matched per org per month
- Proposals drafted (AI-assisted vs. manual)
- Proposal-to-submission rate
- Submission-to-award (win) rate, segmented by grant type/size
- Hours saved per proposal (baseline manual time vs. GrantPilot-assisted time, self-reported + modeled)
- Compliance flags caught pre-submission (value of avoided disqualification)

**Tier 4 â€” AI System Health**
- AI suggestion acceptance rate (accepted / edited / rejected)
- Hallucination/factual-error report rate
- Average generation latency, token cost per proposal, cost per org per month
- Model routing distribution and fallback trigger rate

### 26.3 Data Architecture

```
App Events (client + server) â”€â”€â–¶ Event Collector (typed schema, versioned) â”€â”€â–¶ Event Bus (Kafka/Kinesis)
                                                                                     â”‚
                              â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
                              â–¼                                                      â–¼
                     Streaming Consumers                                   Warehouse Loader (ELT)
              (real-time alerts, live dashboards)                    (Snowflake/BigQuery/Redshift)
                                                                                     â”‚
                                                                            dbt transformation layer
                                                                          (staging â†’ marts â†’ metrics)
                                                                                     â”‚
                                          â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                                          â–¼                                          â–¼                           â–¼
                                  BI Layer (Looker/Metabase)              In-App Analytics API           Data Science / AI Eval
                                  Exec + CS dashboards                    Org & product dashboards        Model quality dashboards
```

**Event governance rules:**
- Every event has a versioned JSON schema registered before it ships (no ad-hoc event names).
- PII is tagged at the field level and excluded/hashed in the warehouse per Part 25 data-handling policy.
- Every event carries `org_id`, `user_id` (nullable for anon), `session_id`, `timestamp`, `source` (web/api/mobile), `schema_version`.
- Backfill and replay are supported â€” the event bus retains raw events for 30 days minimum.

### 26.4 Dashboard Suites

| Dashboard | Audience | Key Views |
|---|---|---|
| Executive BI | Leadership, Board | MRR/ARR trend, NRR/GRR, cohort retention, pipeline health, burn multiple |
| Customer Success | CSMs | Org health score, usage trend, adoption gaps, renewal risk, expansion signals |
| Product Analytics | Product/Eng | Funnels, feature adoption, activation cohorts, A/B test results |
| Grant Outcomes | Internal + customer-facing | Win rate trends, dollars won, time saved, benchmark vs. peer orgs (anonymized) |
| AI Quality | AI/Eng team | Acceptance rate, latency, cost per generation, eval suite pass rate |
| Org Admin (in-app) | Customer org admins | Team usage, proposal pipeline, seat utilization, compliance catch log |

### 26.5 Org Health Score (composite, drives CS workflows)

```
HealthScore = 0.30 Ã— NormalizedUsageFrequency
            + 0.25 Ã— FeatureBreadth (# core features adopted / total)
            + 0.20 Ã— OutcomeSignal (proposals submitted / drafted)
            + 0.15 Ã— SupportSentiment (inverse of ticket volume + CSAT)
            + 0.10 Ã— SeatUtilization (active seats / licensed seats)
```
Score bands: ðŸŸ¢ Healthy (â‰¥75) Â· ðŸŸ¡ At Risk (50â€“74) Â· ðŸ”´ Critical (<50) â€” critical orgs auto-generate a CS task in Part 27's admin console.

### 26.6 Reporting & Exports

- **Scheduled reports:** weekly/monthly digest emailed to org admins (usage, wins, hours saved) â€” doubles as a retention/value-reinforcement touchpoint.
- **White-label board reports:** nonprofit customers can export a branded PDF summarizing grant activity for their own board meetings.
- **API/CSV export:** raw metrics available via authenticated API and CSV download for customers wanting to pipe data into their own BI.
- **Internal weekly business review (WBR) deck:** auto-generated from the warehouse every Monday.

### 26.7 AI-Generated Insights Engine

An internal service runs nightly over each org's metrics and generates natural-language insights surfaced in-app ("Your proposal win rate is up 18% this quarter â€” largely driven by improved compliance pre-checks" or "3 upcoming grant deadlines have no assigned proposal yet"). Insights are:
- Templated + LLM-composed from verified numeric facts (numbers are computed in SQL, never hallucinated by the LLM â€” the LLM only phrases them).
- Ranked by relevance/urgency and capped at 3 surfaced insights per session to avoid noise.
- Anomaly detection (z-score / seasonal decomposition) flags unusual drops in usage or spikes in error rates for internal ops review.

### 26.8 Checklist â€” Part 26 Definition of Done

- [ ] Event schema registry live with versioning and CI validation
- [ ] Event pipeline (collector â†’ bus â†’ warehouse) deployed and monitored
- [ ] dbt models for all Tier 1â€“4 metrics built, tested, and documented
- [ ] Executive, CS, Product, Grant Outcomes, AI Quality dashboards live
- [ ] Org Health Score computed nightly and exposed to CS workflows
- [ ] Scheduled report emails operational with unsubscribe/preferences
- [ ] White-label PDF export functional
- [ ] Insights engine live with numeric-fact guardrails
- [ ] Data retention & PII handling audited against Part 25 policy

---

# Part 31C â€” Administration Console
## Administration Console

### 27.1 Two Consoles, One Codebase

GrantPilot ships two distinct admin surfaces sharing components but strictly separated by permission boundary:

1. **Org Admin Console** â€” customer-facing, scoped to a single organization, available to users with the `org_admin` role.
2. **Internal Super Admin Console** â€” GrantPilot-staff-only, cross-org, requires internal SSO + hardware-key MFA, fully audited.

### 27.2 Org Admin Console â€” Capabilities

- **Team management:** invite/remove members, assign roles (Admin, Editor, Reviewer, Viewer), bulk CSV invite.
- **Seat & plan visibility:** current plan, seats used/available, upgrade CTA (routes to billing, Part 21/22 territory).
- **Workspace settings:** org name/logo/branding for exports, default proposal templates, notification preferences.
- **Integrations:** connect/disconnect SSO (SAML/OIDC), Slack, calendar, CRM/grant-database integrations.
- **Data controls:** export all org data, request deletion (GDPR/CCPA self-service, routes to Part 25 pipeline), configure data retention window within allowed bounds.
- **Compliance settings:** required approval workflow toggle (e.g., "all proposals require Reviewer sign-off before submission").
- **Usage & billing summary:** read-only view of usage against plan limits.

### 27.3 Internal Super Admin Console â€” Capabilities

- **Org lifecycle management:** create org (manual/sales-assisted), suspend org (non-payment, ToS violation), reinstate, hard-delete (with confirmation + cooling-off period + audit trail).
- **Plan overrides:** manual plan/seat/limit adjustments for enterprise deals or support remediation, always logged with reason + approver.
- **Impersonation:** support staff can "view as" a user to debug issues â€” **never silently**: impersonation triggers an in-app banner visible to the impersonated user's org admins in the audit log, session is time-boxed (30 min, renewable), and every action taken while impersonating is tagged and reversible-audited.
- **Feature flags:** per-org and global flag management (LaunchDarkly-style), staged rollout percentages, kill switches for AI features.
- **AI configuration:** model routing rules, per-tier token/cost budgets, prompt template versioning and rollback.
- **System settings:** global rate limits, maintenance mode banner, incident status banner injection.
- **Support tooling:** unified search across orgs/users/proposals (for support tickets), direct link to org's health score and recent activity.
- **Audit log viewer:** searchable, filterable, exportable log of every privileged action taken by any staff member.

### 27.4 RBAC Matrix (excerpt)

| Action | Org Admin | Org Editor | Support (Internal) | Super Admin (Internal) |
|---|---|---|---|---|
| Invite org members | âœ… | âŒ | âŒ | âœ… (with reason) |
| View org data | âœ… (own org) | âœ… (own org) | âœ… (impersonation, time-boxed) | âœ… |
| Edit billing plan | âŒ (view only) | âŒ | âŒ | âœ… (logged) |
| Delete org | âŒ | âŒ | âŒ | âœ… (2-person approval) |
| Toggle feature flag (global) | âŒ | âŒ | âŒ | âœ… |
| Export org data | âœ… | âŒ | âŒ | âœ… |

### 27.5 Admin Action Workflow (privileged change)

```
1. Staff initiates action in Super Admin Console
2. System checks action tier:
     Tier A (low risk: view, search)        â†’ execute immediately, log
     Tier B (medium: plan override, flag)   â†’ execute immediately, log + notify #admin-actions Slack
     Tier C (high risk: delete org, mass
             data export, billing refund)   â†’ require second-approver sign-off before execution
3. Action executed â†’ immutable audit record written (who, what, when, why, before/after state)
4. If Tier C â†’ automated 24h post-action review task created
```

### 27.6 Checklist â€” Part 27 Definition of Done

- [ ] Org Admin Console covers team, workspace, integrations, data, compliance settings
- [ ] Super Admin Console gated behind internal SSO + hardware MFA
- [ ] Impersonation flow implemented with banner, time-box, and audit trail
- [ ] Tiered approval workflow for high-risk actions (2-person rule) implemented
- [ ] Full audit log searchable/exportable, immutable storage
- [ ] Feature flag system supports global + per-org + percentage rollout
- [ ] AI config panel supports model routing, budget limits, prompt versioning
- [ ] All admin actions covered by automated tests including permission-denial paths

---

# Part 32A â€” Cloud Infrastructure
## Cloud Infrastructure

### 28.1 Architecture Overview

GrantPilot runs a multi-tenant, single-region-primary with multi-region DR architecture, containerized and orchestrated for horizontal scale.

```
                                   â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                                   â”‚   Cloudflare (CDN/WAF)  â”‚
                                   â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                               â–¼
                                   â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                                   â”‚   Load Balancer (ALB)   â”‚
                                   â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                     â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                     â–¼                         â–¼                         â–¼
             â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”          â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”          â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
             â”‚  Web App Pod  â”‚          â”‚  API Pod      â”‚          â”‚  AI Worker    â”‚
             â”‚  (Next.js)    â”‚          â”‚  (Node/TS)    â”‚          â”‚  Pod (queue    â”‚
             â”‚  ECS/EKS      â”‚          â”‚  ECS/EKS      â”‚          â”‚  consumers)   â”‚
             â””â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”˜          â””â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”˜          â””â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                    â”‚                           â”‚                          â”‚
                    â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”´â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                  â–¼                          â–¼
                     â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”   â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                     â”‚ PostgreSQL (RDS Multi-AZ)â”‚   â”‚  Redis (ElastiCache)    â”‚
                     â”‚ Primary + Read Replicas   â”‚   â”‚  Cache / Queue / Sessionâ”‚
                     â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜   â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                  â”‚
                                  â–¼
                     â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                     â”‚  Object Storage (S3)     â”‚  Documents, exports, backups
                     â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

### 28.2 Compute

- Containerized services (Docker), orchestrated on **ECS Fargate** (default, low ops burden) with an **EKS** migration path defined for when service count/complexity justifies Kubernetes.
- Separate pools for: web/frontend, core API, AI worker (async job consumers for generation/compliance-checking), and scheduled jobs (cron-style, e.g., nightly analytics rollups).
- Auto-scaling policies per pool based on CPU, memory, and queue depth (AI workers scale on SQS/queue backlog, not CPU).

### 28.3 Storage

- **PostgreSQL (RDS, Multi-AZ):** system of record. Read replicas for analytics/reporting read traffic to isolate from transactional load.
- **Redis:** session store, rate-limit counters, job queue (BullMQ/Sidekiq-equivalent), hot-path caching (grant match results, user permissions).
- **S3:** document uploads, generated proposal exports, audit log archive, backups. Versioning + lifecycle policies (transition to Glacier after 90 days for compliance archives).
- **Vector store (pgvector or managed vector DB):** embeddings for grant-matching semantic search and RAG context retrieval.

### 28.4 Networking & Security Infrastructure

- VPC with public subnets (load balancer only) and private subnets (all compute, all data stores) â€” no direct internet ingress to app/data tiers.
- WAF rules at Cloudflare edge: OWASP core rule set, rate limiting, bot mitigation.
- Security groups follow least-privilege (API pods can reach DB/Redis; web pods cannot reach DB directly).
- Secrets in AWS Secrets Manager / KMS-encrypted, injected at runtime â€” never baked into images or env files in source control.
- All inter-service traffic and data-at-rest encrypted (TLS 1.2+, AES-256).

### 28.5 Reliability & Disaster Recovery

| Dimension | Target |
|---|---|
| Availability SLA (paid tiers) | 99.9% monthly |
| RTO (Recovery Time Objective) | 4 hours |
| RPO (Recovery Point Objective) | 15 minutes |
| DB backups | Automated snapshots every 6h + continuous WAL archiving |
| Cross-region backup replication | Yes, encrypted, separate account |
| DR drill cadence | Quarterly, documented results |

### 28.6 Infrastructure as Code

- 100% of infrastructure defined in **Terraform**, modularized (network, compute, data, DNS, monitoring modules), state stored remotely with locking.
- No manual console changes permitted in staging/production â€” drift detection runs nightly and alerts on divergence.
- PR-based change process: Terraform plan output posted to PR, requires approval before apply.

### 28.7 Cost Management

- Tagged resources by service/environment for cost attribution.
- Budget alerts at 50/80/100% of monthly forecast.
- AI inference cost tracked per-org (feeds Part 26 AI Quality dashboard) to catch runaway usage before it erodes margin.

### 28.8 Checklist â€” Part 28 Definition of Done

- [ ] VPC with public/private subnet isolation deployed
- [ ] Multi-AZ Postgres with read replica(s) live
- [ ] Redis cluster deployed for cache/queue/session
- [ ] S3 buckets configured with versioning, lifecycle, encryption
- [ ] WAF + rate limiting active at edge
- [ ] Secrets Manager integration complete, no plaintext secrets anywhere
- [ ] Terraform covers 100% of infra, remote state + locking configured
- [ ] Automated backups + quarterly DR drill process documented and scheduled
- [ ] Cost tagging and budget alerts configured

---

# Part 32B â€” DevOps
## DevOps

### 29.1 Branching & Release Strategy

- **Trunk-based development:** short-lived feature branches off `main`, merged via PR with required reviews + passing CI.
- Feature flags (Part 27) decouple deploy from release â€” code ships dark, is enabled progressively.
- Semantic versioning for API (`v1`, `v2`) and internal release tags (`YYYY.MM.DD-N`).

### 29.2 CI Pipeline

```
PR opened â”€â”€â–¶ Lint (ESLint/Prettier) â”€â”€â–¶ Type check (tsc) â”€â”€â–¶ Unit tests â”€â”€â–¶ Integration tests
                                                                                    â”‚
                                                                                    â–¼
                                                                     Security scan (SAST, dependency audit)
                                                                                    â”‚
                                                                                    â–¼
                                                                        Build container image
                                                                                    â”‚
                                                                                    â–¼
                                                                  Push to registry (tagged with commit SHA)
                                                                                    â”‚
                                                                                    â–¼
                                                                    Preview environment deployed (ephemeral)
```
- CI must complete in <10 minutes for feedback loop to stay tight; parallelize test suites by domain.
- No merge to `main` without green CI â€” no exceptions, no admin-override merges in normal operation.

### 29.3 CD Pipeline & Environments

| Environment | Purpose | Deploy Trigger | Data |
|---|---|---|---|
| `preview` | Per-PR ephemeral review app | Auto on PR open | Seeded synthetic data |
| `dev` | Shared integration testing | Auto on merge to `main` | Synthetic + anonymized samples |
| `staging` | Pre-prod validation, mirrors prod config | Manual promote from `dev` | Prod-like anonymized snapshot |
| `production` | Live customer traffic | Manual promote + approval gate | Real data |

- **Staging â†’ Production promotion** uses **canary deployment**: new version receives 5% of traffic, auto-monitored for 15 minutes against error-rate/latency thresholds, then progressively ramped to 25% â†’ 50% â†’ 100%, or auto-rolled-back on breach.
- Database migrations are backward-compatible by convention (expand/contract pattern) so old and new app versions can run simultaneously during canary.

### 29.4 Release Management

- Every release generates an auto-drafted changelog from PR titles/labels (feat/fix/chore conventional commits).
- Feature flags default OFF in production; enabled per-org or percentage-rollout after deploy, decoupling risk of code-shipping from risk of feature-exposure.
- Release owner assigned per deploy, responsible for monitoring the canary window and go/no-go call.

### 29.5 Rollback Procedures

```
Trigger: error rate > 2x baseline OR p95 latency > 2x baseline OR manual trigger
   â”‚
   â–¼
1. Auto-halt canary ramp
2. Auto-revert traffic to previous stable version (one command / automatic)
3. Page release owner + on-call (Part 31)
4. If DB migration was involved: run contract-phase rollback script (never destructive rollback of expand-phase)
5. Post-incident: root cause written within 48h (Part 31 postmortem process)
```
- Rollback must be executable in **under 5 minutes** from decision to full traffic reversion â€” this is a tested, timed SLO for the deploy tooling itself, verified quarterly.

### 29.6 Secrets & Config Management

- Environment-specific config via Secrets Manager + parameter store, injected at container start.
- No secrets in `.env` files committed to source control (enforced via pre-commit hook + CI secret-scanning).
- Rotation policy: credentials rotated every 90 days minimum, immediately on suspected compromise.

### 29.7 Checklist â€” Part 29 Definition of Done

- [ ] CI pipeline enforces lint/type-check/test/security-scan on every PR
- [ ] Preview environments auto-deploy per PR
- [ ] Staging mirrors production configuration
- [ ] Canary deployment with auto-rollback thresholds implemented and tested
- [ ] Rollback executable in <5 minutes, verified via drill
- [ ] Feature flag system integrated into deploy workflow
- [ ] Changelog auto-generation live
- [ ] Secrets rotation policy documented and automated where possible

---

# Part 33A â€” Quality Assurance
## Quality Assurance

### 30.1 Testing Philosophy

GrantPilot ships an AI product embedded in a compliance-sensitive workflow (grant proposals with real financial and legal consequences) â€” QA therefore covers both **conventional software correctness** and **AI output quality/safety**, treated as two parallel, equally mandatory tracks.

### 30.2 Testing Pyramid (Conventional)

```
                    â–²
                   / \        E2E / Acceptance (Playwright) â€” critical user journeys, ~5-10%
                  /   \
                 /-----\      Integration tests â€” API contracts, DB, queue workers, ~20-30%
                /       \
               /---------\    Unit tests â€” business logic, utils, components, ~60-70%
              /_____________\
```

| Layer | Tooling | Coverage Target |
|---|---|---|
| Unit | Jest/Vitest + React Testing Library | â‰¥80% on core business logic modules |
| Integration | Supertest / test containers (real Postgres/Redis in CI) | All API endpoints, all queue consumers |
| E2E | Playwright | All critical paths: signupâ†’onboarding, grant matchâ†’draftâ†’submit, billing flows, admin actions |
| Contract | Pact or schema-diff on public API | All external-facing API versions |
| Accessibility | axe-core automated + manual audit | WCAG 2.1 AA on all customer-facing screens |
| Visual regression | Chromatic/Percy | Core UI components and pages |

### 30.3 AI-Specific Testing (the non-negotiable second track)

- **Golden dataset / eval suite:** curated set of real-world-representative grant prompts + expected quality bar (factual accuracy, tone, compliance-language correctness), run against every prompt/model change before deploy.
- **Regression testing on prompts:** any change to a system prompt or model version re-runs the full eval suite; deploy blocked if pass rate drops below threshold (e.g., 95% of golden cases meet quality bar).
- **Hallucination/factual-error detection:** automated checks that generated content doesn't fabricate grant numbers, deadlines, or eligibility criteria not present in source documents (cross-reference against retrieved context).
- **Adversarial/red-team prompts:** test suite specifically probing for prompt injection, PII leakage, jailbreak attempts, and inappropriate content generation.
- **Human-in-the-loop review sampling:** a rotating sample (e.g., 2% of AI-generated proposals) is manually reviewed weekly by an internal domain expert; results tracked as a quality trendline in the AI Quality dashboard (Part 26).
- **Latency/cost regression:** eval suite also asserts p95 generation latency and average token cost stay within budget bands.

### 30.4 Acceptance Testing (UAT)

- Every feature has written **acceptance criteria** (Given/When/Then format) authored before implementation begins (see Part 34).
- Pre-release UAT pass performed by Product + a rotating "customer champion" beta group for major features before general availability.
- No feature graduates from feature-flag-limited rollout to 100% availability without a signed-off UAT checklist.

### 30.5 Performance & Load Testing

- Load testing (k6/Locust) run against staging before major releases and quarterly as a baseline: simulate peak grant-deadline traffic spikes (GrantPilot usage clusters around federal/foundation deadline dates).
- Soak testing (sustained load over 24h+) to catch memory leaks/connection exhaustion.
- AI worker queue load tested to confirm autoscaling responds correctly to burst demand without unbounded latency growth.

### 30.6 Test Data Management

- Synthetic data generators produce realistic-but-fake orgs, users, and grant documents for dev/preview/CI.
- Staging uses anonymized production snapshots (PII scrubbed per Part 25) refreshed monthly.
- No real customer data ever used in local development environments.

### 30.7 QA Gate Workflow

```
Feature branch â”€â”€â–¶ Unit + Integration tests (CI, blocking)
                          â”‚
                          â–¼
                 E2E suite (CI, blocking on critical paths)
                          â”‚
                          â–¼
        [If AI-touching change] â”€â”€â–¶ Eval suite run, quality gate enforced
                          â”‚
                          â–¼
                 Merge â†’ Preview/Dev validation
                          â”‚
                          â–¼
                 Staging â†’ UAT (for major features) â†’ Production
```

### 30.8 Checklist â€” Part 30 Definition of Done

- [ ] Unit/integration/E2E suites running in CI with defined coverage targets met
- [ ] Accessibility automated checks (axe-core) integrated into CI
- [ ] AI golden eval suite built, versioned, and gating deploys
- [ ] Adversarial/red-team prompt suite in place and passing
- [ ] Human review sampling process live with tracked trendline
- [ ] Load/soak testing performed and documented against realistic peak scenarios
- [ ] UAT checklist template used for every major feature before GA
- [ ] Test data pipeline (synthetic + anonymized) operational, zero real PII in dev

---

# Part 33B â€” Monitoring & Operations
## Monitoring & Operations

### 31.1 Observability Stack

```
Application (structured logs, metrics, traces via OpenTelemetry)
        â”‚
        â”œâ”€â”€â–¶ Logs â”€â”€â”€â”€â”€â”€â–¶ Log aggregator (Datadog Logs / CloudWatch) â”€â”€â–¶ Retention + search
        â”œâ”€â”€â–¶ Metrics â”€â”€â”€â–¶ Metrics platform (Datadog/Grafana+Prometheus) â”€â”€â–¶ Dashboards + alerts
        â””â”€â”€â–¶ Traces â”€â”€â”€â”€â–¶ Distributed tracing (Datadog APM/Jaeger) â”€â”€â–¶ Latency root-cause analysis
```

- **Structured logging:** every log line is JSON with `request_id`, `org_id`, `user_id` (when applicable), `severity`, `service`, `timestamp` â€” enabling cross-service request tracing.
- **Correlation IDs** propagate from the edge (Cloudflare) through the API to AI workers and back, so a single user action can be traced end-to-end.
- **Sensitive data scrubbing:** logging middleware strips PII/secrets before lines are written (defense in depth alongside Part 25 controls).

### 31.2 Service Level Objectives (SLOs)

| Service | SLI | SLO | Error Budget (monthly) |
|---|---|---|---|
| Core API | Availability | 99.9% | 43 minutes |
| Core API | p95 latency | <400ms | â€” |
| AI Generation | Success rate (non-timeout, non-error) | 99.5% | â€” |
| AI Generation | p95 latency | <8s for draft generation | â€” |
| Web App | Availability (via synthetic checks) | 99.9% | 43 minutes |

- Error budgets tracked continuously; when a service burns >50% of its monthly budget, feature releases to that service are frozen pending remediation ("error budget policy").

### 31.3 Alerting

| Severity | Definition | Response | Channel |
|---|---|---|---|
| SEV1 | Full outage / data loss risk / security breach | Immediate page, all-hands incident | PagerDuty â†’ phone call |
| SEV2 | Major degradation, subset of users affected | Page on-call within 5 min | PagerDuty â†’ push/SMS |
| SEV3 | Minor degradation, workaround available | Ticket created, next-business-day | Slack #alerts |
| SEV4 | Informational / anomaly worth watching | Logged, reviewed in weekly ops review | Dashboard only |

- Alert rules are tuned to minimize noise (alert fatigue is a reliability risk in itself) â€” every alert must be actionable and tied to a runbook.
- On-call rotation: weekly rotation across backend engineers, with a secondary escalation tier and a documented handoff checklist.

### 31.4 Incident Response Process

```
1. DETECT     â€” automated alert or user/support report
2. TRIAGE     â€” on-call assesses severity within 5 min, opens incident channel (#incident-YYYYMMDD-N)
3. COMMUNICATE â€” status page updated within 10 min for customer-visible SEV1/SEV2
4. MITIGATE   â€” stop the bleeding first (rollback, feature-flag kill, scale-up) before root-causing
5. RESOLVE    â€” confirm metrics back to baseline, close incident channel
6. POSTMORTEM â€” blameless write-up within 48h: timeline, root cause, impact, action items with owners
7. FOLLOW-UP  â€” action items tracked to completion, reviewed in next ops review
```

- **Blameless postmortem culture** is an explicit operating principle â€” the goal is systemic fixes, not individual blame.
- Status page (public, e.g., status.grantpilot.ai) auto-updates for SEV1/SEV2, giving customers self-serve visibility during incidents.

### 31.5 Runbooks

Every recurring operational scenario has a written runbook, versioned alongside code: database failover, AI provider outage/fallback activation, queue backlog drain, certificate renewal, mass re-index of vector store, credential rotation emergency. Runbooks are tested via periodic "game day" exercises.

### 31.6 Checklist â€” Part 31 Definition of Done

- [ ] Structured logging with correlation IDs across all services
- [ ] Metrics + tracing (OpenTelemetry) instrumented for core API and AI workers
- [ ] SLOs defined and tracked with error-budget policy enforced
- [ ] Alert rules configured with severity tiers and routed to on-call
- [ ] On-call rotation and escalation policy documented
- [ ] Public status page live and auto-updating
- [ ] Incident response process documented and rehearsed (at least one game day run)
- [ ] Runbooks written for all known recurring failure scenarios

---

# Part 32C â€” Scaling Strategy
## Scaling Strategy

### 32.1 Scaling Philosophy

GrantPilot's load is **spiky and calendar-driven** â€” usage clusters around known federal/state/foundation grant deadline windows, not smoothly distributed. Scaling strategy is designed around predictable bursts, not just generic growth.

### 32.2 Performance Optimization

- **Frontend:** code-splitting, route-based lazy loading, image optimization, edge caching (Cloudflare) for static assets, React Server Components for data-heavy admin/analytics views to reduce client bundle size.
- **Backend:** N+1 query elimination via dataloader patterns, response caching for expensive read paths (grant database search results cached with short TTL), pagination enforced on all list endpoints.
- **Database:** indexed query audit performed quarterly, slow-query log reviewed weekly, connection pooling (PgBouncer) to handle high concurrency without exhausting Postgres connections.
- **AI pipeline:** prompt/response caching for identical or near-identical inputs (e.g., repeated grant-matching queries), streaming responses to reduce perceived latency, batching of embedding generation jobs.

### 32.3 Capacity Planning

- Traffic forecasting model incorporates known grant cycle calendars (e.g., federal fiscal year-end, common foundation deadlines) to pre-scale infrastructure ahead of predictable spikes rather than reactively.
- Load tests (Part 30) simulate 3â€“5x baseline traffic to validate headroom before each major deadline season.
- Autoscaling policies tuned with faster scale-out than scale-in thresholds to avoid thrashing during bursty demand.

### 32.4 Database Scaling Path

```
Stage 1 (Launch):        Single primary + 1 read replica, vertical scaling as needed
Stage 2 (Growth):        Add read replicas for analytics isolation; introduce Redis caching aggressively
Stage 3 (Scale):         Partition largest tables (e.g., events, documents) by org_id range or hash
Stage 4 (Hyper-scale):   Evaluate sharding by org_id or migration to distributed SQL (e.g., CockroachDB/Citus)
                          â€” only pursued if Stage 3 headroom is exhausted and growth trajectory justifies it
```
- Multi-tenancy model (shared schema with `org_id` row-level isolation, enforced via Postgres Row-Level Security) chosen at launch for operational simplicity; re-evaluated at Stage 4 if a small number of very large enterprise orgs need dedicated isolation (schema-per-tenant or dedicated-instance options for enterprise tier).

### 32.5 Caching Strategy

| Layer | What's Cached | TTL / Invalidation |
|---|---|---|
| CDN (edge) | Static assets, public marketing pages | Long TTL, cache-busted on deploy |
| Redis (app) | Session data, user permissions, grant search results | Short TTL (minutes) or explicit invalidation on write |
| AI response cache | Identical prompt+context hashes | TTL bounded, invalidated on prompt template version change |
| DB query cache | Expensive aggregate queries (dashboards) | Pre-computed via scheduled jobs, refreshed on interval |

### 32.6 AI Cost & Throughput Scaling

- **Model routing:** simple/cheap tasks (classification, short compliance checks) routed to smaller/faster models; complex generation routed to top-tier models â€” optimizing cost without sacrificing quality where it matters.
- **Token budget guardrails:** per-org and per-request token ceilings prevent runaway cost from misuse or bugs.
- **Provider redundancy:** secondary AI provider configured as automatic fallback if primary provider has an outage or rate-limits the account, preserving availability during peak demand.
- **Batch processing:** non-interactive AI workloads (bulk re-scoring, nightly re-embedding) run in off-peak windows via the queue system to smooth demand.

### 32.7 Multi-Region Strategy

- Launch: single primary region with cross-region backup replication (DR only, not active-active).
- Future trigger for active multi-region: sustained international customer base with latency-sensitive usage, or regulatory data-residency requirements (e.g., EU customers requiring in-region data storage) â€” planned as a roadmap item (Part 34), not a launch requirement.

### 32.8 Checklist â€” Part 32 Definition of Done

- [ ] Frontend performance budget defined and enforced (bundle size, Core Web Vitals)
- [ ] Slow-query monitoring and quarterly index review process in place
- [ ] Connection pooling deployed for database access
- [ ] AI response caching implemented with proper invalidation
- [ ] Autoscaling tuned and validated via load test simulating 3â€“5x baseline
- [ ] Model routing and token budget guardrails implemented
- [ ] Secondary AI provider fallback configured and tested
- [ ] Database scaling path documented with clear stage-advancement triggers

---

# Part 33D â€” Launch Readiness
## Launch Readiness

### 33.1 Purpose

Launch readiness is the final gate between "the software works" and "customers can trust it with real grant deadlines and real organizational data." This part is a comprehensive, binary go/no-go checklist â€” every item is either done or not; there is no partial credit for production launch.

### 33.2 Production Readiness Checklist

**Core Functionality**
- [ ] All Part 1â€“20 core product workflows (onboarding, grant matching, drafting, compliance check, submission tracking, collaboration, billing) pass full E2E suite
- [ ] Zero known SEV1/SEV2-class bugs open
- [ ] Mobile-responsive experience verified on core flows

**Security**
- [ ] Penetration test completed by third party, all critical/high findings remediated
- [ ] Dependency vulnerability scan clean (no critical/high unpatched CVEs)
- [ ] Secrets audit confirms zero hardcoded credentials in codebase or images
- [ ] Auth flows (login, SSO, MFA, password reset, session expiry) verified against abuse scenarios
- [ ] RBAC permission matrix tested for every role/action combination
- [ ] Data encryption at rest and in transit verified end-to-end

**Compliance & Legal**
- [ ] Privacy Policy, Terms of Service, DPA (Data Processing Agreement) published and linked in-app
- [ ] GDPR/CCPA data subject request flows (export, delete) tested end-to-end
- [ ] SOC 2 Type I readiness assessment complete (or roadmap committed if Type II is a post-launch goal)
- [ ] Cookie consent / tracking disclosures implemented per applicable jurisdictions

**Infrastructure & Reliability**
- [ ] Production infrastructure provisioned via Terraform, matches staging configuration
- [ ] Backups verified via successful test restore (not just "backup job succeeded")
- [ ] DR drill completed with documented RTO/RPO results meeting targets
- [ ] Monitoring, alerting, and on-call rotation fully operational (Part 31)
- [ ] Status page live

**AI Safety**
- [ ] Golden eval suite passing at required threshold
- [ ] Adversarial/red-team prompt suite passing
- [ ] Human review sampling process active from day one
- [ ] Clear in-product disclosure that content is AI-generated and requires human review before submission

**Billing & Commercial**
- [ ] Payment processing tested in production mode with real card networks (small live transaction test)
- [ ] Plan upgrade/downgrade/cancellation flows tested
- [ ] Invoicing and tax calculation verified for launch jurisdictions
- [ ] Dunning/failed-payment flow tested

**Customer Readiness**
- [ ] Onboarding flow tested with real beta customers, feedback incorporated
- [ ] Help center / documentation published for core workflows
- [ ] Support channel (email/chat) staffed and SLA defined
- [ ] In-app guided tour / empty states polished for first-run experience

**Operational Readiness**
- [ ] Launch runbook written and reviewed by all involved teams
- [ ] Rollback plan tested (Part 29)
- [ ] Communication plan for launch day (internal Slack channel, external announcement copy ready)

### 33.3 Go/No-Go Decision Workflow

```
T-7 days:  Full checklist review meeting â€” flag any red items, assign owners, set deadlines
T-3 days:  Second pass â€” confirm all red items resolved or explicitly accepted as post-launch risk
             (accepted risks require sign-off from Eng lead + Product lead + Founder)
T-1 day:   Final go/no-go call â€” infra freeze begins, only critical-path fixes allowed
T-0:       Launch executed per runbook, war-room monitoring active for first 24-48h
T+1 day:   Post-launch review â€” metrics check, incident review, adjust monitoring thresholds if noisy
T+7 days:  Launch retrospective â€” what worked, what didn't, feed into roadmap (Part 34)
```

### 33.4 Launch Day Runbook (abbreviated)

1. Confirm all engineers/on-call available and reachable for launch window.
2. Freeze non-critical deploys 24h before launch.
3. Execute deploy via standard canary pipeline (Part 29) â€” no shortcuts even on launch day.
4. War-room (dedicated Slack channel + optional call) monitors dashboards (Part 26/31) continuously for first 4 hours, then at increasing intervals through 48 hours.
5. Support team briefed on known limitations and common early-user questions.
6. Announcement goes out only after infrastructure is confirmed stable for a minimum soak period (e.g., 2 hours clean).

### 33.5 Checklist â€” Part 33 Definition of Done

- [ ] Every item in Section 33.2 checked off or explicitly risk-accepted with named sign-off
- [ ] Go/no-go meeting held with documented decision
- [ ] Launch day runbook rehearsed (dry run in staging at minimum)
- [ ] Post-launch monitoring plan staffed and scheduled
- [ ] Launch retrospective scheduled for T+7 days

---

# Part 34 â€” Final Engineering Blueprint, Definition of Done & Roadmap
## Final Implementation Blueprint

### 34.1 Purpose of This Part

This is the closing part of the GrantPilot Production Master Blueprint. It translates Parts 1â€“33 into an actionable build plan: what order to build things in, how to use AI coding tools (Claude and equivalents) effectively and safely to build them, how to know when something is truly "done," how to accept the finished product, and where the product goes after launch. **After this part, the blueprint is complete â€” all subsequent work is execution: Build â†’ Test â†’ Deploy â†’ Launch â†’ Operate.**

### 34.2 Phased Build Order

Building GrantPilot in the order the blueprint was written is intentional â€” later parts depend on earlier foundations. Recommended phased execution:

```
PHASE 0 â€” Foundations (Parts 1â€“5: Vision, Personas, IA, Core Data Model, Auth)
    â†’ Nothing else can be built correctly without a stable data model and auth system.

PHASE 1 â€” Core Workflows (Parts 6â€“14: Grant Matching, Drafting, AI Generation Engine,
           Compliance Engine, Collaboration, Document Management, Submission Tracking)
    â†’ This is the product's core value proposition. Build and validate with real users
      before investing heavily in peripheral systems.

PHASE 2 â€” Commercial Layer (Parts 15â€“22: Pricing, Billing, Subscriptions, Notifications,
           Integrations, Mobile/Responsive, Onboarding, Support)
    â†’ Makes the product sellable and retainable.

PHASE 3 â€” Trust Layer (Parts 23â€“25: Security, Compliance/Privacy, Data Governance)
    â†’ Non-negotiable before any real customer data touches the system. Security is
      threaded through every phase above, but Phase 3 is where it is formally verified.

PHASE 4 â€” Intelligence & Control Layer (Parts 26â€“27: Analytics/BI, Administration Console)
    â†’ Requires real usage data from Phases 1-2 to be meaningful; requires the org/user
      model from Phase 0 to be complete.

PHASE 5 â€” Operational Layer (Parts 28â€“32: Cloud Infra, DevOps, QA, Monitoring, Scaling)
    â†’ Threaded throughout but hardened and formalized before launch â€” this is where
      "works on my machine" becomes "works reliably for paying customers."

PHASE 6 â€” Launch (Part 33: Launch Readiness)
    â†’ Gate. Nothing ships to real customers until this phase's checklist is 100% green.

PHASE 7 â€” Operate & Iterate (Part 34.6: Future Roadmap, ongoing)
    â†’ The blueprint ends; the product's life begins.
```

**Critical-path rule:** a phase does not "finish" and get abandoned â€” each phase's checklist items remain living requirements, re-verified at every subsequent major release (e.g., security review doesn't happen once; it happens every release cycle, per Part 23/30).

### 34.3 Claude / AI Coding Implementation Guidance

GrantPilot is intended to be substantially built with AI coding agents (Claude Code, Cursor, or equivalent). This blueprint itself is written to be an effective input to those tools. Guidance for implementation:

**Feeding the blueprint to an AI coding agent**
- Do not paste all 34 parts into one context window and ask for "the whole app." Work phase-by-phase (Section 34.2), feeding only the relevant parts plus the current codebase state.
- Within a phase, break work into vertical slices (one workflow end-to-end: DB â†’ API â†’ UI â†’ test) rather than horizontal slices (all DB tables, then all APIs, then all UI) â€” this keeps each AI-assisted session reviewable and shippable.
- Always give the agent the **acceptance criteria** (Section 34.4) for the specific slice being built, not just the narrative description â€” concrete, testable criteria produce dramatically better AI output than prose alone.

**Task decomposition pattern for prompting**
```
1. State the goal (one user-facing outcome)
2. Reference the relevant blueprint part(s) and any existing schema/API contracts
3. Provide acceptance criteria (Given/When/Then)
4. Specify constraints (tech stack already in use, patterns already established, security
   requirements from Part 23)
5. Request: implementation + tests in the same pass (never generate code without asking
   for accompanying tests in the same request)
6. Review: read the diff, run tests locally/CI, verify against acceptance criteria
      before merging â€” never merge AI-generated code the author hasn't personally reviewed
```

**Guardrails specific to AI-assisted development of GrantPilot**
- Any code touching authentication, permissions, billing, or data deletion requires **human line-by-line review** regardless of how "obviously correct" the AI output looks â€” these are the highest-blast-radius categories in the product.
- AI-generated database migrations are never auto-applied to staging/production â€” always reviewed for the expand/contract pattern (Part 29) and reversibility.
- When asking an AI agent to write prompts/system-prompts for GrantPilot's own AI features (the "AI building AI" case), the golden eval suite (Part 30) is run against every generated prompt change before it's considered complete â€” the agent's own claim of correctness is not sufficient evidence.
- Keep a running architecture decision record (ADR) â€” when an AI agent proposes a non-trivial architectural choice, capture the reasoning in a short ADR file so future sessions (AI or human) have that context instead of re-deriving or contradicting it.
- Treat AI coding agents as a fast, capable junior-to-senior engineer, not an oracle: they should propose, the team (or a senior human reviewer) disposes.

### 34.4 Definition of Done (Global Checklist)

Every feature, regardless of size, is only "done" when **all** of the following are true:

- [ ] Functionality matches written acceptance criteria (Given/When/Then) with no open ambiguity
- [ ] Unit + integration tests written and passing (Part 30 coverage targets met for touched code)
- [ ] E2E test added/updated if the change affects a critical user path
- [ ] Security review completed for anything touching auth, permissions, PII, billing, or AI prompt/data handling (Part 23)
- [ ] Accessibility check passed for any UI change (Part 30)
- [ ] Analytics events instrumented per Part 26 schema for any new trackable action
- [ ] Documentation updated (user-facing help docs and/or internal runbooks, as applicable)
- [ ] Feature flag wired in if the change is customer-visible and non-trivial (Part 27/29)
- [ ] Deployed to staging and manually verified before production promotion
- [ ] No new SEV1/SEV2-class regressions introduced (verified via monitoring post-deploy)
- [ ] Code reviewed and approved by at least one human engineer (AI-authored code included)

### 34.5 Acceptance Criteria â€” Organization-Wide Standard

All feature acceptance criteria across GrantPilot follow the **Given/When/Then** format, with an explicit non-functional criteria section:

```
GIVEN <initial context/state>
WHEN <action taken by user or system>
THEN <expected observable outcome>

Non-Functional Criteria (attached to every feature):
- Performance: <specific latency/throughput bound, if applicable>
- Security: <specific check, e.g., "action is denied for users outside org">
- Accessibility: <WCAG conformance confirmed>
- Observability: <specific event(s) logged/tracked>
- Reliability: <behavior under failure, e.g., "AI timeout falls back gracefully with retry option">
```

**Example (grant matching):**
```
GIVEN an org has completed onboarding with at least one profile/eligibility document uploaded
WHEN the org runs a grant match search
THEN the system returns a ranked list of eligible grants within 3 seconds, each with a
     match-confidence score and the specific eligibility criteria that produced the match

Non-Functional:
- Performance: p95 search latency < 3s
- Security: results scoped strictly to requesting org_id, verified via RLS test
- Accessibility: results list fully keyboard-navigable and screen-reader labeled
- Observability: `grant_match_search_executed` event logged with result count and latency
- Reliability: if vector search backend is unavailable, fall back to keyword search with
  a visible degraded-mode notice rather than a hard failure
```

### 34.6 Future Roadmap (Post-Launch)

**v1.1 (0â€“3 months post-launch)**
- Expand grant database coverage (additional funder categories, international foundations)
- Deepen compliance engine with jurisdiction-specific rule packs
- Introduce team-based proposal collaboration presence (live co-editing indicators)
- SOC 2 Type II audit process kicked off

**v1.2â€“v1.5 (3â€“9 months)**
- CRM and grant-database third-party integrations expansion (based on customer demand data from Part 26)
- Advanced AI: outcome-prediction modeling (probability of award based on historical org + grant features)
- Enterprise tier: dedicated-tenant data isolation option, custom SSO/SCIM provisioning
- Native mobile app (if usage data supports investment beyond responsive web)

**v2.0 (9â€“18 months)**
- Multi-region active deployment (data residency for international customers), per Part 32 trigger criteria
- Grant lifecycle automation: post-award reporting and compliance tracking (extending value beyond "win the grant" into "manage the grant")
- Marketplace/ecosystem: certified grant-writing consultants or reviewers accessible in-platform
- Distributed database evaluation (Part 32 Stage 4) if growth trajectory demands it

**Ongoing, every cycle regardless of version**
- Quarterly security review and penetration test (Part 23/33)
- Quarterly DR drill (Part 28)
- Continuous AI eval suite expansion as new failure modes are discovered in production (Part 30)
- Roadmap re-prioritization driven by Org Health Score trends and Grant Outcome metrics (Part 26) â€” the product's own analytics are the primary steering input for what gets built next.

### 34.7 Closing Statement

The GrantPilot Production Master Blueprint (Parts 1â€“34) is now complete. It has defined the product's purpose, its users, its data, its core workflows, its AI systems, its commercial mechanics, its security and compliance posture, its operational infrastructure, and the process by which it is built, verified, and launched. From this point forward, the blueprint is not amended in the abstract â€” it is **executed**. Every subsequent action taken on GrantPilot is one of exactly five things:

**Build â†’ Test â†’ Deploy â†’ Launch â†’ Operate.**

### 34.8 Checklist â€” Part 34 Definition of Done

- [ ] Phased build order agreed upon and reflected in project management tooling (epics/milestones)
- [ ] AI coding agent workflow guidance distributed to all engineers using AI-assisted development
- [ ] Global Definition of Done checklist adopted as a required PR template section
- [ ] Given/When/Then acceptance criteria standard adopted for all new feature specs
- [ ] Future roadmap reviewed and prioritized with stakeholders
- [ ] Blueprint archived as the canonical v1.0 reference; change process for future amendments defined (versioned, not silently edited)

# End of Part 34

# END OF GRANTPILOT MASTER BLUEPRINT — COMPLETE PRODUCTION EDITION (PARTS 1-34)
