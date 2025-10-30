import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { useAuth } from "@/hooks/useAuth";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import VendorOnboarding from "@/pages/vendor-onboarding";
import VendorDashboard from "@/pages/vendor-dashboard";
import GradeSimulator from "@/pages/grade-simulator";
import Lots from "@/pages/lots";
import LotDetails from "@/pages/lot-details";
import CreateLot from "@/pages/create-lot";
import Contracts from "@/pages/contracts";
import Invoices from "@/pages/invoices";
import HubDashboard from "@/pages/hub-dashboard";
import GateOperations from "@/pages/gate-operations";
import Dispatches from "@/pages/dispatches";
import QualityTesting from "@/pages/quality-testing";
import Inventory from "@/pages/inventory";
import ControlDashboard from "@/pages/control-dashboard";
import Vendors from "@/pages/vendors";
import AllLots from "@/pages/all-lots";
import Routes from "@/pages/routes";
import Analytics from "@/pages/analytics";
import Incidents from "@/pages/incidents";
import Settings from "@/pages/settings";
import LivePrices from "@/pages/live-prices";
import ScrapYards from "@/pages/scrap-yards";
import type { ReactNode } from "react";

function RoleGuard({ children, allowedRoles }: { children: ReactNode; allowedRoles: string[] }) {
  const { user } = useAuth();
  
  if (!user || !allowedRoles.includes(user.role)) {
    return <Redirect to="/" />;
  }
  
  return <>{children}</>;
}

function Router() {
  const { isAuthenticated, isLoading, user } = useAuth();

  return (
    <Switch>
      {isLoading || !isAuthenticated ? (
        <Route path="/" component={Landing} />
      ) : (
        <>
          {/* Vendor onboarding */}
          <Route path="/onboarding">
            <RoleGuard allowedRoles={["VENDOR"]}>
              <VendorOnboarding />
            </RoleGuard>
          </Route>

          {/* Vendor routes */}
          <Route path="/vendor">
            <RoleGuard allowedRoles={["VENDOR"]}>
              <VendorDashboard />
            </RoleGuard>
          </Route>
          <Route path="/grade-simulator">
            <RoleGuard allowedRoles={["VENDOR"]}>
              <GradeSimulator />
            </RoleGuard>
          </Route>
          <Route path="/">
            {user?.role === "HUB_OPERATOR" || user?.role === "QA_STAFF" ? (
              <Redirect to="/hub" />
            ) : user?.role === "CONTROL_TOWER" || user?.role === "ADMIN" ? (
              <Redirect to="/control" />
            ) : (
              <Redirect to="/vendor" />
            )}
          </Route>
          <Route path="/lots" component={Lots} />
          <Route path="/lots/new" component={CreateLot} />
          <Route path="/lots/:id" component={LotDetails} />
          <Route path="/contracts" component={Contracts} />
          <Route path="/invoices" component={Invoices} />
          
          {/* Market information routes - accessible to all authenticated users */}
          <Route path="/live-prices" component={LivePrices} />
          <Route path="/scrap-yards" component={ScrapYards} />

          {/* Hub operator routes */}
          <Route path="/hub">
            <RoleGuard allowedRoles={["HUB_OPERATOR", "QA_STAFF", "CONTROL_TOWER", "ADMIN"]}>
              <HubDashboard />
            </RoleGuard>
          </Route>
          <Route path="/gate">
            <RoleGuard allowedRoles={["HUB_OPERATOR", "CONTROL_TOWER", "ADMIN"]}>
              <GateOperations />
            </RoleGuard>
          </Route>
          <Route path="/qa">
            <RoleGuard allowedRoles={["QA_STAFF", "HUB_OPERATOR", "CONTROL_TOWER", "ADMIN"]}>
              <QualityTesting />
            </RoleGuard>
          </Route>
          <Route path="/inventory">
            <RoleGuard allowedRoles={["HUB_OPERATOR", "CONTROL_TOWER", "ADMIN"]}>
              <Inventory />
            </RoleGuard>
          </Route>
          <Route path="/dispatches">
            <RoleGuard allowedRoles={["HUB_OPERATOR", "CONTROL_TOWER", "ADMIN"]}>
              <Dispatches />
            </RoleGuard>
          </Route>

          {/* Control tower routes */}
          <Route path="/control">
            <RoleGuard allowedRoles={["CONTROL_TOWER", "ADMIN"]}>
              <ControlDashboard />
            </RoleGuard>
          </Route>
          <Route path="/vendors">
            <RoleGuard allowedRoles={["CONTROL_TOWER", "ADMIN"]}>
              <Vendors />
            </RoleGuard>
          </Route>
          <Route path="/all-lots">
            <RoleGuard allowedRoles={["CONTROL_TOWER", "ADMIN"]}>
              <AllLots />
            </RoleGuard>
          </Route>
          <Route path="/routes">
            <RoleGuard allowedRoles={["CONTROL_TOWER", "ADMIN"]}>
              <Routes />
            </RoleGuard>
          </Route>
          <Route path="/analytics">
            <RoleGuard allowedRoles={["CONTROL_TOWER", "ADMIN"]}>
              <Analytics />
            </RoleGuard>
          </Route>
          <Route path="/incidents">
            <RoleGuard allowedRoles={["CONTROL_TOWER", "ADMIN"]}>
              <Incidents />
            </RoleGuard>
          </Route>
          <Route path="/settings">
            <RoleGuard allowedRoles={["CONTROL_TOWER", "ADMIN"]}>
              <Settings />
            </RoleGuard>
          </Route>
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function AppContent() {
  const { isAuthenticated, isLoading } = useAuth();

  const sidebarStyle = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <TooltipProvider>
      {isLoading || !isAuthenticated ? (
        <Router />
      ) : (
        <SidebarProvider style={sidebarStyle as React.CSSProperties}>
          <div className="flex h-screen w-full">
            <AppSidebar />
            <div className="flex flex-col flex-1 overflow-hidden">
              <header className="flex items-center justify-between px-4 py-2 border-b border-border bg-background">
                <SidebarTrigger data-testid="button-sidebar-toggle" />
              </header>
              <main className="flex-1 overflow-auto">
                <Router />
              </main>
            </div>
          </div>
        </SidebarProvider>
      )}
      <Toaster />
    </TooltipProvider>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
