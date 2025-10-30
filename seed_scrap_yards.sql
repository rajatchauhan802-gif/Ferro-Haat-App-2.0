-- Seed data for scrap yards and regional hubs in Punjab-Haryana belt
-- Includes main hub (Ludhiana) and regional clusters

-- Delete existing data
DELETE FROM scrap_yards;

-- MAIN HUB - Ludhiana
INSERT INTO scrap_yards (name, type, region, address, coordinates, distance_from_main_hub, contact_info, operating_hours, facilities, capacity, status, verified_at) VALUES
('FerroHaat Main Hub - Ludhiana', 'MAIN_HUB', 'Ludhiana', 
  '{"line1": "Focal Point Industrial Area", "line2": "Phase 8B", "city": "Ludhiana", "state": "Punjab", "pincode": "141010"}'::jsonb,
  '{"lat": 30.9010, "lng": 75.8573}'::jsonb,
  0,
  '{"phone": "+91-161-5000100", "email": "hub.ludhiana@ferrohaat.com", "managerName": "Rajesh Kumar"}'::jsonb,
  'Mon-Sat: 6:00 AM - 8:00 PM',
  '["weighbridge", "testing_lab", "storage_yard", "processing_unit", "security"]'::jsonb,
  5000,
  'ACTIVE',
  CURRENT_TIMESTAMP
);

-- CHANDIGARH-MOHALI-PANCHKULA (TRICITY) CLUSTER
INSERT INTO scrap_yards (name, type, region, address, coordinates, distance_from_main_hub, contact_info, operating_hours, facilities, capacity, status, verified_at) VALUES
('Tricity Scrap Hub - Chandigarh', 'REGIONAL_HUB', 'Chandigarh-Tricity', 
  '{"line1": "Industrial Area Phase 2", "line2": "Sector 82", "city": "Mohali", "state": "Punjab", "pincode": "140308"}'::jsonb,
  '{"lat": 30.7046, "lng": 76.7179}'::jsonb,
  95,
  '{"phone": "+91-172-5000200", "email": "hub.chandigarh@ferrohaat.com", "managerName": "Amit Singh"}'::jsonb,
  'Mon-Sat: 7:00 AM - 7:00 PM',
  '["weighbridge", "testing_lab", "storage_yard"]'::jsonb,
  3000,
  'ACTIVE',
  CURRENT_TIMESTAMP
),
('Panchkula Collection Center', 'COLLECTION_CENTER', 'Chandigarh-Tricity',
  '{"line1": "Industrial Estate", "line2": "Sector 25", "city": "Panchkula", "state": "Haryana", "pincode": "134116"}'::jsonb,
  '{"lat": 30.6942, "lng": 76.8606}'::jsonb,
  100,
  '{"phone": "+91-172-2680500", "email": "panchkula@ferrohaat.com", "managerName": "Suresh Verma"}'::jsonb,
  'Mon-Sat: 8:00 AM - 6:00 PM',
  '["weighbridge", "storage_yard"]'::jsonb,
  1500,
  'ACTIVE',
  CURRENT_TIMESTAMP
);

-- ROPAR-KAPURTHALA-JALANDHAR BELT
INSERT INTO scrap_yards (name, type, region, address, coordinates, distance_from_main_hub, contact_info, operating_hours, facilities, capacity, status, verified_at) VALUES
('Jalandhar Scrap Yard', 'SCRAP_YARD', 'Ropar-Jalandhar Belt', 
  '{"line1": "Industrial Focal Point", "line2": "Phase 4", "city": "Jalandhar", "state": "Punjab", "pincode": "144004"}'::jsonb,
  '{"lat": 31.3260, "lng": 75.5762}'::jsonb,
  75,
  '{"phone": "+91-181-5000300", "email": "jalandhar@ferrohaat.com", "managerName": "Harpreet Kaur"}'::jsonb,
  'Mon-Sat: 6:30 AM - 7:30 PM',
  '["weighbridge", "storage_yard", "processing_unit"]'::jsonb,
  2500,
  'ACTIVE',
  CURRENT_TIMESTAMP
),
('Ropar Collection Point', 'COLLECTION_CENTER', 'Ropar-Jalandhar Belt',
  '{"line1": "SIIDCUL Industrial Area", "line2": "Nangal Road", "city": "Rupnagar", "state": "Punjab", "pincode": "140001"}'::jsonb,
  '{"lat": 30.9690, "lng": 76.5274}'::jsonb,
  45,
  '{"phone": "+91-1881-220100", "email": "ropar@ferrohaat.com", "managerName": "Kuldeep Sharma"}'::jsonb,
  'Mon-Sat: 7:00 AM - 6:00 PM',
  '["weighbridge"]'::jsonb,
  800,
  'ACTIVE',
  CURRENT_TIMESTAMP
),
('Kapurthala Scrap Center', 'SCRAP_YARD', 'Ropar-Jalandhar Belt',
  '{"line1": "Railway Colony Road", "line2": "Near GT Road", "city": "Kapurthala", "state": "Punjab", "pincode": "144601"}'::jsonb,
  '{"lat": 31.3800, "lng": 75.3800}'::jsonb,
  88,
  '{"phone": "+91-1822-232400", "email": "kapurthala@ferrohaat.com", "managerName": "Navdeep Singh"}'::jsonb,
  'Mon-Sat: 7:00 AM - 7:00 PM',
  '["weighbridge", "storage_yard"]'::jsonb,
  1200,
  'ACTIVE',
  CURRENT_TIMESTAMP
);

-- PANIPAT-SONIPAT BELT (IOCL CORRIDOR)
INSERT INTO scrap_yards (name, type, region, address, coordinates, distance_from_main_hub, contact_info, operating_hours, facilities, capacity, status, verified_at) VALUES
('Panipat Industrial Hub', 'REGIONAL_HUB', 'Panipat-Sonipat Belt', 
  '{"line1": "HSIDC Industrial Estate", "line2": "Sector 25, NH44", "city": "Panipat", "state": "Haryana", "pincode": "132103"}'::jsonb,
  '{"lat": 29.3909, "lng": 76.9635}'::jsonb,
  180,
  '{"phone": "+91-180-5000400", "email": "hub.panipat@ferrohaat.com", "managerName": "Vikas Yadav"}'::jsonb,
  'Mon-Sat: 6:00 AM - 8:00 PM',
  '["weighbridge", "testing_lab", "storage_yard", "processing_unit"]'::jsonb,
  3500,
  'ACTIVE',
  CURRENT_TIMESTAMP
),
('Sonipat Scrap Yard', 'SCRAP_YARD', 'Panipat-Sonipat Belt',
  '{"line1": "HSIIDC Industrial Estate", "line2": "Rai, NH1", "city": "Sonipat", "state": "Haryana", "pincode": "131029"}'::jsonb,
  '{"lat": 28.9931, "lng": 77.0151}'::jsonb,
  210,
  '{"phone": "+91-130-2200300", "email": "sonipat@ferrohaat.com", "managerName": "Deepak Kumar"}'::jsonb,
  'Mon-Sat: 7:00 AM - 7:00 PM',
  '["weighbridge", "storage_yard"]'::jsonb,
  1800,
  'ACTIVE',
  CURRENT_TIMESTAMP
);

-- AMBALA-YAMUNANAGAR
INSERT INTO scrap_yards (name, type, region, address, coordinates, distance_from_main_hub, contact_info, operating_hours, facilities, capacity, status, verified_at) VALUES
('Ambala Industrial Scrap Hub', 'SCRAP_YARD', 'Ambala-Yamunanagar', 
  '{"line1": "Industrial Estate Baldev Nagar", "line2": "NH1", "city": "Ambala", "state": "Haryana", "pincode": "133001"}'::jsonb,
  '{"lat": 30.3782, "lng": 76.7767}'::jsonb,
  140,
  '{"phone": "+91-171-2600200", "email": "ambala@ferrohaat.com", "managerName": "Sandeep Rana"}'::jsonb,
  'Mon-Sat: 7:00 AM - 7:00 PM',
  '["weighbridge", "storage_yard", "testing_lab"]'::jsonb,
  2000,
  'ACTIVE',
  CURRENT_TIMESTAMP
),
('Yamunanagar Collection Center', 'COLLECTION_CENTER', 'Ambala-Yamunanagar',
  '{"line1": "Industrial Area", "line2": "Jagadhri Road", "city": "Yamunanagar", "state": "Haryana", "pincode": "135001"}'::jsonb,
  '{"lat": 30.1290, "lng": 77.2674}'::jsonb,
  165,
  '{"phone": "+91-1732-232100", "email": "yamunanagar@ferrohaat.com", "managerName": "Rajinder Saini"}'::jsonb,
  'Mon-Sat: 8:00 AM - 6:00 PM',
  '["weighbridge"]'::jsonb,
  1000,
  'ACTIVE',
  CURRENT_TIMESTAMP
);

-- DELHI NCR (MAYAPURI/SEELAMPUR/GHAZIABAD)
INSERT INTO scrap_yards (name, type, region, address, coordinates, distance_from_main_hub, contact_info, operating_hours, facilities, capacity, status, verified_at) VALUES
('Mayapuri Scrap Market Hub', 'REGIONAL_HUB', 'Delhi NCR', 
  '{"line1": "Mayapuri Industrial Area", "line2": "Phase 1", "city": "New Delhi", "state": "Delhi", "pincode": "110064"}'::jsonb,
  '{"lat": 28.6358, "lng": 77.1345}'::jsonb,
  285,
  '{"phone": "+91-11-25000500", "email": "hub.mayapuri@ferrohaat.com", "managerName": "Ashok Gupta"}'::jsonb,
  'Mon-Sat: 6:00 AM - 8:00 PM',
  '["weighbridge", "testing_lab", "storage_yard", "processing_unit"]'::jsonb,
  4000,
  'ACTIVE',
  CURRENT_TIMESTAMP
),
('Seelampur E-Waste Center', 'SCRAP_YARD', 'Delhi NCR',
  '{"line1": "Seelampur Scrap Market", "line2": "Near Shahdara", "city": "Delhi", "state": "Delhi", "pincode": "110053"}'::jsonb,
  '{"lat": 28.6692, "lng": 77.2780}'::jsonb,
  300,
  '{"phone": "+91-11-22000600", "email": "seelampur@ferrohaat.com", "managerName": "Mohammed Alam"}'::jsonb,
  'Mon-Sat: 7:00 AM - 7:00 PM',
  '["weighbridge", "storage_yard"]'::jsonb,
  1500,
  'ACTIVE',
  CURRENT_TIMESTAMP
),
('Ghaziabad Loha Mandi', 'REGIONAL_HUB', 'Delhi NCR',
  '{"line1": "Loha Mandi", "line2": "GT Road", "city": "Ghaziabad", "state": "Uttar Pradesh", "pincode": "201001"}'::jsonb,
  '{"lat": 28.6692, "lng": 77.4538}'::jsonb,
  320,
  '{"phone": "+91-120-4200500", "email": "hub.ghaziabad@ferrohaat.com", "managerName": "Ramesh Tiwari"}'::jsonb,
  'Mon-Sat: 6:00 AM - 8:00 PM',
  '["weighbridge", "testing_lab", "storage_yard", "processing_unit", "security"]'::jsonb,
  3800,
  'ACTIVE',
  CURRENT_TIMESTAMP
);

-- Add some smaller collection points for completeness
INSERT INTO scrap_yards (name, type, region, address, coordinates, distance_from_main_hub, contact_info, operating_hours, facilities, capacity, status, verified_at) VALUES
('Khanna Collection Point', 'COLLECTION_CENTER', 'Ludhiana',
  '{"line1": "Industrial Area", "line2": "GT Road", "city": "Khanna", "state": "Punjab", "pincode": "141401"}'::jsonb,
  '{"lat": 30.7057, "lng": 76.2217}'::jsonb,
  25,
  '{"phone": "+91-1628-220100", "email": "khanna@ferrohaat.com", "managerName": "Gurpreet Singh"}'::jsonb,
  'Mon-Sat: 8:00 AM - 6:00 PM',
  '["weighbridge"]'::jsonb,
  500,
  'ACTIVE',
  CURRENT_TIMESTAMP
),
('Rajpura Scrap Point', 'COLLECTION_CENTER', 'Panipat-Sonipat Belt',
  '{"line1": "Industrial Area", "line2": "Patiala Road", "city": "Rajpura", "state": "Punjab", "pincode": "140401"}'::jsonb,
  '{"lat": 30.4781, "lng": 76.5940}'::jsonb,
  110,
  '{"phone": "+91-1762-220200", "email": "rajpura@ferrohaat.com", "managerName": "Jagdish Prasad"}'::jsonb,
  'Mon-Sat: 8:00 AM - 6:00 PM',
  '["weighbridge"]'::jsonb,
  600,
  'ACTIVE',
  CURRENT_TIMESTAMP
);
