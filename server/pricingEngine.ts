import { db } from "./db";
import { lots, contracts, grades, routes } from "@shared/schema";
import { eq, and } from "drizzle-orm";

// Price index sources for market-linked pricing
export type IndexSource = "ARGUS" | "PLATTS" | "CUSTOM" | "FIXED";

// Current market indices (in reality, these would be fetched from external APIs)
const MARKET_INDICES: Record<Exclude<IndexSource, "FIXED">, number> = {
  ARGUS: 24500, // INR per tonne for HMS 1&2 80:20
  PLATTS: 24200, // INR per tonne
  CUSTOM: 25000, // Custom index
};

// Freight cost calculation parameters
const FREIGHT_PARAMS = {
  baseRate: 3.5, // INR per km per tonne
  fuelSurcharge: 0.15, // 15% fuel surcharge
  minCharge: 500, // Minimum freight charge in INR
  distanceBands: [
    { max: 50, rate: 3.5 },
    { max: 150, rate: 3.2 },
    { max: 300, rate: 2.8 },
    { max: Infinity, rate: 2.5 },
  ],
};

interface PriceEstimate {
  baseRate: number; // INR per tonne from index
  gradeBonus: number; // Premium/discount based on grade
  freightCharge: number; // Transport cost
  volumeBonus?: number; // Optional volume-based bonus
  penalties?: number; // Any applicable penalties
  netRate: number; // Base rate + grade bonus
  totalEstimate: number; // Final price estimate for the lot
  breakdown: {
    indexSource: IndexSource;
    indexBasePrice: number;
    gradePremiumPercent: number;
    freightPerKm: number;
    distance: number;
    weight: number;
  };
}

/**
 * Calculate freight charge based on distance and weight
 */
export function calculateFreight(
  distanceKm: number,
  weightTonnes: number
): number {
  // Find applicable rate based on distance band
  let ratePerKmPerTonne = FREIGHT_PARAMS.baseRate;
  for (const band of FREIGHT_PARAMS.distanceBands) {
    if (distanceKm <= band.max) {
      ratePerKmPerTonne = band.rate;
      break;
    }
  }

  // Calculate base freight
  let freight = distanceKm * weightTonnes * ratePerKmPerTonne;

  // Apply fuel surcharge
  freight *= 1 + FREIGHT_PARAMS.fuelSurcharge;

  // Ensure minimum charge
  return Math.max(freight, FREIGHT_PARAMS.minCharge);
}

/**
 * Get current index price from market source
 */
export function getIndexPrice(source: IndexSource, fixedPrice?: number): number {
  if (source === "FIXED") {
    if (!fixedPrice || fixedPrice <= 0) {
      throw new Error("FIXED source requires a valid fixed price in contract");
    }
    return fixedPrice;
  }
  
  const price = MARKET_INDICES[source as Exclude<IndexSource, "FIXED">];
  if (!price) {
    throw new Error(`Unknown index source: ${source}`);
  }
  return price;
}

/**
 * Calculate grade premium/discount percentage
 */
export function getGradePremium(
  grade: string,
  gradeBands: any
): { percent: number; absolute: number; baseRate: number } {
  const bands = gradeBands || {};

  switch (grade) {
    case "A":
      return {
        percent: bands.gradeA?.premium || 10,
        absolute: 0,
        baseRate: 0,
      };
    case "B":
      return {
        percent: bands.gradeB?.premium || 0,
        absolute: 0,
        baseRate: 0,
      };
    case "C":
      return {
        percent: bands.gradeC?.premium || -15,
        absolute: 0,
        baseRate: 0,
      };
    case "REJECTED":
      return {
        percent: -100,
        absolute: 0,
        baseRate: 0,
      };
    default:
      return { percent: 0, absolute: 0, baseRate: 0 };
  }
}

/**
 * Calculate auto-pricing for a lot
 * 
 * @throws Error for validation failures (missing weight, invalid contract config, etc.)
 * @returns PriceEstimate or null if lot not found or has no contract
 */
export async function calculateLotPricing(
  lotId: number
): Promise<PriceEstimate | null> {
  // Fetch lot with contract, grade, and route information
  const lot = await db.query.lots.findFirst({
    where: eq(lots.id, lotId),
    with: {
      contract: true,
      grade: true,
    },
  });

  if (!lot) {
    console.error(`[Pricing] Lot ${lotId} not found`);
    return null;
  }

  // If no contract, cannot calculate pricing
  if (!lot.contract) {
    console.warn(`[Pricing] Lot ${lotId} has no contract`);
    return null;
  }

  // Get weight (use actual if available, otherwise estimated)
  const weightStr = lot.actualWeight || lot.estimatedWeight;
  if (!weightStr) {
    throw new Error(`Lot ${lotId} has no weight data (actual or estimated)`);
  }
  
  const weightKg = parseFloat(weightStr);
  if (isNaN(weightKg) || weightKg <= 0) {
    throw new Error(`Lot ${lotId} has invalid weight: ${weightStr}`);
  }
  const weightTonnes = weightKg / 1000;

  // Get index-linked base price
  const indexLink = lot.contract.indexLink as any;
  if (!indexLink || !indexLink.source) {
    throw new Error(`Contract ${lot.contract.id} has invalid indexLink configuration`);
  }
  
  const indexSource = indexLink.source as IndexSource;
  const fixedPrice = indexLink.fixedPrice || indexLink.basePrice || indexLink.price;
  const basePrice = getIndexPrice(indexSource, fixedPrice);

  // Apply adjustment formula if specified
  let adjustedBasePrice = basePrice;
  if (indexLink?.adjustmentFormula) {
    const adjustment = parseFloat(indexLink.adjustmentFormula) || 0;
    adjustedBasePrice = basePrice * (1 + adjustment / 100);
  }

  // Get grade (if graded, otherwise assume estimate)
  const grade = lot.grade?.grade || "B"; // Default to Grade B if not graded

  // Calculate grade premium/discount
  const gradePremium = getGradePremium(grade, lot.contract.gradeBands);
  const gradeBonusAmount = (adjustedBasePrice * gradePremium.percent) / 100;
  const netRate = adjustedBasePrice + gradeBonusAmount;

  // Calculate freight charge
  let freightCharge = 0;
  let distance = 0;
  let freightPerKm = 0;

  if (lot.routeId) {
    // Fetch route to get distance
    const route = await db.query.routes.findFirst({
      where: eq(routes.id, lot.routeId),
    });

    if (route && route.optimization) {
      const optimization = route.optimization as any;
      distance = parseFloat(optimization.totalDistance || "0");
      freightCharge = calculateFreight(distance, weightTonnes);
      freightPerKm = distance > 0 ? freightCharge / distance : 0;
    }
  }

  // Calculate total estimate
  const totalEstimate = netRate * weightTonnes + freightCharge;

  return {
    baseRate: adjustedBasePrice,
    gradeBonus: gradeBonusAmount,
    freightCharge,
    netRate,
    totalEstimate,
    breakdown: {
      indexSource: indexSource as IndexSource,
      indexBasePrice: basePrice,
      gradePremiumPercent: gradePremium.percent,
      freightPerKm,
      distance,
      weight: weightTonnes,
    },
  };
}

/**
 * Update lot with calculated price estimate
 */
export async function updateLotPricing(lotId: number): Promise<PriceEstimate | null> {
  const priceEstimate = await calculateLotPricing(lotId);

  if (!priceEstimate) {
    return null;
  }

  // Update lot with price estimate
  await db
    .update(lots)
    .set({
      priceEstimate: priceEstimate as any,
      updatedAt: new Date(),
    })
    .where(eq(lots.id, lotId));

  console.log(`[Pricing] Updated lot ${lotId} with price estimate:`, priceEstimate);
  return priceEstimate;
}

/**
 * Bulk recalculate pricing for all lots
 */
export async function recalculateAllLotPricing(): Promise<number> {
  try {
    // Get all lots with contracts
    const allLots = await db.query.lots.findMany({
      where: and(eq(lots.status, "GRADED")),
    });

    let updatedCount = 0;

    for (const lot of allLots) {
      if (lot.contractId) {
        const priceEstimate = await updateLotPricing(lot.id);
        if (priceEstimate) {
          updatedCount++;
        }
      }
    }

    console.log(`[Pricing] Recalculated pricing for ${updatedCount} lots`);
    return updatedCount;
  } catch (error) {
    console.error("[Pricing] Error recalculating all lot pricing:", error);
    throw error;
  }
}

/**
 * Get current market indices
 */
export function getCurrentIndices(): Record<Exclude<IndexSource, "FIXED">, number> {
  return { ...MARKET_INDICES };
}

/**
 * Update market index (in real system, this would fetch from external API)
 */
export function updateMarketIndex(source: Exclude<IndexSource, "FIXED">, price: number): void {
  MARKET_INDICES[source] = price;
  console.log(`[Pricing] Updated ${source} index to ${price} INR/tonne`);
}
