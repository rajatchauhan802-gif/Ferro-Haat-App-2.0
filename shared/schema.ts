// FerroHaat 2.0 Database Schema
// Comprehensive data models for scrap metal supply chain platform

import { sql } from "drizzle-orm";
import {
  pgTable,
  varchar,
  text,
  integer,
  decimal,
  timestamp,
  boolean,
  jsonb,
  index,
  serial,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// ==================== Auth & Sessions ====================
// Referenced from javascript_log_in_with_replit blueprint

export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  role: varchar("role", { length: 50 }).notNull().default("VENDOR"), // VENDOR, HUB_OPERATOR, QA_STAFF, CONTROL_TOWER, ADMIN
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

// ==================== Vendors ====================

export const vendors = pgTable("vendors", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  businessName: varchar("business_name", { length: 255 }).notNull(),
  pan: varchar("pan", { length: 10 }),
  gstin: varchar("gstin", { length: 15 }),
  aadhaarVerified: boolean("aadhaar_verified").default(false),
  bankAccount: jsonb("bank_account"), // { accountNumber, ifsc, bankName, accountHolderName }
  contactPerson: jsonb("contact_person").notNull(), // { name, phone, email }
  address: jsonb("address").notNull(), // { line1, line2, city, state, pincode, lat, lng }
  tier: varchar("tier", { length: 20 }).notNull().default("BRONZE"), // BRONZE, SILVER, GOLD, PLATINUM
  reliabilityScore: decimal("reliability_score", { precision: 5, scale: 2 }).default("50"),
  gradeAPercent: decimal("grade_a_percent", { precision: 5, scale: 2 }).default("0"),
  onTimeDeliveryPercent: decimal("on_time_delivery_percent", { precision: 5, scale: 2 }).default("0"),
  safetyIncidentCount: integer("safety_incident_count").default(0),
  status: varchar("status", { length: 20 }).notNull().default("ACTIVE"), // ACTIVE, SUSPENDED, BLOCKED
  documents: jsonb("documents"), // Array of { type, url, uploadedAt }
  trainingStatus: jsonb("training_status"), // Array of training records
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const vendorsRelations = relations(vendors, ({ one, many }) => ({
  user: one(users, {
    fields: [vendors.userId],
    references: [users.id],
  }),
  lots: many(lots),
  contracts: many(contracts),
  invoices: many(invoices),
  incidents: many(incidents),
}));

export type Vendor = typeof vendors.$inferSelect;
export type InsertVendor = typeof vendors.$inferInsert;
export const insertVendorSchema = createInsertSchema(vendors).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// ==================== Contracts ====================

export const contracts = pgTable("contracts", {
  id: serial("id").primaryKey(),
  vendorId: integer("vendor_id")
    .references(() => vendors.id)
    .notNull(),
  type: varchar("type", { length: 10 }).notNull(), // LTA, CDC, SPOT
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  indexLink: jsonb("index_link").notNull(), // { source: 'ARGUS' | 'PLATTS' | 'CUSTOM', baseGrade, adjustmentFormula }
  quantityCommitment: jsonb("quantity_commitment").notNull(), // { monthly: number, tolerance: number }
  gradeBands: jsonb("grade_bands").notNull(), // { gradeA: {min, target, premium}, gradeB, gradeC }
  penalties: jsonb("penalties"), // Array of penalty clauses
  bonuses: jsonb("bonuses"), // Array of bonus clauses
  paymentTerms: jsonb("payment_terms").notNull(), // { gradeA: "T+1", gradeB: "T+3", gradeC: "T+7" }
  status: varchar("status", { length: 20 }).notNull().default("DRAFT"), // DRAFT, ACTIVE, EXPIRED, TERMINATED
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const contractsRelations = relations(contracts, ({ one }) => ({
  vendor: one(vendors, {
    fields: [contracts.vendorId],
    references: [vendors.id],
  }),
}));

export type Contract = typeof contracts.$inferSelect;
export type InsertContract = typeof contracts.$inferInsert;
export const insertContractSchema = createInsertSchema(contracts).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// ==================== Lots ====================

export const lots = pgTable("lots", {
  id: serial("id").primaryKey(),
  vendorId: integer("vendor_id")
    .references(() => vendors.id)
    .notNull(),
  contractId: integer("contract_id").references(() => contracts.id),
  sourceType: varchar("source_type", { length: 20 }).notNull(), // ELV, C&D, PROMPT, LMS, HMS, OTHER
  estimatedWeight: decimal("estimated_weight", { precision: 10, scale: 2 }).notNull(), // kg
  actualWeight: decimal("actual_weight", { precision: 10, scale: 2 }),
  photos: jsonb("photos"), // Array of photo URLs
  videos: jsonb("videos"), // Array of video URLs
  preProcessingChecklist: jsonb("pre_processing_checklist").notNull(), // { depolluted, segregated, sizedCorrectly, noSealedContainers }
  hubId: varchar("hub_id", { length: 50 }),
  pickupSlot: jsonb("pickup_slot"), // { requestedDate, requestedTimeWindow, confirmedDate, actualPickupTime }
  status: varchar("status", { length: 30 }).notNull().default("CREATED"), // CREATED, SCHEDULED, IN_TRANSIT, GATE_IN, QA_IN_PROGRESS, GRADED, PROCESSED, DISPATCHED
  routeId: integer("route_id"),
  priceEstimate: jsonb("price_estimate"), // { baseRate, gradeBonus, freightCharge, netRate, totalEstimate }
  reworkHistory: jsonb("rework_history"), // Array of { timestamp, previousGrade, processingAction: 'SHEAR'|'BALE'|'SHRED', newGrade, operatorId }
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const lotsRelations = relations(lots, ({ one, many }) => ({
  vendor: one(vendors, {
    fields: [lots.vendorId],
    references: [vendors.id],
  }),
  contract: one(contracts, {
    fields: [lots.contractId],
    references: [contracts.id],
  }),
  testResults: many(testResults),
  grade: one(grades, {
    fields: [lots.id],
    references: [grades.lotId],
  }),
  coq: one(coqs, {
    fields: [lots.id],
    references: [coqs.lotId],
  }),
  invoice: one(invoices, {
    fields: [lots.id],
    references: [invoices.lotId],
  }),
}));

export type Lot = typeof lots.$inferSelect;
export type InsertLot = typeof lots.$inferInsert;
export const insertLotSchema = createInsertSchema(lots).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// ==================== Test Results ====================

export const testResults = pgTable("test_results", {
  id: serial("id").primaryKey(),
  lotId: integer("lot_id")
    .references(() => lots.id)
    .notNull(),
  testType: varchar("test_type", { length: 20 }).notNull(), // LIBS, XRF, AI_VISION, DENSITY, MOISTURE, RADIATION
  samplePlan: jsonb("sample_plan").notNull(), // { sampleCount, samplePoints, methodology }
  chemistry: jsonb("chemistry").notNull(), // { Cu, Sn, Ni, Cr, Mo, combinedResiduals }
  physicalProperties: jsonb("physical_properties"), // { bulkDensity, moisture, averageSize }
  contaminants: jsonb("contaminants").notNull(), // { coatings, galvanized, paint, oil, plastic, rubber, nonMetals }
  radiationCheck: jsonb("radiation_check").notNull(), // { passed, readingCPM, isotopesDetected }
  deviceId: varchar("device_id", { length: 50 }),
  operatorId: varchar("operator_id", { length: 50 }),
  rawData: jsonb("raw_data"),
  dataHash: varchar("data_hash", { length: 255 }),
  testedAt: timestamp("tested_at").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const testResultsRelations = relations(testResults, ({ one }) => ({
  lot: one(lots, {
    fields: [testResults.lotId],
    references: [lots.id],
  }),
}));

export type TestResult = typeof testResults.$inferSelect;
export type InsertTestResult = typeof testResults.$inferInsert;
export const insertTestResultSchema = createInsertSchema(testResults).omit({
  id: true,
  createdAt: true,
});

// ==================== Grades ====================

export const grades = pgTable("grades", {
  id: serial("id").primaryKey(),
  lotId: integer("lot_id")
    .references(() => lots.id)
    .notNull()
    .unique(),
  grade: varchar("grade", { length: 10 }).notNull(), // A, B, C, REJECTED
  ruleVersion: varchar("rule_version", { length: 20 }).notNull().default("v1.2.0"),
  gradingCriteria: jsonb("grading_criteria").notNull(), // Thresholds used
  graderId: varchar("grader_id", { length: 50 }), // auto or user ID
  manualOverride: jsonb("manual_override"), // { reason, approvedBy }
  confidence: decimal("confidence", { precision: 5, scale: 4 }), // ML confidence if applicable
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export const gradesRelations = relations(grades, ({ one }) => ({
  lot: one(lots, {
    fields: [grades.lotId],
    references: [lots.id],
  }),
}));

export type Grade = typeof grades.$inferSelect;
export type InsertGrade = typeof grades.$inferInsert;
export const insertGradeSchema = createInsertSchema(grades).omit({
  id: true,
  timestamp: true,
});

// ==================== Certificates of Quality (CoQ) ====================

export const coqs = pgTable("coqs", {
  id: serial("id").primaryKey(),
  lotId: integer("lot_id")
    .references(() => lots.id)
    .notNull()
    .unique(),
  batchNumber: varchar("batch_number", { length: 50 }).notNull().unique(),
  grade: varchar("grade", { length: 10 }).notNull(),
  weight: decimal("weight", { precision: 10, scale: 2 }).notNull(),
  chemistry: jsonb("chemistry").notNull(),
  testResultIds: jsonb("test_result_ids"), // Array of test result IDs
  dataHash: varchar("data_hash", { length: 255 }).notNull(),
  qrCode: text("qr_code"), // Base64 encoded QR code
  rfidTag: varchar("rfid_tag", { length: 50 }),
  issuedBy: varchar("issued_by", { length: 50 }).notNull(),
  issuedAt: timestamp("issued_at").defaultNow().notNull(),
  validUntil: timestamp("valid_until"),
  documentUrl: varchar("document_url", { length: 500 }), // PDF in object storage
  chainOfCustody: jsonb("chain_of_custody"), // Array of event IDs
});

export const coqsRelations = relations(coqs, ({ one }) => ({
  lot: one(lots, {
    fields: [coqs.lotId],
    references: [lots.id],
  }),
}));

export type CoQ = typeof coqs.$inferSelect;
export type InsertCoQ = typeof coqs.$inferInsert;
export const insertCoQSchema = createInsertSchema(coqs).omit({
  id: true,
  issuedAt: true,
});

// ==================== Routes ====================

export const routes = pgTable("routes", {
  id: serial("id").primaryKey(),
  date: timestamp("date").notNull(),
  vehicleId: varchar("vehicle_id", { length: 50 }).notNull(),
  driverId: varchar("driver_id", { length: 50 }).notNull(),
  carrierId: varchar("carrier_id", { length: 50 }),
  stops: jsonb("stops").notNull(), // Array of route stops
  optimization: jsonb("optimization").notNull(), // { totalDistance, estimatedDuration, emptyRunKm, fuelEstimate, carbonEmission, backhauls }
  status: varchar("status", { length: 20 }).notNull().default("PLANNED"), // PLANNED, IN_PROGRESS, COMPLETED, CANCELLED
  sla: jsonb("sla").notNull(), // { targetCompletionTime, actualCompletionTime, onTime }
  createdAt: timestamp("created_at").defaultNow(),
});

export type Route = typeof routes.$inferSelect;
export type InsertRoute = typeof routes.$inferInsert;
export const insertRouteSchema = createInsertSchema(routes).omit({
  id: true,
  createdAt: true,
});

// ==================== Inventory Bins ====================

export const inventoryBins = pgTable("inventory_bins", {
  id: serial("id").primaryKey(),
  hubId: varchar("hub_id", { length: 50 }).notNull(),
  binNumber: varchar("bin_number", { length: 20 }).notNull(),
  grade: varchar("grade", { length: 10 }).notNull(), // A, B, C
  chemistryProfile: jsonb("chemistry_profile").notNull(), // { avgCu, avgSn, avgResiduals, sampleSize }
  quantity: decimal("quantity", { precision: 10, scale: 2 }).notNull().default("0"), // tonnes
  lotIds: jsonb("lot_ids"), // Array of lot IDs
  fifoOrder: jsonb("fifo_order"), // Array of arrival dates
  maxCapacity: decimal("max_capacity", { precision: 10, scale: 2 }).notNull(),
  minThreshold: decimal("min_threshold", { precision: 10, scale: 2 }).notNull(),
  status: varchar("status", { length: 20 }).notNull().default("AVAILABLE"), // AVAILABLE, RESERVED, DEPLETED
  lastUpdated: timestamp("last_updated").defaultNow(),
});

export type InventoryBin = typeof inventoryBins.$inferSelect;
export type InsertInventoryBin = typeof inventoryBins.$inferInsert;
export const insertInventoryBinSchema = createInsertSchema(inventoryBins).omit({
  id: true,
  lastUpdated: true,
});

// ==================== Dispatches ====================

export const dispatches = pgTable("dispatches", {
  id: serial("id").primaryKey(),
  destinationType: varchar("destination_type", { length: 20 }).notNull(), // EAF, WAREHOUSE, TRANSFER
  destination: varchar("destination", { length: 255 }).notNull(),
  binIds: jsonb("bin_ids"), // Array of inventory bin IDs
  blendComposition: jsonb("blend_composition").notNull(), // { targetChemistry, actualChemistry, withinSpec }
  totalWeight: decimal("total_weight", { precision: 10, scale: 2 }).notNull(),
  vehicleId: varchar("vehicle_id", { length: 50 }),
  documents: jsonb("documents"), // { coqs, invoices, eLorryReceipt, eWayBill }
  eta: timestamp("eta"),
  actualDelivery: timestamp("actual_delivery"),
  receivedBy: varchar("received_by", { length: 50 }),
  status: varchar("status", { length: 20 }).notNull().default("PLANNED"), // PLANNED, LOADED, IN_TRANSIT, DELIVERED
  createdAt: timestamp("created_at").defaultNow(),
});

export type Dispatch = typeof dispatches.$inferSelect;
export type InsertDispatch = typeof dispatches.$inferInsert;
export const insertDispatchSchema = createInsertSchema(dispatches).omit({
  id: true,
  createdAt: true,
});

// ==================== Invoices ====================

export const invoices = pgTable("invoices", {
  id: serial("id").primaryKey(),
  lotId: integer("lot_id")
    .references(() => lots.id)
    .notNull(),
  vendorId: integer("vendor_id")
    .references(() => vendors.id)
    .notNull(),
  invoiceNumber: varchar("invoice_number", { length: 50 }).notNull().unique(),
  lineItems: jsonb("line_items").notNull(), // Array of line items
  pricing: jsonb("pricing").notNull(), // { indexBase, indexSource, indexDate, gradeBonus, volumeBonus, penalties }
  tax: jsonb("tax").notNull(), // { gst, tds, cess }
  totalAmount: decimal("total_amount", { precision: 12, scale: 2 }).notNull(),
  escrowStatus: varchar("escrow_status", { length: 30 }).notNull().default("PENDING"), // PENDING, RELEASED, DISPUTED, RELEASED_PARTIAL
  escrowMilestones: jsonb("escrow_milestones").notNull(), // { gateIn, qaComplete, coqIssued }
  paymentDueDate: timestamp("payment_due_date").notNull(),
  paymentDate: timestamp("payment_date"),
  eInvoiceDetails: jsonb("e_invoice_details"), // { irn, ackNo, ackDate, qrCode }
  createdAt: timestamp("created_at").defaultNow(),
});

export const invoicesRelations = relations(invoices, ({ one }) => ({
  lot: one(lots, {
    fields: [invoices.lotId],
    references: [lots.id],
  }),
  vendor: one(vendors, {
    fields: [invoices.vendorId],
    references: [vendors.id],
  }),
}));

export type Invoice = typeof invoices.$inferSelect;
export type InsertInvoice = typeof invoices.$inferInsert;
export const insertInvoiceSchema = createInsertSchema(invoices).omit({
  id: true,
  createdAt: true,
});

// ==================== Incidents ====================

export const incidents = pgTable("incidents", {
  id: serial("id").primaryKey(),
  type: varchar("type", { length: 30 }).notNull(), // SEALED_CONTAINER, RADIATION, CONTAMINATION, SAFETY, QUALITY, THEFT, ACCIDENT
  severity: varchar("severity", { length: 20 }).notNull(), // LOW, MEDIUM, HIGH, CRITICAL
  lotId: integer("lot_id").references(() => lots.id),
  routeId: integer("route_id"),
  hubId: varchar("hub_id", { length: 50 }),
  vendorId: integer("vendor_id").references(() => vendors.id),
  description: text("description").notNull(),
  evidence: jsonb("evidence"), // { photos, videos, sensorData, witnessStatements }
  reportedBy: varchar("reported_by", { length: 50 }).notNull(),
  reportedAt: timestamp("reported_at").defaultNow().notNull(),
  status: varchar("status", { length: 20 }).notNull().default("OPEN"), // OPEN, INVESTIGATING, RESOLVED, ESCALATED
  resolution: jsonb("resolution"), // { action, resolvedBy, resolvedAt, notes }
  regulatoryNotification: jsonb("regulatory_notification"), // { authority, notifiedAt, caseNumber }
});

export const incidentsRelations = relations(incidents, ({ one }) => ({
  vendor: one(vendors, {
    fields: [incidents.vendorId],
    references: [vendors.id],
  }),
  lot: one(lots, {
    fields: [incidents.lotId],
    references: [lots.id],
  }),
}));

export type Incident = typeof incidents.$inferSelect;
export type InsertIncident = typeof incidents.$inferInsert;
export const insertIncidentSchema = createInsertSchema(incidents).omit({
  id: true,
  reportedAt: true,
});

// ==================== Market Price Tracking ====================

export const metalPrices = pgTable("metal_prices", {
  id: serial("id").primaryKey(),
  metalType: varchar("metal_type", { length: 100 }).notNull(), // HMS I, HMS II, Copper Wire, Brass Scrap, etc.
  category: varchar("category", { length: 50 }).notNull(), // FERROUS, NON_FERROUS, STAINLESS, ELECTRONICS
  pricePerKg: decimal("price_per_kg", { precision: 10, scale: 2 }).notNull(),
  pricePerTon: decimal("price_per_ton", { precision: 12, scale: 2 }).notNull(),
  unit: varchar("unit", { length: 10 }).notNull().default("kg"), // kg, ton
  changePercent: decimal("change_percent", { precision: 5, scale: 2 }).default("0"),
  region: varchar("region", { length: 50 }).default("Punjab-Haryana"), // Punjab-Haryana, Delhi NCR, National
  priceHistory: jsonb("price_history"), // Array of { date, price, source }
  lastUpdated: timestamp("last_updated").defaultNow().notNull(),
  source: varchar("source", { length: 100 }), // Market source (ARGUS, Local Market, etc.)
  description: text("description"),
  iconName: varchar("icon_name", { length: 50 }), // Icon identifier for frontend
});

export type MetalPrice = typeof metalPrices.$inferSelect;
export type InsertMetalPrice = typeof metalPrices.$inferInsert;
export const insertMetalPriceSchema = createInsertSchema(metalPrices).omit({
  id: true,
  lastUpdated: true,
});

// ==================== Scrap Yards / Regional Hubs ====================

export const scrapYards = pgTable("scrap_yards", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  type: varchar("type", { length: 30 }).notNull(), // MAIN_HUB, REGIONAL_HUB, SCRAP_YARD, COLLECTION_CENTER
  region: varchar("region", { length: 100 }).notNull(), // Ludhiana, Chandigarh-Tricity, Delhi NCR, etc.
  address: jsonb("address").notNull(), // { line1, line2, city, state, pincode }
  coordinates: jsonb("coordinates").notNull(), // { lat, lng }
  distanceFromMainHub: decimal("distance_from_main_hub", { precision: 8, scale: 2 }), // in kilometers
  contactInfo: jsonb("contact_info"), // { phone, email, managerName }
  operatingHours: varchar("operating_hours", { length: 100 }),
  facilities: jsonb("facilities"), // Array of facility types (weighbridge, testing_lab, etc.)
  capacity: integer("capacity"), // Monthly capacity in tons
  status: varchar("status", { length: 20 }).default("ACTIVE"), // ACTIVE, INACTIVE, UNDER_MAINTENANCE
  verifiedAt: timestamp("verified_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type ScrapYard = typeof scrapYards.$inferSelect;
export type InsertScrapYard = typeof scrapYards.$inferInsert;
export const insertScrapYardSchema = createInsertSchema(scrapYards).omit({
  id: true,
  createdAt: true,
});
