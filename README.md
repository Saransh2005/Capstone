# UdyamSathi (उद्यम साथी)
### AI-Powered Government Scheme Matching and Application Readiness Assistant for Marginalized Entrepreneurs
**Smart India Hackathon 2026 | Problem Statement SIH26092**

---

## 📌 Executive Overview
India has numerous central and state schemes designed for marginalized entrepreneurs (SC/ST, OBC, Women, Minorities, Divyangjan, Artisans, and Rural Micro-Entrepreneurs). However, information remains scattered across ministries, eligibility criteria are technical, and applicants struggle with document preparation or identifying the right branch or nodal agency.

**UdyamSathi** is a web-based platform built strictly in accordance with the **SIH26092 Project Report**. It combines a **100% transparent, deterministic rule-based eligibility engine** with a **source-grounded AI explanation assistant (RAG)** to provide accurate scheme discovery, interactive document readiness tracking, and verified partner locators.

---

## 🚀 Key Modules & Features Implemented (Report Mapping)

| Module (Report Ref) | Feature & Implementation Details |
|---|---|
| **1. Guided Profile Form (§4.3, §4.4)** | 4-step wizard with category, gender, age, greenfield/existing, sector, income, state/district, and registrations. Features an **honest uncertainty policy**: skipping any question marks conditions as *Unknown* rather than guessing. Also includes 4 instant demo presets (SC Woman, Artisan, Food Processing, PwD). |
| **2. Deterministic Rule Engine (§7)** | Evaluates conditions live against verified guidelines (`in`, `between`, `gte`, `lte`, composite rules). Categorizes each scheme into **Likely Eligible**, **Partially Matched**, or **Not Eligible** with transparent citations. |
| **3. What-If Simulator (§4.4)** | Real-time parameter tweaking bar: test how obtaining Udyam registration, shifting income, or altering promoter gender instantly flips eligibility in real time. |
| **4. Scheme Comparison (§4.4)** | Side-by-side comparison matrix for 2–3 selected schemes across financial ceiling, subsidies, collateral requirements, mandatory documents, and official URLs. |
| **5. Scheme Detail & Rule Citations (§4.3)** | Complete breakdown showing matched, unmatched, and unknown conditions, exact guideline clauses, and reviewer verification dates. |
| **6. Grounded AI Assistant (RAG) (§8)** | Embedded chat drawer powered by verified scheme text. Cites official guidelines, provides bilingual responses (English & Hindi), and enforces strict guardrails (refuses false promises of loan sanction/approval). |
| **7. Application-Readiness Checklist (§9)** | Interactive document checklist with dynamic % readiness gauge, categorized documents, and actionable instructions on how and where to obtain each missing certificate. |
| **8. Partner Locator with OpenStreetMap (§10)** | Filterable directory of District Industries Centres (DIC), MSME-DFOs, CSC Seva Kendras, and Lead Bank branches with interactive Leaflet map and direct call/directions links. Includes public data limitation notice. |
| **9. Admin & Audit Portal (§10, §17)** | Secured team area with Scheme CRUD, visual rule builder, verification audit logs, automated **>90-day stale data alerts**, and partner CSV import. |
| **10. Downloadable / Printable PDF Summary (§4.6)** | Formatted official print/PDF export containing profile summary (no PII), top matched schemes, checklist status, partner contacts, and statutory disclaimer. |
| **11. Responsible AI & DPDP Act 2023 (§19)** | Zero collection of Aadhaar or bank account numbers; session-only memory; aligned with UN SDGs (SDG 1: No Poverty, SDG 8: Decent Work, SDG 10: Reduced Inequalities). |

---

## 🛠️ Technology Stack

- **Frontend**: React 18, Tailwind CSS, Lucide React icons
- **Build Tool**: Vite 5
- **Mapping**: Leaflet with OpenStreetMap tiles
- **State & Evaluation**: Deterministic in-memory / local-storage evaluation engine
- **RAG & Knowledge Retrieval**: Grounded semantic query matching over verified scheme repository

---

## 💻 Running the Application

The application is running and accessible locally:
```bash
# Start development server
npm run dev

# Or build production bundle
npm run build
```

Open your browser at:
`http://localhost:3000/`

### Demo Credentials for Admin Portal:
- Passcode: `sih2026` or `admin`

