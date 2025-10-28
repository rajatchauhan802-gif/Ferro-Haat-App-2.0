import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ClipboardCheck, FlaskConical } from "lucide-react";
import type { Lot, QualityTest } from "@shared/schema";

export default function QualityTesting() {
  const { data: pendingLots = [], isLoading: lotsLoading } = useQuery<Lot[]>({
    queryKey: ["/api/qa/pending"],
  });

  const { data: recentTests = [], isLoading: testsLoading } = useQuery<QualityTest[]>({
    queryKey: ["/api/qa/tests"],
  });

  const getGradeColor = (grade: string) => {
    const colors = {
      A: "bg-grade-a text-white",
      B: "bg-grade-b text-gray-900",
      C: "bg-grade-c text-white",
      REJECTED: "bg-grade-rejected text-white",
    };
    return colors[grade as keyof typeof colors] || "bg-gray-500 text-white";
  };

  if (lotsLoading || testsLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/4"></div>
          <div className="grid gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold" data-testid="text-qa-title">Quality Testing</h1>
        <p className="text-muted-foreground">Perform chemistry analysis and grade assignments</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Pending Tests</CardTitle>
            <CardDescription>Lots awaiting quality assessment</CardDescription>
          </CardHeader>
          <CardContent>
            {pendingLots.length === 0 ? (
              <div className="text-center py-8">
                <ClipboardCheck className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-sm text-muted-foreground">No pending tests</p>
              </div>
            ) : (
              <div className="space-y-3">
                {pendingLots.map((lot) => (
                  <div
                    key={lot.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg"
                    data-testid={`pending-lot-${lot.id}`}
                  >
                    <div>
                      <p className="font-mono font-medium" data-testid={`text-lot-id-${lot.id}`}>
                        LOT-{lot.id.toString().padStart(6, "0")}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {lot.sourceType} • {lot.actualWeight || lot.estimatedWeight} kg
                      </p>
                    </div>
                    <Button size="sm" data-testid={`button-test-${lot.id}`}>
                      <FlaskConical className="w-4 h-4 mr-2" />
                      Start Test
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Tests</CardTitle>
            <CardDescription>Completed quality assessments</CardDescription>
          </CardHeader>
          <CardContent>
            {recentTests.length === 0 ? (
              <div className="text-center py-8">
                <FlaskConical className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-sm text-muted-foreground">No tests completed yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentTests.map((test) => (
                  <div
                    key={test.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg"
                    data-testid={`test-card-${test.id}`}
                  >
                    <div className="flex-1">
                      <p className="font-mono font-medium mb-2">Test #{test.id}</p>
                      {typeof test.chemistryAnalysis === "object" && test.chemistryAnalysis && (
                        <div className="grid grid-cols-4 gap-2 text-xs">
                          <div>
                            <span className="text-muted-foreground">Cu:</span>{" "}
                            <span className="font-mono">{test.chemistryAnalysis.cu}%</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Sn:</span>{" "}
                            <span className="font-mono">{test.chemistryAnalysis.sn}%</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Ni:</span>{" "}
                            <span className="font-mono">{test.chemistryAnalysis.ni}%</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Cr:</span>{" "}
                            <span className="font-mono">{test.chemistryAnalysis.cr}%</span>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground mb-1">
                        {new Date(test.timestamp).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
