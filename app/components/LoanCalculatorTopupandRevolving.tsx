'use client';
import React, { useState, useEffect } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import * as Select from "@radix-ui/react-select"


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

interface options {
  label: string;
  value?: string;
}

const LoanCalculator: React.FC<CustomerInfo> = ({ customer }) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);

  const options = [
    { label: 'เลือกสิทธิ์' },
    { label: 'Revolving,Topup,ไม่สนใจ', value: 'Revolving,Topup,ไม่สนใจ' }
  ];
  const [CustomerData, setCustomerData] = useState<CustomerData>(customer);

  const handleSelectChange = (field: keyof CustomerData, value: string) => {
    setCustomerData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const SelectCustom: React.FC<{
		defaultValue: string;
		value?: string;
		options: options[];
		onChange: (value: string) => void;
		placeholder?: string;
	}> = ({ defaultValue, value, options, onChange }) => (
		<Select.Root defaultValue={value ? value : defaultValue} onValueChange={onChange}>
      <Select.Trigger className={`inline-flex items-center justify-between rounded-md border border-gray-300 px-4 py-2 w-48 bg-white shadow-sm text-sm ${(value == 'nodata' || value == '') ?  'text-neutral-300' : 'text-black' }`} >
        <Select.Value />
        <ChevronDown className="h-4 w-4 opacity-50 z-0" />
      </Select.Trigger>

      <Select.Content className="rounded-md border border-gray-300 bg-white shadow-md">
        <Select.Viewport className="p-1 z-40">
          {options.map((opt) => (
            <Select.Item
              key={opt.label}
              value={opt.value ?? 'nodata'}
              className="px-3 py-2 rounded hover:bg-gray-100 cursor-pointer flex items-center text-sm"
            >
              <Select.ItemText>{opt.label}</Select.ItemText>
              <Select.ItemIndicator>
                <Check className="h-4 w-4 ml-2" />
              </Select.ItemIndicator>
            </Select.Item>
          ))}
        </Select.Viewport>
      </Select.Content>
    </Select.Root>
	);
  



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
                3. ลูกค้าได้รับวงเงินเพิ่มสูงสุด  
                <span className="inline-block text-center font-bold items-center ml-1 mr-1 w-30 text-blue-600 bg-blue-100 rounded-full whitespace-nowrap text-sm" >250,000</span>
                บาท โดยไปทำสัญญาใหม่ที่สาขา หรือ
              </p>
              <p className="text-gray-700 text-sm mb-2">
                สามารถรับเงินตอนนี้ได้ทันที สูงสุด
                <span className="inline-block text-center font-bold items-center ml-1 mr-1 w-30 text-blue-600 bg-blue-100 rounded-full whitespace-nowrap text-sm" >50,000</span>
                บาท
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2">
							<div className="col-1">
								<p className="text-gray-700 text-sm">
									4. ลูกค้าสนใจรับสิทธิ์ไหมคะ/ครับ
								</p>
							</div>
							<div className="col-2 text-right">
                <SelectCustom
									defaultValue="nodata"
                  value={customer.occupation}
                  options={options}
                  onChange={(value) => handleSelectChange('occupation', value)}
                />
								</div>
            </div>
        </div>
      )}
    </div>
  );
};

export default LoanCalculator;