import { db } from "./db";
import { vendors } from "@shared/schema";
import { eq } from "drizzle-orm";

/**
 * Training & SOP Tracking Module for FerroHaat 2.0
 * 
 * Tracks vendor completion of required training modules including:
 * - Safety protocols
 * - Pre-processing procedures (depollution, segregation, sizing)
 * - Quality standards
 * - Compliance requirements
 */

// Training module definitions
export type TrainingModuleType = 
  | "SAFETY_BASICS"
  | "FIRE_SAFETY"
  | "PPE_USAGE"
  | "CHEMICAL_HANDLING"
  | "DEPOLLUTION_SOP"
  | "SEGREGATION_SOP"
  | "SIZING_SOP"
  | "QUALITY_STANDARDS"
  | "GRADING_CRITERIA"
  | "COMPLIANCE_GST"
  | "COMPLIANCE_ENVIRONMENTAL";

export interface TrainingModule {
  id: TrainingModuleType;
  name: string;
  category: "SAFETY" | "PREPROCESSING" | "QUALITY" | "COMPLIANCE";
  description: string;
  durationMinutes: number;
  mandatory: boolean;
  renewalPeriodDays: number | null; // null = no renewal required
  prerequisites: TrainingModuleType[];
}

export interface TrainingRecord {
  moduleId: TrainingModuleType;
  completedAt: string; // ISO timestamp
  expiresAt: string | null; // ISO timestamp
  certificateUrl?: string; // Optional certificate in object storage
  score?: number; // Optional test score (0-100)
  completedBy: string; // userId
}

export interface VendorTrainingStatus {
  vendorId: number;
  trainingRecords: TrainingRecord[];
  overallCompletionPercent: number;
  mandatoryCompletionPercent: number;
  expiredModules: TrainingModuleType[];
  missingMandatoryModules: TrainingModuleType[];
  upForRenewal: TrainingModuleType[]; // Expiring within 30 days
}

// Define all available training modules
export const TRAINING_MODULES: Record<TrainingModuleType, TrainingModule> = {
  SAFETY_BASICS: {
    id: "SAFETY_BASICS",
    name: "Basic Safety Protocols",
    category: "SAFETY",
    description: "Fundamental safety procedures for scrap metal handling",
    durationMinutes: 30,
    mandatory: true,
    renewalPeriodDays: 365,
    prerequisites: [],
  },
  FIRE_SAFETY: {
    id: "FIRE_SAFETY",
    name: "Fire Safety & Emergency Response",
    category: "SAFETY",
    description: "Fire prevention and emergency evacuation procedures",
    durationMinutes: 45,
    mandatory: true,
    renewalPeriodDays: 365,
    prerequisites: ["SAFETY_BASICS"],
  },
  PPE_USAGE: {
    id: "PPE_USAGE",
    name: "Personal Protective Equipment",
    category: "SAFETY",
    description: "Proper selection and use of PPE (gloves, helmets, boots, goggles)",
    durationMinutes: 20,
    mandatory: true,
    renewalPeriodDays: 180,
    prerequisites: ["SAFETY_BASICS"],
  },
  CHEMICAL_HANDLING: {
    id: "CHEMICAL_HANDLING",
    name: "Hazardous Chemical Handling",
    category: "SAFETY",
    description: "Safe handling of oils, paints, and other contaminants",
    durationMinutes: 40,
    mandatory: true,
    renewalPeriodDays: 180,
    prerequisites: ["SAFETY_BASICS"],
  },
  DEPOLLUTION_SOP: {
    id: "DEPOLLUTION_SOP",
    name: "Depollution Standard Operating Procedures",
    category: "PREPROCESSING",
    description: "Removal of fluids, batteries, and hazardous materials",
    durationMinutes: 60,
    mandatory: true,
    renewalPeriodDays: null,
    prerequisites: ["SAFETY_BASICS", "CHEMICAL_HANDLING"],
  },
  SEGREGATION_SOP: {
    id: "SEGREGATION_SOP",
    name: "Material Segregation Procedures",
    category: "PREPROCESSING",
    description: "Separation of ferrous/non-ferrous metals and contaminants",
    durationMinutes: 45,
    mandatory: true,
    renewalPeriodDays: null,
    prerequisites: ["SAFETY_BASICS"],
  },
  SIZING_SOP: {
    id: "SIZING_SOP",
    name: "Material Sizing Standards",
    category: "PREPROCESSING",
    description: "Cutting and preparation to meet size specifications",
    durationMinutes: 30,
    mandatory: true,
    renewalPeriodDays: null,
    prerequisites: ["SAFETY_BASICS"],
  },
  QUALITY_STANDARDS: {
    id: "QUALITY_STANDARDS",
    name: "Quality Requirements Overview",
    category: "QUALITY",
    description: "Understanding Tata Steel quality standards for scrap metal",
    durationMinutes: 40,
    mandatory: true,
    renewalPeriodDays: null,
    prerequisites: [],
  },
  GRADING_CRITERIA: {
    id: "GRADING_CRITERIA",
    name: "Grade A/B/C Criteria",
    category: "QUALITY",
    description: "Understanding chemistry and quality thresholds for each grade",
    durationMinutes: 50,
    mandatory: false,
    renewalPeriodDays: null,
    prerequisites: ["QUALITY_STANDARDS"],
  },
  COMPLIANCE_GST: {
    id: "COMPLIANCE_GST",
    name: "GST & Tax Compliance",
    category: "COMPLIANCE",
    description: "GST registration, invoicing, and tax requirements",
    durationMinutes: 35,
    mandatory: true,
    renewalPeriodDays: 365,
    prerequisites: [],
  },
  COMPLIANCE_ENVIRONMENTAL: {
    id: "COMPLIANCE_ENVIRONMENTAL",
    name: "Environmental Compliance",
    category: "COMPLIANCE",
    description: "Pollution control, waste disposal, and environmental regulations",
    durationMinutes: 45,
    mandatory: true,
    renewalPeriodDays: 365,
    prerequisites: [],
  },
};

/**
 * Get all training modules
 */
export function getAllModules(): TrainingModule[] {
  return Object.values(TRAINING_MODULES);
}

/**
 * Get mandatory modules only
 */
export function getMandatoryModules(): TrainingModule[] {
  return Object.values(TRAINING_MODULES).filter(m => m.mandatory);
}

/**
 * Get vendor's training status with analysis
 */
export async function getVendorTrainingStatus(
  vendorId: number
): Promise<VendorTrainingStatus> {
  // Fetch vendor
  const vendor = await db.query.vendors.findFirst({
    where: eq(vendors.id, vendorId),
  });

  if (!vendor) {
    throw new Error(`Vendor ${vendorId} not found`);
  }

  const trainingRecords = (vendor.trainingStatus as TrainingRecord[]) || [];
  const now = new Date();
  
  // Analyze training status
  const completedModuleIds = trainingRecords.map(r => r.moduleId);
  const allModules = getAllModules();
  const mandatoryModules = getMandatoryModules();

  // Find expired modules
  const expiredModules: TrainingModuleType[] = trainingRecords
    .filter(r => r.expiresAt && new Date(r.expiresAt) < now)
    .map(r => r.moduleId);

  // Find modules expiring within 30 days
  const thirtyDaysFromNow = new Date();
  thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);
  
  const upForRenewal: TrainingModuleType[] = trainingRecords
    .filter(r => {
      if (!r.expiresAt) return false;
      const expiryDate = new Date(r.expiresAt);
      return expiryDate > now && expiryDate <= thirtyDaysFromNow;
    })
    .map(r => r.moduleId);

  // Find missing mandatory modules
  const completedValidModules = completedModuleIds.filter(
    id => !expiredModules.includes(id)
  );
  const missingMandatoryModules = mandatoryModules
    .filter(m => !completedValidModules.includes(m.id))
    .map(m => m.id);

  // Calculate completion percentages
  const overallCompletionPercent = Math.round(
    (completedValidModules.length / allModules.length) * 100
  );
  
  const completedMandatoryCount = mandatoryModules.filter(m =>
    completedValidModules.includes(m.id)
  ).length;
  const mandatoryCompletionPercent = Math.round(
    (completedMandatoryCount / mandatoryModules.length) * 100
  );

  return {
    vendorId,
    trainingRecords,
    overallCompletionPercent,
    mandatoryCompletionPercent,
    expiredModules,
    missingMandatoryModules,
    upForRenewal,
  };
}

/**
 * Record training completion for a vendor
 */
export async function recordTrainingCompletion(
  vendorId: number,
  moduleId: TrainingModuleType,
  completedBy: string,
  score?: number,
  certificateUrl?: string
): Promise<VendorTrainingStatus> {
  // Fetch vendor
  const vendor = await db.query.vendors.findFirst({
    where: eq(vendors.id, vendorId),
  });

  if (!vendor) {
    throw new Error(`Vendor ${vendorId} not found`);
  }

  // Get module definition
  const module = TRAINING_MODULES[moduleId];
  if (!module) {
    throw new Error(`Unknown training module: ${moduleId}`);
  }

  // Check prerequisites
  const existingRecords = (vendor.trainingStatus as TrainingRecord[]) || [];
  const completedModuleIds = existingRecords.map(r => r.moduleId);
  
  for (const prereqId of module.prerequisites) {
    if (!completedModuleIds.includes(prereqId)) {
      throw new Error(
        `Cannot complete ${moduleId} - prerequisite ${prereqId} not completed`
      );
    }
  }

  // Calculate expiry date if applicable
  const completedAt = new Date();
  let expiresAt: string | null = null;
  
  if (module.renewalPeriodDays) {
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + module.renewalPeriodDays);
    expiresAt = expiryDate.toISOString();
  }

  // Create new training record
  const newRecord: TrainingRecord = {
    moduleId,
    completedAt: completedAt.toISOString(),
    expiresAt,
    completedBy,
    score,
    certificateUrl,
  };

  // Remove old record for same module if exists (renewal)
  const updatedRecords = existingRecords.filter(r => r.moduleId !== moduleId);
  updatedRecords.push(newRecord);

  // Update vendor
  await db
    .update(vendors)
    .set({
      trainingStatus: updatedRecords as any,
      updatedAt: new Date(),
    })
    .where(eq(vendors.id, vendorId));

  console.log(`[Training] Recorded completion of ${moduleId} for vendor ${vendorId}`);

  // Return updated status
  return getVendorTrainingStatus(vendorId);
}

/**
 * Get completion status for all vendors (for Control Tower dashboard)
 */
export async function getAllVendorsTrainingStatus(): Promise<{
  totalVendors: number;
  fullyCompliantVendors: number;
  complianceRate: number;
  vendorSummaries: Array<{
    vendorId: number;
    businessName: string;
    mandatoryCompletionPercent: number;
    missingMandatoryCount: number;
    expiredCount: number;
  }>;
}> {
  const allVendors = await db.query.vendors.findMany();
  
  const vendorSummaries = [];
  let fullyCompliantVendors = 0;

  for (const vendor of allVendors) {
    const status = await getVendorTrainingStatus(vendor.id);
    
    if (status.mandatoryCompletionPercent === 100 && status.expiredModules.length === 0) {
      fullyCompliantVendors++;
    }

    vendorSummaries.push({
      vendorId: vendor.id,
      businessName: vendor.businessName,
      mandatoryCompletionPercent: status.mandatoryCompletionPercent,
      missingMandatoryCount: status.missingMandatoryModules.length,
      expiredCount: status.expiredModules.length,
    });
  }

  const complianceRate = allVendors.length > 0
    ? Math.round((fullyCompliantVendors / allVendors.length) * 100)
    : 0;

  return {
    totalVendors: allVendors.length,
    fullyCompliantVendors,
    complianceRate,
    vendorSummaries,
  };
}
