# BHUMI-NET (National Land Governance & Research Innovation Platform)

> **National Digital Platform for Research, Policy Innovation & Evidence-Based Land Governance**  
> *Developed for Smart India Hackathon (SIH) & National Land Governance Innovations*

---

## 🌟 The Core Story

$$\text{Land Data} \longrightarrow \text{AI + GIS Analysis} \longrightarrow \text{Research} \longrightarrow \text{Policy Insights} \longrightarrow \text{Decision-Making}$$

BHUMI-NET solves the fragmentation in India's land administration by bringing together textual land records (Record of Rights / Webland / CARD), high-resolution spatial GIS cadastres (SVAMITVA drone surveys), peer-reviewed research papers (NITI Aayog, MoRD, IITs), satellite remote sensing (Sentinel-2 / Cartosat), and an AI RAG (Retrieval-Augmented Generation) policy synthesis engine into one unified decision-support platform.

---

## 🏛️ 7 Major Modules & Features

1. **Government Executive Dashboard**
   - Live KPI cards: Total Land (3.28 Cr Ha), Digitization Progress (94.2%), Active Disputes (18,245), Vulnerable Land (12.4%).
   - State-wise interactive land data table with sorting, search, and GIS drill-down across 8 states.
   - Real-time AI alerts for unauthorized land conversions and high-conflict zones.

2. **Digital Land Records & Cadastral Registry**
   - Instant search by Survey Number (`123/4A`, `45/2B`, `89/1C`, `210/3`, `78/5D`, `112/1A`, `155/3B`).
   - Detailed Record of Rights (RoR 1-B / Pahani): Extent, Soil Taxonomy, Irrigation, Privacy-Preserved Masked Ownership (`V. R███████ R██`), Mutation History, and Market Valuation.
   - Integrated REST API live inspector (`GET /api/v1/land-records/{survey_no}`).

3. **GIS Intelligence & Spatial Analytics**
   - Interactive Leaflet map with 6 multi-layer toggles:
     - Cadastral Land Parcels (clickable polygons)
     - Land Use Classifications (Agriculture, Built-up, Forest, Waterbodies)
     - National & State Transport Highways
     - Rivers & Water Drainage Basins
     - Climate Risk Heatmap (Flood & Salinity Inundation Zones)
     - AI Satellite Anomaly Detection Overlays
   - Slide-over Parcel Inspector with area, soil suitability, flood risk, proximity to highway, and AI risk scoring.

4. **Land Governance Research Hub**
   - Searchable repository of 20+ policy briefs, NITI Aayog evaluations, DILRMP reports, and cadastral survey papers.
   - Multi-facet filters: Year (2020-2026), State, Topic (Disputes, Tenancy, GIS, Climate, Security), and Research Type.
   - Document Reader modal with abstracts, empirical findings, and policy takeaways.

5. **BHUMI AI Research Assistant (RAG Pipeline)**
   - Conversational AI powered by Retrieval-Augmented Generation.
   - Real-time RAG visual pipeline trace: Query Processing → Vector Search (FAISS/pgvector) → Context Injection → LLM Synthesis.
   - Answers grounded in research documents with clickable source citations.

6. **Policy Innovation Lab & Scenario Simulator**
   - District-level policy scenario builder (e.g. Krishna District boundary disputes).
   - Multi-select policy interventions (Digitize records, Drone cadastres, Fast-track tribunals, Satellite AI).
   - Dynamic simulation engine calculating expected dispute reduction (↓ 24%), processing acceleration (↓ 38%), error reduction (↓ 31%), cost (₹ 14.8 Cr), and beneficiaries (1.85 Lakh farmers).
   - "Commit to Governance Action" button that signs policy and records a tamper-evident SHA-256 block.

7. **Security & Cryptographic Tamper-Evident Audit Trail**
   - Security Status Dashboard (TLS 1.3, RBAC, JWT, API Auth, AES-256).
   - SHA-256 Cryptographic Hash Chain (`TX-2026-XXXX`, PrevHash + CurrentData → CurrentHash).
   - Live "Verify Full Hash Chain" integrity validator tool.

8. **Citizen Portal & Grievance Redressal**
   - Privacy-safe public land information lookup.
   - Grievance reporting form (Boundary mismatch, record error, missing mutation) with tracking token generator (`GRV-2026-XXXX`).

9. **Satellite Remote Sensing & Delta Detection**
   - 2022 vs 2026 land-use comparison visualizer.
   - AI detects: "12.6 Hectares converted from agricultural land to unauthorized commercial built-up."
   - Flag for Tahsildar field verification and issue formal notice under NALA Act.

---

## 🎯 5-Minute SIH Demo Pitch Flow

| Step | Screen | Action & Storyline |
| :--- | :--- | :--- |
| **Step 1** | **Login / Role Switcher** | Officer Ramanathan logs in with role-based access for Andhra Pradesh Land Administration. |
| **Step 2** | **Govt Dashboard** | National overview displays 94.2% digitization, 18,245 disputes, and state-wise comparisons. |
| **Step 3** | **GIS Intelligence** | Officer selects Krishna District to inspect cadastral parcels, flood risk zones, and transport links. |
| **Step 4** | **AI Risk Detection** | AI Sentinel flags Survey 45/2B for a 12.6 Ha unauthorized agricultural-to-built-up conversion. |
| **Step 5** | **BHUMI AI (RAG)** | Officer asks *"What are the major causes of land disputes in AP?"* AI delivers source-backed findings. |
| **Step 6** | **Policy Lab** | Officer selects interventions: Digitize records + Drone Cadastre + Fast-track conciliation tribunals. |
| **Step 7** | **Impact Prediction** | Simulator projects 24% dispute reduction, 38% faster processing, and benefits 1.85L farmers. |
| **Step 8** | **Cryptographic Audit** | Action is signed and recorded into the SHA-256 tamper-evident hash chain for immutable auditability. |

---

## 🚀 How to Run the Prototype

### Option 1: Direct Browser Launch (Zero Dependencies)
Simply open `index.html` in any modern web browser (Google Chrome, Microsoft Edge, Mozilla Firefox, Safari).

### Option 2: Local HTTP / REST API Server
Run the included Python server:
```bash
python server.py
```
Then visit: `http://localhost:8000`

---

## 🛠️ Technology Stack Architecture

- **Frontend:** HTML5, CSS3, Tailwind CSS CDN, Lucide Icons
- **GIS Mapping:** Leaflet.js, OpenStreetMap & CartoDB tiles, GeoJSON Polygons
- **AI & RAG Engine:** Semantic Embeddings matching, FAISS/pgvector index simulation, Citation Graph
- **Analytics:** Chart.js (Doughnut category distribution & multi-year trend bar charts)
- **Security:** Web Crypto API (SHA-256 cryptographic state hash chaining), Role-Based Access Control
- **Backend (Optional):** Python 3 HTTP / REST API Server (`server.py`)
