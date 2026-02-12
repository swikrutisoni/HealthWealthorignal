'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { analyzeInsuranceGaps } from '@/lib/calculators';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, AlertTriangle, Info, CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

interface InsuranceGapAnalyzerProps {
  monthlyIncome: number;
  dependents: number;
  currentHealthInsurance: number;
  currentTermInsurance: number;
  currentCriticalIllness: number;
  hasEmergencyFund: boolean;
  yearsToRetirement: number;
}

export function InsuranceGapAnalyzer({
  monthlyIncome,
  dependents,
  currentHealthInsurance,
  currentTermInsurance,
  currentCriticalIllness,
  hasEmergencyFund,
  yearsToRetirement,
}: InsuranceGapAnalyzerProps) {
  const [gaps, setGaps] = useState<any[]>([]);

  useEffect(() => {
    const analyzedGaps = analyzeInsuranceGaps({
      monthlyIncome,
      dependents,
      currentHealthInsurance,
      currentTermInsurance,
      currentCriticalIllness,
      hasEmergencyFund,
      yearsToRetirement,
    });
    setGaps(analyzedGaps);
  }, [
    monthlyIncome,
    dependents,
    currentHealthInsurance,
    currentTermInsurance,
    currentCriticalIllness,
    hasEmergencyFund,
    yearsToRetirement,
  ]);

  const formatCurrency = (value: number) => {
    if (value >= 10000000) {
      return `₹${(value / 10000000).toFixed(1)}Cr`;
    }
    if (value >= 100000) {
      return `₹${(value / 100000).toFixed(1)}L`;
    }
    return `₹${value.toLocaleString()}`;
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'critical':
        return <AlertCircle className="h-5 w-5 text-red-600" />;
      case 'high':
        return <AlertTriangle className="h-5 w-5 text-orange-600" />;
      case 'medium':
        return <Info className="h-5 w-5 text-blue-600" />;
      case 'low':
        return <CheckCircle2 className="h-5 w-5 text-green-600" />;
      default:
        return <Info className="h-5 w-5" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'border-red-200 bg-red-50';
      case 'high':
        return 'border-orange-200 bg-orange-50';
      case 'medium':
        return 'border-blue-200 bg-blue-50';
      case 'low':
        return 'border-green-200 bg-green-50';
      default:
        return 'border-gray-200 bg-gray-50';
    }
  };

  const getPriorityBadgeColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'bg-red-100 text-red-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'medium':
        return 'bg-blue-100 text-blue-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const criticalGaps = gaps.filter((g) => g.priority === 'critical');
  const highGaps = gaps.filter((g) => g.priority === 'high');

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5" />
            Insurance Gap Analyzer
          </CardTitle>
          <CardDescription>
            Identify coverage gaps and get personalized recommendations
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600 font-medium mb-1">Critical Gaps</p>
              <p className="text-3xl font-bold text-red-700">{criticalGaps.length}</p>
            </div>

            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <p className="text-sm text-orange-600 font-medium mb-1">High Priority</p>
              <p className="text-3xl font-bold text-orange-700">{highGaps.length}</p>
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-600 font-medium mb-1">Total Gap Amount</p>
              <p className="text-2xl font-bold text-blue-700">
                {formatCurrency(gaps.reduce((sum, g) => sum + g.gap, 0))}
              </p>
            </div>
          </div>

          {/* Gap List */}
          <div className="space-y-3">
            {gaps.length === 0 ? (
              <div className="p-6 text-center bg-green-50 border border-green-200 rounded-lg">
                <CheckCircle2 className="h-12 w-12 text-green-600 mx-auto mb-2" />
                <p className="font-semibold text-green-900">All Covered!</p>
                <p className="text-sm text-green-700">Your insurance coverage appears adequate</p>
              </div>
            ) : (
              gaps.map((gap, index) => (
                <div key={index} className={`border-l-4 border-l-current p-4 rounded-lg ${getPriorityColor(gap.priority)}`}>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">{getPriorityIcon(gap.priority)}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{gap.category}</h3>
                        <Badge className={getPriorityBadgeColor(gap.priority)}>
                          {gap.priority.toUpperCase()}
                        </Badge>
                      </div>

                      <p className="text-sm mb-3">{gap.description}</p>

                      <div className="grid grid-cols-3 gap-3 text-sm">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Current Coverage</p>
                          <p className="font-semibold">{formatCurrency(gap.current)}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Recommended</p>
                          <p className="font-semibold">{formatCurrency(gap.recommended)}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Gap</p>
                          <p className="font-semibold text-red-600">{formatCurrency(gap.gap)}</p>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="mt-3 w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-full ${
                            gap.priority === 'critical'
                              ? 'bg-red-600'
                              : gap.priority === 'high'
                              ? 'bg-orange-600'
                              : gap.priority === 'medium'
                              ? 'bg-blue-600'
                              : 'bg-green-600'
                          }`}
                          style={{
                            width: `${Math.min(100, (gap.current / gap.recommended) * 100)}%`,
                          }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {Math.round((gap.current / gap.recommended) * 100)}% coverage
                      </p>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="mt-4 flex gap-2">
                    <Button variant="outline" size="sm">
                      Get Quote
                    </Button>
                    <Button variant="outline" size="sm">
                      Learn More
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Recommendations */}
          {gaps.length > 0 && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Info className="h-4 w-4" />
                Quick Recommendations
              </h3>
              <ul className="space-y-2 text-sm">
                {criticalGaps.length > 0 && (
                  <li className="flex gap-2">
                    <span className="text-red-600 font-bold">1.</span>
                    <span>Address critical insurance gaps immediately to protect your family</span>
                  </li>
                )}
                {highGaps.length > 0 && (
                  <li className="flex gap-2">
                    <span className="text-orange-600 font-bold">2.</span>
                    <span>Plan to increase coverage within the next 3-6 months</span>
                  </li>
                )}
                <li className="flex gap-2">
                  <span className="font-bold">3.</span>
                  <span>Review coverage annually or after major life events</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold">4.</span>
                  <span>Consider bundling policies to save on premiums</span>
                </li>
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
