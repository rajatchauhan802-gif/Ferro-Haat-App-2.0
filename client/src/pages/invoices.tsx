import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Receipt, TrendingDown, TrendingUp } from "lucide-react";
import type { Invoice } from "@shared/schema";

export default function Invoices() {
  const { data: invoices = [], isLoading } = useQuery<Invoice[]>({
    queryKey: ["/api/invoices"],
  });

  const getEscrowColor = (status: string) => {
    const colors = {
      PENDING: "bg-yellow-100 text-yellow-800 border-yellow-200",
      RELEASED: "bg-green-100 text-green-800 border-green-200",
      DISPUTED: "bg-red-100 text-red-800 border-red-200",
      RELEASED_PARTIAL: "bg-blue-100 text-blue-800 border-blue-200",
    };
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/4"></div>
          <div className="grid gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-32 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const totalPending = invoices
    .filter((inv) => !inv.paymentDate)
    .reduce((sum, inv) => sum + Number(inv.totalAmount), 0);

  const totalPaid = invoices
    .filter((inv) => inv.paymentDate)
    .reduce((sum, inv) => sum + Number(inv.totalAmount), 0);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold" data-testid="text-invoices-title">Invoices</h1>
        <p className="text-muted-foreground">Track your payments and escrow status</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Pending</CardTitle>
            <TrendingUp className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600" data-testid="text-total-pending">
              ₹{totalPending.toLocaleString("en-IN")}
            </div>
            <p className="text-xs text-muted-foreground">
              {invoices.filter((inv) => !inv.paymentDate).length} invoice(s)
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Paid</CardTitle>
            <TrendingDown className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600" data-testid="text-total-paid">
              ₹{totalPaid.toLocaleString("en-IN")}
            </div>
            <p className="text-xs text-muted-foreground">
              {invoices.filter((inv) => inv.paymentDate).length} invoice(s)
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Invoices</CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-invoices">
              {invoices.length}
            </div>
            <p className="text-xs text-muted-foreground">Lifetime</p>
          </CardContent>
        </Card>
      </div>

      {invoices.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Receipt className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No invoices yet</h3>
            <p className="text-muted-foreground">
              Invoices will be generated after lots are graded and CoQ is issued
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {invoices.map((invoice) => (
            <Card key={invoice.id} data-testid={`invoice-card-${invoice.id}`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="font-mono" data-testid={`text-invoice-number-${invoice.id}`}>
                      {invoice.invoiceNumber}
                    </CardTitle>
                    <CardDescription>
                      Created: {new Date(invoice.createdAt!).toLocaleDateString()}
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <Badge
                      variant="outline"
                      className={getEscrowColor(invoice.escrowStatus)}
                      data-testid={`badge-escrow-${invoice.id}`}
                    >
                      {invoice.escrowStatus.replace("_", " ")}
                    </Badge>
                    {invoice.paymentDate && (
                      <p className="text-xs text-green-600 mt-1">
                        Paid: {new Date(invoice.paymentDate).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Total Amount</p>
                    <p className="text-2xl font-bold" data-testid={`text-amount-${invoice.id}`}>
                      ₹{Number(invoice.totalAmount).toLocaleString("en-IN")}
                    </p>
                  </div>
                  {!invoice.paymentDate && (
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Payment Due</p>
                      <p className="font-medium">
                        {new Date(invoice.paymentDueDate).toLocaleDateString()}
                      </p>
                    </div>
                  )}
                </div>

                {typeof invoice.escrowMilestones === "object" && invoice.escrowMilestones && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-sm font-medium mb-2">Escrow Milestones</p>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground mb-1">Gate In</p>
                        <p className={invoice.escrowMilestones.gateIn?.completed ? "text-green-600" : ""}>
                          {invoice.escrowMilestones.gateIn?.completed ? "✓ Completed" : "Pending"}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">QA Complete</p>
                        <p className={invoice.escrowMilestones.qaComplete?.completed ? "text-green-600" : ""}>
                          {invoice.escrowMilestones.qaComplete?.completed ? "✓ Completed" : "Pending"}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">CoQ Issued</p>
                        <p className={invoice.escrowMilestones.coqIssued?.completed ? "text-green-600" : ""}>
                          {invoice.escrowMilestones.coqIssued?.completed ? "✓ Completed" : "Pending"}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
