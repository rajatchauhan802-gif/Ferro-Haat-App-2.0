import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, ClipboardCheck, TruckIcon, BarChart3 } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">FH</span>
            </div>
            <div>
              <h1 className="font-bold text-xl">FerroHaat 2.0</h1>
              <p className="text-xs text-muted-foreground">Scrap Supply Platform</p>
            </div>
          </div>
          <Button onClick={() => (window.location.href = "/api/login")} data-testid="button-login">
            Log In
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">End-to-End Scrap Supply Management</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Comprehensive digital platform for scrap metal supply chain operations. From supplier onboarding to quality
            certification and logistics optimization.
          </p>
          <Button size="lg" onClick={() => (window.location.href = "/api/login")} data-testid="button-get-started">
            Get Started
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card data-testid="card-feature-supplier">
            <CardHeader>
              <Package className="w-8 h-8 text-primary mb-2" />
              <CardTitle>Supplier Management</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Vendor onboarding, KYC verification, tier classification, and performance tracking with reliability scores
              </CardDescription>
            </CardContent>
          </Card>

          <Card data-testid="card-feature-quality">
            <CardHeader>
              <ClipboardCheck className="w-8 h-8 text-primary mb-2" />
              <CardTitle>Quality Assurance</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Comprehensive testing, A/B/C grading system, and Certificate of Quality generation with full
                traceability
              </CardDescription>
            </CardContent>
          </Card>

          <Card data-testid="card-feature-logistics">
            <CardHeader>
              <TruckIcon className="w-8 h-8 text-primary mb-2" />
              <CardTitle>Logistics Optimization</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Route planning, pickup scheduling, inventory management, and dispatch tracking with real-time updates
              </CardDescription>
            </CardContent>
          </Card>

          <Card data-testid="card-feature-analytics">
            <CardHeader>
              <BarChart3 className="w-8 h-8 text-primary mb-2" />
              <CardTitle>Analytics & Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Supply metrics, grade distribution, supplier performance, and logistics cost analysis for data-driven
                decisions
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        <div className="bg-card border border-card-border rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Scale Supply from 35 KT/month to 75 KT/month</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Enforce rigorous A/B/C grading standards, reduce logistics costs, enable full traceability for ESG
            compliance, and formalize supplier networks for Tata Steel EAF operations.
          </p>
          <Button variant="outline" onClick={() => (window.location.href = "/api/login")} data-testid="button-learn-more">
            Learn More
          </Button>
        </div>
      </main>

      <footer className="border-t border-border mt-16 py-8">
        <div className="container mx-auto px-6 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 FerroHaat 2.0. Scrap Supply Platform for Tata Steel EAF Operations.</p>
        </div>
      </footer>
    </div>
  );
}
