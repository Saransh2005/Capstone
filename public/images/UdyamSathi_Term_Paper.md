# UdyamSathi: A Deterministic Rule-Engine and Source-Grounded RAG Framework for Equitable Government Scheme Discovery and Application Readiness

**Authors:** *(Add Author Name(s), Department, Institution, & Email)*  
**Project Identifier:** Smart India Hackathon 2026 — Problem Statement `SIH26092`  
**Keywords:** *Deterministic Rule Engine, Three-Valued Logic, Source-Grounded RAG, MSME Financial Inclusion, MERN Stack, MongoDB Atlas, DPDP Act 2023 Compliance, Zero-PII Telemetry*

---

## Abstract

Micro, Small, and Medium Enterprises (MSMEs) led by Scheduled Caste (SC), Scheduled Tribe (ST), Other Backward Classes (OBC), Women, Minorities, Persons with Disabilities (Divyangjan), and traditional rural artisans represent a foundational pillar of grassroots employment in India. Despite extensive public capital subsidies, collateral-free credit guarantees, and skill toolkits offered by Central Ministries and State Governments, marginalized founders experience high application friction and bank rejection rates due to fragmented circular distribution, opaque multi-clause eligibility thresholds, incomplete documentation, and the hallucination risks of unconstrained generative AI chatbots.

This paper presents **UdyamSathi**, a full-stack MERN (`MongoDB`, `Express`, `React`, `Node.js`) web platform engineered under problem statement `SIH26092` to separate **deterministic policy evaluation** from **natural-language explanation**. At its core, UdyamSathi implements a three-valued deterministic rule engine (`matched`, `unmatched`, `unknown`) featuring honest uncertainty propagation so omitted applicant attributes never trigger erroneous disqualifications. Complementing the rule engine, a source-grounded bilingual (English/Hindi) Retrieval-Augmented Generation (RAG) assistant constrains responses strictly to curated official guideline text with direct portal citations and hard refusal guardrails against loan-approval guarantees. The platform further integrates a live "What-If" scenario simulator, a regional state selector (`All India`, `Uttar Pradesh`, `Punjab`), a multi-sheet Excel (`.xlsx`) administrative ETL pipeline via SheetJS, interactive `Leaflet` geospatial partner mapping across 18 verified facilitation offices, printable non-PII readiness reports, and HMAC-SHA256 authenticated MongoDB Atlas persistence compliant with India's Digital Personal Data Protection (DPDP) Act, 2023. End-to-end verification confirms deterministic evaluation across all 22 curated schemes with sub-second MongoDB persistence, 401 enforcement on unauthenticated mutations, and zero Personally Identifiable Information (PII) retention.

---

## 1. Introduction

Access to formal credit, margin-money subsidies, and capacity-building grants is a primary determinant of survival and formalization for first-generation micro-entrepreneurs. In India, flagship Central Government programs such as *Stand-Up India*, *Pradhan Mantri MUDRA Yojana (PMMY)*, *Prime Minister's Employment Generation Programme (PMEGP)*, *PM Vishwakarma*, *Credit Guarantee Fund Trust for Micro and Small Enterprises (CGTMSE)*, and state-level initiatives such as Uttar Pradesh's *One District One Product (ODOP)* and Punjab's *Industrial and Business Development Policy (IBDP)* collectively provide credit ceilings up to ₹5 Crore, collateral exemptions, and capital subsidies ranging up to 35% (or higher in state special-category tiers).

However, prospective applicants from underserved communities routinely confront four systemic barriers:

1. **Fragmented Institutional Information:** Eligibility rules, project-cost waivers, and collateral exemptions are dispersed across separate ministry PDFs, Reserve Bank of India (RBI) circulars, and state directorate portals.
2. **Opaque Multi-Condition Clauses:** Qualifying for a scheme often depends on compound demographic and operational conditions (e.g., $\ge 51\%$ equity ownership by an SC/ST or Woman promoter for greenfield units under *Stand-Up India*, or educational waivers tied to sector project-cost caps under *PMEGP*).
3. **Pre-Application Documentation Gaps:** Applicants frequently visit bank branches without Udyam registration, caste/income certificates, or project reports, leading to avoidable rejections.
4. **Unreliability of Unconstrained LLMs:** General-purpose conversational AI models cannot be entrusted with legal/financial eligibility adjudication because probabilistic token generation risks fabricating subsidy percentages, hallucinating scheme rules, or offering unauthorized assurances of loan sanction.

**UdyamSathi** resolves these challenges through an explicit architectural separation of concerns: **deterministic code evaluates eligibility**, while **source-grounded retrieval explains rules** and prepares applicants before institutional submission.

---

## 2. Problem Analysis & Design Objectives

An effective public-interest financial inclusion portal must satisfy five non-negotiable engineering requirements:

| Requirement | Failure Mode in Conventional Portals | UdyamSathi Architectural Guarantee |
| :--- | :--- | :--- |
| **Determinism & Auditability** | Black-box AI recommendations cannot cite which rule passed or failed. | Every rule maps 1-to-1 to a human-readable clause (`ruleDescription`) and verbatim policy excerpt (`guidelineQuote`). |
| **Honest Uncertainty** | Multi-step forms force guesses or reject users when optional fields are left blank. | Omitted/skipped inputs evaluate to `unknown` (`partially_matched`) rather than `unmatched`. |
| **Zero-Hallucination Guidance** | Generic chatbots invent scheme terms or promise bank loan approvals. | Pre-retrieval refusal guardrails block approval guarantees; responses are retrieved strictly from curated database records. |
| **Data Minimization (DPDP Act 2023)** | Collection of Aadhaar, PAN, phone numbers, or bank details creates severe breach liability. | Zero Aadhaar/PAN/bank numbers collected; user profiles stay ephemeral in React memory, while MongoDB logs strictly anonymized counters. |
| **Maintainability Without Redeployment** | Hardcoded scheme tables quickly become stale (>90 days) as policy limits change. | Role-protected Admin Console with live rule editing, 90-day staleness alerts, and Excel (`.xlsx`) bulk synchronization. |

---

## 3. System Architecture

UdyamSathi follows a three-tier MERN architecture engineered for resilient dual-mode operation: **MongoDB Atlas Cloud (`udyamsathi`)** serves as the persistent primary database, while an automated in-memory seed layer guarantees zero downtime if external database connectivity is interrupted.

```mermaid
flowchart TB
    subgraph Client["Presentation Tier (React 18 + Vite 5 + Tailwind CSS + Framer Motion)"]
        Nav["Global Navbar (SlideTabs + State Switcher: All India / UP / Punjab)"]
        Wizard["4-Stage Vertical Eligibility Wizard (ProfileForm)"]
        Dash["Results Dashboard + Live What-If Simulator"]
        Tools["Readiness Checklist + PDF Print Dossier + Comparison Modal"]
        Map["Partner Locator (Leaflet + OpenStreetMap)"]
        AI["Grounded Bilingual Scheme AI Drawer (EN / HI)"]
        Admin["Admin Console + SheetJS (.xlsx) Bulk ETL"]
    end

    subgraph API["Application Tier (Node.js + Express 5 on Port 5001)"]
        Sec["Security Middleware (Headers, CORS, Rate Limiter, HMAC Bearer Auth)"]
        EvalR["POST /api/evaluate"]
        SchemeR["CRUD + /bulk /api/schemes"]
        PartnerR["GET + /bulk /api/partners"]
        AuthR["POST /api/auth/login & /verify"]
        RagR["POST /api/assistant/chat"]
        AuditR["GET /api/audit & /reset-seed"]
    end

    subgraph Data["Data Tier (MongoDB Atlas + In-Memory Seed Fallback)"]
        Col1[("schemes (22 docs)")]
        Col2[("partners (18 docs)")]
        Col3[("auditlogs (Immutable Trail)")]
        Col4[("evaluationtelemetries (Zero-PII Stats)")]
    end

    Nav --> Wizard
    Wizard --> Dash
    Dash --> Tools
    Admin -->|"Bearer Token + .xlsx JSON"| Sec
    Dash -->|"Profile Payload"| Sec
    AI -->|"Query + Context"| Sec
    Map -->|"State/District/Pincode Query"| Sec

    Sec --> EvalR
    Sec --> SchemeR
    Sec --> PartnerR
    Sec --> AuthR
    Sec --> RagR
    Sec --> AuditR

    EvalR --> Col1
    EvalR --> Col4
    SchemeR --> Col1
    SchemeR --> Col3
    PartnerR --> Col2
    PartnerR --> Col3
    AuthR --> Col3
    RagR --> Col1
    AuditR --> Col3
    AuditR --> Col4
```

### 3.1 Technology Stack Summary
- **Frontend:** React `18.3.1`, Vite `5.4.10`, Tailwind CSS `3.4.14`, Framer Motion `14.14.0`, React Router DOM `7.18.7`, Leaflet `1.9.4`, Lucide React `1.16.0`, SheetJS (`xlsx` `0.18.5`).
- **Backend:** Node.js (ES Modules), Express `5.3.0`, Mongoose `9.13.1`, `cors` `2.8.6`, `dotenv` `18.0.10`, Node native `crypto` module.
- **Database:** MongoDB Atlas Cloud Cluster (`capstone.nuz72yd.mongodb.net`, database `udyamsathi`) with idempotent `$setOnInsert` startup synchronization ([server/services/seeder.js](file:///Users/saranshsingh8888icloud.com/Desktop/clustering/capstone/server/services/seeder.js)).

---

## 4. Core Methodology & Algorithms

### 4.1 Three-Valued Deterministic Rule Engine
Let $P$ denote the applicant's non-PII profile dictionary and $S$ denote a government scheme defined by a rule list $R_S = [r_1, r_2, \dots, r_k]$. Each rule $r_i = (\text{field}, \text{op}, \text{val}, \text{desc}, \text{quote})$ is evaluated deterministically by `evaluateCondition(r_i, P)` inside [server/services/ruleEngine.js](file:///Users/saranshsingh8888icloud.com/Desktop/clustering/capstone/server/services/ruleEngine.js):

1. **Uncertainty Gate:** If $P[\text{field}] \in \{\text{undefined}, \text{null}, \text{""}\}$, evaluation immediately yields `unknown` with an explicit reason stating that the attribute was skipped or omitted.
2. **Standard Operators:**
   - `equals`: Exact equality check ($P[f] = v$).
   - `in` / `not_in`: Case-insensitive set membership against allowed or restricted demographic/sector lists.
   - `gte` / `lte` / `between`: Numeric threshold checks for age ceilings, annual household income caps (e.g., $\le ₹3{,}00{,}000$ for NSFDC/NBCFDC/NMDFC), and loan brackets.
3. **Composite Domain Operators:**
   - `custom_sc_st_or_women`: Evaluates *Stand-Up India* joint promoter/51%-stake eligibility across `social_category` ($\in \{\text{SC}, \text{ST}\}$) and `gender` ($\in \{\text{female}, \text{woman}\}$).
   - `custom_pmegp_education`: Implements the conditional RBI/KVIC educational threshold — waiving the 8th-standard pass requirement if enterprise `project_cost` falls below ₹10 Lakhs (Manufacturing) or ₹5 Lakhs (Services).

```mermaid
flowchart LR
    Input["Applicant Profile P + Scheme Rule r"] --> Missing{"Is field missing or skipped?"}
    Missing -- Yes --> Unk["Status: unknown (Never Guessed)"]
    Missing -- No --> Op["Evaluate Operator (equals, in, not_in, gte, lte, between, custom)"]
    Op -- Satisfied --> Mat["Status: matched (+30 pts)"]
    Op -- Violated --> Unm["Status: unmatched (-20 pts)"]

    Mat --> Agg{"Aggregate Scheme Conditions"}
    Unk --> Agg
    Unm --> Agg

    Agg --> CheckUnm{"Any unmatched rules?"}
    CheckUnm -- Yes --> NotElig["Not Eligible (Priority 3)"]
    CheckUnm -- No --> CheckUnk{"Any unknown rules?"}
    CheckUnk -- Yes --> Partial["Partially Matched (Priority 2)"]
    CheckUnk -- No --> Elig["Likely Eligible (Priority 1)"]
```

#### Formal Classification and Deterministic Ranking Score
Given the partitioned rule sets for scheme $S$ — matched ($M$), unknown ($K$), and unmatched ($U$) — overall status is determined strictly as:

$$\text{Status}(P, S) =
\begin{cases}
\texttt{not\_eligible} & \text{if } |U| > 0 \\
\texttt{partially\_matched} & \text{if } |U| = 0 \land |K| > 0 \\
\texttt{likely\_eligible} & \text{if } |U| = 0 \land |K| = 0
\end{cases}$$

Schemes are ordered by status priority (`likely_eligible = 1`, `partially_matched = 2`, `not_eligible = 3`), and ranked within each tier via a deterministic weighted score:

$$\text{MatchScore}(P, S) = 30|M| + 5|K| - 20|U| + \mathbb{I}(P_{\text{support}} = S_{\text{benefit\_type}}) \cdot 15 + \mathbb{I}(P_{\text{cat}} \in S_{\text{target}}) \cdot 10$$

Because `evaluateScheme` is pure and deterministic, identical inputs guarantee reproducible ranking across both the Node backend (`POST /api/evaluate`) and the React client (`evaluateAllSchemes`) during offline operation.

### 4.2 Source-Grounded Bilingual RAG Pipeline
Implemented in [server/services/assistantRAG.js](file:///Users/saranshsingh8888icloud.com/Desktop/clustering/capstone/server/services/assistantRAG.js), the conversational assistant enforces five safety and grounding controls:

1. **Language Auto-Detection:** Queries containing Devanagari Unicode (`[\u0900-\u097F]`) or flagged with `language === "hi"` automatically switch synthesis to Hindi (`हिंदी`), supporting both languages seamlessly.
2. **Pre-Retrieval Policy Refusal:** Phrases attempting to solicit approval guarantees (*"guarantee approval"*, *"approve my loan"*, *"guaranteed subsidy"*, *"paisa pakka milega"*, *"pass hoga ki nahi"*) trigger an immediate statutory guardrail response clarifying that final loan sanction authority rests exclusively with the competent bank and government department.
3. **Weighted Knowledge Retrieval (`searchVerifiedKnowledge`):** Tokenizes query keywords ($|w| > 2$) and computes relevance scores across curated scheme fields:
   - Exact Scheme Name hit: $+20$
   - Target Group match: $+10$
   - Benefits Summary / Agency match: $+5$
   - Per-keyword token hits: $+5$ (Scheme Name), $+3$ (Target Group), $+2$ (Benefits Summary or Rule Descriptions).
4. **Grounded Citation Binding:** Every answer appends official reference portals (`myscheme.gov.in`, `standupmitra.in`, `cgtmse.in`, `mudra.org.in`, etc.) alongside verification dates.

---

## 5. Database Schema & Persistence Architecture

To meet production reliability and auditability standards, persistence is structured across **four MongoDB collections** backed by Mongoose schemas with compound indexes and `toJSON` transforms that strip internal `_id` and `__v` metadata:

| Collection | Schema File | Key Attributes & Constraints | Production Indexes |
| :--- | :--- | :--- | :--- |
| **`schemes`** | [Scheme.js](file:///Users/saranshsingh8888icloud.com/Desktop/clustering/capstone/server/models/Scheme.js) | `id` (unique string), `name`, `name_hi`, `agency`, `benefit_type` (`loan \| subsidy \| training \| guarantee \| market`), `applicableStates`, `max_amount`, `collateral_required`, embedded `rules[]`, `required_documents[]`, `last_verified_date`, `is_published` | `{ is_published: 1, benefit_type: 1 }`, `{ applicableStates: 1 }`, Text Index on `(name, agency, target_group)` |
| **`partners`** | [Partner.js](file:///Users/saranshsingh8888icloud.com/Desktop/clustering/capstone/server/models/Partner.js) | `id` (unique string), `name`, `type`, `state`, `district`, `pincode`, `address`, `lat`, `lng`, `phone`, `email`, `website`, `schemes_handled[]` | `{ state: 1, district: 1, type: 1 }`, `{ schemes_handled: 1 }` |
| **`auditlogs`** | [AuditLog.js](file:///Users/saranshsingh8888icloud.com/Desktop/clustering/capstone/server/models/AuditLog.js) | `action` (`DATABASE_SEED \| SCHEME_UPSERT \| SCHEME_DELETE \| SCHEME_BULK_IMPORT \| PARTNER_UPSERT \| PARTNER_BULK_IMPORT \| ADMIN_LOGIN`), `actor`, `entityType`, `entityId`, `count`, `summary`, `storageMode` | `{ createdAt: -1 }` |
| **`evaluationtelemetries`** | [EvaluationTelemetry.js](file:///Users/saranshsingh8888icloud.com/Desktop/clustering/capstone/server/models/EvaluationTelemetry.js) | `state`, `sector`, `social_category`, `business_stage`, `eligibleCount`, `partialCount`, `totalEvaluated` (zero PII stored) | `{ createdAt: -1 }`, `{ state: 1 }` |

### Idempotent Synchronization Strategy
On server startup ([seeder.js](file:///Users/saranshsingh8888icloud.com/Desktop/clustering/capstone/server/services/seeder.js)), the database connects to MongoDB Atlas and executes a `bulkWrite` using `$setOnInsert` for all 22 curated schemes and 18 partner centers. This guarantees missing official schemes are always populated while **never overwriting administrative modifications** already saved in the cloud database. Explicit catalog restoration (`POST /api/audit/reset-seed` or `npm run seed:reset`) uses `$set` when an administrator resets defaults.

---

## 6. Security, Privacy & Governance Engineering

### 6.1 API Hardening & Authentication ([security.js](file:///Users/saranshsingh8888icloud.com/Desktop/clustering/capstone/server/middleware/security.js))
- **Stateless HMAC-SHA256 Bearer Tokens:** Admin login (`POST /api/auth/login`) validates the configured passcode (`ADMIN_PASSCODE`) and issues an 8-hour Base64URL-encoded payload signed with `ADMIN_TOKEN_SECRET`. Route guard `requireAdmin` verifies token integrity using constant-time comparison (`crypto.timingSafeEqual`) to prevent timing side-channel attacks.
- **Transport & Header Hardening:** Express disables `x-powered-by` and injects `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy`.
- **Rate Limiting & Payload Bounds:** Global sliding-window throttling limits `/api` traffic (`300 requests / 60s`), tightens brute-force protection on `/api/auth/login` (`25 requests / 5 min`), enforces strict `CORS_ORIGIN` validation, and caps JSON payloads at `5 MB`.

| Route Group | Auth Requirement | Primary Responsibility |
| :--- | :--- | :--- |
| `GET /api/health` | Public | Live MongoDB connectivity check, `schemeCount`, `partnerCount`, `dpdpCompliant` |
| `POST /api/auth/login`, `GET /api/auth/verify` | Public / Token | Issues and validates 8-hour HMAC Admin Bearer sessions |
| `GET /api/schemes`, `GET /api/schemes/:id` | Public | Serves curated scheme catalog from MongoDB or in-memory store |
| `POST`, `PUT`, `DELETE /api/schemes*` & `/bulk` | `requireAdmin` | Mutates scheme rules, publishes/unpublishes, bulk imports Excel rows, logs `AuditLog` |
| `GET /api/partners` | Public | Queries facilitation offices filtered by `state`, `district`, `type`, and `scheme` |
| `POST /api/partners*` & `/bulk` | `requireAdmin` | Single/bulk Excel upsert for partner institutions with `AuditLog` tracking |
| `POST /api/evaluate` | Public | Runs deterministic rule engine and persists anonymous `EvaluationTelemetry` |
| `POST /api/assistant/chat` | Public | Synthesizes source-grounded bilingual AI explanation with official citations |
| `GET /api/audit`, `POST /api/audit/reset-seed` | `requireAdmin` | Retrieves MongoDB audit trail, telemetry metrics, or executes catalog reset |

### 6.2 Regulatory Alignment: DPDP Act 2023 & UN SDGs
- **DPDP Data Minimization:** UdyamSathi strictly prohibits collection of Aadhaar numbers, PAN cards, bank account numbers, mobile numbers, or home addresses. Profile variables reside in browser React memory during evaluation.
- **90-Day Staleness Governance:** Schemes whose `last_verified_date` exceeds 90 days automatically trigger stale audit warnings in `/admin`, prompting officer re-verification.
- **UN Sustainable Development Goals:** Directly advances **SDG 1 (No Poverty)** via micro-subsidy discovery, **SDG 8 (Decent Work & Economic Growth)** via Udyam formalization and CGTMSE collateral exemptions, and **SDG 10 (Reduced Inequalities)** through targeted SC/ST, OBC, Women, Minority, and Divyangjan scheme matching.

---

## 7. Implementation & User-Facing Feature Modules

1. **Regional State Selector & Adaptive Home Experience ([App.jsx](file:///Users/saranshsingh8888icloud.com/Desktop/clustering/capstone/src/App.jsx), [Navbar.jsx](file:///Users/saranshsingh8888icloud.com/Desktop/clustering/capstone/src/components/Navbar.jsx)):**  
   Features a Framer Motion spring-animated sliding capsule navigation bar (`layoutId="navbar-sliding-pill"`) and global state switcher supporting **All India** (`bg.mp4`, 14 Common Central Schemes), **Uttar Pradesh** (`noida.mp4`, 4 exclusive UP schemes + ODOP/CM YUVA/VSSY/UPKVIB), and **Punjab** (`punjab.mp4`, 3 exclusive Punjab schemes + IBDP/PSCFC/BACKFINCO), alongside a toggle to merge Central schemes into regional results.
2. **4-Stage Vertical Eligibility Wizard ([ProfileForm.jsx](file:///Users/saranshsingh8888icloud.com/Desktop/clustering/capstone/src/components/ProfileForm.jsx)):**  
   Captures demographic, business stage, sector, geography, income, and status attributes across an animated vertical timeline with single-click demo entrepreneur presets and per-field `Skip` buttons for honest uncertainty testing.
3. **Interactive "What-If" Simulator ([WhatIfSimulator.jsx](file:///Users/saranshsingh8888icloud.com/Desktop/clustering/capstone/src/components/WhatIfSimulator.jsx)):**  
   Lets users toggle **Udyam Registration**, **Annual Household Income** (`₹1.5L`, `₹2.8L`, `₹6.0L`), **Gender**, and **Business Stage** in real time above matched results to observe eligibility transitions immediately.
4. **Multi-Scheme Comparison & Detail Modals ([SchemeComparisonModal.jsx](file:///Users/saranshsingh8888icloud.com/Desktop/clustering/capstone/src/components/SchemeComparisonModal.jsx), [SchemeDetailModal.jsx](file:///Users/saranshsingh8888icloud.com/Desktop/clustering/capstone/src/components/SchemeDetailModal.jsx)):**  
   Supports side-by-side matrix comparison of up to **3 pinned schemes** (ceiling, subsidy rate, collateral exemption, nodal agency, required documents) and clause-level green/red/amber breakdowns.
5. **Application Readiness Checklist & Print PDF Summary ([ReadinessChecklist.jsx](file:///Users/saranshsingh8888icloud.com/Desktop/clustering/capstone/src/components/ReadinessChecklist.jsx), [SummaryPrintView.jsx](file:///Users/saranshsingh8888icloud.com/Desktop/clustering/capstone/src/components/SummaryPrintView.jsx)):**  
   Computes a live `% readiness` score with guidance on *where to obtain* each pending certificate, exporting a clean print-formatted PDF dossier containing non-PII profile metrics and rule evaluations.
6. **Geospatial Partner Locator ([PartnerLocator.jsx](file:///Users/saranshsingh8888icloud.com/Desktop/clustering/capstone/src/components/PartnerLocator.jsx)):**  
   Integrates `Leaflet` and OpenStreetMap markers across **18 verified offices** (`Delhi`: 3, `Uttar Pradesh`: 4, `Punjab`: 4, `Bihar`: 2, `Maharashtra`: 2, `Karnataka`: 2, `Rajasthan`: 1) filterable by state, district, pincode, institution category, and supported scheme.
7. **Administrative Excel ETL Pipeline ([AdminPanel.jsx](file:///Users/saranshsingh8888icloud.com/Desktop/clustering/capstone/src/components/AdminPanel.jsx), [excelService.js](file:///Users/saranshsingh8888icloud.com/Desktop/clustering/capstone/src/services/excelService.js)):**  
   Enables non-technical nodal officers to export the live catalog into multi-sheet `.xlsx` workbooks, modify rules or regional offices offline, and upload `.xlsx`/`.xls`/`.csv` files for idempotent bulk upsert directly into MongoDB Atlas.

---

## 8. Dataset Coverage & Empirical Verification

### 8.1 Curated Knowledge Base Summary
- **Total Curated Schemes:** **22 Verified Schemes**
  - **14 PAN-India Central Schemes:** *Stand-Up India*, *PM Vishwakarma*, *PMEGP*, *PMMY MUDRA*, *CGTMSE*, *PMFME*, *NSFDC Term Loan & Mahila Samriddhi*, *NBCFDC Term Loan & New Swarnima*, *NMDFC Virasat*, *Divyangjan Swavalamban (NDFDC/NHFDC)*, *PM SVANidhi*, *National SC-ST Hub (NSSH)*, *DAY-NRLM SHG Linkage*, *Startup India Seed Fund (SISFS)*.
  - **4 Uttar Pradesh Schemes:** *UP ODOP Margin Money*, *UP CM YUVA*, *UP Vishwakarma Shram Samman (VSSY)*, *UP Mukhyamantri Gramodyog Rojgar (UPKVIB)*.
  - **3 Punjab Schemes:** *Punjab IBDP MSME & SC/Women Incentive*, *PSCFC Concessional Self-Employment Loan & Subsidy*, *Punjab BACKFINCO Self-Employment Loan*.
  - **1 Reference State Model:** *Mukhyamantri Udyami Yojana (`Bihar`)*.
- **Total Verified Facilitation Partners:** **18 geo-coded offices** across 7 Indian states/UTs.

### 8.2 Observed Build & Live Integration Results
Verification against the deployed Vite production bundler and Express + MongoDB Atlas server produced the following observed results:

| Verification Check | Observed Result |
| :--- | :--- |
| **Production Frontend Bundle (`vite build`)** | `2,521` modules transformed cleanly in `3.11s–3.61s` (`exit code 0`, emitting hashed JS/CSS assets under `dist/`). |
| **Cloud Database Connectivity (`GET /api/health`)** | `"status": "online"`, `"mongoConnected": true`, `"mode": "mongodb"`, `"databaseName": "udyamsathi"`, `"schemeCount": 22`, `"partnerCount": 18`, `"dpdpCompliant": true`, `"zeroAadhaar": true`. |
| **Authorization Guard Enforcement** | Unauthenticated `POST /api/schemes` strictly rejected with HTTP **`401 Unauthorized`** (`ADMIN_AUTH_REQUIRED`). |
| **Live Rule Engine Evaluation (`POST /api/evaluate`)** | Test profile (`Punjab`, `SC`, `female`, `age: 27`, `new`, `manufacturing`, `annual_income: 180000`) evaluated all `22` schemes from `"source": "mongodb"` yielding `3` Eligible, `11` Partially Eligible, and `8` Not Eligible. |
| **Audit & Zero-PII Telemetry (`GET /api/audit`)** | Confirmed real cloud persistence in `auditlogs` (`DATABASE_SEED`, `ADMIN_LOGIN`) and anonymous state aggregation inside `evaluationtelemetries`. |

---

## 9. Limitations & Future Scope

1. **Static Curated Knowledge Corpus:** Although Excel bulk upload updates schemes without code changes, policy updates currently rely on human reviewer audits or Excel synchronization rather than automated scraping of *e-Gazette* / *myScheme* APIs.
2. **Vector Embedding Hybridization:** Replacing keyword-weighted retrieval in `assistantRAG.js` with dense vector embeddings plus strict schema-constrained LLM phrasing would improve semantic paraphrase recall while retaining deterministic citation verification.
3. **Consent-Based DigiLocker & Udyam Verification:** Future releases can integrate official Government Open APIs (such as Udyam Assist and DigiLocker) via explicit user-initiated OAuth consent tokens to auto-verify enterprise registration without retaining raw identity documents.

---

## References

1. Ministry of Micro, Small and Medium Enterprises (MoMSME), Government of India, *PM Vishwakarma, PMEGP, CGTMSE & Udyam Registration Guidelines*. Available: `https://msme.gov.in`, `https://udyamregistration.gov.in`.
2. Department of Financial Services, Ministry of Finance, *Stand-Up India Scheme & Pradhan Mantri MUDRA Yojana (PMMY) Operational Circulars*. Available: `https://www.standupmitra.in`, `https://www.mudra.org.in`.
3. Ministry of Electronics and Information Technology (MeitY), Government of India, *The Digital Personal Data Protection (DPDP) Act, 2023*.
4. National e-Governance Division (NeGD), *myScheme Unified Government Scheme Portal*. Available: `https://www.myscheme.gov.in`.
5. Department of MSME & Export Promotion, Government of Uttar Pradesh, *One District One Product (ODOP) & CM YUVA Guidelines*; Department of Industries & Commerce, Government of Punjab, *Industrial & Business Development Policy (IBDP)*.
