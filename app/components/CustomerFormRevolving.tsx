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


  const frameworks = [
    { key: "react", label: "React" },
    { key: "next", label: "Next.js" },
    { key: "vue", label: "Vue" },
    { key: "svelte", label: "Svelte" },
  ];
  
  const handleButtonChange = (field: 'getRights', value: boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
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
                    onClick={() => handleButtonChange('getRights', customer.getRights)}
                    className={`px-4 py-2 font-bold text-sm border border-blue-500 rounded-lg hover:bg-blue-600 hover:text-white min-w-[84px] ${ customer.getRights ? 'text-blue-500 bg-white' : 'text-white bg-blue-500' }`}
                  >
                    รับ
                  </button>
									<button
                    onClick={() => handleButtonChange('getRights', customer.getRights)}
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