'use client';
import React, { useState, useEffect } from 'react';

interface LoanCalculatorProps {
  className?: string;
}
interface VehicleFormData {
  interested: 'yes' | 'no' | null;
}

interface CustomerData {
  leadId: string;
  oppId: string;
  content: string;
  salesToolType: string;
  name: string;
  type: string;
  prefix: string;
  phone: string;
  phoneNumber: string;
  phoneConfirmed: string;
  address: string;
  occupation: string;
  age: number;
  province: string;
  facebook: string;
  line: string;
  bucket: string;
  pdpaConsent: boolean;
  getRights: boolean;
}

interface CustomerInfo {
  customer: CustomerData;
}

const LoanCalculator: React.FC<CustomerInfo> = ({ customer }) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [loanAmount, setLoanAmount] = useState<string>('800,000');
  const [selectedTerm, setSelectedTerm] = useState<number>(24);
  const [formData, setFormData] = useState<VehicleFormData>({
    interested: null
  });
  const [CustomerData, setCustomerData] = useState<CustomerData>(customer);
  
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

  const handleButtonChange = (field: 'customerHasCar' | 'customerWantsToSell', value: boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleInputChange = (field: keyof CustomerData, value: string, event: React.ChangeEvent<HTMLInputElement>) => {
    let val = event.target.value;
    setCustomerData(prev => ({
      ...prev,
      [field]: val
    }));
  };

  return (
    <div className="bg-white shadow-sm border border-gray-100 rounded-lg">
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
          <div className="grid grid-cols-1">
            <div className="col-1">
              <p className="text-gray-700 text-sm mb-2">
                3. ลูกค้าได้สิทธิ์รับเงินเพิ่มได้ทันที                                   
                <span className="inline-block text-center font-bold items-center ml-1 mr-1 w-30 text-blue-600 bg-blue-100 rounded-full whitespace-nowrap text-sm" >-</span>
                บาท และมียอดผ่อนชำระ
                <span className="inline-block text-center font-bold items-center ml-1 mr-1 w-30 text-blue-600 bg-blue-100 rounded-full whitespace-nowrap text-sm" >-</span>
                บาท/เดือน เท่าเดิม
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2">
							<div className="col-1">
								<p className="text-gray-700 text-sm">
									4. ลูกค้าสนใจรับสิทธิ์หรือไหมคะ/ครับ
								</p>
							</div>
							<div className="col-2">
                <div className='text-right'>
									<button
                    onClick={() => handleButtonChange('customerWantsToSell', customer.getRights)}
                    className={`px-4 py-2 font-bold text-sm border border-blue-500 rounded-lg hover:bg-blue-600 hover:text-white min-w-[84px] ${ customer.getRights ? 'text-blue-500 bg-white' : 'text-white bg-blue-500' }`}
                  >
                    สนใจ
                  </button>
									<button
                    onClick={() => handleButtonChange('customerWantsToSell', customer.getRights)}
                    className={`m-1 px-4 py-2 font-bold text-sm border border-red-500 rounded-lg hover:bg-red-500 hover:text-white min-w-[84px] ${ customer.getRights  ? 'text-white bg-red-500' : 'text-red-500 bg-white' }`}
                  >
                    ไม่สนใจ
                  </button>
								</div>
							</div>
          </div>
          
          <div className="grid grid-cols-1">
            <div className="col-1">
              <p className="text-gray-700 text-sm mb-2">
                5. ขอถามคำถาม เพื่อ Verify ตัวตนนะคะ/ครับ 
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2">
							<div className="col-1">
								<p className="text-gray-700 text-sm">
                6. คำถามที่ 1 : ขอสอบถาม 4 ตัวท้ายของบัตรประจำตัวประชาชน (คำตอบ
                  <span className="inline-block text-center font-bold items-center ml-1 mr-1 w-30 text-blue-600 bg-blue-100 rounded-full whitespace-nowrap text-sm" >-</span>
                )
								</p>
							</div>
							<div className="col-2">
                <div className='text-right'>
									<button
                    onClick={() => handleButtonChange('customerWantsToSell', customer.getRights)}
                    className={`px-4 py-2 font-bold text-sm border border-blue-500 rounded-lg hover:bg-blue-600 hover:text-white min-w-[84px] ${ customer.getRights ? 'text-blue-500 bg-white' : 'text-white bg-blue-500' }`}
                  >
                    ใช่
                  </button>
									<button
                    onClick={() => handleButtonChange('customerWantsToSell', customer.getRights)}
                    className={`m-1 px-4 py-2 font-bold text-sm border border-red-500 rounded-lg hover:bg-red-500 hover:text-white min-w-[84px] ${ customer.getRights  ? 'text-white bg-red-500' : 'text-red-500 bg-white' }`}
                  >
                    ไม่ถูก
                  </button>
								</div>
							</div>
          </div>

          <div className="grid grid-cols-2">
							<div className="cols-1">
								<p className="text-gray-700 text-sm">
									7. ลูกค้าสนใจรับยอดเท่าไหร่คะ/ครับ (ขั้นต่ำในการรับเงินอยู่ที่ 500 บาท) 
								</p>
							</div>
							<div className="col-2 text-right">
                <input
                  type="text"
                  placeholder='เบอร์โทร'
                  value={customer.phoneNumber}
                  onChange={(event) =>  handleInputChange('phoneNumber', '', event)}
                  className="px-4 py-2 w-48 bg-white shadow-sm text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
							</div>
          </div>
          
          <div className="flex justify-end">
            <button
              onClick={calculateLoan}
              className="bg-blue-600 text-white px-4 py-2 w-48 rounded-lg text-sm hover:bg-blue-700 transition-colors"
            >
              คำนวณยอดจัด
            </button>
          </div>

          <div className="grid grid-cols-1">
            <div className="col-1">
              {/* row1 */}
              <p className="text-gray-700 text-sm mb-2">
                8. ขอทวนยอดเงินที่ลูกค้าต้องการเบิกถอน                     
                <span className="inline-block text-center font-bold items-center ml-1 mr-1 w-30 text-blue-600 bg-blue-100 rounded-full whitespace-nowrap text-sm" >-</span>
                บาทนะคะ/ครับ
                <span className="inline-block text-center font-bold items-center ml-1 mr-1 w-30 text-blue-600 bg-blue-100 rounded-full whitespace-nowrap text-sm" >-</span>
                บาท/เดือน เท่าเดิม
              </p>
              {/* row2 */}
              <p className="text-gray-700 text-sm mb-2">
                วงเงินคงเหลือหลังเบิกถอน
                <span className="inline-block text-center font-bold items-center ml-1 mr-1 w-30 text-blue-600 bg-blue-100 rounded-full whitespace-nowrap text-sm" >-</span>
                บาท จำนวนงวดที่เพิ่มขึ้น
                <span className="inline-block text-center font-bold items-center ml-1 mr-1 w-30 text-blue-600 bg-blue-100 rounded-full whitespace-nowrap text-sm" >-</span>
                เดือน
              </p>
              {/* row3 */}
              <p className="text-gray-700 text-sm mb-2">
                รวมเป็น
                <span className="inline-block text-center font-bold items-center ml-1 mr-1 w-30 text-blue-600 bg-blue-100 rounded-full whitespace-nowrap text-sm" >-</span>
                เดือน ทั้งนี้ขึ้นอยู่กับการใช้วงเงินและการชำระเงินของลูกค้า
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoanCalculator;