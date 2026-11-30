# MASTER ENGINEERING & UX SPECIFICATION — ALBA DENTAL STUDIO

> **Single Source of Truth for Google AI Studio / Full-Stack Frontend Build**
> **Project:** Flagship Multi-Page Hospitality-Grade Aesthetic, Orthodontic & Preventive Dental Studio Web Platform (Indonesia & Expat Standard)
> **Visual Direction Lock:** **#1 Full-Bleed Architectural Sanctuary** *(Aman Resorts × Apa Aesthetic × Tend Dental — Calm Clinical Luxury)*
> **Target Quality:** $30k–$50k+ Modern Healthcare Digital Platform

## 0. ROLE, MISSION & CORE DIRECTIVES

Act as a **Principal Healthcare UX Architect, Design Systems Director, and Senior Frontend Engineer**.

Your mission is to build the complete, production-ready, bilingual (**`ID` default / `EN` instant switcher**) multi-page web platform for **ALBA DENTAL STUDIO** (*PT Alba Medika Estetika*) — a modern multi-branch aesthetic, orthodontic, and preventive dental studio operating across major Jakarta & Tangerang urban corridors (**Senopati Flagship, Pondok Indah, Menteng, and BSD City**).

### Non-Negotiable Engineering & UX Rules

1. **Full-Bleed Architectural Sanctuary Hero (Zero Split-Box Clichés):** On the Home page (`/`), NEVER use a generic 50/50 text-left/box-right template. Open with a **100vh (`min-h-[680px]`) Full-Bleed Architectural Sanctuary Hero** featuring a sunlit travertine & oak dental studio lounge photograph (`public/images/hero-studio-senopati.jpg`), a subtle warm dark gradient scrim at the top and bottom for crisp WCAG AAA legibility, an oversized editorial serif headline anchored bottom-left, and a **Floating Frosted-Glass Quick-Booking Bar** (`backdrop-blur-md bg-[#FAF9F6]/90`) anchored at the bottom so visitors can pick Branch, Treatment, and Next Slot immediately.
2. **Eliminate All 4 Psychological Friction Barriers:** Every page must actively neutralize:
   * *Fear of pain* → Pain-free protocols, 3D intraoral scanning, warm sunlit sanctuary aesthetics.
   * *Fear of bill shock* → Honest Min–Max IDR ranges, 0% installment math, Insurance/TPA lookup.
   * *Fear of judgment* → Zero-shame, warm-authority bilingual micro-copy.
   * *Credential & hygiene uncertainty* → Verified **STR**, per-branch **SIP**, **PDGI** & specialist college badges, and EN 13060 Class-B Vacuum Autoclave transparency.
3. **100% Functional Interactive Engines:** All **5 flagship interactive modules** (Symptom Triage Explorer, Multi-Branch Slot & Sterilization Buffer Booking Engine, Transparent Cost & 0% Installment Estimator, 60fps Before–After Slider, and Class-B Sterilization Walkthrough) MUST work deterministically with real math and state handoffs—never static mockups.
4. **Full Multi-Page Parity:** Implement all **8 core pages + 2 dynamic templates** (`/treatments/[slug]` and `/doctors/[slug]`) plus the globally accessible **Slide-Over Booking Drawer**.
5. **AI Studio / Build Reliability:** Build cleanly with **Next.js (App Router) + TypeScript + Tailwind CSS** (or cleanly adapt to **React + Vite + TypeScript + React Router + Tailwind CSS** if the workspace uses Vite). Map all 18 local image assets under `/images/*.jpg` with graceful editorial fallback styling so zero broken `<img>` tags ever appear. Must pass production build with **0 TypeScript errors** and **0 runtime console errors**.

## 1. BRAND IDENTITY, ASSET MAPPING & REALISTIC INDONESIAN CLINICAL DATA

* **Brand Name:** `ALBA DENTAL STUDIO`
* **Legal Entity:** `PT Alba Medika Estetika`
* **Tagline (ID):** *Perawatan Gigi, Tanpa Rasa Cemas.*
* **Tagline (EN):** *Calm, Pain-Free Aesthetic & Preventive Dentistry.*
* **Operational Credibility:**
  * `4` Urban Branches (Senopati Flagship, Pondok Indah, Menteng, BSD City)
  * `4.9 / 5.0` Verified Patient Rating (`3,420+` Google Reviews)
  * `100%` European EN 13060 Class-B Vacuum Autoclave Sterilization
  * `Akreditasi Paripurna Kemenkes RI` · `SATUSEHAT / RME Integrated` · `UU PDP No. 27/2022 Compliant`
  * **WhatsApp Concierge:** `+62 811-9400-8820`
  * **Emergency Hotline:** `(021) 5091-8820`

### 1.1 Mapped Local Visual Assets (`public/images/`)
Wire every image path below cleanly with `object-cover` and graceful fallback gradients if an asset is not yet uploaded:
* **Hero (Full-Bleed 16:9):** `/images/hero-studio-senopati.jpg`
* **Branches (16:9):** `/images/branch-senopati.jpg`, `/images/branch-pondok-indah.jpg`, `/images/branch-menteng.jpg`, `/images/branch-bsd.jpg`
* **Doctors (3:4 Portraits):** `/images/doc-nadia-sp-pros.jpg`, `/images/doc-kevin-sp-ort.jpg`, `/images/doc-laras-sp-kg.jpg`, `/images/doc-reza-sp-bmm.jpg`, `/images/doc-clarissa-sp-kga.jpg`, `/images/doc-bagas-sp-perio.jpg`
* **Clinical Tech & Sterilization (4:3):** `/images/tech-intraoral-scan.jpg`, `/images/tech-class-b-autoclave.jpg`, `/images/tech-cbct-airflow.jpg`
* **Before–After Pairs (4:3):** `/images/case-veneer-before.jpg` + `/images/case-veneer-after.jpg`, `/images/case-aligner-before.jpg` + `/images/case-aligner-after.jpg`

### 1.2 Branches (4 Locations)

1. **Senopati Flagship** (`senopati`) — Jl. Senopati No. 48, Kebayoran Baru, Jakarta Selatan | Hours: `09:00–21:00` (Mon–Sun) | Image: `/images/branch-senopati.jpg` | Facilities: `CBCT 3D Room`, `iTero 5D Suite`, `Private Recovery Lounge`, `Valet Parking`, `Kids Corner` | SIP Clinic Code: `3174/KLINIK-UTAMA/2025/0412`
2. **Pondok Indah** (`pondok-indah`) — Jl. Metro Pondok Indah Kav. II, Jakarta Selatan | Hours: `09:00–20:00` (Mon–Sun) | Image: `/images/branch-pondok-indah.jpg` | Facilities: `Pediatric Sensory Room`, `iTero 5D`, `Basement Parking`, `Wheelchair Access` | SIP Clinic Code: `3174/KLINIK-UTAMA/2025/0689`
3. **Menteng** (`menteng`) — Jl. Teuku Umar No. 22, Menteng, Jakarta Pusat | Hours: `09:00–20:00` (Mon–Sat) | Image: `/images/branch-menteng.jpg` | Facilities: `Microscopic Endodontic Suite`, `CBCT 3D`, `Private Courtyard Parking` | SIP Clinic Code: `3171/KLINIK-UTAMA/2025/0219`
4. **BSD City** (`bsd-city`) — The Breeze Lifestyle Hub Unit L1-14, Tangerang | Hours: `10:00–21:00` (Mon–Sun) | Image: `/images/branch-bsd.jpg` | Facilities: `Family Suites`, `Pediatric Sensory Room`, `iTero 5D`, `Free Mall Parking` | SIP Clinic Code: `3674/KLINIK-UTAMA/2025/0904`

### 1.3 Specialist Team Directory (6 Doctors — Realistic Indonesian Credentials)

1. **`drg-nadia-kusuma`** — **drg. Nadia Kusuma, Sp.Pros** *(Prosthodontist — Veneers, Crowns & Full-Mouth Aesthetics)* | Image: `/images/doc-nadia-sp-pros.jpg` | STR: `31.2.2.100.4.23.184920` | College: `IPROSI · PDGI Jaya` | Experience: `11 Years` | Education: `Universitas Indonesia (UI)` | Branches: `['senopati', 'menteng']` | Languages: `['ID', 'EN']` | Eligible Treatments: `['porcelain-veneers', 'dental-implants', 'laser-whitening', 'airflow-scaling']`
2. **`drg-kevin-halim`** — **drg. Kevin Halim, Sp.Ort** *(Orthodontist — Clear Aligners & Digital Orthodontics)* | Image: `/images/doc-kevin-sp-ort.jpg` | STR: `31.1.2.100.4.22.142011` | College: `IKORTI · PDGI Jaya` | Experience: `9 Years` | Education: `Universitas Indonesia (UI)` | Branches: `['senopati', 'pondok-indah', 'bsd-city']` | Languages: `['ID', 'EN']` | Eligible Treatments: `['clear-aligners', 'airflow-scaling']`
3. **`drg-laras-wijaya`** — **drg. Laras Wijaya, Sp.KG** *(Endodontist & Conservative Dentistry — Microscopic Root Canal)* | Image: `/images/doc-laras-sp-kg.jpg` | STR: `31.2.2.100.4.24.209115` | College: `IKORGI · PDGI Jaya` | Experience: `10 Years` | Education: `Universitas Airlangga (UNAIR)` | Branches: `['menteng', 'senopati']` | Languages: `['ID', 'EN']` | Eligible Treatments: `['root-canal', 'porcelain-veneers', 'airflow-scaling']`
4. **`drg-reza-pradana`** — **drg. Reza Pradana, Sp.B.M.M.** *(Oral & Maxillofacial Surgeon — Wisdom Tooth & Dental Implants)* | Image: `/images/doc-reza-sp-bmm.jpg` | STR: `31.1.2.100.4.21.118432` | College: `PABMI · PDGI Jaya` | Experience: `13 Years` | Education: `Universitas Padjadjaran (UNPAD)` | Branches: `['senopati', 'pondok-indah', 'menteng']` | Languages: `['ID', 'EN']` | Eligible Treatments: `['wisdom-tooth-surgery', 'dental-implants']`
5. **`drg-clarissa-putri`** — **drg. Clarissa Putri, Sp.KGA** *(Pediatric Dentist — Anxiety-Free Kids Dentistry)* | Image: `/images/doc-clarissa-sp-kga.jpg` | STR: `36.2.2.100.4.23.175304` | College: `IDGAI · PDGI Tangerang` | Experience: `8 Years` | Education: `Universitas Gadjah Mada (UGM)` | Branches: `['pondok-indah', 'bsd-city']` | Languages: `['ID', 'EN']` | Eligible Treatments: `['pediatric-dentistry', 'airflow-scaling']`
6. **`drg-bagas-santoso`** — **drg. Bagas Santoso, Sp.Perio** *(Periodontist — Gum Aesthetics, AirFlow Therapy & Implants)* | Image: `/images/doc-bagas-sp-perio.jpg` | STR: `31.1.2.100.4.23.163290` | College: `IPERI · PDGI Jaya` | Experience: `9 Years` | Education: `Universitas Indonesia (UI)` | Branches: `['senopati', 'bsd-city']` | Languages: `['ID', 'EN']` | Eligible Treatments: `['airflow-scaling', 'dental-implants', 'laser-whitening']`

### 1.4 Core Treatments Catalog (8 Clinical Procedures)

| Slug | Name (EN / ID) | Category | Duration | Price Range (IDR) | Unit | Specialist |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `airflow-scaling` | AirFlow Guided Biofilm Scaling / Scaling AirFlow Tanpa Ngilu | Preventive | `45 min` | `Rp 550.000 – Rp 850.000` | per visit | `Sp.Perio / drg.` |
| `porcelain-veneers` | Ultra-Thin Porcelain Veneers / Veneer Porselen E.max | Aesthetic | `90 min` | `Rp 4.500.000 – Rp 6.500.000` | per tooth | `Sp.Pros` |
| `clear-aligners` | Digital Clear Aligners / Aligner Transparan 3D | Orthodontic | `60 min` | `Rp 14.500.000 – Rp 38.000.000` | per arch/full | `Sp.Ort` |
| `root-canal` | Microscopic Root Canal / Perawatan Saluran Akar Mikroskopik | Restorative / Pain | `60 min` | `Rp 2.800.000 – Rp 5.200.000` | per tooth | `Sp.KG` |
| `dental-implants` | Swiss/Korean Titanium Implant / Implan Gigi 3D Guided | Surgical / Restorative | `90 min` | `Rp 16.000.000 – Rp 26.000.000` | per implant | `Sp.B.M.M. / Sp.Pros` |
| `laser-whitening` | Cold-Light Laser Whitening / Bleaching Gigi Laser | Aesthetic | `60 min` | `Rp 3.200.000 – Rp 4.800.000` | per session | `Sp.Pros / Sp.Perio` |
| `pediatric-dentistry` | Gentle Pediatric Dental Visit / Perawatan Gigi Anak Ramah Sensorik | Pediatric | `30 min` | `Rp 350.000 – Rp 750.000` | per visit | `Sp.KGA` |
| `wisdom-tooth-surgery` | Painless Wisdom Tooth Surgery / Odontektomi Gigi Bungsu | Surgical / Urgent | `60 min` | `Rp 3.500.000 – Rp 6.800.000` | per tooth | `Sp.B.M.M.` |

## 2. VISUAL DIRECTION & DESIGN SYSTEM (#1 FULL-BLEED ARCHITECTURAL SANCTUARY — WCAG 2.2)

### 2.1 Color Tokens (Strict WCAG 2.2 Contrast Compliance)

```css
:root {
  /* Surfaces */
  --bg-canvas: #FAF9F6;          /* Warm Alabaster — anti-glare primary page canvas */
  --bg-surface: #FFFFFF;         /* Pure White — cards, drawers, booking panels */
  --bg-subtle: #F2EFE9;          /* Warm Sand — secondary bands, clinical callouts */
  --bg-eucalyptus-tint: #EDF4F2; /* Soft Sage Tint — reassurance badges, active tabs */
  --bg-forest-band: #132924;     /* Deep Forest Eucalyptus — Sterilization Showcase & Footer */

  /* Brand & Interactive */
  --brand-primary: #1E4D44;      /* Deep Eucalyptus — primary CTAs (Contrast > 9.5:1 on #FAF9F6) */
  --brand-hover: #153831;        /* Darker Eucalyptus hover state */
  --brand-accent: #7D5E2A;       /* Accessible Warm Bronze/Champagne text */
  --brand-accent-graphic: #C5A876; /* Decorative Champagne hairlines */

  /* Typography Ink */
  --ink-primary: #16211E;        /* Deep Pine Charcoal (Contrast > 15:1) */
  --ink-secondary: #43504B;      /* Muted Clinical Slate (Contrast > 8:1) */
  --ink-muted: #5C6662;          /* Captions & metadata (Contrast > 5.6:1) */

  /* Structural Borders */
  --border-hairline: #DFDBD2;    /* Warm 1px structural divider */
  --border-strong: #969086;

  /* Semantic & Medical Status (Colorblind-Safe paired with Icons) */
  --status-available: #166534;   /* Available Slot / Open Now */
  --status-limited: #9A4A0A;     /* Few Slots Left */
  --status-urgent: #A61B29;      /* Emergency Pain Fast-Track / Severe Alert */
  --status-urgent-bg: #FEF2F2;
}
```

### 2.2 Typography, Frosted-Glass Sanctuary Styling & Motion Physics

* **Editorial Display Headings:** `Cormorant Garamond` or `Fraunces` (Weight 400–500, tight tracking `-0.02em`, oversized `clamp(3rem, 6vw, 5.25rem)` on the Full-Bleed Sanctuary Hero).
* **UI & Body Copy:** `Plus Jakarta Sans` (Weight 400–600, base `16px`, `line-height: 1.62`).
* **Clinical Data & Financial Monospace:** `JetBrains Mono` with mandatory `font-variant-numeric: tabular-nums` on **every** IDR price, installment amount, duration (`45 min`), STR/SIP registration number, booking code (`ALB-SNP-2026-4819`), and appointment time slot (`10:15 WIB`).
* **Floating Frosted-Glass Quick-Booking Bar (Hero Bottom):** `rounded-full` (desktop) / `rounded-2xl` (mobile), `bg-[#FAF9F6]/90 backdrop-blur-md border border-white/60 shadow-[0_20px_50px_rgba(19,41,36,0.18)]` with hairline vertical dividers separating **Cabang** (`Senopati`), **Perawatan** (`AirFlow Scaling`), **Jadwal Terdekat** (`Besok 10:15 WIB`), and a solid Deep Eucalyptus **`Buat Janji →`** button that opens the Booking Drawer pre-filled with those exact selections.
* **Healthcare Accessibility (WCAG 2.2):** All interactive controls `>= 48px` (`min-h-[48px]`), colorblind-safe slot indicators, and strict `prefers-reduced-motion: reduce`.
* **Calming Motion Physics:** Smooth damped easing `cubic-bezier(0.22, 1, 0.36, 1)` (`220ms–420ms`), zero cartoon bounce.

## 3. COMPLETE BILINGUAL SITEMAP & GLOBAL NAVIGATION ARCHITECTURE

### 3.1 Multi-Page Routes (`ID` default / `EN` via LanguageContext)
1. `/` — **Home** (Full-Bleed Architectural Sanctuary Hub)
2. `/treatments` — **Treatment Index & Symptom Filter**
3. `/treatments/[slug]` — **Detailed Clinical Procedure Page** (all 8 slugs)
4. `/doctors` — **Specialist Team Directory** (filterable by Specialty & Branch)
5. `/doctors/[slug]` — **Individual Doctor Credential Profile** (all 6 slugs)
6. `/results` — **Clinical Before–After Case Gallery & Patient Stories**
7. `/pricing` — **Transparent Rates, Packages, Insurance/TPA & 0% Installment Estimator**
8. `/locations` — **Multi-Branch Clinic Directory, Facilities & Live Branch Status**
9. `/about` — **Clinical Philosophy, 3D Technology Stack & Class-B Sterilization Standards**
10. `/book` — **Dedicated Multi-Step Appointment Booking & Concierge Intake** *(plus globally accessible Slide-Over Booking Drawer)*

### 3.2 Global Navigation Components

1. **Adaptive Transparent-to-Frosted Sticky Header (`76px` desktop, `64px` mobile):**
   * On `/` at `scrollY < 40`: **Transparent over the Full-Bleed Sanctuary Hero** with crisp Warm Ivory (`#FAF9F6`) text/links for effortless Aman-style luxury immersion.
   * On scroll (`scrollY >= 40`) or on all interior pages: Transitions smoothly (`240ms`) into `bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#DFDBD2]` with Deep Pine Charcoal (`#16211E`) ink.
   * **Left:** `ALBA DENTAL STUDIO` refined editorial wordmark (`/`).
   * **Center:** `Treatments` (Structured 3-Column Mega-Menu: *By Symptom/Concern* vs. *8 Clinical Procedures* vs. *60-Second Triage Shortcut*) · `Doctors` · `Results` · `Pricing` · `Locations` · `About`.
   * **Right:** **Urgent Pain** subtle crimson pill (triggers Emergency Fast-Track Modal) + `ID | EN` toggle + Primary CTA **`Buat Janji` / `Book Visit`**.
2. **Mobile Sticky Bottom Thumb-Zone Bar (`md:hidden`, `h-[68px]`):** Two `>= 48px` buttons: Left = **`WhatsApp Concierge`** (outline), Right = **`Buat Janji`** (solid Deep Eucalyptus).
3. **Breadcrumbs** on all interior pages + **Deep Forest Eucalyptus (`#132924`) Medical-Compliance Footer** (4 columns + Kemenkes Klinik Utama license, Akreditasi Paripurna, SATUSEHAT RME, UU PDP No. 27/2022, and non-diagnostic clinical notice).

## 4. EXHAUSTIVE PAGE-BY-PAGE WIREFRAME & CONTENT BLUEPRINT

### Page 1: `/` — Home (Full-Bleed Architectural Sanctuary)
1. **100vh Full-Bleed Architectural Sanctuary Hero:** Full-bleed `/images/hero-studio-senopati.jpg` with soft warm directional gradient scrim (`from-[#132924]/70 via-[#132924]/25 to-[#132924]/45`). Bottom-left oversized serif H1 (*"Perawatan Gigi, Tanpa Rasa Cemas."* / *"Calm, Pain-Free Dentistry."*), concise 1-line subcopy (*"Pendekatan kuratif dokter spesialis yang mengutamakan ketenangan di setiap sentuhan."*), and subtle trust telemetry (`4.9★ · 3,420+ Ulasan · Akreditasi Paripurna · 4 Cabang`). Anchored at the bottom: **Floating Frosted-Glass Quick-Booking Bar** (interactive selectors for Branch, Treatment, Next Available Slot + **`Buat Janji →`**).
2. **Quick-Intent Persona Strip (4-Col Hairline Grid):** `AirFlow Scaling` · `Veneer & Clear Aligner` · `Sakit Gigi Darurat` · `Dokter Gigi Anak`.
3. **Module 1 Embedded — Interactive Dental Concern & Symptom Triage Explorer:** Interactive SVG Dental Arch + 3-question intake → instant ranked specialist & treatment recommendation with 1-click Booking Drawer handoff.
4. **Curated Treatments Bento Grid:** Filterable by *Preventive*, *Aesthetic & Ortho*, *Pain Relief*, *Pediatric* → `/treatments/[slug]`.
5. **Module 5 Embedded (Deep Forest `#132924` Contrast Band) — Interactive Pain-Free & Class-B Sterilization Walkthrough:** 4-stage clinical transparency stepper with `/images/tech-intraoral-scan.jpg` & `/images/tech-class-b-autoclave.jpg`.
6. **Humanized Specialist Spotlight (4 Cards):** 3:4 portraits (`/images/doc-*.jpg`), specialty college badges, verified `STR`, branch tags, and 1-click `Pilih Dokter` → `/doctors/[slug]`.
7. **Module 4 Preview — Featured Clinical Before–After Slider:** 60fps drag comparison (`/images/case-veneer-before.jpg` vs `/images/case-veneer-after.jpg`) → `/results`.
8. **Transparent Pricing & Insurance Preview Strip** → `/pricing`.
9. **4-Branch Architectural Locations Strip** (`/images/branch-*.jpg`, live Open/Closed WIB status) → `/locations`.
10. **Bottom Calm Conversion Band:** Dual action (`Buat Janji Online` + `WhatsApp Concierge`).

### Pages 2–10 (Full Multi-Page Parity)
* **`/treatments`:** Editorial header, persona filter tabs, full 8-procedure grid with duration & IDR ranges, plus embedded Module 1 Triage Explorer.
* **`/treatments/[slug]`:** Split clinical hero (duration, pain-comfort badge, visits, IDR range, pre-filled Book CTA), 4-step clinical timeline, comfort protocol box, mini cost & 0% installment card, filtered eligible specialists, procedure FAQs.
* **`/doctors`:** Multi-filter bar (Specialty + Branch), 6 specialist cards with 3:4 portraits, verified `STR` badge, weekly schedule preview, `Lihat Profil` & `Buat Janji`.
* **`/doctors/[slug]`:** Doctor hero + personal care philosophy, verified `STR` & per-branch `SIP` ledger (`tabular-nums`), interactive weekly branch schedule with clickable slot pills, eligible procedures, and led cases.
* **`/results`:** Ethical clinical consent notice (`Informed Consent Medis`) + Module 4 full filterable 60fps Before–After gallery + empathetic patient anxiety-relief stories.
* **`/pricing`:** Module 3 full Cost, Bundle & 0% Installment Estimator + categorized transparent IDR fee table + searchable Insurance/TPA cashless & reimbursement lookup.
* **`/locations`:** 4 expanded branch cards with `/images/branch-*.jpg`, live WIB Open/Closed pill, parking/transit, equipment matrix (`CBCT 3D`, `iTero 5D`, `Kids Room`), Klinik Utama license, and `Booking di Cabang Ini`.
* **`/about`:** Editorial brand story, Module 5 full 4-stage Pain-Free & EN 13060 Class-B Sterilization Walkthrough, 4-pillar tech stack (`/images/tech-*.jpg`), and Kemenkes/SATUSEHAT/UU PDP compliance ledger.
* **`/book` (+ Global Slide-Over Drawer):** Module 2 full 5-step Smart Multi-Branch Scheduling Engine.

## 5. SIGNATURE INTERACTIVE MODULES — ALGORITHMS, FORMULAS & STATE LOGIC

### Module 1: Interactive Dental Concern & Symptom Triage Explorer
* **Dual Input:** Interactive SVG Dental Arch (`front-aesthetic`, `molars-chewing`, `gums`, `jaw-bite`, `pediatric`) OR 3-Question Guided Intake (`Primary Concern`, `Pain Level 1–5`, `Goal: Relief | Aesthetic | Preventive`, + optional `Swelling/Trauma` flags).
* **Deterministic Scoring & Emergency Override:**
  * If `painLevel >= 4 || hasSwellingOrTrauma`: trigger `isEmergency = true`, surface crimson Same-Day Emergency banner + direct clinic call/WA, boost acute care (`root-canal`, `wisdom-tooth-surgery`, `+25`), and suppress elective cosmetics (`-30`).
  * Otherwise compute `Score = ConcernMatch (+55) + ArchZoneAffinity (+20) + GoalAlignment (+15) + PainModifier (+10)` and return Top 2–3 ranked procedures with 1-click Booking Drawer handoff.

### Module 2: Smart Multi-Branch Appointment Scheduling Engine (Slot Allocation & 15-Min Sterilization Buffer)
* **5-Step Progressive Flow:** `01 Branch` → `02 Treatment (30|45|60|90 min)` → `03 Specialist (filtered by active branch SIP + treatment eligibility)` → `04 Date & Dynamic Time Slot` → `05 Patient Details, Comfort Preferences, UU PDP Consent & Confirmation`.
* **Exact Slot Generation Rule:** Every visit reserves `TreatmentDurationMinutes + 15 min` (`STERILIZATION_BUFFER_MIN = 15`). Step every 15 mins within `DoctorShiftWindow`, rejecting any candidate `[t, t + duration + 15)` that overlaps existing `bookedIntervals` or lunch break, and enforcing `+60 min` lead time for same-day slots.
* **Smart Fallback:** If 0 slots remain for the chosen doctor/day, automatically compute and surface: (1) **`Next Available Slot`** for the same doctor within 7 days, and (2) **`Fastest Eligible Specialist`** at the same branch.
* **Confirmation Output:** Unique Booking Code (`ALB-{BRANCH}-2026-{4_DIGIT}`), real client-side **`.ics` Calendar File download** (RFC 5545, WIB→UTC), dynamic pre-visit checklist, and structured `https://wa.me/6281194008820?text=...` deep-link.

### Module 3: Transparent Treatment Cost, Package & 0% Installment Estimator
* Multi-procedure selector with quantity (`per tooth / arch / visit`), complexity tier (`Standard 1.0x` vs `Complex 1.15x–1.25x`), and searchable Insurance/TPA partner lookup (`Allianz`, `Prudential`, `AXA Mandiri`, `AdMedika`, `Bupa Global`, `Cigna`, `AIA`, `Manulife`).
* **Math:** Apply `8%` Studio Care Bundle adjustment when `distinctProcedures >= 2 || totalUnits >= 4` (capped at `Rp 3.000.000`). Compute 0% installment monthly ranges for `3` (min `Rp 3jt`), `6` (min `Rp 6jt`), and `12` months (min `Rp 12jt`), always displaying the mandatory non-binding clinical estimate disclaimer.

### Module 4: 60fps Clinical Before–After Case Comparison Slider
* Filterable by Treatment & Concern. Uses `PointerEvents` (`setPointerCapture`) + CSS `clip-path: inset(0 ${100 - pos}% 0 0)` (zero layout reflows) + full keyboard accessibility (`role="slider"`, `ArrowLeft`/`ArrowRight`). Displays duration, visits, linked attending specialist, protocol summary, and `Verified Informed Consent` badge.

### Module 5: Interactive Pain-Free & EN 13060 Class-B Sterilization Walkthrough
* 4-stage interactive stepper: `01 Digital 3D Intraoral Scan` → `02 Painless Micro-Anesthesia & AirFlow GBT` → `03 EN 13060 Class-B Vacuum Autoclave (5-Stage, 134°C, Daily Bowie-Dick/Helix)` → `04 15-Min Room Turnaround & SATUSEHAT RME`.

## 6. REGULATORY COMPLIANCE, ZOD SCHEMAS & PHASED EXECUTION

* **Indonesian Compliance:** Display `STR`, per-branch `SIP`, `PDGI` & specialist colleges (`IPROSI`, `IKORTI`, `IKORGI`, `PABMI`, `IDGAI`, `IPERI`), `Izin Operasional Klinik Utama`, `SATUSEHAT RME`, and mandatory unchecked-by-default `UU PDP No. 27/2022` consent (with guardian fields for pediatric bookings). Zero prohibited medical superlatives.
* **Zod & SEO:** Define strict `zod` schemas in `src/lib/schemas.ts` and inject `JSON-LD` (`Dentist`, `MedicalClinic`, `Physician`, `MedicalProcedure`, `FAQPage`).
* **Phased Build:** Execute systematically: **Phase 1** (Design Tokens, `LanguageContext`, `BookingContext`, `src/data/` with all 18 image paths) → **Phase 2** (Transparent-to-Frosted Sticky Header, Mega-Menu, Mobile Thumb-Zone Bar, Footer) → **Phase 3** (All 5 Interactive Modules) → **Phase 4** (Full-Bleed Sanctuary `/` + all 9 interior/dynamic routes) → **Phase 5** (Accessibility, Responsive QA & 0-error production build).