import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, Truck, Cable, Box, Factory, Wrench, Zap, Coins, Award, Lightbulb, UtensilsCrossed, Utensils, Anchor, Plane, Package, Battery, Radio, Cpu, Gauge, Cog, MapPin } from "lucide-react";
import type { MetalPrice } from "@shared/schema";

const iconMap: Record<string, any> = {
  Truck, Cable, Box, Factory, Wrench, Zap, Coins, Award, Lightbulb, 
  UtensilsCrossed, Utensils, Anchor, Plane, Package, Battery, Radio, Cpu, Gauge, Cog
};

function PriceCard({ price }: { price: MetalPrice }) {
  const Icon = iconMap[price.iconName || 'Box'] || Box;
  const isPositive = parseFloat(price.changePercent || "0") >= 0;
  
  return (
    <Card className="hover-elevate active-elevate-2" data-testid={`price-card-${price.id}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
            <Icon className="w-5 h-5 text-muted-foreground" />
          </div>
          <CardTitle className="text-sm font-medium">{price.metalType}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-baseline gap-2">
            <div className="text-2xl font-bold" data-testid={`price-value-${price.id}`}>
              ₹{price.unit === 'ton' 
                ? parseFloat(price.pricePerTon).toFixed(2) 
                : parseFloat(price.pricePerKg).toFixed(2)}
              <span className="text-xs font-normal text-muted-foreground ml-1">/{price.unit}</span>
            </div>
            <Badge 
              variant={isPositive ? "default" : "destructive"}
              className="gap-1"
              data-testid={`price-change-${price.id}`}
            >
              {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {isPositive ? "+" : ""}{parseFloat(price.changePercent || "0").toFixed(2)}%
            </Badge>
          </div>
          
          {price.description && (
            <p className="text-xs text-muted-foreground line-clamp-2">
              {price.description}
            </p>
          )}

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{price.region}</span>
            <span>{price.source}</span>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="flex-1" data-testid={`button-submit-price-${price.id}`}>
              Submit Price
            </Button>
            <Button variant="outline" size="sm" className="flex-1" data-testid={`button-find-yard-${price.id}`}>
              <MapPin className="w-3 h-3 mr-1" />
              Find Yard
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function LivePrices() {
  const { data: allPrices, isLoading } = useQuery<MetalPrice[]>({
    queryKey: ["/api/prices"],
  });

  const ferrousPrices = allPrices?.filter(p => p.category === "FERROUS") || [];
  const nonFerrousPrices = allPrices?.filter(p => p.category === "NON_FERROUS") || [];
  const stainlessPrices = allPrices?.filter(p => p.category === "STAINLESS") || [];
  const electronicsPrices = allPrices?.filter(p => p.category === "ELECTRONICS") || [];

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="text-lg font-semibold">Loading prices...</div>
            <div className="text-sm text-muted-foreground">Fetching latest market rates</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Live Scrap Metal Prices</h1>
        <p className="text-muted-foreground">
          Below are the latest scrap metal prices across Punjab-Haryana belt. 
          Prices are updated regularly. Looking for other metals? Submit your price reports to help the community.
        </p>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList data-testid="price-category-tabs">
          <TabsTrigger value="all" data-testid="tab-all">
            All ({allPrices?.length || 0})
          </TabsTrigger>
          <TabsTrigger value="ferrous" data-testid="tab-ferrous">
            Ferrous Materials ({ferrousPrices.length})
          </TabsTrigger>
          <TabsTrigger value="non-ferrous" data-testid="tab-non-ferrous">
            Non-Ferrous Materials ({nonFerrousPrices.length})
          </TabsTrigger>
          <TabsTrigger value="stainless" data-testid="tab-stainless">
            Stainless Steel ({stainlessPrices.length})
          </TabsTrigger>
          <TabsTrigger value="electronics" data-testid="tab-electronics">
            Electronics ({electronicsPrices.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {allPrices?.map((price) => (
              <PriceCard key={price.id} price={price} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="ferrous" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {ferrousPrices.map((price) => (
              <PriceCard key={price.id} price={price} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="non-ferrous" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {nonFerrousPrices.map((price) => (
              <PriceCard key={price.id} price={price} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="stainless" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {stainlessPrices.map((price) => (
              <PriceCard key={price.id} price={price} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="electronics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {electronicsPrices.map((price) => (
              <PriceCard key={price.id} price={price} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <Card className="bg-muted/50">
        <CardContent className="pt-6">
          <div className="text-sm text-muted-foreground space-y-2">
            <p className="font-semibold text-foreground">Important Notes:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Prices vary by grade, purity, and location</li>
              <li>GST applicable on scrap transactions</li>
              <li>TDS/TCS deductions may apply for large transactions</li>
              <li>Rates fluctuate based on LME prices, rupee-dollar rates, and local demand</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
