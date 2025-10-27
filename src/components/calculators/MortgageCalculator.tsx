import React, { useState, useEffect } from 'react';
import { DollarSign, Calendar, Percent, Calculator, Info } from 'lucide-react';

interface MortgageValues {
  homePrice: number;
  downPayment: number;
  loanTerm: number;
  interestRate: number;
}

export function MortgageCalculator() {
  const [values, setValues] = useState<MortgageValues>({
    homePrice: 300000,
    downPayment: 60000,
    loanTerm: 30,
    interestRate: 4.5
  });

  const [monthlyPayment, setMonthlyPayment] = useState<number>(0);
  const [totalPayment, setTotalPayment] = useState<number>(0);
  const [totalInterest, setTotalInterest] = useState<number>(0);

  useEffect(() => {
    calculateMortgage();
  }, [values]);

  const calculateMortgage = () => {
    const principal = values.homePrice - values.downPayment;
    const monthlyRate = values.interestRate / 100 / 12;
    const numberOfPayments = values.loanTerm * 12;

    const monthly = principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
                   (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    const total = monthly * numberOfPayments;
    const interest = total - principal;

    setMonthlyPayment(monthly);
    setTotalPayment(total);
    setTotalInterest(interest);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-neu p-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-primary-500 mb-2 font-serif">Mortgage Calculator</h2>
        <p className="text-primary-600">Calculate your estimated monthly mortgage payments</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-primary-600 mb-2">
              <DollarSign className="w-4 h-4 inline mr-1 text-accent-500" />
              Home Price
            </label>
            <input
              type="number"
              value={values.homePrice}
              onChange={(e) => setValues({ ...values, homePrice: Number(e.target.value) })}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
              min="0"
              step="1000"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-primary-600 mb-2">
              <DollarSign className="w-4 h-4 inline mr-1 text-accent-500" />
              Down Payment
            </label>
            <input
              type="number"
              value={values.downPayment}
              onChange={(e) => setValues({ ...values, downPayment: Number(e.target.value) })}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
              min="0"
              step="1000"
            />
            <div className="mt-1 text-sm text-primary-400">
              {((values.downPayment / values.homePrice) * 100).toFixed(1)}% of home price
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-primary-600 mb-2">
              <Calendar className="w-4 h-4 inline mr-1 text-accent-500" />
              Loan Term (Years)
            </label>
            <select
              value={values.loanTerm}
              onChange={(e) => setValues({ ...values, loanTerm: Number(e.target.value) })}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
            >
              <option value="30">30 years</option>
              <option value="20">20 years</option>
              <option value="15">15 years</option>
              <option value="10">10 years</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-primary-600 mb-2">
              <Percent className="w-4 h-4 inline mr-1 text-accent-500" />
              Interest Rate
            </label>
            <input
              type="number"
              value={values.interestRate}
              onChange={(e) => setValues({ ...values, interestRate: Number(e.target.value) })}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
              min="0"
              step="0.1"
            />
          </div>
        </div>

        {/* Results Section */}
        <div className="bg-neutral-50 p-6 rounded-xl space-y-6">
          <div className="text-center p-6 bg-white rounded-lg shadow-neu">
            <h3 className="text-sm font-medium text-primary-600 mb-2">Estimated Monthly Payment</h3>
            <div className="text-3xl font-bold text-accent-500">
              {formatCurrency(monthlyPayment)}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-neu">
              <h4 className="text-sm font-medium text-primary-600 mb-1">Principal & Interest</h4>
              <div className="text-lg font-semibold text-primary-500">
                {formatCurrency(monthlyPayment)}
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-neu">
              <h4 className="text-sm font-medium text-primary-600 mb-1">Down Payment</h4>
              <div className="text-lg font-semibold text-primary-500">
                {formatCurrency(values.downPayment)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-neu">
              <h4 className="text-sm font-medium text-primary-600 mb-1">Total Payment</h4>
              <div className="text-lg font-semibold text-primary-500">
                {formatCurrency(totalPayment)}
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-neu">
              <h4 className="text-sm font-medium text-primary-600 mb-1">Total Interest</h4>
              <div className="text-lg font-semibold text-primary-500">
                {formatCurrency(totalInterest)}
              </div>
            </div>
          </div>

          <div className="bg-accent-50 p-4 rounded-lg flex items-start gap-2">
            <Info className="w-5 h-5 text-accent-500 shrink-0 mt-0.5" />
            <p className="text-sm text-primary-600">
              This is an estimate only. Actual payment will vary based on your exact rate, taxes, insurance, and other fees.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}