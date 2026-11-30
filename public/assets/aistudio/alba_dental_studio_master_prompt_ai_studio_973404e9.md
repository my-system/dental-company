# MASTER ENGINEERING & UX SPECIFICATION — ALBA DENTAL STUDIO
> **Single Source of Truth for Google AI Studio / Full-Stack Frontend Build**
> **Project:** Flagship Multi-Page Hospitality-Grade Aesthetic, Orthodontic & Preventive Dental Studio Web Platform (Indonesia & Expat Standard)
> **Target Quality:** $30k–$50k+ Modern Healthcare Digital Platform (Benchmark: *Tend Dental*, *Apa Aesthetic*, *Swish Dental*, *Wally Health* × Indonesian Urban Multi-Branch Reality)

---

## 0. ROLE, MISSION & CORE DIRECTIVES

Act as a **Principal Healthcare UX Architect, Design Systems Director, and Senior Frontend Engineer**.

Your mission is to build the complete, production-ready, bilingual (**`ID` default / `EN` instant switcher**) multi-page web platform for **ALBA DENTAL STUDIO** (*PT Alba Medika Estetika*) — a modern multi-branch aesthetic, orthodontic, and preventive dental studio operating across major Jakarta urban corridors (**Senopati Flagship, Pondok Indah, Menteng, and BSD City**).

### Non-Negotiable Engineering & UX Rules
1. **Zero Generic Clinic Clichés:** Strictly NO outdated hospital blue-teal templates, NO cheesy stock grinning-tooth vectors, NO intimidating drill imagery, NO vague "hubungi kami untuk harga" dead ends, and NO deceptive medical superlatives (*"100% pasti sembuh"*, *"terbaik nomor 1"*).
2. **Eliminate All 4 Psychological Friction Barriers:** Every page must actively neutralize:
   - *Fear of pain* → Pain-free protocols, 3D intraoral scanning, calm alabaster visual rhythm.
   - *Fear of bill shock* → Honest Min–Max IDR ranges, 0% installment math, Insurance/TPA lookup.
   - *Fear of judgment* → Zero-shame, warm-authority bilingual micro-copy.
   - *Credential & hygiene uncertainty* → Verified **STR**, per-branch **SIP**, **PDGI** & specialist college badges, and Class-B Vacuum Autoclave transparency.
3. **100% Functional Interactive Engines:** All **5 flagship interactive modules** (Symptom Triage Explorer, Multi-Branch Slot & Sterilization Buffer Booking Engine, Transparent Cost & 0% Installment Estimator, 60fps Before–After Slider, and Class-B Sterilization Walkthrough) MUST work deterministically with real math and state handoffs—never static mockups.
4. **Full Multi-Page Parity:** Implement all **8 core pages + 2 dynamic templates** (`/treatments/[slug]` and `/doctors/[slug]`) plus the globally accessible **Slide-Over Booking Drawer**.
5. **AI Studio / Build Reliability:** Build cleanly with **Next.js (App Router) + TypeScript + Tailwind CSS** (or cleanly adapt to **React + Vite + TypeScript + React Router + Tailwind CSS** if the AI Studio workspace uses Vite). Use **zero fragile external icon/chart dependencies** where inline SVG is cleaner, or use `lucide-react` + `zod` strictly with valid imports. Must pass production build with **0 TypeScript errors** and **0 runtime console errors**.

---

## 1. BRAND IDENTITY & REALISTIC INDONESIAN CLINICAL DATA

- **Brand Name:** `ALBA DENTAL STUDIO`
- **Legal Entity:** `PT Alba Medika Estetika`
- **Tagline (ID):** *Perawatan Gigi Modern, Tenang, dan Tanpa Rasa Cemas.*
- **Tagline (EN):** *Calm, Pain-Free Aesthetic & Preventive Dentistry.*
- **Operational Credibility:**
  - `4` Urban Branches (Senopati Flagship, Pondok Indah, Menteng, BSD City)
  - `4.9 / 5.0` Verified Patient Rating (`3,420+` Google Reviews)
  - `100%` European Class-B Vacuum Autoclave Sterilization
  - `Akreditasi Paripurna Kemenkes RI` · `SATUSEHAT / RME Integrated` · `UU PDP Compliant`
  - **WhatsApp Concierge:** `+62 811-9400-8820` (for structured deep-link handoffs)
  - **Emergency Hotline:** `(021) 5091-8820`

### 1.1 Branches (4 Locations)
1. **Senopati Flagship** (`senopati`) — Jl. Senopati No. 48, Kebayoran Baru, Jakarta Selatan | Hours: `09:00–21:00` (Mon–Sun) | Facilities: `CBCT 3D Room`, `iTero 5D Suite`, `Private Recovery Lounge`, `Valet Parking`, `Kids Corner` | SIP Clinic Code: `3174/KLINIK-UTAMA/2025/0412`
2. **Pondok Indah** (`pondok-indah`) — Jl. Metro Pondok Indah Kav. II, Jakarta Selatan | Hours: `09:00–20:00` (Mon–Sun) | Facilities: `Pediatric Sensory Room`, `iTero 5D`, `Basement Parking`, `Wheelchair Access` | SIP Clinic Code: `3174/KLINIK-UTAMA/2025/0689`
3. **Menteng** (`menteng`) — Jl. Teuku Umar No. 22, Menteng, Jakarta Pusat | Hours: `09:00–20:00` (Mon–Sat) | Facilities: `Microscopic Endodontic Suite`, `CBCT 3D`, `Private Courtyard Parking` | SIP Clinic Code: `3171/KLINIK-UTAMA/2025/0219`
4. **BSD City** (`bsd-city`) — The Breeze Lifestyle Hub Unit L1-14, Tangerang | Hours: `10:00–21:00` (Mon–Sun) | Facilities: `Family Suites`, `Pediatric Sensory Room`, `iTero 5D`, `Free Mall Parking` | SIP Clinic Code: `3674/KLINIK-UTAMA/2025/0904`

### 1.2 Specialist Team Directory (6 Doctors — Realistic Indonesian Credentials)
1. **`drg-nadia-kusuma`** — **drg. Nadia Kusuma, Sp.Pros** *(Prosthodontist — Veneers, Crowns & Full-Mouth Aesthetics)*
   - STR: `31.2.2.100.4.23.184920` | College: `IPROSI · PDGI Jaya` | Experience: `11 Years` | Education: `Universitas Indonesia (UI)` | Branches: `['senopati', 'menteng']` | Languages: `['ID', 'EN']` | Eligible Treatments: `['porcelain-veneers', 'dental-implants', 'laser-whitening', 'airflow-scaling']`
2. **`drg-reza-pradana`** — **drg. Reza Pradana, Sp.Ort** *(Orthodontist — Clear Aligners & Digital Orthodontics)*
   - STR: `31.1.2.100.4.22.142011` | College: `IKORTI · PDGI Jaya` | Experience: `9 Years` | Education: `Universitas Indonesia (UI)` | Branches: `['senopati', 'pondok-indah', 'bsd-city']` | Languages: `['ID', 'EN']` | Eligible Treatments: `['clear-aligners', 'airflow-scaling']`
3. **`drg-clara-wijaya`** — **drg. Clara Wijaya, Sp.KG** *(Endodontist & Conservative Dentistry — Microscopic Root Canal)*
   - STR: `31.2.2.100.4.24.209115` | College: `IKORGI · PDGI Jaya` | Experience: `10 Years` | Education: `Universitas Airlangga (UNAIR)` | Branches: `['menteng', 'senopati']` | Languages: `['ID', 'EN']` | Eligible Treatments: `['root-canal', 'porcelain-veneers', 'airflow-scaling']`
4. **`drg-bagas-santoso`** — **drg. Bagas Santoso, Sp.BM** *(Oral & Maxillofacial Surgeon — Wisdom Tooth & Dental Implants)*
   - STR: `31.1.2.100.4.21.118432` | College: `PABMI · PDGI Jaya` | Experience: `13 Years` | Education: `Universitas Padjadjaran (UNPAD)` | Branches: `['senopati', 'pondok-indah', 'menteng']` | Languages: `['ID', 'EN']` | Eligible Treatments: `['wisdom-tooth-surgery', 'dental-implants']`
5. **`drg-amira-putri`** — **drg. Amira Putri, Sp.KGA** *(Pediatric Dentist — Anxiety-Free Kids Dentistry)*
   - STR: `36.2.2.100.4.23.175304` | College: `IDGAI · PDGI Tangerang` | Experience: `8 Years` | Education: `Universitas Gadjah Mada (UGM)` | Branches: `['pondok-indah', 'bsd-city']` | Languages: `['ID', 'EN']` | Eligible Treatments: `['pediatric-dentistry', 'airflow-scaling']`
6. **`drg-kevin-halim`** — **drg. Kevin Halim, Sp.Perio** *(Periodontist — Gum Aesthetics, AirFlow Therapy & Implants)*
   - STR: `31.1.2.100.4.23.163290` | College: `IPERI · PDGI Jaya` | Experience: `9 Years` | Education: `Universitas Indonesia (UI)` | Branches: `['senopati', 'bsd-city']` | Languages: `['ID', 'EN']` | Eligible Treatments: `['airflow-scaling', 'dental-implants', 'laser-whitening']`

### 1.3 Core Treatments Catalog (8 Clinical Procedures)
| Slug | Name (EN / ID) | Category | Duration | Price Range (IDR) | Unit | Specialist |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `airflow-scaling` | AirFlow Guided Biofilm Scaling / Scaling AirFlow Tanpa Ngilu | Preventive | `45 min` | `Rp 550.000 – Rp 850.000` | per visit | `Sp.Perio / drg.` |
| `porcelain-veneers` | Ultra-Thin Porcelain Veneers / Veneer Porselen E.max | Aesthetic | `90 min` | `Rp 4.500.000 – Rp 6.500.000` | per tooth | `Sp.Pros` |
| `clear-aligners` | Digital Clear Aligners / Aligner Transparan 3D | Orthodontic | `60 min` | `Rp 14.500.000 – Rp 38.000.000` | per arch/full | `Sp.Ort` |
| `root-canal` | Microscopic Root Canal / Perawatan Saluran Akar Mikroskopik | Restorative / Pain | `60 min` | `Rp 2.800.000 – Rp 5.200.000` | per tooth | `Sp.KG` |
| `dental-implants` | Swiss/Korean Titanium Implant / Implan Gigi 3D Guided | Surgical / Restorative | `90 min` | `Rp 16.000.000 – Rp 26.000.000` | per implant | `Sp.BM / Sp.Pros` |
| `laser-whitening` | Cold-Light Laser Whitening / Bleaching Gigi Laser | Aesthetic | `60 min` | `Rp 3.200.000 – Rp 4.800.000` | per session | `Sp.Pros / Sp.Perio` |
| `pediatric-dentistry` | Gentle Pediatric Dental Visit / Perawatan Gigi Anak Ramah Sensorik | Pediatric | `30 min` | `Rp 350.000 – Rp 750.000` | per visit | `Sp.KGA` |
| `wisdom-tooth-surgery` | Painless Wisdom Tooth Surgery / Odontektomi Gigi Bungsu | Surgical / Urgent | `60 min` | `Rp 3.500.000 – Rp 6.800.000` | per tooth | `Sp.BM` |

---

## 2. VISUAL DIRECTION & DESIGN SYSTEM (CALM CLINICAL LUXURY — WCAG 2.2 AA/AAA)

Adopt **Calm Clinical Luxury** — blending architectural hospitality warmth with Swiss clinical precision.

### 2.1 Color Tokens (Strict WCAG 2.2 Contrast Compliance)
```css
:root {
  /* Surfaces */
  --bg-canvas: #FAF9F6;          /* Warm Alabaster — anti-glare primary page canvas */
  --bg-surface: #FFFFFF;         /* Pure White — cards, drawers, booking panels */
  --bg-subtle: #F2EFE9;          /* Warm Sand — secondary bands, clinical callouts */
  --bg-eucalyptus-tint: #EDF4F2; /* Soft Sage Tint — reassurance badges, active tabs */

  /* Brand & Interactive */
  --brand-primary: #1E4D44;      /* Deep Eucalyptus — primary CTAs, headers (Contrast > 9.5:1 on #FAF9F6) */
  --brand-hover: #153831;        /* Darker Eucalyptus hover state */
  --brand-accent: #A68657;       /* Muted Warm Champagne — subtle borders, numbers, highlights */

  /* Typography Ink */
  --ink-primary: #1A2220;        /* Deep Organic Charcoal (Contrast > 15:1) */
  --ink-secondary: #4D5956;      /* Muted Clinical Slate (Contrast > 6.8:1) */
  --ink-muted: #6C7875;          /* Captions & metadata (Contrast > 4.6:1) */

  /* Structural Borders */
  --border-hairline: #E5E1D8;    /* Warm 1px structural divider */
  --border-strong: #CFC9BC;

  /* Semantic & Medical Status (Colorblind-Safe paired with Icons) */
  --status-available: #1F6F54;   /* Available Slot / Open Now */
  --status-limited: #B4691E;     /* Few Slots Left */
  --status-urgent: #B83B2A;      /* Emergency Pain Fast-Track / Severe Alert */
  --status-urgent-bg: #FDF2F0;
}
```

### 2.2 Typography System
- **Editorial Display Headings:** `Cormorant Garamond` or `Fraunces` (Weight 500–600, tight tracking `-0.02em`, crisp calm authority).
- **UI & Body Copy:** `Plus Jakarta Sans` (Weight 400–600, base `16px`, minimum body `15px–16px` for older patients, `line-height: 1.65`).
- **Clinical Data & Financial Monospace:** `JetBrains Mono` with mandatory `font-variant-numeric: tabular-nums` on **every** IDR price, installment amount, duration (`45 min`), STR/SIP registration number, booking code (`ALB-JKT-2026-4819`), and appointment time slot (`10:30 WIB`).

### 2.3 Layout, Touch Ergonomics & Calming Motion Physics
- **Grid:** 12-column desktop container (`max-w-[1320px]`, `gap-6`), collapsing to 8-col tablet and 4-col mobile.
- **Border Radius:** Calm, organic restraint — `rounded-xl` (`12px`) for cards/drawers, `rounded-lg` (`8px`) for buttons/inputs, `rounded-full` only for small status pills.
- **Healthcare Accessibility (WCAG 2.2):**
  - All interactive buttons, time slots, and mobile controls MUST have touch targets `>= 48px` (`min-h-[48px]`).
  - Slot availability NEVER relies on color alone — always pair with text/icon (`Available`, `Full`, `Selected`).
  - Respect `prefers-reduced-motion: reduce`.
- **Calming Motion Physics:** Smooth, damped, zero-bounce easing: `cubic-bezier(0.22, 1, 0.36, 1)` with durations `220ms–420ms`. No jarring flashes, no cartoon springs.

### 2.4 Anti-Cliché Art Direction
- Use refined, warm architectural photography framing (clean interior studio cards, soft natural-light doctor portrait placeholders with initials/editorial styling if external images aren't loaded, crisp custom inline SVG diagrams for the **Interactive Dental Arch**, **Sterilization 5-Stage Flow**, and **Before–After Clinical Case visualizers**). Never render broken `<img>` tags.

---

## 3. COMPLETE BILINGUAL SITEMAP & GLOBAL NAVIGATION ARCHITECTURE

### 3.1 Multi-Page Routes (`ID` default / `EN` via LanguageContext)
1. `/` — **Home** (Flagship Conversion Hub)
2. `/treatments` — **Treatment Index & Symptom Filter**
3. `/treatments/[slug]` — **Detailed Clinical Procedure Page** (all 8 slugs supported)
4. `/doctors` — **Specialist Team Directory** (filterable by Specialty & Branch)
5. `/doctors/[slug]` — **Individual Doctor Credential Profile** (all 6 slugs supported)
6. `/results` — **Clinical Before–After Case Gallery & Patient Stories**
7. `/pricing` — **Transparent Rates, Packages, Insurance/TPA & 0% Installment Estimator**
8. `/locations` — **Multi-Branch Clinic Directory, Facilities & Live Branch Status**
9. `/about` — **Clinical Philosophy, 3D Technology Stack & Class-B Sterilization Standards**
10. `/book` — **Dedicated Multi-Step Appointment Booking & Concierge Intake** *(plus globally accessible Slide-Over Booking Drawer from any page)*

### 3.2 Global Navigation Components
1. **Top Utility Strip (Subtle, 32px desktop):** Live operating hours indicator (`Senopati • Open Today until 21:00 WIB`), Akreditasi Paripurna badge, and **Urgent Toothache? Same-Day Emergency Slot →** fast-track trigger (opens Emergency Triage / Booking directly).
2. **Sticky Top Header (`72px` desktop, `64px` mobile):**
   - **Left:** `ALBA` refined wordmark + minimal lotus/arch geometric mark (`/`).
   - **Center:** `Treatments` (triggers **Structured Mega-Menu** split into **Column A: By Symptom/Concern** — *Toothache, Yellow Teeth, Crooked Teeth, Bleeding Gums, Kids Visit* vs. **Column B: Clinical Procedures** — 8 treatments + Emergency banner) · `Doctors` · `Results` · `Pricing` · `Locations` · `About`.
   - **Right:** `ID | EN` instant toggle pill (preserves current route & state) + Primary Eucalyptus CTA **`Book Visit` / `Buat Janji`** (opens Global Slide-Over Booking Drawer).
3. **Mobile Sticky Bottom Thumb-Zone Bar (`md:hidden`, `h-[64px]`):**
   - Two ergonomic thumb-zone buttons (`>= 48px` height): Left = **`WhatsApp Concierge`** (outline), Right = **`Book Visit`** (solid Deep Eucalyptus `#1E4D44`).
4. **Breadcrumbs:** Rendered on all sub-pages (`/treatments/[slug]`, `/doctors/[slug]`, etc.) with `aria-label="Breadcrumb"`.
5. **Medical-Compliance Footer:** 4-column structure (Treatments, Clinic & Credentials, 4 Branches + Hours, Patient Support) + Regulatory Strip (`Izin Operasional Klinik Utama Kemenkes RI`, `Anggota PDGI`, `Rekam Medis Elektronik SATUSEHAT`, `Kepatuhan UU PDP No. 27/2022`) + mandatory ethical clinical disclaimer.

---

## 4. EXHAUSTIVE PAGE-BY-PAGE WIREFRAME & CONTENT BLUEPRINT

Implement every page below with complete section hierarchy and zero dead ends:

### Page 1: `/` — Home
1. **Hospitality Hero (Asymmetric 60/40 Split):** Warm-authority headline (*"Perawatan Gigi Tanpa Cemas, Dirancang Seperti Studio Kesehatan Modern"* / *"Calm, Pain-Free Dentistry Designed Around Your Comfort"*), sub-copy, dual CTAs (`Book Appointment` + `Check Your Symptoms ↓`), and a floating **Live Trust Card** (`4.9★ · 3,420+ Reviews`, `Same-Day Emergency Available`, `0% Installment`).
2. **Trust & Anxiety-Relief Telemetry Strip (4-Col Hairline Grid):** `100% Class-B Autoclave` · `Pain-Free Micro-Anesthesia` · `Upfront Transparent Rates` · `18+ Verified Sp. Specialists`.
3. **Module 1 Embedded — Interactive Dental Concern & Symptom Triage Explorer:** Let visitors click the **Interactive SVG Dental Arch** or answer 3 quick questions to get an instant specialist + treatment recommendation with 1-click Booking handoff.
4. **Curated Treatments Bento Grid (4 Personas Served):** Tabs/Filters for *Preventive*, *Aesthetic & Ortho*, *Pain Relief*, and *Pediatric* linking directly to `/treatments/[slug]`.
5. **Module 4 Preview — Featured Clinical Before–After Case Slider:** Interactive 60fps drag comparison + link to full `/results`.
6. **Humanized Specialist Spotlight (3–4 Cards):** Natural portraits, specialty badge (`Sp.Pros`, `Sp.Ort`, `Sp.KG`, `Sp.KGA`), verified STR pill, branch tags, and 1-click `Book with Dr.` button → `/doctors/[slug]`.
7. **Module 5 Embedded — Interactive Pain-Free & Class-B Sterilization Walkthrough:** 4-stage interactive clinical transparency stepper.
8. **Transparent Pricing & Insurance Preview Strip:** Indicative starting prices + Insurance/Cashless TPA partner badges + CTA to `/pricing` Estimator.
9. **4-Branch Locations Strip:** Live Open/Closed status, address, parking info, and `Book at This Branch` CTA → `/locations`.
10. **Bottom Calm Conversion Band:** Dual action (`Schedule Visit Online` + `Chat WhatsApp Concierge`).

### Page 2: `/treatments` — Treatment Index
1. **Editorial Header + Quick Persona Filter Tabs:** `All`, `Preventive`, `Aesthetic & Ortho`, `Pain & Urgent`, `Pediatric`.
2. **Treatment Cards Grid (8 Procedures):** Duration, indicative Min–Max IDR range (`tabular-nums`), pain-comfort badge, assigned specialist title, `Explore Procedure →` (`/treatments/[slug]`), and `Book Now`.
3. **Embedded Symptom Triage CTA Banner:** "Not sure which treatment you need? Try our 30-second Symptom Explorer."

### Page 3: `/treatments/[slug]` — Clinical Procedure Detail Template
1. **Breadcrumb + Split Clinical Hero:** Procedure name, 2-sentence anxiety-free explanation, key clinical chips (`Duration: 60 min`, `Pain Level: Virtually Painless`, `Visits: 1–2`, `Specialist: drg. Sp.Pros`), indicative IDR range, and `Book This Treatment` CTA (pre-selects treatment in Booking Drawer).
2. **Who Is This For & What to Expect (Step-by-Step Clinical Timeline):** Clear 4-step journey (*Digital 3D Scan → Gentle Prep → Precision Procedure → Aftercare*).
3. **Comfort & Pain-Management Protocol Box:** Specific anesthesia & tech used (e.g., topical numbing gel + micro-needle + iTero 5D no-putty scan).
4. **Transparent Cost & 0% Installment Mini-Card:** Exact Min–Max IDR range, 3/6/12-month 0% estimate, link to full `/pricing` calculator.
5. **Eligible Specialists for This Treatment:** Auto-filtered doctor cards from the directory with direct booking buttons.
6. **Procedure-Specific FAQ Accordion** (4–5 realistic patient questions) + Bottom Booking CTA.

### Page 4: `/doctors` — Specialist Directory
1. **Header + Multi-Filter Bar:** Filter by **Specialty** (`All`, `Sp.Pros`, `Sp.Ort`, `Sp.KG`, `Sp.BM`, `Sp.KGA`, `Sp.Perio`) and **Branch** (`All Branches`, `Senopati`, `Pondok Indah`, `Menteng`, `BSD City`).
2. **Doctor Grid (6 Specialists):** Portrait, full title, verified `STR` badge, education, languages (`ID / EN`), weekly branch schedule summary, `View Profile` (`/doctors/[slug]`), and `Book with Doctor` (pre-selects doctor in Booking Drawer).
3. **Credential Verification Explainer Box:** Explains STR, SIP, and PDGI standards in plain language.

### Page 5: `/doctors/[slug]` — Individual Doctor Profile Template
1. **Breadcrumb + Doctor Hero:** Portrait, full clinical title, specialty college badge (`IPROSI`, `IKORTI`, etc.), warm personal philosophy quote (humanizing the doctor), languages, and `Book Consultation with [Doctor]` CTA.
2. **Verified Regulatory Credentials Panel:** `STR Number` (`tabular-nums`), per-branch `SIP Numbers`, Medical Education & Residency, Clinical Focus Areas.
3. **Weekly Multi-Branch Practice Schedule Table:** Clear day/branch/hours grid with 1-click slot booking.
4. **Procedures Performed** (links to `/treatments/[slug]`) + **Related Clinical Cases** (from `/results`).

### Page 6: `/results` — Clinical Before–After Gallery
1. **Header + Ethical Clinical Consent Notice:** Explains that all clinical cases are documented with explicit patient informed consent (`Informed Consent Medis`) and unedited clinical lighting.
2. **Module 4 Full — Filterable Case Archive (`By Treatment`, `By Concern`, `By Duration`)** with interactive **60fps Before–After Drag Slider** on each featured case card, displaying: Duration, Visits Count, Attending Specialist (linked to `/doctors/[slug]`), Anonymized Case Protocol Summary, and `Book Similar Consultation` CTA.
3. **Verified Patient Stories Grid:** Empathetic testimonials focused on anxiety relief (*"I hadn't seen a dentist in 6 years out of fear..."*).

### Page 7: `/pricing` — Transparent Rates, Insurance & Estimator
1. **Header:** "No Surprise Bills. Ever." Transparent pricing philosophy.
2. **Module 3 Full — Interactive Treatment Cost, Package & 0% Installment Estimator:** Full multi-procedure calculator with quantity, complexity toggle, bundle discount, Insurance/TPA lookup, Min–Max IDR output, 0% installment breakdown, and 1-click `Bring Estimate to Booking`.
3. **Complete Rate Card Accordion Table:** Categorized transparent Min–Max rates for all 8 treatments + diagnostics (Panoramic X-Ray, CBCT 3D, Consultation).
4. **Insurance, Cashless TPA & Payment Partners Section:** Searchable/filterable partner badges (`AdMedika`, `Allianz`, `Prudential`, `AXA Mandiri`, `Cigna`, `Bupa Global`, `BCA/Mandiri/BNI 0% Cicilan`) + clear cashless vs. reimbursement guide.

### Page 8: `/locations` — Multi-Branch Directory
1. **Header + Branch Switcher Tabs (`Senopati`, `Pondok Indah`, `Menteng`, `BSD City`).**
2. **Detailed Branch Cards Grid (All 4 Branches):**
   - **Live Open/Closed Status Pill** (computed dynamically against WIB hours or clear schedule indicator).
   - Full address, parking & MRT/access notes, clinic facilities tags (`CBCT 3D`, `Kids Sensory Room`, `Valet`), Branch Clinic License (`Izin Operasional`), resident specialists list, `Get Directions` link, and `Book at This Branch` CTA.

### Page 9: `/about` — Clinical Philosophy, Tech & Sterilization
1. **Editorial Brand Story Hero:** Why ALBA exists — replacing clinical coldness with hospitality calm and evidence-based dentistry.
2. **Module 5 Full — Interactive Pain-Free & Class-B Sterilization Assurance Walkthrough:** 4-stage interactive transparency module.
3. **Clinical Technology Stack Grid (4 Pillars):** `CBCT 3D Low-Dose Imaging`, `iTero 5D Intraoral Scanner (Zero Gagging)`, `Zeiss Dental Microscope`, `EMS AirFlow Guided Biofilm Therapy`.
4. **Regulatory & Data Privacy Compliance Ledger:** `Kemenkes RI Akreditasi Paripurna`, `SATUSEHAT / RME`, `UU PDP Indonesia Data Protection`.

### Page 10: `/book` (+ Global Slide-Over Booking Drawer)
- Hosts **Module 2 Full — Smart Multi-Branch Appointment Scheduling Engine** in both a dedicated full-page experience (`/book`) and a slide-over drawer accessible from any CTA across the site via `BookingContext`.

---

## 5. SIGNATURE INTERACTIVE MODULES — ALGORITHMS, FORMULAS & STATE LOGIC

### Module 1: Interactive Dental Concern & Symptom Triage Explorer
*Hosted on: `/` (Home) & accessible from `/treatments`*
- **Dual Input UX:**
  1. **Interactive SVG Dental Arch Selector:** Clickable clean anatomical zones: `front-aesthetic` (Front Teeth / Smile Zone), `molars-chewing` (Back Molars / Chewing), `gums` (Gums & Breath), `jaw-bite` (Alignment / Bite / Wisdom Area).
  2. **3-Question Guided Intake:**
     - `Q1: Primary Concern` (`toothache`, `stains-yellow`, `chipped-gaps`, `crooked-bite`, `bleeding-gums`, `missing-tooth`, `wisdom-pain`, `kids-checkup`)
     - `Q2: Pain / Urgency Level` (Slider `1` = No Pain/Routine → `5` = Severe Throbbing/Swelling/Trauma)
     - `Q3: Primary Goal` (`relief`, `aesthetic`, `preventive`, `pediatric`)
- **Deterministic Weighted Scoring & Emergency Override Algorithm:**
```typescript
export interface TriageInput {
  archZone: 'front-aesthetic' | 'molars-chewing' | 'gums' | 'jaw-bite';
  concern: string;
  painLevel: 1 | 2 | 3 | 4 | 5;
  hasSwellingOrTrauma: boolean;
  goal: 'relief' | 'aesthetic' | 'preventive' | 'pediatric';
}

export interface TriageResult {
  isEmergency: boolean;
  urgencyBanner?: string;
  rankedTreatments: Array<{
    treatmentSlug: string;
    matchScore: number; // 0-100
    recommendedSpecialistRole: string;
    matchedDoctorSlug: string;
    durationMinutes: number;
    comfortProtocol: string;
    priceRangeIdr: [number, number];
  }>;
}

// Rule 1: Emergency Override
// If painLevel >= 4 || hasSwellingOrTrauma === true:
//   isEmergency = true
//   Surface Same-Day Emergency Slot banner + Direct Clinic Call/WhatsApp + Prioritize 'root-canal' or 'wisdom-tooth-surgery' (score 98).
//
// Rule 2: Deterministic Weighting (0–100)
//   Base Score = ConcernDirectMatch (+55) + ArchZoneAffinity (+20) + GoalAlignment (+15) + PainModifier (+10)
//   Sort descending and return Top 2 recommended treatments.
```
- **1-Click Booking Handoff:** Clicking **`Book Recommended Visit`** populates `BookingContext` with `{ treatmentSlug, doctorSlug, isEmergency, triageNotes }` and immediately opens the Booking Drawer at the optimal step.

---

### Module 2: Smart Multi-Branch Appointment Scheduling Engine (Slot Allocation & Sterilization Buffer Algorithm)
*Hosted on: `/book` & Global Slide-Over Drawer*
- **5-Step Progressive State Machine:**
  `Step 1: Branch` → `Step 2: Treatment (sets duration block)` → `Step 3: Specialist (auto-filtered by treatment eligibility + branch)` → `Step 4: Date & Dynamic Time Slot` → `Step 5: Patient Details & Confirmation`.
- **Exact Slot Generation & Sterilization Buffer Algorithm:**
  Every appointment requires `TreatmentDurationMinutes` (`30 | 45 | 60 | 90`) PLUS `MandatorySterilizationBufferMinutes = 15` (Class-B room turnaround).
```typescript
const STERILIZATION_BUFFER_MIN = 15;
const SLOT_STEP_MIN = 15; // Candidate start times every 15 mins

export interface TimeInterval {
  startMin: number; // minutes from midnight, e.g. 09:00 = 540
  endMin: number;
}

export function generateAvailableSlots(
  shiftWindow: TimeInterval,           // e.g., { startMin: 540, endMin: 1200 } (09:00–20:00)
  treatmentDurationMin: number,        // 30 | 45 | 60 | 90
  bookedIntervals: TimeInterval[],     // existing bookings (each already occupies duration + 15m buffer)
  currentTimeMin?: number              // if booking for today, enforce +60 min lead time
): Array<{ startMin: number; label: string; status: 'available' | 'booked' }> {
  const totalBlock = treatmentDurationMin + STERILIZATION_BUFFER_MIN;
  const slots = [];

  for (let t = shiftWindow.startMin; t + treatmentDurationMin <= shiftWindow.endMin; t += SLOT_STEP_MIN) {
    if (currentTimeMin && t < currentTimeMin + 60) continue;

    const candidateEndWithBuffer = t + totalBlock;
    const hasConflict = bookedIntervals.some(
      (b) => t < b.endMin && candidateEndWithBuffer > b.startMin
    );

    slots.push({
      startMin: t,
      label: formatMinutesToWIB(t), // e.g., "10:30 WIB"
      status: hasConflict ? 'booked' : 'available',
    });
  }
  return slots;
}
```
- **Smart Fallback Recommendations:** If the selected doctor/day has `0` available slots, automatically compute and surface:
  1. **`Next Available Slot`** for the same doctor on the nearest upcoming date.
  2. **`Fastest Specialist`** eligible for the same treatment at the same branch today/tomorrow.
- **Deterministic Booking Confirmation Output:**
  - Generates unique Booking Code: `ALB-{BRANCH_CODE}-2026-{4_DIGIT_HASH}` (e.g., `ALB-SNP-2026-4819`).
  - **`.ics` Calendar File Generator:** Real client-side `Blob` download (`text/calendar;charset=utf-8`) compatible with Apple Calendar & Google Calendar.
  - **Pre-Visit Prep Checklist:** Dynamic checklist tailored to chosen treatment (e.g., *"Avoid dark coffee/tea 24h after Laser Whitening"* or *"Bring prior panoramic X-ray if available"*).
  - **Structured WhatsApp Confirmation Deep-Link:** `https://wa.me/6281194008820?text=...` pre-populated with Booking Code, Branch, Treatment, Doctor, Date, and Slot.

---

### Module 3: Transparent Treatment Cost, Package & 0% Installment Estimator
*Hosted on: `/pricing` (and mini-version on `/treatments/[slug]`)*
- **Interactive Controls:**
  - Multi-select procedure builder (add/remove treatments, adjust quantity per tooth/arch/visit).
  - Complexity Tier toggle: `Standard Clinical Case (1.0x)` vs. `Complex Clinical Case (1.25x)`.
  - **Insurance / Cashless TPA Partner Lookup:** Instant search bar for Indonesian & expat insurers (`Allianz`, `Prudential`, `AXA Mandiri`, `AdMedika`, `Bupa Global`, `Cigna`, `AIA`, `Manulife`) showing `Cashless Available` vs. `Reimbursement Supported` + coverage note (Preventive/Restorative typically covered; Pure Aesthetic like Veneers/Whitening self-pay).
- **Exact Financial Calculation Formula:**
```typescript
// For each selected item i:
// itemMin_i = baseMin_i * qty_i * (complexity === 'complex' ? 1.15 : 1.0)
// itemMax_i = baseMax_i * qty_i * (complexity === 'complex' ? 1.25 : 1.0)
//
// Subtotal:
// rawMin = sum(itemMin_i), rawMax = sum(itemMax_i)
//
// Multi-Procedure Bundle Discount Rule:
// If distinctProceduresCount >= 2 OR totalUnits >= 4 (e.g., 4+ Veneers):
//   bundleDiscountPct = 0.08 (8% Studio Care Bundle)
// Else:
//   bundleDiscountPct = 0
//
// Final Honest Clinical Estimate Range:
// estMin = Math.round(rawMin * (1 - bundleDiscountPct))
// estMax = Math.round(rawMax * (1 - bundleDiscountPct))
//
// 0% Installment Eligibility (Min Threshold: Rp 3.000.000):
// Tenors: 3 months (min Rp 3jt), 6 months (min Rp 6jt), 12 months (min Rp 12jt)
// monthlyMin = Math.round(estMin / tenor)
// monthlyMax = Math.round(estMax / tenor)
```
- **Mandatory Non-Binding Disclaimer:** Display clearly beneath every total in both `ID` & `EN`: *"Estimasi ini bersifat indikatif dan tidak mengikat. Rencana perawatan serta biaya pasti akan dikonfirmasi dokter setelah pemeriksaan klinis & foto Rontgen/3D Scan."*

---

### Module 4: 60fps Clinical Before–After Case Comparison & Filter Engine
*Hosted on: `/results` & preview on `/` (Home)*
- **Filters:** `By Treatment` (`All`, `Porcelain Veneers`, `Clear Aligners`, `Laser Whitening`, `Implants`) + `By Concern` (`Gaps`, `Discoloration`, `Crowding`, `Worn Teeth`).
- **60fps Zero-Layout-Thrashing Slider Implementation:**
  - Use `PointerEvents` (`onPointerDown`, `onPointerMove`, `onPointerUp`) + `setPointerCapture` for buttery desktop drag and mobile touch scrubbing.
  - Reveal the "Before" layer strictly via CSS `clip-path: inset(0 ${100 - position}% 0 0)` — zero width reflows.
  - Full keyboard accessibility (`role="slider"`, `aria-valuemin={0}`, `aria-valuemax={100}`, `aria-valuenow={position}`, Left/Right arrow keys).
- **Ethical Case Metadata Card:** Treatment Tag, Total Duration (`3 Weeks` / `8 Months`), Visit Count (`2 Visits`), Attending Specialist link (`/doctors/[slug]`), Anonymized Case Protocol Summary, and **`Verified Informed Consent`** badge.

---

### Module 5: Interactive Pain-Free & Class-B Sterilization Assurance Walkthrough
*Hosted on: `/about` & `/` (Home)*
- Interactive 4-stage horizontal/vertical stepper with crisp inline SVG technical schematics:
  1. **`01` Digital 3D Intraoral Scan (No Gagging Putty):** iTero 5D optical scan in 3 minutes; zero uncomfortable impression trays.
  2. **`02` Painless Micro-Anesthesia Protocol:** Warm topical numbing gel + ultra-fine micro-needle delivery + noise-canceling headphones & ceiling cinema.
  3. **`03` European Class-B Vacuum Autoclave (5-Stage):** Ultrasonic Enzymatic Wash → Thermal Disinfection → Sealed Sterilization Pouch → 134°C Fractionated Vacuum Autoclave → Chemical Indicator Strip Verification opened in front of the patient.
  4. **`04` Digital Post-Care & SATUSEHAT RME:** Automated 24-hour nurse check-in via WhatsApp + encrypted Electronic Medical Record.

---

## 6. REGULATORY COMPLIANCE, COPYWRITING & SEO ARCHITECTURE

### 6.1 Indonesian Healthcare Compliance Rules
- Display **STR** & per-branch **SIP** clearly on doctor profiles and clinic footers.
- Reference **PDGI** and official specialist colleges (`IKORTI`, `IKORGI`, `PABMI`, `IPROSI`, `IPERI`, `IDGAI`).
- Include **UU PDP (No. 27 Tahun 2022)** patient privacy consent checkbox on Step 5 of the Booking Engine.
- Never use prohibited medical advertising claims (no *"100% tanpa rasa sakit selamanya"*, no *"hasil permanen dijamin"*, no unconsented photos).

### 6.2 Bilingual (`ID` / `EN`) Copywriting Tone
- **Bahasa Indonesia (Default):** Warm, empathetic, urban-professional, jargon-free (*"Scaling AirFlow Tanpa Ngilu"*, *"Bukan salah Anda jika sudah lama tidak ke dokter gigi — kami di sini untuk membantu tanpa menghakimi."*).
- **English (Expat & International):** Refined hospitality clarity (*"Judgment-Free Checkups"*, *"Upfront Estimates, Zero Bill Shock"*, *"Book Your Calm Visit"*).

### 6.3 Core TypeScript & Zod Contracts
Define strongly typed schemas in `src/lib/schemas.ts` (using `zod`):
- `TreatmentSchema`, `DoctorSchema`, `BranchSchema`
- `TriageInputSchema`, `AppointmentBookingSchema` (validating Indonesian phone format `/^(\+62|62|0)8[1-9][0-9]{6,10}$/`, email, branchId, treatmentSlug, doctorSlug, date, slotStartMin, and mandatory `uuPdpConsent: z.literal(true)`).

### 6.4 Local Healthcare SEO (`JSON-LD`)
Inject valid `application/ld+json` structured data for `Dentist` / `MedicalClinic` (with 4 branch locations, opening hours, aggregateRating `4.9`), `Physician` (on `/doctors/[slug]`), `MedicalProcedure` (on `/treatments/[slug]`), and `FAQPage`.

---

## 7. PHASED EXECUTION PLAN FOR AI STUDIO

Execute this build systematically without cutting corners:

- **Phase 1 — Foundation, Design Tokens & Bilingual i18n:** Set up Tailwind theme tokens (`#FAF9F6`, `#1E4D44`, `#A68657`), Google Fonts (`Fraunces`/`Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono` with `tabular-nums`), `LanguageContext` (`ID` / `EN` full dictionary), `BookingContext` (global Slide-Over Drawer state + triage/estimator handoff), and `src/data/` containing all 4 branches, 6 doctors, 8 treatments, 6 clinical before–after cases, and 8 insurance partners.
- **Phase 2 — Global Navigation & Core Shell:** Build the Top Utility Bar (with Emergency Trigger), Sticky Header with Structured Mega-Menu (*Concerns vs. Treatments*), Language Switcher, Mobile Sticky Thumb-Zone Bar (`WhatsApp` + `Book Visit`), Breadcrumbs, and Medical-Compliance Footer.
- **Phase 3 — All 5 Signature Interactive Modules:** Implement and verify:
  1. `SymptomTriageExplorer` (SVG dental arch + weighted scoring + emergency override + booking handoff)
  2. `SmartBookingEngine` (5-step flow + 15-min sterilization buffer slot generator + smart fallback + `.ics` download + WA deep-link)
  3. `CostInstallmentEstimator` (multi-procedure + complexity + 8% bundle discount + 0% installment + Insurance/TPA search)
  4. `BeforeAfterSlider` (60fps `PointerEvents` + `clip-path` + keyboard accessible)
  5. `SterilizationWalkthrough` (4-stage interactive clinical transparency stepper)
- **Phase 4 — All 8 Core Pages + 2 Dynamic Templates:** Wire `/`, `/treatments`, `/treatments/[slug]`, `/doctors`, `/doctors/[slug]`, `/results`, `/pricing`, `/locations`, `/about`, and `/book` with complete cross-linking and zero dead routes.
- **Phase 5 — Accessibility, Responsive QA & Build Verification:** Verify `>= 48px` mobile touch targets, `prefers-reduced-motion`, zero broken images, full `ID`/`EN` switching on every page, and ensure a clean production build with 0 errors.