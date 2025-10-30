import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Phone, Mail, Clock, CheckCircle2, Building2, Warehouse, Factory, Package } from "lucide-react";
import type { ScrapYard } from "@shared/schema";

const typeIcons: Record<string, any> = {
  MAIN_HUB: Factory,
  REGIONAL_HUB: Building2,
  SCRAP_YARD: Warehouse,
  COLLECTION_CENTER: Package,
};

const typeColors: Record<string, string> = {
  MAIN_HUB: "bg-primary text-primary-foreground",
  REGIONAL_HUB: "bg-blue-500 text-white",
  SCRAP_YARD: "bg-amber-500 text-white",
  COLLECTION_CENTER: "bg-green-500 text-white",
};

function ScrapYardCard({ yard }: { yard: ScrapYard }) {
  const Icon = typeIcons[yard.type] || Warehouse;
  const address = yard.address as { line1: string; line2?: string; city: string; state: string; pincode: string };
  const contactInfo = yard.contactInfo as { phone?: string; email?: string; managerName?: string } | null;
  const facilities = (yard.facilities as string[]) || [];
  const distanceKm = parseFloat(yard.distanceFromMainHub || "0");

  return (
    <Card className="hover-elevate active-elevate-2" data-testid={`yard-card-${yard.id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-10 h-10 rounded-md ${typeColors[yard.type]} flex items-center justify-center`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <CardTitle className="text-base leading-tight" data-testid={`yard-name-${yard.id}`}>
                  {yard.name}
                </CardTitle>
                <div className="text-xs text-muted-foreground mt-0.5">{yard.region}</div>
              </div>
            </div>
          </div>
          <Badge variant="outline" className="shrink-0" data-testid={`yard-distance-${yard.id}`}>
            <MapPin className="w-3 h-3 mr-1" />
            {distanceKm.toFixed(0)} km
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div className="space-y-2">
          <div className="flex items-start gap-2 text-sm">
            <MapPin className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
            <div className="text-sm">
              <div>{address.line1}</div>
              {address.line2 && <div>{address.line2}</div>}
              <div className="text-muted-foreground">
                {address.city}, {address.state} - {address.pincode}
              </div>
            </div>
          </div>

          {contactInfo?.phone && (
            <div className="flex items-center gap-2 text-sm">
              <Phone className="w-4 h-4 text-muted-foreground" />
              <span>{contactInfo.phone}</span>
            </div>
          )}

          {contactInfo?.email && (
            <div className="flex items-center gap-2 text-sm">
              <Mail className="w-4 h-4 text-muted-foreground" />
              <span className="text-xs">{contactInfo.email}</span>
            </div>
          )}

          {yard.operatingHours && (
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span className="text-xs">{yard.operatingHours}</span>
            </div>
          )}
        </div>

        {facilities.length > 0 && (
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-muted-foreground">Facilities:</div>
            <div className="flex flex-wrap gap-1">
              {facilities.map((facility, idx) => (
                <Badge key={idx} variant="secondary" className="text-xs gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  {facility.replace(/_/g, ' ')}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {yard.capacity && (
          <div className="text-xs text-muted-foreground">
            Monthly Capacity: <span className="font-semibold text-foreground">{yard.capacity.toLocaleString()} tons</span>
          </div>
        )}

        {contactInfo?.managerName && (
          <div className="text-xs text-muted-foreground">
            Contact: <span className="font-semibold text-foreground">{contactInfo.managerName}</span>
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <Button variant="outline" size="sm" className="flex-1" data-testid={`button-directions-${yard.id}`}>
            <MapPin className="w-3 h-3 mr-1" />
            Get Directions
          </Button>
          <Button variant="default" size="sm" className="flex-1" data-testid={`button-contact-${yard.id}`}>
            <Phone className="w-3 h-3 mr-1" />
            Contact
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function ScrapYards() {
  const { data: allYards, isLoading } = useQuery<ScrapYard[]>({
    queryKey: ["/api/scrap-yards"],
  });

  const mainHub = allYards?.filter(y => y.type === "MAIN_HUB") || [];
  const regionalHubs = allYards?.filter(y => y.type === "REGIONAL_HUB") || [];
  const scrapYards = allYards?.filter(y => y.type === "SCRAP_YARD") || [];
  const collectionCenters = allYards?.filter(y => y.type === "COLLECTION_CENTER") || [];

  const ludhiana = allYards?.filter(y => y.region.includes("Ludhiana")) || [];
  const tricity = allYards?.filter(y => y.region.includes("Chandigarh") || y.region.includes("Tricity")) || [];
  const jalandharbelt = allYards?.filter(y => y.region.includes("Ropar") || y.region.includes("Jalandhar")) || [];
  const panipatSonipat = allYards?.filter(y => y.region.includes("Panipat") || y.region.includes("Sonipat")) || [];
  const ambalaYamuna = allYards?.filter(y => y.region.includes("Ambala") || y.region.includes("Yamunanagar")) || [];
  const delhiNCR = allYards?.filter(y => y.region.includes("Delhi NCR")) || [];

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="text-lg font-semibold">Loading scrap yards...</div>
            <div className="text-sm text-muted-foreground">Finding nearest locations</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Scrap Yards Nearby</h1>
        <p className="text-muted-foreground">
          Find authorized scrap collection centers, yards, and regional hubs across the Punjab-Haryana belt. 
          All distances calculated from our main hub in Ludhiana.
        </p>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="flex-wrap h-auto" data-testid="yard-filter-tabs">
          <TabsTrigger value="all" data-testid="tab-all">
            All Locations ({allYards?.length || 0})
          </TabsTrigger>
          <TabsTrigger value="hubs" data-testid="tab-hubs">
            Hubs ({mainHub.length + regionalHubs.length})
          </TabsTrigger>
          <TabsTrigger value="ludhiana" data-testid="tab-ludhiana">
            Ludhiana ({ludhiana.length})
          </TabsTrigger>
          <TabsTrigger value="tricity" data-testid="tab-tricity">
            Chandigarh-Tricity ({tricity.length})
          </TabsTrigger>
          <TabsTrigger value="jalandhar" data-testid="tab-jalandhar">
            Ropar-Jalandhar ({jalandharbelt.length})
          </TabsTrigger>
          <TabsTrigger value="panipat" data-testid="tab-panipat">
            Panipat-Sonipat ({panipatSonipat.length})
          </TabsTrigger>
          <TabsTrigger value="ambala" data-testid="tab-ambala">
            Ambala-Yamunanagar ({ambalaYamuna.length})
          </TabsTrigger>
          <TabsTrigger value="delhi" data-testid="tab-delhi">
            Delhi NCR ({delhiNCR.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {allYards?.map((yard) => (
              <ScrapYardCard key={yard.id} yard={yard} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="hubs" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[...mainHub, ...regionalHubs].map((yard) => (
              <ScrapYardCard key={yard.id} yard={yard} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="ludhiana" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ludhiana.map((yard) => (
              <ScrapYardCard key={yard.id} yard={yard} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="tricity" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {tricity.map((yard) => (
              <ScrapYardCard key={yard.id} yard={yard} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="jalandhar" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {jalandharbelt.map((yard) => (
              <ScrapYardCard key={yard.id} yard={yard} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="panipat" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {panipatSonipat.map((yard) => (
              <ScrapYardCard key={yard.id} yard={yard} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="ambala" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ambalaYamuna.map((yard) => (
              <ScrapYardCard key={yard.id} yard={yard} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="delhi" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {delhiNCR.map((yard) => (
              <ScrapYardCard key={yard.id} yard={yard} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <Card className="bg-muted/50">
        <CardContent className="pt-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <h3 className="font-semibold flex items-center gap-2">
                <Factory className="w-4 h-4" />
                Main Hub
              </h3>
              <p className="text-sm text-muted-foreground">
                Central processing facility with full testing, grading, and certification capabilities
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                Regional Hubs
              </h3>
              <p className="text-sm text-muted-foreground">
                Secondary processing centers with testing labs and storage facilities
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold flex items-center gap-2">
                <Warehouse className="w-4 h-4" />
                Scrap Yards
              </h3>
              <p className="text-sm text-muted-foreground">
                Local collection points with weighbridge and basic processing capabilities
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold flex items-center gap-2">
                <Package className="w-4 h-4" />
                Collection Centers
              </h3>
              <p className="text-sm text-muted-foreground">
                Smaller collection points for quick drop-off and weighing services
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
