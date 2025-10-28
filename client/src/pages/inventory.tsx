import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Boxes, Package } from "lucide-react";
import type { Bin } from "@shared/schema";

export default function Inventory() {
  const { data: bins = [], isLoading } = useQuery<Bin[]>({
    queryKey: ["/api/bins"],
  });

  const getGradeColor = (grade: string) => {
    const colors = {
      A: "bg-grade-a text-white",
      B: "bg-grade-b text-gray-900",
      C: "bg-grade-c text-white",
    };
    return colors[grade as keyof typeof colors] || "bg-gray-500 text-white";
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/4"></div>
          <div className="grid gap-4 md:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-48 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const totalWeight = bins.reduce((sum, bin) => sum + Number(bin.currentWeight), 0);
  const totalCapacity = bins.reduce((sum, bin) => sum + Number(bin.capacity), 0);
  const utilizationPct = totalCapacity > 0 ? (totalWeight / totalCapacity) * 100 : 0;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold" data-testid="text-inventory-title">Inventory Management</h1>
        <p className="text-muted-foreground">Track bin status and FIFO allocation</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Bins</CardTitle>
            <Boxes className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-bins">
              {bins.length}
            </div>
            <p className="text-xs text-muted-foreground">Active storage bins</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Weight</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-weight">
              {totalWeight.toLocaleString()} kg
            </div>
            <p className="text-xs text-muted-foreground">Current inventory</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Utilization</CardTitle>
            <Boxes className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-utilization">
              {utilizationPct.toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground">
              {totalWeight.toLocaleString()} / {totalCapacity.toLocaleString()} kg
            </p>
          </CardContent>
        </Card>
      </div>

      {bins.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Boxes className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No bins configured</h3>
            <p className="text-muted-foreground">
              Bins will be automatically created when lots are graded
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {bins.map((bin) => (
            <Card key={bin.id} data-testid={`bin-card-${bin.id}`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="font-mono" data-testid={`text-bin-id-${bin.id}`}>
                    BIN-{bin.id.toString().padStart(3, "0")}
                  </CardTitle>
                  <Badge className={getGradeColor(bin.grade)} data-testid={`badge-grade-${bin.id}`}>
                    Grade {bin.grade}
                  </Badge>
                </div>
                <CardDescription>{bin.location}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Current Weight:</span>
                  <span className="font-mono font-medium" data-testid={`text-current-weight-${bin.id}`}>
                    {Number(bin.currentWeight).toLocaleString()} kg
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Capacity:</span>
                  <span className="font-mono font-medium">
                    {Number(bin.capacity).toLocaleString()} kg
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2 mt-2">
                  <div
                    className="bg-primary rounded-full h-2 transition-all"
                    style={{
                      width: `${Math.min((Number(bin.currentWeight) / Number(bin.capacity)) * 100, 100)}%`,
                    }}
                  />
                </div>
                <p className="text-xs text-muted-foreground text-center">
                  {((Number(bin.currentWeight) / Number(bin.capacity)) * 100).toFixed(1)}% filled
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
