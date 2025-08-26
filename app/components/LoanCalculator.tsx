'use client';
import React, { useState, useEffect } from 'react';

interface LoanCalculatorProps {
  className?: string;
}
interface VehicleFormData {
  interested: 'yes' | 'no' | null;
}

const LoanCalculator: React.FC<LoanCalculatorProps> = ({ className = '' }) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [loanAmount, setLoanAmount] = useState<string>('800,000');
  const [selectedTerm, setSelectedTerm] = useState<number>(24);
  const [formData, setFormData] = useState<VehicleFormData>({
    interested: null
  });
  
  const loanTerms = [
    { months: 12, payment: 9500.00 },
    { months: 24, payment: 4750.00 },
    { months: 36, payment: 4750.00 },
    { months: 48, payment: 2375.00 },
    { months: 60, payment: 1900.00 }
  ];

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

  const calculateLoan = () => {
    const amount = parseFloat(loanAmount.replace(/,/g, ''));
    const selectedTermData = loanTerms.find(term => term.months === selectedTerm);
    
    if (amount && selectedTermData) {
      console.log(`Calculating loan: ${amount} บาท for ${selectedTerm} months`);
      console.log(`Monthly payment: ${selectedTermData.payment} บาท`);
    }
  };

  return (
    <div className={`bg-white shadow-sm border border-gray-100 rounded-lg ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-t-lg">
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
          {/* Question 16 - Ratebook Information */}
          <div className="grid grid-cols-1">
            <div className="col-1">
              <p className="text-gray-700">
                <span className="text-red-500">*</span>
                16. จากการประเมินยอดจัดที่ได้จาก Ratebook ลูกค้าจะได้งบจำนวน
                <span  className="inline-flex font-bold items-center ml-2 mr-2 px-2 py-1 text-blue-600 bg-blue-100 rounded-full whitespace-nowrap" >700,000</span>
              </p>
            </div>
					</div>

          {/* Question 17 - Down Payment */}
          <div className="grid grid-cols-1">
            <div className="col-1">
              <p className="text-gray-700">
                <span className="text-red-500">*</span>
                17. ดอกเบี้ยจะอยู่ในระหว่าง 
                <span className="inline-flex font-bold items-center ml-2 mr-2 px-2 py-1 text-blue-600 bg-blue-100 rounded-full whitespace-nowrap" >20% - 24%</span>
                ค่ะ/ครับ
              </p>
            </div>
					</div>

          {/* Question 18 - Loan Amount Input */}
          <div className="grid grid-cols-2">
            <div className="col-1">
              <p className="text-gray-700">
                <span className="text-red-500">*</span>
                18. รบกวนสอบถามยอดจัดที่ต้องการค่ะ/ครับ 
              </p>
            </div>
            <div className="col-2 text-right">
              <input
                type="text"
                value={loanAmount}
                onChange={handleLoanAmountChange}
                className="w-43 px-3 py-2 mr-1 border border-gray-300 rounded-lg text-right focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <span className="text-gray-500">บาท</span>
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
            <p className="text-center text-lg font-bold text-gray-700 mb-3">
              ตารางผ่อน
            </p>
            
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-lg text-gray-700 border-r">
                      จำนวนงวด
                    </th>
                    {loanTerms.map((term) => (
                      <th key={term.months} className="px-6 py-4 text-center text-gray-700 border-r last:border-r-0">
                        {term.months}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white">
                  <tr className="border-t">
                    <td className="px-6 py-4 text-lg text-gray-700 border-r">
                      ผ่อนต่อเดือน
                    </td>
                    {loanTerms.map((term) => (
                      <td key={term.months} className="px-6 py-4 text-center text-gray-700 border-r last:border-r-0">
                        {formatNumber(term.payment)}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-t">
                    <td className="px-6 py-4 text-lg text-gray-700 border-r">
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

          {/* Question 20 - */}
          <div className="grid grid-cols-2">
            <div className="col-1">
              <p className="text-gray-700">
                <span className="text-red-500">*</span>
                20. ลูกค้าสนใจสินเชื่อหรือไม่
              </p>
            </div>
            <div className="col-2">
								<div className='text-right'>
									<button
                    onClick={() => console.log()}
                    className={`px-4 py-2 font-bold border border-blue-500 rounded-lg hover:bg-blue-600 hover:text-white min-w-[84px] ${ (formData.interested === null || formData.interested === 'yes') ? 'text-blue-500 bg-white' : 'text-white bg-blue-500' }`}
                  >
                    สนใจ
                  </button>
									<button
                    onClick={() =>  console.log()}
                    className={`m-1 px-4 py-2 font-bold border border-red-500 rounded-lg hover:bg-red-500 hover:text-white min-w-[84px] ${ (formData.interested === null || formData.interested === 'yes') ? 'text-white bg-red-500' : 'text-red-500 bg-white' }`}
                  >
                    ไม่สนใจ
                  </button>
								</div>
							</div>
          </div>
          
          {/* Question 16 - Remind */}
          <div className="grid grid-cols-1">
            <div className="col-1">
              <p className="text-gray-700">
                <span className="text-red-500 font-bold">* 19. อย่าลืมพูดประโยค "กู้เท่าที่จำเป็นและชำระคืนไหว!!" นะคะ/ครับ</span>
              </p>
            </div>
					</div>
        </div>
      )}
    </div>
  );
};

export default LoanCalculator;