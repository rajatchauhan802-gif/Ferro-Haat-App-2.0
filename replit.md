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
- **index.ts**: Express server entry point
- **routes.ts**: API route handlers (TO BE IMPLEMENTED)
- **storage.ts**: Data storage layer (TO BE IMPLEMENTED)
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
- Photo/video upload via Object Storage
- Status tracking (Created → Scheduled → In Transit → Gate In → QA In Progress → Graded → Processed → Dispatched)
- Quality grading with A/B/C classification

### 3. Quality Testing
- Chemistry analysis (Cu, Sn, Ni, Cr percentages)
- Visual inspection
- A/B/C/Rejected grade assignment
- Certificate of Quality (CoQ) generation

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
1. Project infrastructure setup
2. Database schema definition
3. Design guidelines with Material Design 3
4. Tailwind configuration with industrial colors
5. Authentication system with multi-role support
6. Comprehensive frontend components:
   - All 18 page components
   - Role-based navigation sidebar
   - Object uploader for photos/videos
   - Role-based access control guards
7. Mobile-responsive design
8. data-testid attributes for testing

### 🔄 In Progress
1. Backend API routes
2. Storage layer implementation
3. Frontend-backend integration

### 📋 To Do
1. Database migrations
2. Authentication backend integration
3. Quality grading algorithm
4. Route optimization logic
5. Invoice generation system
6. Analytics aggregations
7. End-to-end testing
8. Deployment configuration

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
**2025-10-28**: 
- Created comprehensive frontend layer with all pages and components
- Implemented role-based access control and navigation
- Added Material Design 3 styling with industrial color scheme
- Integrated Object Storage for photo/video uploads
- Created missing pages (gate-operations, dispatches, all-lots, settings)
- Added RoleGuard component for route protection
