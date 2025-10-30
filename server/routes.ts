import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertLotSchema, insertVendorSchema, insertContractSchema, insertInvoiceSchema, insertTestResultSchema, insertGradeSchema, insertRouteSchema, insertInventoryBinSchema, insertDispatchSchema, insertIncidentSchema } from "@shared/schema";
import { z } from "zod";
import type { User } from "@shared/schema";
import { optimizeRoute, geocodeAddress, type RouteStop, type VehicleConstraints } from "./routeOptimizer";
import { calculateVendorMetrics, updateVendorReliability, recalculateAllVendorScores } from "./reliabilityScoring";
import { calculateLotPricing, updateLotPricing, recalculateAllLotPricing, getCurrentIndices, updateMarketIndex, type IndexSource } from "./pricingEngine";
import { getAllModules, getMandatoryModules, getVendorTrainingStatus, recordTrainingCompletion, getAllVendorsTrainingStatus, type TrainingModuleType } from "./trainingTracking";

// Create partial schemas for PATCH endpoints, omitting immutable fields
const updateVendorSchema = insertVendorSchema.omit({
  userId: true,
}).partial();

const updateLotSchema = insertLotSchema.omit({
  vendorId: true,
  contractId: true,
}).partial();

const updateContractSchema = insertContractSchema.omit({
  vendorId: true,
}).partial();

const updateInvoiceSchema = insertInvoiceSchema.omit({
  lotId: true,
  vendorId: true,
}).partial();

const updateRouteSchema = insertRouteSchema.partial();

const updateBinSchema = insertInventoryBinSchema.partial();

const updateDispatchSchema = insertDispatchSchema.omit({
  binIds: true,  // Bin assignments should not be modified after creation
  destinationType: true,  // Destination type is immutable
  destination: true,  // Destination is immutable
  blendComposition: true,  // Blend composition is immutable once set
  totalWeight: true,  // Total weight is immutable once dispatched
}).partial();

const updateIncidentSchema = insertIncidentSchema.omit({
  reportedBy: true,
}).partial();

// Helper to get user from session
async function getUser(req: any): Promise<User | undefined> {
  if (!req.user?.claims?.sub) {
    return undefined;
  }
  const userId = req.user.claims.sub;
  return await storage.getUser(userId);
}

// Helper for authorization
async function requireRole(req: any, allowedRoles: string[]): Promise<boolean> {
  const user = await getUser(req);
  return user !== undefined && allowedRoles.includes(user.role);
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication first
  await setupAuth(app);
  
  // ==================== Authentication ====================
  
  app.get("/api/auth/user", isAuthenticated, async (req, res) => {
    try {
      const userId = (req.user as any).claims.sub;
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch user" });
    }
  });

  // ==================== Vendors ====================
  
  app.get("/api/vendor/me", async (req, res) => {
    const user = await getUser(req);
    if (!user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      const vendor = await storage.getVendorByUserId(user.id);
      if (!vendor) {
        return res.status(404).json({ error: "Vendor profile not found" });
      }

      res.json({ ...vendor, email: user.email });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch vendor profile" });
    }
  });

  app.post("/api/vendor/register", async (req, res) => {
    const user = await getUser(req);
    if (!user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    // Only vendors can register vendor profiles
    if (user.role !== "VENDOR") {
      return res.status(403).json({ error: "Only users with VENDOR role can register vendor profiles" });
    }

    try {
      // Check if vendor profile already exists
      const existingVendor = await storage.getVendorByUserId(user.id);
      if (existingVendor) {
        return res.status(400).json({ error: "Vendor profile already exists" });
      }

      // Create vendor registration schema without userId requirement
      const registerSchema = insertVendorSchema.omit({ userId: true });
      const validatedData = registerSchema.parse(req.body);
      
      const vendor = await storage.createVendor({
        ...validatedData,
        userId: user.id,
      });
      
      res.status(201).json(vendor);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create vendor profile" });
    }
  });

  app.get("/api/vendors", async (req, res) => {
    if (!(await requireRole(req, ["CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const { status } = req.query;
      const vendors = await storage.listVendors(status ? { status: status as string } : undefined);
      
      // Fetch user emails for each vendor
      const vendorsWithEmails = await Promise.all(
        vendors.map(async (vendor) => {
          if (vendor.userId) {
            const user = await storage.getUser(vendor.userId);
            return { ...vendor, email: user?.email };
          }
          return vendor;
        })
      );

      res.json(vendorsWithEmails);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch vendors" });
    }
  });

  app.post("/api/vendors", async (req, res) => {
    if (!(await requireRole(req, ["CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const validatedData = insertVendorSchema.parse(req.body);
      const vendor = await storage.createVendor(validatedData);
      res.status(201).json(vendor);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create vendor" });
    }
  });

  app.patch("/api/vendors/:id", async (req, res) => {
    if (!(await requireRole(req, ["CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const id = parseInt(req.params.id);
      const validatedData = updateVendorSchema.parse(req.body);
      const vendor = await storage.updateVendor(id, validatedData);
      
      if (!vendor) {
        return res.status(404).json({ error: "Vendor not found" });
      }

      res.json(vendor);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update vendor" });
    }
  });

  // ==================== Lots ====================
  
  app.get("/api/lots", async (req, res) => {
    const user = await getUser(req);
    if (!user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      if (user.role === "VENDOR") {
        const vendor = await storage.getVendorByUserId(user.id);
        if (!vendor) {
          return res.json([]);
        }
        const lots = await storage.listLotsByVendor(vendor.id);
        res.json(lots);
      } else {
        const lots = await storage.listAllLots();
        res.json(lots);
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch lots" });
    }
  });

  app.get("/api/lots/all", async (req, res) => {
    if (!(await requireRole(req, ["CONTROL_TOWER", "ADMIN", "HUB_OPERATOR", "QA_STAFF"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const { status } = req.query;
      const lots = await storage.listAllLots(status ? { status: status as string } : undefined);
      res.json(lots);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch all lots" });
    }
  });

  app.get("/api/lots/recent", async (req, res) => {
    const user = await getUser(req);
    if (!user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      // Vendors can only see their own recent lots
      if (user.role === "VENDOR") {
        const vendor = await storage.getVendorByUserId(user.id);
        if (!vendor) {
          return res.json([]);
        }
        const allLots = await storage.listLotsByVendor(vendor.id);
        // Get the 5 most recent lots
        const recentLots = allLots.slice(0, 5);
        res.json(recentLots);
      } else {
        // Other roles can see system-wide recent lots
        const lots = await storage.listRecentLots(5);
        res.json(lots);
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch recent lots" });
    }
  });

  app.get("/api/lots/:id", async (req, res) => {
    const user = await getUser(req);
    if (!user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      const id = parseInt(req.params.id);
      const lot = await storage.getLot(id);

      if (!lot) {
        return res.status(404).json({ error: "Lot not found" });
      }

      // Vendors can only see their own lots
      if (user.role === "VENDOR") {
        const vendor = await storage.getVendorByUserId(user.id);
        if (!vendor || lot.vendorId !== vendor.id) {
          return res.status(403).json({ error: "Access denied" });
        }
      }

      res.json(lot);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch lot" });
    }
  });

  app.post("/api/lots", async (req, res) => {
    const user = await getUser(req);
    if (!user || user.role !== "VENDOR") {
      return res.status(403).json({ error: "Only vendors can create lots" });
    }

    try {
      const vendor = await storage.getVendorByUserId(user.id);
      if (!vendor) {
        return res.status(404).json({ error: "Vendor profile not found" });
      }

      const validatedData = insertLotSchema.parse({
        ...req.body,
        vendorId: vendor.id,
      });
      const lot = await storage.createLot(validatedData);
      res.status(201).json(lot);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create lot" });
    }
  });

  app.patch("/api/lots/:id", async (req, res) => {
    const user = await getUser(req);
    if (!user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      const id = parseInt(req.params.id);
      const lot = await storage.getLot(id);

      if (!lot) {
        return res.status(404).json({ error: "Lot not found" });
      }

      // Vendors can only update their own lots
      if (user.role === "VENDOR") {
        const vendor = await storage.getVendorByUserId(user.id);
        if (!vendor || lot.vendorId !== vendor.id) {
          return res.status(403).json({ error: "Access denied" });
        }
      }

      const validatedData = updateLotSchema.parse(req.body);
      const updatedLot = await storage.updateLot(id, validatedData);
      res.json(updatedLot);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update lot" });
    }
  });

  app.get("/api/lots/:id/grade", async (req, res) => {
    const user = await getUser(req);
    if (!user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      const lotId = parseInt(req.params.id);
      
      // Verify lot ownership for vendors
      const lot = await storage.getLot(lotId);
      if (!lot) {
        return res.status(404).json({ error: "Lot not found" });
      }

      if (user.role === "VENDOR") {
        const vendor = await storage.getVendorByUserId(user.id);
        if (!vendor || lot.vendorId !== vendor.id) {
          return res.status(403).json({ error: "Access denied" });
        }
      }

      const grade = await storage.getGradeByLot(lotId);

      if (!grade) {
        return res.status(404).json({ error: "Grade not found" });
      }

      res.json(grade);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch grade" });
    }
  });

  app.get("/api/lots/:id/coq", async (req, res) => {
    const user = await getUser(req);
    if (!user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      const lotId = parseInt(req.params.id);
      
      // Verify lot ownership for vendors
      const lot = await storage.getLot(lotId);
      if (!lot) {
        return res.status(404).json({ error: "Lot not found" });
      }

      if (user.role === "VENDOR") {
        const vendor = await storage.getVendorByUserId(user.id);
        if (!vendor || lot.vendorId !== vendor.id) {
          return res.status(403).json({ error: "Access denied" });
        }
      }

      const coq = await storage.getCoQByLot(lotId);

      if (!coq) {
        return res.status(404).json({ error: "Certificate of Quality not found" });
      }

      res.json(coq);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch CoQ" });
    }
  });

  // ==================== Quality Testing ====================
  
  app.get("/api/qa/pending", async (req, res) => {
    if (!(await requireRole(req, ["QA_STAFF", "HUB_OPERATOR", "CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const lots = await storage.listAllLots({ status: "GATE_IN" });
      res.json(lots);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch pending QA lots" });
    }
  });

  app.get("/api/qa/tests", async (req, res) => {
    if (!(await requireRole(req, ["QA_STAFF", "HUB_OPERATOR", "CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const lots = await storage.listRecentLots(10);
      res.json(lots);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch QA tests" });
    }
  });

  app.post("/api/qa/tests", async (req, res) => {
    if (!(await requireRole(req, ["QA_STAFF", "HUB_OPERATOR", "CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const validatedData = insertTestResultSchema.parse(req.body);
      const testResult = await storage.createTestResult(validatedData);
      res.status(201).json(testResult);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create test result" });
    }
  });

  app.post("/api/grades", async (req, res) => {
    if (!(await requireRole(req, ["QA_STAFF", "HUB_OPERATOR", "CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const validatedData = insertGradeSchema.parse(req.body);
      const grade = await storage.createGrade(validatedData);
      res.status(201).json(grade);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create grade" });
    }
  });

  // ==================== Gate Operations ====================
  
  app.get("/api/gate/pending", async (req, res) => {
    if (!(await requireRole(req, ["HUB_OPERATOR", "CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const lots = await storage.listAllLots({ status: "IN_TRANSIT" });
      res.json(lots);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch pending gate operations" });
    }
  });

  // ==================== Inventory ====================
  
  app.get("/api/bins", async (req, res) => {
    if (!(await requireRole(req, ["HUB_OPERATOR", "CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const { hubId, grade } = req.query;
      const bins = await storage.listBins({
        hubId: hubId as string | undefined,
        grade: grade as string | undefined,
      });
      res.json(bins);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch inventory bins" });
    }
  });

  app.post("/api/bins", async (req, res) => {
    if (!(await requireRole(req, ["HUB_OPERATOR", "CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const validatedData = insertInventoryBinSchema.parse(req.body);
      const bin = await storage.createBin(validatedData);
      res.status(201).json(bin);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create bin" });
    }
  });

  app.patch("/api/bins/:id", async (req, res) => {
    if (!(await requireRole(req, ["HUB_OPERATOR", "CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const id = parseInt(req.params.id);
      const validatedData = updateBinSchema.parse(req.body);
      const bin = await storage.updateBin(id, validatedData);
      
      if (!bin) {
        return res.status(404).json({ error: "Bin not found" });
      }

      res.json(bin);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update bin" });
    }
  });

  // ==================== Routes ====================
  
  app.get("/api/routes", async (req, res) => {
    if (!(await requireRole(req, ["CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const { status } = req.query;
      const routes = await storage.listRoutes(status ? { status: status as string } : undefined);
      res.json(routes);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch routes" });
    }
  });

  app.post("/api/routes", async (req, res) => {
    if (!(await requireRole(req, ["CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const validatedData = insertRouteSchema.parse(req.body);
      const route = await storage.createRoute(validatedData);
      res.status(201).json(route);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create route" });
    }
  });

  app.patch("/api/routes/:id", async (req, res) => {
    if (!(await requireRole(req, ["CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const id = parseInt(req.params.id);
      const validatedData = updateRouteSchema.parse(req.body);
      const route = await storage.updateRoute(id, validatedData);
      
      if (!route) {
        return res.status(404).json({ error: "Route not found" });
      }

      res.json(route);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update route" });
    }
  });

  // Route Optimization
  app.post("/api/routes/optimize", async (req, res) => {
    if (!(await requireRole(req, ["CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const schema = z.object({
        hubLocation: z.object({
          lat: z.number(),
          lng: z.number(),
          address: z.string(),
        }),
        lotIds: z.array(z.number()),
        vehicle: z.object({
          maxCapacityKg: z.number().default(10000),
          avgSpeedKmh: z.number().default(40),
          fuelEfficiencyKmPerLiter: z.number().default(5),
          costPerKm: z.number().default(15),
        }).optional(),
      });

      const { hubLocation, lotIds, vehicle } = schema.parse(req.body);

      // Default vehicle constraints if not provided
      const vehicleConstraints: VehicleConstraints = vehicle || {
        maxCapacityKg: 10000, // 10 tonnes
        avgSpeedKmh: 40,
        fuelEfficiencyKmPerLiter: 5,
        costPerKm: 15,
      };

      // Fetch lots and vendors
      const pickupStops: RouteStop[] = [];
      
      for (const lotId of lotIds) {
        const lot = await storage.getLot(lotId);
        if (!lot) continue;

        const vendor = await storage.getVendor(lot.vendorId);
        if (!vendor) continue;

        // Get vendor location from address
        const address = vendor.address as any;
        const vendorAddress = `${address.line1 || ''}, ${address.city || ''}, ${address.state || ''}`;
        const location = geocodeAddress(vendorAddress);

        pickupStops.push({
          type: 'PICKUP',
          location,
          lotId: lot.id,
          vendorId: vendor.id,
          estimatedWeight: lot.estimatedWeight ? Number(lot.estimatedWeight) : 1000,
        });
      }

      // Optimize route
      const optimizedRoute = optimizeRoute(hubLocation, pickupStops, vehicleConstraints);

      res.json(optimizedRoute);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      console.error("Route optimization error:", error);
      res.status(500).json({ error: "Failed to optimize route" });
    }
  });

  // ==================== Contracts ====================
  
  app.get("/api/contracts", async (req, res) => {
    const user = await getUser(req);
    if (!user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      if (user.role === "VENDOR") {
        const vendor = await storage.getVendorByUserId(user.id);
        if (!vendor) {
          return res.json([]);
        }
        const contracts = await storage.listContractsByVendor(vendor.id);
        res.json(contracts);
      } else {
        res.json([]);
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch contracts" });
    }
  });

  app.post("/api/contracts", async (req, res) => {
    if (!(await requireRole(req, ["CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const validatedData = insertContractSchema.parse(req.body);
      const contract = await storage.createContract(validatedData);
      res.status(201).json(contract);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create contract" });
    }
  });

  // ==================== Invoices ====================
  
  app.get("/api/invoices", async (req, res) => {
    const user = await getUser(req);
    if (!user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      if (user.role === "VENDOR") {
        const vendor = await storage.getVendorByUserId(user.id);
        if (!vendor) {
          return res.json([]);
        }
        const invoices = await storage.listInvoicesByVendor(vendor.id);
        res.json(invoices);
      } else {
        res.json([]);
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch invoices" });
    }
  });

  app.post("/api/invoices", async (req, res) => {
    if (!(await requireRole(req, ["CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const validatedData = insertInvoiceSchema.parse(req.body);
      const invoice = await storage.createInvoice(validatedData);
      res.status(201).json(invoice);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create invoice" });
    }
  });

  // ==================== Dispatches ====================
  
  app.get("/api/dispatches", async (req, res) => {
    if (!(await requireRole(req, ["HUB_OPERATOR", "CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const { status } = req.query;
      const dispatches = await storage.listDispatches(status ? { status: status as string } : undefined);
      res.json(dispatches);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch dispatches" });
    }
  });

  app.post("/api/dispatches", async (req, res) => {
    if (!(await requireRole(req, ["HUB_OPERATOR", "CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const validatedData = insertDispatchSchema.parse(req.body);
      const dispatch = await storage.createDispatch(validatedData);
      res.status(201).json(dispatch);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create dispatch" });
    }
  });

  // ==================== Analytics ====================
  
  app.get("/api/analytics", async (req, res) => {
    if (!(await requireRole(req, ["CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const analytics = await storage.getAnalytics();
      res.json(analytics);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch analytics" });
    }
  });

  app.get("/api/hub/stats", async (req, res) => {
    if (!(await requireRole(req, ["HUB_OPERATOR", "QA_STAFF", "CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const stats = await storage.getHubStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch hub stats" });
    }
  });

  app.get("/api/control/stats", async (req, res) => {
    if (!(await requireRole(req, ["CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const stats = await storage.getControlStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch control stats" });
    }
  });

  // ==================== Reliability Scoring ====================
  
  // Get reliability metrics for a specific vendor
  app.get("/api/vendors/:id/reliability", async (req, res) => {
    if (!(await requireRole(req, ["CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const vendorId = parseInt(req.params.id);
      const metrics = await calculateVendorMetrics(vendorId);
      res.json(metrics);
    } catch (error) {
      console.error("[Reliability] Error calculating vendor metrics:", error);
      res.status(500).json({ error: "Failed to calculate vendor metrics" });
    }
  });

  // Recalculate reliability score for a specific vendor
  app.post("/api/vendors/:id/reliability/recalculate", async (req, res) => {
    if (!(await requireRole(req, ["CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const vendorId = parseInt(req.params.id);
      const metrics = await updateVendorReliability(vendorId);
      res.json({
        message: "Vendor reliability score updated successfully",
        metrics,
      });
    } catch (error) {
      console.error("[Reliability] Error updating vendor reliability:", error);
      res.status(500).json({ error: "Failed to update vendor reliability" });
    }
  });

  // Recalculate reliability scores for all vendors
  app.post("/api/vendors/reliability/recalculate-all", async (req, res) => {
    if (!(await requireRole(req, ["CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const updatedCount = await recalculateAllVendorScores();
      res.json({
        message: "All vendor reliability scores recalculated successfully",
        vendorsUpdated: updatedCount,
      });
    } catch (error) {
      console.error("[Reliability] Error recalculating all scores:", error);
      res.status(500).json({ error: "Failed to recalculate all vendor scores" });
    }
  });

  // ==================== Auto-Pricing Engine ====================
  
  // Get price estimate for a specific lot
  app.get("/api/lots/:id/pricing", async (req, res) => {
    const user = await getUser(req);
    if (!user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      const lotId = parseInt(req.params.id);
      
      // Fetch lot to verify ownership for vendors
      const lot = await storage.getLotById(lotId);
      if (!lot) {
        return res.status(404).json({ error: "Lot not found" });
      }

      // Vendors can only view their own lots
      if (user.role === "VENDOR" && lot.vendorId !== user.vendorId) {
        return res.status(403).json({ error: "Insufficient permissions" });
      }

      const pricing = await calculateLotPricing(lotId);
      if (!pricing) {
        return res.status(400).json({ error: "Cannot calculate pricing - lot may not have a contract" });
      }

      res.json(pricing);
    } catch (error) {
      console.error("[Pricing] Error calculating lot pricing:", error);
      const errorMsg = error instanceof Error ? error.message : "Failed to calculate lot pricing";
      
      // Return 422 for validation errors, 500 for system errors
      if (errorMsg.includes("has no weight") || errorMsg.includes("invalid weight") || 
          errorMsg.includes("invalid indexLink") || errorMsg.includes("requires a valid fixed price")) {
        return res.status(422).json({ error: errorMsg });
      }
      
      res.status(500).json({ error: errorMsg });
    }
  });

  // Recalculate and update price estimate for a specific lot
  app.post("/api/lots/:id/pricing/recalculate", async (req, res) => {
    if (!(await requireRole(req, ["CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const lotId = parseInt(req.params.id);
      const pricing = await updateLotPricing(lotId);
      
      if (!pricing) {
        return res.status(400).json({ error: "Cannot update pricing - lot may not have a contract" });
      }

      res.json({
        message: "Lot pricing updated successfully",
        pricing,
      });
    } catch (error) {
      console.error("[Pricing] Error updating lot pricing:", error);
      const errorMsg = error instanceof Error ? error.message : "Failed to update lot pricing";
      
      // Return 422 for validation errors, 500 for system errors
      if (errorMsg.includes("has no weight") || errorMsg.includes("invalid weight") || 
          errorMsg.includes("invalid indexLink") || errorMsg.includes("requires a valid fixed price")) {
        return res.status(422).json({ error: errorMsg });
      }
      
      res.status(500).json({ error: errorMsg });
    }
  });

  // Recalculate pricing for all graded lots
  app.post("/api/lots/pricing/recalculate-all", async (req, res) => {
    if (!(await requireRole(req, ["CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const updatedCount = await recalculateAllLotPricing();
      res.json({
        message: "All lot pricing recalculated successfully",
        lotsUpdated: updatedCount,
      });
    } catch (error) {
      console.error("[Pricing] Error recalculating all lot pricing:", error);
      res.status(500).json({ error: "Failed to recalculate all lot pricing" });
    }
  });

  // Get current market indices
  app.get("/api/pricing/indices", async (req, res) => {
    if (!(await requireRole(req, ["CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const indices = getCurrentIndices();
      res.json(indices);
    } catch (error) {
      console.error("[Pricing] Error fetching market indices:", error);
      res.status(500).json({ error: "Failed to fetch market indices" });
    }
  });

  // Update market index (in production, this would sync from external APIs)
  app.post("/api/pricing/indices/:source", async (req, res) => {
    if (!(await requireRole(req, ["ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions - admin only" });
    }

    try {
      const sourceStr = req.params.source.toUpperCase();
      
      // Validate source is not FIXED
      if (sourceStr === "FIXED") {
        return res.status(400).json({ 
          error: "Cannot update FIXED index - fixed prices are set per-contract" 
        });
      }

      const source = sourceStr as Exclude<IndexSource, "FIXED">;
      const { price } = req.body;

      if (!price || typeof price !== "number" || price <= 0) {
        return res.status(400).json({ error: "Invalid price value" });
      }

      updateMarketIndex(source, price);
      res.json({
        message: `Updated ${source} index to ${price} INR/tonne`,
        source,
        price,
      });
    } catch (error) {
      console.error("[Pricing] Error updating market index:", error);
      res.status(500).json({ error: error instanceof Error ? error.message : "Failed to update market index" });
    }
  });

  // ==================== Training & SOP Tracking ====================
  
  // Get all available training modules
  app.get("/api/training/modules", async (req, res) => {
    const user = await getUser(req);
    if (!user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      const { mandatoryOnly } = req.query;
      const modules = mandatoryOnly === "true" ? getMandatoryModules() : getAllModules();
      res.json(modules);
    } catch (error) {
      console.error("[Training] Error fetching modules:", error);
      res.status(500).json({ error: "Failed to fetch training modules" });
    }
  });

  // Get training status for a specific vendor
  app.get("/api/vendors/:id/training", async (req, res) => {
    const user = await getUser(req);
    if (!user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      const vendorId = parseInt(req.params.id);

      // Vendors can only view their own training status
      if (user.role === "VENDOR" && user.vendorId !== vendorId) {
        return res.status(403).json({ error: "Insufficient permissions" });
      }

      const status = await getVendorTrainingStatus(vendorId);
      res.json(status);
    } catch (error) {
      console.error("[Training] Error fetching vendor training status:", error);
      const errorMsg = error instanceof Error ? error.message : "Failed to fetch training status";
      
      // Return 404 for vendor not found
      if (errorMsg.includes("not found")) {
        return res.status(404).json({ error: errorMsg });
      }
      
      res.status(500).json({ error: errorMsg });
    }
  });

  // Record training completion for a vendor
  app.post("/api/vendors/:id/training/complete", async (req, res) => {
    if (!(await requireRole(req, ["CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const vendorId = parseInt(req.params.id);
      const { moduleId, score, certificateUrl } = req.body;
      const user = await getUser(req);

      if (!moduleId) {
        return res.status(400).json({ error: "moduleId is required" });
      }

      if (!user) {
        return res.status(401).json({ error: "Not authenticated" });
      }

      const status = await recordTrainingCompletion(
        vendorId,
        moduleId as TrainingModuleType,
        user.id,
        score,
        certificateUrl
      );

      res.json({
        message: "Training completion recorded successfully",
        status,
      });
    } catch (error) {
      console.error("[Training] Error recording training completion:", error);
      const errorMsg = error instanceof Error ? error.message : "Failed to record training completion";
      
      // Return 422 for validation errors (prerequisites not met, unknown module)
      if (errorMsg.includes("prerequisite") || errorMsg.includes("Unknown training module")) {
        return res.status(422).json({ error: errorMsg });
      }
      
      res.status(500).json({ error: errorMsg });
    }
  });

  // Get training compliance overview for all vendors (Control Tower dashboard)
  app.get("/api/training/compliance", async (req, res) => {
    if (!(await requireRole(req, ["CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const overview = await getAllVendorsTrainingStatus();
      res.json(overview);
    } catch (error) {
      console.error("[Training] Error fetching compliance overview:", error);
      res.status(500).json({ error: "Failed to fetch training compliance overview" });
    }
  });

  // ==================== Incidents ====================
  
  app.get("/api/incidents", async (req, res) => {
    if (!(await requireRole(req, ["CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const { status, severity } = req.query;
      const incidents = await storage.listIncidents({
        status: status as string | undefined,
        severity: severity as string | undefined,
      });
      res.json(incidents);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch incidents" });
    }
  });

  app.post("/api/incidents", async (req, res) => {
    const user = await getUser(req);
    if (!user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      const validatedData = insertIncidentSchema.parse({
        ...req.body,
        reportedBy: user.id,
      });
      const incident = await storage.createIncident(validatedData);
      res.status(201).json(incident);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create incident" });
    }
  });

  app.patch("/api/incidents/:id", async (req, res) => {
    if (!(await requireRole(req, ["CONTROL_TOWER", "ADMIN"]))) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    try {
      const id = parseInt(req.params.id);
      const validatedData = updateIncidentSchema.parse(req.body);
      const incident = await storage.updateIncident(id, validatedData);
      
      if (!incident) {
        return res.status(404).json({ error: "Incident not found" });
      }

      res.json(incident);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update incident" });
    }
  });

  // ==================== Market Price Tracking ====================

  app.get("/api/prices", isAuthenticated, async (req, res) => {
    try {
      const { category } = req.query;
      const prices = await storage.getMetalPrices(category as string | undefined);
      res.json(prices);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch metal prices" });
    }
  });

  app.get("/api/prices/:id", isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const price = await storage.getMetalPriceById(id);
      
      if (!price) {
        return res.status(404).json({ error: "Price not found" });
      }

      res.json(price);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch price" });
    }
  });

  // ==================== Scrap Yards ====================

  app.get("/api/scrap-yards", isAuthenticated, async (req, res) => {
    try {
      const { region, type } = req.query;
      const yards = await storage.getScrapYards(
        region as string | undefined,
        type as string | undefined
      );
      res.json(yards);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch scrap yards" });
    }
  });

  app.get("/api/scrap-yards/nearby", isAuthenticated, async (req, res) => {
    try {
      const { lat, lng, maxDistance } = req.query;
      
      if (!lat || !lng) {
        return res.status(400).json({ error: "Latitude and longitude are required" });
      }

      const latitude = parseFloat(lat as string);
      const longitude = parseFloat(lng as string);
      const maxDistanceKm = maxDistance ? parseFloat(maxDistance as string) : 100;

      const yards = await storage.getNearbyScrapYards(latitude, longitude, maxDistanceKm);
      res.json(yards);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch nearby scrap yards" });
    }
  });

  app.get("/api/scrap-yards/:id", isAuthenticated, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const yard = await storage.getScrapYardById(id);
      
      if (!yard) {
        return res.status(404).json({ error: "Scrap yard not found" });
      }

      res.json(yard);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch scrap yard" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
