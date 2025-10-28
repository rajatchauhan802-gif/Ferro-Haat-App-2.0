import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Users } from "lucide-react";
import { useState } from "react";
import type { Vendor } from "@shared/schema";

export default function Vendors() {
  const [search, setSearch] = useState("");

  const { data: vendors = [], isLoading } = useQuery<Vendor[]>({
    queryKey: ["/api/vendors"],
  });

  const getTierColor = (tier: string) => {
    const colors = {
      BRONZE: "bg-tier-bronze text-white",
      SILVER: "bg-tier-silver text-gray-900",
      GOLD: "bg-tier-gold text-gray-900",
      PLATINUM: "bg-tier-platinum text-gray-900",
    };
    return colors[tier as keyof typeof colors] || "bg-gray-500";
  };

  const filteredVendors = vendors.filter(
    (vendor) =>
      search === "" ||
      vendor.businessName.toLowerCase().includes(search.toLowerCase()) ||
      vendor.email.toLowerCase().includes(search.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/4"></div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-48 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold" data-testid="text-vendors-title">Vendors</h1>
        <p className="text-muted-foreground">Manage supplier network and performance</p>
      </div>

      <Card>
        <CardHeader>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search vendors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
              data-testid="input-search-vendors"
            />
          </div>
        </CardHeader>
        <CardContent>
          {filteredVendors.length === 0 ? (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                {search ? "No vendors match your search" : "No vendors yet"}
              </h3>
              <p className="text-muted-foreground">
                {search ? "Try a different search term" : "Vendors will appear here once registered"}
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredVendors.map((vendor) => (
                <Card key={vendor.id} data-testid={`vendor-card-${vendor.id}`}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-1" data-testid={`text-vendor-name-${vendor.id}`}>
                          {vendor.businessName}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">{vendor.email}</p>
                      </div>
                      <Badge className={getTierColor(vendor.tier)} data-testid={`badge-tier-${vendor.id}`}>
                        {vendor.tier}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground mb-1">Reliability</p>
                        <p className="font-bold" data-testid={`text-reliability-${vendor.id}`}>
                          {vendor.reliabilityScore}/100
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">Grade A %</p>
                        <p className="font-bold text-grade-a" data-testid={`text-grade-a-${vendor.id}`}>
                          {vendor.gradeAPercent}%
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">On-Time %</p>
                        <p className="font-bold" data-testid={`text-on-time-${vendor.id}`}>
                          {vendor.onTimeDeliveryPercent}%
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">Incidents</p>
                        <p className="font-bold" data-testid={`text-incidents-${vendor.id}`}>
                          {vendor.totalIncidents}
                        </p>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-border">
                      <p className="text-xs text-muted-foreground">
                        Joined: {new Date(vendor.createdAt!).toLocaleDateString()}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
