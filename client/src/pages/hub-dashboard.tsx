import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TruckIcon, ClipboardCheck, Package, Boxes } from "lucide-react";

export default function HubDashboard() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/hub/stats"],
  });

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/4"></div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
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
        <h1 className="text-3xl font-bold" data-testid="text-hub-dashboard-title">Hub Operations</h1>
        <p className="text-muted-foreground">Monitor and manage hub activities</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card data-testid="card-gate-in-today">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Gate In Today</CardTitle>
            <TruckIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-gate-in-count">
              {stats?.gateInToday || 0}
            </div>
            <p className="text-xs text-muted-foreground">Lots received</p>
          </CardContent>
        </Card>

        <Card data-testid="card-qa-pending">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">QA Pending</CardTitle>
            <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600" data-testid="text-qa-pending-count">
              {stats?.qaPending || 0}
            </div>
            <p className="text-xs text-muted-foreground">Awaiting testing</p>
          </CardContent>
        </Card>

        <Card data-testid="card-inventory">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inventory</CardTitle>
            <Boxes className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-inventory-count">
              {stats?.inventoryCount || 0}
            </div>
            <p className="text-xs text-muted-foreground">Total bins</p>
          </CardContent>
        </Card>

        <Card data-testid="card-dispatch-ready">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Dispatch Ready</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600" data-testid="text-dispatch-ready-count">
              {stats?.dispatchReady || 0}
            </div>
            <p className="text-xs text-muted-foreground">Ready to ship</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Today's Activities</CardTitle>
          <CardDescription>Recent gate operations and quality testing</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <ClipboardCheck className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Activity log coming soon</h3>
            <p className="text-muted-foreground">
              View gate operations, quality testing, and inventory movements
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
