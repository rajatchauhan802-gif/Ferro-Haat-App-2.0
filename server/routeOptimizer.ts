import type { Vendor, Lot } from "@shared/schema";

export interface Location {
  lat: number;
  lng: number;
  address: string;
}

export interface RouteStop {
  type: 'HUB' | 'PICKUP';
  location: Location;
  lotId?: number;
  vendorId?: number;
  estimatedWeight?: number;
  timeWindow?: {
    earliest: string;
    latest: string;
  };
}

export interface VehicleConstraints {
  maxCapacityKg: number;
  avgSpeedKmh: number;
  fuelEfficiencyKmPerLiter: number;
  costPerKm: number;
}

export interface OptimizedRoute {
  stops: RouteStop[];
  optimization: {
    totalDistance: number; // km
    estimatedDuration: number; // hours
    emptyRunKm: number;
    fuelEstimate: number; // liters
    carbonEmission: number; // kg CO2
    backhauls: Array<{
      lotId: number;
      savingsKm: number;
    }>;
    totalCost: number; // INR
    costPerTonne: number; // INR
  };
  unassignedStops: RouteStop[]; // Stops that couldn't fit due to capacity
  requiresMultipleTrips: boolean;
  totalWeightMt: number;
}

// Haversine formula to calculate distance between two lat/lng points in km
function calculateDistance(loc1: Location, loc2: Location): number {
  const R = 6371; // Earth's radius in km
  const dLat = toRadians(loc2.lat - loc1.lat);
  const dLng = toRadians(loc2.lng - loc1.lng);
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(loc1.lat)) * Math.cos(toRadians(loc2.lat)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

/**
 * Nearest Neighbor algorithm for route optimization
 * Starts from hub, picks nearest unvisited stop, returns to hub
 */
export function optimizeRoute(
  hubLocation: Location,
  pickupStops: RouteStop[],
  vehicle: VehicleConstraints
): OptimizedRoute {
  if (pickupStops.length === 0) {
    return {
      stops: [],
      optimization: {
        totalDistance: 0,
        estimatedDuration: 0,
        emptyRunKm: 0,
        fuelEstimate: 0,
        carbonEmission: 0,
        backhauls: [],
        totalCost: 0,
        costPerTonne: 0,
      },
      unassignedStops: [],
      requiresMultipleTrips: false,
      totalWeightMt: 0,
    };
  }

  const optimizedStops: RouteStop[] = [];
  const unvisited = [...pickupStops];
  const unassignedStops: RouteStop[] = [];
  let currentLocation = hubLocation;
  let totalDistance = 0;
  let totalWeight = 0;

  // Start from hub
  optimizedStops.push({
    type: 'HUB',
    location: hubLocation,
  });

  // Nearest neighbor algorithm
  while (unvisited.length > 0) {
    let nearestIndex = -1;
    let minDistance = Infinity;

    // Find nearest unvisited stop that fits capacity
    for (let i = 0; i < unvisited.length; i++) {
      const distance = calculateDistance(currentLocation, unvisited[i].location);
      const stopWeight = unvisited[i].estimatedWeight || 0;
      
      // Check capacity constraint
      if (totalWeight + stopWeight > vehicle.maxCapacityKg) {
        continue; // Skip if over capacity
      }

      if (distance < minDistance) {
        minDistance = distance;
        nearestIndex = i;
      }
    }

    // If no valid stop found (all exceed capacity), move remaining to unassigned
    if (nearestIndex === -1) {
      unassignedStops.push(...unvisited);
      break;
    }

    // Add nearest stop to route
    const nearestStop = unvisited[nearestIndex];
    optimizedStops.push(nearestStop);
    totalDistance += minDistance;
    totalWeight += nearestStop.estimatedWeight || 0;
    currentLocation = nearestStop.location;
    
    // Remove from unvisited
    unvisited.splice(nearestIndex, 1);
  }

  // Return to hub
  const returnDistance = calculateDistance(currentLocation, hubLocation);
  totalDistance += returnDistance;
  optimizedStops.push({
    type: 'HUB',
    location: hubLocation,
  });

  // Calculate backhaul opportunities
  // Backhaul: If a pickup location is near the return path, it saves distance
  const backhauls = identifyBackhauls(optimizedStops, hubLocation);

  // Calculate metrics
  const fuelEfficiency = vehicle.fuelEfficiencyKmPerLiter;
  const fuelEstimate = totalDistance / fuelEfficiency;
  const carbonEmission = fuelEstimate * 2.68; // kg CO2 per liter of diesel
  const emptyRunKm = returnDistance; // Distance from last pickup back to hub
  const estimatedDuration = totalDistance / vehicle.avgSpeedKmh;
  const totalCost = totalDistance * vehicle.costPerKm;
  const totalWeightMt = totalWeight / 1000;
  const costPerTonne = totalWeightMt > 0 ? totalCost / totalWeightMt : 0;

  // Determine if multiple trips are required
  const requiresMultipleTrips = unassignedStops.length > 0;

  return {
    stops: optimizedStops,
    optimization: {
      totalDistance: Math.round(totalDistance * 10) / 10,
      estimatedDuration: Math.round(estimatedDuration * 10) / 10,
      emptyRunKm: Math.round(emptyRunKm * 10) / 10,
      fuelEstimate: Math.round(fuelEstimate * 10) / 10,
      carbonEmission: Math.round(carbonEmission * 10) / 10,
      backhauls,
      totalCost: Math.round(totalCost),
      costPerTonne: Math.round(costPerTonne),
    },
    unassignedStops,
    requiresMultipleTrips,
    totalWeightMt: Math.round(totalWeightMt * 100) / 100,
  };
}

/**
 * Identify backhaul opportunities
 * A backhaul is when a stop can be picked up on the way back to hub
 */
function identifyBackhauls(stops: RouteStop[], hubLocation: Location): Array<{
  lotId: number;
  savingsKm: number;
}> {
  const backhauls: Array<{ lotId: number; savingsKm: number }> = [];
  
  if (stops.length < 3) return backhauls; // Need at least hub -> pickup -> hub

  const lastPickup = stops[stops.length - 2]; // Second to last (before hub)
  
  // Check if last pickup is on the way back
  // This is a simplified heuristic - in production would use more sophisticated path analysis
  const directDistance = calculateDistance(
    stops[stops.length - 3]?.location || hubLocation,
    hubLocation
  );
  
  const viaLastPickup = 
    calculateDistance(stops[stops.length - 3]?.location || hubLocation, lastPickup.location) +
    calculateDistance(lastPickup.location, hubLocation);
  
  const detourKm = viaLastPickup - directDistance;
  
  // If detour is small (< 10 km), consider it a backhaul opportunity
  if (detourKm < 10 && lastPickup.lotId) {
    backhauls.push({
      lotId: lastPickup.lotId,
      savingsKm: Math.round((10 - detourKm) * 10) / 10,
    });
  }

  return backhauls;
}

/**
 * Parse address to approximate lat/lng (mock implementation)
 * In production, would use Google Maps Geocoding API or similar
 */
export function geocodeAddress(address: string): Location {
  // Mock geocoding - in production would use real geocoding service
  // For demo purposes, generate pseudo-random coordinates around Jamshedpur
  const baseLatJamshedpur = 22.8046;
  const baseLngJamshedpur = 86.2029;
  
  // Use address hash to generate consistent coordinates
  const hash = address.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const latOffset = ((hash % 100) - 50) / 1000; // +/- 0.05 degrees (~5 km)
  const lngOffset = (((hash * 7) % 100) - 50) / 1000;
  
  return {
    lat: baseLatJamshedpur + latOffset,
    lng: baseLngJamshedpur + lngOffset,
    address,
  };
}
