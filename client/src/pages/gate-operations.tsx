import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TruckIcon, CheckCircle } from "lucide-react";
import type { Lot } from "@shared/schema";

export default function GateOperations() {
  const { data: pendingLots = [], isLoading } = useQuery<Lot[]>({
    queryKey: ["/api/gate/pending"],
  });

  const getStatusColor = (status: string) => {
    const colors = {
      SCHEDULED: "bg-purple-100 text-purple-800 border-purple-200",
      IN_TRANSIT: "bg-yellow-100 text-yellow-800 border-yellow-200",
    };
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/4"></div>
          <div className="grid gap-4">
            {[1, 2, 3].map((i) => (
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
        <h1 className="text-3xl font-bold" data-testid="text-gate-ops-title">Gate Operations</h1>
        <p className="text-muted-foreground">Process incoming lots and perform gate-in procedures</p>
      </div>

      {pendingLots.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center" data-testid="empty-state-gate">
            <TruckIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No lots awaiting gate-in</h3>
            <p className="text-muted-foreground">
              Lots scheduled for arrival will appear here for gate-in processing
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {pendingLots.map((lot) => (
            <Card key={lot.id} data-testid={`gate-lot-card-${lot.id}`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="font-mono" data-testid={`text-lot-id-${lot.id}`}>
                      LOT-{lot.id.toString().padStart(6, "0")}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {lot.sourceType} • {lot.estimatedWeight} kg
                    </p>
                  </div>
                  <Badge variant="outline" className={getStatusColor(lot.status)} data-testid={`badge-status-${lot.id}`}>
                    {lot.status.replace("_", " ")}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <Button size="sm" data-testid={`button-process-${lot.id}`}>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Process Gate-In
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
