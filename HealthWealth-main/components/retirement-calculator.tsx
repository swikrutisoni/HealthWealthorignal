'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { calculateRetirementScenario, type RetirementResult } from '@/lib/calculators';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowRight, TrendingUp, AlertCircle } from 'lucide-react';

interface RetirementCalculatorProps {
  currentAge: number;
  retirementAge: number;
  currentIncome: number;
  currentSavings: number;
  monthlyContribution: number;
  investmentReturn: number;
  inflation: number;
  onUpdate: (updates: any) => void;
}

export function RetirementCalculator({
  currentAge,
  retirementAge,
  currentIncome,
  currentSavings,
  monthlyContribution,
  investmentReturn,
  inflation,
  onUpdate,
}: RetirementCalculatorProps) {
  const result = calculateRetirementScenario({
    currentAge,
    retirementAge,
    currentIncome,
    currentSavings,
    monthlyContribution,
    investmentReturn,
    inflation,
    lifeExpectancy: 80,
    lifeExpectancyYears: 80 - currentAge,
  });

  const formatCurrency = (value: number) => {
    if (value >= 10000000) {
      return `₹${(value / 10000000).toFixed(1)}Cr`;
    }
    if (value >= 100000) {
      return `₹${(value / 100000).toFixed(1)}L`;
    }
    return `₹${value.toLocaleString()}`;
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low':
        return 'text-green-600';
      case 'medium':
        return 'text-yellow-600';
      case 'high':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Retirement Reality Check
          </CardTitle>
          <CardDescription>
            Plan your retirement with healthcare cost buffers
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Input Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Current Age: {currentAge} years</Label>
              <Slider
                value={[currentAge]}
                onValueChange={(val) => onUpdate({ currentAge: val[0] })}
                min={25}
                max={60}
                step={1}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label>Retirement Age: {retirementAge} years</Label>
              <Slider
                value={[retirementAge]}
                onValueChange={(val) => onUpdate({ retirementAge: val[0] })}
                min={currentAge + 1}
                max={75}
                step={1}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="income">Annual Income (₹)</Label>
              <Input
                id="income"
                type="number"
                value={currentIncome}
                onChange={(e) => onUpdate({ currentIncome: Number(e.target.value), monthlyIncome: Number(e.target.value) / 12 })}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="savings">Current Savings (₹)</Label>
              <Input
                id="savings"
                type="number"
                value={currentSavings}
                onChange={(e) => onUpdate({ currentSavings: Number(e.target.value) })}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label>Monthly Contribution: {formatCurrency(monthlyContribution)}</Label>
              <Slider
                value={[monthlyContribution]}
                onValueChange={(val) => onUpdate({ monthlyContribution: val[0] })}
                min={0}
                max={100000}
                step={1000}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label>Investment Return: {(investmentReturn * 100).toFixed(1)}%</Label>
              <Slider
                value={[investmentReturn * 100]}
                onValueChange={(val) => onUpdate({ investmentReturn: val[0] / 100 })}
                min={5}
                max={20}
                step={0.5}
                className="w-full"
              />
            </div>
          </div>

          {/* Results */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Years to Retirement</p>
              <p className="text-2xl font-bold">{result.yearsToRetirement} years</p>
            </div>

            <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Projected Savings</p>
              <p className="text-2xl font-bold">{formatCurrency(result.projectedSavings)}</p>
            </div>

            <div className="bg-gradient-to-br from-accent/10 to-accent/5 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Annual Retirement Expenses</p>
              <p className="text-2xl font-bold">{formatCurrency(result.annualRetirementExpenses)}</p>
            </div>

            <div className="bg-gradient-to-br from-orange-500/10 to-orange-500/5 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Healthcare Buffer (by 75)</p>
              <p className="text-2xl font-bold">{formatCurrency(result.healthcareBufferAt75)}</p>
            </div>
          </div>

          {/* Gap Analysis */}
          <div className={`p-4 rounded-lg border-2 ${
            result.isOnTrack
              ? 'border-green-200 bg-green-50'
              : 'border-orange-200 bg-orange-50'
          }`}>
            <div className="flex items-start gap-3">
              <AlertCircle className={`h-5 w-5 flex-shrink-0 mt-0.5 ${result.isOnTrack ? 'text-green-600' : 'text-orange-600'}`} />
              <div className="flex-1">
                <p className={`font-semibold ${result.isOnTrack ? 'text-green-900' : 'text-orange-900'}`}>
                  {result.isOnTrack ? 'On Track!' : 'Gap Identified'}
                </p>
                <div className="space-y-2 mt-2 text-sm">
                  <div className="flex justify-between">
                    <span className={result.isOnTrack ? 'text-green-800' : 'text-orange-800'}>Total Needed:</span>
                    <span className="font-semibold">{formatCurrency(result.totalNeeded)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={result.isOnTrack ? 'text-green-800' : 'text-orange-800'}>Retirement Gap:</span>
                    <span className="font-semibold text-red-600">{formatCurrency(result.gap)}</span>
                  </div>
                  {result.gap > 0 && (
                    <div className="flex justify-between pt-2 border-t border-orange-200">
                      <span className={result.isOnTrack ? 'text-green-800' : 'text-orange-800'}>Required Monthly:</span>
                      <span className="font-semibold">{formatCurrency(result.requiredMonthlyContribution)}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Risk Level */}
          <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
            <span className="text-sm font-medium">Risk Level:</span>
            <span className={`text-lg font-bold capitalize ${getRiskColor(result.riskLevel)}`}>
              {result.riskLevel}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
