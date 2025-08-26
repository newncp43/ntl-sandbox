'use client';
import React, { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import * as Select from "@radix-ui/react-select"

interface CustomerFormProps {
  className?: string;
}

interface CustomerData {
  leadId: string;
  oppId: string;
  name: string;
  type: string;
  prefix: string;
  phone: string;
  phoneConfirmed: string;
  age: number;
  address: string;
  occupation: string;
  facebook: string;
  line: string;
  bucket: string;
  pdpaConsent: boolean;
}

interface CustomerInfo {
  customer : CustomerData;
}



const CustomerForm: React.FC<CustomerInfo> = ({ customer }) => {
  // const [phoneConfirmed, setPhoneConfirmed] = useState<boolean | null>(null);
  // const [age, setAge] = useState<string>('');
  // const [occupation, setOccupation] = useState<string>('');
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [formData, setFormData] = useState<CustomerData>(customer);
  console.log('formData :: ', formData);
  const occupationOptions = [
    'พนักงานบริษัทเอกชน',
    'ข้าราชการ',
    'พนักงานรัฐวิสาหกิจ',
    'ธุรกิจส่วนตัว',
    'เกษตรกร',
    'นักเรียน/นักศึกษา',
    'อื่นๆ'
  ];

  const handleSelectChange = (field: keyof CustomerData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  
  const SelectCustom: React.FC<{
		defaultValue: string;
		value: string;
		options: string[];
		onChange: (value: string) => void;
		placeholder?: string;
	}> = ({ defaultValue, value, options, onChange }) => (
		<Select.Root defaultValue={value} onValueChange={onChange}>
      <Select.Trigger className="inline-flex items-center justify-between rounded-md border border-gray-300 px-4 py-2 w-48 bg-white text-black shadow-sm">
        <Select.Value />
        <ChevronDown className="h-4 w-4 opacity-50 z-0" />
      </Select.Trigger>

      <Select.Content className="rounded-md border border-gray-300 bg-white shadow-md">
        <Select.Viewport className="p-1 z-40">
          {options.map((opt) => (
            <Select.Item
              key={opt}
              value={opt}
              className="px-3 py-2 rounded hover:bg-gray-100 cursor-pointer flex items-center"
            >
              <Select.ItemText>{opt}</Select.ItemText>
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
          <h2 className="text-lg font-bold text-gray-700">ข้อมูลลูกค้า</h2>
        </div>
      </div>

      {/* Content */}
      {isExpanded && (
        <div className="p-6 space-y-6">
          {/* Question 21 - Name Confirmation */}
          <div className="grid grid-cols-1">
            <div className="col-1">
              <p className="text-gray-700">
                <span className="text-red-500">*</span>
                21. ขอทวนชื่อ-นามสกุลของลูกค้าค่ะ/ครับ ชื่อคุณ
                <span className="inline-flex font-bold items-center ml-2 mr-2 px-2 py-1 text-blue-600 bg-blue-100 rounded-full whitespace-nowrap" >{ customer.name }</span>
              </p>
            </div>
          </div>

          {/* Question 22 - Phone Number Confirmation */}
          <div className="grid grid-cols-2">
            <div className="col-1">
              <p className="text-gray-700">
                <span className="text-red-500">*</span>
                22. ขอทวนเบอร์โทรของลูกค้าว่าลงท้ายด้วย
                <span className="inline-flex font-bold items-center ml-2 mr-2 px-2 py-1 text-blue-600 bg-blue-100 rounded-full whitespace-nowrap" >{ customer.phone }</span>
              </p>
            </div>
            <div className="col-2">
              <div className='text-right'>
                <button
                  onClick={() => console.log()}
                  className={`px-4 py-2 font-bold border border-blue-500 rounded-lg hover:bg-blue-600 hover:text-white min-w-[84px] ${ (customer.phoneConfirmed === null || customer.phoneConfirmed === 'yes') ? 'text-blue-500 bg-white' : 'text-white bg-blue-500' }`}
                >
                  สนใจ
                </button>
                <button
                  onClick={() =>  console.log()}
                  className={`m-1 px-4 py-2 font-bold border border-red-500 rounded-lg hover:bg-red-500 hover:text-white min-w-[84px] ${ (customer.phoneConfirmed === null || customer.phoneConfirmed === 'yes') ? 'text-white bg-red-500' : 'text-red-500 bg-white' }`}
                >
                  ไม่สนใจ
                </button>
              </div>
            </div>
          </div>

          {/* Question 23 - Age */}
          <div className="grid grid-cols-2">
            <div className="col-1">
              <p className="text-gray-700">
                <span className="text-red-500">*</span>
                23. ขอทราบอายุของลูกค้าค่ะ/ครับ
              </p>
            </div>
            <div className="col-2 text-right">
            <input
                type="number"
                value={formData.age}
                onChange={(e) =>  console.log()}
                className="w-43 px-3 py-2 mr-1 border border-gray-300 rounded-lg text-right focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          {/* Question 25 - Occupation */}
          <div className="grid grid-cols-2">
            <div className="col-1">
              <p className="text-gray-700">
                <span className="text-red-500">*</span>
                24. อาชีพของลูกค้าคืออะไรคะ/ครับ
              </p>
            </div>
            <div className="col-2 text-right">
              <SelectCustom
                defaultValue="พนักงานบริษัทเอกชน"
                value={formData.occupation}
                options={occupationOptions}
                onChange={(value) =>  handleSelectChange('occupation', value)}
          />
          </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerForm;