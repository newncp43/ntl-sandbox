'use client';
import React, { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
// import * as Select from "@radix-ui/react-select"
import {Select, SelectSection, SelectItem} from "@heroui/select";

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

export const animals = [
  {key: "cat", label: "Cat"},
  {key: "dog", label: "Dog"},
  {key: "elephant", label: "Elephant"},
  {key: "lion", label: "Lion"},
  {key: "tiger", label: "Tiger"},
  {key: "giraffe", label: "Giraffe"},
  {key: "dolphin", label: "Dolphin"},
  {key: "penguin", label: "Penguin"},
  {key: "zebra", label: "Zebra"},
  {key: "shark", label: "Shark"},
  {key: "whale", label: "Whale"},
  {key: "otter", label: "Otter"},
  {key: "crocodile", label: "Crocodile"},
];

export const PetIcon = (props) => {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height="1em"
      role="presentation"
      viewBox="0 0 24 24"
      width="1em"
      {...props}
    >
      <path
        d="M19.0803 15.7203C18.4903 12.1903 15.1003 9.32031 11.5203 9.32031C7.63028 9.32031 4.21028 12.4703 3.88028 16.3503C3.75028 17.8503 4.23028 19.2703 5.22028 20.3403C6.20028 21.4103 7.58028 22.0003 9.08028 22.0003H13.7603C15.4503 22.0003 16.9303 21.3403 17.9403 20.1503C18.9503 18.9603 19.3503 17.3803 19.0803 15.7203Z"
        fill="currentColor"
      />
      <path
        d="M10.2796 7.86C11.8978 7.86 13.2096 6.54819 13.2096 4.93C13.2096 3.31181 11.8978 2 10.2796 2C8.66141 2 7.34961 3.31181 7.34961 4.93C7.34961 6.54819 8.66141 7.86 10.2796 7.86Z"
        fill="currentColor"
      />
      <path
        d="M16.94 9.02844C18.2876 9.02844 19.38 7.93601 19.38 6.58844C19.38 5.24086 18.2876 4.14844 16.94 4.14844C15.5924 4.14844 14.5 5.24086 14.5 6.58844C14.5 7.93601 15.5924 9.02844 16.94 9.02844Z"
        fill="currentColor"
      />
      <path
        d="M20.5496 12.9313C21.6266 12.9313 22.4996 12.0582 22.4996 10.9812C22.4996 9.90429 21.6266 9.03125 20.5496 9.03125C19.4727 9.03125 18.5996 9.90429 18.5996 10.9812C18.5996 12.0582 19.4727 12.9313 20.5496 12.9313Z"
        fill="currentColor"
      />
      <path
        d="M3.94 10.9816C5.28757 10.9816 6.38 9.88914 6.38 8.54156C6.38 7.19399 5.28757 6.10156 3.94 6.10156C2.59243 6.10156 1.5 7.19399 1.5 8.54156C1.5 9.88914 2.59243 10.9816 3.94 10.9816Z"
        fill="currentColor"
      />
    </svg>
  );
};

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

  const handleInputChange = (field: keyof CustomerData, value: string, event) => {
    let val = event.target.value;
    setFormData(prev => ({
      ...prev,
      [field]: val
    }));
  };

  const frameworks = [
    { key: "react", label: "React" },
    { key: "next", label: "Next.js" },
    { key: "vue", label: "Vue" },
    { key: "svelte", label: "Svelte" },
    ];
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
									9. ขอทบทวนเลขบัญชีลูกค้านะคะ/ครับ
								</p>
							</div>
            <div className="col-2 text-right">
            <div className="w-full max-w-md">
<Select
label="Choose a framework"
placeholder="Pick one"
className="w-full"
variant="bordered"
>
{frameworks.map((fw) => (
<SelectItem key={fw.key} value={fw.key}>
{fw.label}
</SelectItem>
))}
</Select>
</div>
                <Select
                  className="max-w-xs"
                  defaultSelectedKeys={["cat"]}
                  label="Favorite Animal"
                  placeholder="Select an animal"
                  startContent={<PetIcon />}
                >
                  {animals.map((animal) => (
                    <SelectItem key={animal.key}>{animal.label}</SelectItem>
                  ))}
                </Select>
            </div>
          </div>
          
          <div className="flex justify-end">
            <span className="inline-block text-center font-bold items-center py-1 w-48 text-green-600 bg-green-100 rounded-xl whitespace-nowrap text-sm" >ตรวจสอบบัญชีสำเร็จแล้ว !</span>
          </div>
          <div className="flex justify-end">
            <button
              onClick={(val) => console.log()}
              className="bg-blue-600 text-white px-4 py-2 w-48 rounded-lg text-sm hover:bg-blue-700 transition-colors"
            >
              ตรวจสอบบัญชี
            </button>
          </div>
          <div className="grid grid-cols-2">
							<div className="col-1">
								<p className="text-gray-700 text-sm">
                  10. สอบถามว่า รับบัตรติดล้อ ไหมคะ/ครับ ทางเราจะส่งไปตามที่อยู่ 
                  <span className="inline-block text-center font-bold items-center ml-1 mr-1 text-blue-600 bg-blue-100 rounded-full whitespace-nowrap text-sm" >888/88 ต.นางใน อ.บางพลี จ.สมุทรปราการ </span>
                  นะคะ/ครับ
								</p>
							</div>
							<div className="col-2">
                <div className='text-right'>
									<button
                    onClick={() => handleButtonChange('customerWantsToSell', customer.getRights)}
                    className={`px-4 py-2 font-bold text-sm border border-blue-500 rounded-lg hover:bg-blue-600 hover:text-white min-w-[84px] ${ customer.getRights ? 'text-blue-500 bg-white' : 'text-white bg-blue-500' }`}
                  >
                    รับ
                  </button>
									<button
                    onClick={() => handleButtonChange('customerWantsToSell', customer.getRights)}
                    className={`m-1 px-4 py-2 font-bold text-sm border border-red-500 rounded-lg hover:bg-red-500 hover:text-white min-w-[84px] ${ customer.getRights  ? 'text-white bg-red-500' : 'text-red-500 bg-white' }`}
                  >
                    ไม่รับ
                  </button>
								</div>
							</div>
          </div>

          <div className="grid grid-cols-2">
            <div className="col-1">
              <p className="text-gray-700 text-sm">
                11. ระบบส่ง OTP ไปให้ที่เบอร์มือถือลงท้ายด้วย
                <span className="inline-block text-center font-bold items-center ml-1 mr-1 text-blue-600 bg-blue-100 rounded-full whitespace-nowrap text-sm" >1234</span>
                ค่ะ/ครับ
                ขอทราบเลข OTP เพื่อยืนยันการโอนเงินค่ะ/ครับ 
              </p>
            </div>
            <div className="col-2 text-right">
              <button
                onClick={(val) => console.log()}
                className="bg-blue-600 text-white px-4 py-2 w-48 rounded-lg text-sm hover:bg-blue-700 transition-colors"
              >
                ส่ง OTP เพื่อโอนเงิน
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1">
							<div className="col-1">
								<p className="text-gray-700 text-sm">
                  12. นอกจากรถคันนี้ ลูกค้ามีรถคันอื่นๆที่ถือครองกรรมสิทธิ์อีกหรือไม่คะ/ครับ 
              </p>
                <p className="text-gray-700 text-sm">
                  หรือโฉนดที่ดินที่ถือกรรมสิทธิ์ก็สามารถนำมาขอสินเชื่อเพิ่มเติมได้อีกคะ/ครับ
								</p>
							</div>
						</div>
          
        </div>
      )}
    </div>
  );
};

export default CustomerForm;