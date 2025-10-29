import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { TruckIcon, MapPin, AlertTriangle, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Route, Lot } from "@shared/schema";

interface OptimizedRoute {
  stops: Array<{
    type: 'HUB' | 'PICKUP';
    location: { lat: number; lng: number; address: string };
    lotId?: number;
    vendorId?: number;
    estimatedWeight?: number;
  }>;
  optimization: {
    totalDistance: number;
    estimatedDuration: number;
    emptyRunKm: number;
    fuelEstimate: number;
    carbonEmission: number;
    backhauls: Array<{ lotId: number; savingsKm: number }>;
    totalCost: number;
    costPerTonne: number;
  };
  unassignedStops: any[];
  requiresMultipleTrips: boolean;
  totalWeightMt: number;
}

export default function Routes() {
  const { toast } = useToast();
  const [selectedLots, setSelectedLots] = useState<number[]>([]);
  const [optimizerOpen, setOptimizerOpen] = useState(false);
  const [optimizationResult, setOptimizationResult] = useState<OptimizedRoute | null>(null);

  const { data: routes = [], isLoading } = useQuery<Route[]>({
    queryKey: ["/api/routes"],
  });

  const { data: lots = [] } = useQuery<Lot[]>({
    queryKey: ["/api/lots/all"],
  });

  // Filter lots that are ready for pickup (scheduled status)
  const scheduledLots = lots.filter(lot => lot.status === 'Scheduled');

  const optimizeMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/routes/optimize", {
        hubLocation: {
          lat: 22.8046,
          lng: 86.2029,
          address: "Tata Steel EAF Hub, Jamshedpur",
        },
        lotIds: selectedLots,
      });
      return response.json();
    },
    onSuccess: (data) => {
      setOptimizationResult(data);
      // Invalidate routes query to refresh the list
      queryClient.invalidateQueries({ queryKey: ["/api/routes"] });
      // Reset selection for next optimization
      setSelectedLots([]);
      toast({
        title: "Route optimized",
        description: `Optimized route with ${data.stops.length - 2} pickup stops`,
      });
    },
    onError: () => {
      toast({
        title: "Optimization failed",
        description: "Failed to optimize route. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleOptimize = () => {
    if (selectedLots.length === 0) {
      toast({
        title: "No lots selected",
        description: "Please select at least one lot for route optimization.",
        variant: "destructive",
      });
      return;
    }
    optimizeMutation.mutate();
  };

  const toggleLotSelection = (lotId: number) => {
    setSelectedLots(prev =>
      prev.includes(lotId)
        ? prev.filter(id => id !== lotId)
        : [...prev, lotId]
    );
  };

  const getStatusColor = (status: string) => {
    const colors = {
      PLANNED: "bg-blue-100 text-blue-800 border-blue-200",
      IN_PROGRESS: "bg-yellow-100 text-yellow-800 border-yellow-200",
      COMPLETED: "bg-green-100 text-green-800 border-green-200",
      CANCELLED: "bg-gray-100 text-gray-800 border-gray-200",
    };
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/4"></div>
          <div className="grid gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-32 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-routes-title">Routes</h1>
          <p className="text-muted-foreground">Optimize logistics and track pickups</p>
        </div>
        <Dialog open={optimizerOpen} onOpenChange={setOptimizerOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-optimize-route">
              <TruckIcon className="w-4 h-4 mr-2" />
              Optimize Route
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Route Optimizer</DialogTitle>
              <DialogDescription>
                Select lots for pickup and optimize the route
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              {/* Lot Selection */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Select Lots for Pickup</h3>
                {scheduledLots.length === 0 ? (
                  <Alert>
                    <AlertDescription>No lots scheduled for pickup</AlertDescription>
                  </Alert>
                ) : (
                  <div className="space-y-2 max-h-64 overflow-y-auto border rounded-md p-4">
                    {scheduledLots.map((lot) => (
                      <div
                        key={lot.id}
                        className="flex items-center space-x-3 p-2 hover-elevate rounded-md border"
                      >
                        <Checkbox
                          checked={selectedLots.includes(lot.id)}
                          onCheckedChange={() => toggleLotSelection(lot.id)}
                          data-testid={`checkbox-lot-${lot.id}`}
                        />
                        <div className="flex-1">
                          <p className="font-medium">LOT-{lot.id.toString().padStart(4, "0")}</p>
                          <p className="text-sm text-muted-foreground">
                            {Number(lot.estimatedWeight).toFixed(0)} kg
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Optimize Button */}
              <Button
                onClick={handleOptimize}
                disabled={selectedLots.length === 0 || optimizeMutation.isPending}
                className="w-full"
                data-testid="button-run-optimizer"
              >
                {optimizeMutation.isPending ? "Optimizing..." : "Optimize Route"}
              </Button>

              {/* Optimization Result */}
              {optimizationResult && (
                <div className="space-y-4 border-t pt-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Optimization Result</h3>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>

                  {/* Warning for Multiple Trips */}
                  {optimizationResult.requiresMultipleTrips && (
                    <Alert variant="destructive">
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>
                        <strong>Multiple trips required!</strong>
                        <br />
                        {optimizationResult.unassignedStops.length} lots couldn't fit due to vehicle capacity constraints.
                        Plan an additional trip for the remaining lots.
                      </AlertDescription>
                    </Alert>
                  )}

                  {/* Metrics Grid */}
                  <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium">Total Distance</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold" data-testid="text-opt-total-distance">{optimizationResult.optimization.totalDistance} km</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium">Fuel Estimate</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold" data-testid="text-opt-fuel-estimate">{optimizationResult.optimization.fuelEstimate} L</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium">Total Cost</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold" data-testid="text-opt-total-cost">₹{optimizationResult.optimization.totalCost.toLocaleString()}</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium">Duration</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold" data-testid="text-opt-duration">{optimizationResult.optimization.estimatedDuration} hrs</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium">Carbon Emission</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold" data-testid="text-opt-carbon-emission">{optimizationResult.optimization.carbonEmission} kg CO₂</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium">Cost per Tonne</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold" data-testid="text-opt-cost-per-tonne">₹{optimizationResult.optimization.costPerTonne}</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Route Sequence */}
                  <div>
                    <h4 className="font-semibold mb-3">Route Sequence</h4>
                    <div className="space-y-2">
                      {optimizationResult.stops.map((stop, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-3 p-3 border rounded-md"
                        >
                          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold text-sm">
                            {index + 1}
                          </div>
                          <MapPin className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="font-medium">
                              {stop.type === 'HUB' ? 'Hub' : `Pickup - LOT-${stop.lotId?.toString().padStart(4, "0")}`}
                            </p>
                            <p className="text-sm text-muted-foreground">{stop.location.address}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Backhaul Opportunities */}
                  {optimizationResult.optimization.backhauls.length > 0 && (
                    <Alert>
                      <CheckCircle className="h-4 w-4" />
                      <AlertDescription>
                        <strong>Backhaul opportunities found!</strong>
                        <br />
                        {optimizationResult.optimization.backhauls.map((b, i) => (
                          <span key={i}>
                            LOT-{b.lotId.toString().padStart(4, "0")} saves {b.savingsKm} km
                            {i < optimizationResult.optimization.backhauls.length - 1 ? ', ' : ''}
                          </span>
                        ))}
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Existing Routes List */}
      {routes.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <TruckIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No routes yet</h3>
            <p className="text-muted-foreground">
              Use the Route Optimizer to plan efficient pickup routes
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {routes.map((route) => {
            const optimization = route.optimization as any;
            return (
              <Card key={route.id} data-testid={`route-card-${route.id}`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="font-mono" data-testid={`text-route-id-${route.id}`}>
                        ROUTE-{route.id.toString().padStart(4, "0")}
                      </CardTitle>
                      <CardDescription>
                        {new Date(route.date).toLocaleDateString()}
                      </CardDescription>
                    </div>
                    <Badge variant="outline" className={getStatusColor(route.status)} data-testid={`badge-status-${route.id}`}>
                      {route.status.replace("_", " ")}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Vehicle</p>
                      <p className="font-medium">{route.vehicleId}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Driver</p>
                      <p className="font-medium">{route.driverId}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Distance</p>
                      <p className="font-medium font-mono">
                        {optimization?.totalDistance ? `${optimization.totalDistance} km` : "N/A"}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
