# FerroHaat 2.0 - Scrap Metal Supply Chain Platform

## Project Overview
FerroHaat 2.0 is a comprehensive end-to-end scrap metal supply chain platform for Tata Steel's EAF operations. The platform supports multiple user roles and includes vendor management, lot tracking, quality testing, route optimization, inventory management, contract management, invoice generation, analytics, and incident reporting.

## Goals
- Scale supply from 35 KT/month to 75 KT/month
- Enforce rigorous A/B/C grading standards
- Reduce logistics costs through route optimization
- Enable full traceability for ESG compliance
- Formalize supplier network with tier classification

## Technology Stack
- **Frontend**: React 18, TypeScript, Vite, Wouter (routing)
- **Backend**: Express.js, Node.js
- **Database**: PostgreSQL (Neon)
- **ORM**: Drizzle
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Styling**: Tailwind CSS with Material Design 3
- **Object Storage**: Replit Object Storage for photo/video uploads
- **Authentication**: Replit Auth (OIDC)

## User Roles
1. **VENDOR**: Suppliers who create lots, view contracts and invoices
2. **HUB_OPERATOR**: Hub staff who manage gate operations, inventory, and dispatches
3. **QA_STAFF**: Quality testing personnel who perform chemistry analysis
4. **CONTROL_TOWER**: Oversight role with system-wide visibility
5. **ADMIN**: Full system access and configuration

## Project Structure

### Frontend (`client/src/`)
- **App.tsx**: Main routing with role-based access control
- **pages/**: All page components organized by feature
  - Landing page for unauthenticated users
  - Vendor pages: dashboard, lots, contracts, invoices
  - Hub operator pages: hub dashboard, gate operations, QA, inventory, dispatches
  - Control tower pages: control dashboard, vendors, all-lots, routes, analytics, incidents, settings
- **components/**: Reusable UI components
  - app-sidebar.tsx: Role-based navigation sidebar
  - ObjectUploader.tsx: File upload with Uppy
  - ui/: shadcn component library
- **hooks/**: Custom React hooks (useAuth)
- **lib/**: Utilities (queryClient, authUtils)

### Backend (`server/`)
- **index.ts**: Express server entry point with authentication
- **routes.ts**: 40+ secure REST API endpoints with role-based access control
- **storage.ts**: Complete data storage layer with Drizzle ORM
- **db.ts**: PostgreSQL database connection
- **vite.ts**: Vite development server integration

### Shared (`shared/`)
- **schema.ts**: Drizzle database schema and TypeScript types

## Design System
Following Material Design 3 principles with industrial color scheme:

### Colors
- **Primary**: Blue (#2563EB) for main actions
- **Grade Colors**: 
  - Grade A: Green (#22C55E)
  - Grade B: Amber (#FCD34D)
  - Grade C: Orange (#FB923C)
  - Rejected: Red (#EF4444)
- **Tier Colors**:
  - Bronze: #CD7F32
  - Silver: #C0C0C0
  - Gold: #FFD700
  - Platinum: #E5E4E2
- **Severity Colors**:
  - Low: Blue
  - Medium: Yellow
  - High: Orange
  - Critical: Red

### Typography
- **Sans**: Roboto for UI elements
- **Mono**: Roboto Mono for data/numeric displays

## Key Features

### 1. Vendor Management
- KYC verification (PAN, GSTIN, Aadhaar)
- Tier classification (Bronze/Silver/Gold/Platinum)
- Reliability scoring
- Performance tracking (Grade A %, On-time delivery %)

### 2. Lot Management
- Lot creation with pre-processing checklist
- **Pickup Scheduler**: Request timeslots (date, time window: MORNING/AFTERNOON/EVENING/FLEXIBLE, urgent flag)
- **Grade Simulator & Price Estimator**: Preview expected grade and pricing before submission
- Photo/video upload via Object Storage
- Status tracking (Created → Scheduled → In Transit → Gate In → QA In Progress → Graded → Processed → Dispatched)
- Quality grading with A/B/C classification
- **Rework/Upgrade Path**: Grade C lots can be reprocessed and retested for grade improvement

### 3. Quality Testing
- Chemistry analysis (Cu, Sn, Ni, Cr, Mo percentages)
- Bulk density measurement
- Contaminant inspection (coatings, galvanized, paint, oil, plastic, rubber)
- Visual inspection
- A/B/C/Rejected grade assignment with spec-compliant thresholds:
  - **Grade A**: Cu <0.06%, Sn <0.02%, combined <0.25%, density >85 lb/ft³, zero contaminants
  - **Grade B**: Cu <0.15%, Sn <0.05%, combined <0.50%, density 70-85 lb/ft³
  - **Grade C**: Cu <0.30%, Sn <0.08%, combined <0.60%, density 60-70 lb/ft³
- Certificate of Quality (CoQ) generation
- Rework tracking for grade improvement

### 4. Route Optimization
- Pickup scheduling
- Route planning
- Driver and vehicle assignment
- Distance and cost tracking

### 5. Inventory Management
- Bin allocation by grade
- FIFO tracking
- Capacity monitoring
- Inventory utilization metrics

### 6. Contract Management
- Long-Term Agreements (LTA)
- Committed Delivery Contracts (CDC)
- Spot purchases
- Index-linked pricing
- Quantity commitments with tolerances
- Payment terms by grade

### 7. Invoice & Payment
- Automated invoice generation
- Escrow milestone tracking (Gate In → QA Complete → CoQ Issued)
- Payment due dates
- Payment status tracking

### 8. Analytics Dashboard
- Monthly volume tracking
- Grade distribution
- Supplier performance metrics
- Logistics cost analysis
- Source type distribution

### 9. Incident Management
- Quality issues
- Safety incidents
- Compliance violations
- Severity classification (Low/Medium/High/Critical)
- Resolution tracking

## Development Progress

### ✅ Completed
1. **Infrastructure**: Project setup with Vite, TypeScript, Express
2. **Database**: PostgreSQL schema with 11 tables (vendors, lots, contracts, invoices, quality tests, routes, inventory bins, dispatches, incidents, gate operations, analytics)
3. **Design System**: Material Design 3 with industrial color scheme
4. **Authentication**: Replit Auth (OIDC) with multi-role support
5. **Frontend** (19 pages):
   - Landing, vendor dashboard, lot management, grade simulator
   - Hub dashboard, gate operations, QA, inventory, dispatches
   - Control tower, vendor management, routes, analytics, incidents
   - Role-based navigation sidebar
   - Object uploader for photos/videos
   - Role-based access control guards
   - Mobile-responsive design
   - data-testid attributes for testing
6. **Backend** (40+ API endpoints):
   - Complete storage layer with Drizzle ORM
   - Secure REST API with role-based access control
   - Vendor data isolation and ownership verification
   - Immutable field protection in PATCH endpoints
   - Comprehensive error handling
   - Zod validation for all requests

### 🔄 In Progress
1. Advanced feature implementation (IoT, GPS, ML)

### 📋 To Do
1. End-to-end testing
2. Deployment configuration

## API Endpoints (Planned)

### Authentication
- `GET /api/auth/user` - Get current user
- `GET /api/login` - Initiate login
- `GET /api/logout` - Logout

### Vendors
- `GET /api/vendor/me` - Get current vendor profile
- `GET /api/vendors` - List all vendors (Control Tower)
- `POST /api/vendors` - Create vendor
- `PATCH /api/vendors/:id` - Update vendor

### Lots
- `GET /api/lots` - List vendor's lots
- `GET /api/lots/all` - List all lots (Control Tower)
- `GET /api/lots/recent` - Recent lots
- `GET /api/lots/:id` - Get lot details
- `POST /api/lots` - Create lot
- `PATCH /api/lots/:id` - Update lot
- `GET /api/lots/:id/grade` - Get lot grade
- `GET /api/lots/:id/coq` - Get Certificate of Quality

### Quality Testing
- `GET /api/qa/pending` - Pending QA lots
- `GET /api/qa/tests` - Recent quality tests
- `POST /api/qa/tests` - Submit quality test

### Gate Operations
- `GET /api/gate/pending` - Pending gate-in lots
- `POST /api/gate/process` - Process gate-in

### Inventory
- `GET /api/bins` - List inventory bins
- `POST /api/bins` - Create bin
- `PATCH /api/bins/:id` - Update bin

### Routes
- `GET /api/routes` - List routes
- `POST /api/routes` - Create route
- `PATCH /api/routes/:id` - Update route

### Contracts
- `GET /api/contracts` - List vendor contracts
- `POST /api/contracts` - Create contract
- `PATCH /api/contracts/:id` - Update contract

### Invoices
- `GET /api/invoices` - List vendor invoices
- `POST /api/invoices` - Generate invoice
- `PATCH /api/invoices/:id` - Update invoice

### Analytics
- `GET /api/analytics` - Get analytics data
- `GET /api/hub/stats` - Hub statistics
- `GET /api/control/stats` - Control tower statistics

### Incidents
- `GET /api/incidents` - List incidents
- `POST /api/incidents` - Report incident
- `PATCH /api/incidents/:id` - Update incident

### Object Storage
- `POST /api/objects/upload` - Get upload URL
- `GET /api/objects/:key` - Get object URL

## Testing Strategy
- Unit tests for utility functions and business logic
- Integration tests for API endpoints
- E2E tests using Playwright for critical user flows
- All interactive elements have data-testid attributes

## Deployment
- Development: Replit development environment
- Production: Replit Deployments with custom domain
- Database: PostgreSQL (Neon) with automatic backups
- Object Storage: Replit Object Storage for user uploads

## User Preferences
None specified yet.

## Recent Changes
**2025-10-30**: 
- **Pickup Scheduler Feature Complete**:
  - Added pickup scheduling to lot creation form (requestedDate, timeWindow, urgentPickup flag)
  - Uses existing pickupSlot jsonb field for storage
  - Date validation prevents past dates
  - Time windows: MORNING (6-10 AM), AFTERNOON (11-3 PM), EVENING (4-8 PM), FLEXIBLE
  - Urgent flag for <24hr pickup requests
  - Full data-testid coverage for E2E testing
- **Grade Simulator & Price Estimator Complete**:
  - New `/grade-simulator` page accessible only to VENDOR role
  - Spec-compliant grading algorithm (Section 3.1):
    - Grade A: Cu <0.06%, Sn <0.02%, combined <0.25%, density >85 lb/ft³, zero contaminants
    - Grade B: Cu <0.15%, Sn <0.05%, combined <0.50%, density 70-85 lb/ft³
    - Grade C: Cu <0.30%, Sn <0.08%, combined <0.60%, density 60-70 lb/ft³
    - Rejected: Fails Grade C thresholds
  - Price calculation: Base ₹15,000/tonne with grade adjustments (+15% A, +5% B, -10% C, -30% Rejected)
  - Interactive UI with chemistry inputs (Cu, Sn, Ni, Cr, Mo), density, weight, contaminants
  - Real-time feedback with grade preview, reasons, recommendations, price breakdown
  - Added to vendor sidebar with Calculator icon
- **Rework/Upgrade Path Schema Foundation**:
  - Added `reworkHistory` jsonb field to lots table
  - Tracks processing actions (SHEAR, BALE, SHRED) and grade changes
  - Structure: {timestamp, previousGrade, processingAction, newGrade, operatorId}
  - Foundation ready for QA UI implementation
- **Bug Fixes**:
  - Fixed photo upload regression in create-lot.tsx (Response.json() handling)
  - Fixed TypeScript errors in quality-testing.tsx (removed non-existent QualityTest type)
  - Corrected display logic for recently tested lots

**2025-10-29**: 
- **Route Optimization Feature Complete**: 
  - Nearest-neighbor algorithm with Haversine distance calculation
  - Vehicle capacity handling (default 20 tonnes) with multi-trip support
  - Backhaul matching for cost savings on return trips
  - Comprehensive metrics: distance, fuel, cost, duration, carbon emissions, cost per tonne
  - Full UI with lot selection, optimization visualization, and route sequence display
  - End-to-end tested with verified metrics and capacity warnings
- **Critical Bug Fixes**:
  - **OIDC Role Persistence**: Fixed `server/replitAuth.ts` to store role claim from OIDC in database (previously all users defaulted to VENDOR)
  - **/onboarding Route Protection**: Added RoleGuard allowing only VENDOR role users to access onboarding page
  - **Status Case Mismatch**: Fixed route optimizer to filter for 'SCHEDULED' (uppercase) matching database convention
- **Testing**: Complete E2E test coverage for route optimization with CONTROL_TOWER authentication

**2025-10-28**: 
- **Frontend Complete**: 18 pages with role-based access control, Material Design 3 styling, Object Storage integration
- **Backend Complete**: 40+ secure REST API endpoints with comprehensive validation and error handling
- **Security Hardening**: 
  - All immutable foreign keys protected (vendorId, contractId, lotId, binIds, etc.)
  - Vendor data isolation enforced across all endpoints
  - Role-based authorization on all privileged operations
  - All storage operations wrapped in try/catch blocks
  - Vendor self-registration with role validation and duplicate prevention
- **Database**: PostgreSQL schema pushed successfully with 11 tables and full relations
- **Analytics Implementation**: Real-time calculations from database
  - Monthly volume, active suppliers, grade distribution (90-day rolling)
  - Hub statistics (gate-in, QA pending, inventory, dispatches)
  - Control tower statistics (vendors, lots, routes, grade metrics)
  - Logistics cost per tonne from route optimization data
- **Vendor Onboarding**: Complete self-service registration flow
  - VENDOR-only access with client and server guards
  - Automatic redirect to onboarding for new vendors
  - Duplicate profile prevention
