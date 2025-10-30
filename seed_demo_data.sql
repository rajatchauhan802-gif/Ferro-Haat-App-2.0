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
