import { db } from "./db";
import { vendors, lots, grades, incidents, invoices } from "@shared/schema";
import { eq, and, sql, gte } from "drizzle-orm";

/**
 * Reliability Scoring Algorithm for FerroHaat 2.0
 * 
 * Calculates vendor performance metrics:
 * - Grade A Percentage: % of lots achieving Grade A (last 90 days)
 * - On-Time Delivery: % of lots picked up within requested time window
 * - Dispute Rate: % of invoices with disputes
 * - Safety Score: Deduction based on incident count
 * 
 * Overall Reliability Score:
 * Score = (40% * gradeAScore) + (30% * onTimeScore) + (20% * disputeScore) + (10% * safetyScore)
 */

interface VendorMetrics {
  gradeAPercent: number;
  onTimeDeliveryPercent: number;
  disputeRate: number;
  safetyIncidentCount: number;
  reliabilityScore: number;
  tier: 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM';
}

/**
 * Calculate Grade A percentage for a vendor (last 90 days)
 */
async function calculateGradeAPercent(vendorId: number): Promise<number> {
  const ninetyDaysAgo = new Date();
  ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

  // Get all graded lots for this vendor in the last 90 days
  const vendorGrades = await db
    .select({
      grade: grades.grade,
      count: sql<number>`COUNT(*)`,
    })
    .from(grades)
    .innerJoin(lots, eq(lots.id, grades.lotId))
    .where(
      and(
        eq(lots.vendorId, vendorId),
        gte(grades.timestamp, ninetyDaysAgo)
      )
    )
    .groupBy(grades.grade);

  const gradeCounts = vendorGrades.reduce((acc, row) => {
    acc[row.grade as 'A' | 'B' | 'C'] = Number(row.count);
    return acc;
  }, { A: 0, B: 0, C: 0 } as Record<'A' | 'B' | 'C', number>);

  const totalGraded = gradeCounts.A + gradeCounts.B + gradeCounts.C;
  
  return totalGraded > 0 ? Number(((gradeCounts.A / totalGraded) * 100).toFixed(2)) : 0;
}

/**
 * Calculate on-time delivery percentage (last 90 days)
 * Considers lots with pickup slots that were fulfilled within the requested time window
 */
async function calculateOnTimeDelivery(vendorId: number): Promise<number> {
  const ninetyDaysAgo = new Date();
  ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

  // Get all lots with pickup slots for this vendor
  const vendorLots = await db
    .select({
      pickupSlot: lots.pickupSlot,
      createdAt: lots.createdAt,
    })
    .from(lots)
    .where(
      and(
        eq(lots.vendorId, vendorId),
        gte(lots.createdAt, ninetyDaysAgo),
        sql`${lots.pickupSlot} IS NOT NULL`
      )
    );

  if (vendorLots.length === 0) {
    return 100; // No data yet, default to 100%
  }

  let onTimeCount = 0;
  
  for (const lot of vendorLots) {
    const pickup = lot.pickupSlot as any;
    
    // If there's an actual pickup time and requested date
    if (pickup?.actualPickupTime && pickup?.requestedDate) {
      const requested = new Date(pickup.requestedDate);
      const actual = new Date(pickup.actualPickupTime);
      
      // Consider on-time if picked up on the same day or within 24 hours of requested
      const diffHours = Math.abs(actual.getTime() - requested.getTime()) / (1000 * 60 * 60);
      
      if (diffHours <= 24) {
        onTimeCount++;
      }
    } else if (pickup?.requestedDate && !pickup?.actualPickupTime) {
      // If not picked up yet but requested date is in the future, don't count as late
      const requested = new Date(pickup.requestedDate);
      if (requested > new Date()) {
        onTimeCount++;
      }
    }
  }

  return Number(((onTimeCount / vendorLots.length) * 100).toFixed(2));
}

/**
 * Calculate dispute rate from invoices (last 90 days)
 */
async function calculateDisputeRate(vendorId: number): Promise<number> {
  const ninetyDaysAgo = new Date();
  ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

  // Count total invoices
  const totalInvoicesResult = await db
    .select({ count: sql<number>`COUNT(*)` })
    .from(invoices)
    .where(
      and(
        eq(invoices.vendorId, vendorId),
        gte(invoices.createdAt, ninetyDaysAgo)
      )
    );

  const totalInvoices = Number(totalInvoicesResult[0]?.count || 0);

  if (totalInvoices === 0) {
    return 0; // No invoices, no disputes
  }

  // Count invoices with disputes (assuming disputed invoices have a dispute field or status)
  // For now, we'll use incidents related to payments as a proxy for disputes
  const disputeIncidentsResult = await db
    .select({ count: sql<number>`COUNT(DISTINCT ${incidents.id})` })
    .from(incidents)
    .where(
      and(
        eq(incidents.vendorId, vendorId),
        gte(incidents.reportedAt, ninetyDaysAgo),
        sql`${incidents.type} = 'PAYMENT_DISPUTE'`
      )
    );

  const disputeCount = Number(disputeIncidentsResult[0]?.count || 0);

  return Number(((disputeCount / totalInvoices) * 100).toFixed(2));
}

/**
 * Get safety incident count (last 90 days)
 */
async function getSafetyIncidentCount(vendorId: number): Promise<number> {
  const ninetyDaysAgo = new Date();
  ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

  const result = await db
    .select({ count: sql<number>`COUNT(*)` })
    .from(incidents)
    .where(
      and(
        eq(incidents.vendorId, vendorId),
        gte(incidents.reportedAt, ninetyDaysAgo),
        sql`${incidents.type} = 'SAFETY'`
      )
    );

  return Number(result[0]?.count || 0);
}

/**
 * Calculate overall reliability score based on component metrics
 */
function calculateReliabilityScore(
  gradeAPercent: number,
  onTimeDeliveryPercent: number,
  disputeRate: number,
  safetyIncidentCount: number
): number {
  // Component scores (0-100 scale)
  const gradeScore = gradeAPercent; // Already 0-100
  const onTimeScore = onTimeDeliveryPercent; // Already 0-100
  const disputeScore = 100 - disputeRate; // Invert: lower dispute rate = higher score
  
  // Safety score: Start at 100, deduct 10 points per incident (max 5 incidents = 0)
  const safetyScore = Math.max(0, 100 - (safetyIncidentCount * 10));

  // Weighted average: Grade 40%, On-time 30%, Disputes 20%, Safety 10%
  const reliabilityScore = 
    (gradeScore * 0.4) +
    (onTimeScore * 0.3) +
    (disputeScore * 0.2) +
    (safetyScore * 0.1);

  return Number(reliabilityScore.toFixed(2));
}

/**
 * Determine vendor tier based on reliability score and Grade A percentage
 */
function calculateTier(reliabilityScore: number, gradeAPercent: number): 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM' {
  // Platinum: 90+ reliability, 80%+ Grade A
  if (reliabilityScore >= 90 && gradeAPercent >= 80) {
    return 'PLATINUM';
  }
  
  // Gold: 80+ reliability, 60%+ Grade A
  if (reliabilityScore >= 80 && gradeAPercent >= 60) {
    return 'GOLD';
  }
  
  // Silver: 70+ reliability, 40%+ Grade A
  if (reliabilityScore >= 70 && gradeAPercent >= 40) {
    return 'SILVER';
  }
  
  // Bronze: Everyone else
  return 'BRONZE';
}

/**
 * Calculate all metrics for a vendor and return them
 */
export async function calculateVendorMetrics(vendorId: number): Promise<VendorMetrics> {
  const [gradeAPercent, onTimeDeliveryPercent, disputeRate, safetyIncidentCount] = await Promise.all([
    calculateGradeAPercent(vendorId),
    calculateOnTimeDelivery(vendorId),
    calculateDisputeRate(vendorId),
    getSafetyIncidentCount(vendorId),
  ]);

  const reliabilityScore = calculateReliabilityScore(
    gradeAPercent,
    onTimeDeliveryPercent,
    disputeRate,
    safetyIncidentCount
  );

  const tier = calculateTier(reliabilityScore, gradeAPercent);

  return {
    gradeAPercent,
    onTimeDeliveryPercent,
    disputeRate,
    safetyIncidentCount,
    reliabilityScore,
    tier,
  };
}

/**
 * Update vendor's reliability metrics in the database
 */
export async function updateVendorReliability(vendorId: number): Promise<VendorMetrics> {
  const metrics = await calculateVendorMetrics(vendorId);

  await db
    .update(vendors)
    .set({
      reliabilityScore: metrics.reliabilityScore.toString(),
      gradeAPercent: metrics.gradeAPercent.toString(),
      onTimeDeliveryPercent: metrics.onTimeDeliveryPercent.toString(),
      safetyIncidentCount: metrics.safetyIncidentCount,
      tier: metrics.tier,
      updatedAt: new Date(),
    })
    .where(eq(vendors.id, vendorId));

  return metrics;
}

/**
 * Recalculate reliability scores for all vendors
 */
export async function recalculateAllVendorScores(): Promise<number> {
  const allVendors = await db.select({ id: vendors.id }).from(vendors);
  
  let updatedCount = 0;
  for (const vendor of allVendors) {
    await updateVendorReliability(vendor.id);
    updatedCount++;
  }

  return updatedCount;
}
