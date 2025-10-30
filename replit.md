# FerroHaat 2.0 - Scrap Metal Supply Chain Platform

## Overview
FerroHaat 2.0 is an end-to-end scrap metal supply chain platform for Tata Steel's EAF operations. It aims to scale supply, enforce grading standards, reduce logistics costs, enable full traceability for ESG compliance, and formalize the supplier network. The platform supports multiple user roles including vendors, hub operators, QA staff, control tower personnel, and administrators.

## User Preferences
None specified yet.

## System Architecture

### UI/UX Decisions
The platform follows Material Design 3 principles with an industrial color scheme.
- **Primary Color**: Blue (#2563EB)
- **Grade Colors**: Grade A (Green), Grade B (Amber), Grade C (Orange), Rejected (Red)
- **Tier Colors**: Bronze, Silver, Gold, Platinum
- **Severity Colors**: Low (Blue), Medium (Yellow), High (Orange), Critical (Red)
- **Typography**: Roboto for UI, Roboto Mono for data/numeric displays.
- **Responsive Design**: Mobile-responsive across all pages.

### Technical Implementations
- **Frontend**: React 18, TypeScript, Vite, Wouter for routing, shadcn/ui (Radix UI primitives) for components, Tailwind CSS for styling.
- **Backend**: Express.js, Node.js with 40+ secure REST API endpoints featuring role-based access control, comprehensive error handling, and Zod validation.
- **Database**: PostgreSQL (Neon) managed with Drizzle ORM.
- **Object Storage**: Replit Object Storage for photo/video uploads.
- **Authentication**: Replit Auth (OIDC) with multi-role support.
- **Development Environment**: Replit.

### Feature Specifications
1.  **Vendor Management**: KYC verification, automated reliability scoring (Grade A %, On-Time Delivery, Dispute Rate, Safety Score), automatic tier classification (Bronze, Silver, Gold, Platinum), and **Training & SOP Tracking** (11 modules across Safety/Pre-processing/Quality/Compliance categories with prerequisite enforcement, expiry tracking, and compliance dashboard).
2.  **Lot Management**: Lot creation with pre-processing checklist, pickup scheduler (date, time window, urgent flag), grade simulator & price estimator, photo/video upload, and status tracking. Includes a rework/upgrade path for Grade C lots.
3.  **Quality Testing**: Chemistry analysis (Cu, Sn, Ni, Cr, Mo), bulk density, contaminant inspection, visual inspection, A/B/C/Rejected grade assignment based on spec-compliant thresholds, and Certificate of Quality (CoQ) generation.
4.  **Route Optimization**: Pickup scheduling, route planning, driver/vehicle assignment, distance/cost tracking, nearest-neighbor algorithm with Haversine distance, vehicle capacity handling, and backhaul matching.
5.  **Inventory Management**: Bin allocation by grade, FIFO tracking, capacity monitoring, and utilization metrics.
6.  **Contract Management**: Support for Long-Term Agreements (LTA), Committed Delivery Contracts (CDC), spot purchases, index-linked pricing (ARGUS, PLATTS, CUSTOM), quantity commitments, and payment terms by grade. **Auto-Pricing Engine**: Dynamic pricing with index-linked rates, grade premiums/discounts (A: +10%, B: 0%, C: -15%), distance-based freight calculation with fuel surcharge, and Control Tower endpoints for price recalculation and market index updates.
7.  **Invoice & Payment**: Automated invoice generation, escrow milestone tracking, and payment status tracking.
8.  **Analytics Dashboard**: Monthly volume, grade distribution, supplier performance, logistics cost analysis, and source type distribution.
9.  **Incident Management**: Tracking of quality issues, safety incidents, compliance violations with severity classification and resolution tracking.
10. **Live Price Tracking**: Real-time scrap metal prices across 21 types (HMS I/II, Cast Iron, Copper, Brass, Aluminum, Stainless Steel, E-Waste) with category filtering, regional rates (Punjab-Haryana, Delhi NCR, National), percentage change indicators, and market source attribution.
11. **Scrap Yards Network**: Hub and spoke network with 15 locations including main hub (Ludhiana), 4 regional hubs, 5 scrap yards, 6 collection centers across 6 regional clusters with distance calculations, facility information, operating hours, capacity metrics, and contact details.

### System Design Choices
-   **Role-Based Access Control**: Implemented at both frontend (navigation, page access) and backend (API endpoints).
-   **Data Isolation**: Vendor data isolation and ownership verification enforced.
-   **Immutability**: Immutable foreign keys and critical fields are protected.
-   **Testing Strategy**: Unit tests, integration tests for APIs, and E2E tests using Playwright with `data-testid` attributes.

## Recent Changes
**2025-10-30** (Latest):
- **Live Price Tracking & Scrap Yards Features Complete**:
  - **Live Price Tracking** - Inspired by iscrapapp.com with comprehensive market data:
    - 21 metal types across 4 categories (Ferrous, Non-Ferrous, Stainless, Electronics)
    - Real-time prices based on October 2025 Indian market rates (ScrapC, ScrapZo, NMO India)
    - Category filtering (All/Ferrous/Non-Ferrous/Stainless/Electronics)
    - Price change indicators with percentage trends
    - Regional pricing for Punjab-Haryana, Delhi NCR, National markets
    - API endpoints: GET /api/prices, GET /api/prices/:id
    - Accessible to all authenticated users
  - **Scrap Yards Nearby** - Hub & Spoke network visualization:
    - 15 locations across Punjab-Haryana belt with accurate coordinates
    - Main hub in Ludhiana (0 km baseline)
    - Regional hubs in Chandigarh-Tricity, Panipat-Sonipat, Mayapuri (Delhi NCR), Ghaziabad
    - Scrap yards and collection centers across 6 regional clusters
    - Distance calculations from main hub using Haversine formula
    - Facility details (weighbridge, testing lab, storage, processing, security)
    - Operating hours, capacity, contact information
    - API endpoints: GET /api/scrap-yards, GET /api/scrap-yards/nearby, GET /api/scrap-yards/:id
    - Regional filtering: Ludhiana, Tricity, Ropar-Jalandhar, Panipat-Sonipat, Ambala-Yamunanagar, Delhi NCR
  - New navigation section "Market Info" in sidebar for all user roles
  - All endpoints protected with authentication middleware
  - Unit-aware price display (₹/kg or ₹/ton based on data)
  - Bug fix: Enhanced upsertUser to handle existing email conflicts (now checks by email first, updates if exists, inserts if new)
  - End-to-end tested with Playwright: All filters, navigation, and data display verified
- **All 7 Advanced Features Complete**:
  1. ✅ Pickup Scheduler - Integrated into lot creation with date/time windows and urgent flag
  2. ✅ Grade Simulator - Real-time chemistry preview with pricing estimates before submission
  3. ✅ Rework Schema - reworkHistory field ready for Grade C lot upgrade tracking
  4. ✅ Reliability Scoring - Weighted metrics (40/30/20/10) with automatic tier assignment
  5. ✅ Auto-Pricing Engine - Index-linked pricing with grade premiums and distance-based freight
  6. ✅ Training & SOP Tracking - 11 modules with prerequisites, expiry, and compliance dashboard
  7. ✅ Claims & Disputes - Leverages existing incident management (PAYMENT_DISPUTE type)
- All features architect-reviewed and approved
- Application running successfully on port 5000 with all API endpoints operational

**2025-10-30** (Continued):
- **Training & SOP Tracking Complete**:
  - 11 training modules defined across 4 categories:
    - Safety: Basic Safety, Fire Safety, PPE Usage, Chemical Handling (4 modules)
    - Pre-processing: Depollution, Segregation, Sizing SOPs (3 modules)
    - Quality: Quality Standards, Grading Criteria (2 modules)
    - Compliance: GST, Environmental Compliance (2 modules)
  - Mandatory vs optional module classification
  - Prerequisite enforcement (e.g., Fire Safety requires Basic Safety first)
  - Automatic expiry tracking with configurable renewal periods:
    - Safety modules: 180-365 day renewals
    - SOP modules: No expiry (one-time completion)
    - Compliance modules: 365 day renewals
  - Comprehensive tracking:
    - Overall completion percentage
    - Mandatory completion percentage
    - Expired modules list
    - Missing mandatory modules
    - Modules up for renewal (expiring within 30 days)
  - API endpoints:
    - GET /api/training/modules - List all or mandatory-only modules
    - GET /api/vendors/:id/training - View vendor training status
    - POST /api/vendors/:id/training/complete - Record completion (Control Tower only)
    - GET /api/training/compliance - System-wide compliance overview
  - Vendors can view their own training status
  - Control Tower can record completions and view compliance dashboard
  - Implemented in `server/trainingTracking.ts` with JSONB storage in vendors table

**2025-10-30** (Continued):
- **Auto-Pricing Engine Complete**:
  - Dynamic pricing calculation based on contract index links (ARGUS, PLATTS, CUSTOM, FIXED)
  - Current market indices: ARGUS: 24,500 INR/tonne, PLATTS: 24,200, CUSTOM: 25,000
  - Grade-based premiums/discounts: Grade A +10%, B 0%, C -15%, Rejected -100%
  - Distance-based freight calculation with tiered rates:
    - 0-50km: 3.5 INR/km/tonne
    - 51-150km: 3.2 INR/km/tonne
    - 151-300km: 2.8 INR/km/tonne
    - 300+km: 2.5 INR/km/tonne
    - 15% fuel surcharge applied to all freight
    - Minimum freight charge: 500 INR
  - Pricing formula: (Base Rate + Grade Bonus) × Weight + Freight = Total Estimate
  - API endpoints for Control Tower/Admin:
    - GET /api/lots/:id/pricing - Calculate price estimate for lot
    - POST /api/lots/:id/pricing/recalculate - Update lot with new pricing
    - POST /api/lots/pricing/recalculate-all - Bulk recalculate all graded lots
    - GET /api/pricing/indices - View current market indices
    - POST /api/pricing/indices/:source - Update market index (Admin only)
  - Implemented in `server/pricingEngine.ts` with full database integration
  - Vendors can view pricing for their own lots, Control Tower can recalculate all

- **Reliability Scoring Algorithm Complete**:
  - Created comprehensive scoring system calculating vendor performance metrics
  - Grade A Percentage: Tracks % of lots achieving Grade A (last 90 days)
  - On-Time Delivery: Calculates % of pickups within requested time window
  - Dispute Rate: Measures invoice disputes via payment-related incidents
  - Safety Score: Tracks safety incidents with 10-point deduction per incident
  - Overall Reliability Score: Weighted formula (40% grade + 30% on-time + 20% disputes + 10% safety)
  - Automatic tier assignment: Platinum (90+/80% A), Gold (80+/60% A), Silver (70+/40% A), Bronze (below)
  - API endpoints for Control Tower:
    - GET /api/vendors/:id/reliability - View vendor metrics
    - POST /api/vendors/:id/reliability/recalculate - Update single vendor
    - POST /api/vendors/reliability/recalculate-all - Bulk update all vendors
  - Implemented in `server/reliabilityScoring.ts` with full database integration
  - All calculations based on 90-day rolling window for current performance

**2025-10-30**: 
- **Pickup Scheduler Feature Complete**:
  - Added pickup scheduling to lot creation form (requestedDate, timeWindow, urgentPickup flag)
  - Uses existing pickupSlot jsonb field for storage
  - Date validation prevents past dates
  - Time windows: MORNING (6-12), AFTERNOON (12-18), EVENING (18-21), FLEXIBLE
  - Urgent pickup flag for priority routing
  - Integrated into lot creation workflow
- **Grade Simulator Complete**:
  - Real-time chemistry-based grade preview before lot submission
  - Implements spec-compliant thresholds (Cu ≤0.35%, Sn ≤0.04%, combined residuals ≤0.50% for Grade A)
  - Price estimation based on contract grade bands
  - Recommendation engine suggests lot submission worthiness
  - Vendor-only access with comprehensive UI
- **Rework Schema Added**:
  - Added reworkHistory field to lots table (jsonb)
  - Tracks Grade C lot reprocessing: timestamp, previousGrade, processingAction, newGrade, operatorId
  - Foundation for quality improvement workflow
  - QA UI implementation pending (next phase)
- **Bug Fixes**:
  - Fixed photo upload Response.json() handling
  - Fixed lot creation decimal type validation (estimatedWeight as string)
  - Fixed quality testing TypeScript errors

## External Dependencies
-   **Database**: PostgreSQL (Neon)
-   **Object Storage**: Replit Object Storage
-   **Authentication**: Replit Auth (OIDC)