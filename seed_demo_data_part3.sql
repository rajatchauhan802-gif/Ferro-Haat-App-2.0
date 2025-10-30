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
