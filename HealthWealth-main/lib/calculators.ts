// Indian Healthcare Inflation Data (Annual Rate: 12-15%)
const HEALTHCARE_INFLATION_RATE = 0.13; // 13% average

// Life Expectancy in India (based on current statistics)
const MALE_LIFE_EXPECTANCY = 72;
const FEMALE_LIFE_EXPECTANCY = 76;

// Current Healthcare Costs (Annual)
const ANNUAL_HEALTHCARE_COST = 50000; // Average annual healthcare cost in INR

// Insurance Coverage Defaults
const DEFAULT_HEALTH_INSURANCE = 500000; // ₹5 Lakhs
const DEFAULT_TERM_INSURANCE = 2000000; // ₹20 Lakhs
const DEFAULT_CRITICAL_ILLNESS = 1000000; // ₹10 Lakhs

// Retirement expenses as percentage of working income
const RETIREMENT_EXPENSE_RATIO = 0.75; // 75% of current income

export interface RetirementScenario {
  currentAge: number;
  retirementAge: number;
  currentIncome: number;
  currentSavings: number;
  monthlyContribution: number;
  investmentReturn: number;
  inflation: number;
  lifeExpectancy: number;
  lifeExpectancyYears: number;
}

export interface RetirementResult {
  yearsToRetirement: number;
  projectedSavings: number;
  annualRetirementExpenses: number;
  healthcareBufferAt65: number;
  healthcareBufferAt75: number;
  totalNeeded: number;
  gap: number;
  isOnTrack: boolean;
  requiredMonthlyContribution: number;
  riskLevel: 'low' | 'medium' | 'high';
}

export interface HealthWealthScore {
  financialScore: number;
  insuranceScore: number;
  healthScore: number;
  overallScore: number;
  breakdown: {
    savings: number;
    investmentDiversity: number;
    emergencyFund: number;
    healthInsurance: number;
    termInsurance: number;
    criticalIllness: number;
    checkups: number;
    fitnessLevel: number;
  };
}

export interface InsuranceGap {
  category: string;
  current: number;
  recommended: number;
  gap: number;
  priority: 'critical' | 'high' | 'medium' | 'low';
  description: string;
}

// Retirement Reality Check Calculator
export function calculateRetirementScenario(scenario: RetirementScenario): RetirementResult {
  const yearsToRetirement = scenario.retirementAge - scenario.currentAge;
  
  // Project savings using compound interest
  let projectedSavings = scenario.currentSavings;
  for (let i = 0; i < yearsToRetirement; i++) {
    projectedSavings = projectedSavings * (1 + scenario.investmentReturn) + 
                      scenario.monthlyContribution * 12 * (1 + scenario.investmentReturn);
  }

  // Calculate annual retirement expenses
  const annualRetirementExpenses = scenario.currentIncome * RETIREMENT_EXPENSE_RATIO;
  const inflatedExpenses = annualRetirementExpenses * 
    Math.pow(1 + scenario.inflation, yearsToRetirement);

  // Calculate healthcare costs at different ages
  const yearsInRetirement = scenario.lifeExpectancy - scenario.retirementAge;
  let healthcareBufferAt65 = 0;
  let healthcareBufferAt75 = 0;

  for (let year = 0; year < yearsInRetirement; year++) {
    const costThisYear = ANNUAL_HEALTHCARE_COST * 
      Math.pow(1 + HEALTHCARE_INFLATION_RATE, year + yearsToRetirement);
    
    if (scenario.retirementAge + year <= 65) {
      healthcareBufferAt65 += costThisYear;
    }
    if (scenario.retirementAge + year <= 75) {
      healthcareBufferAt75 += costThisYear;
    }
  }

  // Total needed: living expenses + healthcare buffer
  const totalExpenses = inflatedExpenses * yearsInRetirement;
  const totalNeeded = totalExpenses + healthcareBufferAt75;
  const gap = Math.max(0, totalNeeded - projectedSavings);
  const isOnTrack = gap === 0;

  // Calculate required monthly contribution to close the gap
  const requiredMonthly = calculateRequiredMonthlyContribution(
    scenario.currentSavings,
    gap,
    yearsToRetirement,
    scenario.investmentReturn
  );

  // Determine risk level
  let riskLevel: 'low' | 'medium' | 'high' = 'medium';
  if (isOnTrack) {
    riskLevel = 'low';
  } else if (gap > totalNeeded * 0.3) {
    riskLevel = 'high';
  }

  return {
    yearsToRetirement,
    projectedSavings,
    annualRetirementExpenses: inflatedExpenses,
    healthcareBufferAt65,
    healthcareBufferAt75,
    totalNeeded,
    gap,
    isOnTrack,
    requiredMonthlyContribution: requiredMonthly,
    riskLevel,
  };
}

// Helper function to calculate required monthly contribution
function calculateRequiredMonthlyContribution(
  currentSavings: number,
  gap: number,
  yearsToRetirement: number,
  investmentReturn: number
): number {
  if (gap <= 0) return 0;

  // Using FV of annuity formula: FV = PMT * [((1 + r)^n - 1) / r]
  // We need to solve for PMT
  const months = yearsToRetirement * 12;
  const monthlyReturn = Math.pow(1 + investmentReturn, 1 / 12) - 1;
  
  const futureValue = gap;
  const fvFactor = (Math.pow(1 + monthlyReturn, months) - 1) / monthlyReturn;
  const requiredMonthly = futureValue / fvFactor;

  return Math.max(0, requiredMonthly);
}

// Dynamic Health-Wealth Score Calculator
export function calculateHealthWealthScore(data: {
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
  fitnessScore: number; // 0-100
}): HealthWealthScore {
  // Financial Score Components (0-100)
  const savingsRatio = (data.totalSavings / (data.monthlyIncome * 12)) * 100;
  const savingsScore = Math.min(100, (savingsRatio / 12) * 100); // 12 months buffer = 100

  const emergencyFundScore = Math.min(100, (data.emergencyFund / (data.monthlyIncome * 6)) * 100);

  const investmentDiversityScore = data.totalSavings > data.monthlyIncome * 6 ? 80 : 40;

  const financialScore = (savingsScore + emergencyFundScore + investmentDiversityScore) / 3;

  // Insurance Score Components (0-100)
  const healthInsuranceScore = data.hasHealthInsurance 
    ? Math.min(100, (data.healthInsuranceAmount / 1000000) * 50)
    : 0;

  const termInsuranceScore = data.hasTermInsurance
    ? Math.min(100, (data.termInsuranceAmount / 2000000) * 50)
    : 0;

  const criticalIllnessScore = data.hasCriticalIllness
    ? Math.min(50, (data.criticalIllnessAmount / 1000000) * 50)
    : 0;

  const insuranceScore = (healthInsuranceScore + termInsuranceScore + criticalIllnessScore) / 3;

  // Health Score Components (0-100)
  const checkupScore = Math.min(100, (data.annualCheckups / 2) * 50); // 2+ checkups = 50 points
  const fitnessScoreNormalized = data.fitnessScore;

  const healthScore = (checkupScore + fitnessScoreNormalized) / 2;

  // Overall Score
  const overallScore = (financialScore + insuranceScore + healthScore) / 3;

  return {
    financialScore: Math.round(financialScore),
    insuranceScore: Math.round(insuranceScore),
    healthScore: Math.round(healthScore),
    overallScore: Math.round(overallScore),
    breakdown: {
      savings: Math.round(savingsScore),
      investmentDiversity: investmentDiversityScore,
      emergencyFund: Math.round(emergencyFundScore),
      healthInsurance: Math.round(healthInsuranceScore),
      termInsurance: Math.round(termInsuranceScore),
      criticalIllness: Math.round(criticalIllnessScore),
      checkups: Math.round(checkupScore),
      fitnessLevel: data.fitnessScore,
    },
  };
}

// Insurance Gap Analyzer
export function analyzeInsuranceGaps(data: {
  monthlyIncome: number;
  dependents: number;
  currentHealthInsurance: number;
  currentTermInsurance: number;
  currentCriticalIllness: number;
  hasEmergencyFund: boolean;
  yearsToRetirement: number;
}): InsuranceGap[] {
  const gaps: InsuranceGap[] = [];

  // Health Insurance Gap
  const recommendedHealth = Math.max(500000, data.monthlyIncome * 12 * 2);
  const healthGap = Math.max(0, recommendedHealth - data.currentHealthInsurance);
  if (healthGap > 0) {
    gaps.push({
      category: 'Health Insurance',
      current: data.currentHealthInsurance,
      recommended: recommendedHealth,
      gap: healthGap,
      priority: healthGap > recommendedHealth * 0.5 ? 'critical' : 'high',
      description: `Current coverage ₹${(data.currentHealthInsurance / 100000).toFixed(1)}L. Recommended: ₹${(recommendedHealth / 100000).toFixed(1)}L`,
    });
  }

  // Term Insurance Gap
  const recommendedTerm = Math.max(2000000, data.monthlyIncome * 12 * 10 * data.dependents);
  const termGap = Math.max(0, recommendedTerm - data.currentTermInsurance);
  if (termGap > 0) {
    gaps.push({
      category: 'Term Insurance',
      current: data.currentTermInsurance,
      recommended: recommendedTerm,
      gap: termGap,
      priority: termGap > recommendedTerm * 0.5 ? 'critical' : 'high',
      description: `Covers ${data.dependents} dependents. Gap of ₹${(termGap / 100000).toFixed(1)}L`,
    });
  }

  // Critical Illness Gap
  const recommendedCritical = Math.max(1000000, data.monthlyIncome * 12 * 5);
  const criticalGap = Math.max(0, recommendedCritical - data.currentCriticalIllness);
  if (criticalGap > 0) {
    gaps.push({
      category: 'Critical Illness Cover',
      current: data.currentCriticalIllness,
      recommended: recommendedCritical,
      gap: criticalGap,
      priority: 'high',
      description: `Provides 30-day claim processing. Gap of ₹${(criticalGap / 100000).toFixed(1)}L`,
    });
  }

  // Emergency Fund Gap
  if (!data.hasEmergencyFund) {
    const recommendedEmergency = data.monthlyIncome * 6;
    gaps.push({
      category: 'Emergency Fund',
      current: 0,
      recommended: recommendedEmergency,
      gap: recommendedEmergency,
      priority: 'critical',
      description: `6 months of living expenses for emergencies`,
    });
  }

  return gaps;
}
