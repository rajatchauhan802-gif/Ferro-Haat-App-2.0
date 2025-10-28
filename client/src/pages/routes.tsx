import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TruckIcon } from "lucide-react";
import type { Route } from "@shared/schema";

export default function Routes() {
  const { data: routes = [], isLoading } = useQuery<Route[]>({
    queryKey: ["/api/routes"],
  });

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
      <div>
        <h1 className="text-3xl font-bold" data-testid="text-routes-title">Routes</h1>
        <p className="text-muted-foreground">Optimize logistics and track pickups</p>
      </div>

      {routes.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <TruckIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No routes yet</h3>
            <p className="text-muted-foreground">
              Routes will be generated automatically based on scheduled pickups
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {routes.map((route) => (
            <Card key={route.id} data-testid={`route-card-${route.id}`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="font-mono" data-testid={`text-route-id-${route.id}`}>
                      ROUTE-{route.id.toString().padStart(4, "0")}
                    </CardTitle>
                    <CardDescription>
                      {new Date(route.createdAt!).toLocaleDateString()}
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
                    <p className="font-medium">{route.vehicleNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Driver</p>
                    <p className="font-medium">{route.driverName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Distance</p>
                    <p className="font-medium font-mono">
                      {route.totalDistance ? `${route.totalDistance} km` : "N/A"}
                    </p>
                  </div>
                </div>
                {route.status === "COMPLETED" && route.completedAt && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground">
                      Completed: {new Date(route.completedAt).toLocaleString()}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
