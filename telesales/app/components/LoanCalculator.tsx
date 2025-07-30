'use client';
import React, { useState, useEffect } from 'react';

interface LoanCalculatorProps {
  className?: string;
}

const LoanCalculator: React.FC<LoanCalculatorProps> = ({ className = '' }) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [loanAmount, setLoanAmount] = useState<string>('800,000');
  const [selectedTerm, setSelectedTerm] = useState<number>(24);
  
  // Loan terms with their corresponding monthly payments
  const loanTerms = [
    { months: 12, payment: 9500.00 },
    { months: 24, payment: 4750.00 },
    { months: 36, payment: 4750.00 },
    { months: 48, payment: 2375.00 },
    { months: 60, payment: 1900.00 }
  ];

  // Format number with commas
  const formatNumber = (num: number): string => {
    return num.toLocaleString('th-TH', { 
      minimumFractionDigits: 2, 
      maximumFractionDigits: 2 
    });
  };

  // Handle loan amount input change
  const handleLoanAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/,/g, '');
    if (!isNaN(Number(value))) {
      setLoanAmount(Number(value).toLocaleString());
    }
  };

  // Calculate loan with selected parameters
  const calculateLoan = () => {
    const amount = parseFloat(loanAmount.replace(/,/g, ''));
    const selectedTermData = loanTerms.find(term => term.months === selectedTerm);
    
    if (amount && selectedTermData) {
      // This is a simplified calculation - in reality, you'd use proper loan calculation formulas
      console.log(`Calculating loan: ${amount} บาท for ${selectedTerm} months`);
      console.log(`Monthly payment: ${selectedTermData.payment} บาท`);
    }
  };

  return (
    <div className={`bg-white shadow-sm border border-gray-100 rounded-lg ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-blue-50 rounded-t-lg">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-gray-600 hover:text-gray-800 transition-colors"
          >
            <svg
              className={`w-4 h-4 transform transition-transform ${
                isExpanded ? 'rotate-0' : '-rotate-90'
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          <h2 className="text-lg font-bold text-gray-700">คำนวณยอดจัด</h2>
        </div>
      </div>

      {/* Content */}
      {isExpanded && (
        <div className="p-6 space-y-6">
          {/* Question 15 - Ratebook Information */}
          <div className="flex items-start gap-1">
            <span className="text-red-500 text-sm">*</span>
            <span className="text-gray-700 text-sm">15.</span>
            <span className="text-gray-700 text-sm flex-1">
              จากการประเมินยอดจัดที่ได้จาก Ratebook ลูกค้าจะได้งบจำนวน
              <span className="text-blue-600 font-semibold ml-1">700,000</span>
              <span className="ml-1">บาท</span>
            </span>
          </div>

          {/* Question 18 - Down Payment */}
          <div className="flex items-start gap-1">
            <span className="text-red-500 text-sm">*</span>
            <span className="text-gray-700 text-sm">18.</span>
            <span className="text-gray-700 text-sm flex-1">
              แจ้งอัตราดาวน์ของคุณลูกค้าเป็น
              <span className="text-blue-600 font-semibold ml-1">10%</span>
            </span>
          </div>

          {/* Question 16 - Loan Amount Input */}
          <div className="flex items-start gap-1 mb-4">
            <span className="text-red-500 text-sm">*</span>
            <span className="text-gray-700 text-sm">16.</span>
            <span className="text-gray-700 text-sm flex-1">
              รบกวนส่วนความยอดจัดที่ลูกค้าต้องการค่ะ/ครับ
            </span>
            <div className="flex items-center gap-2 ml-auto">
              <input
                type="text"
                value={loanAmount}
                onChange={handleLoanAmountChange}
                className="w-32 px-3 py-2 border border-gray-300 rounded-lg text-sm text-right focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <span className="text-gray-500 text-sm">บาท</span>
            </div>
          </div>

          {/* Calculate Button */}
          <div className="flex justify-end">
            <button
              onClick={calculateLoan}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              คำนวณยอดจัด
            </button>
          </div>

          {/* Payment Schedule Table */}
          <div className="mt-8">
            <h3 className="text-center text-lg font-semibold text-gray-700 mb-6 border-b pb-2">
              ตารางผ่อน
            </h3>
            
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-700 border-r">
                      จำนวนงวด
                    </th>
                    {loanTerms.map((term) => (
                      <th key={term.months} className="px-6 py-4 text-center text-sm font-medium text-gray-700 border-r last:border-r-0">
                        {term.months}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white">
                  <tr className="border-t">
                    <td className="px-6 py-4 text-sm font-medium text-gray-700 border-r">
                      ผ่อนต่อเดือน
                    </td>
                    {loanTerms.map((term) => (
                      <td key={term.months} className="px-6 py-4 text-center text-sm text-gray-700 border-r last:border-r-0">
                        {formatNumber(term.payment)}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-t">
                    <td className="px-6 py-4 text-sm font-medium text-gray-700 border-r">
                      เลือก
                    </td>
                    {loanTerms.map((term) => (
                      <td key={term.months} className="px-6 py-4 text-center border-r last:border-r-0">
                        <button
                          onClick={() => setSelectedTerm(term.months)}
                          className={`w-6 h-6 rounded-full border-2 transition-colors ${
                            selectedTerm === term.months
                              ? 'bg-blue-600 border-blue-600'
                              : 'bg-white border-gray-300 hover:border-blue-400'
                          }`}
                        >
                          {selectedTerm === term.months && (
                            <div className="w-2 h-2 bg-white rounded-full mx-auto"></div>
                          )}
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Question 21 - Reminder */}
          <div className="flex items-start gap-1 mt-6">
            <span className="text-red-500 text-sm">*</span>
            <span className="text-gray-700 text-sm">21.</span>
            <span className="text-gray-700 text-sm flex-1">
              อย่าลืมพูดประโยค คุณท่านี้เป็นแซะชำระคืนใหม่! นะคะ/ครับ
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoanCalculator;