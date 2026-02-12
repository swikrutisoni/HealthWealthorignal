'use client';

import { useState, useEffect } from 'react';

export interface UserData {
  currentAge: number;
  retirementAge: number;
  currentIncome: number;
  monthlyIncome: number;
  currentSavings: number;
  monthlyContribution: number;
  investmentReturn: number;
  inflation: number;
  dependents: number;
  healthInsurance: number;
  termInsurance: number;
  criticalIllness: number;
  emergencyFund: number;
  annualCheckups: number;
  fitnessScore: number;
  hasHealthInsurance: boolean;
  hasTermInsurance: boolean;
  hasCriticalIllness: boolean;
  hasEmergencyFund: boolean;
}

const DEFAULT_DATA: UserData = {
  currentAge: 35,
  retirementAge: 65,
  currentIncome: 1200000, // ₹12 Lakhs annual
  monthlyIncome: 100000, // ₹1 Lakh monthly
  currentSavings: 500000, // ₹5 Lakhs
  monthlyContribution: 10000,
  investmentReturn: 0.12, // 12% annual return
  inflation: 0.06, // 6% inflation
  dependents: 2,
  healthInsurance: 500000,
  termInsurance: 1500000,
  criticalIllness: 500000,
  emergencyFund: 300000,
  annualCheckups: 1,
  fitnessScore: 50,
  hasHealthInsurance: true,
  hasTermInsurance: true,
  hasCriticalIllness: false,
  hasEmergencyFund: false,
};

const STORAGE_KEY = 'healthwealth_user_data';

export function useHealthwealthData() {
  const [data, setData] = useState<UserData>(DEFAULT_DATA);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const storedData = localStorage.getItem(STORAGE_KEY);
    if (storedData) {
      try {
        const parsed = JSON.parse(storedData);
        setData({ ...DEFAULT_DATA, ...parsed });
      } catch (error) {
        console.error('Failed to parse stored data:', error);
        setData(DEFAULT_DATA);
      }
    } else {
      setData(DEFAULT_DATA);
    }
    setIsLoaded(true);
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  }, [data, isLoaded]);

  const updateData = (updates: Partial<UserData>) => {
    setData((prev) => ({ ...prev, ...updates }));
  };

  const resetData = () => {
    setData(DEFAULT_DATA);
    localStorage.removeItem(STORAGE_KEY);
  };

  return { data, updateData, resetData, isLoaded };
}
