import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings as SettingsIcon } from "lucide-react";

export default function Settings() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold" data-testid="text-settings-title">Settings</h1>
        <p className="text-muted-foreground">System configuration and preferences</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>System Settings</CardTitle>
          <CardDescription>Configure platform parameters and preferences</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12" data-testid="empty-state-settings">
            <SettingsIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Settings coming soon</h3>
            <p className="text-muted-foreground">
              System configuration options will be available here
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
