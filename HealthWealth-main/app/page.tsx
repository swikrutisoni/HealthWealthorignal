'use client';

import { useState } from 'react';
import { useHealthwealthData } from '@/hooks/use-healthwealth-data';
import { RetirementCalculator } from '@/components/retirement-calculator';
import { HealthWealthScoreComponent } from '@/components/health-wealth-score';
import { InsuranceGapAnalyzer } from '@/components/insurance-gap-analyzer';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TrendingUp, Heart, AlertCircle, RotateCcw } from 'lucide-react';

export default function Page() {
  const { data, updateData, resetData, isLoaded } = useHealthwealthData();
  const [activeTab, setActiveTab] = useState('retirement');

  if (!isLoaded) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-r-transparent mx-auto mb-4" />
          <p className="text-muted-foreground">Loading your health-wealth profile...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary">
              <Heart className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">HealthWealth</h1>
              <p className="text-xs text-muted-foreground">Your Financial Wellness Partner</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={resetData}
            className="gap-2"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Data
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8 p-6 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-xl border border-primary/20">
          <h2 className="text-3xl font-bold mb-2">Welcome to Your Financial Wellness Dashboard</h2>
          <p className="text-muted-foreground mb-4">
            Understand your retirement readiness, comprehensive health-wealth score, and insurance coverage gaps all in one place.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <TrendingUp className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold">Retirement Planning</p>
                <p className="text-sm text-muted-foreground">Calculate gaps with healthcare buffers</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Heart className="h-5 w-5 text-secondary flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold">Health-Wealth Score</p>
                <p className="text-sm text-muted-foreground">0-100 rating combining finances & health</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold">Insurance Analysis</p>
                <p className="text-sm text-muted-foreground">Identify and close coverage gaps</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto">
            <TabsTrigger value="retirement" className="gap-2">
              <TrendingUp className="h-4 w-4" />
              <span className="hidden sm:inline">Retirement</span>
            </TabsTrigger>
            <TabsTrigger value="health-wealth" className="gap-2">
              <Heart className="h-4 w-4" />
              <span className="hidden sm:inline">Score</span>
            </TabsTrigger>
            <TabsTrigger value="insurance" className="gap-2">
              <AlertCircle className="h-4 w-4" />
              <span className="hidden sm:inline">Insurance</span>
            </TabsTrigger>
          </TabsList>

          {/* Retirement Tab */}
          <TabsContent value="retirement" className="space-y-4">
            <RetirementCalculator
              currentAge={data.currentAge}
              retirementAge={data.retirementAge}
              currentIncome={data.currentIncome}
              currentSavings={data.currentSavings}
              monthlyContribution={data.monthlyContribution}
              investmentReturn={data.investmentReturn}
              inflation={data.inflation}
              onUpdate={updateData}
            />
          </TabsContent>

          {/* Health-Wealth Score Tab */}
          <TabsContent value="health-wealth" className="space-y-4">
            <HealthWealthScoreComponent
              monthlyIncome={data.monthlyIncome}
              totalSavings={data.currentSavings}
              emergencyFund={data.emergencyFund}
              hasHealthInsurance={data.hasHealthInsurance}
              healthInsuranceAmount={data.healthInsurance}
              hasTermInsurance={data.hasTermInsurance}
              termInsuranceAmount={data.termInsurance}
              hasCriticalIllness={data.hasCriticalIllness}
              criticalIllnessAmount={data.criticalIllness}
              annualCheckups={data.annualCheckups}
              fitnessScore={data.fitnessScore}
              onUpdate={updateData}
            />
          </TabsContent>

          {/* Insurance Gap Analyzer Tab */}
          <TabsContent value="insurance" className="space-y-4">
            <InsuranceGapAnalyzer
              monthlyIncome={data.monthlyIncome}
              dependents={data.dependents}
              currentHealthInsurance={data.healthInsurance}
              currentTermInsurance={data.termInsurance}
              currentCriticalIllness={data.criticalIllness}
              hasEmergencyFund={data.hasEmergencyFund}
              yearsToRetirement={data.retirementAge - data.currentAge}
            />
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <div className="mt-16 py-8 border-t text-center text-muted-foreground">
          <p className="text-sm">
            Your data is saved locally on this device. All calculations are based on Indian healthcare inflation and market data.
          </p>
        </div>
      </div>
    </main>
  );
}
