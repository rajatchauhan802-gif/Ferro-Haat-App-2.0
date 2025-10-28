import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Package, Plus, Search } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import type { Lot } from "@shared/schema";

export default function Lots() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const { data: lots = [], isLoading } = useQuery<Lot[]>({
    queryKey: ["/api/lots"],
  });

  const getStatusColor = (status: string) => {
    const colors = {
      CREATED: "bg-blue-100 text-blue-800 border-blue-200",
      SCHEDULED: "bg-purple-100 text-purple-800 border-purple-200",
      IN_TRANSIT: "bg-yellow-100 text-yellow-800 border-yellow-200",
      GATE_IN: "bg-indigo-100 text-indigo-800 border-indigo-200",
      QA_IN_PROGRESS: "bg-orange-100 text-orange-800 border-orange-200",
      GRADED: "bg-green-100 text-green-800 border-green-200",
      PROCESSED: "bg-teal-100 text-teal-800 border-teal-200",
      DISPATCHED: "bg-gray-100 text-gray-800 border-gray-200",
    };
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  const filteredLots = lots.filter((lot) => {
    const matchesSearch =
      search === "" || `LOT-${lot.id.toString().padStart(6, "0")}`.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || lot.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/4"></div>
          <div className="grid gap-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-24 bg-muted rounded"></div>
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
          <h1 className="text-3xl font-bold" data-testid="text-lots-title">My Lots</h1>
          <p className="text-muted-foreground">Manage your scrap metal lot submissions</p>
        </div>
        <Link href="/lots/new">
          <Button data-testid="button-create-lot">
            <Plus className="w-4 h-4 mr-2" />
            Create Lot
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by Lot ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
                data-testid="input-search-lots"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[200px]" data-testid="select-status-filter">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Statuses</SelectItem>
                <SelectItem value="CREATED">Created</SelectItem>
                <SelectItem value="SCHEDULED">Scheduled</SelectItem>
                <SelectItem value="IN_TRANSIT">In Transit</SelectItem>
                <SelectItem value="GATE_IN">Gate In</SelectItem>
                <SelectItem value="QA_IN_PROGRESS">QA In Progress</SelectItem>
                <SelectItem value="GRADED">Graded</SelectItem>
                <SelectItem value="PROCESSED">Processed</SelectItem>
                <SelectItem value="DISPATCHED">Dispatched</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          {filteredLots.length === 0 ? (
            <div className="text-center py-12" data-testid="empty-state-lots">
              <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                {search || statusFilter !== "ALL" ? "No lots match your filters" : "No lots yet"}
              </h3>
              <p className="text-muted-foreground mb-4">
                {search || statusFilter !== "ALL" ? "Try adjusting your search or filters" : "Create your first lot to get started"}
              </p>
              {search === "" && statusFilter === "ALL" && (
                <Link href="/lots/new">
                  <Button data-testid="button-create-first-lot">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Lot
                  </Button>
                </Link>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredLots.map((lot) => (
                <Link key={lot.id} href={`/lots/${lot.id}`}>
                  <div
                    className="flex items-center justify-between p-4 border border-border rounded-lg hover-elevate active-elevate-2 cursor-pointer"
                    data-testid={`lot-card-${lot.id}`}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <p className="font-mono font-bold text-lg" data-testid={`text-lot-id-${lot.id}`}>
                          LOT-{lot.id.toString().padStart(6, "0")}
                        </p>
                        <Badge variant="outline" className={getStatusColor(lot.status)} data-testid={`badge-status-${lot.id}`}>
                          {lot.status.replace("_", " ")}
                        </Badge>
                      </div>
                      <div className="flex gap-6 text-sm">
                        <div>
                          <span className="text-muted-foreground">Source:</span>{" "}
                          <span className="font-medium">{lot.sourceType}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Est. Weight:</span>{" "}
                          <span className="font-medium font-mono">{lot.estimatedWeight} kg</span>
                        </div>
                        {lot.actualWeight && (
                          <div>
                            <span className="text-muted-foreground">Actual Weight:</span>{" "}
                            <span className="font-medium font-mono">{lot.actualWeight} kg</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">
                        Created: {new Date(lot.createdAt!).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(lot.createdAt!).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
