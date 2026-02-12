'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { calculateHealthWealthScore } from '@/lib/calculators';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Heart, DollarSign, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';

interface HealthWealthScoreProps {
  monthlyIncome: number;
  totalSavings: number;
  emergencyFund: number;
  hasHealthInsurance: boolean;
  healthInsuranceAmount: number;
  hasTermInsurance: boolean;
  termInsuranceAmount: number;
  hasCriticalIllness: boolean;
  criticalIllnessAmount: number;
  annualCheckups: number;
  fitnessScore: number;
  onUpdate: (updates: any) => void;
}

export function HealthWealthScoreComponent({
  monthlyIncome,
  totalSavings,
  emergencyFund,
  hasHealthInsurance,
  healthInsuranceAmount,
  hasTermInsurance,
  termInsuranceAmount,
  hasCriticalIllness,
  criticalIllnessAmount,
  annualCheckups,
  fitnessScore,
  onUpdate,
}: HealthWealthScoreProps) {
  const [score, setScore] = useState(calculateHealthWealthScore({
    monthlyIncome,
    totalSavings,
    emergencyFund,
    hasHealthInsurance,
    healthInsuranceAmount,
    hasTermInsurance,
    termInsuranceAmount,
    hasCriticalIllness,
    criticalIllnessAmount,
    annualCheckups,
    fitnessScore,
  }));

  useEffect(() => {
    setScore(calculateHealthWealthScore({
      monthlyIncome,
      totalSavings,
      emergencyFund,
      hasHealthInsurance,
      healthInsuranceAmount,
      hasTermInsurance,
      termInsuranceAmount,
      hasCriticalIllness,
      criticalIllnessAmount,
      annualCheckups,
      fitnessScore,
    }));
  }, [
    monthlyIncome,
    totalSavings,
    emergencyFund,
    hasHealthInsurance,
    healthInsuranceAmount,
    hasTermInsurance,
    termInsuranceAmount,
    hasCriticalIllness,
    criticalIllnessAmount,
    annualCheckups,
    fitnessScore,
  ]);

  const getScoreColor = (value: number) => {
    if (value >= 80) return 'text-green-600';
    if (value >= 60) return 'text-blue-600';
    if (value >= 40) return 'text-yellow-600';
    return 'text-orange-600';
  };

  const getScoreBgColor = (value: number) => {
    if (value >= 80) return 'bg-green-50 border-green-200';
    if (value >= 60) return 'bg-blue-50 border-blue-200';
    if (value >= 40) return 'bg-yellow-50 border-yellow-200';
    return 'bg-orange-50 border-orange-200';
  };

  const ScoreCircle = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center gap-2">
      <div className={`w-20 h-20 rounded-full flex items-center justify-center border-4 ${getScoreBgColor(value)}`}>
        <span className={`text-2xl font-bold ${getScoreColor(value)}`}>{value}</span>
      </div>
      <p className="text-sm font-medium text-center">{label}</p>
    </div>
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Dynamic Health-Wealth Score
          </CardTitle>
          <CardDescription>
            Your comprehensive financial and health wellness rating
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Overall Score Display */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 place-items-center py-6 border-y">
            <ScoreCircle value={score.overallScore} label="Overall" />
            <ScoreCircle value={score.financialScore} label="Financial" />
            <ScoreCircle value={score.insuranceScore} label="Insurance" />
            <ScoreCircle value={score.healthScore} label="Health" />
          </div>

          {/* Financial Metrics */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <DollarSign className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">Financial Wellness</h3>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-2">
                  <Label>Monthly Income (₹)</Label>
                  <span className="text-sm font-medium">₹{monthlyIncome.toLocaleString()}</span>
                </div>
                <Slider
                  value={[monthlyIncome]}
                  onValueChange={(val) => onUpdate({ monthlyIncome: val[0] })}
                  min={50000}
                  max={500000}
                  step={10000}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <Label>Total Savings (₹)</Label>
                  <span className="text-sm font-medium">₹{totalSavings.toLocaleString()}</span>
                </div>
                <Slider
                  value={[totalSavings]}
                  onValueChange={(val) => onUpdate({ totalSavings: val[0] })}
                  min={0}
                  max={5000000}
                  step={50000}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <Label>Emergency Fund (₹)</Label>
                  <span className="text-sm font-medium">₹{emergencyFund.toLocaleString()}</span>
                </div>
                <Slider
                  value={[emergencyFund]}
                  onValueChange={(val) => onUpdate({ emergencyFund: val[0], hasEmergencyFund: val[0] > monthlyIncome * 3 })}
                  min={0}
                  max={1000000}
                  step={50000}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Insurance Coverage */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Heart className="h-5 w-5 text-red-500" />
              <h3 className="font-semibold">Insurance Coverage</h3>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 border rounded-lg">
                <Checkbox
                  checked={hasHealthInsurance}
                  onCheckedChange={(checked) => onUpdate({ hasHealthInsurance: !!checked })}
                />
                <div className="flex-1">
                  <p className="font-medium text-sm">Health Insurance</p>
                  <p className="text-xs text-muted-foreground">₹{healthInsuranceAmount.toLocaleString()}</p>
                </div>
              </div>

              {hasHealthInsurance && (
                <div>
                  <Label className="text-xs">Health Insurance Amount (₹)</Label>
                  <Slider
                    value={[healthInsuranceAmount]}
                    onValueChange={(val) => onUpdate({ healthInsuranceAmount: val[0] })}
                    min={100000}
                    max={2000000}
                    step={100000}
                    className="w-full mt-1"
                  />
                </div>
              )}

              <div className="flex items-center gap-3 p-3 border rounded-lg">
                <Checkbox
                  checked={hasTermInsurance}
                  onCheckedChange={(checked) => onUpdate({ hasTermInsurance: !!checked })}
                />
                <div className="flex-1">
                  <p className="font-medium text-sm">Term Insurance</p>
                  <p className="text-xs text-muted-foreground">₹{termInsuranceAmount.toLocaleString()}</p>
                </div>
              </div>

              {hasTermInsurance && (
                <div>
                  <Label className="text-xs">Term Insurance Amount (₹)</Label>
                  <Slider
                    value={[termInsuranceAmount]}
                    onValueChange={(val) => onUpdate({ termInsuranceAmount: val[0] })}
                    min={500000}
                    max={5000000}
                    step={100000}
                    className="w-full mt-1"
                  />
                </div>
              )}

              <div className="flex items-center gap-3 p-3 border rounded-lg">
                <Checkbox
                  checked={hasCriticalIllness}
                  onCheckedChange={(checked) => onUpdate({ hasCriticalIllness: !!checked })}
                />
                <div className="flex-1">
                  <p className="font-medium text-sm">Critical Illness Cover</p>
                  <p className="text-xs text-muted-foreground">₹{criticalIllnessAmount.toLocaleString()}</p>
                </div>
              </div>

              {hasCriticalIllness && (
                <div>
                  <Label className="text-xs">Critical Illness Amount (₹)</Label>
                  <Slider
                    value={[criticalIllnessAmount]}
                    onValueChange={(val) => onUpdate({ criticalIllnessAmount: val[0] })}
                    min={500000}
                    max={3000000}
                    step={100000}
                    className="w-full mt-1"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Health Metrics */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Heart className="h-5 w-5 text-pink-500" />
              <h3 className="font-semibold">Health Lifestyle</h3>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-2">
                  <Label>Annual Health Checkups: {annualCheckups}</Label>
                </div>
                <Slider
                  value={[annualCheckups]}
                  onValueChange={(val) => onUpdate({ annualCheckups: val[0] })}
                  min={0}
                  max={4}
                  step={1}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <Label>Fitness Level: {fitnessScore}/100</Label>
                </div>
                <Slider
                  value={[fitnessScore]}
                  onValueChange={(val) => onUpdate({ fitnessScore: val[0] })}
                  min={0}
                  max={100}
                  step={5}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Score Breakdown */}
          <div className="p-4 bg-muted rounded-lg space-y-2 text-sm">
            <p className="font-semibold mb-3">Score Breakdown</p>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries({
                'Savings Ratio': score.breakdown.savings,
                'Investment': score.breakdown.investmentDiversity,
                'Emergency Fund': score.breakdown.emergencyFund,
                'Health Insurance': score.breakdown.healthInsurance,
                'Term Insurance': score.breakdown.termInsurance,
                'Critical Illness': score.breakdown.criticalIllness,
                'Checkups': score.breakdown.checkups,
                'Fitness': score.breakdown.fitnessLevel,
              }).map(([key, value]) => (
                <div key={key} className="flex justify-between">
                  <span className="text-muted-foreground">{key}:</span>
                  <span className="font-semibold">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
