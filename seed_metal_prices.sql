-- Seed data for metal prices based on October 2025 Indian market rates
-- Data sourced from ScrapC, ScrapZo, NMO India

-- Delete existing data
DELETE FROM metal_prices;

-- FERROUS MATERIALS
INSERT INTO metal_prices (metal_type, category, price_per_kg, price_per_ton, unit, change_percent, region, description, icon_name, source) VALUES
('HMS I (Heavy Melting Scrap)', 'FERROUS', 38.91, 38910, 'ton', -3.41, 'National', 'Prepared pieces smaller than 60"x 24" over 1/4" thick', 'Truck', 'ARGUS India'),
('HMS II (Heavy Melting Scrap)', 'FERROUS', 38.50, 38500, 'ton', -2.88, 'National', 'Black pipe, longer unprepared pieces of #1 HMS', 'Truck', 'ARGUS India'),
('Cast Iron Scrap', 'FERROUS', 31.40, 31400, 'kg', 1.23, 'Punjab-Haryana', 'Industrial grade cast iron scrap', 'Box', 'Local Market'),
('Iron Borings/Turnings', 'FERROUS', 16.90, 16900, 'kg', -1.50, 'Punjab-Haryana', 'MS turning and boring scrap', 'Wrench', 'Local Market'),
('Steel Scrap (General)', 'FERROUS', 30.50, 30500, 'ton', 0.85, 'National', 'Mixed steel scrap for EAF melting', 'Factory', 'Market Average');

-- NON-FERROUS MATERIALS
INSERT INTO metal_prices (metal_type, category, price_per_kg, price_per_ton, unit, change_percent, region, description, icon_name, source) VALUES
('#1 Bare Bright Copper Wire', 'NON_FERROUS', 709.00, 709000, 'kg', 2.97, 'Delhi NCR', 'Clean uncoated unalloyed copper wire', 'Cable', 'LME Linked'),
('#2 Copper', 'NON_FERROUS', 593.00, 593000, 'kg', 2.20, 'Punjab-Haryana', 'Miscellaneous unalloyed copper scrap', 'Zap', 'Local Market'),
('Copper Armature', 'NON_FERROUS', 817.00, 817000, 'kg', 3.10, 'National', 'Electric motor copper windings', 'Cog', 'Market Average'),
('Brass Scrap (Yellow)', 'NON_FERROUS', 478.50, 478500, 'kg', 1.85, 'Punjab-Haryana', 'Mixed yellow brass scrap', 'Coins', 'Local Market'),
('Brass Huny (Premium)', 'NON_FERROUS', 552.00, 552000, 'kg', 2.15, 'National', 'High-grade brass accessories', 'Award', 'Market Average'),
('#1 Aluminum', 'NON_FERROUS', 152.15, 152150, 'kg', -0.50, 'National', 'Clean aluminum wire and plate', 'Lightbulb', 'LME Linked'),
('Aluminum Utensils', 'NON_FERROUS', 182.00, 182000, 'kg', 0.00, 'Punjab-Haryana', 'Aluminum cookware and utensils', 'UtensilsCrossed', 'Local Market'),
('Aluminum Tense/Purja', 'NON_FERROUS', 197.00, 197000, 'kg', 1.20, 'National', 'Aluminum extrusions and profiles', 'Box', 'Market Average');

-- STAINLESS STEEL
INSERT INTO metal_prices (metal_type, category, price_per_kg, price_per_ton, unit, change_percent, region, description, icon_name, source) VALUES
('304 Stainless Steel', 'STAINLESS', 112.00, 112000, 'kg', 0.90, 'Delhi NCR', 'Most common form of stainless steel', 'Utensils', 'Market Rate'),
('316 Stainless Steel', 'STAINLESS', 145.00, 145000, 'kg', 0.75, 'National', 'Marine grade stainless steel', 'Anchor', 'Market Rate'),
('17-4 Stainless Steel', 'STAINLESS', 168.00, 168000, 'kg', 1.50, 'National', 'Food and aerospace grade steel', 'Plane', 'Market Rate'),
('Stainless Mixed Scrap', 'STAINLESS', 58.00, 58000, 'kg', -0.80, 'Punjab-Haryana', 'Mixed grades stainless scrap', 'Package', 'Local Market');

-- ELECTRONICS & SPECIALTY
INSERT INTO metal_prices (metal_type, category, price_per_kg, price_per_ton, unit, change_percent, region, description, icon_name, source) VALUES
('Car/Truck Batteries', 'ELECTRONICS', 0.16, 160, 'kg', -35.48, 'National', 'Lead-acid automotive batteries', 'Battery', 'Market Rate'),
('Radiator (Copper/Brass)', 'ELECTRONICS', 329.00, 329000, 'kg', 1.85, 'Punjab-Haryana', 'Automotive copper radiators', 'Radio', 'Local Market'),
('E-Waste (Mixed)', 'ELECTRONICS', 45.00, 45000, 'kg', 0.00, 'National', 'Electronic components and circuit boards', 'Cpu', 'Market Average'),
('Catalytic Converters', 'ELECTRONICS', 75.93, 75930, 'unit', 0.00, 'National', 'Platinum group metal recovery', 'Gauge', 'Market Rate');

-- Update last_updated timestamps to simulate recent updates
UPDATE metal_prices SET last_updated = CURRENT_TIMESTAMP - (random() * INTERVAL '2 hours');

-- Add price history for a few key metals (simulating 30-day trend)
UPDATE metal_prices 
SET price_history = jsonb_build_array(
  jsonb_build_object('date', (CURRENT_DATE - 30)::text, 'price', price_per_kg * 0.97, 'source', source),
  jsonb_build_object('date', (CURRENT_DATE - 20)::text, 'price', price_per_kg * 0.99, 'source', source),
  jsonb_build_object('date', (CURRENT_DATE - 10)::text, 'price', price_per_kg * 1.01, 'source', source),
  jsonb_build_object('date', CURRENT_DATE::text, 'price', price_per_kg, 'source', source)
)
WHERE category IN ('FERROUS', 'NON_FERROUS');
