import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle } from "lucide-react";
import type { Incident } from "@shared/schema";

export default function Incidents() {
  const { data: incidents = [], isLoading } = useQuery<Incident[]>({
    queryKey: ["/api/incidents"],
  });

  const getSeverityColor = (severity: string) => {
    const colors = {
      LOW: "bg-severity-low text-white",
      MEDIUM: "bg-severity-medium text-gray-900",
      HIGH: "bg-severity-high text-white",
      CRITICAL: "bg-severity-critical text-white",
    };
    return colors[severity as keyof typeof colors] || "bg-gray-500 text-white";
  };

  const getStatusColor = (status: string) => {
    const colors = {
      OPEN: "bg-red-100 text-red-800 border-red-200",
      IN_PROGRESS: "bg-yellow-100 text-yellow-800 border-yellow-200",
      RESOLVED: "bg-green-100 text-green-800 border-green-200",
      CLOSED: "bg-gray-100 text-gray-800 border-gray-200",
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
              <div key={i} className="h-48 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const openIncidents = incidents.filter((inc) => inc.status === "OPEN" || inc.status === "IN_PROGRESS");
  const criticalIncidents = incidents.filter((inc) => inc.severity === "CRITICAL" && inc.status !== "CLOSED");

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold" data-testid="text-incidents-title">Incidents</h1>
        <p className="text-muted-foreground">Track quality issues and compliance violations</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card data-testid="card-open-incidents">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Incidents</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600" data-testid="text-open-count">
              {openIncidents.length}
            </div>
            <p className="text-xs text-muted-foreground">Requires attention</p>
          </CardContent>
        </Card>

        <Card data-testid="card-critical-incidents">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Incidents</CardTitle>
            <AlertTriangle className="h-4 w-4 text-severity-critical" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-severity-critical" data-testid="text-critical-count">
              {criticalIncidents.length}
            </div>
            <p className="text-xs text-muted-foreground">High priority</p>
          </CardContent>
        </Card>
      </div>

      {incidents.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No incidents reported</h3>
            <p className="text-muted-foreground">
              Incidents will appear here when quality or compliance issues are detected
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {incidents.map((incident) => (
            <Card key={incident.id} data-testid={`incident-card-${incident.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="font-mono" data-testid={`text-incident-id-${incident.id}`}>
                        INC-{incident.id.toString().padStart(4, "0")}
                      </CardTitle>
                      <Badge className={getSeverityColor(incident.severity)} data-testid={`badge-severity-${incident.id}`}>
                        {incident.severity}
                      </Badge>
                      <Badge variant="outline" className={getStatusColor(incident.status)} data-testid={`badge-status-${incident.id}`}>
                        {incident.status.replace("_", " ")}
                      </Badge>
                    </div>
                    <CardDescription>{incident.type.replace("_", " ")}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-4">{incident.description}</p>
                <div className="grid gap-4 md:grid-cols-2 text-sm">
                  <div>
                    <p className="text-muted-foreground mb-1">Reported</p>
                    <p className="font-medium">{new Date(incident.createdAt!).toLocaleString()}</p>
                  </div>
                  {incident.resolvedAt && (
                    <div>
                      <p className="text-muted-foreground mb-1">Resolved</p>
                      <p className="font-medium">{new Date(incident.resolvedAt).toLocaleString()}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
