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
1.  **Vendor Management**: KYC verification, automated reliability scoring (Grade A %, On-Time Delivery, Dispute Rate, Safety Score), and automatic tier classification (Bronze, Silver, Gold, Platinum).
2.  **Lot Management**: Lot creation with pre-processing checklist, pickup scheduler (date, time window, urgent flag), grade simulator & price estimator, photo/video upload, and status tracking. Includes a rework/upgrade path for Grade C lots.
3.  **Quality Testing**: Chemistry analysis (Cu, Sn, Ni, Cr, Mo), bulk density, contaminant inspection, visual inspection, A/B/C/Rejected grade assignment based on spec-compliant thresholds, and Certificate of Quality (CoQ) generation.
4.  **Route Optimization**: Pickup scheduling, route planning, driver/vehicle assignment, distance/cost tracking, nearest-neighbor algorithm with Haversine distance, vehicle capacity handling, and backhaul matching.
5.  **Inventory Management**: Bin allocation by grade, FIFO tracking, capacity monitoring, and utilization metrics.
6.  **Contract Management**: Support for Long-Term Agreements (LTA), Committed Delivery Contracts (CDC), spot purchases, index-linked pricing, quantity commitments, and payment terms by grade.
7.  **Invoice & Payment**: Automated invoice generation, escrow milestone tracking, and payment status tracking.
8.  **Analytics Dashboard**: Monthly volume, grade distribution, supplier performance, logistics cost analysis, and source type distribution.
9.  **Incident Management**: Tracking of quality issues, safety incidents, compliance violations with severity classification and resolution tracking.

### System Design Choices
-   **Role-Based Access Control**: Implemented at both frontend (navigation, page access) and backend (API endpoints).
-   **Data Isolation**: Vendor data isolation and ownership verification enforced.
-   **Immutability**: Immutable foreign keys and critical fields are protected.
-   **Testing Strategy**: Unit tests, integration tests for APIs, and E2E tests using Playwright with `data-testid` attributes.

## External Dependencies
-   **Database**: PostgreSQL (Neon)
-   **Object Storage**: Replit Object Storage
-   **Authentication**: Replit Auth (OIDC)