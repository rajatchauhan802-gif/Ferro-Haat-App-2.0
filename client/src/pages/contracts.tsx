import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText } from "lucide-react";
import type { Contract } from "@shared/schema";

export default function Contracts() {
  const { data: contracts = [], isLoading } = useQuery<Contract[]>({
    queryKey: ["/api/contracts"],
  });

  const getStatusColor = (status: string) => {
    const colors = {
      DRAFT: "bg-gray-100 text-gray-800 border-gray-200",
      ACTIVE: "bg-green-100 text-green-800 border-green-200",
      EXPIRED: "bg-yellow-100 text-yellow-800 border-yellow-200",
      TERMINATED: "bg-red-100 text-red-800 border-red-200",
    };
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  const getTypeLabel = (type: string) => {
    const labels = {
      LTA: "Long-Term Agreement",
      CDC: "Committed Delivery Contract",
      SPOT: "Spot Purchase",
    };
    return labels[type as keyof typeof labels] || type;
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/4"></div>
          <div className="grid gap-4">
            {[1, 2, 3].map((i) => (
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
        <h1 className="text-3xl font-bold" data-testid="text-contracts-title">Contracts</h1>
        <p className="text-muted-foreground">Your supply agreements and terms</p>
      </div>

      {contracts.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No contracts yet</h3>
            <p className="text-muted-foreground">
              Contracts will appear here once they are created by the control tower
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6">
          {contracts.map((contract) => (
            <Card key={contract.id} data-testid={`contract-card-${contract.id}`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="font-mono" data-testid={`text-contract-id-${contract.id}`}>
                      CONTRACT-{contract.id.toString().padStart(4, "0")}
                    </CardTitle>
                    <CardDescription>{getTypeLabel(contract.type)}</CardDescription>
                  </div>
                  <Badge variant="outline" className={getStatusColor(contract.status)} data-testid={`badge-status-${contract.id}`}>
                    {contract.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Contract Period</p>
                    <p className="font-medium">
                      {new Date(contract.startDate).toLocaleDateString()} -{" "}
                      {new Date(contract.endDate).toLocaleDateString()}
                    </p>
                  </div>
                  {typeof contract.quantityCommitment === "object" && contract.quantityCommitment && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Monthly Commitment</p>
                      <p className="font-medium font-mono">
                        {contract.quantityCommitment.monthly} tonnes
                        {contract.quantityCommitment.tolerance && ` (±${contract.quantityCommitment.tolerance}%)`}
                      </p>
                    </div>
                  )}
                  {typeof contract.indexLink === "object" && contract.indexLink && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Price Index</p>
                      <p className="font-medium">{contract.indexLink.source}</p>
                    </div>
                  )}
                  {typeof contract.paymentTerms === "object" && contract.paymentTerms && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Payment Terms</p>
                      <p className="font-medium">
                        Grade A: {contract.paymentTerms.gradeA}, Grade B: {contract.paymentTerms.gradeB}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
