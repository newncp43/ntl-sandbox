'use client';
import React, { useEffect, useRef, useState, CSSProperties } from 'react';
import { Car, Section } from 'lucide-react';

import Stepper, { StepperStep } from '../components/stepper';
import Sections, { SectionStep, StepSection } from '../components/Section';
import CustomerInfoCard, { CustomerData } from '../components/customer-info-card';
import Breadcrumb from '../components/breadcrumb';
import GreetingForm, { ScriptItem }from '../components/GreetingForm';
import CarDetailsForm from '../components/CarDetailsForm';
import CarDetailsFormRevolving from '../components/CarDetailsFormRevolving';

import LoanCalculator from '../components/LoanCalculator';
import LoanCalculatorRevolving from '../components/LoanCalculatorRevolving';
import LoanCalculatorTopup from '../components/LoanCalculatorTopup';
import LoanCalculatorTopupandRevolving from '../components/LoanCalculatorTopupandRevolving';


import CustomerForm from '../components/CustomerForm';
import CustomerFormRevolving from '../components/CustomerFormRevolving';

import LocationShop from '../components/Location';
import Documents, { Document } from '../components/Document';
import AgentWorkFooter from '../components/agentWorkFooter';


import { Check, ChevronDown } from 'lucide-react';
import * as Select from "@radix-ui/react-select"

type BreadcrumbItem = {
  label: string;
  href?: string;
  isActive?: boolean;
};

interface options {
  label: string;
  value?: string;
}

export default function AgentworkspacePage() {
  const [customerData, setCustomerData] = useState<CustomerData>({
    leadId: 'L1234567890L1234567890L1234567890L1234567890L1234567890',
    oppId: 'OPP1234567890L1234567890L1234567890L1234567890L1234567890',
    content: 'website|car|loan|t1(08:30 - 12:00)',
    salesToolType: 'Voice New Loan',
    name: 'ชยุตพงษ์ กาญจนา',
    type: 'Existing',
    prefix: 'แบม',
    phone: '090-777-8888',
    phoneNumber: '',
    phoneConfirmed: '8888',
    address: '88/888 ถนนราษฎาพฤกษ์ แขวงบุคคโล เขตธนบุรี กทม 10600',
    occupation: 'พนักงานบริษัทเอกชน',
    province: '',
    age: 35,
    facebook: 'Chayutpong Kanjana',
    line: 'chayut.k',
    bucket: '-',
    pdpaConsent: true,
    getRights: false});
  // const customerData: CustomerData = {
  //   leadId: 'L1234567890L1234567890L1234567890L1234567890L1234567890',
  //   oppId: 'OPP1234567890L1234567890L1234567890L1234567890L1234567890',
  //   content: 'website|car|loan|t1(08:30 - 12:00)',
  //   salesToolType: 'Top up and Voice Revolving',
  //   name: 'ชยุตพงษ์ กาญจนา',
  //   type: 'Existing',
  //   prefix: 'แบม',
  //   phone: '090-777-8888',
  //   phoneNumber: '',
  //   phoneConfirmed: '8888',
  //   address: '88/888 ถนนราษฎาพฤกษ์ แขวงบุคคโล เขตธนบุรี กทม 10600',
  //   occupation: 'พนักงานบริษัทเอกชน',
  //   province: '',
  //   age: 35,
  //   facebook: 'Chayutpong Kanjana',
  //   line: 'chayut.k',
  //   bucket: '-',
  //   pdpaConsent: true
  // };

  const breadcrumbItems: BreadcrumbItem[] = [
    { label: 'หน้าหลัก', href: '/' },
    { label: 'Leadlist', href: '/leadlist' },
    { label: 'L1234567890', isActive: true }
  ];

  const stepperSteps: StepperStep[] = [
    { id: 1, label: 'ใหม่', status: 'completed' },
    { id: 2, label: 'ติดตาม', status: 'current' },
    { id: 3, label: 'ส่งลาน', status: 'pending' },
    { id: 4, label: 'App-In', status: 'pending' },
    { id: 5, label: 'รออนุมัติ', status: 'pending' },
    { id: 6, label: 'อนุมัติแล้ว', status: 'pending' },
    { id: 7, label: 'สร้างสัญญาแล้ว', status: 'pending' }
  ];

  const sections : SectionStep[] = [
    {
      salesToolType: 'Voice New Loan',
      steps: [
        { id: 1, label: 'Geeting', status: 'completed' },
        { id: 2, label: 'หลักประกัน', status: 'current' },
        { id: 3, label: 'คำนวณยอดจัด', status: 'pending' },
        { id: 4, label: 'ข้อมูลลูกค้า', status: 'pending' },
        { id: 5, label: 'สาขาใกล้คุณ', status: 'pending' },
        { id: 6, label: 'เอกสารที่ต้องใช้', status: 'pending' }
      ]
    },
    {
      salesToolType: 'Voice Refinance Car',
      steps: [
        { id: 1, label: 'Geeting', status: 'completed' },
        { id: 2, label: 'หลักประกัน', status: 'current' },
        { id: 3, label: 'คำนวณยอดจัด', status: 'pending' },
        { id: 4, label: 'ข้อมูลลูกค้า', status: 'pending' },
        { id: 5, label: 'สาขาใกล้คุณ', status: 'pending' },
        { id: 6, label: 'เอกสารที่ต้องใช้', status: 'pending' }
      ]
    },
    {
      salesToolType: 'Voice Top Up',
      steps: [
        { id: 1, label: 'Geeting', status: 'completed' },
        { id: 3, label: 'คำนวณยอดจัด', status: 'pending' },
        { id: 5, label: 'สาขาใกล้คุณ', status: 'pending' },
        { id: 6, label: 'เอกสารที่ต้องใช้', status: 'pending' }
      ]
    },
    {
      salesToolType: 'Voice Revolving',
      steps: [
        { id: 1, label: 'Geeting', status: 'completed' },
        { id: 3, label: 'คำนวณยอดจัด', status: 'pending' },
        { id: 4, label: 'ข้อมูลลูกค้า', status: 'pending' }
      ]
    },
    {
      salesToolType: 'Top up and Voice Revolving',
      steps: [
        { id: 1, label: 'Geeting', status: 'completed' },
        { id: 3, label: 'คำนวณยอดจัด', status: 'pending' },
        { id: 4, label: 'ข้อมูลลูกค้า', status: 'pending' }
      ]
    }
  ];
 
  const DocumentsText: Document[] = [
    {
      salesToolType: 'Voice New Loan',
      texts: [
        '1. บัตรประชาชนตัวจริง',
        '2. สำเนาทะเบียนบ้าน',
        '3. เอกสารแสดงรายได้',
        '- สำหรับพนักงานบริษัท:',
        '- สลิปเงินเดือนใช้ของเดือนล่าสุด',
        '- หรือ หนังสือรับรองเงินเดือน อายุของหนังสือรับไม่เกิน 3 เดือน + รายการเดินบัญชีย้อนหลัง 3 หรือ 6 เดือน (ขึ้นอยู่กับประเภทรถ)',
        '- รายการเดินบัญชีย้อนหลัง 3 เดือน หรือ 6 เดือน หรือ แจ้งแหล่งที่มาของรายได้ให้สาขารับทราบพร้อมขับรถคันเดิมไปสาขา'
      ]
    },
    {
      salesToolType: 'Voice Refinance Car',
      texts: [
        '1. บัตรประชาชนตัวจริง',
        '2. สำเนาทะเบียนบ้าน',
        '3. เอกสารแสดงรายได้',
        '- สำหรับพนักงานบริษัท:',
        '- สลิปเงินเดือนใช้ของเดือนล่าสุด',
        '- หรือ หนังสือรับรองเงินเดือน อายุของหนังสือรับไม่เกิน 3 เดือน + รายการเดินบัญชีย้อนหลัง 3 หรือ 6 เดือน (ขึ้นอยู่กับประเภทรถ)',
        '- รายการเดินบัญชีย้อนหลัง 3 เดือน หรือ 6 เดือน หรือ แจ้งแหล่งที่มาของรายได้ให้สาขารับทราบพร้อมขับรถคันเดิมไปสาขา'
      ]
    },
    {
      salesToolType: 'Voice Top Up',
      texts: [
        'Top Up-ประเภทบุคคลธรรมดา',
        '1. บัตรประชาชนตัวจริง',
        '2. เอกสารแสดงรายได้ (หากมี)',
        'เอกสารแสดงรายได้',
        '- พนักงานบริษัท: สลิปเงินเดือนใช้ของเดือนล่าสุด หรือ หนังสือรับรองเงินเดือน อายุของหนังสือรับไม่เกิน 3 เดือน ',
        '- ธุรกิจส่วนตัว: รายการเดินบัญชีย้อนหลัง 6 เดือน'
      ]
    }
  ];
  

  function renderCarDetails(type : string) {
    if (type === 'Voice New Loan') {
      return <CarDetailsForm />;
    } else if (type === 'Voice Refinance Car') {
      return <CarDetailsFormRevolving />;
    } 
  }

  function renderLoadCalculator(type : string) {
    if (type === 'Voice New Loan' || type === 'Voice Refinance Car') {
      return <LoanCalculator customer={customerData}/>;
    } else if (type === 'Voice Top Up') {
      return <LoanCalculatorTopup customer={customerData}/>;
    } else if (type === 'Voice Revolving') {
      return <LoanCalculatorRevolving customer={customerData}/>;
    } else if (type === 'Top up and Voice Revolving') {
      return <LoanCalculatorTopupandRevolving customer={customerData}/>
    }
  }

  function renderCustomerForm(type: string) {
    if (type === 'Voice New Loan' || type === 'Voice Refinance Car') {
      return <CustomerForm customer={customerData} />
    } else if (type === 'Voice Revolving') {
      return <CustomerFormRevolving customer={customerData} />
    }
  }

  function renderLocation(type: string) {
    if (type === 'Voice New Loan' || type === 'Voice Refinance Car' || type === 'Voice Top Up') {
      return <LocationShop />
    }
  }

  function renderDocument(type: string) {
    if (type === 'Voice New Loan' || type === 'Voice Refinance Car' || type === 'Voice Top Up') {
      const findDocument = DocumentsText.find(s => s.salesToolType === customerData.salesToolType);
      const textDoc : string[] = findDocument?.texts ?? [];
      console.log('textDoc :: ', textDoc);
      
      return <Documents salesToolType={customerData.salesToolType} texts={textDoc}/>
    }
  }
  const findSection : SectionStep | undefined = sections.find(s => s.salesToolType === customerData.salesToolType);
  
  const listSection: StepSection[] = (findSection?.steps) ?? [];
  console.log('findSection :: ', findSection);
  console.log('listSection :: ', listSection);
  

  const elRef = useRef<HTMLDivElement | null>(null);
  const [style, setStyle] = useState<CSSProperties>({
    position: 'fixed',
    bottom: 0,
    right: 0,
    width: '63%',
  });


  const SelectCustom: React.FC<{
		defaultValue: string;
		value?: string;
		options: options[];
		onChange: (value: string) => void;
		placeholder?: string;
	}> = ({ defaultValue, value, options, onChange }) => (
		<Select.Root defaultValue={value ? value : defaultValue} onValueChange={onChange}>
      <Select.Trigger className={`inline-flex items-center justify-between rounded-md border border-gray-300 px-4 py-2 bg-white shadow-sm text-sm ${(value == 'nodata' || value == '') ?  'text-neutral-300' : 'text-black' }`} >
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
    const handleSelectChange = (field: keyof CustomerData, value: string) => {
      setCustomerData(prev => ({
        ...prev,
        [field]: value
      }));
    };
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Breadcrumb */}
      <div className="max-w-7xl  px-4 sm:px-6 lg:px-8">
        <div className="py-4">
          <Breadcrumb
            items={breadcrumbItems}
            showSmiley={true}
            smileyText="ดีเยี่ยม"
          />
        </div>
      </div>

      {/* Stepper Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Stepper steps={stepperSteps} />
      </div>

      
      {/* Main Content Area */}
      <div className="px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Customer Info Card */}
          <div className="lg:col-span-1">
            <CustomerInfoCard customer={customerData} />
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 lg:col-span-2 space-y-6">
            {/* Greeting Form Step */}
            <div className='row'>
                <SelectCustom
									defaultValue="nodata"
                  value={customerData.salesToolType}
                  options={[
                    {label: 'Voice New Loan', value: 'Voice New Loan'},
                    {label: 'Voice Refinance Car', value: 'Voice Refinance Car'},
                    {label: 'Voice Top Up', value: 'Voice Top Up'},
                    {label: 'Voice Revolving', value: 'Voice Revolving'},
                    {label: 'Top up and Voice Revolving', value: 'Top up and Voice Revolving'},
                  ]}
                  onChange={(value) => handleSelectChange('salesToolType', value)}
                />
            </div>
            <Sections salesToolType={customerData.salesToolType} steps={listSection} />
            <GreetingForm customer={customerData} />
            {renderCarDetails(customerData.salesToolType)}
            {renderLoadCalculator(customerData.salesToolType)}
            {renderCustomerForm(customerData.salesToolType)}
            {renderLocation(customerData.salesToolType)}
            {renderDocument(customerData.salesToolType)}
            {/* ปรับส่วนอื่น ๆ ตามขั้นตอนถัดไป */}
          </div>
          
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="col-1"></div>
          <div className="col-span-2 z-50" ref={elRef} style={style}  aria-hidden={false}>
              <AgentWorkFooter />
          </div>
        </div>
      </div>
    </div>
  );
}