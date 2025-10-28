import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Package, TrendingUp, DollarSign, Award, Plus } from "lucide-react";
import { Link, Redirect } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import type { Vendor, Lot } from "@shared/schema";

export default function VendorDashboard() {
  const { user } = useAuth();

  const { data: vendor, isLoading: vendorLoading, error } = useQuery<Vendor>({
    queryKey: ["/api/vendor/me"],
    retry: false,
  });

  const { data: recentLots = [], isLoading: lotsLoading } = useQuery<Lot[]>({
    queryKey: ["/api/lots/recent"],
  });

  // Redirect to onboarding if vendor profile doesn't exist
  if (!vendorLoading && (error || !vendor)) {
    return <Redirect to="/onboarding" />;
  }

  const getTierColor = (tier: string) => {
    const colors = {
      BRONZE: "bg-tier-bronze text-white",
      SILVER: "bg-tier-silver text-gray-900",
      GOLD: "bg-tier-gold text-gray-900",
      PLATINUM: "bg-tier-platinum text-gray-900",
    };
    return colors[tier as keyof typeof colors] || "bg-gray-500";
  };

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

  if (vendorLoading || lotsLoading) {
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-dashboard-title">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {vendor?.businessName}</p>
        </div>
        <div className="flex items-center gap-4">
          {vendor && (
            <Badge className={getTierColor(vendor.tier)} data-testid={`badge-tier-${vendor.tier.toLowerCase()}`}>
              {vendor.tier}
            </Badge>
          )}
          <Link href="/lots/new">
            <Button data-testid="button-create-lot">
              <Plus className="w-4 h-4 mr-2" />
              Create Lot
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card data-testid="card-metric-reliability">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reliability Score</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-reliability-score">
              {vendor?.reliabilityScore || "50"}/100
            </div>
            <p className="text-xs text-muted-foreground">
              {Number(vendor?.reliabilityScore || 50) >= 80
                ? "Excellent performance"
                : Number(vendor?.reliabilityScore || 50) >= 60
                ? "Good performance"
                : "Needs improvement"}
            </p>
          </CardContent>
        </Card>

        <Card data-testid="card-metric-grade-a">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Grade A %</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-grade-a" data-testid="text-grade-a-percent">
              {vendor?.gradeAPercent || "0"}%
            </div>
            <p className="text-xs text-muted-foreground">Last 90 days</p>
          </CardContent>
        </Card>

        <Card data-testid="card-metric-on-time">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On-Time Delivery</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-on-time-percent">
              {vendor?.onTimeDeliveryPercent || "0"}%
            </div>
            <p className="text-xs text-muted-foreground">Last 90 days</p>
          </CardContent>
        </Card>

        <Card data-testid="card-metric-active-lots">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Lots</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-active-lots">
              {recentLots.filter((l) => !["DISPATCHED", "PROCESSED"].includes(l.status)).length}
            </div>
            <p className="text-xs text-muted-foreground">In progress</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Lots</CardTitle>
              <CardDescription>Your latest lot submissions</CardDescription>
            </div>
            <Link href="/lots">
              <Button variant="outline" size="sm" data-testid="button-view-all-lots">
                View All
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          {recentLots.length === 0 ? (
            <div className="text-center py-12" data-testid="empty-state-lots">
              <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No lots yet</h3>
              <p className="text-muted-foreground mb-4">Create your first lot to get started</p>
              <Link href="/lots/new">
                <Button data-testid="button-create-first-lot">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Lot
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {recentLots.slice(0, 5).map((lot) => (
                <Link key={lot.id} href={`/lots/${lot.id}`}>
                  <div
                    className="flex items-center justify-between p-4 border border-border rounded-lg hover-elevate active-elevate-2 cursor-pointer"
                    data-testid={`lot-card-${lot.id}`}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <p className="font-mono font-medium" data-testid={`text-lot-id-${lot.id}`}>
                          LOT-{lot.id.toString().padStart(6, "0")}
                        </p>
                        <Badge variant="outline" className={getStatusColor(lot.status)} data-testid={`badge-status-${lot.id}`}>
                          {lot.status.replace("_", " ")}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {lot.sourceType} • {lot.estimatedWeight} kg
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">
                        {new Date(lot.createdAt!).toLocaleDateString()}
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
