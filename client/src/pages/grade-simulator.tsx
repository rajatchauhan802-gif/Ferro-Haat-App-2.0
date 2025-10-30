import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Calculator, TrendingUp, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";

interface GradeResult {
  grade: "A" | "B" | "C" | "REJECTED";
  reasons: string[];
  estimatedPrice: number;
  priceBreakdown: {
    basePrice: number;
    gradePremium: number;
    total: number;
  };
  recommendations: string[];
}

export default function GradeSimulator() {
  const [chemistry, setChemistry] = useState({
    cu: 0,
    sn: 0,
    ni: 0,
    cr: 0,
    mo: 0,
  });

  const [physical, setPhysical] = useState({
    bulkDensity: 0, // lb/ft³
    moisture: 0,
  });

  const [contaminants, setContaminants] = useState({
    coatings: false,
    galvanized: false,
    paint: false,
    oil: false,
    plastic: false,
    rubber: false,
  });

  const [preProcessing, setPreProcessing] = useState({
    depolluted: false,
    segregated: false,
    sizedCorrectly: false,
    noSealedContainers: false,
  });

  const [weight, setWeight] = useState(1000); // kg
  const [result, setResult] = useState<GradeResult | null>(null);

  const calculateGrade = (): GradeResult => {
    const reasons: string[] = [];
    const recommendations: string[] = [];
    let grade: "A" | "B" | "C" | "REJECTED" = "A";

    // Calculate combined residuals
    const combinedResiduals = chemistry.cu + chemistry.sn + chemistry.ni + chemistry.cr + chemistry.mo;

    // Base price per tonne (example: ₹15,000 per tonne)
    const basePricePerTonne = 15000;
    let gradePremium = 0;

    // Check for Grade A
    if (
      chemistry.cu < 0.06 &&
      chemistry.sn < 0.02 &&
      combinedResiduals < 0.25 &&
      physical.bulkDensity > 85 &&
      !Object.values(contaminants).some((c) => c) &&
      Object.values(preProcessing).every((p) => p)
    ) {
      grade = "A";
      gradePremium = 0.15; // +15% premium for Grade A
      reasons.push("✓ Excellent chemistry profile (Cu < 0.06%, Sn < 0.02%)");
      reasons.push("✓ High bulk density (>85 lb/ft³)");
      reasons.push("✓ Zero contaminants");
      reasons.push("✓ Complete pre-processing");
    }
    // Check for Grade B
    else if (
      chemistry.cu < 0.15 &&
      chemistry.sn < 0.05 &&
      combinedResiduals < 0.50 &&
      physical.bulkDensity >= 70 &&
      physical.bulkDensity <= 85
    ) {
      grade = "B";
      gradePremium = 0.05; // +5% premium for Grade B
      reasons.push("✓ Good chemistry profile (Cu < 0.15%, Sn < 0.05%)");
      reasons.push("✓ Moderate bulk density (70-85 lb/ft³)");
      
      if (chemistry.cu < 0.06 && chemistry.sn < 0.02) {
        recommendations.push("→ Improve bulk density to >85 lb/ft³ to achieve Grade A");
      }
      if (Object.values(contaminants).some((c) => c)) {
        recommendations.push("→ Remove contaminants to improve grade");
      }
    }
    // Check for Grade C
    else if (
      chemistry.cu < 0.30 &&
      chemistry.sn < 0.08 &&
      combinedResiduals < 0.60 &&
      physical.bulkDensity >= 60 &&
      physical.bulkDensity <= 70
    ) {
      grade = "C";
      gradePremium = -0.10; // -10% discount for Grade C
      reasons.push("⚠ Acceptable chemistry profile (Cu < 0.30%, Sn < 0.08%)");
      reasons.push("⚠ Lower bulk density (60-70 lb/ft³)");
      
      if (chemistry.cu >= 0.15) {
        recommendations.push("→ Reduce copper content to <0.15% for Grade B");
      }
      if (chemistry.sn >= 0.05) {
        recommendations.push("→ Reduce tin content to <0.05% for Grade B");
      }
      recommendations.push("→ Consider shearing/baling to improve density");
    }
    // Rejected
    else {
      grade = "REJECTED";
      gradePremium = -0.30; // -30% discount for rejected material
      
      if (chemistry.cu >= 0.30) {
        reasons.push("✗ Copper content too high (≥0.30%)");
        recommendations.push("→ Requires advanced processing to reduce copper");
      }
      if (chemistry.sn >= 0.08) {
        reasons.push("✗ Tin content too high (≥0.08%)");
        recommendations.push("→ Requires advanced processing to reduce tin");
      }
      if (combinedResiduals >= 0.60) {
        reasons.push("✗ Combined residuals too high (≥0.60%)");
      }
      if (physical.bulkDensity < 60) {
        reasons.push("✗ Bulk density too low (<60 lb/ft³)");
        recommendations.push("→ Requires shearing/shredding to improve density");
      }
    }

    // Pre-processing warnings
    if (!preProcessing.depolluted) {
      recommendations.push("⚠ Complete depollution (remove fluids, batteries) before submission");
    }
    if (!preProcessing.noSealedContainers) {
      recommendations.push("⚠ CRITICAL: Remove all sealed containers - mandatory safety requirement");
    }

    // Price calculation
    const weightInTonnes = weight / 1000;
    const basePrice = basePricePerTonne * weightInTonnes;
    const premiumAmount = basePrice * gradePremium;
    const totalPrice = basePrice + premiumAmount;

    return {
      grade,
      reasons,
      estimatedPrice: Math.round(totalPrice),
      priceBreakdown: {
        basePrice: Math.round(basePrice),
        gradePremium: Math.round(premiumAmount),
        total: Math.round(totalPrice),
      },
      recommendations,
    };
  };

  const handleSimulate = () => {
    const gradeResult = calculateGrade();
    setResult(gradeResult);
  };

  const getGradeColor = (grade: string) => {
    const colors = {
      A: "bg-grade-a text-white",
      B: "bg-grade-b text-gray-900",
      C: "bg-grade-c text-white",
      REJECTED: "bg-grade-rejected text-white",
    };
    return colors[grade as keyof typeof colors] || "bg-gray-500 text-white";
  };

  const getGradeIcon = (grade: string) => {
    if (grade === "A") return <CheckCircle2 className="w-8 h-8" />;
    if (grade === "REJECTED") return <AlertTriangle className="w-8 h-8" />;
    return <TrendingUp className="w-8 h-8" />;
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold" data-testid="text-simulator-title">Grade Simulator</h1>
        <p className="text-muted-foreground">
          Preview your expected grade and pricing before submitting a lot
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input Section */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Chemistry Analysis</CardTitle>
              <CardDescription>Enter element percentages (%)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="cu">Copper (Cu)</Label>
                  <Input
                    id="cu"
                    type="number"
                    step="0.01"
                    value={chemistry.cu}
                    onChange={(e) => setChemistry({ ...chemistry, cu: parseFloat(e.target.value) || 0 })}
                    data-testid="input-cu"
                  />
                </div>
                <div>
                  <Label htmlFor="sn">Tin (Sn)</Label>
                  <Input
                    id="sn"
                    type="number"
                    step="0.01"
                    value={chemistry.sn}
                    onChange={(e) => setChemistry({ ...chemistry, sn: parseFloat(e.target.value) || 0 })}
                    data-testid="input-sn"
                  />
                </div>
                <div>
                  <Label htmlFor="ni">Nickel (Ni)</Label>
                  <Input
                    id="ni"
                    type="number"
                    step="0.01"
                    value={chemistry.ni}
                    onChange={(e) => setChemistry({ ...chemistry, ni: parseFloat(e.target.value) || 0 })}
                    data-testid="input-ni"
                  />
                </div>
                <div>
                  <Label htmlFor="cr">Chromium (Cr)</Label>
                  <Input
                    id="cr"
                    type="number"
                    step="0.01"
                    value={chemistry.cr}
                    onChange={(e) => setChemistry({ ...chemistry, cr: parseFloat(e.target.value) || 0 })}
                    data-testid="input-cr"
                  />
                </div>
                <div className="col-span-2">
                  <Label htmlFor="mo">Molybdenum (Mo)</Label>
                  <Input
                    id="mo"
                    type="number"
                    step="0.01"
                    value={chemistry.mo}
                    onChange={(e) => setChemistry({ ...chemistry, mo: parseFloat(e.target.value) || 0 })}
                    data-testid="input-mo"
                  />
                </div>
              </div>
              <div className="pt-2 text-sm text-muted-foreground">
                Combined residuals: {(chemistry.cu + chemistry.sn + chemistry.ni + chemistry.cr + chemistry.mo).toFixed(2)}%
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Physical Properties</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="density">Bulk Density (lb/ft³)</Label>
                <Input
                  id="density"
                  type="number"
                  step="1"
                  value={physical.bulkDensity}
                  onChange={(e) => setPhysical({ ...physical, bulkDensity: parseFloat(e.target.value) || 0 })}
                  data-testid="input-density"
                />
              </div>
              <div>
                <Label htmlFor="weight">Estimated Weight (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(parseInt(e.target.value) || 0)}
                  data-testid="input-weight"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Contaminants</CardTitle>
              <CardDescription>Check if any contaminants are present</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {Object.entries(contaminants).map(([key, value]) => (
                <div key={key} className="flex items-center space-x-3">
                  <Checkbox
                    checked={value}
                    onCheckedChange={(checked) =>
                      setContaminants({ ...contaminants, [key]: checked as boolean })
                    }
                    data-testid={`checkbox-contaminant-${key}`}
                  />
                  <Label className="font-normal capitalize">{key}</Label>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pre-Processing</CardTitle>
              <CardDescription>Confirm completion of pre-processing steps</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {Object.entries(preProcessing).map(([key, value]) => (
                <div key={key} className="flex items-center space-x-3">
                  <Checkbox
                    checked={value}
                    onCheckedChange={(checked) =>
                      setPreProcessing({ ...preProcessing, [key]: checked as boolean })
                    }
                    data-testid={`checkbox-preprocessing-${key}`}
                  />
                  <Label className="font-normal">
                    {key === "depolluted" && "Depolluted"}
                    {key === "segregated" && "Segregated"}
                    {key === "sizedCorrectly" && "Sized Correctly"}
                    {key === "noSealedContainers" && "No Sealed Containers"}
                  </Label>
                </div>
              ))}
            </CardContent>
          </Card>

          <Button onClick={handleSimulate} className="w-full" size="lg" data-testid="button-simulate">
            <Calculator className="w-4 h-4 mr-2" />
            Calculate Grade & Price
          </Button>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          {result ? (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>Estimated Grade</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4">
                    <Badge className={`text-3xl px-8 py-4 ${getGradeColor(result.grade)}`} data-testid="badge-estimated-grade">
                      {getGradeIcon(result.grade)}
                      <span className="ml-3">Grade {result.grade}</span>
                    </Badge>
                  </div>
                  <div className="mt-6 space-y-2">
                    {result.reasons.map((reason, index) => (
                      <div key={index} className="text-sm" data-testid={`text-reason-${index}`}>
                        {reason}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Price Estimate</CardTitle>
                  <CardDescription>Based on current market rates</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-4xl font-bold text-primary" data-testid="text-estimated-price">
                    ₹{result.estimatedPrice.toLocaleString("en-IN")}
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Base Price:</span>
                      <span className="font-medium">₹{result.priceBreakdown.basePrice.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Grade Adjustment:</span>
                      <span className={`font-medium ${result.priceBreakdown.gradePremium >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {result.priceBreakdown.gradePremium >= 0 ? '+' : ''}
                        ₹{result.priceBreakdown.gradePremium.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="border-t pt-2 flex justify-between">
                      <span className="font-medium">Total Estimated:</span>
                      <span className="font-bold">₹{result.priceBreakdown.total.toLocaleString("en-IN")}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {result.recommendations.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Recommendations</CardTitle>
                    <CardDescription>How to improve your grade</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {result.recommendations.map((rec, index) => (
                        <Alert key={index} data-testid={`alert-recommendation-${index}`}>
                          <AlertDescription>{rec}</AlertDescription>
                        </Alert>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              <Alert>
                <AlertDescription>
                  This is an estimate only. Final grade and pricing will be determined after laboratory testing and quality inspection at the hub.
                </AlertDescription>
              </Alert>
            </>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <Calculator className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Enter your lot specifications and click "Calculate Grade & Price" to see the estimated results
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
