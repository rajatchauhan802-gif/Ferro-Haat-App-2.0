# FerroHaat 2.0 Design Guidelines

## Design Approach

**Selected System:** Material Design 3
**Rationale:** This enterprise supply chain platform requires information-dense interfaces, complex data visualization, and multi-role workflows. Material Design 3 provides robust component patterns for data tables, forms, dashboards, and navigation systems essential for industrial operations software.

**Core Principles:**
- Clarity over decoration - every element serves the user's workflow
- Consistent patterns across all user roles (Vendor, Hub Operator, QA, Control Tower, Admin)
- Mobile-first approach for field operations
- Data accessibility and scanability for quick decision-making

---

## Typography System

**Font Family:** Roboto (Google Fonts) for primary UI, Roboto Mono for data/numeric displays

**Hierarchy:**
- **Display Large (32px/700):** Dashboard titles, major section headers
- **Headline Medium (24px/600):** Page titles, card headers
- **Title Large (20px/600):** Section titles, modal headers
- **Body Large (16px/400):** Primary content, form labels
- **Body Medium (14px/400):** Secondary content, table data, helper text
- **Label Large (14px/500):** Buttons, tabs, chips
- **Label Small (12px/500):** Captions, timestamps, metadata
- **Mono Medium (14px/400):** Lot IDs, serial numbers, chemical values, percentages

**Line Height:** 1.5 for body text, 1.2 for headings

---

## Layout System

**Spacing Scale:** Tailwind units of 1, 2, 3, 4, 6, 8, 12, 16, 20, 24
- **Micro spacing (1-2):** Icon-text gaps, input padding
- **Component spacing (3-4):** Between form fields, card padding
- **Section spacing (6-8):** Between cards, list items
- **Major spacing (12-16):** Page sections, dashboard widgets
- **Macro spacing (20-24):** Page margins, major section breaks

**Grid System:**
- **Desktop:** 12-column grid, max-width 1440px, 24px gutters
- **Tablet:** 8-column grid, 16px gutters
- **Mobile:** 4-column grid, 16px gutters

**Container Widths:**
- Full-width dashboards: w-full with px-6 inner padding
- Content areas: max-w-7xl mx-auto
- Forms: max-w-2xl mx-auto
- Data tables: w-full with horizontal scroll on mobile

---

## Component Library

### Navigation
**Top Navigation Bar:**
- Fixed header with 64px height
- Left: Logo + App name
- Center: Global search bar (expandable on mobile)
- Right: Notifications bell, user profile avatar, role badge
- Secondary toolbar below with quick actions and breadcrumbs

**Side Navigation (Desktop):**
- 240px fixed width, collapsible to 64px icon-only
- Grouped by role-based sections with dividers
- Active state with primary accent and subtle background fill
- Sub-navigation expands inline with indentation

**Bottom Navigation (Mobile):**
- 56px height, fixed at bottom
- 4-5 primary actions with icons and labels
- Material ripple effect on touch

### Dashboard Widgets
**Metric Cards:**
- Elevation-1 surface with 16px padding
- Number display (32px/700) with trend indicator (arrow + percentage)
- Label below (14px/500)
- Sparkline chart for historical trend
- 4-column grid on desktop, 2-column on tablet, 1-column on mobile

**Data Tables:**
- Sticky header row with sortable columns
- Alternating row background (subtle)
- Row height: 52px for standard density, 40px for compact
- Inline actions (icon buttons) revealed on row hover
- Expandable rows for detailed data
- Pagination at bottom (10/25/50/100 per page)
- Checkbox selection for batch operations

**Charts:**
- Use Chart.js or Recharts library
- Bar charts for grade distribution
- Line charts for supply trends over time
- Donut charts for composition breakdowns
- Consistent axis labels (12px), legends (14px)
- Interactive tooltips on hover

### Forms
**Input Fields:**
- Outlined variant for all text inputs
- 56px height with 16px horizontal padding
- Labels inside (animated on focus)
- Helper text below (12px)
- Error states with red accent and error message
- Required fields marked with asterisk

**Select Dropdowns:**
- Match input field styling
- Dropdown menu with 8px padding, max-height 320px with scroll
- Options: 48px height, hover state

**Date/Time Pickers:**
- Material date picker component
- Time windows shown as "HH:MM - HH:MM" format
- Calendar popup for date selection

**File Upload:**
- Dashed border drop zone
- Camera icon for photo capture (mobile)
- Thumbnail previews in grid (100px × 100px)
- Remove button on hover overlay

**Radio/Checkbox:**
- 20px touch target
- Labels to the right with 8px gap
- Group spacing: 12px vertical

### Cards
**Standard Card:**
- Elevation-1 with 16px padding
- Header section with title (20px/600) and action menu
- Content area with structured data or form elements
- Footer with metadata or actions (right-aligned buttons)

**Lot Card:**
- Thumbnail image 120px × 120px (left)
- Details grid: Lot ID, Weight, Source, Status
- Grade badge (A/B/C) with appropriate styling
- Action buttons: View Details, Edit, Delete

**Vendor Card:**
- Avatar/logo 80px circle
- Business name (18px/600)
- Tier badge (Bronze/Silver/Gold/Platinum)
- Metrics: Reliability Score, On-time %, Grade A %
- Quick actions: View Profile, Contact

### Buttons
**Primary:** Filled, 40px height, 16px horizontal padding, medium label
**Secondary:** Outlined, same dimensions
**Text:** No background, same dimensions
**Icon Button:** 40px × 40px, 8px padding, circular touch target
**FAB (Mobile):** 56px circle, fixed bottom-right with 16px margin

**Loading States:** Circular progress indicator replaces button text

### Status Indicators
**Chips:**
- 32px height, rounded-full
- Status chips: ACTIVE (green tint), PENDING (amber), REJECTED (red), etc.
- Removable with X icon when applicable

**Progress Indicators:**
- Linear progress bars for milestones (e.g., escrow release)
- Stepper component for multi-step workflows (lot creation, quality testing)
- 4-step max visible on mobile, horizontal scroll for more

### Modals & Dialogs
**Dialog Box:**
- Max-width 600px, centered
- 24px padding
- Title (24px/600) with close icon
- Content area with scrollable body
- Actions footer with Cancel (text) and Confirm (primary) buttons

**Full-Screen Modal (Mobile):**
- Slide up animation
- Top bar with back arrow, title, save/done
- Scrollable content

### Data Visualization
**Grade Distribution:**
- Horizontal stacked bar showing A/B/C percentages
- Color-coded segments with labels

**Route Map:**
- Embedded map component (Google Maps/Mapbox)
- Markers for pickup/delivery points
- Route line with distance annotation
- Cluster markers when zoomed out

**Chemistry Profile:**
- Horizontal bar chart for Cu, Sn, Ni, Cr, Mo percentages
- Threshold lines for grade boundaries
- Red zones for rejection criteria

### Lists
**Standard List:**
- 64px item height
- Leading icon/avatar (40px)
- Two-line text (title + subtitle)
- Trailing metadata or action
- Dividers between items

**Grouped List:**
- Section headers (sticky, 40px height, 14px/500)
- Items grouped beneath with 8px indentation

---

## Responsive Behavior

**Breakpoints:**
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

**Mobile Adaptations:**
- Navigation: Bottom tab bar replaces side nav
- Tables: Horizontal scroll or card view transformation
- Forms: Full-width inputs, stacked layout
- Dashboard: 1-column grid, collapsible widgets
- Action buttons: Larger touch targets (48px minimum)

**Desktop Enhancements:**
- Multi-column layouts for dashboards
- Side-by-side detail panels
- Hover states and tooltips
- Keyboard shortcuts displayed

---

## Accessibility

- WCAG 2.1 AA compliance
- Minimum touch targets: 48px × 48px
- Keyboard navigation: Tab order, Enter/Space activation, Esc to close
- Focus indicators: 2px outline with appropriate contrast
- Screen reader: Semantic HTML, ARIA labels for icons, role attributes
- Form validation: Inline error messages, required field indicators
- Loading states: Aria-live regions for dynamic content

---

## Images

**Lot Photos:**
- Placement: Thumbnail grids in lot details, 3-column on desktop, 2 on tablet, 1 on mobile
- Size: 300px × 300px, cover fit
- Lightbox: Click to expand full-screen gallery

**Vendor Logos:**
- Placement: Vendor cards, vendor profile header
- Size: 80px circle for cards, 120px for profile pages
- Fallback: First letter of business name in circle

**Quality Testing:**
- Placement: Test result cards showing sample points
- Size: 200px × 150px, contain fit
- Annotations: Overlay markers for sample locations

**Hub/Warehouse:**
- Placement: Hub selection map, location cards
- Size: Full-width banner 400px height on detail pages
- Type: Aerial or facility photos

This platform does NOT use a large hero image - it is an enterprise application focused on operational workflows, not marketing content.