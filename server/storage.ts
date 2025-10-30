import { db } from "./db";
import { eq, desc, and, sql } from "drizzle-orm";
import {
  users,
  vendors,
  lots,
  contracts,
  invoices,
  testResults,
  grades,
  coqs,
  routes,
  inventoryBins,
  dispatches,
  incidents,
  metalPrices,
  scrapYards,
  type User,
  type UpsertUser,
  type Vendor,
  type InsertVendor,
  type Lot,
  type InsertLot,
  type Contract,
  type InsertContract,
  type Invoice,
  type InsertInvoice,
  type TestResult,
  type InsertTestResult,
  type Grade,
  type InsertGrade,
  type CoQ,
  type InsertCoQ,
  type Route,
  type InsertRoute,
  type InventoryBin,
  type InsertInventoryBin,
  type Dispatch,
  type InsertDispatch,
  type Incident,
  type InsertIncident,
  type MetalPrice,
  type InsertMetalPrice,
  type ScrapYard,
  type InsertScrapYard,
} from "@shared/schema";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Vendors
  getVendor(id: number): Promise<Vendor | undefined>;
  getVendorByUserId(userId: string): Promise<Vendor | undefined>;
  listVendors(filters?: { status?: string }): Promise<Vendor[]>;
  createVendor(vendor: InsertVendor): Promise<Vendor>;
  updateVendor(id: number, vendor: Partial<InsertVendor>): Promise<Vendor | undefined>;

  // Lots
  getLot(id: number): Promise<Lot | undefined>;
  listLotsByVendor(vendorId: number): Promise<Lot[]>;
  listAllLots(filters?: { status?: string }): Promise<Lot[]>;
  listRecentLots(limit?: number): Promise<Lot[]>;
  createLot(lot: InsertLot): Promise<Lot>;
  updateLot(id: number, lot: Partial<InsertLot>): Promise<Lot | undefined>;

  // Contracts
  getContract(id: number): Promise<Contract | undefined>;
  listContractsByVendor(vendorId: number): Promise<Contract[]>;
  createContract(contract: InsertContract): Promise<Contract>;
  updateContract(id: number, contract: Partial<InsertContract>): Promise<Contract | undefined>;

  // Invoices
  getInvoice(id: number): Promise<Invoice | undefined>;
  listInvoicesByVendor(vendorId: number): Promise<Invoice[]>;
  createInvoice(invoice: InsertInvoice): Promise<Invoice>;
  updateInvoice(id: number, invoice: Partial<InsertInvoice>): Promise<Invoice | undefined>;

  // Quality Testing
  getTestResult(id: number): Promise<TestResult | undefined>;
  listTestResultsByLot(lotId: number): Promise<TestResult[]>;
  createTestResult(result: InsertTestResult): Promise<TestResult>;

  // Grades
  getGradeByLot(lotId: number): Promise<Grade | undefined>;
  createGrade(grade: InsertGrade): Promise<Grade>;

  // CoQ
  getCoQByLot(lotId: number): Promise<CoQ | undefined>;
  createCoQ(coq: InsertCoQ): Promise<CoQ>;

  // Routes
  getRoute(id: number): Promise<Route | undefined>;
  listRoutes(filters?: { status?: string }): Promise<Route[]>;
  createRoute(route: InsertRoute): Promise<Route>;
  updateRoute(id: number, route: Partial<InsertRoute>): Promise<Route | undefined>;

  // Inventory Bins
  getBin(id: number): Promise<InventoryBin | undefined>;
  listBins(filters?: { hubId?: string; grade?: string }): Promise<InventoryBin[]>;
  createBin(bin: InsertInventoryBin): Promise<InventoryBin>;
  updateBin(id: number, bin: Partial<InsertInventoryBin>): Promise<InventoryBin | undefined>;

  // Dispatches
  getDispatch(id: number): Promise<Dispatch | undefined>;
  listDispatches(filters?: { status?: string }): Promise<Dispatch[]>;
  createDispatch(dispatch: InsertDispatch): Promise<Dispatch>;
  updateDispatch(id: number, dispatch: Partial<InsertDispatch>): Promise<Dispatch | undefined>;

  // Incidents
  getIncident(id: number): Promise<Incident | undefined>;
  listIncidents(filters?: { status?: string; severity?: string }): Promise<Incident[]>;
  createIncident(incident: InsertIncident): Promise<Incident>;
  updateIncident(id: number, incident: Partial<InsertIncident>): Promise<Incident | undefined>;

  // Analytics
  getAnalytics(): Promise<{
    monthlyVolume: number;
    avgGradeA: number;
    activeSuppliers: number;
    logisticsCost: number;
    gradeDistribution: {
      A: number;
      B: number;
      C: number;
    };
  }>;

  getHubStats(): Promise<{
    gateInToday: number;
    qaPending: number;
    inventoryCount: number;
    dispatchReady: number;
  }>;

  getControlStats(): Promise<{
    totalVendors: number;
    totalLots: number;
    activeRoutes: number;
    gradeAPercent: number;
  }>;

  // Metal Prices
  getMetalPrices(category?: string): Promise<MetalPrice[]>;
  getMetalPriceById(id: number): Promise<MetalPrice | undefined>;
  createMetalPrice(price: InsertMetalPrice): Promise<MetalPrice>;
  updateMetalPrice(id: number, price: Partial<InsertMetalPrice>): Promise<MetalPrice | undefined>;

  // Scrap Yards
  getScrapYards(region?: string, type?: string): Promise<ScrapYard[]>;
  getScrapYardById(id: number): Promise<ScrapYard | undefined>;
  getNearbyScrapYards(lat: number, lng: number, maxDistance: number): Promise<ScrapYard[]>;
  createScrapYard(yard: InsertScrapYard): Promise<ScrapYard>;
}

export class DbStorage implements IStorage {
  // ==================== Users ====================
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.email, email));
    return result[0];
  }

  async upsertUser(user: UpsertUser): Promise<User> {
    const existingUser = await this.getUserByEmail(user.email!);
    
    if (existingUser) {
      const result = await db
        .update(users)
        .set({
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          profileImageUrl: user.profileImageUrl,
          role: user.role ?? existingUser.role,
          updatedAt: new Date(),
        })
        .where(eq(users.email, user.email!))
        .returning();
      return result[0]!;
    } else {
      const result = await db
        .insert(users)
        .values(user)
        .returning();
      return result[0]!;
    }
  }

  // ==================== Vendors ====================
  async getVendor(id: number): Promise<Vendor | undefined> {
    const result = await db.select().from(vendors).where(eq(vendors.id, id));
    return result[0];
  }

  async getVendorByUserId(userId: string): Promise<Vendor | undefined> {
    const result = await db.select().from(vendors).where(eq(vendors.userId, userId));
    return result[0];
  }

  async listVendors(filters?: { status?: string }): Promise<Vendor[]> {
    let query = db.select().from(vendors);
    if (filters?.status) {
      query = query.where(eq(vendors.status, filters.status)) as any;
    }
    return query;
  }

  async createVendor(vendor: InsertVendor): Promise<Vendor> {
    const result = await db.insert(vendors).values(vendor).returning();
    return result[0]!;
  }

  async updateVendor(id: number, vendor: Partial<InsertVendor>): Promise<Vendor | undefined> {
    const result = await db
      .update(vendors)
      .set({ ...vendor, updatedAt: new Date() })
      .where(eq(vendors.id, id))
      .returning();
    return result[0];
  }

  // ==================== Lots ====================
  async getLot(id: number): Promise<Lot | undefined> {
    const result = await db.select().from(lots).where(eq(lots.id, id));
    return result[0];
  }

  async listLotsByVendor(vendorId: number): Promise<Lot[]> {
    return db.select().from(lots).where(eq(lots.vendorId, vendorId)).orderBy(desc(lots.createdAt));
  }

  async listAllLots(filters?: { status?: string }): Promise<Lot[]> {
    let query = db.select().from(lots).orderBy(desc(lots.createdAt));
    if (filters?.status) {
      query = query.where(eq(lots.status, filters.status)) as any;
    }
    return query;
  }

  async listRecentLots(limit: number = 10): Promise<Lot[]> {
    return db.select().from(lots).orderBy(desc(lots.createdAt)).limit(limit);
  }

  async createLot(lot: InsertLot): Promise<Lot> {
    const result = await db.insert(lots).values(lot).returning();
    return result[0]!;
  }

  async updateLot(id: number, lot: Partial<InsertLot>): Promise<Lot | undefined> {
    const result = await db
      .update(lots)
      .set({ ...lot, updatedAt: new Date() })
      .where(eq(lots.id, id))
      .returning();
    return result[0];
  }

  // ==================== Contracts ====================
  async getContract(id: number): Promise<Contract | undefined> {
    const result = await db.select().from(contracts).where(eq(contracts.id, id));
    return result[0];
  }

  async listContractsByVendor(vendorId: number): Promise<Contract[]> {
    return db.select().from(contracts).where(eq(contracts.vendorId, vendorId)).orderBy(desc(contracts.createdAt));
  }

  async createContract(contract: InsertContract): Promise<Contract> {
    const result = await db.insert(contracts).values(contract).returning();
    return result[0]!;
  }

  async updateContract(id: number, contract: Partial<InsertContract>): Promise<Contract | undefined> {
    const result = await db
      .update(contracts)
      .set({ ...contract, updatedAt: new Date() })
      .where(eq(contracts.id, id))
      .returning();
    return result[0];
  }

  // ==================== Invoices ====================
  async getInvoice(id: number): Promise<Invoice | undefined> {
    const result = await db.select().from(invoices).where(eq(invoices.id, id));
    return result[0];
  }

  async listInvoicesByVendor(vendorId: number): Promise<Invoice[]> {
    return db.select().from(invoices).where(eq(invoices.vendorId, vendorId)).orderBy(desc(invoices.createdAt));
  }

  async createInvoice(invoice: InsertInvoice): Promise<Invoice> {
    const result = await db.insert(invoices).values(invoice).returning();
    return result[0]!;
  }

  async updateInvoice(id: number, invoice: Partial<InsertInvoice>): Promise<Invoice | undefined> {
    const result = await db
      .update(invoices)
      .set(invoice)
      .where(eq(invoices.id, id))
      .returning();
    return result[0];
  }

  // ==================== Test Results ====================
  async getTestResult(id: number): Promise<TestResult | undefined> {
    const result = await db.select().from(testResults).where(eq(testResults.id, id));
    return result[0];
  }

  async listTestResultsByLot(lotId: number): Promise<TestResult[]> {
    return db.select().from(testResults).where(eq(testResults.lotId, lotId)).orderBy(desc(testResults.testedAt));
  }

  async createTestResult(result: InsertTestResult): Promise<TestResult> {
    const dbResult = await db.insert(testResults).values(result).returning();
    return dbResult[0]!;
  }

  // ==================== Grades ====================
  async getGradeByLot(lotId: number): Promise<Grade | undefined> {
    const result = await db.select().from(grades).where(eq(grades.lotId, lotId));
    return result[0];
  }

  async createGrade(grade: InsertGrade): Promise<Grade> {
    const result = await db.insert(grades).values(grade).returning();
    return result[0]!;
  }

  // ==================== CoQ ====================
  async getCoQByLot(lotId: number): Promise<CoQ | undefined> {
    const result = await db.select().from(coqs).where(eq(coqs.lotId, lotId));
    return result[0];
  }

  async createCoQ(coq: InsertCoQ): Promise<CoQ> {
    const result = await db.insert(coqs).values(coq).returning();
    return result[0]!;
  }

  // ==================== Routes ====================
  async getRoute(id: number): Promise<Route | undefined> {
    const result = await db.select().from(routes).where(eq(routes.id, id));
    return result[0];
  }

  async listRoutes(filters?: { status?: string }): Promise<Route[]> {
    let query = db.select().from(routes).orderBy(desc(routes.createdAt));
    if (filters?.status) {
      query = query.where(eq(routes.status, filters.status)) as any;
    }
    return query;
  }

  async createRoute(route: InsertRoute): Promise<Route> {
    const result = await db.insert(routes).values(route).returning();
    return result[0]!;
  }

  async updateRoute(id: number, route: Partial<InsertRoute>): Promise<Route | undefined> {
    const result = await db
      .update(routes)
      .set(route)
      .where(eq(routes.id, id))
      .returning();
    return result[0];
  }

  // ==================== Inventory Bins ====================
  async getBin(id: number): Promise<InventoryBin | undefined> {
    const result = await db.select().from(inventoryBins).where(eq(inventoryBins.id, id));
    return result[0];
  }

  async listBins(filters?: { hubId?: string; grade?: string }): Promise<InventoryBin[]> {
    let query = db.select().from(inventoryBins);
    const conditions = [];
    if (filters?.hubId) {
      conditions.push(eq(inventoryBins.hubId, filters.hubId));
    }
    if (filters?.grade) {
      conditions.push(eq(inventoryBins.grade, filters.grade));
    }
    if (conditions.length > 0) {
      query = query.where(and(...conditions)) as any;
    }
    return query;
  }

  async createBin(bin: InsertInventoryBin): Promise<InventoryBin> {
    const result = await db.insert(inventoryBins).values(bin).returning();
    return result[0]!;
  }

  async updateBin(id: number, bin: Partial<InsertInventoryBin>): Promise<InventoryBin | undefined> {
    const result = await db
      .update(inventoryBins)
      .set({ ...bin, lastUpdated: new Date() })
      .where(eq(inventoryBins.id, id))
      .returning();
    return result[0];
  }

  // ==================== Dispatches ====================
  async getDispatch(id: number): Promise<Dispatch | undefined> {
    const result = await db.select().from(dispatches).where(eq(dispatches.id, id));
    return result[0];
  }

  async listDispatches(filters?: { status?: string }): Promise<Dispatch[]> {
    let query = db.select().from(dispatches).orderBy(desc(dispatches.createdAt));
    if (filters?.status) {
      query = query.where(eq(dispatches.status, filters.status)) as any;
    }
    return query;
  }

  async createDispatch(dispatch: InsertDispatch): Promise<Dispatch> {
    const result = await db.insert(dispatches).values(dispatch).returning();
    return result[0]!;
  }

  async updateDispatch(id: number, dispatch: Partial<InsertDispatch>): Promise<Dispatch | undefined> {
    const result = await db
      .update(dispatches)
      .set(dispatch)
      .where(eq(dispatches.id, id))
      .returning();
    return result[0];
  }

  // ==================== Incidents ====================
  async getIncident(id: number): Promise<Incident | undefined> {
    const result = await db.select().from(incidents).where(eq(incidents.id, id));
    return result[0];
  }

  async listIncidents(filters?: { status?: string; severity?: string }): Promise<Incident[]> {
    let query = db.select().from(incidents).orderBy(desc(incidents.reportedAt));
    const conditions = [];
    if (filters?.status) {
      conditions.push(eq(incidents.status, filters.status));
    }
    if (filters?.severity) {
      conditions.push(eq(incidents.severity, filters.severity));
    }
    if (conditions.length > 0) {
      query = query.where(and(...conditions)) as any;
    }
    return query;
  }

  async createIncident(incident: InsertIncident): Promise<Incident> {
    const result = await db.insert(incidents).values(incident).returning();
    return result[0]!;
  }

  async updateIncident(id: number, incident: Partial<InsertIncident>): Promise<Incident | undefined> {
    const result = await db
      .update(incidents)
      .set(incident)
      .where(eq(incidents.id, id))
      .returning();
    return result[0];
  }

  // ==================== Analytics ====================
  async getAnalytics() {
    // Get current month start
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    // Get last 90 days for grade calculations
    const ninetyDaysAgo = new Date();
    ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

    // Calculate monthly volume (sum of lot actual weights this month in MT)
    const monthlyVolumeResult = await db
      .select({ total: sql<number>`COALESCE(SUM(${lots.actualWeight}), 0) / 1000` })
      .from(lots)
      .where(sql`${lots.createdAt} >= ${monthStart}`);
    const monthlyVolume = Number(monthlyVolumeResult[0]?.total || 0);

    // Calculate active suppliers (vendors with lots this month)
    const activeSuppliersResult = await db
      .select({ count: sql<number>`COUNT(DISTINCT ${lots.vendorId})` })
      .from(lots)
      .where(sql`${lots.createdAt} >= ${monthStart}`);
    const activeSuppliers = Number(activeSuppliersResult[0]?.count || 0);

    // Calculate grade distribution for last 90 days
    const gradeCountsResult = await db
      .select({
        grade: grades.grade,
        count: sql<number>`COUNT(*)`
      })
      .from(grades)
      .where(sql`${grades.timestamp} >= ${ninetyDaysAgo}`)
      .groupBy(grades.grade);

    const gradeCounts = gradeCountsResult.reduce((acc, row) => {
      acc[row.grade as 'A' | 'B' | 'C'] = Number(row.count);
      return acc;
    }, { A: 0, B: 0, C: 0 } as Record<'A' | 'B' | 'C', number>);

    const totalGraded = gradeCounts.A + gradeCounts.B + gradeCounts.C;
    const gradeDistribution = totalGraded > 0 ? {
      A: Number(((gradeCounts.A / totalGraded) * 100).toFixed(1)),
      B: Number(((gradeCounts.B / totalGraded) * 100).toFixed(1)),
      C: Number(((gradeCounts.C / totalGraded) * 100).toFixed(1)),
    } : { A: 0, B: 0, C: 0 };

    const avgGradeA = gradeDistribution.A;

    // Calculate logistics cost from route optimization data (this month)
    // Note: Routes store optimization as JSON with fuelEstimate
    const routesThisMonth = await db
      .select({ optimization: routes.optimization })
      .from(routes)
      .where(sql`${routes.date} >= ${monthStart}`);
    
    let totalRouteCost = 0;
    routesThisMonth.forEach((route) => {
      const opt = route.optimization as any;
      if (opt?.fuelEstimate) {
        totalRouteCost += Number(opt.fuelEstimate) * 100; // Convert liters to cost at ₹100/liter
      }
    });
    
    const logisticsCost = monthlyVolume > 0 ? Math.round(totalRouteCost / monthlyVolume) : 0;

    return {
      monthlyVolume,
      avgGradeA,
      activeSuppliers,
      logisticsCost,
      gradeDistribution,
    };
  }

  async getHubStats() {
    // Get today's start
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    // Gate-in today (lots with status "Gate In" updated today)
    const gateInTodayResult = await db
      .select({ count: sql<number>`COUNT(*)` })
      .from(lots)
      .where(and(
        eq(lots.status, 'Gate In'),
        sql`${lots.updatedAt} >= ${todayStart}`
      ));
    const gateInToday = Number(gateInTodayResult[0]?.count || 0);

    // QA pending (lots with status "QA In Progress")
    const qaPendingResult = await db
      .select({ count: sql<number>`COUNT(*)` })
      .from(lots)
      .where(eq(lots.status, 'QA In Progress'));
    const qaPending = Number(qaPendingResult[0]?.count || 0);

    // Inventory count (total number of bins with quantity > 0)
    const inventoryCountResult = await db
      .select({ count: sql<number>`COUNT(*)` })
      .from(inventoryBins)
      .where(sql`${inventoryBins.quantity} > 0`);
    const inventoryCount = Number(inventoryCountResult[0]?.count || 0);

    // Dispatch ready (dispatches with status "Pending")
    const dispatchReadyResult = await db
      .select({ count: sql<number>`COUNT(*)` })
      .from(dispatches)
      .where(eq(dispatches.status, 'Pending'));
    const dispatchReady = Number(dispatchReadyResult[0]?.count || 0);

    return {
      gateInToday,
      qaPending,
      inventoryCount,
      dispatchReady,
    };
  }

  async getControlStats() {
    // Total vendors (active vendors)
    const totalVendorsResult = await db
      .select({ count: sql<number>`COUNT(*)` })
      .from(vendors)
      .where(eq(vendors.status, 'ACTIVE'));
    const totalVendors = Number(totalVendorsResult[0]?.count || 0);

    // Total lots
    const totalLotsResult = await db
      .select({ count: sql<number>`COUNT(*)` })
      .from(lots);
    const totalLots = Number(totalLotsResult[0]?.count || 0);

    // Active routes (routes with status "In Progress")
    const activeRoutesResult = await db
      .select({ count: sql<number>`COUNT(*)` })
      .from(routes)
      .where(eq(routes.status, 'In Progress'));
    const activeRoutes = Number(activeRoutesResult[0]?.count || 0);

    // Grade A percent (last 90 days)
    const ninetyDaysAgo = new Date();
    ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

    const gradeCountsResult = await db
      .select({
        grade: grades.grade,
        count: sql<number>`COUNT(*)`
      })
      .from(grades)
      .where(sql`${grades.timestamp} >= ${ninetyDaysAgo}`)
      .groupBy(grades.grade);

    const gradeCounts = gradeCountsResult.reduce((acc, row) => {
      acc[row.grade as 'A' | 'B' | 'C'] = Number(row.count);
      return acc;
    }, { A: 0, B: 0, C: 0 } as Record<'A' | 'B' | 'C', number>);

    const totalGraded = gradeCounts.A + gradeCounts.B + gradeCounts.C;
    const gradeAPercent = totalGraded > 0 ? Number(((gradeCounts.A / totalGraded) * 100).toFixed(1)) : 0;

    return {
      totalVendors,
      totalLots,
      activeRoutes,
      gradeAPercent,
    };
  }

  // ==================== Metal Prices ====================
  async getMetalPrices(category?: string): Promise<MetalPrice[]> {
    let query = db.select().from(metalPrices).orderBy(desc(metalPrices.lastUpdated));
    
    if (category) {
      query = query.where(eq(metalPrices.category, category)) as any;
    }
    
    return await query;
  }

  async getMetalPriceById(id: number): Promise<MetalPrice | undefined> {
    const result = await db.select().from(metalPrices).where(eq(metalPrices.id, id));
    return result[0];
  }

  async createMetalPrice(price: InsertMetalPrice): Promise<MetalPrice> {
    const result = await db.insert(metalPrices).values(price).returning();
    return result[0]!;
  }

  async updateMetalPrice(id: number, price: Partial<InsertMetalPrice>): Promise<MetalPrice | undefined> {
    const result = await db
      .update(metalPrices)
      .set({ ...price, lastUpdated: new Date() })
      .where(eq(metalPrices.id, id))
      .returning();
    return result[0];
  }

  // ==================== Scrap Yards ====================
  async getScrapYards(region?: string, type?: string): Promise<ScrapYard[]> {
    let conditions = [];
    
    if (region) {
      conditions.push(eq(scrapYards.region, region));
    }
    if (type) {
      conditions.push(eq(scrapYards.type, type));
    }
    
    let query = db.select().from(scrapYards).orderBy(scrapYards.name);
    
    if (conditions.length > 0) {
      query = query.where(and(...conditions)) as any;
    }
    
    return await query;
  }

  async getScrapYardById(id: number): Promise<ScrapYard | undefined> {
    const result = await db.select().from(scrapYards).where(eq(scrapYards.id, id));
    return result[0];
  }

  async getNearbyScrapYards(lat: number, lng: number, maxDistance: number): Promise<ScrapYard[]> {
    // Using Haversine formula to calculate distance
    // This is a simple implementation - for production, consider using PostGIS
    const allYards = await db.select().from(scrapYards);
    
    const yardsWithDistance = allYards.map((yard) => {
      const coords = yard.coordinates as { lat: number; lng: number };
      const distance = this.calculateDistance(lat, lng, coords.lat, coords.lng);
      return {
        ...yard,
        calculatedDistance: distance,
      };
    });

    // Filter by max distance and sort by distance
    return yardsWithDistance
      .filter((yard) => yard.calculatedDistance <= maxDistance)
      .sort((a, b) => a.calculatedDistance - b.calculatedDistance);
  }

  async createScrapYard(yard: InsertScrapYard): Promise<ScrapYard> {
    const result = await db.insert(scrapYards).values(yard).returning();
    return result[0]!;
  }

  // Helper method for Haversine distance calculation
  private calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371; // Radius of the Earth in kilometers
    const dLat = this.toRadians(lat2 - lat1);
    const dLon = this.toRadians(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(lat1)) *
        Math.cos(this.toRadians(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }
}

export const storage = new DbStorage();
