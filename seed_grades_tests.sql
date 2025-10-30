-- FerroHaat 2.0 - Grades and Test Results

-- ============================================================================
-- CREATE GRADES FOR LOTS (Following Grade Distribution: 35% A, 30% B, 20% C, 15% Rejected)
-- ============================================================================

-- Grade A lots (12 lots - 35% of 34)
-- Platinum vendor lots are mostly Grade A
INSERT INTO grades (lot_id, grade, rule_version, grading_criteria, grader_id, confidence) VALUES
(1, 'A', 'v1.2.0', '{"cuMax": 0.35, "snMax": 0.04, "combinedResidualsMax": 0.50}'::jsonb, 'qa_001', 0.9850),
(2, 'A', 'v1.2.0', '{"cuMax": 0.35, "snMax": 0.04, "combinedResidualsMax": 0.50}'::jsonb, 'qa_002', 0.9720),
(4, 'A', 'v1.2.0', '{"cuMax": 0.35, "snMax": 0.04, "combinedResidualsMax": 0.50}'::jsonb, 'qa_001', 0.9650),
(5, 'A', 'v1.2.0', '{"cuMax": 0.35, "snMax": 0.04, "combinedResidualsMax": 0.50}'::jsonb, 'qa_002', 0.9580),
(7, 'A', 'v1.2.0', '{"cuMax": 0.35, "snMax": 0.04, "combinedResidualsMax": 0.50}'::jsonb, 'qa_001', 0.9490),
(8, 'A', 'v1.2.0', '{"cuMax": 0.35, "snMax": 0.04, "combinedResidualsMax": 0.50}'::jsonb, 'qa_002', 0.9620),
(10, 'A', 'v1.2.0', '{"cuMax": 0.35, "snMax": 0.04, "combinedResidualsMax": 0.50}'::jsonb, 'qa_001', 0.9750),
(13, 'A', 'v1.2.0', '{"cuMax": 0.35, "snMax": 0.04, "combinedResidualsMax": 0.50}'::jsonb, 'qa_002', 0.9680),
(16, 'A', 'v1.2.0', '{"cuMax": 0.35, "snMax": 0.04, "combinedResidualsMax": 0.50}'::jsonb, 'qa_001', 0.9550),
(19, 'A', 'v1.2.0', '{"cuMax": 0.35, "snMax": 0.04, "combinedResidualsMax": 0.50}'::jsonb, 'qa_002', 0.9720),
(22, 'A', 'v1.2.0', '{"cuMax": 0.35, "snMax": 0.04, "combinedResidualsMax": 0.50}'::jsonb, 'qa_001', 0.9640),
(28, 'A', 'v1.2.0', '{"cuMax": 0.35, "snMax": 0.04, "combinedResidualsMax": 0.50}'::jsonb, 'qa_002', 0.9530);

-- Grade B lots (10 lots - 30% of 34)
INSERT INTO grades (lot_id, grade, rule_version, grading_criteria, grader_id, confidence) VALUES
(3, 'B', 'v1.2.0', '{"cuMax": 0.50, "snMax": 0.06, "combinedResidualsMax": 0.75}'::jsonb, 'qa_001', 0.9240),
(6, 'B', 'v1.2.0', '{"cuMax": 0.50, "snMax": 0.06, "combinedResidualsMax": 0.75}'::jsonb, 'qa_002', 0.9180),
(9, 'B', 'v1.2.0', '{"cuMax": 0.50, "snMax": 0.06, "combinedResidualsMax": 0.75}'::jsonb, 'qa_001', 0.9050),
(11, 'B', 'v1.2.0', '{"cuMax": 0.50, "snMax": 0.06, "combinedResidualsMax": 0.75}'::jsonb, 'qa_001', 0.9320),
(14, 'B', 'v1.2.0', '{"cuMax": 0.50, "snMax": 0.06, "combinedResidualsMax": 0.75}'::jsonb, 'qa_002', 0.9110),
(17, 'B', 'v1.2.0', '{"cuMax": 0.50, "snMax": 0.06, "combinedResidualsMax": 0.75}'::jsonb, 'qa_001', 0.9280),
(25, 'B', 'v1.2.0', '{"cuMax": 0.50, "snMax": 0.06, "combinedResidualsMax": 0.75}'::jsonb, 'qa_002', 0.9150),
(31, 'B', 'v1.2.0', '{"cuMax": 0.50, "snMax": 0.06, "combinedResidualsMax": 0.75}'::jsonb, 'qa_001', 0.9090),
(32, 'B', 'v1.2.0', '{"cuMax": 0.50, "snMax": 0.06, "combinedResidualsMax": 0.75}'::jsonb, 'qa_002', 0.9220),
(33, 'B', 'v1.2.0', '{"cuMax": 0.50, "snMax": 0.06, "combinedResidualsMax": 0.75}'::jsonb, 'qa_001', 0.9160);

-- Grade C lots (7 lots - 20% of 34)
INSERT INTO grades (lot_id, grade, rule_version, grading_criteria, grader_id, confidence) VALUES
(12, 'C', 'v1.2.0', '{"cuMax": 0.65, "snMax": 0.08, "combinedResidualsMax": 1.00}'::jsonb, 'qa_002', 0.8890),
(15, 'C', 'v1.2.0', '{"cuMax": 0.65, "snMax": 0.08, "combinedResidualsMax": 1.00}'::jsonb, 'qa_001', 0.8950),
(18, 'C', 'v1.2.0', '{"cuMax": 0.65, "snMax": 0.08, "combinedResidualsMax": 1.00}'::jsonb, 'qa_002', 0.8820),
(23, 'C', 'v1.2.0', '{"cuMax": 0.65, "snMax": 0.08, "combinedResidualsMax": 1.00}'::jsonb, 'qa_001', 0.8740),
(26, 'C', 'v1.2.0', '{"cuMax": 0.65, "snMax": 0.08, "combinedResidualsMax": 1.00}'::jsonb, 'qa_002', 0.8910),
(29, 'C', 'v1.2.0', '{"cuMax": 0.65, "snMax": 0.08, "combinedResidualsMax": 1.00}'::jsonb, 'qa_001', 0.8860),
(30, 'C', 'v1.2.0', '{"cuMax": 0.65, "snMax": 0.08, "combinedResidualsMax": 1.00}'::jsonb, 'qa_002', 0.8790);

-- REJECTED lots (4 lots - 12% of 34)
INSERT INTO grades (lot_id, grade, rule_version, grading_criteria, grader_id, confidence) VALUES
(20, 'REJECTED', 'v1.2.0', '{"cuMax": 0.35, "snMax": 0.04, "combinedResidualsMax": 0.50, "reason": "Exceeds limits"}'::jsonb, 'qa_001', 0.9950),
(21, 'REJECTED', 'v1.2.0', '{"cuMax": 0.35, "snMax": 0.04, "combinedResidualsMax": 0.50, "reason": "Exceeds limits"}'::jsonb, 'qa_002', 0.9920),
(24, 'REJECTED', 'v1.2.0', '{"cuMax": 0.35, "snMax": 0.04, "combinedResidualsMax": 0.50, "reason": "Exceeds limits"}'::jsonb, 'qa_001', 0.9970),
(27, 'REJECTED', 'v1.2.0', '{"cuMax": 0.35, "snMax": 0.04, "combinedResidualsMax": 0.50, "reason": "Exceeds limits"}'::jsonb, 'qa_002', 0.9930);

-- ============================================================================
-- CREATE TEST RESULTS FOR GRADED LOTS
-- ============================================================================

-- Grade A test results (High quality chemistry)
INSERT INTO test_results (lot_id, test_type, sample_plan, chemistry, physical_properties, contaminants, radiation_check, operator_id, tested_at) VALUES
(1, 'LIBS', '{"sampleCount": 15, "samplePoints": ["top", "middle", "bottom"], "methodology": "RANDOM_STRATIFIED"}'::jsonb,
  '{"Cu": 0.28, "Sn": 0.03, "Ni": 0.12, "Cr": 0.05, "Mo": 0.02, "combinedResiduals": 0.47}'::jsonb,
  '{"bulkDensity": 2.85, "moisture": 0.5, "averageSize": 250}'::jsonb,
  '{"coatings": 0, "galvanized": 5, "paint": 2, "oil": 1, "plastic": 1, "rubber": 0, "nonMetals": 2}'::jsonb,
  '{"passed": true, "readingCPM": 15, "isotopesDetected": []}'::jsonb,
  'qa_001', '2025-09-17 14:00:00'),
(2, 'XRF', '{"sampleCount": 12, "samplePoints": ["various"], "methodology": "SYSTEMATIC"}'::jsonb,
  '{"Cu": 0.30, "Sn": 0.035, "Ni": 0.10, "Cr": 0.04, "Mo": 0.015, "combinedResiduals": 0.45}'::jsonb,
  '{"bulkDensity": 2.92, "moisture": 0.8, "averageSize": 200}'::jsonb,
  '{"coatings": 1, "galvanized": 3, "paint": 1, "oil": 0, "plastic": 1, "rubber": 1, "nonMetals": 1}'::jsonb,
  '{"passed": true, "readingCPM": 12, "isotopesDetected": []}'::jsonb,
  'qa_002', '2025-10-07 15:30:00'),
(4, 'LIBS', '{"sampleCount": 14, "samplePoints": ["edges", "center"], "methodology": "STRATIFIED"}'::jsonb,
  '{"Cu": 0.32, "Sn": 0.037, "Ni": 0.08, "Cr": 0.03, "Mo": 0.01, "combinedResiduals": 0.43}'::jsonb,
  '{"bulkDensity": 2.88, "moisture": 0.6, "averageSize": 275}'::jsonb,
  '{"coatings": 0, "galvanized": 4, "paint": 1, "oil": 1, "plastic": 0, "rubber": 0, "nonMetals": 1}'::jsonb,
  '{"passed": true, "readingCPM": 14, "isotopesDetected": []}'::jsonb,
  'qa_001', '2025-10-26 14:30:00'),
(5, 'XRF', '{"sampleCount": 13, "samplePoints": ["top", "middle", "bottom"], "methodology": "RANDOM"}'::jsonb,
  '{"Cu": 0.31, "Sn": 0.034, "Ni": 0.09, "Cr": 0.04, "Mo": 0.018, "combinedResiduals": 0.46}'::jsonb,
  '{"bulkDensity": 2.87, "moisture": 0.7, "averageSize": 230}'::jsonb,
  '{"coatings": 1, "galvanized": 6, "paint": 2, "oil": 0, "plastic": 1, "rubber": 0, "nonMetals": 2}'::jsonb,
  '{"passed": true, "readingCPM": 13, "isotopesDetected": []}'::jsonb,
  'qa_002', '2025-08-28 14:15:00');

-- Grade B test results (Acceptable chemistry, higher contaminants)
INSERT INTO test_results (lot_id, test_type, sample_plan, chemistry, physical_properties, contaminants, radiation_check, operator_id, tested_at) VALUES
(3, 'LIBS', '{"sampleCount": 12, "samplePoints": ["various"], "methodology": "RANDOM"}'::jsonb,
  '{"Cu": 0.42, "Sn": 0.048, "Ni": 0.15, "Cr": 0.08, "Mo": 0.03, "combinedResiduals": 0.68}'::jsonb,
  '{"bulkDensity": 2.75, "moisture": 1.2, "averageSize": 220}'::jsonb,
  '{"coatings": 3, "galvanized": 8, "paint": 5, "oil": 2, "plastic": 3, "rubber": 2, "nonMetals": 5}'::jsonb,
  '{"passed": true, "readingCPM": 18, "isotopesDetected": []}'::jsonb,
  'qa_001', '2025-10-22 14:45:00'),
(6, 'XRF', '{"sampleCount": 11, "samplePoints": ["distributed"], "methodology": "SYSTEMATIC"}'::jsonb,
  '{"Cu": 0.45, "Sn": 0.05, "Ni": 0.14, "Cr": 0.075, "Mo": 0.028, "combinedResiduals": 0.71}'::jsonb,
  '{"bulkDensity": 2.78, "moisture": 1.5, "averageSize": 195}'::jsonb,
  '{"coatings": 4, "galvanized": 9, "paint": 6, "oil": 3, "plastic": 4, "rubber": 1, "nonMetals": 6}'::jsonb,
  '{"passed": true, "readingCPM": 20, "isotopesDetected": []}'::jsonb,
  'qa_002', '2025-10-19 15:00:00'),
(11, 'LIBS', '{"sampleCount": 10, "samplePoints": ["standard"], "methodology": "SYSTEMATIC"}'::jsonb,
  '{"Cu": 0.44, "Sn": 0.052, "Ni": 0.16, "Cr": 0.09, "Mo": 0.032, "combinedResiduals": 0.72}'::jsonb,
  '{"bulkDensity": 2.72, "moisture": 1.4, "averageSize": 210}'::jsonb,
  '{"coatings": 4, "galvanized": 10, "paint": 6, "oil": 3, "plastic": 4, "rubber": 2, "nonMetals": 7}'::jsonb,
  '{"passed": true, "readingCPM": 19, "isotopesDetected": []}'::jsonb,
  'qa_001', '2025-10-12 15:30:00');

-- Grade C test results (Higher contaminants, borderline chemistry)
INSERT INTO test_results (lot_id, test_type, sample_plan, chemistry, physical_properties, contaminants, radiation_check, operator_id, tested_at) VALUES
(12, 'LIBS', '{"sampleCount": 10, "samplePoints": ["spots"], "methodology": "RANDOM"}'::jsonb,
  '{"Cu": 0.58, "Sn": 0.068, "Ni": 0.22, "Cr": 0.12, "Mo": 0.048, "combinedResiduals": 0.95}'::jsonb,
  '{"bulkDensity": 2.55, "moisture": 2.1, "averageSize": 180}'::jsonb,
  '{"coatings": 8, "galvanized": 12, "paint": 10, "oil": 5, "plastic": 7, "rubber": 4, "nonMetals": 12}'::jsonb,
  '{"passed": true, "readingCPM": 25, "isotopesDetected": []}'::jsonb,
  'qa_002', '2025-10-10 14:00:00'),
(15, 'XRF', '{"sampleCount": 9, "samplePoints": ["mixed"], "methodology": "OPPORTUNISTIC"}'::jsonb,
  '{"Cu": 0.62, "Sn": 0.070, "Ni": 0.20, "Cr": 0.11, "Mo": 0.045, "combinedResiduals": 0.92}'::jsonb,
  '{"bulkDensity": 2.58, "moisture": 2.3, "averageSize": 170}'::jsonb,
  '{"coatings": 9, "galvanized": 14, "paint": 11, "oil": 6, "plastic": 8, "rubber": 5, "nonMetals": 14}'::jsonb,
  '{"passed": true, "readingCPM": 28, "isotopesDetected": []}'::jsonb,
  'qa_001', '2025-10-13 15:15:00');

-- REJECTED test results (Far exceeds limits)
INSERT INTO test_results (lot_id, test_type, sample_plan, chemistry, physical_properties, contaminants, radiation_check, operator_id, tested_at) VALUES
(20, 'LIBS', '{"sampleCount": 12, "samplePoints": ["full"], "methodology": "COMPREHENSIVE"}'::jsonb,
  '{"Cu": 0.82, "Sn": 0.095, "Ni": 0.35, "Cr": 0.18, "Mo": 0.072, "combinedResiduals": 1.35}'::jsonb,
  '{"bulkDensity": 2.25, "moisture": 3.5, "averageSize": 150}'::jsonb,
  '{"coatings": 15, "galvanized": 18, "paint": 20, "oil": 10, "plastic": 15, "rubber": 8, "nonMetals": 25}'::jsonb,
  '{"passed": true, "readingCPM": 35, "isotopesDetected": []}'::jsonb,
  'qa_001', '2025-10-20 14:00:00'),
(21, 'XRF', '{"sampleCount": 11, "samplePoints": ["thorough"], "methodology": "COMPREHENSIVE"}'::jsonb,
  '{"Cu": 0.85, "Sn": 0.098, "Ni": 0.32, "Cr": 0.19, "Mo": 0.075, "combinedResiduals": 1.42}'::jsonb,
  '{"bulkDensity": 2.22, "moisture": 3.8, "averageSize": 145}'::jsonb,
  '{"coatings": 16, "galvanized": 20, "paint": 22, "oil": 12, "plastic": 16, "rubber": 9, "nonMetals": 28}'::jsonb,
  '{"passed": true, "readingCPM": 38, "isotopesDetected": []}'::jsonb,
  'qa_002', '2025-09-18 15:30:00');

-- Summary
SELECT 'Grades and Test Results Created!' as status,
  (SELECT COUNT(*) FROM grades) as total_grades,
  (SELECT COUNT(*) FROM test_results) as total_test_results,
  (SELECT COUNT(*) FROM grades WHERE grade = 'A') as grade_a,
  (SELECT COUNT(*) FROM grades WHERE grade = 'B') as grade_b,
  (SELECT COUNT(*) FROM grades WHERE grade = 'C') as grade_c,
  (SELECT COUNT(*) FROM grades WHERE grade = 'REJECTED') as grade_rejected;
