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
  phoneNumber: string;
  phoneConfirmed: string;
  age: number;
  province: string;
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

interface options {
  label: string;
  value?: string;
}


const CustomerForm: React.FC<CustomerInfo> = ({ customer }) => {
  // const [phoneConfirmed, setPhoneConfirmed] = useState<boolean | null>(null);
  // const [age, setAge] = useState<string>('');
  // const [occupation, setOccupation] = useState<string>('');
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [formData, setFormData] = useState<CustomerData>(customer);
  console.log('formData :: ', formData);
  const occupationOptions = [
    {label: 'เลือกอาชีพ' },
    {label: 'พนักงานบริษัทเอกชน', value: 'พนักงานบริษัทเอกชน'},
    {label: 'ข้าราชการ', value: 'ข้าราชการ'},
    {label: 'พนักงานรัฐวิสาหกิจ', value: 'พนักงานรัฐวิสาหกิจ'},
    {label: 'ธุรกิจส่วนตัว', value: 'ธุรกิจส่วนตัว'},
    {label: 'เกษตรกร', value: 'เกษตรกร'},
    {label: 'นักเรียน/นักศึกษา', value: 'นักเรียน/นักศึกษา'},
    {label: 'อื่นๆ', value: 'อื่นๆ'}
  ];
  const provinceOptions = [
    { label: 'เลือกจังหวัด' },
    { label: 'กรุงเทพมหานคร', value: 'กรุงเทพมหานคร' },
    { label: 'ชลบุรี', value: 'ชลบุรี' },
    { label: 'นนทบุรี', value: 'นนทบุรี' }
  ];

  const handleSelectChange = (field: keyof CustomerData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleInputChange = (field: keyof CustomerData, value: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const val = event.target.value;
    setFormData(prev => ({
      ...prev,
      [field]: val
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
          <h2 className="text-lg font-bold text-gray-700">ข้อมูลลูกค้า</h2>
        </div>
      </div>

      {/* Content */}
      {isExpanded && (
        <div className="p-6 space-y-6">
          {/* Question 21 - Name Confirmation */}
          <div className="grid grid-cols-2">
							<div className="cols-1">
								<p className="text-gray-700 text-sm">
									16. ขอทราบเบอร์โทรติดต่ออื่น ๆ/เบอร์สำรอง (ถ้ามี) ค่ะ/ครับ
								</p>
							</div>
							<div className="col-2 text-right">
                <input
                  type="text"
                  placeholder='เบอร์โทร'
                  value={formData.phoneNumber}
                  onChange={(event) =>  handleInputChange('phoneNumber', '', event)}
                  className="px-4 py-2 w-48 bg-white shadow-sm text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
							</div>
            </div>

          {/* Question 22 - Phone Number Confirmation */}
          <div className="grid grid-cols-2">
            <div className="col-1">
              <p className="text-gray-700 text-sm">
                17. ขอทราบอายุของลูกค้าค่ะ/ครับ
              </p>
            </div>
            <div className="col-2 text-right">
                <input
                  type="text"
                  placeholder='อายุ'
                  value={formData.age}
                  onChange={(event) =>  handleInputChange('age', '', event)}
                  className="px-4 py-2 w-48 bg-white shadow-sm text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
            </div>
          </div>

          <div className="grid grid-cols-2">
            <div className="col-1">
              <p className="text-gray-700 text-sm">
                18. ลูกค้าประกอบอาชีพอะไรคะ/ครับ
              </p>
            </div>
            <div className="col-2 text-right">
                <SelectCustom
									defaultValue="nodata"
                  value={formData.occupation}
                  options={occupationOptions}
                  onChange={(value) => handleSelectChange('occupation', value)}
                />
            </div>
          </div>

          <div className="grid grid-cols-2">
            <div className="col-1">
              <p className="text-gray-700 text-sm">
                19. ในทะเบียนบ้านของลูกค้า ระบุจังหวัดอะไร คะ/ ครับ
              </p>
            </div>
            <div className="col-2 text-right">
                <SelectCustom
									defaultValue="nodata"
                  value={formData.province}
                  options={provinceOptions}
                  onChange={(value) => handleSelectChange('province', value)}
                />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerForm;