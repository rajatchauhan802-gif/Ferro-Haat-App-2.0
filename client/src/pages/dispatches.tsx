import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TruckIcon } from "lucide-react";

export default function Dispatches() {
  const { data: dispatches = [], isLoading } = useQuery({
    queryKey: ["/api/dispatches"],
  });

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
        <h1 className="text-3xl font-bold" data-testid="text-dispatches-title">Dispatches</h1>
        <p className="text-muted-foreground">Track outbound shipments to EAF facilities</p>
      </div>

      {dispatches.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center" data-testid="empty-state-dispatches">
            <TruckIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No dispatches yet</h3>
            <p className="text-muted-foreground">
              Dispatches to EAF facilities will be tracked here
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {dispatches.map((dispatch: any) => (
            <Card key={dispatch.id} data-testid={`dispatch-card-${dispatch.id}`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle data-testid={`text-dispatch-id-${dispatch.id}`}>
                    Dispatch #{dispatch.id}
                  </CardTitle>
                  <Badge data-testid={`badge-status-${dispatch.id}`}>
                    {dispatch.status}
                  </Badge>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
