import {
  Package,
  LayoutDashboard,
  Users,
  Truck,
  FileText,
  ClipboardCheck,
  BarChart3,
  AlertTriangle,
  Settings,
  Boxes,
  Receipt,
  Calculator,
  TrendingUp,
  MapPin,
} from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const vendorMenuItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "My Lots", url: "/lots", icon: Package },
  { title: "Grade Simulator", url: "/grade-simulator", icon: Calculator },
  { title: "Contracts", url: "/contracts", icon: FileText },
  { title: "Invoices", url: "/invoices", icon: Receipt },
];

const hubMenuItems = [
  { title: "Dashboard", url: "/hub", icon: LayoutDashboard },
  { title: "Gate Operations", url: "/gate", icon: Truck },
  { title: "Quality Testing", url: "/qa", icon: ClipboardCheck },
  { title: "Inventory", url: "/inventory", icon: Boxes },
  { title: "Dispatches", url: "/dispatches", icon: Truck },
];

const controlTowerMenuItems = [
  { title: "Dashboard", url: "/control", icon: LayoutDashboard },
  { title: "Vendors", url: "/vendors", icon: Users },
  { title: "Lots", url: "/all-lots", icon: Package },
  { title: "Routes", url: "/routes", icon: Truck },
  { title: "Analytics", url: "/analytics", icon: BarChart3 },
  { title: "Incidents", url: "/incidents", icon: AlertTriangle },
];

export function AppSidebar() {
  const [location] = useLocation();
  const { user } = useAuth();

  const menuItems =
    user?.role === "HUB_OPERATOR"
      ? hubMenuItems
      : user?.role === "CONTROL_TOWER" || user?.role === "ADMIN"
      ? controlTowerMenuItems
      : vendorMenuItems;

  return (
    <Sidebar>
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">FH</span>
          </div>
          <div>
            <h1 className="font-bold text-lg">FerroHaat</h1>
            <p className="text-xs text-muted-foreground">Supply Platform</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location === item.url} data-testid={`nav-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    <Link href={item.url}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Market Info</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={location === "/live-prices"} data-testid="nav-live-prices">
                  <Link href="/live-prices">
                    <TrendingUp className="w-4 h-4" />
                    <span>Live Prices</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={location === "/scrap-yards"} data-testid="nav-scrap-yards">
                  <Link href="/scrap-yards">
                    <MapPin className="w-4 h-4" />
                    <span>Scrap Yards</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {(user?.role === "CONTROL_TOWER" || user?.role === "ADMIN") && (
          <SidebarGroup>
            <SidebarGroupLabel>Settings</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild data-testid="nav-settings">
                    <Link href="/settings">
                      <Settings className="w-4 h-4" />
                      <span>Settings</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3">
          <Avatar className="w-8 h-8">
            <AvatarImage src={user?.profileImageUrl || undefined} />
            <AvatarFallback className="bg-primary text-primary-foreground text-sm">
              {user?.firstName?.[0] || user?.email?.[0] || "U"}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">
              {user?.firstName && user?.lastName
                ? `${user.firstName} ${user.lastName}`
                : user?.email}
            </p>
            <p className="text-xs text-muted-foreground capitalize">
              {user?.role?.toLowerCase().replace("_", " ")}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => (window.location.href = "/api/logout")}
            data-testid="button-logout"
          >
            Logout
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
