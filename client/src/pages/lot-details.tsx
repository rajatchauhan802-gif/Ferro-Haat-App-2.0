import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Package } from "lucide-react";
import { Link } from "wouter";
import type { Lot, Grade, CoQ } from "@shared/schema";

export default function LotDetails() {
  const [, params] = useRoute("/lots/:id");
  const lotId = params?.id;

  const { data: lot, isLoading } = useQuery<Lot>({
    queryKey: [`/api/lots/${lotId}`],
  });

  const { data: grade } = useQuery<Grade>({
    queryKey: [`/api/lots/${lotId}/grade`],
    enabled: !!lot && ["GRADED", "PROCESSED", "DISPATCHED"].includes(lot.status),
  });

  const { data: coq } = useQuery<CoQ>({
    queryKey: [`/api/lots/${lotId}/coq`],
    enabled: !!lot && ["GRADED", "PROCESSED", "DISPATCHED"].includes(lot.status),
  });

  const getStatusColor = (status: string) => {
    const colors = {
      CREATED: "bg-blue-100 text-blue-800 border-blue-200",
      SCHEDULED: "bg-purple-100 text-purple-800 border-purple-200",
      IN_TRANSIT: "bg-yellow-100 text-yellow-800 border-yellow-200",
      GATE_IN: "bg-indigo-100 text-indigo-800 border-indigo-200",
      QA_IN_PROGRESS: "bg-orange-100 text-orange-800 border-orange-200",
      GRADED: "bg-green-100 text-green-800 border-green-200",
      PROCESSED: "bg-teal-100 text-teal-800 border-teal-200",
      DISPATCHED: "bg-gray-100 text-gray-800 border-gray-200",
    };
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  const getGradeColor = (gradeValue: string) => {
    const colors = {
      A: "bg-grade-a text-white",
      B: "bg-grade-b text-gray-900",
      C: "bg-grade-c text-white",
      REJECTED: "bg-grade-rejected text-white",
    };
    return colors[gradeValue as keyof typeof colors] || "bg-gray-500 text-white";
  };

  if (isLoading || !lot) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/4"></div>
          <div className="grid gap-4 md:grid-cols-2">
            {[1, 2, 3, 4].map((i) => (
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
        <Link href="/lots">
          <Button variant="ghost" size="sm" className="mb-4" data-testid="button-back">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Lots
          </Button>
        </Link>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-mono" data-testid="text-lot-id">
              LOT-{lot.id.toString().padStart(6, "0")}
            </h1>
            <p className="text-muted-foreground">Lot details and status</p>
          </div>
          <Badge variant="outline" className={`text-base ${getStatusColor(lot.status)}`} data-testid="badge-status">
            {lot.status.replace("_", " ")}
          </Badge>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Source Type:</span>
              <span className="font-medium">{lot.sourceType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Estimated Weight:</span>
              <span className="font-medium font-mono">{lot.estimatedWeight} kg</span>
            </div>
            {lot.actualWeight && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Actual Weight:</span>
                <span className="font-medium font-mono">{lot.actualWeight} kg</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground">Created:</span>
              <span className="font-medium">{new Date(lot.createdAt!).toLocaleString()}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pre-Processing Checklist</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {typeof lot.preProcessingChecklist === "object" && lot.preProcessingChecklist && (
              <>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Depolluted:</span>
                  <span className={lot.preProcessingChecklist.depolluted ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
                    {lot.preProcessingChecklist.depolluted ? "✓ Yes" : "✗ No"}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Segregated:</span>
                  <span className={lot.preProcessingChecklist.segregated ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
                    {lot.preProcessingChecklist.segregated ? "✓ Yes" : "✗ No"}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Sized Correctly:</span>
                  <span className={lot.preProcessingChecklist.sizedCorrectly ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
                    {lot.preProcessingChecklist.sizedCorrectly ? "✓ Yes" : "✗ No"}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">No Sealed Containers:</span>
                  <span className={lot.preProcessingChecklist.noSealedContainers ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
                    {lot.preProcessingChecklist.noSealedContainers ? "✓ Yes" : "✗ No"}
                  </span>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {grade && (
          <Card>
            <CardHeader>
              <CardTitle>Quality Grade</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Badge className={`text-2xl px-6 py-2 ${getGradeColor(grade.grade)}`} data-testid="badge-grade">
                  Grade {grade.grade}
                </Badge>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Rule Version:</span>
                  <span className="font-medium font-mono">{grade.ruleVersion}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Graded At:</span>
                  <span className="font-medium">{new Date(grade.timestamp).toLocaleString()}</span>
                </div>
                {grade.confidence && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Confidence:</span>
                    <span className="font-medium">{(Number(grade.confidence) * 100).toFixed(1)}%</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {coq && (
          <Card>
            <CardHeader>
              <CardTitle>Certificate of Quality</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Batch Number:</span>
                <span className="font-medium font-mono">{coq.batchNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Weight:</span>
                <span className="font-medium font-mono">{coq.weight} kg</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Issued:</span>
                <span className="font-medium">{new Date(coq.issuedAt).toLocaleString()}</span>
              </div>
              {coq.documentUrl && (
                <Button className="w-full mt-4" variant="outline" data-testid="button-download-coq">
                  Download CoQ PDF
                </Button>
              )}
            </CardContent>
          </Card>
        )}
      </div>

      {(!lot.photos || (Array.isArray(lot.photos) && lot.photos.length === 0)) && !grade && !coq && (
        <Card>
          <CardContent className="py-12 text-center">
            <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Lot is being processed</h3>
            <p className="text-muted-foreground">
              Quality testing and grading will be available once the lot reaches the hub
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
