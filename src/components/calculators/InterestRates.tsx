import React from 'react';
import { TrendingUp, Building2, DollarSign, Clock, Info, LineChart } from 'lucide-react';

export function InterestRates() {
  const commercialRates = [
    {
      type: 'Conventional',
      range: '4.50% - 6.75%',
      requirements: 'Credit score 680+, 20% down payment',
      terms: '5-30 years'
    },
    {
      type: 'Bridge Loan',
      range: '7.50% - 12.00%',
      requirements: 'Credit score 650+, 25% down payment',
      terms: '6-24 months'
    },
    {
      type: 'Construction',
      range: '6.25% - 9.50%',
      requirements: 'Credit score 700+, 25-30% down payment',
      terms: '12-36 months'
    },
    {
      type: 'DSCR',
      range: '5.75% - 8.50%',
      requirements: 'DSCR 1.25+, 25% down payment',
      terms: '5-30 years'
    }
  ];

  const treasuryRates = [
    {
      type: '3-Month T-Bill',
      rate: '5.28%',
      yield: '5.42%',
      change: '+0.02'
    },
    {
      type: '6-Month T-Bill',
      rate: '5.31%',
      yield: '5.52%',
      change: '+0.03'
    },
    {
      type: '1-Year T-Bill',
      rate: '5.12%',
      yield: '5.38%',
      change: '-0.01'
    },
    {
      type: '2-Year T-Note',
      rate: '4.89%',
      yield: '5.12%',
      change: '+0.04'
    },
    {
      type: '5-Year T-Note',
      rate: '4.62%',
      yield: '4.88%',
      change: '+0.02'
    },
    {
      type: '10-Year T-Bond',
      rate: '4.35%',
      yield: '4.62%',
      change: '+0.01'
    },
    {
      type: '30-Year T-Bond',
      rate: '4.48%',
      yield: '4.75%',
      change: '+0.03'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Commercial Loan Rates */}
      <div className="bg-white rounded-xl shadow-neu p-8 mb-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-primary-500 mb-2 font-serif">Commercial Loan Rates</h2>
          <p className="text-primary-600">Current market rates for different loan types</p>
        </div>

        <div className="grid gap-6">
          {commercialRates.map((rate) => (
            <div key={rate.type} className="bg-neutral-50 rounded-lg p-6 shadow-neu">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-primary-500">{rate.type}</h3>
                  <div className="text-3xl font-bold text-accent-500 mt-2">{rate.range}</div>
                </div>
                <div className="bg-accent-50 text-accent-600 px-4 py-2 rounded-full text-sm">
                  {rate.terms}
                </div>
              </div>
              <p className="text-primary-600 text-sm">{rate.requirements}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Treasury Rates */}
      <div className="bg-white rounded-xl shadow-neu p-8 mb-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-primary-500 mb-2 font-serif">Treasury Rates</h2>
          <p className="text-primary-600">Current U.S. Treasury Bill and Bond rates</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200">
                <th className="text-left py-3 px-4 text-primary-500">Security</th>
                <th className="text-right py-3 px-4 text-primary-500">Rate</th>
                <th className="text-right py-3 px-4 text-primary-500">Yield</th>
                <th className="text-right py-3 px-4 text-primary-500">Change</th>
              </tr>
            </thead>
            <tbody>
              {treasuryRates.map((rate) => (
                <tr key={rate.type} className="border-b border-neutral-100 hover:bg-neutral-50">
                  <td className="py-3 px-4 text-primary-600">{rate.type}</td>
                  <td className="text-right py-3 px-4 text-primary-600 font-medium">{rate.rate}</td>
                  <td className="text-right py-3 px-4 text-primary-600 font-medium">{rate.yield}</td>
                  <td className={`text-right py-3 px-4 font-medium ${
                    rate.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {rate.change}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 text-sm text-primary-400 text-center">
          Last updated: {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-neu">
          <LineChart className="w-8 h-8 text-accent-500 mb-4" />
          <h3 className="text-lg font-semibold text-primary-500 mb-2">Yield Curve</h3>
          <p className="text-primary-600 text-sm">
            Monitor the Treasury yield curve to understand market expectations for future interest rates and economic conditions.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-neu">
          <Clock className="w-8 h-8 text-accent-500 mb-4" />
          <h3 className="text-lg font-semibold text-primary-500 mb-2">Rate Updates</h3>
          <p className="text-primary-600 text-sm">
            Treasury rates are updated daily based on market trading. Commercial loan rates may vary by lender and are updated weekly.
          </p>
        </div>
      </div>

      <div className="mt-8 bg-accent-50 p-4 rounded-lg flex items-start gap-2">
        <Info className="w-5 h-5 text-accent-500 shrink-0 mt-0.5" />
        <p className="text-sm text-primary-600">
          Treasury rates shown are indicative of market conditions and may vary throughout the trading day. Commercial loan rates are subject to change based on lender criteria and borrower qualifications.
        </p>
      </div>
    </div>
  );
}