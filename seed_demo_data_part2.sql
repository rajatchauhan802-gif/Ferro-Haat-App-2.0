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
