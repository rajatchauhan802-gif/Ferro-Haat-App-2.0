-- FerroHaat 2.0 - Comprehensive Demo Data Seed Script
-- This script populates the database with narrative-driven sample data to showcase all features

-- ============================================================================
-- STEP 1: CLEAN EXISTING DATA (in correct order to avoid FK violations)
-- ============================================================================

TRUNCATE TABLE incidents CASCADE;
TRUNCATE TABLE invoices CASCADE;
TRUNCATE TABLE inventory_bins CASCADE;
TRUNCATE TABLE routes CASCADE;
TRUNCATE TABLE quality_tests CASCADE;
TRUNCATE TABLE lots CASCADE;
TRUNCATE TABLE contracts CASCADE;
TRUNCATE TABLE hub_operators CASCADE;
TRUNCATE TABLE vendors CASCADE;
TRUNCATE TABLE users CASCADE;

-- Reset sequences
ALTER SEQUENCE vendors_id_seq RESTART WITH 1;
ALTER SEQUENCE lots_id_seq RESTART WITH 1;
ALTER SEQUENCE contracts_id_seq RESTART WITH 1;
ALTER SEQUENCE quality_tests_id_seq RESTART WITH 1;
ALTER SEQUENCE routes_id_seq RESTART WITH 1;
ALTER SEQUENCE inventory_bins_id_seq RESTART WITH 1;
ALTER SEQUENCE invoices_id_seq RESTART WITH 1;
ALTER SEQUENCE incidents_id_seq RESTART WITH 1;
ALTER SEQUENCE hub_operators_id_seq RESTART WITH 1;

-- ============================================================================
-- STEP 2: CREATE USERS FOR ALL ROLES
-- ============================================================================

-- Admin User
INSERT INTO users (id, email, first_name, last_name, role) VALUES
('admin_001', 'admin@ferrohaat.com', 'Rajesh', 'Kumar', 'ADMIN');

-- Control Tower Users (2)
INSERT INTO users (id, email, first_name, last_name, role) VALUES
('ct_001', 'controltower@ferrohaat.com', 'Priya', 'Sharma', 'CONTROL_TOWER'),
('ct_002', 'operations@ferrohaat.com', 'Amit', 'Patel', 'CONTROL_TOWER');

-- QA Staff (2)
INSERT INTO users (id, email, first_name, last_name, role) VALUES
('qa_001', 'qa.lead@ferrohaat.com', 'Suresh', 'Reddy', 'QA_STAFF'),
('qa_002', 'qa.lab@ferrohaat.com', 'Kavita', 'Nair', 'QA_STAFF');

-- Hub Operators (2)
INSERT INTO users (id, email, first_name, last_name, role) VALUES
('hub_001', 'hub.mumbai@ferrohaat.com', 'Vikram', 'Singh', 'HUB_OPERATOR'),
('hub_002', 'hub.delhi@ferrohaat.com', 'Anita', 'Desai', 'HUB_OPERATOR');

-- Vendor Users (12 - representing our 12 sample vendors)
INSERT INTO users (id, email, first_name, last_name, role) VALUES
('v_001', 'contact@risingsteel.com', 'Ramesh', 'Agarwal', 'VENDOR'),
('v_002', 'owner@platinumscrap.com', 'Vikram', 'Mehta', 'VENDOR'),
('v_003', 'info@turnaroundmetals.com', 'Sandeep', 'Joshi', 'VENDOR'),
('v_004', 'admin@greenmetal.com', 'Arjun', 'Verma', 'VENDOR'),
('v_005', 'contact@goldentrade.com', 'Kiran', 'Shah', 'VENDOR'),
('v_006', 'info@silverscrap.com', 'Deepak', 'Gupta', 'VENDOR'),
('v_007', 'admin@bronzerecycle.com', 'Manoj', 'Singh', 'VENDOR'),
('v_008', 'contact@urbanscrap.com', 'Ravi', 'Kumar', 'VENDOR'),
('v_009', 'info@industrialmetal.com', 'Sunil', 'Reddy', 'VENDOR'),
('v_010', 'admin@autoscrap.com', 'Ajay', 'Sharma', 'VENDOR'),
('v_011', 'contact@greenrecycle.com', 'Naveen', 'Patel', 'VENDOR'),
('v_012', 'info@ecoscrap.com', 'Rahul', 'Nair', 'VENDOR');

-- ============================================================================
-- STEP 3: CREATE HUB OPERATORS
-- ============================================================================

INSERT INTO hub_operators (user_id, hub_id, hub_name, location) VALUES
('hub_001', 'HUB_MUM_01', 'Mumbai Collection Hub', '{"city": "Mumbai", "state": "Maharashtra"}'),
('hub_002', 'HUB_DEL_01', 'Delhi Processing Hub', '{"city": "Delhi", "state": "Delhi"}');

-- ============================================================================
-- STEP 4: CREATE 12 VENDORS (3 Platinum, 3 Gold, 3 Silver, 3 Bronze)
-- ============================================================================

-- PLATINUM TIER: Excellent Performers
-- Vendor 1: Platinum Scrap Industries (Steady Performer - 95% reliability, 85% Grade A)
INSERT INTO vendors (user_id, business_name, pan, gstin, aadhaar_verified, tier, reliability_score, grade_a_percent, on_time_delivery_percent, safety_incident_count, 
  contact_person, address, bank_account, status) VALUES
('v_002', 'Platinum Scrap Industries', 'AAPCR1234E', '27AAPCR1234E1Z5', true, 'PLATINUM', 95.00, 85.00, 98.00, 0,
  '{"name": "Vikram Mehta", "phone": "+91-98765-43210", "email": "vikram@platinumscrap.com"}',
  '{"line1": "Plot 45, MIDC Industrial Area", "city": "Mumbai", "state": "Maharashtra", "pincode": "400070", "lat": 19.0760, "lng": 72.8777}',
  '{"accountNumber": "1234567890", "ifsc": "HDFC0001234", "bankName": "HDFC Bank", "accountHolderName": "Platinum Scrap Industries"}',
  'ACTIVE');

-- Vendor 2: Rising Star Metals (Rising Star - Recently promoted to Platinum, 92% reliability, 82% Grade A)
INSERT INTO vendors (user_id, business_name, pan, gstin, aadhaar_verified, tier, reliability_score, grade_a_percent, on_time_delivery_percent, safety_incident_count,
  contact_person, address, bank_account, status) VALUES
('v_001', 'Rising Star Metals Pvt Ltd', 'AARSM5678F', '29AARSM5678F1Z3', true, 'PLATINUM', 92.00, 82.00, 95.00, 0,
  '{"name": "Ramesh Agarwal", "phone": "+91-98123-45678", "email": "ramesh@risingsteel.com"}',
  '{"line1": "Sector 18, Industrial Estate", "city": "Pune", "state": "Maharashtra", "pincode": "411001", "lat": 18.5204, "lng": 73.8567}',
  '{"accountNumber": "9876543210", "ifsc": "ICIC0009876", "bankName": "ICICI Bank", "accountHolderName": "Rising Star Metals Pvt Ltd"}',
  'ACTIVE');

-- Vendor 3: Elite Metal Traders (Platinum - 91% reliability, 80% Grade A)
INSERT INTO vendors (user_id, business_name, pan, gstin, aadhaar_verified, tier, reliability_score, grade_a_percent, on_time_delivery_percent, safety_incident_count,
  contact_person, address, bank_account, status) VALUES
('v_004', 'Elite Metal Traders', 'AEMT9012G', '24AEMT9012G1Z8', true, 'PLATINUM', 91.00, 80.00, 96.00, 0,
  '{"name": "Arjun Verma", "phone": "+91-97654-32109", "email": "arjun@greenmetal.com"}',
  '{"line1": "Plot 12, Industrial Park", "city": "Ahmedabad", "state": "Gujarat", "pincode": "380015", "lat": 23.0225, "lng": 72.5714}',
  '{"accountNumber": "5678901234", "ifsc": "SBIN0005678", "bankName": "State Bank of India", "accountHolderName": "Elite Metal Traders"}',
  'ACTIVE');

-- GOLD TIER: Strong Performers
-- Vendor 4: Golden Trade Corporation (Gold - 85% reliability, 65% Grade A)
INSERT INTO vendors (user_id, business_name, pan, gstin, aadhaar_verified, tier, reliability_score, grade_a_percent, on_time_delivery_percent, safety_incident_count,
  contact_person, address, bank_account, status) VALUES
('v_005', 'Golden Trade Corporation', 'AGTC3456H', '06AGTC3456H1Z2', true, 'GOLD', 85.00, 65.00, 92.00, 1,
  '{"name": "Kiran Shah", "phone": "+91-96543-21098", "email": "kiran@goldentrade.com"}',
  '{"line1": "45 Industrial Zone", "city": "Surat", "state": "Gujarat", "pincode": "395006", "lat": 21.1702, "lng": 72.8311}',
  '{"accountNumber": "3456789012", "ifsc": "AXIS0003456", "bankName": "Axis Bank", "accountHolderName": "Golden Trade Corporation"}',
  'ACTIVE');

-- Vendor 5: Premium Metal Works (Gold - 83% reliability, 62% Grade A)
INSERT INTO vendors (user_id, business_name, pan, gstin, aadhaar_verified, tier, reliability_score, grade_a_percent, on_time_delivery_percent, safety_incident_count,
  contact_person, address, bank_account, status) VALUES
('v_006', 'Premium Metal Works', 'APMW7890I', '33APMW7890I1Z6', true, 'GOLD', 83.00, 62.00, 90.00, 1,
  '{"name": "Deepak Gupta", "phone": "+91-95432-10987", "email": "deepak@silverscrap.com"}',
  '{"line1": "Plot 78, Phase 2", "city": "Jaipur", "state": "Rajasthan", "pincode": "302001", "lat": 26.9124, "lng": 75.7873}',
  '{"accountNumber": "7890123456", "ifsc": "HDFC0007890", "bankName": "HDFC Bank", "accountHolderName": "Premium Metal Works"}',
  'ACTIVE');

-- Vendor 6: Quality Scrap Suppliers (Gold - 81% reliability, 60% Grade A)
INSERT INTO vendors (user_id, business_name, pan, gstin, aadhaar_verified, tier, reliability_score, grade_a_percent, on_time_delivery_percent, safety_incident_count,
  contact_person, address, bank_account, status) VALUES
('v_009', 'Quality Scrap Suppliers', 'AQSS2345J', '36AQSS2345J1Z4', true, 'GOLD', 81.00, 60.00, 88.00, 2,
  '{"name": "Sunil Reddy", "phone": "+91-94321-09876", "email": "sunil@industrialmetal.com"}',
  '{"line1": "Industrial Area, Sector 12", "city": "Hyderabad", "state": "Telangana", "pincode": "500032", "lat": 17.3850, "lng": 78.4867}',
  '{"accountNumber": "2345678901", "ifsc": "SBIN0002345", "bankName": "State Bank of India", "accountHolderName": "Quality Scrap Suppliers"}',
  'ACTIVE');

-- SILVER TIER: Average Performers
-- Vendor 7: Turnaround Metals (Silver - Recent issues, 75% reliability, 48% Grade A)
INSERT INTO vendors (user_id, business_name, pan, gstin, aadhaar_verified, tier, reliability_score, grade_a_percent, on_time_delivery_percent, safety_incident_count,
  contact_person, address, bank_account, status) VALUES
('v_003', 'Turnaround Metals Ltd', 'ATML6789K', '19ATML6789K1Z1', true, 'SILVER', 75.00, 48.00, 82.00, 3,
  '{"name": "Sandeep Joshi", "phone": "+91-93210-98765", "email": "sandeep@turnaroundmetals.com"}',
  '{"line1": "Plot 23, Industrial Belt", "city": "Nagpur", "state": "Maharashtra", "pincode": "440001", "lat": 21.1458, "lng": 79.0882}',
  '{"accountNumber": "6789012345", "ifsc": "ICIC0006789", "bankName": "ICICI Bank", "accountHolderName": "Turnaround Metals Ltd"}',
  'ACTIVE');

-- Vendor 8: Silver Star Recyclers (Silver - 73% reliability, 45% Grade A)
INSERT INTO vendors (user_id, business_name, pan, gstin, aadhaar_verified, tier, reliability_score, grade_a_percent, on_time_delivery_percent, safety_incident_count,
  contact_person, address, bank_account, status) VALUES
('v_008', 'Silver Star Recyclers', 'ASSR4567L', '23ASSR4567L1Z7', true, 'SILVER', 73.00, 45.00, 80.00, 2,
  '{"name": "Ravi Kumar", "phone": "+91-92109-87654", "email": "ravi@urbanscrap.com"}',
  '{"line1": "Urban Industrial Complex", "city": "Bangalore", "state": "Karnataka", "pincode": "560001", "lat": 12.9716, "lng": 77.5946}',
  '{"accountNumber": "4567890123", "ifsc": "AXIS0004567", "bankName": "Axis Bank", "accountHolderName": "Silver Star Recyclers"}',
  'ACTIVE');

-- Vendor 9: Standard Metal Suppliers (Silver - 72% reliability, 42% Grade A)
INSERT INTO vendors (user_id, business_name, pan, gstin, aadhaar_verified, tier, reliability_score, grade_a_percent, on_time_delivery_percent, safety_incident_count,
  contact_person, address, bank_account, status) VALUES
('v_010', 'Standard Metal Suppliers', 'ASMS8901M', '07ASMS8901M1Z9', true, 'SILVER', 72.00, 42.00, 78.00, 3,
  '{"name": "Ajay Sharma", "phone": "+91-91098-76543", "email": "ajay@autoscrap.com"}',
  '{"line1": "Auto Market, Sector 25", "city": "Ludhiana", "state": "Punjab", "pincode": "141001", "lat": 30.9010, "lng": 75.8573}',
  '{"accountNumber": "8901234567", "ifsc": "HDFC0008901", "bankName": "HDFC Bank", "accountHolderName": "Standard Metal Suppliers"}',
  'ACTIVE');

-- BRONZE TIER: Developing Suppliers
-- Vendor 10: Bronze Valley Traders (Bronze - 68% reliability, 38% Grade A)
INSERT INTO vendors (user_id, business_name, pan, gstin, aadhaar_verified, tier, reliability_score, grade_a_percent, on_time_delivery_percent, safety_incident_count,
  contact_person, address, bank_account, status) VALUES
('v_007', 'Bronze Valley Traders', 'ABVT1234N', '10ABVT1234N1Z0', true, 'BRONZE', 68.00, 38.00, 75.00, 4,
  '{"name": "Manoj Singh", "phone": "+91-90987-65432", "email": "manoj@bronzerecycle.com"}',
  '{"line1": "Plot 67, Small Scale Industrial Area", "city": "Kanpur", "state": "Uttar Pradesh", "pincode": "208001", "lat": 26.4499, "lng": 80.3319}',
  '{"accountNumber": "1234509876", "ifsc": "SBIN0001234", "bankName": "State Bank of India", "accountHolderName": "Bronze Valley Traders"}',
  'ACTIVE');

-- Vendor 11: New Entry Scrap Co (Bronze - New vendor, 55% reliability, 25% Grade A)
INSERT INTO vendors (user_id, business_name, pan, gstin, aadhaar_verified, tier, reliability_score, grade_a_percent, on_time_delivery_percent, safety_incident_count,
  contact_person, address, bank_account, status) VALUES
('v_011', 'New Entry Scrap Company', 'ANSC5678O', '21ANSC5678O1Z5', false, 'BRONZE', 55.00, 25.00, 68.00, 5,
  '{"name": "Naveen Patel", "phone": "+91-89876-54321", "email": "naveen@greenrecycle.com"}',
  '{"line1": "Rural Industrial Unit, NH-8", "city": "Vadodara", "state": "Gujarat", "pincode": "390001", "lat": 22.3072, "lng": 73.1812}',
  '{"accountNumber": "5678901234", "ifsc": "ICIC0005678", "bankName": "ICICI Bank", "accountHolderName": "New Entry Scrap Company"}',
  'ACTIVE');

-- Vendor 12: Startup Metal Recyclers (Bronze - Improving, 62% reliability, 32% Grade A)
INSERT INTO vendors (user_id, business_name, pan, gstin, aadhaar_verified, tier, reliability_score, grade_a_percent, on_time_delivery_percent, safety_incident_count,
  contact_person, address, bank_account, status) VALUES
('v_012', 'Startup Metal Recyclers', 'ASMR9012P', '28ASMR9012P1Z3', true, 'BRONZE', 62.00, 32.00, 72.00, 3,
  '{"name": "Rahul Nair", "phone": "+91-88765-43210", "email": "rahul@ecoscrap.com"}',
  '{"line1": "Eco Industrial Park, Unit 12", "city": "Kochi", "state": "Kerala", "pincode": "682001", "lat": 9.9312, "lng": 76.2673}',
  '{"accountNumber": "9012345678", "ifsc": "AXIS0009012", "bankName": "Axis Bank", "accountHolderName": "Startup Metal Recyclers"}',
  'ACTIVE');

-- ============================================================================
-- STEP 5: ADD TRAINING COMPLETION DATA
-- ============================================================================

-- Platinum Vendor 1 (Fully Compliant - 100% mandatory completion)
UPDATE vendors SET training_status = '[
  {"moduleId": "SAFETY_BASICS", "completedAt": "2025-08-15T10:00:00Z", "expiresAt": "2026-02-11T10:00:00Z", "completedBy": "ct_001", "score": 98},
  {"moduleId": "FIRE_SAFETY", "completedAt": "2025-08-20T14:00:00Z", "expiresAt": "2026-02-16T14:00:00Z", "completedBy": "ct_001", "score": 95},
  {"moduleId": "PPE_USAGE", "completedAt": "2025-08-25T11:00:00Z", "expiresAt": "2026-08-25T11:00:00Z", "completedBy": "ct_001", "score": 97},
  {"moduleId": "CHEMICAL_HANDLING", "completedAt": "2025-09-01T09:00:00Z", "expiresAt": "2026-09-01T09:00:00Z", "completedBy": "ct_001", "score": 94},
  {"moduleId": "DEPOLLUTION_SOP", "completedAt": "2025-09-10T15:00:00Z", "completedBy": "ct_001", "score": 96},
  {"moduleId": "SEGREGATION_SOP", "completedAt": "2025-09-15T10:00:00Z", "completedBy": "ct_001", "score": 93},
  {"moduleId": "SIZING_SOP", "completedAt": "2025-09-20T14:00:00Z", "completedBy": "ct_001", "score": 95},
  {"moduleId": "QUALITY_STANDARDS", "completedAt": "2025-09-25T11:00:00Z", "completedBy": "ct_001", "score": 99},
  {"moduleId": "GRADING_CRITERIA", "completedAt": "2025-10-01T09:00:00Z", "completedBy": "ct_001", "score": 97},
  {"moduleId": "GST_COMPLIANCE", "completedAt": "2025-10-05T10:00:00Z", "expiresAt": "2026-10-05T10:00:00Z", "completedBy": "ct_001", "score": 92}
]'::jsonb WHERE id = 1;

-- Platinum Vendor 2 (Fully Compliant - Rising Star)
UPDATE vendors SET training_status = '[
  {"moduleId": "SAFETY_BASICS", "completedAt": "2025-09-01T10:00:00Z", "expiresAt": "2026-02-28T10:00:00Z", "completedBy": "ct_001", "score": 96},
  {"moduleId": "FIRE_SAFETY", "completedAt": "2025-09-05T14:00:00Z", "expiresAt": "2026-03-04T14:00:00Z", "completedBy": "ct_001", "score": 93},
  {"moduleId": "PPE_USAGE", "completedAt": "2025-09-10T11:00:00Z", "expiresAt": "2026-09-10T11:00:00Z", "completedBy": "ct_001", "score": 95},
  {"moduleId": "CHEMICAL_HANDLING", "completedAt": "2025-09-15T09:00:00Z", "expiresAt": "2026-09-15T09:00:00Z", "completedBy": "ct_001", "score": 92},
  {"moduleId": "DEPOLLUTION_SOP", "completedAt": "2025-09-20T15:00:00Z", "completedBy": "ct_001", "score": 94},
  {"moduleId": "SEGREGATION_SOP", "completedAt": "2025-09-25T10:00:00Z", "completedBy": "ct_001", "score": 91},
  {"moduleId": "SIZING_SOP", "completedAt": "2025-10-01T14:00:00Z", "completedBy": "ct_001", "score": 93},
  {"moduleId": "QUALITY_STANDARDS", "completedAt": "2025-10-05T11:00:00Z", "completedBy": "ct_001", "score": 98},
  {"moduleId": "GRADING_CRITERIA", "completedAt": "2025-10-10T09:00:00Z", "completedBy": "ct_001", "score": 96},
  {"moduleId": "GST_COMPLIANCE", "completedAt": "2025-10-15T10:00:00Z", "expiresAt": "2026-10-15T10:00:00Z", "completedBy": "ct_001", "score": 90},
  {"moduleId": "ENV_COMPLIANCE", "completedAt": "2025-10-20T10:00:00Z", "expiresAt": "2026-10-20T10:00:00Z", "completedBy": "ct_001", "score": 89}
]'::jsonb WHERE id = 2;

-- Platinum Vendor 3 (Fully Compliant)
UPDATE vendors SET training_status = '[
  {"moduleId": "SAFETY_BASICS", "completedAt": "2025-08-10T10:00:00Z", "expiresAt": "2026-02-06T10:00:00Z", "completedBy": "ct_002", "score": 97},
  {"moduleId": "FIRE_SAFETY", "completedAt": "2025-08-15T14:00:00Z", "expiresAt": "2026-02-11T14:00:00Z", "completedBy": "ct_002", "score": 94},
  {"moduleId": "PPE_USAGE", "completedAt": "2025-08-20T11:00:00Z", "expiresAt": "2026-08-20T11:00:00Z", "completedBy": "ct_002", "score": 96},
  {"moduleId": "CHEMICAL_HANDLING", "completedAt": "2025-08-25T09:00:00Z", "expiresAt": "2026-08-25T09:00:00Z", "completedBy": "ct_002", "score": 93},
  {"moduleId": "DEPOLLUTION_SOP", "completedAt": "2025-09-01T15:00:00Z", "completedBy": "ct_002", "score": 95},
  {"moduleId": "SEGREGATION_SOP", "completedAt": "2025-09-05T10:00:00Z", "completedBy": "ct_002", "score": 92},
  {"moduleId": "SIZING_SOP", "completedAt": "2025-09-10T14:00:00Z", "completedBy": "ct_002", "score": 94},
  {"moduleId": "QUALITY_STANDARDS", "completedAt": "2025-09-15T11:00:00Z", "completedBy": "ct_002", "score": 99},
  {"moduleId": "GRADING_CRITERIA", "completedAt": "2025-09-20T09:00:00Z", "completedBy": "ct_002", "score": 97},
  {"moduleId": "GST_COMPLIANCE", "completedAt": "2025-09-25T10:00:00Z", "expiresAt": "2026-09-25T10:00:00Z", "completedBy": "ct_002", "score": 91}
]'::jsonb WHERE id = 3;

-- Gold Vendor 4 (Partially Compliant - Missing 2 mandatory modules)
UPDATE vendors SET training_status = '[
  {"moduleId": "SAFETY_BASICS", "completedAt": "2025-07-01T10:00:00Z", "expiresAt": "2025-12-28T10:00:00Z", "completedBy": "ct_001", "score": 90},
  {"moduleId": "FIRE_SAFETY", "completedAt": "2025-07-10T14:00:00Z", "expiresAt": "2026-01-06T14:00:00Z", "completedBy": "ct_001", "score": 88},
  {"moduleId": "PPE_USAGE", "completedAt": "2025-07-20T11:00:00Z", "expiresAt": "2026-07-20T11:00:00Z", "completedBy": "ct_001", "score": 92},
  {"moduleId": "DEPOLLUTION_SOP", "completedAt": "2025-08-01T15:00:00Z", "completedBy": "ct_001", "score": 89},
  {"moduleId": "SEGREGATION_SOP", "completedAt": "2025-08-10T10:00:00Z", "completedBy": "ct_001", "score": 87},
  {"moduleId": "QUALITY_STANDARDS", "completedAt": "2025-08-20T11:00:00Z", "completedBy": "ct_001", "score": 91},
  {"moduleId": "GRADING_CRITERIA", "completedAt": "2025-08-25T09:00:00Z", "completedBy": "ct_001", "score": 90}
]'::jsonb WHERE id = 4;

-- Gold Vendor 5 (Expired Modules - SAFETY_BASICS and FIRE_SAFETY expired)
UPDATE vendors SET training_status = '[
  {"moduleId": "SAFETY_BASICS", "completedAt": "2024-12-01T10:00:00Z", "expiresAt": "2025-05-30T10:00:00Z", "completedBy": "ct_002", "score": 92},
  {"moduleId": "FIRE_SAFETY", "completedAt": "2024-12-10T14:00:00Z", "expiresAt": "2025-06-08T14:00:00Z", "completedBy": "ct_002", "score": 89},
  {"moduleId": "PPE_USAGE", "completedAt": "2025-09-01T11:00:00Z", "expiresAt": "2026-09-01T11:00:00Z", "completedBy": "ct_002", "score": 94},
  {"moduleId": "CHEMICAL_HANDLING", "completedAt": "2025-09-10T09:00:00Z", "expiresAt": "2026-09-10T09:00:00Z", "completedBy": "ct_002", "score": 91},
  {"moduleId": "DEPOLLUTION_SOP", "completedAt": "2025-09-15T15:00:00Z", "completedBy": "ct_002", "score": 93},
  {"moduleId": "SEGREGATION_SOP", "completedAt": "2025-09-20T10:00:00Z", "completedBy": "ct_002", "score": 90},
  {"moduleId": "SIZING_SOP", "completedAt": "2025-09-25T14:00:00Z", "completedBy": "ct_002", "score": 92},
  {"moduleId": "QUALITY_STANDARDS", "completedAt": "2025-10-01T11:00:00Z", "completedBy": "ct_002", "score": 95},
  {"moduleId": "GRADING_CRITERIA", "completedAt": "2025-10-05T09:00:00Z", "completedBy": "ct_002", "score": 93},
  {"moduleId": "GST_COMPLIANCE", "completedAt": "2025-10-10T10:00:00Z", "expiresAt": "2026-10-10T10:00:00Z", "completedBy": "ct_002", "score": 88}
]'::jsonb WHERE id = 5;

-- Silver Vendor 7 (Turnaround - Partially Compliant, Missing 4 modules)
UPDATE vendors SET training_status = '[
  {"moduleId": "SAFETY_BASICS", "completedAt": "2025-09-01T10:00:00Z", "expiresAt": "2026-02-28T10:00:00Z", "completedBy": "ct_001", "score": 85},
  {"moduleId": "FIRE_SAFETY", "completedAt": "2025-09-10T14:00:00Z", "expiresAt": "2026-03-09T14:00:00Z", "completedBy": "ct_001", "score": 82},
  {"moduleId": "SEGREGATION_SOP", "completedAt": "2025-09-20T10:00:00Z", "completedBy": "ct_001", "score": 86},
  {"moduleId": "QUALITY_STANDARDS", "completedAt": "2025-09-25T11:00:00Z", "completedBy": "ct_001", "score": 88},
  {"moduleId": "GRADING_CRITERIA", "completedAt": "2025-10-01T09:00:00Z", "completedBy": "ct_001", "score": 84}
]'::jsonb WHERE id = 7;

-- Bronze Vendor 10 (Low Compliance - Only 3 modules completed)
UPDATE vendors SET training_status = '[
  {"moduleId": "SAFETY_BASICS", "completedAt": "2025-10-01T10:00:00Z", "expiresAt": "2026-03-30T10:00:00Z", "completedBy": "ct_002", "score": 78},
  {"moduleId": "SEGREGATION_SOP", "completedAt": "2025-10-10T10:00:00Z", "completedBy": "ct_002", "score": 75},
  {"moduleId": "GST_COMPLIANCE", "completedAt": "2025-10-15T10:00:00Z", "expiresAt": "2026-10-15T10:00:00Z", "completedBy": "ct_002", "score": 80}
]'::jsonb WHERE id = 10;

-- Bronze Vendor 11 (New Entry - Only 1 module completed)
UPDATE vendors SET training_status = '[
  {"moduleId": "SAFETY_BASICS", "completedAt": "2025-10-20T10:00:00Z", "expiresAt": "2026-04-18T10:00:00Z", "completedBy": "ct_001", "score": 70}
]'::jsonb WHERE id = 11;

-- Other vendors: Empty or minimal training data
UPDATE vendors SET training_status = '[]'::jsonb WHERE id IN (6, 8, 9, 12);

-- ============================================================================
-- CONTINUED IN NEXT PART DUE TO LENGTH...
-- ============================================================================
-- FerroHaat 2.0 - Demo Data Seed Script (Part 2)
-- Contracts, Lots, Quality Tests, Routes, Inventory, Invoices, Incidents

-- ============================================================================
-- STEP 6: CREATE 12 CONTRACTS (6 LTA, 3 CDC, 3 SPOT)
-- ============================================================================

-- LTA Contracts (Long-Term Agreements)
-- Contract 1: Platinum Vendor 1 - ARGUS Index, High Volume LTA
INSERT INTO contracts (vendor_id, type, index_link, fixed_price, grade_a_rate, grade_b_rate, grade_c_rate, 
  quantity_commitment_monthly, payment_terms, valid_from, valid_until, status) VALUES
(1, 'LTA', 'ARGUS', NULL, '27000', '24500', '21500', '500', 'NET_30', '2025-01-01', '2026-12-31', 'ACTIVE');

-- Contract 2: Platinum Vendor 2 - PLATTS Index, Medium Volume LTA
INSERT INTO contracts (vendor_id, type, index_link, fixed_price, grade_a_rate, grade_b_rate, grade_c_rate,
  quantity_commitment_monthly, payment_terms, valid_from, valid_until, status) VALUES
(2, 'LTA', 'PLATTS', NULL, '26600', '24200', '21200', '400', 'NET_30', '2025-02-01', '2026-12-31', 'ACTIVE');

-- Contract 3: Platinum Vendor 3 - CUSTOM Index, Medium Volume LTA
INSERT INTO contracts (vendor_id, type, index_link, fixed_price, grade_a_rate, grade_b_rate, grade_c_rate,
  quantity_commitment_monthly, payment_terms, valid_from, valid_until, status) VALUES
(3, 'LTA', 'CUSTOM', NULL, '27500', '25000', '21875', '350', 'NET_30', '2025-01-15', '2026-12-31', 'ACTIVE');

-- Contract 4: Gold Vendor 4 - ARGUS Index, Lower Volume LTA
INSERT INTO contracts (vendor_id, type, index_link, fixed_price, grade_a_rate, grade_b_rate, grade_c_rate,
  quantity_commitment_monthly, payment_terms, valid_from, valid_until, status) VALUES
(4, 'LTA', 'ARGUS', NULL, '26950', '24500', '21450', '250', 'NET_45', '2025-03-01', '2026-12-31', 'ACTIVE');

-- Contract 5: Gold Vendor 5 - FIXED Price LTA
INSERT INTO contracts (vendor_id, type, index_link, fixed_price, grade_a_rate, grade_b_rate, grade_c_rate,
  quantity_commitment_monthly, payment_terms, valid_from, valid_until, status) VALUES
(5, 'LTA', 'FIXED', '24000', '26400', '24000', '21000', '200', 'NET_45', '2025-02-15', '2026-06-30', 'ACTIVE');

-- Contract 6: Gold Vendor 6 - PLATTS Index LTA
INSERT INTO contracts (vendor_id, type, index_link, fixed_price, grade_a_rate, grade_b_rate, grade_c_rate,
  quantity_commitment_monthly, payment_terms, valid_from, valid_until, status) VALUES
(6, 'LTA', 'PLATTS', NULL, '26620', '24200', '21170', '180', 'NET_45', '2025-04-01', '2026-12-31', 'ACTIVE');

-- CDC Contracts (Committed Delivery Contracts)
-- Contract 7: Silver Vendor 7 - Turnaround Metals CDC
INSERT INTO contracts (vendor_id, type, index_link, fixed_price, grade_a_rate, grade_b_rate, grade_c_rate,
  quantity_commitment_monthly, payment_terms, valid_from, valid_until, status) VALUES
(7, 'CDC', 'ARGUS', NULL, '26950', '24500', '21450', '150', 'NET_60', '2025-05-01', '2025-11-30', 'ACTIVE');

-- Contract 8: Silver Vendor 8 - CUSTOM Index CDC
INSERT INTO contracts (vendor_id, type, index_link, fixed_price, grade_a_rate, grade_b_rate, grade_c_rate,
  quantity_commitment_monthly, payment_terms, valid_from, valid_until, status) VALUES
(8, 'CDC', 'CUSTOM', NULL, '27500', '25000', '21875', '120', 'NET_60', '2025-06-01', '2025-12-31', 'ACTIVE');

-- Contract 9: Bronze Vendor 10 - FIXED Price CDC
INSERT INTO contracts (vendor_id, type, index_link, fixed_price, grade_a_rate, grade_b_rate, grade_c_rate,
  quantity_commitment_monthly, payment_terms, valid_from, valid_until, status) VALUES
(10, 'CDC', 'FIXED', '23500', '25850', '23500', '20570', '100', 'NET_60', '2025-07-01', '2025-12-31', 'ACTIVE');

-- SPOT Contracts
-- Contract 10: Silver Vendor 9 - ARGUS Spot
INSERT INTO contracts (vendor_id, type, index_link, fixed_price, grade_a_rate, grade_b_rate, grade_c_rate,
  quantity_commitment_monthly, payment_terms, valid_from, valid_until, status) VALUES
(9, 'SPOT', 'ARGUS', NULL, '27000', '24500', '21500', NULL, 'IMMEDIATE', '2025-08-01', '2025-10-31', 'ACTIVE');

-- Contract 11: Bronze Vendor 11 - FIXED Spot
INSERT INTO contracts (vendor_id, type, index_link, fixed_price, grade_a_rate, grade_b_rate, grade_c_rate,
  quantity_commitment_monthly, payment_terms, valid_from, valid_until, status) VALUES
(11, 'SPOT', 'FIXED', '23000', '25300', '23000', '20125', NULL, 'IMMEDIATE', '2025-09-01', '2025-11-30', 'ACTIVE');

-- Contract 12: Bronze Vendor 12 - PLATTS Spot
INSERT INTO contracts (vendor_id, type, index_link, fixed_price, grade_a_rate, grade_b_rate, grade_c_rate,
  quantity_commitment_monthly, payment_terms, valid_from, valid_until, status) VALUES
(12, 'SPOT', 'PLATTS', NULL, '26620', '24200', '21170', NULL, 'IMMEDIATE', '2025-10-01', '2025-10-31', 'COMPLETED');

-- ============================================================================
-- STEP 7: CREATE 36 LOTS (Grade Distribution: 35% A, 30% B, 20% C, 15% Rejected)
-- ============================================================================

-- PLATINUM VENDOR 1 LOTS (4 lots - Mostly Grade A)
-- Lot 1: HMS - Grade A, PAID
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location, 
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(1, 1, 'HMS', 'INDUSTRIAL', '45.5', '8.2', 
  '{"line1": "Industrial Zone Plot 12", "city": "Mumbai", "state": "Maharashtra", "pincode": "400070", "lat": 19.0760, "lng": 72.8777}',
  '{"depolluted": true, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-09-15", "timeWindow": "MORNING", "urgentPickup": false}',
  '["https://storage.example.com/lot1_img1.jpg", "https://storage.example.com/lot1_img2.jpg"]',
  'PAID', '44.8', 'A', '2025-09-10 08:00:00');

-- Lot 2: Shredded Scrap - Grade A, INVOICED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(1, 1, 'SHREDDED_SCRAP', 'AUTO', '38.2', '7.5',
  '{"line1": "Industrial Zone Plot 12", "city": "Mumbai", "state": "Maharashtra", "pincode": "400070", "lat": 19.0760, "lng": 72.8777}',
  '{"depolluted": true, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-10-05", "timeWindow": "AFTERNOON", "urgentPickup": false}',
  '["https://storage.example.com/lot2_img1.jpg"]',
  'INVOICED', '37.9', 'A', '2025-10-01 09:30:00');

-- Lot 3: Turnings - Grade B, GRADED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(1, 1, 'TURNINGS', 'INDUSTRIAL', '22.5', '5.2',
  '{"line1": "Industrial Zone Plot 12", "city": "Mumbai", "state": "Maharashtra", "pincode": "400070", "lat": 19.0760, "lng": 72.8777}',
  '{"depolluted": true, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-10-20", "timeWindow": "MORNING", "urgentPickup": false}',
  '["https://storage.example.com/lot3_img1.jpg"]',
  'GRADED', '22.1', 'B', '2025-10-15 10:00:00');

-- Lot 4: HMS - Grade A, TESTED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, created_at) VALUES
(1, 1, 'HMS', 'CONSTRUCTION', '51.0', '9.5',
  '{"line1": "Industrial Zone Plot 12", "city": "Mumbai", "state": "Maharashtra", "pincode": "400070", "lat": 19.0760, "lng": 72.8777}',
  '{"depolluted": true, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-10-28", "timeWindow": "FLEXIBLE", "urgentPickup": true}',
  '["https://storage.example.com/lot4_img1.jpg"]',
  'TESTED', '50.3', '2025-10-25 11:00:00');

-- PLATINUM VENDOR 2 LOTS (4 lots - Rising Star - Mostly A)
-- Lot 5: HMS - Grade A, PAID
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(2, 2, 'HMS', 'INDUSTRIAL', '42.0', '7.8',
  '{"line1": "Sector 18 Unit 5", "city": "Pune", "state": "Maharashtra", "pincode": "411001", "lat": 18.5204, "lng": 73.8567}',
  '{"depolluted": true, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-08-25", "timeWindow": "MORNING", "urgentPickup": false}',
  '["https://storage.example.com/lot5_img1.jpg"]',
  'PAID', '41.5', 'A', '2025-08-20 08:30:00');

-- Lot 6: Shredded Scrap - Grade A, INVOICED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(2, 2, 'SHREDDED_SCRAP', 'AUTO', '35.8', '6.9',
  '{"line1": "Sector 18 Unit 5", "city": "Pune", "state": "Maharashtra", "pincode": "411001", "lat": 18.5204, "lng": 73.8567}',
  '{"depolluted": true, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-09-20", "timeWindow": "AFTERNOON", "urgentPickup": false}',
  '["https://storage.example.com/lot6_img1.jpg"]',
  'INVOICED', '35.3', 'A', '2025-09-15 09:00:00');

-- Lot 7: Plate & Structural - Grade B, GRADED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(2, 2, 'PLATE_STRUCTURAL', 'CONSTRUCTION', '48.5', '8.7',
  '{"line1": "Sector 18 Unit 5", "city": "Pune", "state": "Maharashtra", "pincode": "411001", "lat": 18.5204, "lng": 73.8567}',
  '{"depolluted": true, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-10-15", "timeWindow": "MORNING", "urgentPickup": false}',
  '["https://storage.example.com/lot7_img1.jpg"]',
  'GRADED', '47.9', 'B', '2025-10-10 10:30:00');

-- Lot 8: HMS - Grade A, DELIVERED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, created_at) VALUES
(2, 2, 'HMS', 'INDUSTRIAL', '39.5', '7.2',
  '{"line1": "Sector 18 Unit 5", "city": "Pune", "state": "Maharashtra", "pincode": "411001", "lat": 18.5204, "lng": 73.8567}',
  '{"depolluted": true, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-10-25", "timeWindow": "AFTERNOON", "urgentPickup": false}',
  '["https://storage.example.com/lot8_img1.jpg"]',
  'DELIVERED', '39.0', '2025-10-22 11:00:00');

-- PLATINUM VENDOR 3 LOTS (3 lots - All Grade A)
-- Lot 9: HMS - Grade A, PAID
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(3, 3, 'HMS', 'INDUSTRIAL', '46.2', '8.5',
  '{"line1": "Plot 12 Industrial Park", "city": "Ahmedabad", "state": "Gujarat", "pincode": "380015", "lat": 23.0225, "lng": 72.5714}',
  '{"depolluted": true, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-09-10", "timeWindow": "MORNING", "urgentPickup": false}',
  '["https://storage.example.com/lot9_img1.jpg"]',
  'PAID', '45.8', 'A', '2025-09-05 08:00:00');

-- Lot 10: Shredded Scrap - Grade A, INVOICED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(3, 3, 'SHREDDED_SCRAP', 'AUTO', '33.0', '6.5',
  '{"line1": "Plot 12 Industrial Park", "city": "Ahmedabad", "state": "Gujarat", "pincode": "380015", "lat": 23.0225, "lng": 72.5714}',
  '{"depolluted": true, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-10-01", "timeWindow": "AFTERNOON", "urgentPickup": false}',
  '["https://storage.example.com/lot10_img1.jpg"]',
  'INVOICED', '32.7', 'A', '2025-09-28 09:15:00');

-- Lot 11: HMS - Grade A, IN_TRANSIT
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, created_at) VALUES
(3, 3, 'HMS', 'CONSTRUCTION', '52.5', '9.8',
  '{"line1": "Plot 12 Industrial Park", "city": "Ahmedabad", "state": "Gujarat", "pincode": "380015", "lat": 23.0225, "lng": 72.5714}',
  '{"depolluted": true, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-10-28", "timeWindow": "MORNING", "urgentPickup": true}',
  '["https://storage.example.com/lot11_img1.jpg"]',
  'IN_TRANSIT', '2025-10-26 07:30:00');

-- GOLD VENDOR 4 LOTS (3 lots - Mix of A, B, C)
-- Lot 12: HMS - Grade A, GRADED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(4, 4, 'HMS', 'INDUSTRIAL', '28.5', '5.8',
  '{"line1": "45 Industrial Zone", "city": "Surat", "state": "Gujarat", "pincode": "395006", "lat": 21.1702, "lng": 72.8311}',
  '{"depolluted": true, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-09-18", "timeWindow": "MORNING", "urgentPickup": false}',
  '["https://storage.example.com/lot12_img1.jpg"]',
  'GRADED', '28.1', 'A', '2025-09-12 08:45:00');

-- Lot 13: Turnings - Grade B, PAID
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(4, 4, 'TURNINGS', 'INDUSTRIAL', '19.8', '4.5',
  '{"line1": "45 Industrial Zone", "city": "Surat", "state": "Gujarat", "pincode": "395006", "lat": 21.1702, "lng": 72.8311}',
  '{"depolluted": true, "segregated": true, "sized": false}',
  '{"requestedDate": "2025-10-08", "timeWindow": "AFTERNOON", "urgentPickup": false}',
  '["https://storage.example.com/lot13_img1.jpg"]',
  'PAID', '19.5', 'B', '2025-10-03 09:30:00');

-- Lot 14: Shredded Scrap - Grade C, INVOICED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(4, 4, 'SHREDDED_SCRAP', 'AUTO', '24.2', '5.2',
  '{"line1": "45 Industrial Zone", "city": "Surat", "state": "Gujarat", "pincode": "395006", "lat": 21.1702, "lng": 72.8311}',
  '{"depolluted": false, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-10-22", "timeWindow": "MORNING", "urgentPickup": false}',
  '["https://storage.example.com/lot14_img1.jpg"]',
  'INVOICED', '23.8', 'C', '2025-10-18 10:00:00');

-- GOLD VENDOR 5 LOTS (3 lots - Mix including Rejected)
-- Lot 15: Plate & Structural - Grade B, PAID
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(5, 5, 'PLATE_STRUCTURAL', 'CONSTRUCTION', '41.5', '7.9',
  '{"line1": "Plot 78 Phase 2", "city": "Jaipur", "state": "Rajasthan", "pincode": "302001", "lat": 26.9124, "lng": 75.7873}',
  '{"depolluted": true, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-09-05", "timeWindow": "MORNING", "urgentPickup": false}',
  '["https://storage.example.com/lot15_img1.jpg"]',
  'PAID', '41.0', 'B', '2025-09-01 08:20:00');

-- Lot 16: HMS - Grade C, GRADED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(5, 5, 'HMS', 'INDUSTRIAL', '32.0', '6.8',
  '{"line1": "Plot 78 Phase 2", "city": "Jaipur", "state": "Rajasthan", "pincode": "302001", "lat": 26.9124, "lng": 75.7873}',
  '{"depolluted": false, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-10-12", "timeWindow": "AFTERNOON", "urgentPickup": false}',
  '["https://storage.example.com/lot16_img1.jpg"]',
  'GRADED', '31.5', 'C', '2025-10-08 09:45:00');

-- Lot 17: Shredded Scrap - REJECTED, GRADED (with dispute)
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(5, 5, 'SHREDDED_SCRAP', 'ELECTRONICS', '18.5', '4.2',
  '{"line1": "Plot 78 Phase 2", "city": "Jaipur", "state": "Rajasthan", "pincode": "302001", "lat": 26.9124, "lng": 75.7873}',
  '{"depolluted": false, "segregated": false, "sized": false}',
  '{"requestedDate": "2025-10-20", "timeWindow": "MORNING", "urgentPickup": false}',
  '["https://storage.example.com/lot17_img1.jpg"]',
  'GRADED', '18.2', 'REJECTED', '2025-10-17 10:15:00');

-- GOLD VENDOR 6 LOTS (3 lots)
-- Lot 18: HMS - Grade B, INVOICED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(6, 6, 'HMS', 'INDUSTRIAL', '36.0', '7.1',
  '{"line1": "Industrial Area Sector 12", "city": "Hyderabad", "state": "Telangana", "pincode": "500032", "lat": 17.3850, "lng": 78.4867}',
  '{"depolluted": true, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-09-22", "timeWindow": "AFTERNOON", "urgentPickup": false}',
  '["https://storage.example.com/lot18_img1.jpg"]',
  'INVOICED', '35.6', 'B', '2025-09-18 08:50:00');

-- Lot 19: Shredded Scrap - Grade A, GRADED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(6, 6, 'SHREDDED_SCRAP', 'AUTO', '27.5', '5.9',
  '{"line1": "Industrial Area Sector 12", "city": "Hyderabad", "state": "Telangana", "pincode": "500032", "lat": 17.3850, "lng": 78.4867}',
  '{"depolluted": true, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-10-10", "timeWindow": "MORNING", "urgentPickup": false}',
  '["https://storage.example.com/lot19_img1.jpg"]',
  'GRADED', '27.2', 'A', '2025-10-06 09:20:00');

-- Lot 20: Turnings - Grade C, TESTED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, created_at) VALUES
(6, 6, 'TURNINGS', 'INDUSTRIAL', '21.0', '4.8',
  '{"line1": "Industrial Area Sector 12", "city": "Hyderabad", "state": "Telangana", "pincode": "500032", "lat": 17.3850, "lng": 78.4867}',
  '{"depolluted": false, "segregated": true, "sized": false}',
  '{"requestedDate": "2025-10-26", "timeWindow": "AFTERNOON", "urgentPickup": false}',
  '["https://storage.example.com/lot20_img1.jpg"]',
  'TESTED', '20.6', '2025-10-24 10:00:00');

-- SILVER VENDOR 7 LOTS (Turnaround - 3 lots with quality issues)
-- Lot 21: HMS - Grade C, GRADED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(7, 7, 'HMS', 'INDUSTRIAL', '34.0', '7.0',
  '{"line1": "Plot 23 Industrial Belt", "city": "Nagpur", "state": "Maharashtra", "pincode": "440001", "lat": 21.1458, "lng": 79.0882}',
  '{"depolluted": false, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-09-15", "timeWindow": "MORNING", "urgentPickup": false}',
  '["https://storage.example.com/lot21_img1.jpg"]',
  'GRADED', '33.5', 'C', '2025-09-10 08:30:00');

-- Lot 22: Shredded Scrap - Grade B, PAID
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(7, 7, 'SHREDDED_SCRAP', 'AUTO', '26.5', '5.7',
  '{"line1": "Plot 23 Industrial Belt", "city": "Nagpur", "state": "Maharashtra", "pincode": "440001", "lat": 21.1458, "lng": 79.0882}',
  '{"depolluted": true, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-10-05", "timeWindow": "AFTERNOON", "urgentPickup": false}',
  '["https://storage.example.com/lot22_img1.jpg"]',
  'PAID', '26.2', 'B', '2025-10-01 09:00:00');

-- Lot 23: Plate & Structural - REJECTED, GRADED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(7, 7, 'PLATE_STRUCTURAL', 'CONSTRUCTION', '29.0', '6.2',
  '{"line1": "Plot 23 Industrial Belt", "city": "Nagpur", "state": "Maharashtra", "pincode": "440001", "lat": 21.1458, "lng": 79.0882}',
  '{"depolluted": false, "segregated": false, "sized": false}',
  '{"requestedDate": "2025-10-18", "timeWindow": "MORNING", "urgentPickup": false}',
  '["https://storage.example.com/lot23_img1.jpg"]',
  'GRADED', '28.7', 'REJECTED', '2025-10-15 10:30:00');

-- SILVER VENDOR 8 LOTS (3 lots)
-- Lot 24: HMS - Grade B, INVOICED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(8, 8, 'HMS', 'INDUSTRIAL', '31.5', '6.5',
  '{"line1": "Urban Industrial Complex", "city": "Bangalore", "state": "Karnataka", "pincode": "560001", "lat": 12.9716, "lng": 77.5946}',
  '{"depolluted": true, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-09-28", "timeWindow": "MORNING", "urgentPickup": false}',
  '["https://storage.example.com/lot24_img1.jpg"]',
  'INVOICED', '31.1', 'B', '2025-09-24 08:15:00');

-- Lot 25: Turnings - Grade C, GRADED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(8, 8, 'TURNINGS', 'INDUSTRIAL', '17.0', '4.0',
  '{"line1": "Urban Industrial Complex", "city": "Bangalore", "state": "Karnataka", "pincode": "560001", "lat": 12.9716, "lng": 77.5946}',
  '{"depolluted": false, "segregated": true, "sized": false}',
  '{"requestedDate": "2025-10-14", "timeWindow": "AFTERNOON", "urgentPickup": false}',
  '["https://storage.example.com/lot25_img1.jpg"]',
  'GRADED', '16.7', 'C', '2025-10-11 09:40:00');

-- Lot 26: Shredded Scrap - Grade A, DELIVERED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, created_at) VALUES
(8, 8, 'SHREDDED_SCRAP', 'AUTO', '23.5', '5.1',
  '{"line1": "Urban Industrial Complex", "city": "Bangalore", "state": "Karnataka", "pincode": "560001", "lat": 12.9716, "lng": 77.5946}',
  '{"depolluted": true, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-10-27", "timeWindow": "MORNING", "urgentPickup": false}',
  '["https://storage.example.com/lot26_img1.jpg"]',
  'DELIVERED', '23.2', '2025-10-25 07:45:00');

-- SILVER VENDOR 9 LOTS (3 lots - Spot contract)
-- Lot 27: HMS - Grade B, GRADED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(9, 10, 'HMS', 'CONSTRUCTION', '38.0', '7.5',
  '{"line1": "Auto Market Sector 25", "city": "Ludhiana", "state": "Punjab", "pincode": "141001", "lat": 30.9010, "lng": 75.8573}',
  '{"depolluted": true, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-08-15", "timeWindow": "MORNING", "urgentPickup": false}',
  '["https://storage.example.com/lot27_img1.jpg"]',
  'GRADED', '37.6', 'B', '2025-08-10 08:00:00');

-- Lot 28: Shredded Scrap - Grade C, PAID
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(9, 10, 'SHREDDED_SCRAP', 'AUTO', '25.0', '5.4',
  '{"line1": "Auto Market Sector 25", "city": "Ludhiana", "state": "Punjab", "pincode": "141001", "lat": 30.9010, "lng": 75.8573}',
  '{"depolluted": false, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-09-08", "timeWindow": "AFTERNOON", "urgentPickup": false}',
  '["https://storage.example.com/lot28_img1.jpg"]',
  'PAID', '24.7', 'C', '2025-09-04 09:10:00');

-- Lot 29: Plate & Structural - REJECTED, GRADED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(9, 10, 'PLATE_STRUCTURAL', 'CONSTRUCTION', '44.0', '8.8',
  '{"line1": "Auto Market Sector 25", "city": "Ludhiana", "state": "Punjab", "pincode": "141001", "lat": 30.9010, "lng": 75.8573}',
  '{"depolluted": false, "segregated": false, "sized": false}',
  '{"requestedDate": "2025-09-25", "timeWindow": "MORNING", "urgentPickup": false}',
  '["https://storage.example.com/lot29_img1.jpg"]',
  'GRADED', '43.5', 'REJECTED', '2025-09-22 10:20:00');

-- BRONZE VENDOR 10 LOTS (3 lots - Lower quality)
-- Lot 30: HMS - Grade C, GRADED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(10, 9, 'HMS', 'INDUSTRIAL', '27.5', '5.9',
  '{"line1": "Plot 67 Small Scale Area", "city": "Kanpur", "state": "Uttar Pradesh", "pincode": "208001", "lat": 26.4499, "lng": 80.3319}',
  '{"depolluted": false, "segregated": true, "sized": false}',
  '{"requestedDate": "2025-10-02", "timeWindow": "MORNING", "urgentPickup": false}',
  '["https://storage.example.com/lot30_img1.jpg"]',
  'GRADED', '27.1', 'C', '2025-09-28 08:25:00');

-- Lot 31: Shredded Scrap - REJECTED, GRADED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(10, 9, 'SHREDDED_SCRAP', 'WHITE_GOODS', '19.0', '4.5',
  '{"line1": "Plot 67 Small Scale Area", "city": "Kanpur", "state": "Uttar Pradesh", "pincode": "208001", "lat": 26.4499, "lng": 80.3319}',
  '{"depolluted": false, "segregated": false, "sized": false}',
  '{"requestedDate": "2025-10-16", "timeWindow": "AFTERNOON", "urgentPickup": false}',
  '["https://storage.example.com/lot31_img1.jpg"]',
  'GRADED', '18.6', 'REJECTED', '2025-10-13 09:50:00');

-- Lot 32: Turnings - Grade B, INVOICED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(10, 9, 'TURNINGS', 'INDUSTRIAL', '16.0', '3.8',
  '{"line1": "Plot 67 Small Scale Area", "city": "Kanpur", "state": "Uttar Pradesh", "pincode": "208001", "lat": 26.4499, "lng": 80.3319}',
  '{"depolluted": true, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-10-25", "timeWindow": "MORNING", "urgentPickup": false}',
  '["https://storage.example.com/lot32_img1.jpg"]',
  'INVOICED', '15.7', 'B', '2025-10-22 08:30:00');

-- BRONZE VENDOR 11 LOTS (2 lots - New entry)
-- Lot 33: HMS - Grade C, GRADED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(11, 11, 'HMS', 'CONSTRUCTION', '22.0', '5.0',
  '{"line1": "Rural Industrial Unit NH-8", "city": "Vadodara", "state": "Gujarat", "pincode": "390001", "lat": 22.3072, "lng": 73.1812}',
  '{"depolluted": false, "segregated": true, "sized": false}',
  '{"requestedDate": "2025-09-12", "timeWindow": "AFTERNOON", "urgentPickup": false}',
  '["https://storage.example.com/lot33_img1.jpg"]',
  'GRADED', '21.6', 'C', '2025-09-08 09:00:00');

-- Lot 34: Shredded Scrap - REJECTED, GRADED
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(11, 11, 'SHREDDED_SCRAP', 'WHITE_GOODS', '14.5', '3.5',
  '{"line1": "Rural Industrial Unit NH-8", "city": "Vadodara", "state": "Gujarat", "pincode": "390001", "lat": 22.3072, "lng": 73.1812}',
  '{"depolluted": false, "segregated": false, "sized": false}',
  '{"requestedDate": "2025-10-08", "timeWindow": "MORNING", "urgentPickup": false}',
  '["https://storage.example.com/lot34_img1.jpg"]',
  'GRADED', '14.2', 'REJECTED', '2025-10-05 10:15:00');

-- BRONZE VENDOR 12 LOTS (2 lots - Startup improving)
-- Lot 35: HMS - Grade B, PAID
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, final_weight, final_grade, created_at) VALUES
(12, 12, 'HMS', 'INDUSTRIAL', '30.0', '6.3',
  '{"line1": "Eco Industrial Park Unit 12", "city": "Kochi", "state": "Kerala", "pincode": "682001", "lat": 9.9312, "lng": 76.2673}',
  '{"depolluted": true, "segregated": true, "sized": true}',
  '{"requestedDate": "2025-10-01", "timeWindow": "MORNING", "urgentPickup": false}',
  '["https://storage.example.com/lot35_img1.jpg"]',
  'PAID', '29.6', 'B', '2025-09-27 08:40:00');

-- Lot 36: Shredded Scrap - Grade C, IN_TRANSIT
INSERT INTO lots (vendor_id, contract_id, material_type, source_type, estimated_weight, estimated_volume, location,
  pre_processing, pickup_slot, media_urls, status, created_at) VALUES
(12, 12, 'SHREDDED_SCRAP', 'AUTO', '20.5', '4.7',
  '{"line1": "Eco Industrial Park Unit 12", "city": "Kochi", "state": "Kerala", "pincode": "682001", "lat": 9.9312, "lng": 76.2673}',
  '{"depolluted": true, "segregated": true, "sized": false}',
  '{"requestedDate": "2025-10-27", "timeWindow": "AFTERNOON", "urgentPickup": false}',
  '["https://storage.example.com/lot36_img1.jpg"]',
  'IN_TRANSIT', '2025-10-26 09:00:00');

-- ============================================================================
-- CONTINUED IN NEXT FILE...
-- ============================================================================
-- FerroHaat 2.0 - Demo Data Seed Script (Part 3)
-- Quality Tests, Routes, Inventory, Invoices, Incidents

-- ============================================================================
-- STEP 8: CREATE QUALITY TESTS FOR GRADED LOTS
-- ============================================================================

-- Quality Tests for Grade A Lots
-- Lot 1: Grade A - Excellent chemistry
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo, 
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(1, 'qa_001', '0.28', '0.03', '0.12', '0.05', '0.02', '2.85', 'LOW', 95, 'A', 
  'https://storage.example.com/certificates/lot1_coq.pdf', '2025-09-17 14:00:00');

-- Lot 2: Grade A
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(2, 'qa_002', '0.30', '0.035', '0.10', '0.04', '0.015', '2.92', 'LOW', 92, 'A',
  'https://storage.example.com/certificates/lot2_coq.pdf', '2025-10-07 15:30:00');

-- Lot 5: Grade A
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(5, 'qa_001', '0.32', '0.037', '0.08', '0.03', '0.01', '2.88', 'LOW', 94, 'A',
  'https://storage.example.com/certificates/lot5_coq.pdf', '2025-08-28 14:15:00');

-- Lot 6: Grade A
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(6, 'qa_002', '0.29', '0.032', '0.11', '0.045', '0.02', '2.90', 'LOW', 93, 'A',
  'https://storage.example.com/certificates/lot6_coq.pdf', '2025-09-23 16:00:00');

-- Lot 9: Grade A
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(9, 'qa_001', '0.31', '0.034', '0.09', '0.04', '0.018', '2.87', 'LOW', 96, 'A',
  'https://storage.example.com/certificates/lot9_coq.pdf', '2025-09-13 15:45:00');

-- Lot 10: Grade A
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(10, 'qa_002', '0.33', '0.038', '0.07', '0.035', '0.012', '2.94', 'LOW', 91, 'A',
  'https://storage.example.com/certificates/lot10_coq.pdf', '2025-10-05 14:30:00');

-- Lot 12: Grade A
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(12, 'qa_001', '0.34', '0.039', '0.06', '0.03', '0.01', '2.86', 'LOW', 90, 'A',
  'https://storage.example.com/certificates/lot12_coq.pdf', '2025-09-21 16:15:00');

-- Lot 19: Grade A
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(19, 'qa_002', '0.30', '0.036', '0.10', '0.042', '0.016', '2.91', 'LOW', 92, 'A',
  'https://storage.example.com/certificates/lot19_coq.pdf', '2025-10-13 15:00:00');

-- Quality Tests for Grade B Lots
-- Lot 3: Grade B - Higher contaminants
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(3, 'qa_001', '0.42', '0.048', '0.15', '0.08', '0.03', '2.75', 'MODERATE', 82, 'B',
  'https://storage.example.com/certificates/lot3_coq.pdf', '2025-10-22 14:45:00');

-- Lot 7: Grade B
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(7, 'qa_002', '0.45', '0.05', '0.14', '0.075', '0.028', '2.78', 'MODERATE', 80, 'B',
  'https://storage.example.com/certificates/lot7_coq.pdf', '2025-10-17 15:30:00');

-- Lot 13: Grade B
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(13, 'qa_001', '0.40', '0.046', '0.16', '0.07', '0.025', '2.80', 'MODERATE', 83, 'B',
  'https://storage.example.com/certificates/lot13_coq.pdf', '2025-10-11 16:00:00');

-- Lot 15: Grade B
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(15, 'qa_002', '0.43', '0.049', '0.13', '0.078', '0.027', '2.76', 'MODERATE', 81, 'B',
  'https://storage.example.com/certificates/lot15_coq.pdf', '2025-09-08 14:20:00');

-- Lot 18: Grade B
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(18, 'qa_001', '0.44', '0.047', '0.12', '0.08', '0.029', '2.77', 'MODERATE', 79, 'B',
  'https://storage.example.com/certificates/lot18_coq.pdf', '2025-09-25 15:15:00');

-- Lot 22: Grade B
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(22, 'qa_002', '0.41', '0.045', '0.14', '0.076', '0.026', '2.79', 'MODERATE', 84, 'B',
  'https://storage.example.com/certificates/lot22_coq.pdf', '2025-10-07 16:30:00');

-- Lot 24: Grade B
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(24, 'qa_001', '0.46', '0.051', '0.11', '0.073', '0.024', '2.74', 'MODERATE', 78, 'B',
  'https://storage.example.com/certificates/lot24_coq.pdf', '2025-10-01 14:50:00');

-- Lot 27: Grade B
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(27, 'qa_002', '0.42', '0.048', '0.15', '0.077', '0.028', '2.76', 'MODERATE', 82, 'B',
  'https://storage.example.com/certificates/lot27_coq.pdf', '2025-08-18 15:45:00');

-- Lot 32: Grade B
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(32, 'qa_001', '0.44', '0.050', '0.13', '0.075', '0.027', '2.78', 'MODERATE', 80, 'B',
  'https://storage.example.com/certificates/lot32_coq.pdf', '2025-10-27 16:15:00');

-- Lot 35: Grade B
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(35, 'qa_002', '0.43', '0.049', '0.14', '0.074', '0.025', '2.77', 'MODERATE', 81, 'B',
  'https://storage.example.com/certificates/lot35_coq.pdf', '2025-10-04 15:30:00');

-- Quality Tests for Grade C Lots
-- Lot 14: Grade C - High contaminants, poor pre-processing
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(14, 'qa_001', '0.58', '0.068', '0.22', '0.12', '0.048', '2.55', 'HIGH', 65, 'C',
  'https://storage.example.com/certificates/lot14_coq.pdf', '2025-10-24 14:00:00');

-- Lot 16: Grade C
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(16, 'qa_002', '0.62', '0.070', '0.20', '0.11', '0.045', '2.58', 'HIGH', 62, 'C',
  'https://storage.example.com/certificates/lot16_coq.pdf', '2025-10-15 15:15:00');

-- Lot 21: Grade C
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(21, 'qa_001', '0.60', '0.072', '0.21', '0.13', '0.047', '2.52', 'HIGH', 64, 'C',
  'https://storage.example.com/certificates/lot21_coq.pdf', '2025-09-18 16:30:00');

-- Lot 25: Grade C
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(25, 'qa_002', '0.59', '0.069', '0.19', '0.12', '0.046', '2.56', 'HIGH', 66, 'C',
  'https://storage.example.com/certificates/lot25_coq.pdf', '2025-10-16 14:45:00');

-- Lot 28: Grade C
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(28, 'qa_001', '0.61', '0.071', '0.18', '0.11', '0.044', '2.54', 'HIGH', 63, 'C',
  'https://storage.example.com/certificates/lot28_coq.pdf', '2025-09-11 15:00:00');

-- Lot 30: Grade C
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(30, 'qa_002', '0.63', '0.073', '0.23', '0.14', '0.049', '2.50', 'HIGH', 61, 'C',
  'https://storage.example.com/certificates/lot30_coq.pdf', '2025-10-06 16:00:00');

-- Lot 33: Grade C
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(33, 'qa_001', '0.57', '0.067', '0.20', '0.13', '0.048', '2.57', 'HIGH', 67, 'C',
  'https://storage.example.com/certificates/lot33_coq.pdf', '2025-09-14 14:30:00');

-- Quality Tests for REJECTED Lots
-- Lot 17: REJECTED - Very high contaminants, poor segregation
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(17, 'qa_001', '0.82', '0.095', '0.35', '0.18', '0.072', '2.25', 'CRITICAL', 45, 'REJECTED',
  'https://storage.example.com/certificates/lot17_coq.pdf', '2025-10-23 14:00:00');

-- Lot 23: REJECTED
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(23, 'qa_002', '0.85', '0.098', '0.32', '0.19', '0.075', '2.22', 'CRITICAL', 42, 'REJECTED',
  'https://storage.example.com/certificates/lot23_coq.pdf', '2025-10-20 15:30:00');

-- Lot 29: REJECTED
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(29, 'qa_001', '0.88', '0.102', '0.38', '0.20', '0.078', '2.18', 'CRITICAL', 40, 'REJECTED',
  'https://storage.example.com/certificates/lot29_coq.pdf', '2025-09-28 16:00:00');

-- Lot 31: REJECTED
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(31, 'qa_002', '0.90', '0.105', '0.40', '0.22', '0.080', '2.15', 'CRITICAL', 38, 'REJECTED',
  'https://storage.example.com/certificates/lot31_coq.pdf', '2025-10-18 14:45:00');

-- Lot 34: REJECTED
INSERT INTO quality_tests (lot_id, tested_by, copper_cu, tin_sn, nickel_ni, chromium_cr, molybdenum_mo,
  bulk_density, contaminant_level, visual_inspection_score, final_grade, certificate_url, tested_at) VALUES
(34, 'qa_001', '0.87', '0.100', '0.36', '0.21', '0.076', '2.20', 'CRITICAL', 41, 'REJECTED',
  'https://storage.example.com/certificates/lot34_coq.pdf', '2025-10-10 15:15:00');

-- ============================================================================
-- STEP 9: CREATE 4 OPTIMIZED ROUTES
-- ============================================================================

-- Route 1: Urban Route - Mumbai cluster (Multiple stops, short distances)
INSERT INTO routes (lot_ids, driver_name, vehicle_number, vehicle_capacity_kg, vehicle_capacity_cbm,
  status, pickup_date, total_distance_km, total_cost, optimization) VALUES
(ARRAY[1, 2, 3], 'Suresh Patil', 'MH-02-AB-1234', '10000', '25',
  'COMPLETED', '2025-09-15', '45.2', '5850',
  '{"algorithm": "NEAREST_NEIGHBOR", "totalDistance": 45.2, "estimatedCost": 5850, "stops": [
    {"lotId": 1, "sequence": 1, "location": {"city": "Mumbai", "lat": 19.0760, "lng": 72.8777}, "distance": 15.5},
    {"lotId": 2, "sequence": 2, "location": {"city": "Mumbai", "lat": 19.0760, "lng": 72.8777}, "distance": 12.3},
    {"lotId": 3, "sequence": 3, "location": {"city": "Mumbai", "lat": 19.0760, "lng": 72.8777}, "distance": 17.4}
  ]}'::jsonb);

-- Route 2: Regional Route - Pune to Jamshedpur (Medium distance)
INSERT INTO routes (lot_ids, driver_name, vehicle_number, vehicle_capacity_kg, vehicle_capacity_cbm,
  status, pickup_date, total_distance_km, total_cost, optimization) VALUES
(ARRAY[5, 6, 7], 'Rajesh Kumar', 'MH-12-CD-5678', '12000', '30',
  'COMPLETED', '2025-09-20', '178.5', '21200',
  '{"algorithm": "NEAREST_NEIGHBOR", "totalDistance": 178.5, "estimatedCost": 21200, "stops": [
    {"lotId": 5, "sequence": 1, "location": {"city": "Pune", "lat": 18.5204, "lng": 73.8567}, "distance": 58.2},
    {"lotId": 6, "sequence": 2, "location": {"city": "Pune", "lat": 18.5204, "lng": 73.8567}, "distance": 62.7},
    {"lotId": 7, "sequence": 3, "location": {"city": "Pune", "lat": 18.5204, "lng": 73.8567}, "distance": 57.6}
  ]}'::jsonb);

-- Route 3: Long-haul Route - Gujarat to Jamshedpur (Long distance, backhaul potential)
INSERT INTO routes (lot_ids, driver_name, vehicle_number, vehicle_capacity_kg, vehicle_capacity_cbm,
  status, pickup_date, total_distance_km, total_cost, optimization) VALUES
(ARRAY[9, 10, 12], 'Vikram Singh', 'GJ-01-EF-9012', '15000', '35',
  'COMPLETED', '2025-09-10', '425.8', '48500',
  '{"algorithm": "NEAREST_NEIGHBOR", "totalDistance": 425.8, "estimatedCost": 48500, "backhaul": true, "stops": [
    {"lotId": 9, "sequence": 1, "location": {"city": "Ahmedabad", "lat": 23.0225, "lng": 72.5714}, "distance": 142.5},
    {"lotId": 10, "sequence": 2, "location": {"city": "Ahmedabad", "lat": 23.0225, "lng": 72.5714}, "distance": 138.7},
    {"lotId": 12, "sequence": 3, "location": {"city": "Surat", "lat": 21.1702, "lng": 72.8311}, "distance": 144.6}
  ]}'::jsonb);

-- Route 4: Active Route - In Transit (Mixed vendors)
INSERT INTO routes (lot_ids, driver_name, vehicle_number, vehicle_capacity_kg, vehicle_capacity_cbm,
  status, pickup_date, total_distance_km, total_cost, optimization) VALUES
(ARRAY[8, 11, 26], 'Amit Sharma', 'KA-03-GH-3456', '10000', '28',
  'IN_TRANSIT', '2025-10-26', '285.3', '32800',
  '{"algorithm": "NEAREST_NEIGHBOR", "totalDistance": 285.3, "estimatedCost": 32800, "stops": [
    {"lotId": 8, "sequence": 1, "location": {"city": "Pune", "lat": 18.5204, "lng": 73.8567}, "distance": 95.4},
    {"lotId": 11, "sequence": 2, "location": {"city": "Ahmedabad", "lat": 23.0225, "lng": 72.5714}, "distance": 98.2},
    {"lotId": 26, "sequence": 3, "location": {"city": "Bangalore", "lat": 12.9716, "lng": 77.5946}, "distance": 91.7}
  ]}'::jsonb);

-- ============================================================================
-- STEP 10: CREATE INVENTORY BINS WITH FIFO TRACKING
-- ============================================================================

-- Grade A Bins (High utilization)
INSERT INTO inventory_bins (bin_number, grade, capacity_kg, current_stock_kg, location_hub, lot_ids_fifo,
  last_pickup_date, utilization_percent, status) VALUES
('BIN-A-001', 'A', '50000', '45800', 'HUB_MUM_01', ARRAY[1, 5, 9], '2025-09-13', 91.60, 'ACTIVE'),
('BIN-A-002', 'A', '50000', '37900', 'HUB_MUM_01', ARRAY[2, 6, 10], '2025-10-05', 75.80, 'ACTIVE'),
('BIN-A-003', 'A', '50000', '28100', 'HUB_DEL_01', ARRAY[12], '2025-09-21', 56.20, 'ACTIVE');

-- Grade B Bins (Medium utilization)
INSERT INTO inventory_bins (bin_number, grade, capacity_kg, current_stock_kg, location_hub, lot_ids_fifo,
  last_pickup_date, utilization_percent, status) VALUES
('BIN-B-001', 'B', '40000', '31100', 'HUB_MUM_01', ARRAY[24, 18], '2025-10-01', 77.75, 'ACTIVE'),
('BIN-B-002', 'B', '40000', '26200', 'HUB_DEL_01', ARRAY[22, 13], '2025-10-11', 65.50, 'ACTIVE'),
('BIN-B-003', 'B', '40000', '19500', 'HUB_MUM_01', ARRAY[32], '2025-10-27', 48.75, 'ACTIVE');

-- Grade C Bins (Lower utilization, some lots pending rework)
INSERT INTO inventory_bins (bin_number, grade, capacity_kg, current_stock_kg, location_hub, lot_ids_fifo,
  last_pickup_date, utilization_percent, status) VALUES
('BIN-C-001', 'C', '30000', '23800', 'HUB_MUM_01', ARRAY[14], '2025-10-24', 79.33, 'ACTIVE'),
('BIN-C-002', 'C', '30000', '16700', 'HUB_DEL_01', ARRAY[25], '2025-10-16', 55.67, 'ACTIVE'),
('BIN-C-003', 'C', '30000', '21600', 'HUB_MUM_01', ARRAY[33], '2025-09-14', 72.00, 'ACTIVE');

-- Rejected Materials Bin (Quarantine)
INSERT INTO inventory_bins (bin_number, grade, capacity_kg, current_stock_kg, location_hub, lot_ids_fifo,
  last_pickup_date, utilization_percent, status) VALUES
('BIN-R-001', 'REJECTED', '20000', '18200', 'HUB_MUM_01', ARRAY[17, 31, 34], '2025-10-23', 91.00, 'QUARANTINE');

-- ============================================================================
-- STEP 11: CREATE 15 INVOICES ACROSS ALL PAYMENT STATUSES
-- ============================================================================

-- COMPLETED Invoices (8 invoices - Platinum & Gold vendors)
-- Invoice 1: Lot 1 - Grade A, PAID
INSERT INTO invoices (lot_id, vendor_id, contract_id, amount, weight_kg, grade, payment_status,
  due_date, escrow_milestones, invoice_date, payment_date) VALUES
(1, 1, 1, '1211040.00', '44.8', 'A', 'COMPLETED', '2025-10-18', 
  '{"PICKUP_COMPLETE": {"date": "2025-09-15", "verified": true}, 
    "DELIVERY_COMPLETE": {"date": "2025-09-16", "verified": true},
    "TESTING_COMPLETE": {"date": "2025-09-17", "verified": true},
    "INVOICE_GENERATED": {"date": "2025-09-18", "verified": true}}'::jsonb,
  '2025-09-18', '2025-10-15');

-- Invoice 2: Lot 5 - Grade A, PAID
INSERT INTO invoices (lot_id, vendor_id, contract_id, amount, weight_kg, grade, payment_status,
  due_date, escrow_milestones, invoice_date, payment_date) VALUES
(5, 2, 2, '1103850.00', '41.5', 'A', 'COMPLETED', '2025-09-28',
  '{"PICKUP_COMPLETE": {"date": "2025-08-25", "verified": true},
    "DELIVERY_COMPLETE": {"date": "2025-08-26", "verified": true},
    "TESTING_COMPLETE": {"date": "2025-08-28", "verified": true},
    "INVOICE_GENERATED": {"date": "2025-08-29", "verified": true}}'::jsonb,
  '2025-08-29', '2025-09-25');

-- Invoice 3: Lot 9 - Grade A, PAID
INSERT INTO invoices (lot_id, vendor_id, contract_id, amount, weight_kg, grade, payment_status,
  due_date, escrow_milestones, invoice_date, payment_date) VALUES
(9, 3, 3, '1259700.00', '45.8', 'A', 'COMPLETED', '2025-10-14',
  '{"PICKUP_COMPLETE": {"date": "2025-09-10", "verified": true},
    "DELIVERY_COMPLETE": {"date": "2025-09-11", "verified": true},
    "TESTING_COMPLETE": {"date": "2025-09-13", "verified": true},
    "INVOICE_GENERATED": {"date": "2025-09-14", "verified": true}}'::jsonb,
  '2025-09-14', '2025-10-10');

-- Invoice 4: Lot 13 - Grade B, PAID
INSERT INTO invoices (lot_id, vendor_id, contract_id, amount, weight_kg, grade, payment_status,
  due_date, escrow_milestones, invoice_date, payment_date) VALUES
(13, 4, 4, '477750.00', '19.5', 'B', 'COMPLETED', '2025-11-18',
  '{"PICKUP_COMPLETE": {"date": "2025-10-08", "verified": true},
    "DELIVERY_COMPLETE": {"date": "2025-10-09", "verified": true},
    "TESTING_COMPLETE": {"date": "2025-10-11", "verified": true},
    "INVOICE_GENERATED": {"date": "2025-10-12", "verified": true}}'::jsonb,
  '2025-10-04', '2025-11-15');

-- Invoice 5: Lot 15 - Grade B, PAID
INSERT INTO invoices (lot_id, vendor_id, contract_id, amount, weight_kg, grade, payment_status,
  due_date, escrow_milestones, invoice_date, payment_date) VALUES
(15, 5, 5, '1082400.00', '41.0', 'B', 'COMPLETED', '2025-10-17',
  '{"PICKUP_COMPLETE": {"date": "2025-09-05", "verified": true},
    "DELIVERY_COMPLETE": {"date": "2025-09-06", "verified": true},
    "TESTING_COMPLETE": {"date": "2025-09-08", "verified": true},
    "INVOICE_GENERATED": {"date": "2025-09-09", "verified": true}}'::jsonb,
  '2025-09-02', '2025-10-14');

-- Invoice 6: Lot 22 - Grade B, PAID
INSERT INTO invoices (lot_id, vendor_id, contract_id, amount, weight_kg, grade, payment_status,
  due_date, escrow_milestones, invoice_date, payment_date) VALUES
(22, 7, 7, '641900.00', '26.2', 'B', 'COMPLETED', '2025-11-30',
  '{"PICKUP_COMPLETE": {"date": "2025-10-05", "verified": true},
    "DELIVERY_COMPLETE": {"date": "2025-10-06", "verified": true},
    "TESTING_COMPLETE": {"date": "2025-10-07", "verified": true},
    "INVOICE_GENERATED": {"date": "2025-10-08", "verified": true}}'::jsonb,
  '2025-10-01', '2025-11-27');

-- Invoice 7: Lot 28 - Grade C, PAID
INSERT INTO invoices (lot_id, vendor_id, contract_id, amount, weight_kg, grade, payment_status,
  due_date, escrow_milestones, invoice_date, payment_date) VALUES
(28, 9, 10, '530575.00', '24.7', 'C', 'COMPLETED', '2025-09-24',
  '{"PICKUP_COMPLETE": {"date": "2025-09-08", "verified": true},
    "DELIVERY_COMPLETE": {"date": "2025-09-09", "verified": true},
    "TESTING_COMPLETE": {"date": "2025-09-11", "verified": true},
    "INVOICE_GENERATED": {"date": "2025-09-12", "verified": true}}'::jsonb,
  '2025-09-04', '2025-09-20');

-- Invoice 8: Lot 35 - Grade B, PAID
INSERT INTO invoices (lot_id, vendor_id, contract_id, amount, weight_kg, grade, payment_status,
  due_date, escrow_milestones, invoice_date, payment_date) VALUES
(35, 12, 12, '716320.00', '29.6', 'B', 'COMPLETED', '2025-10-17',
  '{"PICKUP_COMPLETE": {"date": "2025-10-01", "verified": true},
    "DELIVERY_COMPLETE": {"date": "2025-10-02", "verified": true},
    "TESTING_COMPLETE": {"date": "2025-10-04", "verified": true},
    "INVOICE_GENERATED": {"date": "2025-10-05", "verified": true}}'::jsonb,
  '2025-09-27', '2025-10-14');

-- PROCESSING Invoices (4 invoices)
-- Invoice 9: Lot 2 - Grade A, PROCESSING
INSERT INTO invoices (lot_id, vendor_id, contract_id, amount, weight_kg, grade, payment_status,
  due_date, escrow_milestones, invoice_date) VALUES
(2, 1, 1, '1023300.00', '37.9', 'A', 'PROCESSING', '2025-11-08',
  '{"PICKUP_COMPLETE": {"date": "2025-10-05", "verified": true},
    "DELIVERY_COMPLETE": {"date": "2025-10-06", "verified": true},
    "TESTING_COMPLETE": {"date": "2025-10-07", "verified": true},
    "INVOICE_GENERATED": {"date": "2025-10-09", "verified": true}}'::jsonb,
  '2025-10-09');

-- Invoice 10: Lot 6 - Grade A, PROCESSING
INSERT INTO invoices (lot_id, vendor_id, contract_id, amount, weight_kg, grade, payment_status,
  due_date, escrow_milestones, invoice_date) VALUES
(6, 2, 2, '938980.00', '35.3', 'A', 'PROCESSING', '2025-10-24',
  '{"PICKUP_COMPLETE": {"date": "2025-09-20", "verified": true},
    "DELIVERY_COMPLETE": {"date": "2025-09-21", "verified": true},
    "TESTING_COMPLETE": {"date": "2025-09-23", "verified": true},
    "INVOICE_GENERATED": {"date": "2025-09-24", "verified": true}}'::jsonb,
  '2025-09-24');

-- Invoice 11: Lot 10 - Grade A, PROCESSING
INSERT INTO invoices (lot_id, vendor_id, contract_id, amount, weight_kg, grade, payment_status,
  due_date, escrow_milestones, invoice_date) VALUES
(10, 3, 3, '899250.00', '32.7', 'A', 'PROCESSING', '2025-11-05',
  '{"PICKUP_COMPLETE": {"date": "2025-10-01", "verified": true},
    "DELIVERY_COMPLETE": {"date": "2025-10-02", "verified": true},
    "TESTING_COMPLETE": {"date": "2025-10-05", "verified": true},
    "INVOICE_GENERATED": {"date": "2025-10-06", "verified": true}}'::jsonb,
  '2025-10-06');

-- Invoice 12: Lot 18 - Grade B, PROCESSING
INSERT INTO invoices (lot_id, vendor_id, contract_id, amount, weight_kg, grade, payment_status,
  due_date, escrow_milestones, invoice_date) VALUES
(18, 6, 6, '861520.00', '35.6', 'B', 'PROCESSING', '2025-11-08',
  '{"PICKUP_COMPLETE": {"date": "2025-09-22", "verified": true},
    "DELIVERY_COMPLETE": {"date": "2025-09-23", "verified": true},
    "TESTING_COMPLETE": {"date": "2025-09-25", "verified": true},
    "INVOICE_GENERATED": {"date": "2025-09-26", "verified": true}}'::jsonb,
  '2025-09-23');

-- PENDING Invoices (2 invoices)
-- Invoice 13: Lot 24 - Grade B, PENDING
INSERT INTO invoices (lot_id, vendor_id, contract_id, amount, weight_kg, grade, payment_status,
  due_date, escrow_milestones, invoice_date) VALUES
(24, 8, 8, '777500.00', '31.1', 'B', 'PENDING', '2025-11-24',
  '{"PICKUP_COMPLETE": {"date": "2025-09-28", "verified": true},
    "DELIVERY_COMPLETE": {"date": "2025-09-29", "verified": true},
    "TESTING_COMPLETE": {"date": "2025-10-01", "verified": true},
    "INVOICE_GENERATED": {"date": "2025-10-02", "verified": true}}'::jsonb,
  '2025-09-25');

-- Invoice 14: Lot 32 - Grade B, PENDING
INSERT INTO invoices (lot_id, vendor_id, contract_id, amount, weight_kg, grade, payment_status,
  due_date, escrow_milestones, invoice_date) VALUES
(32, 10, 9, '368795.00', '15.7', 'B', 'PENDING', '2025-12-21',
  '{"PICKUP_COMPLETE": {"date": "2025-10-25", "verified": true},
    "DELIVERY_COMPLETE": {"date": "2025-10-26", "verified": true},
    "TESTING_COMPLETE": {"date": "2025-10-27", "verified": true},
    "INVOICE_GENERATED": {"date": "2025-10-28", "verified": true}}'::jsonb,
  '2025-10-22');

-- DISPUTED Invoice (1 invoice - with payment dispute incident)
-- Invoice 15: Lot 14 - Grade C, DISPUTED
INSERT INTO invoices (lot_id, vendor_id, contract_id, amount, weight_kg, grade, payment_status,
  due_date, escrow_milestones, invoice_date) VALUES
(14, 4, 4, '510940.00', '23.8', 'C', 'DISPUTED', '2025-12-08',
  '{"PICKUP_COMPLETE": {"date": "2025-10-22", "verified": true},
    "DELIVERY_COMPLETE": {"date": "2025-10-23", "verified": true},
    "TESTING_COMPLETE": {"date": "2025-10-24", "verified": true},
    "INVOICE_GENERATED": {"date": "2025-10-25", "verified": true}}'::jsonb,
  '2025-10-23');

-- ============================================================================
-- STEP 12: CREATE 12 INCIDENTS (Various Types and Severities)
-- ============================================================================

-- Safety Incidents
-- Incident 1: Safety violation at Bronze vendor (High severity)
INSERT INTO incidents (type, severity, lot_id, vendor_id, description, evidence, reported_by, 
  reported_at, status, resolution) VALUES
('SAFETY', 'HIGH', 30, 10, 'Worker found operating without proper PPE during loading operations. Safety supervisor intervened immediately.',
  '{"photos": ["https://storage.example.com/incident1_img1.jpg"], "witnessStatements": ["Supervisor observed worker without helmet and gloves"]}'::jsonb,
  'hub_001', '2025-10-02 11:30:00', 'RESOLVED',
  '{"action": "Safety training mandated for all vendor staff. Warning issued.", "resolvedBy": "ct_001", "resolvedAt": "2025-10-05 16:00:00", "notes": "Vendor agreed to complete PPE_USAGE training module"}'::jsonb);

-- Incident 2: Fire Safety - Silver vendor (Medium severity)
INSERT INTO incidents (type, severity, lot_id, vendor_id, description, evidence, reported_by,
  reported_at, status, resolution) VALUES
('SAFETY', 'MEDIUM', 21, 7, 'Improper storage of flammable materials near cutting equipment. Potential fire hazard identified during inspection.',
  '{"photos": ["https://storage.example.com/incident2_img1.jpg"], "inspectionReport": "Fire extinguishers not accessible"}'::jsonb,
  'hub_002', '2025-09-15 14:45:00', 'RESOLVED',
  '{"action": "Materials relocated, fire safety equipment installed", "resolvedBy": "ct_002", "resolvedAt": "2025-09-18 10:00:00", "notes": "Vendor completed fire safety refresher training"}'::jsonb);

-- Incident 3: Chemical handling - Bronze vendor (Critical severity)
INSERT INTO incidents (type, severity, lot_id, vendor_id, description, evidence, reported_by,
  reported_at, status, resolution) VALUES
('SAFETY', 'CRITICAL', 31, 10, 'Chemical spill during depollution process. Hazardous waste not properly contained.',
  '{"photos": ["https://storage.example.com/incident3_img1.jpg", "https://storage.example.com/incident3_img2.jpg"], "sensorData": {"chemicalType": "hydraulic fluid", "volume": "5 liters"}}'::jsonb,
  'qa_001', '2025-10-13 09:20:00', 'INVESTIGATING',
  NULL);

-- Quality Issues
-- Incident 4: Contamination - Rejected lot (High severity)
INSERT INTO incidents (type, severity, lot_id, vendor_id, description, evidence, reported_by,
  reported_at, status, resolution) VALUES
('CONTAMINATION', 'HIGH', 17, 5, 'Lot contains high levels of electronic components with non-ferrous materials. Failed segregation requirements.',
  '{"photos": ["https://storage.example.com/incident4_img1.jpg"], "testResults": {"copperPercent": 0.82, "electronicWaste": true}}'::jsonb,
  'qa_001', '2025-10-23 15:00:00', 'RESOLVED',
  '{"action": "Lot rejected. Vendor required to improve segregation processes.", "resolvedBy": "ct_001", "resolvedAt": "2025-10-25 11:00:00", "notes": "Vendor to complete SEGREGATION_SOP training"}'::jsonb);

-- Incident 5: Quality issue - Grade C lot (Medium severity)
INSERT INTO incidents (type, severity, lot_id, vendor_id, description, evidence, reported_by,
  reported_at, status, resolution) VALUES
('QUALITY', 'MEDIUM', 16, 5, 'Lot contains higher than acceptable levels of residual elements. Downgraded to Grade C.',
  '{"testResults": {"copperPercent": 0.62, "tinPercent": 0.070, "bulkDensity": 2.58}}'::jsonb,
  'qa_002', '2025-10-15 16:30:00', 'RESOLVED',
  '{"action": "Vendor advised on better pre-processing. Grade C pricing applied.", "resolvedBy": "ct_002", "resolvedAt": "2025-10-17 14:00:00", "notes": "Vendor agrees to improve depollution procedures"}'::jsonb);

-- Incident 6: Radiation detection - Critical incident (Critical severity)
INSERT INTO incidents (type, severity, lot_id, vendor_id, hub_id, description, evidence, reported_by,
  reported_at, status, resolution, regulatory_notification) VALUES
('RADIATION', 'CRITICAL', NULL, NULL, 'HUB_MUM_01', 'Radiation detected during routine scanning at hub gate. Source identified as industrial gauge in mixed scrap.',
  '{"sensorData": {"radiationLevel": "2.5 microsieverts/hr", "sourceType": "Cs-137"}, "photos": ["https://storage.example.com/incident6_img1.jpg"]}'::jsonb,
  'hub_001', '2025-09-28 08:15:00', 'ESCALATED',
  '{"action": "Radioactive source isolated and secured. AERB notified immediately.", "resolvedBy": "admin_001", "resolvedAt": "2025-09-29 18:00:00", "notes": "Source removed by licensed disposal agency"}'::jsonb,
  '{"authority": "AERB (Atomic Energy Regulatory Board)", "notifiedAt": "2025-09-28 09:00:00", "caseNumber": "AERB-2025-MUM-0234"}'::jsonb);

-- Theft & Security
-- Incident 7: Theft at hub (High severity)
INSERT INTO incidents (type, severity, hub_id, description, evidence, reported_by,
  reported_at, status, resolution) VALUES
('THEFT', 'HIGH', 'HUB_DEL_01', 'Approximately 150kg of Grade A scrap missing from Bin A-003. Security footage shows unauthorized access during night shift.',
  '{"cctv": "https://storage.example.com/incident7_video1.mp4", "witnessStatements": ["Night guard reported suspicious vehicle at 2:30 AM"]}'::jsonb,
  'hub_002', '2025-10-18 07:30:00', 'INVESTIGATING',
  NULL);

-- Accident
-- Incident 8: Vehicle accident during transit (Medium severity)
INSERT INTO incidents (type, severity, route_id, description, evidence, reported_by,
  reported_at, status, resolution) VALUES
('ACCIDENT', 'MEDIUM', 2, 'Minor collision during transit. No injuries. Vehicle sustained minor damage to front bumper. Scrap cargo unaffected.',
  '{"photos": ["https://storage.example.com/incident8_img1.jpg"], "policeReport": "FIR No. 456/2025"}'::jsonb,
  'hub_001', '2025-09-20 15:45:00', 'RESOLVED',
  '{"action": "Insurance claim filed. Vehicle repaired. Driver received safety counseling.", "resolvedBy": "ct_001", "resolvedAt": "2025-09-25 12:00:00", "notes": "No cargo damage verified"}'::jsonb);

-- Payment Disputes (3 incidents to showcase claims workflow)
-- Incident 9: Payment dispute - Grade disagreement (High severity)
INSERT INTO incidents (type, severity, lot_id, vendor_id, description, evidence, reported_by,
  reported_at, status) VALUES
('PAYMENT_DISPUTE', 'HIGH', 14, 4, 'Vendor disputes Grade C classification. Claims lot should be Grade B. Requesting retest and payment adjustment.',
  '{"vendorTestResults": "https://storage.example.com/vendor_test_lot14.pdf", "photos": ["https://storage.example.com/dispute1_img1.jpg"]}'::jsonb,
  'v_004', '2025-10-26 10:00:00', 'INVESTIGATING');

-- Incident 10: Payment dispute - Weight discrepancy (Medium severity)
INSERT INTO incidents (type, severity, lot_id, vendor_id, description, evidence, reported_by,
  reported_at, status, resolution) VALUES
('PAYMENT_DISPUTE', 'MEDIUM', 16, 5, 'Vendor claims weight discrepancy of 2.5kg between pickup weighment and final grading. Requesting verification.',
  '{"pickupWeighmentSlip": "https://storage.example.com/weighment_lot16.pdf", "claimedWeight": "34.0 kg", "finalWeight": "31.5 kg"}'::jsonb,
  'v_005', '2025-10-16 11:30:00', 'RESOLVED',
  '{"action": "Both weighments verified. Weight loss due to moisture evaporation during transit documented. No payment adjustment.", "resolvedBy": "ct_002", "resolvedAt": "2025-10-20 14:00:00", "notes": "Vendor accepted explanation"}'::jsonb);

-- Incident 11: Payment dispute - Delayed payment (Low severity)
INSERT INTO incidents (type, severity, lot_id, vendor_id, description, evidence, reported_by,
  reported_at, status, resolution) VALUES
('PAYMENT_DISPUTE', 'LOW', 9, 3, 'Payment delayed beyond NET_30 terms. Invoice due 2025-10-14, payment not received by 2025-10-22.',
  '{"invoiceNumber": "INV-003", "dueDate": "2025-10-14", "contactAttempts": ["Email sent 2025-10-15", "Follow-up call 2025-10-20"]}'::jsonb,
  'v_003', '2025-10-22 09:00:00', 'RESOLVED',
  '{"action": "Payment processing delay due to bank holiday. Payment released on 2025-10-23.", "resolvedBy": "ct_001", "resolvedAt": "2025-10-23 16:00:00", "notes": "No penalty applied due to system delay"}'::jsonb);

-- Sealed Container
-- Incident 12: Sealed container detected (Medium severity)
INSERT INTO incidents (type, severity, lot_id, vendor_id, description, evidence, reported_by,
  reported_at, status, resolution) VALUES
('SEALED_CONTAINER', 'MEDIUM', 33, 11, 'Sealed gas cylinder found in HMS lot during visual inspection. Potentially hazardous if not properly depressurized.',
  '{"photos": ["https://storage.example.com/incident12_img1.jpg"], "containerType": "LPG cylinder", "condition": "sealed"}'::jsonb,
  'qa_001', '2025-09-14 10:45:00', 'RESOLVED',
  '{"action": "Cylinder safely removed and disposed through authorized agency. Vendor warned about depollution requirements.", "resolvedBy": "ct_002", "resolvedAt": "2025-09-16 15:00:00", "notes": "Vendor to complete DEPOLLUTION_SOP training"}'::jsonb);

-- ============================================================================
-- SEED DATA COMPLETE
-- ============================================================================

-- Summary Statistics
SELECT 'Data Seeding Complete!' as status,
  (SELECT COUNT(*) FROM users) as total_users,
  (SELECT COUNT(*) FROM vendors) as total_vendors,
  (SELECT COUNT(*) FROM contracts) as total_contracts,
  (SELECT COUNT(*) FROM lots) as total_lots,
  (SELECT COUNT(*) FROM quality_tests) as total_quality_tests,
  (SELECT COUNT(*) FROM routes) as total_routes,
  (SELECT COUNT(*) FROM inventory_bins) as total_bins,
  (SELECT COUNT(*) FROM invoices) as total_invoices,
  (SELECT COUNT(*) FROM incidents) as total_incidents;
